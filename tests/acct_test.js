const fs=require("fs"),path=require("path");const html=fs.readFileSync(path.join(__dirname,"..","www","index.html"),"utf8");const src=[...html.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].pop()[1];
const blk=/\/\*COMPTES-DEBUT\*\/[\s\S]*?\/\*COMPTES-FIN\*\//.exec(src)[0];
const bl=/const blank=\(\)=>\(\{[\s\S]*?\}\);/.exec(src)[0];
const store=new Map();global.localStorage={get length(){return store.size},key:i=>[...store.keys()][i],getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
let closed=0;
const code=`const KEY="iepp3";const esc=String;const CAT=[{id:"examens",name:"Service des Examens"}];let _db=Promise.resolve({close(){closed++}});
${bl}
let ST=blank(),DBN="iepp3";const persist=()=>{localStorage.setItem(KEY,JSON.stringify(ST));return true};
${blk}
const ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
(async()=>{
 ST={...blank(),owner:"CI|iepp|",lic:{role:"iepp",code:"IEPP.secret",circ:"IEPP ABOBO",nom:"Dir"},work:{d1:{v:true}},recv:{examens:{nom:"K"}},sheets:{a:{id:"a"}},syncPass:"PW",maxSeen:123,ann:{v:"V2.0.9"},trialUsed:false};
 await switchOwner("CI|service|examens");
 ok(ST.owner==="CI|service|examens"&&!Object.keys(ST.work).length&&!Object.keys(ST.recv).length,"Agent : compte vierge, les données de l'IEPP ne sont pas visibles");
 ok(ST.db!=="iepp3"&&DBN===ST.db&&closed===1,"Agent : base de fichiers séparée ("+DBN+"), ancienne connexion fermée");
 ok(ST.maxSeen===123&&ST.ann&&ST.ann.v==="V2.0.9","l'horloge de sécurité et l'annonce de mise à jour sont conservées");
 ok(ST.syncPass==="PW","même circonscription : le mot de passe de circonscription est repris");
 const st=JSON.parse(localStorage.getItem("iepp3:acct:CI|iepp|"));
 ok(st.work.d1&&st.lic.code===""&&st.locked===true,"IEPP mis de côté avec ses données, SANS son code d'accès");
 ST.work={e1:{v:true}};ST.lic={role:"service",service:"examens",code:"IEPP.agent",circ:"IEPP ABOBO",nom:"Agent"};
 await switchOwner("CI|iepp|");
 ok(ST.work.d1&&!ST.work.e1&&ST.db==="iepp3"&&DBN==="iepp3","retour IEPP : ses données et sa base de fichiers sont retrouvées");
 const L=acctList();ok(L.length===1&&L[0].k==="CI|service|examens"&&L[0].lic.code==="","l'Agent est rangé (sans code) et listé : "+acLabel(L[0].lic));
 await switchOwner("CI|service|examens");ok(ST.work.e1&&!ST.work.d1,"retour Agent : ses données sont intactes");
 await switchOwner("AUTRE|iepp|");ok(ST.syncPass===undefined&&acctList().length===2,"autre circonscription : mot de passe NON repris, 2 comptes rangés");
})();`;
eval(code);
