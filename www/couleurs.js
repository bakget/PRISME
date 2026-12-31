/* PRISME — Couleurs et apparence : outil de couleurs (saisie libre, conversions, palettes, mélange) et personnalisation du thème par compte.
   Fonctionne sans internet. Le thème est enregistré dans ST.theme (donc par compte, avec la sauvegarde). */
(function(){"use strict";
const HEXR=/^#[0-9a-f]{6}$/i,clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toHex=(r,g,b)=>"#"+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,"0")).join("");
function hexToRgb(h){h=String(h).replace("#","");if(h.length===3)h=[...h].map(c=>c+c).join("");return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}
function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2,s=d===0?0:d/(1-Math.abs(2*l-1));let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,s*100,l*100]}
function hslToRgb(h,s,l){h=((h%360)+360)%360;s=clamp(s,0,100)/100;l=clamp(l,0,100)/100;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let t;if(h<60)t=[c,x,0];else if(h<120)t=[x,c,0];else if(h<180)t=[0,c,x];else if(h<240)t=[0,x,c];else if(h<300)t=[x,0,c];else t=[c,0,x];return t.map(v=>(v+m)*255)}
function rgbToHsv(r,g,b){const[h]=rgbToHsl(r,g,b),mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255;return[h,mx===0?0:(mx-mn)/mx*100,mx*100]}
function rgbToCmyk(r,g,b){const k=1-Math.max(r,g,b)/255;if(k>=1)return[0,0,0,100];return[(1-r/255-k)/(1-k)*100,(1-g/255-k)/(1-k)*100,(1-b/255-k)/(1-k)*100,k*100]}
const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
function contrast(a,b){const A=lum(hexToRgb(a)),B=lum(hexToRgb(b));return(Math.max(A,B)+.05)/(Math.min(A,B)+.05)}
const mix=(a,b,t)=>{const x=hexToRgb(a),y=hexToRgb(b);return toHex(x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t)};
const hslHex=(h,s,l)=>toHex(...hslToRgb(h,s,l));
const textOn=bg=>contrast("#000000",bg)>=contrast("#ffffff",bg)?"#000000":"#ffffff";
/* ---- saisie libre : #ff0033, ff0033, #f03, rgb 244 55 66, rgb(244,55,66), hsl(279,13%,20%), « rouge foncé »… ---- */
const NOMS={rouge:"#ff0000",vert:"#008000",bleu:"#0000ff",jaune:"#ffff00",orange:"#ffa500",violet:"#800080",rose:"#ffc0cb",marron:"#8b4513",brun:"#8b4513",noir:"#000000",blanc:"#ffffff",gris:"#808080",cyan:"#00ffff",magenta:"#ff00ff",fuchsia:"#ff00ff",turquoise:"#40e0d0",or:"#ffd700",argent:"#c0c0c0",bordeaux:"#800020",beige:"#f5f5dc",corail:"#ff7f50",saumon:"#fa8072",indigo:"#4b0082",lavande:"#e6e6fa",kaki:"#bdb76b",olive:"#808000",azur:"#007fff",emeraude:"#50c878",rubis:"#e0115f",ivoire:"#fffff0",creme:"#fffdd0",anthracite:"#293133",prune:"#8e4585",sable:"#c2b280",ocre:"#cc7722",chocolat:"#d2691e",citron:"#fff44f","bleu marine":"#000080","bleu ciel":"#87ceeb","vert foret":"#228b22","vert menthe":"#98ff98","vert olive":"#808000","rouge brique":"#b22222"};
const sans=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().replace(/\s+/g," ");
function parseColor(str){const s=sans(str);if(!s)return null;let m;
 if((m=/^#?([0-9a-f]{6})$/.exec(s))||(m=/^#([0-9a-f]{3})$/.exec(s)))return toHex(...hexToRgb(m[1]));
 if((m=/^hsl\(?\s*([\d.]+)\s*[°,\s]\s*([\d.]+)\s*%?\s*[,\s]\s*([\d.]+)\s*%?\s*\)?$/.exec(s)))return hslHex(+m[1],+m[2],+m[3]);
 if((m=/^(?:rgb\(?\s*)?(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*\)?$/.exec(s))&&[m[1],m[2],m[3]].every(v=>+v<=255))return toHex(+m[1],+m[2],+m[3]);
 const key=Object.keys(NOMS).sort((a,b)=>b.length-a.length).find(k=>s===k||s.startsWith(k+" "));if(!key)return null;
 const mod=s.slice(key.length).trim(),[h,sa,l]=rgbToHsl(...hexToRgb(NOMS[key]));
 if(!mod)return NOMS[key];if(/^(fonce|sombre)$/.test(mod))return hslHex(h,sa,l*.6);if(/^clair$/.test(mod))return hslHex(h,sa,l+(100-l)*.4);if(/^pale$/.test(mod))return hslHex(h,sa*.6,l+(100-l)*.65);if(/^vif$/.test(mod))return hslHex(h,Math.min(100,sa*1.2+10),clamp(l,35,55));return null}
/* ---- palettes ---- */
function palettes(hex){const[r,g,b]=hexToRgb(hex),[h,s,l]=rgbToHsl(r,g,b),H=d=>hslHex(h+d,s,l);
 return[["Complémentaire",[hex,H(180)]],["Analogue",[H(-30),hex,H(30)]],["Triadique",[hex,H(120),H(240)]],["Tétradique",[hex,H(90),H(180),H(270)]],["Complémentaire partagé",[hex,H(150),H(210)]],
  ["Monochrome",[20,35,50,65,80].map(x=>hslHex(h,s,x))],["Nuances (vers le noir)",[0,.2,.4,.6,.8].map(t=>mix(hex,"#000000",t))],["Teintes (vers le blanc)",[0,.2,.4,.6,.8].map(t=>mix(hex,"#ffffff",t))]]}
/* ---- thème ---- */
const KEYS=[["page","Fond de la page","#f8fafc"],["text","Texte principal","#0f172a"],["title","Titres","#0f172a"],["muted","Texte discret","#64748b"],["head1","En-tête : début du dégradé","#0b2f6b"],["head2","En-tête : fin du dégradé","#0a7a3d"],["headText","Texte de l'en-tête","#ffffff"],["card","Fond des cartes","#ffffff"],["border","Bordures","#e2e8f0"],["accent","Boutons et accents","#ea580c"],["accentText","Texte des boutons","#ffffff"]];
const DEF=Object.fromEntries(KEYS.map(k=>[k[0],k[2]]));
const cleanTheme=o=>{const r={};if(o&&typeof o==="object")KEYS.forEach(([k])=>{if(typeof o[k]==="string"&&HEXR.test(o[k]))r[k]=o[k].toLowerCase()});return r};
const PRESETS=[["PRISME (origine)",{}],
 ["Côte d'Ivoire",{page:"#fffaf2",text:"#1f2937",title:"#14532d",muted:"#6b7280",head1:"#b45309",head2:"#047857",headText:"#ffffff",card:"#ffffff",border:"#fde0b5",accent:"#f77f00",accentText:"#111111"}],
 ["Océan",{page:"#f0f9ff",text:"#0c4a6e",title:"#075985",muted:"#4b6a82",head1:"#0c4a6e",head2:"#0369a1",headText:"#ffffff",card:"#ffffff",border:"#bae6fd",accent:"#0369a1",accentText:"#ffffff"}],
 ["Forêt",{page:"#f3faf5",text:"#14301f",title:"#14532d",muted:"#4b6b57",head1:"#14532d",head2:"#166534",headText:"#ffffff",card:"#ffffff",border:"#bbe5c8",accent:"#15803d",accentText:"#ffffff"}],
 ["Violet",{page:"#faf5ff",text:"#2e1065",title:"#581c87",muted:"#6b5a85",head1:"#581c87",head2:"#7e22ce",headText:"#ffffff",card:"#ffffff",border:"#e9d5ff",accent:"#7e22ce",accentText:"#ffffff"}],
 ["Sombre",{page:"#0f172a",text:"#e2e8f0",title:"#f8fafc",muted:"#94a3b8",head1:"#020617",head2:"#1e293b",headText:"#f8fafc",card:"#1e293b",border:"#334155",accent:"#f97316",accentText:"#111827"}],
 ["Contraste élevé",{page:"#ffffff",text:"#000000",title:"#000000",muted:"#333333",head1:"#000000",head2:"#1a1a1a",headText:"#ffffff",card:"#ffffff",border:"#000000",accent:"#0000cc",accentText:"#ffffff"}]];
function themeCss(t){t=cleanTheme(t);const c=[],v=[];
 if(t.page)v.push("--bg:"+t.page);if(t.text)v.push("--tx:"+t.text);if(t.muted)v.push("--mu:"+t.muted);if(t.border)v.push("--bd:"+t.border);if(t.accent)v.push("--o2:"+t.accent,"--o:"+mix(t.accent,"#000000",.2));
 if(v.length)c.push(":root{"+v.join(";")+"}");
 if(t.head1||t.head2)c.push("header,#gate{background:linear-gradient(135deg,"+(t.head1||DEF.head1)+","+(t.head2||t.head1||DEF.head2)+")}");
 if(t.headText)c.push("header,header h1,header .kick,header .sub,header .intro,header .stat span,.circ,.alink a{color:"+t.headText+"}");
 if(t.card)c.push(".card,.bar,.acard,.dash,.empty,.gc,.pm button,.vb,.btn.alt,details.sec>summary,.faq,.mn-p,#gsr,#gs input,.wk-x,.pbox,.copy,li.ro{background:"+t.card+"}.dc{background:rgba(127,127,127,.09)}.mn-u{background:rgba(127,127,127,.12);border-color:var(--bd)}");
 if(t.card||t.text)c.push("input:not([type=color]):not([type=checkbox]):not([type=file]):not([type=range]),select,textarea{background:"+(t.card||"#ffffff")+";color:var(--tx);border-color:var(--bd)}#wked,#wkpv,#wkcards,#wksv,#wkcolor,#wkrl{background:var(--bg)}.wk-x th{background:rgba(127,127,127,.15)}.wk-x textarea{background:transparent}.tabs,.gc .gt,.track{background:rgba(127,127,127,.18)}li:hover{background:rgba(127,127,127,.12)}.mn-i:hover,.mn-i:focus-visible{background:rgba(127,127,127,.15)}");
 if(t.text)c.push(".tab,.vb,.chk,.acard label,.gc label,.btn.alt,.pm button,.copy,.faq div,.help,.gc p,.mn-i,.mn-u b,.pbox,.dc>span:nth-of-type(2),footer b,.pg .l{color:var(--tx)}");
 if(t.title)c.push(".acard h3,.acard h4,.dash h3,.gc h2,.gc h4,.wk-p h2,.wk-p h4,.mn-h b,details.acard>summary,details.sec>summary{color:"+t.title+"}");
 if(t.muted)c.push(".hint,details.acard>summary small,.copy .cr,.mn-g,.mn-f{color:var(--mu)}");
 if(t.accent||t.accentText)c.push(".btn,.tab.on,.vb.on,.gt button.on,li.done .cb{"+(t.accentText?"color:"+t.accentText+";":"")+"}.btn.alt{color:var(--tx)}"+(t.accent?".copy a,.acard a{color:var(--o2)}.mn-i.on{background:rgba(127,127,127,.15);color:var(--o)}.pm button.on{background:rgba(127,127,127,.15);color:var(--o)}":""));
 return c.join("\n")}
function checkTheme(t){t=cleanTheme(t);const e=k=>t[k]||DEF[k],h2=t.head2||t.head1||DEF.head2,h1=t.head1||DEF.head1;
 return[["Texte principal sur la page",e("text"),e("page"),4.5],["Texte principal sur les cartes",e("text"),e("card"),4.5],["Titres sur les cartes",e("title"),e("card"),4.5],["Texte discret sur les cartes",e("muted"),e("card"),3],["Texte des boutons sur leur fond",e("accentText"),e("accent"),4.5],["Texte de l'en-tête (début du dégradé)",e("headText"),h1,4.5],["Texte de l'en-tête (fin du dégradé)",e("headText"),h2,4.5]].map(([nom,a,b,min])=>{const ratio=contrast(a,b);return{nom,ratio,min,ok:ratio>=min,bloque:ratio<3}})}
window.applyTheme=function(){if(typeof ST==="undefined")return;
 if(/reset-couleurs/.test(location.hash||"")&&ST.theme){delete ST.theme;try{persist()}catch(e){}try{location.hash=""}catch(e){}}
 let el=document.getElementById("thm");const css=ST.theme&&Object.keys(cleanTheme(ST.theme)).length?themeCss(ST.theme):"";
 if(!css){if(el)el.remove();return}if(!el){el=document.createElement("style");el.id="thm";document.head.appendChild(el)}el.textContent=css};
window.__color={parseColor,toHex,hexToRgb,rgbToHsl,hslToRgb,rgbToHsv,rgbToCmyk,contrast,mix,palettes,themeCss,cleanTheme,checkTheme,PRESETS,KEYS,DEF};
/* ---- écran « Couleurs et apparence » ---- */
let cs=null;const eff=k=>cs.d[k]||DEF[k],fmt=n=>(Math.round(n*10)/10).toString().replace(".",",");
const sw=(h,extra)=>`<button type="button" data-pick="${h}" title="${h}" style="background:${h};color:${textOn(h)};border:1px solid rgba(0,0,0,.2);border-radius:8px;min-width:60px;padding:8px 6px;font:600 11px/1.2 ui-monospace,Consolas,monospace;cursor:pointer">${h}${extra||""}</button>`;
function preview(){const d=cs.d,e=eff;return `<div style="border-radius:14px;overflow:hidden;border:1px solid ${e("border")};background:${e("page")};font:14px/1.45 system-ui,sans-serif"><div style="background:linear-gradient(135deg,${d.head1||e("head1")},${d.head2||d.head1||e("head2")});color:${e("headText")};padding:12px 14px"><b style="font:700 18px Georgia,serif">PRISME</b><div style="opacity:.9;font-size:12px">Plateforme de ressources de l'IEPP</div></div><div style="padding:12px"><div style="display:flex;gap:6px;margin-bottom:10px"><span style="background:${e("accent")};color:${e("accentText")};border-radius:9px;padding:7px 12px;font-weight:700">Documents</span><span style="background:${e("card")};color:${e("text")};border:1px solid ${e("border")};border-radius:9px;padding:7px 12px;font-weight:700">Travail</span></div><div style="background:${e("card")};border:1px solid ${e("border")};border-radius:14px;padding:12px"><div style="color:${e("title")};font-weight:700;font-size:16px">Titre d'une carte</div><div style="color:${e("text")};margin:4px 0">Texte principal : le contenu que vous lisez.</div><div style="color:${e("muted")};font-size:12px">Texte discret : dates, précisions.</div><span style="display:inline-block;margin-top:8px;background:${e("accent")};color:${e("accentText")};border-radius:9px;padding:8px 14px;font-weight:700">Bouton</span> <a href="#" onclick="return false" style="color:${e("accent")};font-weight:600">Un lien</a></div></div></div>`}
function info(){const hex=eff(cs.sel),[r,g,b]=hexToRgb(hex),[h,s,l]=rgbToHsl(r,g,b),[hh,ss,vv]=rgbToHsv(r,g,b),[c,m,y,k]=rgbToCmyk(r,g,b);
 const row=(a,b)=>`<tr><td style="padding:3px 10px 3px 0;color:var(--mu)">${a}</td><td style="font-family:ui-monospace,Consolas,monospace">${b}</td></tr>`;
 return `<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start"><div style="width:84px;height:84px;border-radius:14px;background:${hex};border:1px solid rgba(0,0,0,.2);flex:none"></div><table style="font-size:13px;border-collapse:collapse">${row("Hexadécimal",hex)}${row("RVB (RGB)",r+", "+g+", "+b)}${row("CMJN",[c,m,y,k].map(fmt).join(", "))}${row("TSL (HSL)",fmt(h)+"°, "+fmt(s)+" %, "+fmt(l)+" %")}${row("TSV (HSV)",fmt(hh)+"°, "+fmt(ss)+" %, "+fmt(vv)+" %")}${row("Binaire",[r,g,b].map(v=>v.toString(2).padStart(8,"0")).join(", "))}${row("Texte conseillé",textOn(hex)==="#000000"?"noir":"blanc")}</table></div>`+
  palettes(hex).map(([n,L])=>`<div style="margin-top:10px"><div style="font-size:12px;font-weight:700;color:var(--mu);margin-bottom:4px">${n}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${L.map(x=>sw(x)).join("")}</div></div>`).join("")}
function checks(){const R=checkTheme(cs.d);return `<div style="margin-top:6px">${R.map(x=>`<div style="font-size:13px;padding:3px 0;color:${x.bloque?"#b91c1c":x.ok?"#166534":"#b45309"}">${x.bloque?"⛔":x.ok?"✅":"⚠️"} ${E(x.nom)} : contraste ${x.ratio.toFixed(1).replace(".",",")} : 1${x.bloque?" — illisible":x.ok?"":" — difficile à lire"}</div>`).join("")}</div>`}
function refresh(){const t=document.getElementById("cl-targets");if(!t)return;
 t.innerHTML=KEYS.map(([k,n])=>`<button type="button" data-t="${k}" style="display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 10px;border-radius:10px;border:2px solid ${cs.sel===k?"#2563eb":"#e2e8f0"};background:#fff;color:#0f172a;margin-bottom:6px;cursor:pointer;font:inherit"><span style="width:28px;height:28px;border-radius:8px;background:${eff(k)};border:1px solid rgba(0,0,0,.25);flex:none"></span><b style="flex:1;font-size:14px">${E(n)}</b><small style="font-family:ui-monospace,Consolas,monospace;color:#64748b">${eff(k)}${cs.d[k]?"":" · origine"}</small></button>`).join("");
 document.getElementById("cl-prev").innerHTML=preview();document.getElementById("cl-info").innerHTML=info();document.getElementById("cl-chk").innerHTML=checks();
 const hex=eff(cs.sel),[h,s,l]=rgbToHsl(...hexToRgb(hex));document.getElementById("cl-in").value=hex;document.getElementById("cl-nat").value=hex;
 [["cl-h",h],["cl-s",s],["cl-l",l]].forEach(([i,v])=>{const e=document.getElementById(i);if(e&&document.activeElement!==e)e.value=Math.round(v)});
 document.getElementById("cl-tl").textContent=KEYS.find(x=>x[0]===cs.sel)[1];
 const mx=document.getElementById("cl-mx");if(mx){const a=parseColor(document.getElementById("cl-ma").value)||"#ea580c",b=parseColor(document.getElementById("cl-mb").value)||"#0a7a3d";mx.innerHTML=[0,.17,.33,.5,.67,.83,1].map(t=>sw(mix(a,b,t))).join("")}}
function setColor(hex){hex=String(hex||"").toLowerCase();if(!HEXR.test(hex))return;cs.d[cs.sel]=hex;refresh()}
window.openColors=function(){if(!window.ST||!ST.lic)return;let v=document.getElementById("wkcolor");
 if(!v){v=document.createElement("div");v.id="wkcolor";v.style.cssText="position:fixed;inset:0;z-index:90;background:#f8fafc;color:#0f172a;overflow:auto;display:none;font:16px/1.5 system-ui,sans-serif";document.body.appendChild(v);
  v.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
   if(d.t){cs.sel=d.t;refresh();return}if(d.pick){setColor(d.pick);return}
   if(d.pre!==undefined){cs.d=cleanTheme(PRESETS[+d.pre][1]);refresh();return}
   if(d.a==="x"){v.style.display="none";document.body.style.overflow="";cs=null;return}
   if(d.a==="go"){const c=parseColor(document.getElementById("cl-in").value);document.getElementById("cl-er").textContent=c?"":"Couleur non reconnue : essayez #ff0033, rgb 244 55 66, hsl(279,13%,20%) ou « rouge foncé ».";if(c)setColor(c);return}
   if(d.a==="fix"){const bad=checkTheme(cs.d).filter(x=>!x.ok);const f=(k,bg)=>{cs.d[k]=textOn(bg)};
    if(bad.some(x=>/principal sur la page/.test(x.nom)))f("text",eff("page"));if(bad.some(x=>/principal sur les cartes/.test(x.nom)))f("text",eff("card"));if(bad.some(x=>/Titres/.test(x.nom)))f("title",eff("card"));
    if(bad.some(x=>/discret/.test(x.nom)))cs.d.muted=contrast("#475569",eff("card"))>=3?"#475569":textOn(eff("card"));if(bad.some(x=>/boutons/.test(x.nom)))f("accentText",eff("accent"));
    if(bad.some(x=>/En-tête/.test(x.nom)))cs.d.headText=textOn(contrast("#000000",eff("head1"))>contrast("#000000",cs.d.head2||cs.d.head1||eff("head2"))?eff("head2"):eff("head1"));refresh();return}
   if(d.a==="save"){const R=checkTheme(cs.d);if(R.some(x=>x.bloque)){alert("Ces couleurs rendraient certains textes illisibles. Utilisez « Corriger automatiquement » ou changez les couleurs signalées ⛔.");return}
    ST.theme=cleanTheme(cs.d);if(!Object.keys(ST.theme).length)delete ST.theme;persist();applyTheme();v.style.display="none";document.body.style.overflow="";cs=null;return}
   if(d.a==="reset"){if(confirm("Rétablir les couleurs d'origine de PRISME ?")){delete ST.theme;persist();applyTheme();cs.d={};refresh()}return}
   if(d.a==="copy"){const code="THM1."+btoa(unescape(encodeURIComponent(JSON.stringify(cleanTheme(cs.d))))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");try{navigator.clipboard.writeText(code).then(()=>alert("Code du thème copié. Collez-le sur un autre appareil ou envoyez-le.")).catch(()=>prompt2(code))}catch(x){prompt2(code)}return}
   if(d.a==="paste"){const m=/THM1\.([\w-]+)/.exec(document.getElementById("cl-code").value||"");try{if(!m)throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")))));cs.d=cleanTheme(o);refresh();document.getElementById("cl-er").textContent=""}catch(x){document.getElementById("cl-er").textContent="Code de thème invalide."}return}});
  const prompt2=c=>{document.getElementById("cl-code").value=c};
  v.addEventListener("input",e=>{const t=e.target;if(!cs)return;
   if(t.id==="cl-nat"){setColor(t.value)}
   else if(["cl-h","cl-s","cl-l"].includes(t.id)){setColor(hslHex(+document.getElementById("cl-h").value,+document.getElementById("cl-s").value,+document.getElementById("cl-l").value))}
   else if(t.id==="cl-ma"||t.id==="cl-mb")refresh()});
  v.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="cl-in"){e.preventDefault();v.querySelector('[data-a="go"]').click()}})}
 cs={d:cleanTheme(ST.theme),sel:"accent"};v.style.display="block";document.body.style.overflow="hidden";
 const inp="padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;background:#fff;color:#0f172a",bt=(a,t,x)=>`<button type="button" data-a="${a}" style="${x||"background:#fff;color:#0f172a;border:1px solid #cbd5e1"};border-radius:10px;padding:10px 14px;font:600 15px system-ui;cursor:pointer">${t}</button>`;
 v.innerHTML=`<div style="position:sticky;top:0;z-index:2;display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px;background:#fff;border-bottom:1px solid #e2e8f0">${bt("x","← Retour")}<b style="align-self:center;flex:1;min-width:150px">🎨 Couleurs et apparence</b>${bt("save","💾 Enregistrer","background:#16a34a;color:#fff;border:0")}</div>
  <div style="max-width:980px;margin:0 auto;padding:14px">
  <p style="margin:0 0 10px;font-size:14px;color:#475569">Choisissez les couleurs des textes, des cartes, de la page et de l'en-tête. Saisissez une couleur (<code>#ff0033</code>, <code>rgb 244 55 66</code>, <code>hsl(279,13%,20%)</code>, « rouge foncé »…), réglez-la avec les curseurs ou prenez une couleur d'une palette. Le thème est propre à votre compte et fonctionne sans internet.</p>
  <h3 style="margin:14px 0 6px;font-size:15px">Thèmes prêts</h3><div style="display:flex;gap:6px;flex-wrap:wrap">${PRESETS.map((p,i)=>`<button type="button" data-pre="${i}" style="padding:8px 12px;border-radius:99px;border:1px solid #cbd5e1;background:${p[1].accent||"#ea580c"};color:${p[1].accentText||"#fff"};font-weight:700;cursor:pointer">${E(p[0])}</button>`).join("")}</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-top:14px"><div><h3 style="margin:0 0 6px;font-size:15px">Éléments à personnaliser</h3><div id="cl-targets"></div></div>
  <div><h3 style="margin:0 0 6px;font-size:15px">Aperçu en direct</h3><div id="cl-prev"></div><h3 style="margin:14px 0 4px;font-size:15px">Lisibilité</h3><div id="cl-chk"></div><div style="margin-top:6px">${bt("fix","🪄 Corriger automatiquement")}</div></div></div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px;margin-top:14px"><h3 style="margin:0 0 8px;font-size:15px">Couleur de : <span id="cl-tl" style="color:#2563eb"></span></h3>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="cl-in" placeholder="Ex. #ff0033, rgb 244 55 66, rouge foncé" style="${inp};flex:1 1 220px" autocomplete="off">${bt("go","🔍 Appliquer","background:#e0501f;color:#fff;border:0")}<input id="cl-nat" type="color" aria-label="Choisir une couleur" style="width:56px;height:44px;padding:2px;border:1px solid #cbd5e1;border-radius:10px"></div><p id="cl-er" style="color:#b91c1c;font-size:13px;margin:4px 0;min-height:18px"></p>
   <div style="display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:center;font-size:13px;max-width:460px"><span>Teinte</span><input id="cl-h" type="range" min="0" max="360"><span>Saturation</span><input id="cl-s" type="range" min="0" max="100"><span>Luminosité</span><input id="cl-l" type="range" min="0" max="100"></div>
   <div id="cl-info" style="margin-top:12px"></div></div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px;margin-top:14px"><h3 style="margin:0 0 8px;font-size:15px">Mélanger deux couleurs / dégradé</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="cl-ma" value="#ea580c" style="${inp};flex:1 1 140px"><input id="cl-mb" value="#0a7a3d" style="${inp};flex:1 1 140px"></div><div id="cl-mx" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"></div><p style="font-size:12px;color:#64748b;margin:6px 0 0">Touchez une couleur du dégradé pour l'appliquer à l'élément sélectionné.</p></div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px;margin-top:14px"><h3 style="margin:0 0 8px;font-size:15px">Partager mon thème</h3><input id="cl-code" placeholder="Code de thème (THM1.…)" style="${inp};width:100%"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${bt("copy","📋 Copier mon thème")}${bt("paste","📥 Utiliser ce code")}${bt("reset","↺ Couleurs d'origine")}</div></div></div>`;
 refresh()};
})();
