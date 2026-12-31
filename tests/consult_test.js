// L'IEPP consulte le travail des services sans pouvoir le modifier ; « terminé » ; relance par fonction
const fs=require("fs"),path=require("path");global.window=global;global.CFG={APP_VERSION:"V2.0.0"};global.DAY=864e5;
global.document={head:{appendChild(){}},createElement:()=>({}),addEventListener(){}};global.addEventListener=()=>{};
require(path.join(__dirname,"..","www","catalogue.js"));global.CAT=window.CATALOGUE;global.CAT0=JSON.parse(JSON.stringify(CAT));
const html=fs.readFileSync(path.join(__dirname,"..","www","index.html"),"utf8"),src=[...html.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].pop()[1];
const blk=/\/\*SERVICES-DEBUT\*\/[\s\S]*?\/\*SERVICES-FIN\*\//.exec(src)[0];
const fnSrc=n=>{const i=src.indexOf("function "+n+"(");let d=0,j=src.indexOf("{",i);for(let k=j;k<src.length;k++){if(src[k]==="{")d++;else if(src[k]==="}"&&--d===0)return src.slice(i,k+1)}};
global.ST={lic:{nom:"Dir",role:"iepp",circ:"IEPP ABOBO"},sheets:{},work:{},recv:{},sent:[]};(0,eval)(blk.replace("const isOwn=","global.isOwn=").replace("const isOwnId=","global.isOwnId="));
let renders=0;global.persist=()=>true;global.render=()=>{renders++};global.eff=(s,i)=>ST.work[i];
(0,eval)(fnSrc("toggle").replace("function toggle","global.toggle=function"));
global.SVCS=()=>CAT;global.schoolYear=()=>"2026-2027";global.$=()=>null;global.esc=String;global.fdh=String;global.fdt=String;global.yl=String;global.view="docs";global.setView=()=>{};global.vnavDraw=()=>{};global.verCmp=()=>0;global.fAll=async()=>[];global.saveFile=()=>{};
eval(fs.readFileSync(path.join(__dirname,"..","www","travail.js"),"utf8"));
const R=window.__fn.recu,ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
// 1) droits de l'IEPP
applyServices();const own=s=>isOwn(CAT.find(x=>x.id===s));
ok(own("direction")&&!own("examens")&&!own("scolarite")&&!own("finances"),"IEPP : modifie seulement sa Direction ; Examens, Scolarité, Finances… sont en consultation seule");
window.__fn.svc.svcAdd({name:"Service créé par l'IEPP"});ok(CAT.filter(isOwn).length===2,"un service créé par l'IEPP reste modifiable par lui");
ST.work={};toggle("examens","e1");ok(!ST.work.e1&&renders===0,"IEPP : cocher un document d'un autre service est sans effet");
global.eff=()=>null;ST.work={};global.toggle=undefined;(0,eval)(fnSrc("toggle").replace("function toggle","global.toggle=function"));
const keep=ST.lic;ST.lic={nom:"Agent",role:"service",service:"examens"};applyServices();ok(CAT.every(isOwn),"un agent garde tous ses droits sur son service");ST.lic=keep;applyServices();
// 2) « terminé » : synchronisé avec le fichier
const sv=CAT.find(x=>x.id==="scolarite"),t0=Date.now(),h={id:"a",at:1};R.sheetDone(h,true);ok(h.done===true&&h.doneAt>=t0&&h.at>=t0,"marquer terminé : date enregistrée et fichier considéré comme modifié (synchronisation)");R.sheetDone(h,false);ok(h.done===false&&h.doneAt===0,"rouvrir : le fichier repasse « en cours »");
const clean=window.cleanSheets([{id:"1",doc:"s6",cols:["A"],rows:[["x"]],title:"T",fn:"F",done:true,doneAt:123}],sv);ok(clean[0].done===true&&clean[0].doneAt===123,"le statut « terminé » traverse la synchronisation");
// 3) vue Reçus : statut par fonction
const mk=(id,doc,fn,done,st)=>({id,doc,fn,title:"Fichier "+id,rows:[[1]],st:st||"actif",year:"2026-2027",by:"Agent",at:5,done});
ST.recv={scolarite:{nom:"Agent",at:9,year:"2026-2027",sheets:[mk("a","s1","Registre et inscriptions",true),mk("b","s2","Inscriptions renommées par le service",false),mk("c","s4","Entrées et sorties",true),mk("d","c_extra00001","Orientation",false),mk("e","s3","Registre et inscriptions",true,"arch")]}};
const G=R.recuGroups(sv,"2026-2027"),g=k=>G.find(x=>x.key===k);
ok(g("Registre et inscriptions").files.length===2&&g("Registre et inscriptions").status==="wip"&&g("Registre et inscriptions").done===1&&g("Registre et inscriptions").open[0].title==="Fichier b","fonction « Registre » : 2 fichiers, 1 terminé → « à terminer », fichier restant identifié");
ok(g("Registre et inscriptions").arch.length===1,"les fichiers archivés ne comptent pas dans le statut");
ok(g("Mouvements des élèves").status==="done"&&g("Mouvements des élèves").name==="Entrées et sorties","fonction renommée par le service : reconnue par ses documents, affichée sous son nouveau nom, « terminé »");
ok(g("Orientation").extra&&g("Orientation").status==="wip","fonction créée par le service : listée, « à terminer »");
ok(g("Statistiques et recensement (SIGE)").status==="none"&&g("Statistiques et recensement (SIGE)").files.length===0,"fonction sans fichier reçu : « rien reçu »");
// 4) relance par fonction
const body=R.fnBody({circ:"IEPP ABOBO",nom:"Le Directeur"},sv,{fn:"Registre et inscriptions",open:["Fichier b"]},"2026-2027");
ok(body.includes("terminer la fonction « Registre et inscriptions »")&&body.includes("• Fichier b")&&body.includes("IEPP ABOBO")&&body.includes("Le Directeur"),"message de relance : fonction, fichiers à terminer, signataire");
ok(R.fnBody({circ:"I",nom:"D"},sv,{fn:"X",open:[]},"2026-2027").includes("Aucun fichier n'a encore été reçu"),"fonction sans fichier : le message le dit");
