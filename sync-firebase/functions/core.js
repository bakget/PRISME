"use strict";
// Logique de synchronisation PRISME (indépendante de Firebase : testable avec une base en mémoire).
const crypto = require("crypto");
const DAY = 864e5, MAXP = 6 * 1024 * 1024;
const PUB_DEFAULT = "BNuodYpL7Sfz0iQDuLzxvXISH4FdetilnY_95LoZIEayoCcblMRnE7DRv-cx-DKUqcYguZwK4FbNxVhbvThYewY";
const mkKey = pub => { const raw = Buffer.from(pub || PUB_DEFAULT, "base64url"); return crypto.createPublicKey({ key: { kty: "EC", crv: "P-256", x: raw.subarray(1, 33).toString("base64url"), y: raw.subarray(33, 65).toString("base64url") }, format: "jwk" }); };
const cl = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").slice(0, n);
const obj = x => (x && typeof x === "object" && !Array.isArray(x)) ? x : {};
function readCode(code, key) {
  const m = /^IEPP\.([\w-]+)\.([\w-]+)$/.exec(String(code || "").replace(/\s+/g, "")); if (!m) return null;
  try {
    const pl = Buffer.from(m[1], "base64url");
    if (!crypto.verify("sha256", pl, { key, dsaEncoding: "ieee-p1363" }, Buffer.from(m[2], "base64url"))) return null;
    const p = JSON.parse(pl.toString("utf8")), l = { role: p.r === "i" ? "iepp" : "service", service: p.s || null, cid: String(p.c || ""), exp: (p.i + p.d) * DAY, from: p.i * DAY };
    if (!l.cid || Date.now() > l.exp + DAY || Date.now() < l.from - DAY) return null; return l;
  } catch (e) { return null; }
}
// store : getSvc(cid,s) putSvc(cid,s,o) allSvc(cid) getMsgs(cid) updateMsgs(cid,fn)
async function handle(body, store, key) {
  const b = obj(body), l = readCode(b.code, key); if (!l) return [401, { error: "Code invalide ou expiré" }];
  const slot = l.role === "iepp" ? "_iepp" : l.service;   // emplacement personnel : restauration après réinstallation
  if (b.push) {
    const p = obj(b.push); if (JSON.stringify(p).length > MAXP) return [413, { error: "Envoi trop volumineux" }];
    const old = await store.getSvc(l.cid, slot), at = Math.min(+p.at || Date.now(), Date.now() + DAY);
    if (!old || at >= old.at) await store.putSvc(l.cid, slot, { nom: cl(b.nom, 80), at, year: cl(p.year, 9), items: obj(p.items), sheets: (Array.isArray(p.sheets) ? p.sheets : []).slice(0, 2000), enc: cl(p.enc, MAXP) });
  }
  const mine = b.pull ? (await store.getSvc(l.cid, slot)) || null : undefined;
  if (l.role === "service") return [200, { ok: true, t: Date.now(), msgs: (await store.getMsgs(l.cid)).filter(m => m.to.includes(l.service)), mine }];
  const send = (Array.isArray(b.send) ? b.send : []).slice(0, 20).filter(m => m && m.v === 1 && m.c === l.cid && Array.isArray(m.to) && m.id && JSON.stringify(m).length < 7000);
  if (send.length) await store.updateMsgs(l.cid, list => { send.forEach(m => { if (!list.some(x => x.id === m.id)) list.push(m); }); return list.filter(m => Date.now() - (+m.at || 0) < 90 * DAY).slice(-100); });
  const recv = await store.allSvc(l.cid); delete recv._iepp;
  return [200, { ok: true, t: Date.now(), recv, mine }];
}
module.exports = { handle, mkKey };
