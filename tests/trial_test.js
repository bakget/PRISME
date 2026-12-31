// Zone d'essai gratuit : visible tant que le programme est ouvert, un essai par appareil, rien n'est effacé sur un appareil déjà équipé
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"..","www","index.html"),"utf8"),src=[...html.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].pop()[1];
const trial=src.slice(src.indexOf("const TR=CFG.TRIAL"),src.indexOf("/*COMPTES-DEBUT*/")),blk=/\/\*COMPTES-DEBUT\*\/[\s\S]*?\/\*COMPTES-FIN\*\//.exec(src)[0],bl=/const blank=\(\)=>\(\{[\s\S]*?\}\);/.exec(src)[0];
const ow=(/const ownerKey=[^\n]*\n/.exec(src)||["const ownerKey=l=>l.cid+\"|\"+l.role+\"|\"+(l.service||\"\");\n"])[0];
const store=new Map();global.localStorage={get length(){return store.size},key:i=>[...store.keys()][i],getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
const els={er:{textContent:""},tn:{value:"Mme Diallo"},tc:{value:"IEPP Test"},tp:{value:"examens"}};
const code=`const KEY="iepp3",DAY=864e5,CFG={TRIAL:{ENABLED:true,DAYS:365,END:"2027-12-31"}};const esc=String,fdt=String,CAT=[{id:"examens",name:"Service des Examens"}];let _db=null;${bl}
let ST=blank(),DBN="iepp3";const persist=()=>true,$=id=>els[id],showGate=x=>{gate=x},enterApp=()=>{entered=true};let gate="",entered=false;${ow}
${blk}
${trial}
const ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
(async()=>{
 ST={...blank(),owner:"CI|iepp|",lic:{role:"iepp",cid:"CI",code:"IEPP.x",circ:"IEPP A",nom:"Dir",exp:Date.now()+1e9},work:{d1:{v:true}}};
 ok(trialAvail()&&trialOn(),"appareil déjà équipé d'un compte IEPP : l'onglet d'essai est visible et l'essai peut démarrer");
 await startTrial();
 ok(entered&&ST.lic.trial&&ST.owner.startsWith("ESSAI")&&ST.trialUsed&&!ST.work.d1,"essai démarré dans un compte séparé (les données de l'IEPP ne sont pas visibles)");
 const st=JSON.parse(localStorage.getItem("iepp3:acct:CI|iepp|"));ok(st&&st.work.d1&&st.lic.code==="","compte IEPP mis de côté avec ses données, sans son code : rien n'est effacé");
 ok(trialAvail()&&!trialOn(),"après l'essai : l'onglet reste visible mais un seul essai par appareil");
 const tk=ST.owner;await switchOwner("CI|iepp|");ok(ST.work.d1&&!ST.lic.trial&&acctList().some(a=>a.k===tk&&a.lic.trial),"retour au compte IEPP : l'essai est rangé et listé");
 await switchOwner(tk);ok(ST.lic.trial&&ST.lic.exp>Date.now(),"« Reprendre » l'essai : sa licence est retrouvée sans code, tant qu'elle est valable");
 const real=Date.now;Date.now=()=>Date.UTC(2028,0,1);ok(!trialAvail()&&!trialOn(),"après fin 2027 : la zone d'essai disparaît");Date.now=real;
 TR.ENABLED=false;ok(!trialAvail(),"ENABLED=false (config.js) : zone d'essai coupée");
})();`;
eval(code);
