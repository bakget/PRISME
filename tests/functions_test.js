// Fonctions personnalisées : ajouter, renommer, masquer/supprimer des fonctions et des fichiers de leur service
const fs=require("fs"),path=require("path");global.window=global;global.CFG={APP_VERSION:"V2.0.0"};global.DAY=864e5;
global.document={head:{appendChild(){}},createElement:()=>({}),addEventListener(){}};global.addEventListener=()=>{};
require(path.join(__dirname,"..","www","catalogue.js"));global.CAT=window.CATALOGUE;global.SVCS=()=>CAT;global.schoolYear=()=>"2026-2027";global.persist=()=>true;global.$=()=>null;
global.esc=String;global.fdh=String;global.fdt=String;global.yl=String;global.view="docs";global.setView=()=>{};global.vnavDraw=()=>{};global.verCmp=()=>0;global.fAll=async()=>[];global.saveFile=()=>{};
global.ST={lic:{nom:"Agent",role:"service",service:"scolarite"},sheets:{},work:{}};
eval(fs.readFileSync(path.join(__dirname,"..","www","travail.js"),"utf8"));
const F=window.__fn,ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1},S="scolarite",total=()=>F.fnList(S).reduce((n,g)=>n+g.docs.length,0),n0=CAT.find(s=>s.id===S).items.length;
const base=F.fnList(S);
ok(base.length===3&&!base.some(g=>g.kind==="rest")&&total()===n0,"Scolarité : 3 fonctions du référentiel, "+n0+" documents, aucun « Autres documents »");
// ajouter une fonction
const f=F.fnAdd(S,"  Orientation   des élèves ");
ok(F.fnList(S).at(-1).name==="Orientation des élèves"&&F.fnList(S).at(-1).kind==="custom","fonction ajoutée (nom nettoyé), listée après celles du référentiel");
let e1="",e2="";try{F.fnAdd(S,"orientation DES élèves")}catch(e){e1=e.message}try{F.fnAdd(S,"   ")}catch(e){e2=e.message}
ok(/déjà ce nom/.test(e1)&&/nom/.test(e2),"nom en double ou vide refusé");
// ajouter des fichiers
const d1=F.docAdd(S,f.id,"Liste des élèves orientés","eleve"),d2=F.docAdd(S,f.id,"Décisions","custom","Nom, Classe ; Décision,\n Date");
ok(/^c_[a-z0-9]{10}$/.test(d1.id)&&d1.cols.join("|")==="Matricule|Nom et prénoms|Sexe|Date de naissance|Classe|Observations","fichier avec un modèle de colonnes existant");
ok(d2.cols.join("|")==="Nom|Classe|Décision|Date","fichier avec colonnes personnalisées");
let e3="";try{F.docAdd(S,f.id,"X","custom"," , ")}catch(e){e3=e.message}ok(/colonne/.test(e3),"colonnes personnalisées vides refusées");
ok(F.docAdd(S,f.id,"Z","custom",Array.from({length:20},(_,i)=>"C"+i).join(",")).cols.length===12,"12 colonnes au maximum");
// fichier de travail depuis un fichier personnalisé
const h=F.ensureSheet(S,d2.id,"Orientation des élèves","doc");
ok(h.title==="Décisions"&&h.cols.length===4&&h.fn==="Orientation des élèves"&&h.doc===d2.id,"ouvrir un fichier personnalisé crée un fichier de travail avec ses colonnes");
// renommer
const bi=base.find(g=>g.key==="Mouvements des élèves"),hs=F.ensureSheet(S,"s4","Mouvements des élèves","mouv");
F.fnRename(S,"Mouvements des élèves","Entrées et sorties");
ok(F.fnList(S).some(g=>g.name==="Entrées et sorties"&&g.key==="Mouvements des élèves")&&hs.fn==="Entrées et sorties","fonction du référentiel renommée (les fichiers déjà créés suivent)");
F.fnRename(S,f.id,"Orientation scolaire");ok(h.fn==="Orientation scolaire"&&F.fnList(S).some(g=>g.name==="Orientation scolaire"),"fonction personnelle renommée, fichiers mis à jour");
F.fnRename(S,"Mouvements des élèves","Mouvements des élèves");ok(F.fnList(S).some(g=>g.name==="Mouvements des élèves"),"retour au nom d'origine");
F.docRename(S,d2.id,"Décisions d'orientation");ok(h.title==="Décisions d'orientation","fichier renommé : le titre du fichier de travail suit");
// masquer une fonction du référentiel : aucun document perdu
const before=total();F.fnDelete(S,"Registre et inscriptions");const rest=F.fnList(S).find(g=>g.kind==="rest");
ok(rest&&rest.docs.length===6&&!F.fnList(S).some(g=>g.key==="Registre et inscriptions")&&total()===before,"fonction du référentiel masquée : ses 6 documents passent dans « Autres documents », rien n'est perdu");
F.fnRestore(S,"Registre et inscriptions");ok(F.fnList(S).some(g=>g.key==="Registre et inscriptions")&&!F.fnList(S).some(g=>g.kind==="rest"),"fonction restaurée");
// fichier personnel ajouté à une fonction du référentiel, puis fonction masquée
const d3=F.docAdd(S,"Registre et inscriptions","Liste des boursiers","doc");F.fnDelete(S,"Registre et inscriptions");
ok(F.fnList(S).find(g=>g.kind==="rest").docs.some(d=>d.id===d3.id),"fichier personnel d'une fonction masquée : visible dans « Autres documents »");F.fnRestore(S,"Registre et inscriptions");
// supprimer
const hd=F.ensureSheet(S,d1.id,"Orientation scolaire","eleve");hd.rows.push(["a","b","","","",""]);
ok(F.fnImpact(S,[d1.id,d2.id]).length===2,"avant suppression : 2 fichiers de travail concernés");
const gone=F.fnDelete(S,f.id);ok(gone.length===2&&!Object.values(ST.sheets).some(x=>x.doc===d1.id||x.doc===d2.id)&&!F.fnList(S).some(g=>g.key===f.id),"fonction personnelle supprimée avec ses fichiers de travail");
const d4=F.docAdd(S,"Registre et inscriptions","Temporaire","doc"),h4=F.ensureSheet(S,d4.id,"Registre et inscriptions","doc");
ok(F.docDelete(S,d4.id).length===1&&!ST.sheets[h4.id]&&!F.docItem(S,d4.id),"fichier personnel supprimé avec son fichier de travail");
let e5="";try{F.fnDelete(S,"__autres")}catch(e){e5=e.message}try{F.docRename(S,"s6","X")}catch(e){e5+="|"+e.message}ok(/ne peut pas/.test(e5)&&/propres fichiers/.test(e5),"« Autres documents » et les documents du référentiel ne se suppriment ni ne se renomment");
// synchronisation et restauration
const sv=CAT.find(s=>s.id===S),ok1=window.cleanSheets([{id:"1",doc:"c_ab12cd34ef",cols:["A"],rows:[["x"]],title:"T",fn:"F"},{id:"2",doc:"c_zz",cols:["A"],rows:[]},{id:"3",doc:"pirate",cols:["A"],rows:[]},{id:"4",doc:"s6",cols:["A"],rows:[]}],sv);
ok(ok1.length===2&&ok1.some(x=>x.doc==="c_ab12cd34ef")&&ok1.some(x=>x.doc==="s6"),"synchronisation : un fichier personnalisé valide passe, les identifiants falsifiés sont refusés");
ST.sheets.o={id:"o",svc:S,doc:"c_orphelin01",fn:"Ancienne fonction",cols:["A"],title:"Fichier retrouvé",rows:[],st:"actif"};
const orph=F.fnList(S).find(g=>g.kind==="rest");ok(orph&&orph.docs.some(d=>d.id==="c_orphelin01"&&d.orphan),"fichier restauré sans sa fonction (réinstallation) : retrouvé dans « Autres documents »");
