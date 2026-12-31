const fs=require("fs");global.window=global;global.CFG={APP_VERSION:"V2.0.0"};global.DAY=864e5;
global.document={head:{appendChild(){}},createElement:()=>({}),addEventListener(){}};global.addEventListener=()=>{};
global.CAT=[{id:"scolarite",name:"Scolarité",short:"Scol",items:[]}];global.SVCS=()=>CAT;global.schoolYear=()=>"2026-2027";global.persist=()=>true;global.$=()=>null;
global.esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));global.fdh=String;global.fdt=String;global.yl=String;
global.ST={lic:{circ:"IEPP ABOBO",nom:"X"},sheets:{}};global.vnavDraw=()=>{};global.view="docs";global.setView=()=>{};global.verCmp=()=>0;global.fAll=async()=>[];
let saved=null;global.saveFile=(n,b)=>{saved={n,b}};
eval(fs.readFileSync("www/travail.js","utf8"));
const C=window.__cards,ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
(async()=>{
 const real=fs.readFileSync(require("path").join(__dirname,"data","liste_eleves.csv"));
 const txt=await C.csvText({arrayBuffer:async()=>real.buffer.slice(real.byteOffset,real.byteOffset+real.byteLength)});
 const h={svc:"scolarite",doc:"s6",cols:["Nom","Prénoms","Matricule","Classe","École","IEPP","Année scolaire","Photo"],rows:[]};
 const n=C.csvInto(h,txt);
 ok(n===2&&h.rows[0][0]==="KOUASSI"&&h.rows[0][1]==="Aya Marie"&&h.rows[1][3]==="CM2"&&h.rows[1][7]==="EXEMPLE002.jpg","votre liste_eleves.csv : 2 élèves importés dans les bonnes colonnes ("+h.rows[0].join(" | ")+")");
 // même fichier, colonnes dans un autre ordre (par nom de colonne)
 const h2={cols:["Matricule","Nom","Prénoms","Classe","École","IEPP","Année scolaire","Photo"],rows:[]};C.csvInto(h2,txt);
 ok(h2.rows[0][0]==="EXEMPLE001"&&h2.rows[0][1]==="KOUASSI","colonnes dans un autre ordre : associées par leur nom");
 // Windows-1252
 const w=Buffer.from("Nom;Prénoms;Matricule\r\nÉBOUÉ;Amélie;M1\r\n","latin1");const t2=await C.csvText({arrayBuffer:async()=>w.buffer.slice(w.byteOffset,w.byteOffset+w.byteLength)});
 ok(t2.includes("ÉBOUÉ")&&t2.includes("Amélie"),"fichier Excel en Windows-1252 : accents conservés");
 // 23 élèves -> 3 pages de 10 max
 for(let i=0;i<21;i++)h.rows.push(["ELEVE"+i,"Prénom "+i,"M"+i,i<12?"CP1":"CE2","EPP Test","IEPP Test","2026-2027",""]);
 const L=C.cardRows(h),html=C.cardsDoc(L,{color:"#1557b0",design:"d2",ecole:"",iepp:"",annee:""},s=>null,false);
 ok(L.length===23,"23 cartes préparées");ok((html.match(/class="card d2"/g)||[]).length===23&&(html.match(/class="page"/g)||[]).length===3,"23 cartes sur 3 pages A4 (10 par page), modèle « bande latérale »");
 ok(html.includes("--c:#1557b0")&&html.includes("CARTE SCOLAIRE")&&html.includes("EXEMPLE001"),"couleur, titre et matricule présents");
 const evil=C.cardsDoc([{ri:0,nom:'<img src=x onerror=alert(1)>',prenoms:"A",matricule:"",classe:"",ecole:"",iepp:"",annee:""}],{color:"red;background:url(x)",design:"zz"},s=>null,false);
 ok(!evil.includes("<img src=x")&&evil.includes("--c:#0b6e4f")&&evil.includes("card d1"),"texte et couleur piégés : neutralisés");
 // registre matricule (colonnes anciennes : « Nom et prénoms »)
 const reg={cols:["Matricule","Nom et prénoms","Sexe","Date de naissance","Classe","Observations"],rows:[["12345A","KONE Mariam Fatou","F","01/01/2015","CE1",""],["999","TRAORE Ibrahim","M","","CM2",""]]};
 const R=C.cardRows(reg);ok(R[0].nom==="KONE"&&R[0].prenoms==="Mariam Fatou"&&R[1].nom==="TRAORE"&&R[1].classe==="CM2","registre matricule : « KONE Mariam Fatou » séparé en nom et prénoms");
 const r=C.rowFrom(h,{...R[0],ecole:"",iepp:"IEPP X",annee:"2026-2027"});ok(r[0]==="KONE"&&r[2]==="12345A"&&r[5]==="IEPP X","ligne de carte construite depuis le registre");
 // photos : appariement
 const m={[C.pkey("EXEMPLE001.jpg")]:{id:1},[C.pkey("M7")]:{id:2},"traore ibrahim":{id:3}};
 ok(C.findPh({photo:"EXEMPLE001.JPG",matricule:"",nom:"A",prenoms:"B"},m).id===1&&C.findPh({photo:"",matricule:"M7",nom:"A",prenoms:"B"},m).id===2&&C.findPh({photo:"",matricule:"",nom:"TRAORE",prenoms:"Ibrahim"},m).id===3,"photos retrouvées par nom de fichier, matricule ou « NOM Prénoms »");
 // export CSV protégé
 C.toCsv({title:"Cartes",cols:["Nom","Photo"],rows:[["=HYPERLINK(\"x\")","a.jpg"]]});const ab=Buffer.from(await saved.b.arrayBuffer()),out=ab.toString("utf8");
 ok(out.includes("\"'=HYPERLINK")&&(ab[0]===0xEF&&ab[1]===0xBB&&ab[2]===0xBF),"export CSV : formule Excel neutralisée, BOM conservé");
 ok(C.MODELE_CSV.includes("Nom;Prénoms;Matricule;Classe;Ecole;IEPP;Annee scolaire;Photo"),"modèle liste_eleves.csv identique au vôtre");
})();
