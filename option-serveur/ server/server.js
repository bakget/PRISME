"use strict";
// Serveur du Référentiel IEPP — aucune dépendance (Node 18+)
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) { console.error("Définissez ADMIN_PASSWORD (8 caractères minimum)."); process.exit(1); }
const DIR = process.env.DATA_DIR || path.join(__dirname, "storage");
const FILES = path.join(DIR, "files"), PROOFS = path.join(DIR, "proofs");
[DIR, FILES, PROOFS].forEach(d => fs.mkdirSync(d, { recursive: true }));
const DBF = path.join(DIR, "db.json");
const SEED = JSON.parse(fs.readFileSync(path.join(__dirname, "data.json"), "utf8"));
const WWW = path.join(__dirname, "..", "www");
const MAX_FILE = 10 * 1024 * 1024, MAX_CIRC_BYTES = 300 * 1024 * 1024, MAX_PROOF = 1.6 * 1024 * 1024;

let db = { requests: [], codes: [], circs: [], work: {}, archive: [], snapshots: [], sessions: {}, admin: {}, settings: {
  currency: "FCFA", merchant: "BAK_DEV_APPLI",
  prices: { service: { 1: 5000, 2: 10000 }, iepp: { 1: 10000, 2: 20000 } },
  payments: [
    { id: "wave", name: "Wave", number: "07 09 13 45 97", link: "https://pay.wave.com/m/M_ci_RfQV3zI6zeuJ/c/ci/", amountParam: "amount" },
    { id: "om", name: "Orange Money", number: "07 09 13 45 97", link: "https://multi.app.orange-money.com/app/v1/kapptivate/qrcode/odyssee/?id=codgen1-e6cd4610e7f14a8f897e4bde1cdd4cdc&v=1", amountParam: "" },
    { id: "mtn", name: "MTN Money", number: "05 46 15 40 67", link: "", amountParam: "" }],
  instructions: "Payez le montant exact avec l'un des moyens ci-dessus, puis joignez la capture d'écran de votre paiement et la référence de la transaction. L'administrateur vérifie, puis vous remet votre code d'accès.",
  contact: "" } };
const DEFSET = db.settings;
try { db = Object.assign(db, JSON.parse(fs.readFileSync(DBF, "utf8"))); } catch (e) {}
["circs", "archive", "snapshots", "requests", "codes"].forEach(k => db[k] = db[k] || []); db.work = db.work || {};
db.settings = Object.assign({}, DEFSET, db.settings);
db.services = db.services || JSON.parse(JSON.stringify(SEED));
const save = () => { const t = DBF + ".tmp"; fs.writeFileSync(t, JSON.stringify(db)); fs.renameSync(t, DBF); };

const rnd = n => crypto.randomBytes(n).toString("hex");
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const mkCode = () => { const p = () => Array.from(crypto.randomBytes(4), b => ALPHA[b % ALPHA.length]).join(""); return `IEPP-${p()}-${p()}`; };
const mkCid = () => "CI-" + Array.from(crypto.randomBytes(5), b => ALPHA[b % ALPHA.length]).join("");
const same = (a, b) => { const x = crypto.createHash("sha256").update(String(a)).digest(), y = crypto.createHash("sha256").update(String(b)).digest(); return crypto.timingSafeEqual(x, y); };
const clean = (s, n = 120) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

// Année scolaire : de septembre à août (ex. 2026-2027)
const schoolYear = (d = new Date()) => { const y = d.getFullYear(); return d.getMonth() >= 8 ? `${y}-${y + 1}` : `${y - 1}-${y}`; };
const yearOk = y => { const m = /^(\d{4})-(\d{4})$/.exec(y || ""); return !!m && +m[2] === +m[1] + 1 && +m[1] >= 2000 && +m[1] <= 2100; };

const HOPS = parseInt(process.env.TRUST_PROXY) || 0;   // nombre de proxys de confiance devant le serveur (0 = aucun)
const clientIp = req => {
  if (HOPS > 0) { const l = String(req.headers["x-forwarded-for"] || "").split(",").map(x => x.trim()).filter(Boolean); if (l.length) return l[Math.max(0, l.length - HOPS)]; }
  return req.socket.remoteAddress || "";
};
const hits = new Map();
function limited(req, key, max, ms = 60000) {
  const k = key + ":" + clientIp(req), now = Date.now();
  const a = (hits.get(k) || []).filter(t => now - t < ms); a.push(now); hits.set(k, a);
  return a.length > max * (+process.env.RATE_MULT || 1);
}
setInterval(() => { const now = Date.now(); for (const [k, a] of hits) if (!a.some(t => now - t < 60000)) hits.delete(k); }, 60000).unref();

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Token, X-Name, X-Year, X-Title, X-Service, X-Item", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const send = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...CORS }); res.end(JSON.stringify(obj)); };
const readBody = (req, limit = 40000) => new Promise((ok, ko) => {
  let b = "", over = false;
  req.on("data", c => { if (over) return; b += c; if (b.length > limit) { over = true; b = ""; ko(new Error("big")); } });
  req.on("end", () => { if (over) return; try { ok(b ? JSON.parse(b) : {}); } catch (e) { ko(e); } });
});
const readRaw = (req, limit) => new Promise((ok, ko) => {
  const ch = []; let n = 0, over = false;
  req.on("data", c => { if (over) return; n += c.length; if (n > limit) { over = true; ko(new Error("big")); return; } ch.push(c); });
  req.on("end", () => { if (!over) ok(Buffer.concat(ch)); });
});

const itemService = id => { const sv = db.services.find(x => x.items.some(i => i.id === id)); return sv ? sv.id : null; };
const serviceList = () => db.services.map(sv => ({ id: sv.id, name: sv.name, short: sv.short }));
const COLOR = /^#[0-9a-f]{6}$/i, PALETTE = [["#ea580c","#9a3412"],["#059669","#065f46"],["#f59e0b","#b45309"],["#e11d48","#9f1239"],["#0284c7","#075985"],["#7c3aed","#5b21b6"],["#0d9488","#115e59"],["#65a30d","#3f6212"],["#db2777","#9d174d"],["#475569","#1e293b"]];
const findCirc = id => db.circs.find(c => c.id === clean(id, 20).toUpperCase());
const codeValid = c => c && !c.revoked && (!c.expiresAt || c.expiresAt > Date.now());
const activeCode = (cid, role, service) => db.codes.find(x => x.cid === cid && x.role === role && (role === "iepp" || x.service === service) && codeValid(x));
const bearer = req => (req.headers.authorization || "").replace(/^Bearer /, "");
const authCode = req => { const s = db.sessions[bearer(req)], c = s && db.codes.find(x => x.code === s.code); return codeValid(c) ? c : null; };
const scopeServices = c => c.role === "iepp" ? db.services.map(s => s.id) : [c.service];
const priceOf = (type, years) => (((db.settings.prices || {})[type] || {})[years]) || 0;

function publicConfig() {
  const s = db.settings;
  return { currency: s.currency, merchant: s.merchant, prices: s.prices, payments: s.payments, instructions: s.instructions, contact: s.contact, services: serviceList(), schoolYear: schoolYear() };
}
const pruneSessions = () => { const k = Object.keys(db.sessions); if (k.length > 20000) k.sort((a, b) => db.sessions[a].at - db.sessions[b].at).slice(0, 5000).forEach(x => delete db.sessions[x]); };
const circBytes = cid => db.archive.filter(a => a.cid === cid).reduce((n, a) => n + a.size, 0);
const safeName = n => clean(n, 150).replace(/[\\/:*?"<>|]/g, "_") || "fichier";

async function api(req, res, url) {
  const p = url.pathname, m = req.method;
  if (m === "OPTIONS") { res.writeHead(204, CORS); return res.end(); }
  if (p === "/api/health") return send(res, 200, { ok: true, time: Date.now(), requests: db.requests.length, codes: db.codes.length });
  if (p === "/api/config" && m === "GET") return send(res, 200, publicConfig());
  if (p === "/api/circ" && m === "GET") {
    if (limited(req, "circ", 20)) return send(res, 429, { error: "Trop de requêtes." });
    const c = findCirc(url.searchParams.get("cid")); return c ? send(res, 200, { name: c.name }) : send(res, 404, { error: "Code circonscription introuvable. Demandez-le à votre IEPP." });
  }

  // ---- Demande d'accès : paiement + preuve (capture) + référence, vérifiés par l'administrateur
  if (p === "/api/request" && m === "POST") {
    if (limited(req, "req", 5)) return send(res, 429, { error: "Trop de demandes. Réessayez dans une minute." });
    const b = await readBody(req, 3 * 1024 * 1024), type = b.type === "service" ? "service" : "iepp";
    const years = +b.years === 2 ? 2 : 1, method = (db.settings.payments.find(x => x.id === b.method) || {}).id;
    const r = { id: rnd(3).toUpperCase(), secret: rnd(16), type, years, amount: priceOf(type, years), method, iepp: clean(b.iepp), drena: clean(b.drena, 60), nom: clean(b.nom), tel: clean(b.tel, 30), ref: clean(b.ref, 60), status: "pending", code: null, createdAt: Date.now() };
    if (type === "service") {
      const c = findCirc(b.cid); if (!c) return send(res, 400, { error: "Code circonscription introuvable. Demandez-le à votre IEPP." });
      if (!serviceList().some(x => x.id === b.service)) return send(res, 400, { error: "Choisissez votre service." });
      if (activeCode(c.id, "service", b.service)) return send(res, 409, { error: "Ce service possède déjà un code d'accès actif dans cette circonscription. Rapprochez-vous de votre IEPP." });
      r.cid = c.id; r.service = b.service; r.iepp = c.name;
    } else if (b.cid) {   // renouvellement d'une circonscription existante : on garde ses données
      const c = findCirc(b.cid); if (!c) return send(res, 400, { error: "Circonscription introuvable : vérifiez son code (CI-XXXXX)." });
      if (activeCode(c.id, "iepp")) return send(res, 409, { error: "Cette circonscription possède déjà un code IEPP actif." });
      r.cid = c.id; r.iepp = c.name; r.renewal = true;
    }
    if (db.requests.some(x => x.status === "pending" && x.type === type && x.cid && x.cid === r.cid && x.service === r.service)) return send(res, 409, { error: "Une demande est déjà en attente pour cette circonscription / ce service." });
    if (!r.method) return send(res, 400, { error: "Choisissez votre moyen de paiement." });
    if (!r.iepp || !r.nom || r.tel.length < 8 || r.ref.length < 4) return send(res, 400, { error: "Renseignez l'IEPP, votre nom, un téléphone valide et la référence (ID) de la transaction." });
    const mm = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(b.proof || ""));
    if (!mm) return send(res, 400, { error: "Joignez la capture d'écran (image) de votre paiement." });
    const buf = Buffer.from(mm[2], "base64");
    const okMagic = mm[1] === "jpeg" ? buf[0] === 0xff && buf[1] === 0xd8 : mm[1] === "png" ? buf.slice(1, 4).toString() === "PNG" : buf.slice(0, 4).toString() === "RIFF";
    if (!okMagic || buf.length < 500) return send(res, 400, { error: "Image invalide. Envoyez une capture d'écran JPG ou PNG." });
    if (buf.length > MAX_PROOF) return send(res, 413, { error: "Image trop lourde. Envoyez une capture plus petite." });
    r.proof = mm[1]; fs.writeFileSync(path.join(PROOFS, r.id + "." + r.proof), buf);
    db.requests.push(r); save();
    return send(res, 201, { id: r.id, secret: r.secret, amount: r.amount });
  }
  if (p === "/api/status" && m === "GET") {
    if (limited(req, "st", 40)) return send(res, 429, { error: "Trop de requêtes." });
    const r = db.requests.find(x => x.id === url.searchParams.get("id"));
    if (!r || !same(r.secret, url.searchParams.get("secret") || "")) return send(res, 404, { error: "Demande introuvable." });
    const ok = r.status === "approved";
    return send(res, 200, { status: r.status, type: r.type, years: r.years, amount: r.amount, code: ok ? r.code : null, cid: ok ? r.cid : null, iepp: r.iepp, note: r.note || "" });
  }

  // ---- Activation : le code suffit (aucune identification de l'appareil)
  if (p === "/api/activate" && m === "POST") {
    if (limited(req, "act", 10)) return send(res, 429, { error: "Trop d'essais. Patientez une minute." });
    const b = await readBody(req), code = clean(b.code, 30).toUpperCase();
    const c = db.codes.find(x => x.code === code);
    if (!c) return send(res, 403, { error: "Code d'accès invalide." });
    if (c.revoked) return send(res, 403, { error: "Ce code a été désactivé par l'administrateur." });
    if (!codeValid(c)) return send(res, 403, { error: "Ce code a expiré. Faites une demande de renouvellement pour la nouvelle année." });
    const token = rnd(24); db.sessions[token] = { code, at: Date.now() }; pruneSessions(); save();
    return send(res, 200, { token, role: c.role });
  }

  // ---- Contenu et travail : stockés par circonscription (ils survivent à la réinstallation)
  if (p === "/api/content" && m === "GET") {
    const c = authCode(req); if (!c) return send(res, 401, { error: "Accès non valide." });
    const circ = findCirc(c.cid) || { id: c.cid, name: c.iepp };
    const services = c.role === "iepp" ? db.services : db.services.filter(x => x.id === c.service);
    const w = db.work[c.cid] || {}, checked = {}, meta = {};
    services.forEach(sv => sv.items.forEach(i => { const e = w[i.id]; if (e && e.v) { checked[i.id] = true; meta[i.id] = { by: e.by, at: e.at }; } }));
    const out = { services, role: c.role, service: c.service || null, circ: { id: circ.id, name: circ.name }, nom: c.nom, expiresAt: c.expiresAt, schoolYear: schoolYear(), checked, meta };
    if (c.role === "iepp") {
      out.svc = {}; db.services.forEach(sv => {
        const k = activeCode(c.cid, "service", sv.id);
        out.svc[sv.id] = k ? { status: "active", nom: k.nom }
          : db.requests.some(x => x.status === "pending" && x.type === "service" && x.cid === c.cid && x.service === sv.id) ? { status: "pending" } : { status: "none" };
      });
    }
    return send(res, 200, out);
  }
  if (p === "/api/work" && m === "POST") {
    if (limited(req, "work", 150)) return send(res, 429, { error: "Trop de requêtes." });
    const c = authCode(req); if (!c) return send(res, 401, { error: "Accès non valide." });
    const b = await readBody(req), sv = itemService(b.item);
    if (!sv) return send(res, 400, { error: "Document inconnu." });
    if (c.role !== "iepp" && c.service !== sv) return send(res, 403, { error: "Ce document n'appartient pas à votre service." });
    (db.work[c.cid] = db.work[c.cid] || {})[b.item] = { v: !!b.value, by: c.nom, at: Date.now() }; save();
    return send(res, 200, { ok: true });
  }
  if (p === "/api/work/batch" && m === "POST") {   // modifications faites hors-ligne (la plus récente gagne)
    if (limited(req, "batch", 60)) return send(res, 429, { error: "Trop de requêtes." });
    const c = authCode(req); if (!c) return send(res, 401, { error: "Accès non valide." });
    const b = await readBody(req), ops = Array.isArray(b.ops) ? b.ops.slice(0, 150) : [];
    const w = (db.work[c.cid] = db.work[c.cid] || {}), now = Date.now(); let applied = 0, rejected = 0, older = 0;
    for (const o of ops) {
      const sv = itemService(o && o.item);
      if (!sv || (c.role !== "iepp" && c.service !== sv)) { rejected++; continue; }
      const at = Math.min(Math.max(+o.at || now, 0), now), cur = w[o.item];
      if (cur && cur.at > at) { older++; continue; }
      w[o.item] = { v: !!o.value, by: c.nom, at }; applied++;
    }
    if (applied) save();
    return send(res, 200, { applied, rejected, older });
  }

  // ---- Archive : fichiers des travaux de l'année + bilans, classés par année scolaire
  if (p.startsWith("/api/archive")) {
    const c = authCode(req); if (!c) return send(res, 401, { error: "Accès non valide." });
    const scope = scopeServices(c), inScope = a => a.cid === c.cid && scope.includes(a.service);
    if (p === "/api/archive" && m === "GET") {
      return send(res, 200, { schoolYear: schoolYear(),
        files: db.archive.filter(inScope).map(a => ({ id: a.id, service: a.service, year: a.year, name: a.name, size: a.size, title: a.title, item: a.item, by: a.by, at: a.at })).reverse(),
        snapshots: db.snapshots.filter(a => a.cid === c.cid && (c.role === "iepp" || a.scope === c.service || a.scope === "all")).reverse(),
        used: circBytes(c.cid), quota: MAX_CIRC_BYTES });
    }
    if (p === "/api/archive/upload" && m === "POST") {
      if (limited(req, "up", 30)) return send(res, 429, { error: "Trop d'envois. Patientez un instant." });
      const name = safeName(decodeURIComponent(req.headers["x-name"] || "")), year = clean(req.headers["x-year"], 9);
      const service = c.role === "iepp" ? clean(req.headers["x-service"], 40) : c.service;
      const item = clean(req.headers["x-item"], 40), title = clean(decodeURIComponent(req.headers["x-title"] || ""), 160);
      const ext = (name.split(".").pop() || "").toLowerCase();
      if (!yearOk(year)) return send(res, 400, { error: "Année scolaire invalide." });
      if (!scope.includes(service)) return send(res, 400, { error: "Choisissez le service concerné." });
      if (!["pdf","jpg","jpeg","png","webp","doc","docx","xls","xlsx","ppt","pptx","txt","csv","odt","ods"].includes(ext)) return send(res, 400, { error: "Type de fichier non accepté (PDF, images, Word, Excel, PowerPoint, texte)." });
      if (item && itemService(item) !== service) return send(res, 400, { error: "Document de référence invalide." });
      const buf = await readRaw(req, MAX_FILE);
      if (!buf.length) return send(res, 400, { error: "Fichier vide." });
      if (circBytes(c.cid) + buf.length > MAX_CIRC_BYTES) return send(res, 413, { error: "Espace d'archive de la circonscription plein (300 Mo)." });
      const rec = { id: rnd(8), cid: c.cid, service, year, name, size: buf.length, title, item: item || null, by: c.nom, at: Date.now() };
      fs.writeFileSync(path.join(FILES, rec.id), buf); db.archive.push(rec); save();
      return send(res, 201, { id: rec.id });
    }
    if (p === "/api/archive/file" && m === "GET") {
      const a = db.archive.find(x => x.id === url.searchParams.get("id"));
      if (!a || !inScope(a) || !fs.existsSync(path.join(FILES, a.id))) return send(res, 404, { error: "Fichier introuvable." });
      res.writeHead(200, { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(a.name)}`, "Content-Length": a.size, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...CORS });
      return res.end(fs.readFileSync(path.join(FILES, a.id)));
    }
    if (p === "/api/archive/delete" && m === "POST") {
      const b = await readBody(req), a = db.archive.find(x => x.id === b.id);
      if (!a || !inScope(a)) return send(res, 404, { error: "Fichier introuvable." });
      try { fs.unlinkSync(path.join(FILES, a.id)); } catch (e) {}
      db.archive = db.archive.filter(x => x.id !== a.id); save(); return send(res, 200, { ok: true });
    }
    if (p === "/api/archive/close" && m === "POST") {   // clôture : bilan archivé (facultatif) puis remise à zéro, faite par l'utilisateur lui-même
      const b = await readBody(req), year = clean(b.year, 9);
      if (!yearOk(year)) return send(res, 400, { error: "Année scolaire invalide." });
      const w = db.work[c.cid] || {}, items = [];
      db.services.filter(s => scope.includes(s.id)).forEach(sv => sv.items.forEach(i => { const e = w[i.id]; if (e && e.v) items.push({ id: i.id, label: i.label, service: sv.id, by: e.by, at: e.at }); }));
      const total = db.services.filter(s => scope.includes(s.id)).reduce((n, s) => n + s.items.length, 0);
      if (b.archive) db.snapshots.push({ id: rnd(6), cid: c.cid, year, scope: c.role === "iepp" ? "all" : c.service, at: Date.now(), by: c.nom, total, done: items.length, items });
      items.forEach(i => delete w[i.id]); save();
      return send(res, 200, { archived: !!b.archive, cleared: items.length });
    }
    return send(res, 404, { error: "Introuvable" });
  }

  // ---- Administration
  if (p === "/api/admin/login" && m === "POST") {
    if (limited(req, "adm", 5) || limited(req, "adm-h", 25, 3600e3)) return send(res, 429, { error: "Trop d'essais. Réessayez plus tard." });
    const b = await readBody(req);
    if (!same(b.password || "", ADMIN_PASSWORD)) return send(res, 401, { error: "Mot de passe incorrect." });
    const t = rnd(24); db.admin[t] = Date.now() + 8 * 3600e3; save(); return send(res, 200, { token: t });
  }
  if (p.startsWith("/api/admin/")) {
    const t = req.headers["x-admin-token"];
    if (!t || !db.admin[t] || db.admin[t] < Date.now()) return send(res, 401, { error: "Session expirée." });
    if (p === "/api/admin/data" && m === "GET") {
      const refs = {}; db.requests.forEach(r => refs[r.ref.toLowerCase()] = (refs[r.ref.toLowerCase()] || 0) + 1);
      return send(res, 200, {
        services: serviceList(), catalog: db.services,
        requests: db.requests.map(r => ({ id: r.id, type: r.type || "iepp", years: r.years || 1, amount: r.amount || 0, method: r.method, renewal: !!r.renewal, proof: !!r.proof, iepp: r.iepp, drena: r.drena, cid: r.cid, service: r.service, nom: r.nom, tel: r.tel, ref: r.ref, status: r.status, code: r.code, note: r.note, createdAt: r.createdAt, dupRef: refs[r.ref.toLowerCase()] > 1 })).reverse(),
        codes: db.codes.map(c => ({ ...c, valid: codeValid(c) })).reverse(),
        circs: db.circs.map(c => ({ ...c, agents: db.services.filter(sv => activeCode(c.id, "service", sv.id)).length, files: db.archive.filter(a => a.cid === c.id).length })).reverse(),
        settings: db.settings });
    }
    if (p === "/api/admin/proof" && m === "GET") {
      const r = db.requests.find(x => x.id === url.searchParams.get("id")), f = r && r.proof && path.join(PROOFS, r.id + "." + r.proof);
      if (!f || !fs.existsSync(f)) return send(res, 404, { error: "Aucune preuve." });
      res.writeHead(200, { "Content-Type": "image/" + r.proof, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...CORS }); return res.end(fs.readFileSync(f));
    }
    const b = m === "POST" ? await readBody(req) : {};
    if (p === "/api/admin/approve") {
      const r = db.requests.find(x => x.id === b.id);
      if (!r || r.status === "approved") return send(res, 400, { error: "Demande introuvable ou déjà validée." });
      const days = Math.max(1, Math.min(3650, parseInt(b.days) || (r.years || 1) * 365));
      let cid = r.cid;
      if ((r.type || "iepp") === "iepp") {
        if (cid) { if (activeCode(cid, "iepp")) return send(res, 409, { error: "Cette circonscription a déjà un code IEPP actif (désactivez-le d'abord)." }); }
        else { do cid = mkCid(); while (findCirc(cid)); db.circs.push({ id: cid, name: r.iepp, drena: r.drena, createdAt: Date.now() }); }
      } else {
        if (!findCirc(cid)) return send(res, 400, { error: "La circonscription de cette demande n'existe plus." });
        if (activeCode(cid, "service", r.service)) return send(res, 409, { error: "Ce service a déjà un code actif dans cette circonscription (désactivez-le d'abord)." });
      }
      let code; do code = mkCode(); while (db.codes.some(c => c.code === code));
      db.codes.push({ code, requestId: r.id, role: r.type || "iepp", cid, service: r.service || null, iepp: r.iepp, nom: r.nom, tel: r.tel, years: r.years || 1, createdAt: Date.now(), expiresAt: Date.now() + days * 864e5, revoked: false });
      r.status = "approved"; r.code = code; r.cid = cid; r.decidedAt = Date.now(); save(); return send(res, 200, { code, cid, days });
    }
    if (p === "/api/admin/reject") {
      const r = db.requests.find(x => x.id === b.id); if (!r || r.status !== "pending") return send(res, 400, { error: "Demande introuvable." });
      r.status = "rejected"; r.note = clean(b.note, 200) || "Paiement non retrouvé."; r.decidedAt = Date.now(); save(); return send(res, 200, { ok: true });
    }
    if (p === "/api/admin/revoke") {
      const c = db.codes.find(x => x.code === b.code); if (!c) return send(res, 404, { error: "Code introuvable." });
      c.revoked = !c.revoked; save(); return send(res, 200, { revoked: c.revoked });
    }
    if (p === "/api/admin/service-save") {
      const name = clean(b.name, 80), short = clean(b.short, 20) || name.slice(0, 14), icon = clean(b.icon, 4) || "📁";
      if (name.length < 3) return send(res, 400, { error: "Nom du service trop court." });
      let sv = b.id && db.services.find(x => x.id === b.id);
      if (!sv) { const col = PALETTE[db.services.length % PALETTE.length]; sv = { id: "s" + rnd(3), name, short, icon, c1: col[0], c2: col[1], items: [] }; db.services.push(sv); }
      Object.assign(sv, { name, short, icon });
      if (COLOR.test(b.c1 || "")) sv.c1 = b.c1; if (COLOR.test(b.c2 || "")) sv.c2 = b.c2;
      save(); return send(res, 200, { id: sv.id });
    }
    if (p === "/api/admin/service-delete") {
      if (db.codes.some(c => c.service === b.id)) return send(res, 400, { error: "Des codes existent pour ce service : désactivez-les d'abord." });
      const n = db.services.length; db.services = db.services.filter(x => x.id !== b.id);
      if (db.services.length === n) return send(res, 404, { error: "Service introuvable." }); save(); return send(res, 200, { ok: true });
    }
    if (p === "/api/admin/item-save") {
      const sv = db.services.find(x => x.id === b.service); if (!sv) return send(res, 404, { error: "Service introuvable." });
      const label = clean(b.label, 160); if (label.length < 3) return send(res, 400, { error: "Intitulé du document trop court." });
      let it = b.id && sv.items.find(x => x.id === b.id);
      if (!it) { it = { id: "i" + rnd(4) }; sv.items.push(it); }
      Object.assign(it, { label, desc: clean(b.desc, 300), essential: !!b.essential }); save(); return send(res, 200, { id: it.id });
    }
    if (p === "/api/admin/item-delete") {
      const sv = db.services.find(x => x.id === b.service); if (!sv) return send(res, 404, { error: "Service introuvable." });
      sv.items = sv.items.filter(x => x.id !== b.id); save(); return send(res, 200, { ok: true });
    }
    if (p === "/api/admin/settings") {
      const s = db.settings, n = v => Math.max(0, Math.round(+v || 0));
      s.prices = { service: { 1: n(b.pService1), 2: n(b.pService2) }, iepp: { 1: n(b.pIepp1), 2: n(b.pIepp2) } };
      s.currency = clean(b.currency, 8) || "FCFA"; s.merchant = clean(b.merchant, 60);
      s.payments = s.payments.map(x => { const u = (b.payments || {})[x.id] || {}; return { ...x, number: clean(u.number ?? x.number, 30), link: /^https:\/\//.test(u.link || "") ? clean(u.link, 400) : (u.link === "" ? "" : x.link) }; });
      s.instructions = clean(b.instructions, 600); s.contact = clean(b.contact, 100); save(); return send(res, 200, { ok: true });
    }
  }
  send(res, 404, { error: "Introuvable" });
}

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".webmanifest": "application/manifest+json", ".css": "text/css" };
const server = http.createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff"); res.setHeader("Referrer-Policy", "no-referrer");
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    if (url.pathname === "/admin") { res.writeHead(200, { "Content-Type": MIME[".html"], "Cache-Control": "no-store", "X-Frame-Options": "DENY" }); return res.end(fs.readFileSync(path.join(__dirname, "admin.html"))); }
    let f = path.normalize(path.join(WWW, url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname)));
    if (!f.startsWith(WWW) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("Introuvable"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" }); res.end(fs.readFileSync(f));
  } catch (e) { if (!res.headersSent) send(res, e.message === "big" ? 413 : 400, { error: e.message === "big" ? "Envoi trop volumineux." : "Requête invalide." }); }
});
// Copie de sécurité de la base : une par jour, 30 conservées (dossier backups/ du dossier de données)
function snapshotDb() {
  try {
    const dir = path.join(DIR, "backups"); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `db-${new Date().toISOString().slice(0, 10)}.json`);
    if (!fs.existsSync(f)) {
      fs.copyFileSync(DBF, f);
      fs.readdirSync(dir).filter(n => /^db-\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort().slice(0, -30).forEach(n => fs.unlinkSync(path.join(dir, n)));
    }
  } catch (e) { console.error("Sauvegarde de la base impossible :", e.message); }
}
save(); snapshotDb(); setInterval(snapshotDb, 6 * 3600e3).unref();
for (const sig of ["SIGTERM", "SIGINT"]) process.on(sig, () => { console.log("Arrêt du serveur…"); try { save(); } catch (e) {} server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); });
server.listen(PORT, () => console.log(`Serveur IEPP prêt : http://localhost:${PORT}  |  Admin : /admin`));
