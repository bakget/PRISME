// Couleurs et apparence : saisie libre, conversions, palettes, thème, lisibilité
const fs=require("fs"),path=require("path");
let styleEl=null;global.window=global;global.location={hash:""};global.persist=()=>true;
global.document={head:{appendChild(e){styleEl=e}},createElement:()=>({remove(){styleEl=null}}),getElementById:id=>id==="thm"?styleEl:null,addEventListener(){}};
eval(fs.readFileSync(path.join(__dirname,"..","www","couleurs.js"),"utf8"));
const C=window.__color,ok=(c,m)=>{console.log((c?"✔":"✘")+" "+m);if(!c)process.exitCode=1};
ok(["#ff0033","FF0033","#f03","ff0033"].every(v=>C.parseColor(v)==="#ff0033"),"saisie hexadécimale : #ff0033, FF0033, #f03, ff0033");
ok(["rgb 244 55 66","rgb(244,55,66)","244,55,66","RGB(244, 55, 66)"].every(v=>C.parseColor(v)==="#f43742"),"saisie RVB : « rgb 244 55 66 », rgb(244,55,66), 244,55,66");
const h=C.rgbToHsl(...C.hexToRgb(C.parseColor("hsl(279,13%,20%)")));ok(Math.abs(h[0]-279)<3&&Math.abs(h[1]-13)<2&&Math.abs(h[2]-20)<1.5,"saisie TSL : hsl(279,13%,20%)");
ok(C.parseColor("rouge")==="#ff0000"&&C.parseColor("Bleu marine")==="#000080"&&C.parseColor("vert forêt")==="#228b22","noms de couleurs en français (accents et majuscules acceptés)");
const f=C.rgbToHsl(...C.hexToRgb(C.parseColor("rouge foncé"))),c=C.rgbToHsl(...C.hexToRgb(C.parseColor("bleu clair")));ok(f[2]<35&&c[2]>60&&Math.abs(f[0])<2,"« rouge foncé » plus sombre, « bleu clair » plus clair");
ok(["blabla","rgb 300 0 0","#12","","1 2"].every(v=>C.parseColor(v)===null),"entrées invalides refusées");
const [r,g,b]=[187,0,0],hs=C.rgbToHsl(r,g,b),cm=C.rgbToCmyk(r,g,b);ok(Math.round(hs[1])===100&&Math.abs(hs[2]-36.7)<.1&&cm.map(Math.round).join()==="0,100,100,27","conversions : rgb(187,0,0) → TSL 0°,100 %,36,7 % · CMJN 0,100,100,27 (valeurs de ColorHexa)");
ok(C.rgbToHsv(255,0,0).join()==="0,100,100"&&C.toHex(...C.hslToRgb(120,100,50))==="#00ff00","TSV et retour TSL → RVB");
ok(["#0b6e4f","#f77f00","#1557b0","#6a1b9a","#ffffff","#000000","#808080"].every(x=>{const t=C.rgbToHsl(...C.hexToRgb(x));return C.toHex(...C.hslToRgb(...t))===x}),"aller-retour hex → TSL → hex exact");
ok(Math.round(C.contrast("#000000","#ffffff"))===21&&C.contrast("#777777","#777777")===1,"contraste : noir/blanc = 21, même couleur = 1");
const P=C.palettes("#ea580c"),nom=n=>P.find(x=>x[0]===n)[1],hue=x=>C.rgbToHsl(...C.hexToRgb(x))[0];
ok(P.length===8&&nom("Complémentaire").length===2&&Math.abs(((hue(nom("Complémentaire")[1])-hue("#ea580c")+360)%360)-180)<3,"palettes : complémentaire (+180°)");
ok(nom("Triadique").length===3&&nom("Tétradique").length===4&&nom("Analogue").length===3&&nom("Monochrome").length===5&&nom("Nuances (vers le noir)")[0]==="#ea580c"&&nom("Teintes (vers le blanc)")[4]!=="#ea580c","triadique, tétradique, analogue, monochrome, nuances, teintes");
ok(C.mix("#000000","#ffffff",.5)==="#808080","mélange de deux couleurs");
// thème
ok(JSON.stringify(C.cleanTheme({accent:"#ABCDEF",page:"red;}body{display:none",text:"#12345",x:"#000000"}))==='{"accent":"#abcdef"}',"thème : seules les couleurs hexadécimales valides sont gardées (aucune injection de style)");
const css=C.themeCss({accent:"#0369a1",head1:"#0c4a6e",card:"#ffffff",page:"#f0f9ff",text:"#0c4a6e"});
ok(css.includes("--o2:#0369a1")&&css.includes("--bg:#f0f9ff")&&css.includes("header,#gate{background:linear-gradient(135deg,#0c4a6e")&&css.includes(".card,"),"feuille de style générée : variables, en-tête, cartes");
ok(C.themeCss({})==="","aucun thème : aucune modification de l'application");
const bad=C.checkTheme({text:"#ffffff",page:"#ffffff"}).find(x=>x.nom==="Texte principal sur la page");ok(bad.bloque&&!bad.ok,"texte blanc sur page blanche : signalé « illisible » (enregistrement bloqué)");
ok(C.PRESETS.every(([n,t])=>C.checkTheme(t).every(x=>!x.bloque))&&C.PRESETS.slice(1).every(([n,t])=>C.checkTheme(t).every(x=>x.ok)),"les 6 thèmes prêts sont tous lisibles (contrastes WCAG respectés) et le thème d'origine n'est jamais bloqué : "+C.PRESETS.map(([n,t])=>n+" "+Math.min(...C.checkTheme(t).map(x=>x.ratio)).toFixed(1)).join(" · "));
// application du thème
global.ST={theme:{accent:"#7e22ce"}};applyTheme();ok(styleEl&&styleEl.textContent.includes("--o2:#7e22ce"),"applyTheme : feuille de style ajoutée");
ST.theme={};applyTheme();ok(styleEl===null,"thème vide : feuille retirée, retour à l'aspect d'origine");
ST.theme={accent:"#7e22ce"};location.hash="#reset-couleurs";applyTheme();ok(!ST.theme&&styleEl===null,"secours : l'adresse #reset-couleurs rétablit les couleurs d'origine");
