// Les deux serveurs partagent la même logique : core.js doit rester strictement identique
const fs=require("fs"),path=require("path");
const a=fs.readFileSync(path.join(__dirname,"..","sync-serveur","core.js")),b=fs.readFileSync(path.join(__dirname,"..","sync-firebase","functions","core.js"));
const ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
ok(a.equals(b),"sync-serveur/core.js et sync-firebase/functions/core.js sont identiques");
const d=fs.readFileSync(path.join(__dirname,"..","sync-serveur","Dockerfile"),"utf8");ok(/core\.js/.test(d),"le Dockerfile copie core.js");
