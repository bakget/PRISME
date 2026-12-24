"use strict";
// Serveur de synchronisation PRISME — aucune dépendance (Node 18+).
// Il ne crée aucun compte : chaque appareil s'identifie avec son code d'accès signé par l'administrateur.
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PORT = process.env.PORT || 3000, DIR = process.env.DATA_DIR || path.join(__dirname, "storage"), DBF = path.join(DIR, "sync.json");
const PUB = process.env.ADMIN_PUBLIC_KEY || "BNuodYpL7Sfz0iQDuLzxvXISH4FdetilnY_95LoZIEayoCcblMRnE7DRv-cx-DKUqcYguZwK4FbNxVhbvThYewY";
const DAY = 864e5, MAXB = 8 * 1024 * 1024, MAXP = 6 * 1024 * 1024;
fs.mkdirSync(DIR, { recursive: true });
const raw = Buffer.from(PUB, "base64url");
const key = crypto.createPublicKey({ key: { kty: "EC", crv: "P-256", x: raw.subarray(1, 33).toString("base64url"), y: raw.subarray(33, 65).toString("base64url") }, format: "jwk" });
let db = {}; try { db = JSON.parse(fs.readFileSync(DBF, "utf8")); } catch (e) {}
let tm = null; const flush = () => { clearTimeout(tm); tm = null; const t = DBF + ".tmp"; fs.writeFileSync(t, JSON.stringify(db)); fs.renameSync(t, DBF); };
const dirty = () => { if (!tm) tm = setTimeout(flush, 500); };
process.on("SIGTERM", () => { flush(); process.exit(0); }); process.on("SIGINT", () => { flush(); process.exit(0); });
const cl = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").slice(0, n);
const obj = x => (x && typeof x === "object" && !Array.isArray(x)) ? x : {};
function readCode(code) {
  const m = /^IEPP\.([\w-]+)\.([\w-]+)$/.exec(String(code || "").replace(/\s+/g, "")); if (!m) return null;
  try {
    const pl = Buffer.from(m[1], "base64url");
    if (!crypto.verify("sha256", pl, { key, dsaEncoding: "ieee-p1363" }, Buffer.from(m[2], "base64url"))) return null;
    const p = JSON.parse(pl.toString("utf8")), l = { role: p.r === "i" ? "iepp" : "service", service: p.s || null, cid: String(p.c || ""), exp: (p.i + p.d) * DAY, from: p.i * DAY };
    if (!l.cid || Date.now() > l.exp + DAY || Date.now() < l.from - DAY) return null; return l;
  } catch (e) { return null; }
}
const hits = new Map(); const rate = ip => { const n = Date.now(), h = hits.get(ip); if (!h || n > h[1]) { hits.set(ip, [1, n + 60000]); return true; } return ++h[0] <= 120; };
setInterval(() => { const n = Date.now(); for (const [k, v] of hits) if (n > v[1]) hits.delete(k); }, 60000).unref();
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST,GET,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
http.createServer((req, res) => {
  const out = (c, o) => { res.writeHead(c, H); res.end(JSON.stringify(o)); };
  if (req.method === "OPTIONS") { res.writeHead(204, H); return res.end(); }
  if (req.method === "GET" && req.url === "/") return out(200, { ok: true, app: "PRISME sync" });
  if (req.method !== "POST" || req.url !== "/api/sync") return out(404, { error: "Introuvable" });
  if (!rate(req.socket.remoteAddress)) return out(429, { error: "Trop de requêtes, réessayez dans une minute." });
  let n = 0; const ch = [];
  req.on("data", d => { n += d.length; if (n > MAXB) { out(413, { error: "Envoi trop volumineux" }); req.destroy(); return; } ch.push(d); });
  req.on("end", () => {
    if (n > MAXB) return;
    let b; try { b = JSON.parse(Buffer.concat(ch).toString("utf8")); } catch (e) { return out(400, { error: "Requête illisible" }); }
    const l = readCode(b.code); if (!l) return out(401, { error: "Code invalide ou expiré" });
    const c = db[l.cid] || (db[l.cid] = { svc: {}, msgs: [] });
    const slot = l.role === "iepp" ? "_iepp" : l.service;   // emplacement personnel : permet de retrouver ses données après une réinstallation
    if (b.push) {
      const p = obj(b.push); if (JSON.stringify(p).length > MAXP) return out(413, { error: "Envoi trop volumineux" });
      const old = c.svc[slot], at = Math.min(+p.at || Date.now(), Date.now() + DAY);
      if (!old || at >= old.at) { c.svc[slot] = { nom: cl(b.nom, 80), at, year: cl(p.year, 9), items: obj(p.items), sheets: (Array.isArray(p.sheets) ? p.sheets : []).slice(0, 2000), enc: cl(p.enc, MAXP) }; dirty(); }
    }
    const mine = b.pull ? (c.svc[slot] || null) : undefined;
    if (l.role === "service") return out(200, { ok: true, t: Date.now(), msgs: c.msgs.filter(m => m.to.includes(l.service)), mine });
    (Array.isArray(b.send) ? b.send : []).slice(0, 20).forEach(m => { if (m && m.v === 1 && m.c === l.cid && Array.isArray(m.to) && m.id && JSON.stringify(m).length < 9000 && !c.msgs.some(x => x.id === m.id)) { c.msgs.push(m); dirty(); } });
    c.msgs = c.msgs.filter(m => Date.now() - (+m.at || 0) < 90 * DAY).slice(-300);
    const recv = { ...c.svc }; delete recv._iepp;
    out(200, { ok: true, t: Date.now(), recv, mine });
  });
}).listen(PORT, () => console.log("PRISME sync : port " + PORT));
