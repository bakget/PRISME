"use strict";
const { onRequest } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin"), zlib = require("zlib");
const core = require("./core");
admin.initializeApp();
const db = admin.firestore();
setGlobalOptions({ region: process.env.FUNCTION_REGION || "europe-west1", maxInstances: 10 });
const KEY = core.mkKey(process.env.ADMIN_PUBLIC_KEY);
const id = s => String(s).replace(/[^\w-]/g, "_"), unz = d => JSON.parse(zlib.gunzipSync(d.z).toString("utf8"));
const store = {
  async getSvc(cid, s) { const d = await db.collection("sync_svc").doc(id(cid) + "__" + id(s)).get(); return d.exists ? unz(d.data()) : null; },
  async putSvc(cid, s, o) {
    const z = zlib.gzipSync(Buffer.from(JSON.stringify(o)));
    if (z.length > 900 * 1024) { const e = new Error("big"); e.big = true; throw e; }   // limite Firestore : 1 Mo par document
    await db.collection("sync_svc").doc(id(cid) + "__" + id(s)).set({ cid, service: s, at: o.at, z });
  },
  async allSvc(cid) { const q = await db.collection("sync_svc").where("cid", "==", cid).get(), out = {}; q.forEach(d => { out[d.data().service] = unz(d.data()); }); return out; },
  async getMsgs(cid) { const d = await db.collection("sync_msgs").doc(id(cid)).get(); return d.exists ? (d.data().list || []) : []; },
  async updateMsgs(cid, fn) { const r = db.collection("sync_msgs").doc(id(cid)); await db.runTransaction(async t => { const d = await t.get(r); t.set(r, { list: fn(d.exists ? (d.data().list || []) : []) }); }); }
};
exports.sync = onRequest({ cors: true, invoker: "public", timeoutSeconds: 60 }, async (req, res) => {
  res.set("Cache-Control", "no-store");
  if (req.method === "GET") return res.json({ ok: true, app: "PRISME sync (Firebase)" });
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée" });
  try { const [s, j] = await core.handle(req.body, store, KEY); res.status(s).json(j); }
  catch (e) { res.status(e.big ? 413 : 500).json({ error: e.big ? "Envoi trop volumineux" : "Erreur serveur" }); }
});
