"use strict";
// Lance tous les tests : `npm test` (Node 18+, aucune dépendance). Chaque ligne ✔ / ✘ est un contrôle.
const {spawnSync}=require("child_process"),path=require("path"),root=path.join(__dirname,"..");
const T=[["Synchronisation, chiffrement, restauration (serveur Node)","e2e_enc.js","node"],["Synchronisation, chiffrement, restauration (logique Firebase)","e2e_enc.js","fb"],
 ["Menu et organisation","menu_test.js"],["Comptes IEPP / Agent sur un même appareil","acct_test.js"],["Cartes scolaires","cards_test.js"],["Zone d'essai gratuit","trial_test.js"],["Fonctions personnalisées","functions_test.js"],["Services de l'IEPP","services_test.js"],["Consultation IEPP, terminé, relance par fonction","consult_test.js"],["Cohérence des deux serveurs","servers_test.js"],["Couleurs et apparence","couleurs_test.js"]];
let bad=0,total=0;
for(const [nom,f,...a] of T){const r=spawnSync(process.execPath,[path.join(__dirname,f),...a],{cwd:root,encoding:"utf8",timeout:120000}),out=(r.stdout||"")+(r.stderr||"");
 const ok=(out.match(/✔/g)||[]).length,ko=(out.match(/✘/g)||[]).length;total+=ok+ko;
 console.log((r.status===0&&!ko?"✔":"✘")+" "+nom+" — "+ok+" contrôle(s) OK"+(ko?", "+ko+" en échec":""));
 if(r.status!==0||ko){bad++;console.log(out.split("\n").filter(l=>/✘|Error|error/.test(l)).slice(0,6).join("\n"))}}
console.log("\n"+(bad?bad+" série(s) en échec":"Tout est vert")+" · "+total+" contrôles");process.exit(bad?1:0);
