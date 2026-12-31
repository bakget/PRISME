// IEPP : ajouter, modifier, masquer / supprimer des services ; les agents gardent le référentiel d'origine
const fs=require("fs"),path=require("path");global.window=global;global.CFG={APP_VERSION:"V2.0.0"};global.DAY=864e5;
global.document={head:{appendChild(){}},createElement:()=>({}),addEventListener(){}};global.addEventListener=()=>{};
require(path.join(__dirname,"..","www","catalogue.js"));global.CAT=window.CATALOGUE;
const html=fs.readFileSync(path.join(__dirname,"..","www","index.html"),"utf8"),blk=/\/\*SERVICES-DEBUT\*\/[\s\S]*?\/\*SERVICES-FIN\*\//.exec(html)[0];
global.CAT0=JSON.parse(JSON.stringify(CAT));global.ST={lic:{nom:"Dir",role:"iepp"},sheets:{},work:{},recv:{}};(0,eval)(blk);
global.SVCS=()=>ST.lic.role==="iepp"?CAT:CAT.filter(s=>s.id===ST.lic.service);global.schoolYear=()=>"2026-2027";global.persist=()=>true;global.$=()=>null;
global.esc=String;global.fdh=String;global.fdt=String;global.yl=String;global.view="docs";global.setView=()=>{};global.vnavDraw=()=>{};global.verCmp=()=>0;global.fAll=async()=>[];global.saveFile=()=>{};
eval(fs.readFileSync(path.join(__dirname,"..","www","travail.js"),"utf8"));
const F=window.__fn,V=F.svc,ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
const names=()=>CAT.map(s=>s.name);
applyServices();ok(CAT.length===8,"IEPP au départ : les 8 services du référentiel");
// ajouter
const s=V.svcAdd({name:"  Service de l'Orientation ",short:"Orientation",icon:"🎓",pal:2});
ok(CAT.length===9&&CAT.at(-1).id===s.id&&CAT.at(-1).custom&&/^x_[a-z0-9]{10}$/.test(s.id)&&CAT.at(-1).c1==="#16a34a","service créé : ajouté à la fin, couleur verte, identifiant x_…");
let e1="",e2="";try{V.svcAdd({name:"orientation de l'iepp"})}catch(e){}try{V.svcAdd({name:"service de l'orientation"})}catch(e){e1=e.message}try{V.svcAdd({name:" "})}catch(e){e2=e.message}
ok(/déjà ce nom/.test(e1)&&/nom/.test(e2),"nom en double ou vide refusé");
// un service créé reçoit ses propres fonctions et fichiers
const g=F.fnAdd(s.id,"Dossiers d'orientation");const d=F.docAdd(s.id,g.id,"Liste des orientés","eleve"),h=F.ensureSheet(s.id,d.id,g.name,"doc");
ok(F.fnList(s.id).length===1&&h.svc===s.id&&h.cols.length===6,"service créé : fonction + fichier + fichier de travail fonctionnent");
// modifier un service du référentiel et un service créé
V.svcEdit("examens",{name:"Examens et Concours",short:"Concours",icon:"🏆",pal:1});
const ex=CAT.find(x=>x.id==="examens");ok(ex.name==="Examens et Concours"&&ex.short==="Concours"&&ex.icon==="🏆"&&ex.c1==="#2563eb"&&ex.items.length===9,"service du référentiel renommé (icône, couleur) : ses 9 documents restent");
ok(CAT0.find(x=>x.id==="examens").name!=="Examens et Concours","le référentiel d'origine n'est pas modifié");
V.svcEdit(s.id,{name:"Orientation scolaire",short:"Orient.",icon:"🧭",pal:5});ok(CAT.find(x=>x.id===s.id).name==="Orientation scolaire"&&CAT.find(x=>x.id===s.id).c2==="#164e63","service créé modifié");
let e3="";try{V.svcEdit("examens",{name:"Service de la Direction de l'IEPP"})}catch(e){e3=e.message}ok(/déjà ce nom/.test(e3),"renommer vers un nom déjà pris refusé");
// masquer / restaurer un service du référentiel
const hs=F.ensureSheet("finances","f2","Budget et caisse","compta");V.svcDelete("finances");
ok(CAT.length===9&&!CAT.some(x=>x.id==="finances")&&ST.sheets[hs.id],"service du référentiel masqué : plus affiché, ses fichiers de travail sont conservés");
V.svcRestore("finances");ok(CAT.some(x=>x.id==="finances")&&CAT.length===10,"service restauré");
// les agents voient toujours le référentiel d'origine
const keep=ST.lic;ST.lic={nom:"Agent",role:"service",service:"examens"};applyServices();
ok(CAT.length===8&&CAT.find(x=>x.id==="examens").name!=="Examens et Concours"&&!CAT.some(x=>x.custom),"agent : référentiel d'origine (pas de service créé, pas de renommage)");ST.lic=keep;applyServices();
// supprimer un service créé
const gone=V.svcDelete(s.id);ok(gone.length===1&&!CAT.some(x=>x.id===s.id)&&!ST.fnx[s.id]&&!ST.sheets[h.id],"service créé supprimé avec ses fonctions et ses fichiers de travail");
// fichiers sans service (restauration) : retrouvés
ST.sheets.q={id:"q",svc:"x_perdu00001",doc:"c_abcdef1234",title:"Fichier perdu",cols:["A"],rows:[],st:"actif"};applyServices();
ok(CAT.some(x=>x.id==="x_perdu00001"&&x.orphan),"fichiers d'un service inconnu : service « retrouvé » créé pour les récupérer");V.svcEdit("x_perdu00001",{name:"Mon ancien service",pal:3});ok(CAT.find(x=>x.id==="x_perdu00001").name==="Mon ancien service"&&!CAT.find(x=>x.id==="x_perdu00001").orphan,"service retrouvé renommé et adopté");
// sauvegarde sur le serveur et restauration après réinstallation
F.fnAdd("scolarite","Suivi des bourses");const l=ST.lic,own=V.ownData(l);ok(own.svx&&own.svx.add.length===2&&own.fnx&&own.svx.ren.examens.name==="Examens et Concours","les services et fonctions de l'IEPP font partie de ses données sauvegardées");
const snap=JSON.parse(JSON.stringify(own));
ST.svx=undefined;ST.fnx=undefined;ST.sheets={};applyServices();
V.restoreOwn(snap,l).then(r=>{ok(r&&CAT.some(x=>x.id==="x_perdu00001")&&CAT.find(x=>x.id==="examens").name==="Examens et Concours"&&ST.fnx.scolarite.add[0].name==="Suivi des bourses","réinstallation : services modifiés, services créés et fonctions retrouvés");
 // données piégées
 ST.svx=undefined;ST.fnx=undefined;applyServices();
 return V.restoreOwn({svx:{add:[{id:"pirate",name:"X"},{id:"x_okok123456",name:"Bon",c1:"red;x",c2:"#000000"}],ren:{inconnu:{name:"Z"}},del:["nimporte"]},fnx:{scolarite:{add:[{id:"mauvais",name:"N"},{id:"c_bon1234567",name:"<b>Fonction</b>",docs:[{id:"c_doc1234567",label:"Doc",cols:["A"]},{id:"zz",label:"Faux"}]}]}}},l)}).then(()=>{
 const sv=ST.svx;ok(sv.add.length===1&&sv.add[0].id==="x_okok123456"&&sv.add[0].c1!=="red;x"&&!Object.keys(sv.ren).length&&!sv.del.length,"données piégées : identifiants, couleurs et services inconnus neutralisés");
 const fx=ST.fnx.scolarite;ok(fx.add.length===1&&fx.add[0].name==="b Fonction /b"&&fx.add[0].docs.length===1,"fonctions piégées : nom nettoyé, fichier à identifiant invalide refusé")});
