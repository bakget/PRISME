/* PRISME — Fonctions des services et fichiers de travail (modifier, enregistrer, aperçu, imprimer, PDF, Word, archiver, effacer, supprimer, insérer des fichiers) */
(function(){"use strict";
const P={
 doc:["N°","Intitulé / objet","Référence ou date","Signataire / responsable","Observations"],
 courrier:["N° d'ordre","Date","Expéditeur / destinataire","Objet","Suite donnée"],
 reunion:["Date","Objet / activité","Lieu","Participants","Décisions prises","Responsable"],
 indic:["Indicateur","Valeur obtenue","Cible","Période","Observations"],
 prog:["Date","Classe","Discipline","Contenu / leçon","Période","Observations"],
 suivi:["Date","Classe / école","Élève, groupe ou objet","Constat","Action menée","Statut"],
 inspect:["Date","École","Enseignant / directeur","Classe","Note /20","Recommandations"],
 inv:["Désignation","Quantité","État","Lieu","Observations"],
 plan:["Date","Activité","Lieu / école","Responsable","Statut"],
 notes:["Matricule","Nom et prénoms","Classe","Moyenne /20","Rang","Observations"],
 cepe:["N° de table","Nom et prénoms","École","Date de naissance","Sexe","Résultat"],
 pers:["Matricule","Nom et prénoms","Grade / fonction","École / poste","Date de prise de service","Observations"],
 conge:["Nom et prénoms","Motif","Du","Au","Décision","Observations"],
 form:["Nom et prénoms","Formation / besoin","Organisme","Période","Statut"],
 compta:["Date","Libellé","N° de pièce","Recette (FCFA)","Dépense (FCFA)","Observations"],
 cotis:["Date","Parent / rubrique","N° de reçu","Montant (FCFA)","Observations"],
 eleve:["Matricule","Nom et prénoms","Sexe","Date de naissance","Classe","Observations"],
 mouv:["Date","Nom et prénoms","Entrée / sortie / transfert","École d'origine ou d'accueil","Classe","Observations"],
 incid:["Date","Élève ou personne","Faits","Mesure prise","Responsable","Suite"]};
/* service → fonctions : [nom, modèle de colonnes, documents du référentiel] */
const FN={
 direction:[["Organisation et actes officiels","doc",["d1","d2","d3","d4"]],["Gestion du courrier","courrier",["d5"]],["Planification et conseils de direction","reunion",["d6","d7"]],["Pilotage et rapports à la DRENA","indic",["d8","d9"]]],
 pedagogie:[["Programmes et préparation des leçons","prog",["p1","p2","p3","p4","p6"]],["Suivi des élèves et remédiations","suivi",["p5","p9","p11"]],["Inspection pédagogique","inspect",["p7","p8"]],["Matériel didactique","inv",["p10"]]],
 examens:[["Calendrier, sujets et barèmes","plan",["e1","e2","e3"]],["Notes, délibérations et résultats","notes",["e4","e5","e9"]],["Examen du CEPE","cepe",["e6","e7"]],["Analyse des évaluations","indic",["e8"]]],
 personnel:[["Dossiers et registre du personnel","pers",["r1","r2","r7","r8"]],["Présences, congés et sanctions","conge",["r3","r6"]],["Formation et notation","form",["r4","r5","r9"]]],
 finances:[["Budget, caisse et rapports","compta",["f1","f2","f3","f6"]],["Cotisations et COGES","cotis",["f4","f9"]],["Patrimoine et audit","inv",["f5","f8"]],["Rémunérations","pers",["f7"]]],
 scolarite:[["Registre et inscriptions","eleve",["s1","s2","s3","s6","s7","s9"]],["Mouvements des élèves","mouv",["s4"]],["Statistiques et recensement (SIGE)","indic",["s5","s8"]]],
 inspection:[["Programmation et tournées","plan",["i1","i2"]],["Visites et évaluations","inspect",["i3","i4","i5","i9"]],["Suivi, réclamations et rapports","suivi",["i6","i7","i8"]]],
 vie:[["Discipline et incidents","incid",["v1","v2"]],["Parents et partenaires","reunion",["v3","v4","v7"]],["Cantine, activités, hygiène et santé","plan",["v5","v6","v8","v9"]]]};
const st=document.createElement("style");st.textContent=`
#wked,#wkpv{position:fixed;inset:0;z-index:80;background:#f8fafc;overflow:auto;display:none}
.wk-p{max-width:1240px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 40px}
.wk-t{display:flex;gap:10px;align-items:center;margin-bottom:8px}.wk-p label{display:block;font-size:13px;font-weight:600;margin:8px 0 2px}
.wk-p>input{width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit}
.wk-b{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;align-items:center}.wk-b label.btn{margin:0;cursor:pointer}
.wk-x{overflow-x:auto;border:1px solid var(--bd);border-radius:12px;background:#fff}
.wk-x table{border-collapse:collapse;width:100%}.wk-x th{background:#f1f5f9;font-size:12px;text-align:left;padding:8px;white-space:nowrap}
.wk-x td{border-top:1px solid #f1f5f9;padding:3px;vertical-align:top;min-width:130px}.wk-x td:last-child{min-width:0}
.wk-x textarea{width:100%;border:1px solid transparent;border-radius:6px;padding:6px;font:13px/1.3 system-ui,sans-serif;resize:vertical}.wk-x textarea:focus{border-color:#fb923c;background:#fff7ed}
.wk-m{font-weight:700;color:#166534;min-height:20px;font-size:14px}
#wkpv iframe{width:100%;height:calc(100% - 64px);border:0;background:#fff;display:block}.wk-pt{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px;background:#fff;border-bottom:1px solid var(--bd)}
.wtabs{display:flex;gap:8px;margin-top:10px}.wtabs button{flex:1;padding:10px;border-radius:10px;border:1px solid var(--bd);background:#fff;font-weight:700;color:#334155}.wtabs button.on{background:var(--o2);color:#fff;border-color:var(--o2)}
#gs{margin-bottom:12px;position:relative}#gs input{width:100%;padding:12px;border:1px solid #cbd5e1;border-radius:12px;font:inherit;background:#fff}
#gsr{position:absolute;left:0;right:0;top:100%;z-index:20;background:#fff;border:1px solid var(--bd);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);max-height:60vh;overflow:auto;margin-top:4px}#gsr[hidden]{display:none}
#gsr button{display:flex;gap:10px;width:100%;text-align:left;border:0;background:#fff;padding:10px 12px;border-top:1px solid #f1f5f9;align-items:center}#gsr button:hover{background:#fff7ed}#gsr small{display:block;color:var(--mu);font-size:12px}
#mb{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:12px;z-index:60;width:48px;height:48px;border-radius:14px;border:0;background:var(--o2,#ea580c);box-shadow:0 4px 14px rgba(0,0,0,.28);display:none;flex-direction:column;gap:5px;align-items:center;justify-content:center;cursor:pointer;padding:0}
#mb span{display:block;width:22px;height:3px;border-radius:2px;background:#fff}body.gated #mb{display:none!important}
#mnu{position:fixed;inset:0;z-index:75;background:rgba(15,23,42,.55);display:none}
.mn-p{position:absolute;top:0;right:0;bottom:0;width:min(88vw,360px);background:#fff;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:-8px 0 30px rgba(0,0,0,.25)}
.mn-h{display:flex;justify-content:space-between;align-items:center;font-size:18px;margin-bottom:8px}.mn-h button{border:0;background:#f1f5f9;border-radius:10px;width:44px;height:44px;font-size:18px;cursor:pointer}
.mn-u{background:#fff7ed;border:1px solid #fed7aa;border-radius:14px;padding:12px;margin-bottom:8px}.mn-u b{display:block;font-size:16px}.mn-u small{display:block;color:#475569;font-size:13px;margin-top:2px}
.mn-i{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:12px;border:0;background:none;border-radius:12px;font:inherit;font-size:16px;min-height:50px;cursor:pointer;color:#0f172a}.mn-i:hover,.mn-i:focus-visible{background:#f1f5f9}.mn-i.on{background:#fff7ed;color:#9a3412}.mn-i.out{color:#b91c1c}
.mn-i span{font-size:22px;width:28px;text-align:center}.mn-i b{flex:1;font-weight:600}.mn-i em{font-style:normal;font-size:12px;font-weight:700;background:#ffedd5;color:#9a3412;border-radius:999px;padding:3px 9px}.mn-i em.r{background:#dc2626;color:#fff}
.mn-p hr{border:0;border-top:1px solid #e2e8f0;margin:6px 4px}.mn-f{color:#64748b;font-size:12px;text-align:center;margin-top:14px;line-height:1.6}
@media print{#mb,#mnu{display:none!important}}
@media print{#wked,#wkpv,#gs{display:none!important}}`;document.head.appendChild(st);

const uid=()=>crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();
const slug=t=>(String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"").slice(0,50)||"fichier")+"-"+new Date().toISOString().slice(0,10);
const rowsOf=h=>h.rows.length?h.rows:Array.from({length:15},()=>h.cols.map(()=>""));
const svcOf=h=>CAT.find(s=>s.id===h.svc)||{name:"",short:"",c2:"#9a3412",icon:"📁"};
const EXT=["pdf","jpg","jpeg","png","webp","doc","docx","xls","xlsx","ppt","pptx","txt","csv","odt","ods"];
let cur=null,dirty=false,wsvc=null,wmode="actif",wq="";
const nm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();

/* ---------- Signatures, cachet, date et heure ---------- */
const SG=[["s2","Deuxième signature","Le directeur / l'inspecteur"],["st","Cachet","Cachet"],["s1","Signature du responsable","Le responsable"]];
const sigOf=h=>h.sig||{s1:1,s2:0,st:1};
const sgsel=h=>SG.filter(([k])=>sigOf(h)[k]).map(([k,n,dl])=>{const g=(ST.sigs||{})[k]||{};return{k,label:g.label||dl,src:g.img||""}});
const stamp=()=>{const d=new Date();return d.toLocaleDateString("fr-FR")+" à "+d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})};
const img=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(new Error("Image illisible"));i.src=src});
async function prep(file,clear){const u=URL.createObjectURL(file);try{const i=await img(u),sc=Math.min(1,360/i.width,160/i.height),w=Math.max(1,Math.round(i.width*sc)),hh=Math.max(1,Math.round(i.height*sc)),c=document.createElement("canvas");c.width=w;c.height=hh;const x=c.getContext("2d");x.drawImage(i,0,0,w,hh);
 if(clear){const d=x.getImageData(0,0,w,hh),q=d.data;for(let k=0;k<q.length;k+=4){const l=.3*q[k]+.59*q[k+1]+.11*q[k+2];if(l>195)q[k+3]=0;else if(l>150)q[k+3]=Math.round(255*(195-l)/45)}x.putImageData(d,0,0)}
 return c.toDataURL("image/png")}finally{URL.revokeObjectURL(u)}}

/* ---------- Document imprimable (aperçu, impression, Word) ---------- */
function html(h,parts){const s=svcOf(h),l=ST.lic,sel=sgsel(h);
 const t=`<table><thead><tr>${h.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rowsOf(h).map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
 const sg=sel.length?`<table class="sg"><tr>${SG.map(([k])=>{const g=sel.find(x=>x.k===k);if(!g)return"<td></td>";let im=`<div style="height:62px"></div>`;
  if(g.src){if(parts){parts.push({k,d:g.src.split(",")[1]});im=`<img src="file:///c:/prisme/${k}.png" height="62">`}else im=`<img src="${g.src}" style="height:62px">`}
  return `<td><b>${esc(g.label)}</b><br>${im}${k==="s1"?`<br>${esc(l.nom)}`:""}</td>`}).join("")}</tr></table>`:"";
 return `<!doctype html><html lang="fr" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(h.title)}</title><style>@page{size:A4 landscape;margin:14mm}@page Section1{size:841.9pt 595.3pt;mso-page-orientation:landscape;margin:36pt}div.Section1{page:Section1}
body{font:12px Arial,sans-serif;color:#000}h1{font-size:18px;margin:10px 0 2px}p{margin:2px 0}table{border-collapse:collapse;width:100%;margin-top:10px}th,td{border:1px solid #000;padding:5px;vertical-align:top;font-size:11px;min-height:22px;height:22px}th{background:#e5e7eb;text-align:left}tr{page-break-inside:avoid}.f{margin-top:18px;text-align:right}.sg{margin-top:8px;page-break-inside:avoid}.sg td{border:0;text-align:center;width:33%;height:auto}</style></head><body><div class="Section1">
<p><b>RÉPUBLIQUE DE CÔTE D'IVOIRE</b> — Union · Discipline · Travail</p><p>Ministère de l'Éducation Nationale et de l'Alphabétisation (MENA)</p><p><b>${esc(l.circ)}</b> — ${esc(s.name)}</p><h1>${esc(h.title)}</h1><p>Année scolaire ${yl(h.year)} · Édité le ${stamp()}</p>${t}
<p class="f">Fait le ${stamp()}</p>${sg}</div></body></html>`}

/* ---------- PDF réel, fabriqué sur l'appareil (sans internet) ---------- */
const MAP={"œ":156,"Œ":140,"€":128,"’":146,"‘":145,"“":147,"”":148,"–":150,"—":151,"…":133,"•":149};
const bytes=s=>{let o="";for(const ch of String(s)){const c=MAP[ch]||ch.charCodeAt(0);if(c>255)continue;o+=c<32?" ":String.fromCharCode(c)}return o.replace(/[\\()]/g,m=>"\\"+m)};
const wrap=(t,n)=>{const out=[];for(const p of String(t).split(/\n/)){let line="";for(let w of p.split(/\s+/)){while(w.length>n){if(line){out.push(line);line=""}out.push(w.slice(0,n));w=w.slice(n)}if((line+" "+w).trim().length>n){out.push(line);line=w}else line=(line+" "+w).trim()}out.push(line)}return out};
async function pix(src){const i=await img(src),c=document.createElement("canvas");c.width=i.width;c.height=i.height;const x=c.getContext("2d");x.drawImage(i,0,0);const d=x.getImageData(0,0,c.width,c.height).data,n=c.width*c.height,rgb=new Uint8Array(n*3),a=new Uint8Array(n);
 for(let k=0;k<n;k++){rgb[3*k]=d[4*k];rgb[3*k+1]=d[4*k+1];rgb[3*k+2]=d[4*k+2];a[k]=d[4*k+3]}return{w:c.width,h:c.height,rgb,a}}
async function defl(u){try{if(!window.CompressionStream)return null;return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer())}catch(e){return null}}
const bs=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return s};
async function pdf(h){const W=842,H=595,M=34,fs=8,lh=10.5,pd=3,rows=rowsOf(h),cols=h.cols;
 const wt=cols.map((c,i)=>Math.max(10,Math.min(30,Math.max(c.length,...rows.map(r=>String(r[i]||"").length))*.6+6))),sm=wt.reduce((a,b)=>a+b,0),cw=wt.map(w=>w/sm*(W-2*M)),pages=[],sel=sgsel(h),ims=[];let c,y;
 for(const g of sel)if(g.src){try{const p=await pix(g.src);ims.push({k:g.k,...p})}catch(e){}}
 const T=(x,yy,s,f,z)=>`BT /F${f||1} ${z||fs} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td (${bytes(s)}) Tj ET\n`,np=()=>{if(c!==undefined)pages.push(c);c="";y=H-M};
 const cell=(r,hd)=>{const cells=r.map((v,i)=>wrap(v,Math.floor((cw[i]-2*pd)/(fs*.58)))),rh=Math.max(1,...cells.map(a=>a.length))*lh+2*pd;if(y-rh<M+30){np();if(!hd)hdr()}
  let x=M,s="";cells.forEach((a,i)=>{s+=(hd?`0.9 g ${x.toFixed(1)} ${(y-rh).toFixed(1)} ${cw[i].toFixed(1)} ${rh} re f 0 g `:"")+`${x.toFixed(1)} ${(y-rh).toFixed(1)} ${cw[i].toFixed(1)} ${rh} re S\n`;a.forEach((t,k)=>s+=T(x+pd,y-pd-fs-k*lh+1.5,t,hd?2:1));x+=cw[i]});c+=s;y-=rh};
 const hdr=()=>cell(cols,true);
 np();c+=T(M,y-8,"RÉPUBLIQUE DE CÔTE D'IVOIRE — Union · Discipline · Travail",2,10);y-=14;c+=T(M,y-8,"Ministère de l'Éducation Nationale et de l'Alphabétisation (MENA)",1,9);y-=12;
 c+=T(M,y-8,ST.lic.circ+" — "+svcOf(h).name,1,9);y-=18;c+=T(M,y-10,h.title,2,14);y-=18;c+=T(M,y-8,"Année scolaire "+yl(h.year)+" · Édité le "+stamp(),1,9);y-=16;hdr();
 rows.forEach(r=>cell(r));y-=20;if(y<M+(sel.length?110:30))np();
 c+=T(W-M-250,y,"Fait le "+stamp(),1,9);y-=16;
 if(sel.length){const X={s2:M,st:W/2-100,s1:W-M-200};sel.forEach(g=>{const x=X[g.k];c+=T(x,y-8,g.label,2,9);const m=ims.findIndex(q=>q.k===g.k);
  if(m>=0){const q=ims[m],sc=Math.min(180/q.w,56/q.h),iw=q.w*sc,ih=q.h*sc;c+=`q ${iw.toFixed(1)} 0 0 ${ih.toFixed(1)} ${x.toFixed(1)} ${(y-14-ih).toFixed(1)} cm /Im${m+1} Do Q\n`}
  if(g.k==="s1")c+=T(x,y-80,ST.lic.nom,1,8)})}
 pages.push(c);
 const N=pages.length,off=[];let o="%PDF-1.4\n";const add=s=>{off.push(o.length);o+=`${off.length} 0 obj\n${s}\nendobj\n`},base=5+2*N;
 add("<</Type/Catalog/Pages 2 0 R>>");add(`<</Type/Pages/Kids[${pages.map((_,i)=>`${5+2*i} 0 R`).join(" ")}]/Count ${N}>>`);
 add("<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>");add("<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>");
 const xo=ims.length?`/XObject<<${ims.map((_,j)=>`/Im${j+1} ${base+2*j} 0 R`).join(" ")}>>`:"";
 pages.forEach((p,i)=>{const d=p+T(W-M-90,18,`PRISME · page ${i+1}/${N}`,1,7);add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>${xo}>>/Contents ${6+2*i} 0 R>>`);add(`<</Length ${d.length}>>\nstream\n${d}\nendstream`)});
 for(let j=0;j<ims.length;j++){const q=ims[j],z1=await defl(q.rgb),z2=await defl(q.a),d1=bs(z1||q.rgb),d2=bs(z2||q.a);
  add(`<</Type/XObject/Subtype/Image/Width ${q.w}/Height ${q.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/SMask ${base+2*j+1} 0 R${z1?"/Filter/FlateDecode":""}/Length ${d1.length}>>\nstream\n${d1}\nendstream`);
  add(`<</Type/XObject/Subtype/Image/Width ${q.w}/Height ${q.h}/ColorSpace/DeviceGray/BitsPerComponent 8${z2?"/Filter/FlateDecode":""}/Length ${d2.length}>>\nstream\n${d2}\nendstream`)}
 const xr=o.length;o+=`xref\n0 ${off.length+1}\n0000000000 65535 f \n`+off.map(v=>String(v).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size ${off.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
 const u=new Uint8Array(o.length);for(let i=0;i<o.length;i++)u[i]=o.charCodeAt(i)&255;return new Blob([u],{type:"application/pdf"})}
window.PRISME_PDF=pdf;

/* ---------- Actions d'export ---------- */
const toPdf=async h=>saveFile(slug(h.title)+".pdf",await pdf(h));
function mht(h){const parts=[],body=html(h,parts),B="----=_PRISME_"+Date.now(),b64=x=>btoa(unescape(encodeURIComponent(x))),wr=x=>x.replace(/.{76}/g,"$&\r\n");
 let o=`MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="${B}"; type="text/html"\r\n\r\n--${B}\r\nContent-Type: text/html; charset="utf-8"\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///c:/prisme/doc.htm\r\n\r\n${wr(b64(body))}\r\n`;
 parts.forEach(p=>o+=`--${B}\r\nContent-Type: image/png\r\nContent-Transfer-Encoding: base64\r\nContent-Location: file:///c:/prisme/${p.k}.png\r\n\r\n${wr(p.d)}\r\n`);return new Blob([o+`--${B}--\r\n`],{type:"application/msword"})}
const toDoc=h=>saveFile(slug(h.title)+".doc",mht(h));
const toCsv=h=>saveFile(slug(h.title)+".csv",new Blob(["\uFEFF"+[h.cols,...h.rows].map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(";")).join("\n")],{type:"text/csv;charset=utf-8;"}));
function preview(h,go){let v=$("wkpv");if(!v){v=document.createElement("div");v.id="wkpv";document.body.appendChild(v)}
 v.style.display="block";v.innerHTML=`<div class="wk-pt"><button class="btn alt" data-p="x">← Fermer l'aperçu</button><button class="btn" data-p="print">🖨 Imprimer</button><button class="btn alt" data-p="pdf">📄 PDF</button><button class="btn alt" data-p="doc">📝 Word</button></div><iframe title="Aperçu avant impression"></iframe>`;
 const f=v.querySelector("iframe");f.srcdoc=html(h);
 const prn=()=>{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()){toPdf(h);return}try{f.contentWindow.focus();f.contentWindow.print()}catch(e){alert("L'impression directe n'est pas disponible sur cet appareil : utilisez « PDF » puis imprimez le fichier.")}};
 if(go)f.onload=()=>setTimeout(prn,300);
 v.onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;const a=b.dataset.p;if(a==="x")v.style.display="none";if(a==="print")prn();if(a==="pdf")toPdf(h);if(a==="doc")toDoc(h)}}

/* ---------- Éditeur d'un fichier de travail ---------- */
const ed=()=>{let e=$("wked");if(!e){e=document.createElement("div");e.id="wked";document.body.appendChild(e);e.addEventListener("input",ev=>{const t=ev.target;if(t.id==="wkrq"){const q=nm(t.value.trim());e.querySelectorAll("tbody tr").forEach(r=>r.style.display=!q||nm(r.textContent+" "+[...r.querySelectorAll("textarea")].map(x=>x.value).join(" ")).includes(q)?"":"none");return}if(t.id==="wkt")cur.title=t.value;else if(t.dataset.r!==undefined)cur.rows[+t.dataset.r][+t.dataset.c]=t.value;else return;dirty=true});e.addEventListener("click",act);e.addEventListener("change",chg)}return e};
const save=msg=>{cur.title=cur.title.trim()||"Fichier de travail";cur.at=Date.now();cur.by=ST.lic.nom;ST.sheets[cur.id]=cur;if(persist()){dirty=false;const m=document.querySelector("#wked .wk-m");if(m&&msg!==false)m.textContent="✔ Enregistré le "+new Date().toLocaleString("fr-FR")}};
async function drawEd(keep){const h=cur,e=ed(),sc=e.scrollTop,fl=(await fAll()).filter(f=>f.sheet===h.id);e.style.display="block";document.body.style.overflow="hidden";
 e.innerHTML=`<div class="wk-p"><div class="wk-t"><button class="btn alt" data-a="close">← Retour</button><b>${svcOf(h).icon} ${esc(svcOf(h).short)}</b>${h.st==="arch"?'<span class="tag" style="color:#9a3412;border-color:#ea580c">Archivé</span>':""}</div>
 <label>Titre du fichier</label><input id="wkt" value="${esc(h.title)}"><p class="hint" style="margin:6px 0 0">📅 Année scolaire <b>${yl(h.year)}</b> · créé le ${fdh(h.cr||h.at)} · dernière modification le ${fdh(h.at)} (${esc(h.by)})</p>
 <div class="wk-b"><button class="btn" data-a="save">💾 Enregistrer</button><button class="btn alt" data-a="prev">👁 Aperçu</button><button class="btn alt" data-a="print">🖨 Imprimer</button><button class="btn alt" data-a="pdf">📄 PDF</button><button class="btn alt" data-a="doc">📝 Word</button><button class="btn alt" data-a="csv">📊 Excel (CSV)</button></div><div class="wk-m"></div>
 <input type="search" id="wkrq" placeholder="🔎 Rechercher dans ce fichier…" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;margin-bottom:8px"><div class="wk-x"><table><thead><tr>${h.cols.map(c=>`<th>${esc(c)}</th>`).join("")}<th></th></tr></thead><tbody>${h.rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td><textarea rows="2" data-r="${i}" data-c="${j}" aria-label="${esc(h.cols[j])}">${esc(v)}</textarea></td>`).join("")}<td><button class="btn alt" data-a="rm" data-r="${i}" aria-label="Supprimer la ligne">✖</button></td></tr>`).join("")}</tbody></table></div>
 ${h.rows.length?"":`<p class="hint">Aucune ligne : l'impression donne un formulaire vierge à remplir à la main.</p>`}
 <div class="wk-b"><button class="btn" data-a="add">➕ Ajouter une ligne</button><label class="btn alt">⬆ Importer un CSV<input type="file" id="wkc" accept=".csv,.txt" hidden></label><button class="btn alt" data-a="clr">🧹 Effacer le contenu</button></div>
 <h4>✍️ Signatures sur ce document</h4><div class="wk-b">${SG.map(([k,n])=>`<label style="display:flex;gap:6px;align-items:center;margin:0"><input type="checkbox" data-sg="${k}"${sigOf(h)[k]?" checked":""} style="width:auto"> ${n}${(ST.sigs&&ST.sigs[k]&&ST.sigs[k].img)?"":" <small>(image non importée : onglet Travail)</small>"}</label>`).join("")}</div>
 <h4>📎 Fichiers de travail insérés (${fl.length})</h4><p class="hint">PDF, Word, Excel, photos… classés aussi dans l'onglet Archive.</p>${fl.map(f=>`<div class="afile"><span style="font-size:24px">${ico(f.name)}</span><div class="m"><b>${esc(f.title||f.name)}</b><small>${esc(f.name)} · ${fsize(f.size)} · ${fdh(f.at)}</small></div><button class="btn alt" data-a="dl" data-f="${f.id}">⬇</button><button class="btn alt" data-a="rf" data-f="${f.id}" style="color:#b91c1c">🗑</button></div>`).join("")}
 <div class="wk-b"><label class="btn alt">📎 Insérer des fichiers<input type="file" id="wkf" multiple hidden></label></div><p class="err" id="wker"></p>
 <div class="wk-b" style="border-top:1px solid var(--bd);padding-top:12px">${h.st==="arch"?`<button class="btn alt" data-a="rest">♻ Remettre en cours</button>`:`<button class="btn alt" data-a="arch">🗄️ Archiver</button>`}<button class="btn" style="background:#b91c1c" data-a="del">🗑 Supprimer le fichier</button></div></div>`;
 if(keep)e.scrollTop=sc}
async function chg(ev){const t=ev.target;if(t.dataset&&t.dataset.sg){cur.sig={...sigOf(cur),[t.dataset.sg]:t.checked?1:0};dirty=true;return}
 if(t.id==="wkc"&&t.files[0]){const x=(await t.files[0].text()).replace(/^\uFEFF/,""),ls=x.split(/\r?\n/).filter(l=>l.trim()),d=ls[0]&&ls[0].includes(";")?";":",";
  const pr=l=>{const o=[];let c="",q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===d&&!q){o.push(c);c=""}else c+=ch}o.push(c);return o};
  const rs=ls.map(pr);if(rs.length&&rs[0][0].trim().toLowerCase()===cur.cols[0].toLowerCase())rs.shift();rs.forEach(r=>cur.rows.push(cur.cols.map((_,i)=>(r[i]||"").trim())));dirty=true;drawEd(true)}
 if(t.id==="wkf"){const er=$("wker");er.textContent="";let n=0;for(const f of t.files){const ext=(f.name.split(".").pop()||"").toLowerCase();
   if(!EXT.includes(ext)){er.textContent=f.name+" : type non accepté (PDF, images, Word, Excel, PowerPoint, texte).";continue}if(f.size>31457280){er.textContent=f.name+" : fichier trop lourd (30 Mo maximum).";continue}
   try{await fPut({id:uid(),service:cur.svc,year:cur.year,name:f.name.replace(/[\\/:*?"<>|]/g,"_"),size:f.size,title:cur.title,item:cur.doc,sheet:cur.id,by:ST.lic.nom,at:Date.now(),blob:f});n++}catch(x){er.textContent="Stockage insuffisant : libérez de l'espace."}}
  if(n)drawEd(true)}}
async function act(ev){const b=ev.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
 if(a==="close"){if(dirty&&confirm("Enregistrer les modifications avant de quitter ?"))save(false);dirty=false;$("wked").style.display="none";document.body.style.overflow="";drawWork();return}
 if(a==="save")return save();
 if(a==="add"){cur.rows.push(cur.cols.map(c=>/^date$/i.test(c)?new Date().toLocaleDateString("fr-FR"):""));dirty=true;await drawEd(true);const t=document.querySelectorAll("#wked textarea");if(t.length)t[t.length-cur.cols.length].focus();return}
 if(a==="rm"){if(confirm("Supprimer cette ligne ?")){cur.rows.splice(+b.dataset.r,1);dirty=true;drawEd(true)}return}
 if(a==="prev")return preview(cur);if(a==="print")return preview(cur,true);if(a==="pdf")return toPdf(cur);if(a==="doc")return toDoc(cur);if(a==="csv")return toCsv(cur);
 if(a==="clr"){if(confirm("Effacer toutes les lignes de ce fichier ? Le fichier lui-même est conservé."))cur.rows=[],dirty=true,drawEd(true);return}
 if(a==="arch"){if(!confirm("Archiver ce fichier ? Il quitte la liste « En cours » et reste consultable dans « Archivés ».")) return;cur.st="arch";cur.arAt=Date.now();save(false);wmode="arch";return act({target:{closest:()=>({dataset:{a:"close"}})}})}
 if(a==="rest"){if(Object.values(ST.sheets).some(h=>h.doc===cur.doc&&h.svc===cur.svc&&h.st!=="arch"&&h.id!==cur.id)){alert("Un fichier « en cours » existe déjà pour ce document : archivez-le ou supprimez-le d'abord.");return}cur.st="actif";delete cur.arAt;save(false);wmode="actif";return act({target:{closest:()=>({dataset:{a:"close"}})}})}
 if(a==="del"){if(!confirm("Supprimer définitivement « "+cur.title+" » ?\n\nLes fichiers insérés restent dans l'onglet Archive."))return;delete ST.sheets[cur.id];persist();dirty=false;return act({target:{closest:()=>({dataset:{a:"close"}})}})}
 if(a==="dl"){const f=await fGet(b.dataset.f);if(f)saveFile(f.name,f.blob);return}
 if(a==="rf"){const f=await fGet(b.dataset.f);if(f&&confirm("Retirer « "+(f.title||f.name)+" » ?")){await fDel(f.id);drawEd(true)}}}

/* ---------- Écran « Travail » : fonctions et fichiers de chaque service ---------- */
function openDoc(svc,doc,fn,pre){ST.sheets=ST.sheets||{};let h=Object.values(ST.sheets).find(x=>x.svc===svc&&x.doc===doc&&x.st!=="arch");
 if(!h){const it=CAT.find(s=>s.id===svc).items.find(i=>i.id===doc);h={id:uid(),svc,doc,fn,cols:[...P[pre]],title:it.label,rows:[],st:"actif",year:schoolYear(),by:ST.lic.nom,at:Date.now(),cr:Date.now(),sig:{s1:1,s2:0,st:1}};ST.sheets[h.id]=h;persist()}
 cur=h;dirty=false;drawEd()}
/* ---------- Recherche rapide globale : documents, fichiers de travail, archive ---------- */
window.drawGS=function(){const g=$("gs");if(!g)return;if(!ST.lic){g.innerHTML="";return}if(g.firstChild)return;
 g.innerHTML=`<input type="search" id="gsq" placeholder="🔎 Recherche rapide : documents, fichiers de travail, archive…" aria-label="Recherche rapide"><div id="gsr" hidden></div>`;
 const inp=$("gsq"),box=$("gsr");let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(go,180)};inp.onkeydown=e=>{if(e.key==="Escape"){inp.value="";box.hidden=true}};
 async function go(){const q=nm(inp.value.trim());if(q.length<2){box.hidden=true;return}const S=SVCS(),ids=S.map(s=>s.id),res=[];
  S.forEach(s=>s.items.forEach(i=>{if(nm(i.label+" "+i.desc).includes(q))res.push(["📋",i.label,s.short+" · document",()=>{setView("docs");if(ST.lic.role==="iepp")active=s.id;query=i.label;$("q").value=i.label;tabs();render()}])}));
  Object.values(ST.sheets||{}).filter(h=>ids.includes(h.svc)).forEach(h=>{const n=h.rows.filter(r=>r.some(v=>nm(v).includes(q))).length;if(nm(h.title+" "+h.fn).includes(q)||n)res.push(["🧰",h.title,svcOf(h).short+" · fichier de travail"+(h.st==="arch"?" archivé":"")+(n?` · ${n} ligne(s) trouvée(s)`:""),()=>{setView("wk");wsvc=h.svc;wmode=h.st==="arch"?"arch":"actif";cur=h;dirty=false;drawEd()}])});
  if(IE())CAT.forEach(s=>((ST.recv[s.id]||{}).sheets||[]).forEach(h=>{const n=h.rows.filter(r=>r.some(v=>nm(v).includes(q))).length;if(nm(h.title+" "+h.fn).includes(q)||n)res.push(["👁",h.title,s.short+" · reçu du service"+(n?` · ${n} ligne(s) trouvée(s)`:""),()=>{setView("wk");wmode="recu";ry=h.year;drawWork();drawRO(h)}])}));
  (await fAll()).filter(f=>inScope(f.service)&&nm(f.name+" "+(f.title||"")).includes(q)).forEach(f=>res.push(["🗄️",f.title||f.name,"Archive "+yl(f.year)+" · "+f.name,()=>{setView("arch");arYear=f.year;drawArchive()}]));
  box.hidden=false;box.innerHTML=res.length?"":`<p class="hint" style="padding:10px">Aucun résultat.</p>`;
  res.slice(0,15).forEach(([ic,t,sub,fn])=>{const b=document.createElement("button");b.innerHTML=`<span style="font-size:20px">${ic}</span><div><b>${esc(t)}</b><small>${esc(sub)}</small></div>`;b.onclick=()=>{box.hidden=true;inp.value="";fn()};box.appendChild(b)});
  if(res.length>15)box.insertAdjacentHTML("beforeend",`<p class="hint" style="padding:6px 12px">${res.length-15} autre(s) résultat(s) : précisez votre recherche.</p>`)}};
window.drawWork=function(){const el=$("wk");if(!ST.lic){el.innerHTML="";return}ST.sheets=ST.sheets||{};if(wmode==="recu"&&!IE())wmode="actif";
 const S=SVCS();if(!wsvc||!S.some(s=>s.id===wsvc))wsvc=S[0].id;const sv=S.find(s=>s.id===wsvc),all=Object.values(ST.sheets).filter(h=>h.svc===wsvc),act=all.filter(h=>h.st!=="arch"),arc=all.filter(h=>h.st==="arch");
 let o=`<div class="acard"><div class="ybar"><h3 style="margin:0">🧰 Fonctions et fichiers de travail</h3>${S.length>1?`<select id="wks">${S.map(s=>`<option value="${s.id}"${s.id===wsvc?" selected":""}>${esc(s.short)}</option>`).join("")}</select>`:""}</div>
  <p class="hint" style="margin:8px 0 0">Ouvrez un fichier pour le remplir, le modifier, l'enregistrer, l'aperçu, l'imprimer, le sortir en PDF ou Word, l'archiver, l'effacer ou le supprimer, et y insérer vos fichiers de travail.</p>
  <div class="wtabs"><button data-m="actif" class="${wmode==="actif"?"on":""}">En cours (${act.length})</button><button data-m="arch" class="${wmode==="arch"?"on":""}">🗄️ Archivés (${arc.length})</button>${IE()?`<button data-m="recu" class="${wmode==="recu"?"on":""}">👁 Reçus (${CAT.filter(s=>ST.recv[s.id]).length})</button>`:""}</div><input type="search" id="wkq" placeholder="🔎 Rechercher une fonction ou un fichier…" style="margin-top:10px"></div>`;
 if(wmode!=="recu")o+=`<div class="acard"><h3>✍️ Signatures et cachet</h3><p class="hint" style="margin:0 0 6px">Importez une image, une photo ou un PNG de votre signature et de votre cachet (photographiez sur papier blanc, bien éclairé). Elles s'impriment à l'endroit prévu en bas des fichiers de travail : aperçu, impression, PDF et Word. Choisissez-les pour chaque fichier dans l'éditeur.</p><label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" id="sgc" checked style="width:auto"> Rendre le fond blanc transparent</label>
  ${SG.slice().reverse().map(([k,n,dl])=>{const g=(ST.sigs||{})[k]||{};return `<div class="afile">${g.img?`<img src="${g.img}" alt="${esc(n)}" style="height:46px;max-width:120px;object-fit:contain;border:1px dashed #cbd5e1;border-radius:6px;background:#fff">`:`<span style="font-size:26px">✍️</span>`}<div class="m"><b>${n}</b><input data-sl="${k}" value="${esc(g.label||dl)}" aria-label="Intitulé sous ${esc(n)}"></div><label class="btn alt" style="margin:0">${g.img?"Remplacer":"Importer"}<input type="file" accept="image/*" data-si="${k}" hidden></label>${g.img?`<button class="btn alt" data-sd="${k}" style="color:#b91c1c" aria-label="Supprimer l'image">🗑</button>`:""}</div>`}).join("")}</div>`;
 if(wmode==="actif"){const seen=new Set(),G=(FN[wsvc]||[]).map(([n,p,ids])=>[n,p,ids.filter(i=>sv.items.some(x=>x.id===i))]);G.forEach(g=>g[2].forEach(i=>seen.add(i)));const rest=sv.items.filter(i=>!seen.has(i.id)).map(i=>i.id);if(rest.length)G.push(["Autres documents","doc",rest]);
  G.forEach(([n,p,ids])=>{o+=`<div class="acard" data-g="1"><h3 style="color:${sv.c2}">${sv.icon} ${esc(n)}</h3>`+ids.map(id=>{const it=sv.items.find(i=>i.id===id),h=act.find(x=>x.doc===id);
   return `<div class="afile" data-t="${esc(nm(it.label+" "+n))}"><div class="m"><b>${esc(it.label)}</b>${it.essential?`<span class="tag" style="color:${sv.c2};border-color:${sv.c1}">Essentiel</span>`:""}<small>${h?`${h.rows.length} ligne(s) · modifié le ${fdh(h.at)} · ${esc(h.by)}`:"Pas encore créé"}</small></div><button class="btn${h?"":" alt"}" data-o="${id}" data-f="${esc(n)}" data-p="${p}">${h?"Ouvrir":"➕ Créer"}</button></div>`}).join("")+`</div>`})}
 else if(wmode==="recu")o+=recuHtml();else o+=`<div class="acard">${arc.sort((a,b)=>(b.arAt||0)-(a.arAt||0)).map(h=>`<div class="afile" data-t="${esc(nm(h.title+" "+h.fn))}"><span style="font-size:24px">🗄️</span><div class="m"><b>${esc(h.title)}</b><small>${esc(h.fn)} · année ${yl(h.year)} · archivé le ${fdh(h.arAt||h.at)}</small></div><button class="btn alt" data-v="${h.id}">Ouvrir</button></div>`).join("")||`<p class="hint">Aucun fichier archivé.</p>`}</div>`;
 el.innerHTML=o;const flt=()=>{const q=nm($("wkq").value.trim());wq=$("wkq").value;el.querySelectorAll(".afile[data-t]").forEach(r=>r.style.display=!q||r.dataset.t.includes(q)?"":"none");el.querySelectorAll(".acard[data-g]").forEach(c=>c.style.display=!q||[...c.querySelectorAll(".afile[data-t]")].some(r=>r.style.display!=="none")?"":"none")};
 $("wkq").value=wq;$("wkq").oninput=flt;flt();
 el.querySelectorAll("[data-si]").forEach(i=>i.onchange=async()=>{const f=i.files[0];if(!f)return;if(!/^image\//.test(f.type)){alert("Choisissez une image (PNG, JPG ou photo).");return}try{ST.sigs=ST.sigs||{};ST.sigs[i.dataset.si]={...(ST.sigs[i.dataset.si]||{}),img:await prep(f,$("sgc").checked)};persist();drawWork()}catch(e){alert("Image illisible : essayez un autre fichier.")}});
 el.querySelectorAll("[data-sl]").forEach(i=>i.onchange=()=>{ST.sigs=ST.sigs||{};ST.sigs[i.dataset.sl]={...(ST.sigs[i.dataset.sl]||{}),label:i.value.trim()};persist()});
 el.querySelectorAll("[data-sd]").forEach(b=>b.onclick=()=>{if(confirm("Supprimer cette image ?")){delete ST.sigs[b.dataset.sd].img;persist();drawWork()}});
 if(wmode==="recu")bindRecu(el);if($("wks"))$("wks").onchange=e=>{wsvc=e.target.value;drawWork()};
 el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{wmode=b.dataset.m;drawWork()});el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>openDoc(wsvc,b.dataset.o,b.dataset.f,b.dataset.p));
 el.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{cur=ST.sheets[b.dataset.v];dirty=false;drawEd()})};

/* ========== IEPP : consultation, relances — Services : messages — Synchronisation automatique ========== */
const IE=()=>ST.lic&&ST.lic.role==="iepp",pend=s=>!(ST.recv[s.id]&&ST.recv[s.id].year===schoolYear());
let ry="",busy=false,tmr=null,started=false;
window.exportSheets=svc=>Object.values(ST.sheets||{}).filter(h=>h.svc===svc).map(({id,doc,svc,fn,cols,title,rows,st,year,by,at,cr,arAt})=>({id,doc,svc,fn,cols,title,rows,st,year,by,at,cr,arAt}));
window.cleanSheets=(arr,sv)=>{const ids=new Set(sv.items.map(i=>i.id)),S=(x,n=1000)=>String(x==null?"":x).slice(0,n);
 return(Array.isArray(arr)?arr:[]).slice(0,200).filter(h=>h&&ids.has(h.doc)&&Array.isArray(h.cols)&&Array.isArray(h.rows)).map(h=>{const cols=h.cols.slice(0,12).map(c=>S(c,80));
  return{id:S(h.id,64),doc:h.doc,svc:sv.id,fn:S(h.fn,120),title:S(h.title,200),cols,rows:h.rows.slice(0,3000).map(r=>cols.map((_,i)=>S(Array.isArray(r)?r[i]:""))),st:h.st==="arch"?"arch":"actif",year:S(h.year,9),by:S(h.by,80),at:+h.at||0,cr:+h.cr||0,arAt:+h.arAt||0}})};

/* --- Messages de l'IEPP (côté service) --- */
const inbox=()=>ST.inbox||(ST.inbox=[]);
const unread=()=>inbox().filter(m=>!m.read).length;
window.unreadMsgs=unread;
function addMsgP(p){const l=ST.lic;if(!l||l.role!=="service")throw new Error("Les messages s'adressent aux services.");if(l.trial)throw new Error("Les messages de l'IEPP nécessitent un code payant.");
 if(!p||p.v!==1||p.c!==l.cid)throw new Error("Ce message vient d'une autre circonscription.");if(!Array.isArray(p.to)||!p.to.includes(l.service))throw new Error("Ce message ne concerne pas votre service.");
 if(!p.id||inbox().some(x=>x.id===String(p.id).slice(0,64)))throw new Error("Ce message est déjà dans votre liste.");
 inbox().unshift({id:String(p.id).slice(0,64),at:Math.min(+p.at||Date.now(),Date.now()),from:String(p.f||"").slice(0,80),circ:String(p.n||"").slice(0,120),subj:String(p.s||"Message de l'IEPP").slice(0,160),text:String(p.t||"").slice(0,2000),due:/^\d{4}-\d{2}-\d{2}$/.test(p.d||"")?p.d:"",read:false});ST.inbox=inbox().slice(0,100)}
function addMsg(raw){const m=/MSG\.([\w-]+)/.exec(String(raw||""));if(!m)throw new Error("Aucun code de message trouvé : collez le message complet reçu de l'IEPP.");let p;try{p=JSON.parse(dec(b64u.d(m[1])))}catch(e){throw new Error("Code de message illisible.")}addMsgP(p);persist()}
window.drawMsgb=function(){const b=$("msgb");if(!b)return;const n=ST.lic&&ST.lic.role==="service"?unread():0;if(!n){b.innerHTML="";b.style.display="none";return}
 b.style.display="block";b.innerHTML=`📬 <b>${n} message(s) de l'IEPP</b> — <a href="#" id="msgl">Lire</a>`;$("msgl").onclick=e=>{e.preventDefault();setView("xch")}};
const redraw=()=>{vnavDraw();drawMsgb();if(view==="xch")drawXch()};
const msgCard=()=>`<div class="acard"><h3>📬 Messages de l'IEPP${unread()?` <span class="tag" style="color:#b91c1c;border-color:#b91c1c">${unread()} nouveau(x)</span>`:""}</h3>${inbox().map(m=>`<div class="afile" style="align-items:flex-start;${m.read?"":"background:#fff7ed"}"><span style="font-size:24px">${m.read?"✉️":"📩"}</span><div class="m"><b>${esc(m.subj)}</b><small>${esc(m.from)} · ${esc(m.circ)} · ${fdh(m.at)}${m.due?` · ⏰ avant le ${new Date(m.due+"T12:00").toLocaleDateString("fr-FR")}`:""}</small><p style="margin:6px 0;white-space:pre-line;font-size:14px">${esc(m.text)}</p><button class="btn alt" data-mr="${m.id}">${m.read?"Marquer non lu":"✔ Marquer comme lu"}</button> <button class="btn alt" data-md="${m.id}" style="color:#b91c1c" aria-label="Supprimer">🗑</button></div></div>`).join("")||`<p class="hint">Aucun message pour le moment.</p>`}<details class="faq"><summary>Coller un message reçu par WhatsApp ou e-mail</summary><div><textarea id="mpt" rows="3" style="width:100%" placeholder="Collez ici le message complet (avec le code MSG.…)"></textarea><p class="err" id="mer"></p><button class="btn" id="mpb">Ajouter le message</button></div></details></div>`;
window.drawMsgs=function(x){if(!ST.lic)return;const sv=ST.lic.role==="service",tr=ST.lic.trial;
 x.insertAdjacentHTML("afterbegin",(sv&&!tr?msgCard():"")+`<div class="acard"><h3>🔄 Synchronisation automatique</h3><p class="hint" id="syt" style="margin:0 0 8px">${statTxt()}</p>${tr?`<p class="hint">Disponible avec un code payant.</p>`:`<label>Adresse du serveur de synchronisation</label><input id="syu" type="url" placeholder="https://…" value="${esc(ST.syncUrl||CFG.SYNC_URL||"")}"><label>🔒 Mot de passe de circonscription (chiffrement)</label><input id="syp" type="password" autocomplete="off" placeholder="Identique pour l'IEPP et tous ses services" value="${esc(ST.syncPass||"")}"><div class="wk-b">${ST.lic.role==="iepp"?`<button class="btn alt" id="syg">🎲 Générer</button>`:""}<button class="btn alt" id="syc">📋 Copier</button><button class="btn alt" id="sys">👁 Afficher</button></div><p class="hint">${ST.syncPass?"🔒 Données chiffrées avant l'envoi : le serveur ne peut pas les lire.":"🔓 Sans mot de passe, les données sont stockées en clair sur le serveur."} Ce mot de passe n'est jamais envoyé : l'IEPP le communique aux services par un canal sûr. S'il est perdu, les données du serveur sont illisibles.</p><div class="wk-b"><button class="btn" id="syb">🔄 Synchroniser maintenant</button></div>`}</div>`);
 x.insertAdjacentHTML("beforeend",`<div class="acard"><h3>🗑️ Réinitialiser mes données</h3><p class="hint" style="margin:0 0 8px">Vos données restent sur l'appareil, même après une mise à jour ou une réinstallation. Seul ce bouton les efface (avec confirmation).</p><button class="btn" id="rst" style="background:#b91c1c">🗑️ Réinitialiser mes données</button></div>`);$("rst").onclick=resetMine;
 if($("syp")){const sp=()=>{ST.syncPass=$("syp").value.trim();kc.k="";persist();drawXch();syncNow(true)};$("syp").onchange=sp;$("sys").onclick=()=>{const i=$("syp");i.type=i.type==="password"?"text":"password"};$("syc").onclick=e=>copyText($("syp").value,e.target);
  if($("syg"))$("syg").onclick=()=>{const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",r=crypto.getRandomValues(new Uint8Array(12));$("syp").type="text";$("syp").value=[0,4,8].map(i=>Array.from(r.slice(i,i+4),b=>A[b%A.length]).join("")).join("-");sp()}}
 if($("syb")){$("syu").onchange=e=>{ST.syncUrl=e.target.value.trim().replace(/\/+$/,"");persist();syncNow(true)};$("syb").onclick=()=>{ST.syncUrl=$("syu").value.trim().replace(/\/+$/,"");syncNow(true)}}
 if($("mpb"))$("mpb").onclick=()=>{try{addMsg($("mpt").value);redraw()}catch(e){$("mer").textContent=e.message}};
 x.querySelectorAll("[data-mr]").forEach(b=>b.onclick=()=>{const m=inbox().find(z=>z.id===b.dataset.mr);if(m){m.read=!m.read;persist();redraw()}});
 x.querySelectorAll("[data-md]").forEach(b=>b.onclick=()=>{if(confirm("Supprimer ce message ?")){ST.inbox=inbox().filter(z=>z.id!==b.dataset.md);persist();redraw()}})};

/* --- Données personnelles sauvegardées sur le serveur : retrouvées après une réinstallation --- */
function ownData(l){const items={},ids=l.role==="iepp"?CAT.flatMap(s=>s.items.map(i=>i.id)):SVCS()[0].items.map(i=>i.id);ids.forEach(i=>{if(ST.work[i])items[i]=ST.work[i]});
 return{items,sheets:Object.values(ST.sheets||{}).filter(h=>l.role==="iepp"||h.svc===l.service).map(({id,doc,svc,fn,cols,title,rows,st,year,by,at,cr,arAt})=>({id,doc,svc,fn,cols,title,rows,st,year,by,at,cr,arAt}))}}
async function restoreOwn(m,l){let x=m;if(x.enc)x=await unseal(x.enc);const S=l.role==="iepp"?CAT:[SVCS()[0]],ids=new Set(S.flatMap(s=>s.items.map(i=>i.id)));let n=0;
 for(const k in x.items||{})if(ids.has(k)&&!ST.work[k]){const e=x.items[k]||{};ST.work[k]={v:!!e.v,by:String(e.by||"").slice(0,80),at:+e.at||Date.now()};n++}
 ST.sheets=ST.sheets||{};S.forEach(s=>cleanSheets((x.sheets||[]).filter(h=>h&&h.svc===s.id),s).forEach(h=>{if(!ST.sheets[h.id]){ST.sheets[h.id]=h;n++}}));return n>0}
/* --- Réinitialisation volontaire (seul l'utilisateur la déclenche) --- */
async function resetMine(){if(!confirm("RÉINITIALISER vos données ?\n\nDocuments cochés, fichiers de travail, fichiers insérés, messages et signatures seront EFFACÉS de cet appareil et de la sauvegarde du serveur. Votre code d'accès est conservé.\n\nFaites d'abord une sauvegarde si besoin."))return;
 if(prompt("Pour confirmer, tapez : EFFACER")!=="EFFACER")return;
 ST.work={};ST.sheets={};ST.recv={};ST.inbox=[];ST.outbox=[];ST.sent=[];ST.sigs={};ST.snaps=[];ST.syncSig="reset";ST.syncRestored=0;await fClear();persist();await syncNow(true);alert("Données réinitialisées.");location.reload()}
/* --- Synchronisation automatique (serveur) --- */
const base=()=>String(ST.syncUrl||(typeof CFG!=="undefined"&&CFG.SYNC_URL)||"").replace(/\/+$/,"");
const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+s.length};
let sst="",smsg="";
/* --- Chiffrement de bout en bout : mot de passe de circonscription (AES-256-GCM, clé dérivée par PBKDF2) --- */
const be=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const bd=s=>{s=String(s).replace(/-/g,"+").replace(/_/g,"/");const b=atob(s+"=".repeat((4-s.length%4)%4)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const TE=new TextEncoder(),TD=new TextDecoder();let kc={k:"",key:null};
async function getKey(){const pw=ST.syncPass;if(!pw)return null;const id=pw+"|"+ST.lic.cid;if(kc.k===id)return kc.key;
 const m=await crypto.subtle.importKey("raw",TE.encode(pw),"PBKDF2",false,["deriveKey"]),key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:TE.encode("PRISME|"+ST.lic.cid),iterations:200000,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);kc={k:id,key};return key}
async function seal(o){const key=await getKey();let u=TE.encode(JSON.stringify(o)),v="1";const z=await defl(u);if(z&&z.length<u.length){u=z;v="2"}
 const iv=crypto.getRandomValues(new Uint8Array(12));return v+"."+be(iv)+"."+be(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,u)))}
async function unseal(s){const key=await getKey();if(!key)throw new Error("PWM");const[v,i,c]=String(s).split(".");let u;try{u=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:bd(i)},key,bd(c)))}catch(e){throw new Error("PWX")}
 if(v==="2")u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());return JSON.parse(TD.decode(u))}
const pwTxt=c=>c==="PWM"?"saisissez le mot de passe de circonscription (Échanges)":"mot de passe de circonscription différent de celui de l'expéditeur";
function statTxt(){if(!ST.lic||ST.lic.trial)return"";if(!base())return"ℹ️ Synchronisation automatique non configurée : saisissez l'adresse du serveur fournie par votre administrateur.";
 if(sst==="run")return"🔄 Synchronisation en cours…";if(sst==="off")return"📴 Hors ligne : la synchronisation reprendra dès le retour d'internet.";if(sst==="err")return"⚠ Synchronisation impossible : "+esc(smsg)+" (nouvel essai automatique)";
 return ST.syncAt?`✅ Synchronisé le ${fdh(ST.syncAt)}${ST.syncRestored?` · ♻️ données retrouvées sur le serveur le ${fdh(ST.syncRestored)}`:""}`:"⏳ Première synchronisation à venir…"}
function setStat(k,m){sst=k;smsg=m||"";const s=statTxt(),a=$("syn"),b=$("syt");if(a)a.textContent=s&&ST.syncAt||k!=="ok"?s.replace(/<[^>]+>/g,""):"";if(b)b.innerHTML=s}
async function post(body){const c=window.AbortController?new AbortController():null,t=c&&setTimeout(()=>c.abort(),25000);
 try{const r=await fetch(base()+"/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:c?c.signal:undefined}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||"Erreur "+r.status);return j}
 catch(e){throw new Error(e.name==="AbortError"?"le serveur ne répond pas":e.message==="Failed to fetch"?"serveur injoignable":e.message)}finally{clearTimeout(t)}}
window.syncNow=async function(force){if(busy||!ST.lic||ST.locked||ST.lic.trial||!base())return;if(typeof navigator!=="undefined"&&navigator.onLine===false){setStat("off");return}
 busy=true;setStat("run");let ch=false,pw="";
 try{const l=ST.lic;
  const own=ownData(l),sealed=!!ST.syncPass,fresh=!ST.syncSig&&!Object.keys(own.items).length&&!own.sheets.length,sig=fnv(JSON.stringify([l.nom,schoolYear(),own,sealed?fnv(ST.syncPass):0]));
  let push=null;if(!fresh&&(force||sig!==ST.syncSig))push=sealed?{at:Date.now(),year:schoolYear(),enc:await seal({nom:l.nom,...own})}:{at:Date.now(),year:schoolYear(),...own};
  const restore=async m=>{if(!(fresh&&m))return;try{if(await restoreOwn(m,l)){ST.syncRestored=Date.now();ch=true}}catch(e){if(/^PW/.test(e.message))pw=e.message}};
  if(l.role==="service"){
   const r=await post({code:l.code,nom:sealed?"":l.nom,push,pull:fresh?1:undefined});if(push)ST.syncSig=sig;await restore(r.mine);
   for(let p of r.msgs||[])try{if(p.enc)p={...p,...await unseal(p.enc)};addMsgP(p);ch=true}catch(e){if(/^PW/.test(e.message))pw=e.message}}
  else{const send=[];for(const p of ST.outbox||[])send.push(ST.syncPass?{v:1,id:p.id,c:p.c,to:p.to,at:p.at,enc:await seal({n:p.n,f:p.f,s:p.s,t:p.t,d:p.d})}:p);
   const r=await post({code:l.code,nom:sealed?"":l.nom,send,push,pull:fresh?1:undefined});if(send.length)ST.outbox=[];if(push)ST.syncSig=sig;await restore(r.mine);ST.syncWarn=ST.syncWarn||{};
   for(const sv of CAT){let x=r.recv&&r.recv[sv.id];if(!x)continue;const at=Math.min(+x.at||0,Date.now()+DAY),old=ST.recv[sv.id];if(old&&old.at>=at)continue;
    if(x.enc){try{x={...x,...await unseal(x.enc)};delete ST.syncWarn[sv.id]}catch(e){ST.syncWarn[sv.id]=e.message;ch=true;continue}}
    const ids=new Set(sv.items.map(i=>i.id)),items={};for(const k in x.items||{})if(ids.has(k)){const e=x.items[k]||{};items[k]={v:!!e.v,by:String(e.by||x.nom).slice(0,80),at:Math.min(+e.at||at,Date.now())}}
    ST.recv[sv.id]={nom:String(x.nom||"").slice(0,80),at,year:String(x.year||"").slice(0,9),items,sheets:cleanSheets(x.sheets,sv)};ch=true}}
  ST.syncAt=Date.now();persist();if(pw)setStat("err",pwTxt(pw));else setStat("ok");
  if(ch){vnavDraw();drawMsgb();if(view==="xch")drawXch();if(view==="wk"&&wmode==="recu")drawWork();if(typeof render==="function")render()}else{const b=$("syt");if(b)b.innerHTML=statTxt()}}
 catch(e){setStat("err",e.message)}finally{busy=false}};
window.syncSoon=()=>{if(busy||!ST.lic||ST.locked||ST.lic.trial||!base())return;clearTimeout(tmr);tmr=setTimeout(()=>syncNow(),20000)};
window.startSync=()=>{if(started)return;started=true;setInterval(()=>syncNow(),180000);window.addEventListener("online",()=>syncNow());document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncNow()});setTimeout(()=>syncNow(),2500)};

/* --- IEPP : travail reçu des services (consultation seule) --- */
function recuHtml(){const yr=schoolYear(),ys=new Set([yr]);CAT.forEach(s=>((ST.recv[s.id]||{}).sheets||[]).forEach(h=>ys.add(h.year)));if(!ry||!ys.has(ry))ry=yr;
 const late=CAT.filter(pend);
 let o=`<div class="acard"><div class="ybar"><h3 style="margin:0">👁 Travail reçu des services</h3><select id="ry" aria-label="Année scolaire">${[...ys].sort().reverse().map(y=>`<option value="${y}"${y===ry?" selected":""}>Année ${yl(y)}</option>`).join("")}</select></div>
  <p class="hint" style="margin:8px 0 0">Consultation seule : vous lisez, imprimez et exportez, sans rien modifier. Le travail arrive automatiquement dès que les services se synchronisent.</p>
  ${late.length?`<button class="btn" id="rall" style="margin-top:10px;background:#b91c1c">📣 Relancer les ${late.length} service(s) en retard</button>`:`<p style="color:#166534;font-weight:700">✔ Tous les services ont envoyé leur travail pour ${yl(yr)}.</p>`}</div>`;
 CAT.forEach(s=>{const r=ST.recv[s.id],sh=((r&&r.sheets)||[]).filter(h=>h.year===ry),lt=pend(s),ls=(ST.sent||[]).filter(x=>x.to.includes(s.id)).sort((a,b)=>b.at-a.at)[0],have=new Set(sh.map(h=>h.doc)),miss=s.items.filter(i=>!have.has(i.id)),grp={};
  sh.forEach(h=>(grp[h.fn]=grp[h.fn]||[]).push(h));
  o+=`<div class="acard" data-g="1"><div class="ybar"><h3 style="margin:0;color:${s.c2}">${s.icon} ${esc(s.name)}</h3><button class="btn${lt?"":" alt"}" data-rl="${s.id}"${lt?' style="background:#b91c1c"':""}>📣 Relancer</button></div>
  <p class="hint" style="margin:6px 0">${r?`📥 Dernier envoi : ${fdh(r.at)} · ${esc(r.nom)}`:"⚠ Aucun envoi reçu"}${lt?` · <b style="color:#b91c1c">en retard pour ${yl(schoolYear())}</b>`:""}${ls?` · dernière relance le ${fdh(ls.at)}`:""}${ST.syncWarn&&ST.syncWarn[s.id]?` · <b style="color:#b91c1c">🔒 envoi illisible : ${pwTxt(ST.syncWarn[s.id])}</b>`:""}</p>`+
  Object.keys(grp).map(f=>`<h4 style="margin:10px 0 0">${esc(f)}</h4>`+grp[f].map(h=>`<div class="afile" data-t="${esc(nm(h.title+" "+f))}"><div class="m"><b>${esc(h.title)}</b>${h.st==="arch"?' <span class="tag">archivé</span>':""}<small>${h.rows.length} ligne(s) · ${fdh(h.at)} · ${esc(h.by)}</small></div><button class="btn alt" data-rv="${s.id}|${h.id}">👁 Consulter</button></div>`).join("")).join("")+
  (miss.length?`<details class="faq"><summary>${miss.length} document(s) sans fichier reçu</summary><div>${miss.map(i=>`• ${esc(i.label)}${i.essential?" ★":""}`).join("<br>")}</div></details>`:"")+`</div>`});
 return o}
function bindRecu(el){const y=$("ry");if(y)y.onchange=e=>{ry=e.target.value;drawWork()};
 el.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{const[s,i]=b.dataset.rv.split("|"),h=((ST.recv[s]||{}).sheets||[]).find(x=>x.id===i);if(h)drawRO(h)});
 el.querySelectorAll("[data-rl]").forEach(b=>b.onclick=()=>openRelance([b.dataset.rl]));const a=$("rall");if(a)a.onclick=()=>openRelance(CAT.filter(pend).map(s=>s.id))}
function drawRO(h){const e=ed();cur={...h,sig:{}};dirty=false;e.style.display="block";document.body.style.overflow="hidden";
 e.innerHTML=`<div class="wk-p"><div class="wk-t"><button class="btn alt" data-a="close">← Retour</button><b>${svcOf(h).icon} ${esc(svcOf(h).short)}</b><span class="tag" style="color:#1e40af;border-color:#1e40af">👁 Consultation seule</span></div><h2 style="margin:8px 0 2px;font-size:20px">${esc(h.title)}</h2><p class="hint">${esc(h.fn)} · année ${yl(h.year)} · ${h.st==="arch"?"archivé · ":""}modifié le ${fdh(h.at)} par ${esc(h.by)} · ${h.rows.length} ligne(s)</p>
 <div class="wk-b"><button class="btn alt" data-a="prev">👁 Aperçu</button><button class="btn alt" data-a="print">🖨 Imprimer</button><button class="btn alt" data-a="pdf">📄 PDF</button><button class="btn alt" data-a="doc">📝 Word</button><button class="btn alt" data-a="csv">📊 Excel (CSV)</button></div>
 <input type="search" id="wkrq" placeholder="🔎 Rechercher dans ce fichier…" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;margin-bottom:8px"><div class="wk-x"><table><thead><tr>${h.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${h.rows.map(r=>`<tr>${r.map(v=>`<td style="padding:8px;min-width:110px">${esc(v)}</td>`).join("")}</tr>`).join("")||`<tr><td style="padding:10px" colspan="${h.cols.length}">Fichier vide.</td></tr>`}</tbody></table></div></div>`}

/* --- IEPP : relancer un service (WhatsApp, e-mail, message dans l'application) --- */
function openRelance(ids){let v=$("wkrl");if(!v){v=document.createElement("div");v.id="wkrl";v.style.cssText="position:fixed;inset:0;z-index:90;background:#f8fafc;overflow:auto";document.body.appendChild(v)}
 const ss=ids.map(i=>CAT.find(s=>s.id===i)).filter(Boolean),one=ss.length===1?ss[0]:null,l=ST.lic,ct=one?(ST.contacts||{})[one.id]||{}:{},yr=schoolYear(),trial=!!l.trial,srv=!trial&&!!base();
 if(!ss.length){alert("Aucun service à relancer.");return}
 const body=`Bonjour,\n\nL'IEPP ${l.circ} constate que ${one?`le ${one.name} n'a pas encore transmis son travail`:"les services suivants n'ont pas encore transmis leur travail"} pour l'année scolaire ${yl(yr)}${one?"":" :\n"+ss.map(s=>"• "+s.name).join("\n")}.\nMerci de l'envoyer dès que possible (dans PRISME, la synchronisation se fait automatiquement dès que vous avez internet).\n\n${l.nom}\n${l.circ}`;
 v.style.display="block";v.innerHTML=`<div class="wk-pt"><button class="btn alt" data-r="x">← Fermer</button><b style="align-self:center">📣 Relancer ${one?esc(one.short):ss.length+" services"}</b></div><div class="wk-p"><label>Objet</label><input id="rb-s" value="${esc("Rappel : travail à transmettre à l'IEPP")}"><label>Message</label><textarea id="rb-t" rows="9" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit">${esc(body)}</textarea><label>Date limite (facultatif)</label><input type="date" id="rb-d" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit">
  ${one?`<label>WhatsApp du service</label><input id="rb-w" type="tel" placeholder="07 00 00 00 00" value="${esc(ct.tel||"")}"><label>E-mail du service</label><input id="rb-e" type="email" value="${esc(ct.email||"")}">`:""}
  <label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" id="rb-a" ${trial?"disabled":"checked"} style="width:auto"> Joindre le code qui affiche ce message dans l'application du service</label><p class="err" id="rb-er"></p>
  <div class="wk-b">${srv?`<button class="btn" data-r="ap">📨 Envoyer dans l'application</button>`:""}${one?`<button class="btn" data-r="wa" style="background:#16a34a">💬 WhatsApp</button><button class="btn alt" data-r="em">✉️ E-mail</button>`:""}<button class="btn alt" data-r="cp">📋 Copier le message</button></div>${srv?"":`<p class="hint">${trial?"Le message dans l'application nécessite un code payant.":"Pour envoyer un message direct dans l'application, configurez le serveur de synchronisation (Échanges)."}</p>`}</div>`;
 const er=$("rb-er"),mk=()=>{const due=$("rb-d").value,t=$("rb-t").value.trim()+(due?`\n\nDate limite : ${new Date(due+"T12:00").toLocaleDateString("fr-FR")}`:""),p={v:1,id:uid(),c:l.cid,n:l.circ,f:l.nom,to:ids,at:Date.now(),s:$("rb-s").value.trim()||"Message de l'IEPP",t,d:due||""};
  const code=!trial&&$("rb-a").checked?"MSG."+b64u.e(enc(JSON.stringify(p))):"";return{p,subj:p.s,text:t+(code?`\n\n📌 Pour lire ce message dans PRISME : copiez tout ce texte, puis Échanges > Messages de l'IEPP > Coller.\n${code}`:"")}};
 const log=ch=>{ST.sent=(ST.sent||[]).concat({id:uid(),to:ids,at:Date.now(),ch}).slice(-300);if(one){ST.contacts=ST.contacts||{};ST.contacts[one.id]={tel:$("rb-w").value.trim(),email:$("rb-e").value.trim()}}persist()};
 v.onclick=ev=>{const b=ev.target.closest("[data-r]");if(!b)return;const a=b.dataset.r;er.textContent="";
  if(a==="x"){v.style.display="none";if(view==="wk")drawWork();return}
  const m=mk();
  if(a==="cp"){log("copie");copyText(m.text,b)}
  if(a==="ap"){ST.outbox=(ST.outbox||[]).concat(m.p);log("application");persist();syncNow(true);alert("Message envoyé : il apparaîtra dans la zone « Messages de l'IEPP » du service à sa prochaine synchronisation.")}
  if(a==="wa"){const d=digits($("rb-w").value);if(d.length<8){er.textContent="Saisissez le numéro WhatsApp du service.";return}log("whatsapp");openUrl(`https://wa.me/${d.length===10?"225"+d:d}?text=${encodeURIComponent(m.text)}`)}
  if(a==="em"){const e=$("rb-e").value.trim();if(!/^\S+@\S+\.\S+$/.test(e)){er.textContent="Saisissez l'adresse e-mail du service.";return}log("email");const q=encodeURIComponent(m.text);
   if(q.length>1800){copyText(m.text,b);alert("Message long : il a été copié. Collez-le dans votre e-mail.");openUrl(`mailto:${e}?subject=${encodeURIComponent(m.subj)}`)}else openUrl(`mailto:${e}?subject=${encodeURIComponent(m.subj)}&body=${q}`)}}}

/* ========== Menu principal (bouton des trois traits) ========== */
window.openRecu=()=>{wmode="recu";setView("wk")};
const mnu={items:[]};
function mnuItems(){const l=ST.lic,iepp=l.role==="iepp",tr=!!l.trial,n=unread(),late=iepp?CAT.filter(pend).length:0,upd=!!(ST.ann&&verCmp(ST.ann.v,CFG.APP_VERSION)>0),I=[];
 I.push({ic:"📋",t:"Documents",v:"docs"},{ic:"🧰",t:"Travail : fonctions et fichiers",v:"wk"});
 if(iepp)I.push({ic:"👁",t:"Travail reçu des services",f:()=>openRecu(),b:late?late+" en retard":"",red:late>0});
 I.push({ic:"🗄️",t:"Archive",v:"arch"},{ic:"🔁",t:"Échanges et sauvegarde",v:"xch"});
 if(!iepp&&!tr)I.push({ic:"📬",t:"Messages de l'IEPP",v:"xch",b:n?String(n):"",red:true});
 I.push("sep",{ic:"🔎",t:"Recherche rapide",f:()=>{setView("docs");const i=$("gsq");if(i){i.scrollIntoView({block:"center"});i.focus()}}});
 if(!tr&&base())I.push({ic:"🔄",t:"Synchroniser maintenant",f:()=>syncNow(true)});
 I.push({ic:"💾",t:"Faire une sauvegarde",f:()=>backupNow()});
 if(upd)I.push({ic:"📢",t:"Nouvelle version disponible",b:ST.ann.v,red:true,f:()=>window.scrollTo({top:0,behavior:"smooth"})});
 I.push("sep",{ic:"🆘",t:"Aide",v:"help"});
 if(tr)I.push({ic:"🎁",t:"Passer à la version payante",f:()=>showGate("buy")});
 I.push({ic:"🔑",t:"Changer de code d'accès",f:()=>{const b=$("lock");if(b)b.click()}},{ic:"🔐",t:"Espace administrateur",f:()=>{const b=$("adm");if(b)b.click()}},{ic:"🗑️",t:"Réinitialiser mes données",f:()=>resetMine()},"sep",{ic:"🚪",t:"Se déconnecter",out:true,f:()=>logout()});
 return I}
window.mnuItems=mnuItems;
function logout(){const tr=!!ST.lic.trial;if(!confirm("Se déconnecter ?\n\nVos données restent sur cet appareil. "+(tr?"Pour reprendre, touchez « Reprendre mon essai gratuit ».":"Pour reprendre, saisissez de nouveau votre code d'accès.")))return;ST.locked=true;persist();showGate("code","locked")}
function closeMenu(){const m=$("mnu");if(!m||m.style.display==="none")return;m.style.display="none";document.body.style.overflow="";const b=$("mb");if(b){b.setAttribute("aria-expanded","false");b.focus()}}
function openMenu(){if(!ST.lic)return;let m=$("mnu");
 if(!m){m=document.createElement("div");m.id="mnu";document.body.appendChild(m);
  m.addEventListener("click",e=>{const b=e.target.closest("[data-mi]");if(b){const it=mnu.items[+b.dataset.mi];closeMenu();if(it.v)setView(it.v);else if(it.f)it.f();return}if(e.target===m||e.target.closest("[data-mx]"))closeMenu()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()})}
 const l=ST.lic,iepp=l.role==="iepp",tr=!!l.trial,items=mnu.items=mnuItems(),st=base()&&!tr?statTxt():"";
 m.innerHTML=`<div class="mn-p" role="dialog" aria-modal="true" aria-label="Menu principal"><div class="mn-h"><b>☰ Menu</b><button data-mx type="button" aria-label="Fermer le menu">✕</button></div>
  <div class="mn-u"><b>${esc(l.nom)}</b><small>${esc(l.circ)}</small><small>${iepp?"IEPP — tous les services":esc(SVCS()[0].name)}</small><small>${tr?`🎁 Essai gratuit jusqu'au ${fdt(l.exp)}`:`Accès valable jusqu'au ${fdt(l.exp)}`}</small>${st?`<small>${st}</small>`:""}</div>
  ${items.map((it,i)=>it==="sep"?"<hr>":`<button type="button" class="mn-i${it.v&&it.v===view?" on":""}${it.out?" out":""}" data-mi="${i}"><span>${it.ic}</span><b>${esc(it.t)}</b>${it.b?`<em${it.red?' class="r"':""}>${esc(it.b)}</em>`:""}</button>`).join("")}
  <div class="mn-f">Version installée : <b>${esc(CFG.APP_VERSION)}</b><br>Année scolaire ${yl(schoolYear())} · ${fdh(Date.now())}</div></div>`;
 m.style.display="block";document.body.style.overflow="hidden";const b=$("mb");if(b)b.setAttribute("aria-expanded","true");const f=m.querySelector(".mn-i");if(f)f.focus()}
window.drawMenuBtn=()=>{let b=$("mb");if(!b){b=document.createElement("button");b.id="mb";b.type="button";b.setAttribute("aria-label","Ouvrir le menu");b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-expanded","false");b.innerHTML="<span></span><span></span><span></span>";b.onclick=openMenu;document.body.appendChild(b)}b.style.display=ST.lic?"flex":"none"};
})();
