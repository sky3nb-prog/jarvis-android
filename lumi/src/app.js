// Lumi für Lern-App und Foto-Swipe: dieselbe Figur wie in Lumi (App und PC), dazu eigene Posen, kleine Ausschnitte und die Bühne.
//   LumiBuehne.auf(el, "kopf"|"ganz", art)   in ein Element stellen (ein Standbild steht sofort da, 3D kommt dazu, sobald es geladen ist)
//   LumiBuehne.art(art, ms)                  ruhe | froh | winkt | traurig | denkt | redet | hoert | staunt | zu | schlaf | tanz; mit ms danach zurück auf ruhe
//   LumiBuehne.blick(x, y)                   Bildschirmpunkt, dem sie nachschaut      LumiBuehne.tipp(x, y)   Kopf = freut sich, Hut = wabbelt
//   LumiBuehne.ruhig(bool)                   nur Standbilder (Animationen aus)        LumiBuehne.halt(bool)   Pause, z. B. beim Wischen
// Gebaut mit lumi/bauen.sh zu lumi_app.js, in beiden Apps DIESELBE Datei. Figur: lumi_daten.js.
import {SICHT,Lumi3D} from "./lumi3d.js";
import {POSES,sin,smooth,breathe,PI2} from "./bewegung.js";

SICHT.kopf={h:.46,y:1.5};SICHT.ganz={h:1.86,y:.83};
const altIdle=POSES.idle.f;
POSES.idle={len:6,f(t,p){altIdle(t,p);p.breit=.5;p.auf=.1;p.ear=[5*sin(t*PI2/3),5*sin(t*PI2/3+1)]}};
POSES.joy={len:.8,f(t,p){const u=t/.8,air=u>.25&&u<.8?sin((u-.25)/.55*Math.PI):0,sq=Math.exp(-(((u-.12)/.09)**2))+.8*Math.exp(-(((u-.9)/.07)**2));p.hip[1]=-.002-.03*sq+.055*air;p.spine[0]=4*sq-2*air;p.head=[-4*air+3*sq,0,5*sin(t*PI2/.8)];
 for(const s of["L","R"]){const k=s=="L"?1:-1;p["foot"+s]=[0,.055*air,-.02*air];p["toe"+s]=22*air;p["h"+s]=[k*(-.10+.02*air),.37+.05*air,.14];p["e"+s]=[k,-1,-.2];p["t"+s]=-k*60;p["f"+s]=50}
 p.joy=1;p.auf=.75;p.breit=.2;p.hat=2*air-2*sq;p.ear=[-8*sq+9*air,-8*sq+9*air]}};
POSES.traurig={len:4,f(t,p){breathe(p,t,1.3);p.head=[8+1.5*sin(t*PI2/4),6*sin(t*PI2/4),9];p.neck[0]=3;p.chest[0]+=3;p.spine[0]=1;p.shL=-5;p.shR=-5;p.ear=[-17,-17];p.blink=.4;p.rund=.5;p.auf=.2;p.hat=-1}};
POSES.zu={len:4,f(t,p){breathe(p,t);p.head=[4+sin(t*PI2/4),2.5*sin(t*PI2/2),0];p.hL=[-.172,.47,.175];p.hR=[.172,.47,.175];p.eL=[1,-.8,.2];p.eR=[-1,-.8,.2];p.tL=-85;p.tR=85;p.wL=[0,0,-6];p.wR=[0,0,6];p.fL=6;p.fR=6;p.blink=1;p.breit=.5;p.auf=.15;p.ear=[7*sin(t*PI2/2),7*sin(t*PI2/2+1)]}};
POSES.staunt={len:4,f(t,p){breathe(p,t);p.head=[-4,8*sin(t*PI2/4),4*sin(t*PI2/4)];p.rund=.8;p.auf=.45;p.ear=[9,9];p.hat=1}};
const POSE={ruhe:"idle",froh:"joy",winkt:"wave",traurig:"traurig",denkt:"thinking",redet:"speaking",hoert:"listening",staunt:"staunt",zu:"zu",schlaf:"sleep",tanz:"dance"};
const BILD={kopf:["ruhe","froh","traurig","denkt","zu","schlaf"],ganz:["ruhe","tanz","winkt"]};

const css=document.createElement("style");css.textContent=`.lumi-ort{position:relative;display:block}.lumi-ort>.lumi-bild,.lumi-ort>.lumi-c{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.lumi-ort>.lumi-c{opacity:0}.lumi-ort.live>.lumi-c{opacity:1}.lumi-ort.live>.lumi-bild{opacity:0}.lumi-ort:not(.live)>.lumi-bild{animation:lumi-atmet 3s ease-in-out infinite;transform-origin:50% 100%}@keyframes lumi-atmet{50%{transform:scale(1.012,.988)}}`;
document.head.appendChild(css);

let L=null,c=null,laedt=null,fehl=0,el=null,sicht="kopf",art="ruhe",still=false,pause=false,zur=0,zuletzt=0,wach=0,naehe=0,weg=false,dt=.0167,frisch=0;
const ORDNER=document.currentScript?document.currentScript.src.replace(/[^/]*$/,""):"";
const bildUrl=(s,a)=>`${ORDNER}lumi/${s}_${BILD[s].includes(a)?a:"ruhe"}.webp`;
const skript=(u)=>new Promise((ja,nein)=>{const s=document.createElement("script");s.src=ORDNER+u;s.onload=ja;s.onerror=nein;document.head.appendChild(s)});
function laden(){
  if(L||laedt||still||fehl>2||!window.WebGLRenderingContext)return;
  laedt=(async()=>{await new Promise((r)=>setTimeout(r,fehl?1500:700));if(!el||!el.isConnected){laedt=null;return}
    c=document.createElement("canvas");c.className="lumi-c";el.appendChild(c);
    c.addEventListener("webglcontextlost",(e)=>{e.preventDefault();fehl++;zuruecksetzen()});
    if(!window.LUMI_DATEN)await skript("lumi_daten.js");
    const l=await new Lumi3D(c).laden(window.LUMI_DATEN);window.LUMI_DATEN=null;L=l;L.ziel=1;L.da=1;laedt=null;stelle();requestAnimationFrame(bild)
  })().catch((e)=>{fehl=9;laedt=null;if(c)c.remove();console.warn("Lumi bleibt ein Bild:",e&&e.message)});
}
function zuruecksetzen(){if(el)el.classList.remove("live");if(c)c.remove();L=c=laedt=null;laden()}
function stelle(){if(!L||!el)return;if(c.parentNode!==el)el.appendChild(c);L.sicht(sicht);L.zustand(POSE[art]);frisch=2;wach=performance.now()}
function poster(){if(!el)return;let b=el.querySelector(".lumi-bild");if(!b){b=new Image();b.className="lumi-bild";b.alt="";el.prepend(b)}const u=bildUrl(sicht,art);if(b.getAttribute("src")!==u)b.src=u}
function bild(n){
  if(!L)return;requestAnimationFrame(bild);
  if(still||pause||document.hidden||!el||!el.isConnected||(window.JGlas&&JGlas.rollt)){zuletzt=n;return}
  if(n-naehe>300){naehe=n;const r=el.getBoundingClientRect();weg=!r.width||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth}
  if(weg){zuletzt=n;return}
  const flott=n-wach<3500||POSE[art]!=="idle",ms=n-zuletzt;if(ms<(flott&&L.guete<2?13:30))return;   // in Ruhe reichen 30 Bilder, das spart Akku
  zuletzt=n;if(flott)L.takt(ms);dt+=(Math.min(.05,ms/1000)-dt)*.25;L.zeichnen(dt);if(frisch&&!--frisch)el.classList.add("live");
}
window.LumiBuehne={
  auf(e,s,a){if(el&&el!==e)el.classList.remove("live");clearTimeout(zur);el=e;sicht=s||"kopf";art=a||"ruhe";e.classList.add("lumi-ort");poster();if(L)stelle();else laden()},
  art(a,ms){if(!POSE[a])return;clearTimeout(zur);art=a;wach=performance.now();poster();if(L)L.zustand(POSE[a]);if(ms)zur=setTimeout(()=>this.art("ruhe"),ms)},
  blick(x,y){if(!L||!el)return;const r=el.getBoundingClientRect();L.blick=[Math.max(-26,Math.min(26,(x-r.left-r.width/2)/innerWidth*52)),Math.max(-12,Math.min(15,(y-r.top-r.height*.45)/innerHeight*34))]},
  tipp(x,y){wach=performance.now();if(!L||still){this.art("froh",900);return "kopf"}const r=el.getBoundingClientRect(),t=L.teil((x-r.left)/r.width,(y-r.top)/r.height);if(t==="hut"){L.hut();return t}L.streicheln();return "kopf"},
  halt(v){pause=!!v},ruhig(v){still=!!v;if(still){if(el)el.classList.remove("live")}else if(L)stelle();else laden()},
  weg(){if(el)el.classList.remove("live");el=null},da:()=>!!L,_l:()=>L};
