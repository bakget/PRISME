const crypto=require("crypto"),fs=require("fs"),http=require("http"),zlib=require("zlib"),{spawn}=require("child_process");
const MODE=process.argv[2]||"node",PORT=MODE==="node"?3997:3996;
const {privateKey,publicKey}=crypto.generateKeyPairSync("ec",{namedCurve:"P-256"});
const jwk=publicKey.export({format:"jwk"}),pub=Buffer.concat([Buffer.from([4]),Buffer.from(jwk.x,"base64url"),Buffer.from(jwk.y,"base64url")]).toString("base64url");
const day=Math.floor(Date.now()/864e5)-1,mk=o=>{const pl=Buffer.from(JSON.stringify({i:day,d:365,...o}));return "IEPP."+pl.toString("base64url")+"."+crypto.sign("sha256",pl,{key:privateKey,dsaEncoding:"ieee-p1363"}).toString("base64url")};
const SVC=mk({r:"s",s:"examens",c:"CI-TEST",n:"T"}),IEP=mk({r:"i",c:"CI-TEST",n:"T"});
let srv;
if(MODE==="node"){fs.rmSync("/tmp/syncenc",{recursive:true,force:true});srv=spawn("node",["sync-serveur/server.js"],{env:{...process.env,PORT:String(PORT),DATA_DIR:"/tmp/syncenc",ADMIN_PUBLIC_KEY:pub}})}
else{const core=require(require("path").join(__dirname,"..","sync-firebase","functions","core.js")),M={svc:{},msgs:{},files:{},blobs:{}},store={getSvc:async(c,s)=>M.svc[c+s]?JSON.parse(zlib.gunzipSync(M.svc[c+s].z)):null,putSvc:async(c,s,o)=>{M.svc[c+s]={cid:c,service:s,z:zlib.gzipSync(Buffer.from(JSON.stringify(o)))}},allSvc:async c=>{const o={};for(const k in M.svc)if(M.svc[k].cid===c)o[M.svc[k].service]=JSON.parse(zlib.gunzipSync(M.svc[k].z));return o},getMsgs:async c=>M.msgs[c]||[],updateMsgs:async(c,f)=>{M.msgs[c]=f(M.msgs[c]||[])},getFiles:async(c,sl)=>({list:(M.files[c+"|"+sl]||{}).list||[],fat:(M.files[c+"|"+sl]||{}).fat||0}),setFiles:async(c,sl,list,fat)=>{M.files[c+"|"+sl]={list,fat}},putBlob:async(c,sl,i,b)=>{M.blobs[c+"|"+sl+"|"+i]=b},getBlob:async(c,sl,i)=>M.blobs[c+"|"+sl+"|"+i]||null,delBlob:async(c,sl,i)=>{delete M.blobs[c+"|"+sl+"|"+i]}},KEY=core.mkKey(pub);
 srv=http.createServer((q,r)=>{let d="";q.on("data",x=>d+=x);q.on("end",async()=>{const[s,j]=await core.handle(JSON.parse(d||"{}"),store,KEY);r.writeHead(s,{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"});r.end(JSON.stringify(j))})}).listen(PORT);srv.kill=()=>srv.close()}
global.smsgDbg=()=>"";const ok=(c,m)=>{console.log((c?"✔":"✘")+" ["+MODE+"] "+m);if(!c)process.exitCode=1};
(async()=>{await new Promise(r=>setTimeout(r,700));
 global.window=global;global.CFG={SYNC_URL:"http://localhost:"+PORT};global.DAY=864e5;
 global.document={head:{appendChild(){}},createElement:()=>({}),addEventListener(){}};global.addEventListener=()=>{};
 global.CAT=[{id:"examens",name:"Service des Examens",short:"Examens",icon:"📝",c2:"#000",items:["e1","e2"].map(id=>({id,label:id}))}];
 global.SVCS=()=>ST.lic.role==="iepp"?CAT:CAT.filter(s=>s.id===ST.lic.service);global.schoolYear=()=>"2026-2027";global.persist=()=>true;global.$=()=>null;global.esc=String;global.fdh=String;global.fdt=String;global.yl=String;
 global.b64u={e:u=>Buffer.from(u).toString("base64url"),d:s=>new Uint8Array(Buffer.from(s,"base64url"))};global.enc=s=>new TextEncoder().encode(s);global.dec=u=>new TextDecoder().decode(u);
 global.vnavDraw=()=>{};global.drawXch=()=>{};global.render=()=>{};global.view="docs";global.setView=()=>{};global.copyText=()=>{};global.digits=String;global.openUrl=()=>{};global.saveFile=()=>{};global.FILES=[];global.fAll=async()=>FILES.slice();global.fGet=async i=>FILES.find(f=>f.id===i);global.fPut=async f=>{FILES=FILES.filter(x=>x.id!==f.id);FILES.push(f)};global.fDel=async i=>{FILES=FILES.filter(x=>x.id!==i)};global.fClear=async()=>{FILES=[]};
 eval(fs.readFileSync("www/travail.js","utf8"));
 const raw=async(code,extra={})=>(await fetch("http://localhost:"+PORT+"/api/sync",{method:"POST",body:JSON.stringify({code,...extra})})).text();
 const PW="K7MQ-4XPD-RT9W";
 global.ST={syncPass:PW,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{e1:{v:true,by:"M. Koné",at:Date.now()}},recv:{},inbox:[],sheets:{a:{id:"a",svc:"examens",doc:"e1",fn:"Calendrier",cols:["Date","Épreuve"],rows:[["20/12","Mathématiques secrètes"]],title:"Calendrier confidentiel",st:"actif",year:"2026-2027",by:"M. Koné",at:Date.now()}}};
 await syncNow(true);ok(ST.syncAt>0,"service : envoi chiffré réussi");
 let t=await raw(IEP);ok(!/secrètes|confidentiel|Koné/.test(t)&&t.includes('"enc"'),"le serveur ne contient aucun texte lisible (seulement « enc »)");
 const msg={v:1,id:"m1",c:"CI-TEST",n:"IEPP TEST",f:"M. Directeur",to:["examens"],at:Date.now(),s:"Rappel urgent",t:"Envoyez les notes secrètes",d:"2027-01-10"};
 global.ST={syncPass:PW,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"M. Directeur"},work:{},recv:{},sheets:{},outbox:[msg]};await syncNow();
 ok(ST.recv.examens&&ST.recv.examens.nom==="M. Koné"&&ST.recv.examens.sheets[0].rows[0][1]==="Mathématiques secrètes","IEPP : déchiffre et lit le travail du service");
 t=await raw(SVC);ok(!/Rappel urgent|secrètes/.test(t)&&t.includes('"enc"'),"le message de l'IEPP est chiffré sur le serveur");
 global.ST={syncPass:PW,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{}};await syncNow();
 ok(ST.inbox.length===1&&ST.inbox[0].subj==="Rappel urgent"&&ST.inbox[0].text.includes("secrètes"),"service : message déchiffré dans sa zone");
 global.ST={syncPass:"AAAA-BBBB-CCCC",lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();
 ok(!ST.recv.examens&&ST.syncWarn&&ST.syncWarn.examens==="PWX","mauvais mot de passe : rien lu, avertissement « différent »");
 global.ST={syncPass:"",lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();
 ok(!ST.recv.examens&&ST.syncWarn&&ST.syncWarn.examens==="PWM","sans mot de passe : avertissement « à saisir »");
 global.ST={syncPass:"",lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{e1:{v:true}},recv:{},inbox:[],sheets:{}};await syncNow(true);
 global.ST={syncPass:"",lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();ok(ST.recv.examens&&ST.recv.examens.items.e1,"sans mot de passe : mode clair toujours compatible");

 // --- réinstallation : données retrouvées depuis le serveur
 const PW2="K7MQ-4XPD-RT9W";
 global.ST={syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{e1:{v:true,by:"M. Koné",at:1}},recv:{},inbox:[],sheets:{a:{id:"a",svc:"examens",doc:"e1",fn:"Cal",cols:["Date","Épreuve"],rows:[["20/12","Maths"]],title:"Cal",st:"actif",year:"2026-2027",by:"K",at:5}}};await syncNow(true);
 global.ST={syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{}};await syncNow();
 ok(ST.work.e1&&ST.work.e1.v===true&&ST.sheets.a&&ST.sheets.a.rows[0][1]==="Maths"&&ST.syncRestored>0,"réinstallation : documents et fichiers retrouvés depuis le serveur");
 global.ST={syncPass:"",lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{}};await syncNow();
 ok(!ST.work.e1&&!ST.syncRestored,"mot de passe absent : rien restauré (avertissement), aucune écrasement du serveur");
 global.ST={syncPass:PW2,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{d1:{v:true,by:"X",at:2}},recv:{},sheets:{z:{id:"z",svc:"examens",doc:"e2",fn:"F",cols:["A"],rows:[["1"]],title:"IEPP perso",st:"actif",year:"2026-2027",by:"X",at:3}},outbox:[]};await syncNow(true);
 global.ST={syncPass:PW2,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();
 ok(ST.sheets.z&&ST.sheets.z.title==="IEPP perso"&&ST.recv.examens,"IEPP réinstallé : ses fichiers sont retrouvés et le travail des services reçu");
 // --- réinitialisation volontaire : le serveur est vidé et ne restaure plus rien
 global.ST={syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{},syncSig:"reset"};await syncNow(true);
 global.ST={syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{}};await syncNow();
 ok(!ST.work.e1&&Object.keys(ST.sheets).length===0,"après réinitialisation : plus rien n'est restauré");

 // --- fichiers insérés : envoyés à l'IEPP, chiffrés, retrouvés après réinstallation
 const SV=()=>({syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{e1:{v:true,by:"K",at:1}},recv:{},inbox:[],sheets:{a:{id:"a",svc:"examens",doc:"e1",fn:"Cal",cols:["A"],rows:[["x"]],title:"Cal",st:"actif",year:"2026-2027",by:"K",at:5}}});
 const bytes=n=>{const u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=(i*31+7)%256;return u};
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),pdf=bytes(300000);
 global.FILES=[{id:"f1",service:"examens",year:"2026-2027",name:"rapport-secret.pdf",size:pdf.length,title:"Rapport confidentiel",item:"e1",sheet:"a",by:"K",at:7,blob:new Blob([pdf])},
  {id:"ph",service:"examens",name:"photo-eleve.jpg",size:5,hide:true,blob:new Blob([bytes(5)])},{id:"big",service:"examens",name:"enorme.mp4",size:6*1024*1024,blob:new Blob([bytes(10)])}];
 global.ST=SV();await syncNow(true);
 ok(ST.fup&&ST.fup.f1&&!ST.fup.ph&&!ST.fup.big,"service : fichier inséré envoyé ; photo d'élève et fichier de plus de 5 Mo non envoyés");
 t=await raw(IEP);ok(!/rapport-secret|confidentiel/.test(t)&&/"files"/.test(t),"serveur : nom et titre du fichier chiffrés (rien de lisible)");
 const dl=await fetch("http://localhost:"+PORT+"/api/sync",{method:"POST",body:JSON.stringify({code:IEP,act:"get",svc:"examens",id:"f1"})}).then(r=>r.json());
 ok(dl.data&&!dl.data.includes("rapport")&&dl.data.includes("."),"serveur : contenu stocké chiffré");
 global.FILES=[];global.ST={syncPass:PW2,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();
 const rf=ST.recv.examens.files;ok(rf&&rf.length===1&&rf[0].name==="rapport-secret.pdf"&&rf[0].title==="Rapport confidentiel"&&rf[0].sheet==="a"&&rf[0].size===pdf.length,"IEPP : voit le fichier (nom, titre, fichier de travail), déchiffrés");
 ok(same(await window.__fn.files.remoteFile("examens","f1"),pdf),"IEPP : télécharge le fichier, identique octet par octet");
 await fetch("http://localhost:"+PORT+"/api/sync",{method:"POST",body:JSON.stringify({code:IEP,act:"put",id:"ifile",meta:{id:"ifile",size:3,name:"interne.txt"},data:"QUFB"})});
 const e6=await fetch("http://localhost:"+PORT+"/api/sync",{method:"POST",body:JSON.stringify({code:SVC,act:"get",svc:"_iepp",id:"ifile"})}).then(r=>r.status);
 const e6b=await fetch("http://localhost:"+PORT+"/api/sync",{method:"POST",body:JSON.stringify({code:IEP,act:"get",id:"ifile"})}).then(r=>r.status);
 ok(e6===404&&e6b===200,"un service ne peut pas lire les fichiers de l'IEPP ni d'un autre service ; l'IEPP lit les siens");
 // réinstallation : fichier retrouvé, rien n'est effacé du serveur
 global.FILES=[];global.ST={syncPass:PW2,lic:{role:"service",service:"examens",cid:"CI-TEST",code:SVC,nom:"M. Koné"},work:{},recv:{},inbox:[],sheets:{}};await syncNow();
 ok(ST.pendingDl===undefined||ST.pendingDl.length===0,"réinstallation : liste des fichiers à retrouver traitée");
 ok(FILES.length===1&&FILES[0].id==="f1"&&FILES[0].name==="rapport-secret.pdf"&&FILES[0].sheet==="a"&&same(new Uint8Array(await FILES[0].blob.arrayBuffer()),pdf),"réinstallation : fichier retrouvé sur le serveur, identique, rattaché à son fichier de travail");
 await syncNow(true);global.ST.lic.role==="service";
 global.ST={syncPass:PW2,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();ok(ST.recv.examens.files.length===1,"après la restauration : le fichier est toujours sur le serveur");
 // suppression locale -> retiré du serveur
 global.FILES=[];global.ST=SV();global.FILES=[{id:"f1",name:"x.pdf",size:3,title:"x",sheet:"a",service:"examens",at:1,blob:new Blob([bytes(3)])}];await syncNow(true);global.FILES=[];await syncNow(true);
 global.ST={syncPass:PW2,lic:{role:"iepp",cid:"CI-TEST",code:IEP,nom:"X"},work:{},recv:{},sheets:{},outbox:[]};await syncNow();ok(ST.recv.examens.files.length===0,"fichier supprimé par le service : retiré aussi chez l'IEPP");
 let e7="";try{await window.__fn.files.remoteFile("examens","f1")}catch(e){e7=e.message}ok(/introuvable/.test(e7),"fichier supprimé : le téléchargement est refusé");
 // état affiché
 global.ST=SV();ok(/en attente/.test(window.__fn.files.syncBadge())||/première/i.test(window.__fn.files.syncBadge()),"état d'envoi : « en attente » avant la synchronisation");await syncNow(true);ok(/synchronisé avec l'IEPP/.test(window.__fn.files.syncBadge()),"état d'envoi : « synchronisé avec l'IEPP » après");
 srv.kill();setTimeout(()=>process.exit(process.exitCode||0),200)})().catch(e=>{console.error(e);srv.kill();process.exit(1)});
