// Lumi in 3D: Laden, Licht, Zustände, Gesicht. Gebaut mit bauen.sh zu lumi3d.js (window.Lumi3D). Die Steuerung sitzt in lumi.js.
import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {PI2,sin,smooth,BASE,breathe,POSES,mixPose,Figur} from "./bewegung.js";

POSES.sleep={name:"Schlaf",len:6,f(t,p){breathe(p,t*.5,1.6);p.head=[15+1.2*sin(t*PI2/6),4,11];p.neck[0]=6;p.chest[0]+=4;p.blink=1;p.ear=[-9,-9]}};
POSES.peek={name:"Reinschauen",len:5,f(t,p){breathe(p,t);p.head=[2,0,2*sin(t*PI2/2.5)];p.breit=.6;p.auf=.12;p.joy=smooth(1.7,1.85,t)*(1-smooth(2.7,2.85,t));p.ear=[7*sin(t*PI2/1.25),7*sin(t*PI2/1.25+1)]}};
POSES.dreh={name:"Drehen",len:1.9,f(t,p){const u=t/1.9,k=smooth(0,.18,u)*(1-smooth(.82,1,u));p.hip[1]=-.002+.02*Math.abs(sin(u*PI2*2))*k;for(const s of["L","R"]){const q=s=="L"?1:-1;p["h"+s]=[q*.13*k,.12*k,.05*k];p["e"+s]=[q,-.4,-.7];p["t"+s]=-q*20*k;p["w"+s]=[0,0,q*14*k];p["toe"+s]=14*k}p.head[2]=5*k;p.breit=.6;p.auf=.25;p.joy=k;p.ear=[8*k,8*k]}};
POSES.spring={name:"Springen",len:1.5,f(t,p){const u=t/1.5,air=u>.24&&u<.74?sin((u-.24)/.5*Math.PI):0,sq=Math.exp(-(((u-.13)/.08)**2))+.9*Math.exp(-(((u-.82)/.06)**2));p.hip[1]=-.002-.065*sq+.17*air;p.spine[0]=8*sq-3*air;p.head[0]=-7*air+4*sq;
  for(const s of["L","R"]){const k=s=="L"?1:-1;p["foot"+s]=[k*.02*air,.17*air,-.07*air];p["toe"+s]=34*air;p["h"+s]=[k*(.02+.08*air),.10+.36*air-.05*sq,.08];p["e"+s]=[k,-1,-.2];p["t"+s]=-k*40*air;p["f"+s]=30}
  p.joy=smooth(.2,.3,u);p.auf=.7*air+.2;p.breit=.4;p.hat=4*air-2*sq;p.ear=[-10*sq+13*air,-10*sq+13*air]}};
// Ruhe: mehrere Haltungen, die ineinander übergehen, damit sie nicht wie eine Puppe dasteht. Hände relativ zur Ruhelage, Meter.
const locker=(t,p,k=1)=>{const a=sin(t*PI2/5.2),b=sin(t*PI2/3.7+1),c=sin(t*PI2/8.3);breathe(p,t,1.25);p.hip=[.034*a*k,-.004-.006*Math.abs(a),0];p.hipR=[0,5*c*k,-4*a*k];p.spine[2]=3.2*a*k;p.chest[1]+=-6*c*k;p.chest[2]+=2.6*a*k;p.head=[1.5*b,8*c,-4*a];p.footL=[0,.006*Math.max(0,-a),0];p.toeL=7*Math.max(0,-a)*k;p.toeR=7*Math.max(0,a)*k;p.fL=18+6*b;p.fR=18-6*a;
  p.hL=[-.05+.012*a,.012,.03+.022*b];p.hR=[.05+.012*a,.012,.03-.022*b];p.eL=[.7,0,-1];p.eR=[-.7,0,-1];p.tL=-14;p.tR=14;p.breit=.35;p.auf=.05;p.hat=.8*b;p.ear=[3*b,-3*a]};
const RUHE={
  steht:{s:[5,8],f:(t,p)=>locker(t,p)},
  schwingt:{s:[5,7],f(t,p){locker(t,p,.7);const w=sin(t*PI2/1.9),v=sin(t*PI2/1.9-.5);p.hL=[-.03+.075*w,.02+.03*w*w,.04+.13*w];p.hR=[.03+.075*w,.02+.03*w*w,.04-.13*w];p.chest[1]=11*v;p.chest[2]+=2.5*v;p.hipR[1]=-7*v;p.hip[0]=.028*v;p.head[1]=-6*v;p.head[2]=-4*v;p.tL=-10-14*w;p.tR=10-14*w;p.joy=0;p.breit=.6;p.auf=.12}},
  huefte:{s:[5,8],f(t,p){locker(t,p,.6);const b=sin(t*PI2/3.7);p.hip[0]=-.028;p.hipR[2]=3.6;p.spine[2]=-3;p.head[2]=4+1.5*b;p.hR=[.128,.222+.004*b,.018];p.eR=[-1.5,0,-.7];p.tR=-40;p.fR=24;p.breit=.5}},
  vorn:{s:[5,8],f(t,p){locker(t,p,.8);const w=sin(t*PI2/3.1);p.hL=[-.235+.012*w,.085+.006*w,.17];p.hR=[.235+.012*w,.092+.006*w,.185];p.eL=[1,-.1,-.6];p.eR=[-1,-.1,-.6];p.tL=-30;p.tR=30;p.fL=30;p.fR=30;p.chest[1]=5*w;p.head[2]+=3*w}},
  haare:{s:[3.6,3.6],f(t,p){locker(t,p,.6);const k=smooth(0,.8,t)*(1-smooth(2.7,3.5,t)),w=sin(t*PI2/1.3);p.hR=mix3(p.hR,[.115,.36-.05*smooth(1,2.4,t)+.008*w,.14],k);p.eR=mix3(p.eR,[-1,-.9,-.2],k);p.tR=14+46*k;p.fR=18+26*k;p.head=[p.head[0]+3*k,p.head[1]-7*k,p.head[2]-6*k];p.joy=0;p.breit=.35+.35*k}},
  streckt:{s:[4.2,4.2],f(t,p){locker(t,p,.5);const k=smooth(0,1.2,t)*(1-smooth(2.7,3.9,t)),z=sin(t*PI2*2)*.004*k;p.hL=mix3(p.hL,[-.12+z,.60,.02],k);p.hR=mix3(p.hR,[.12+z,.60,.02],k);p.eL=mix3(p.eL,[1,.1,-.5],k);p.eR=mix3(p.eR,[-1,.1,-.5],k);p.tL=-14-30*k;p.tR=14+30*k;p.chest[0]-=7*k;p.spine[0]-=4*k;p.head[0]-=6*k;p.hip[1]+=.018*k;p.toeL=p.toeR=16*k;p.footL=p.footR=[0,.02*k,0];p.blink=smooth(.7,1.1,t)*(1-smooth(2.6,2.9,t));p.auf=.05+.3*k;p.rund=.5*k;p.ear=[-7*k,-7*k]}}
};
const mix3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const RUHIG=["steht","steht","schwingt","schwingt","huefte","vorn","haare","streckt"];
// Turnen auf Zuruf. raum = Lage des ganzen Körpers: rz Rad seitwärts, rx Überschlag, yaw zur Seite gedreht, y Höhe
const huell=(t,a,b,c)=>smooth(0,a,t)*(1-smooth(b,c,t)),SEI=["L","R"];
Object.assign(POSES,{
  bein:{len:3.6,f(t,p){locker(t,p,.2);const k=huell(t,.8,2.7,3.5),w=sin(t*PI2/.9)*k;p.hip[0]=.045*k;p.hip[1]-=.006*k;p.hipR=[0,0,-4*k];p.spine[2]=4*k;p.footR=[.02*k,(.40+.03*w)*k,(.20+.05*w)*k];p.toeR=26*k;for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3(p["h"+s],[q*.17,.26+.02*w*q,.06],k);p["e"+s]=[q,-.5,-.6];p["t"+s]=-q*20}p.head[2]=-5*k;p.breit=.6;p.auf=.2;p.joy=k*smooth(1,1.1,t)}},
  hocke:{len:7,raum:(t)=>({yaw:.72*huell(t,.8,6.1,6.9)}),f(t,p){locker(t,p,.15);const k=huell(t,.9,6,6.9);p.hip[1]=-.002-.47*k;p.hip[2]=-.10*k;p.hipR=[14*k,0,0];p.spine[0]=13*k;p.chest[0]+=9*k;p.neck[0]-=10*k;p.head[0]=-15*k+2*sin(t*PI2/3);p.head[2]=6*k;p.toeL=p.toeR=20*k;p.footL=p.footR=[0,.022*k,0];p.hL=mix3(p.hL,[-.17,.02,.33],k);p.hR=mix3(p.hR,[.17,.03,.35],k);p.eL=[1,-.3,-.5];p.eR=[-1,-.3,-.5];p.tL=-30*k;p.tR=30*k;p.fL=p.fR=24;p.breit=.6;p.auf=.1}},
  handstand:{len:4.6,raum(t){const w=Math.PI*(smooth(.45,1.25,t)+smooth(3.4,4.2,t));return{rz:w}},f(t,p){const k=huell(t,.5,4.1,4.55),o=huell(t-1.2,.3,1.9,2.2);p.chest[0]=-3*k;for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=[q*(-.02)*k,.93*k,.05*k];p["e"+s]=[q,0,-.4];p["t"+s]=-q*20*k;p["f"+s]=-10*k;p["foot"+s]=[.05*o*sin(t*4),.02*k+.05*o,-.10*o*sin(t*3.1)];p["toe"+s]=34*k}p.head[0]=-12*k;p.joy=o;p.breit=.6;p.auf=.4*k}},
  rad:{len:2,raum:(t)=>({rz:PI2*smooth(.4,1.6,t)}),f(t,p){const k=huell(t,.4,1.55,1.95);for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=[q*.12*k,.88*k,.03*k];p["e"+s]=[q,0,-.4];p["foot"+s]=[0,.05*k,-.05*k];p["toe"+s]=30*k}p.joy=k;p.auf=.6*k;p.breit=.3}},
  salto:{len:1.9,raum(t){const u=(t-.45)/.85,a=u>0&&u<1?sin(u*Math.PI):0;return{rx:-PI2*smooth(.45,1.3,t),y:.42*a}},f(t,p){const sq=Math.exp(-(((t-.28)/.15)**2))+.9*Math.exp(-(((t-1.42)/.13)**2)),k=huell(t-.45,.18,.55,.85);p.hip[1]=-.002-.10*sq;p.spine[0]=12*sq+16*k;for(const s of SEI){const q=s=="L"?1:-1;p["foot"+s]=[0,.36*k,.10*k];p["toe"+s]=30*k;p["h"+s]=[q*(-.02+.04*sq),.10+.25*smooth(.2,.45,t)*(1-smooth(1.2,1.6,t)),.16];p["e"+s]=[q,-.6,-.4]}p.joy=smooth(.5,.6,t);p.auf=.7*k+.2;p.breit=.4}},
  arme:{len:3.4,f(t,p){locker(t,p,.4);const k=huell(t,.6,2.6,3.3),w=sin(t*PI2/.8)*k;for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3(p["h"+s],[q*(.05+.03*w*q),.86,.05],k);p["e"+s]=mix3(p["e"+s],[q,0,-.4],k);p["t"+s]=-q*30*k}p.joy=k;p.auf=.6*k;p.breit=.35;p.chest[0]-=4*k;p.ear=[6*w,-6*w]}},
  arm:{len:3.2,f(t,p){locker(t,p,.4);const k=huell(t,.6,2.4,3.1);p.hR=mix3(p.hR,[.02,.86,.05],k);p.eR=mix3(p.eR,[-1,0,-.4],k);p.tR=14+16*k;p.spine[2]+=4*k;p.head[2]-=5*k;p.breit=.6;p.auf=.2}},
  klatsch:{len:2.6,f(t,p){locker(t,p,.5);const k=huell(t,.4,2.1,2.55),c=.5+.5*Math.cos(t*PI2/.36);for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3(p["h"+s],[q*(-.262+.085*c),.30,.20],k);p["e"+s]=[q,-.7,-.4];p["t"+s]=-q*(14+62*k);p["f"+s]=8}p.joy=k;p.auf=.5*k;p.breit=.5}},
  zwinker:{len:2,f(t,p){locker(t,p,.6);const k=huell(t,.35,1.35,1.8);p.zwink=huell(t-.45,.1,.65,.8);p.head[2]=10*k;p.head[1]=-6*k;p.breit=.85;p.auf=.15*k;p.hR=mix3(p.hR,[.10,.40,.15],k);p.eR=mix3(p.eR,[-1,-.9,-.2],k);p.tR=14+66*k;p.fR=20+20*k}},
  lauf:{len:4.8,f(t,p){const k=huell(t,.4,4.2,4.75),a=sin(t*PI2/.8),c=Math.cos(t*PI2/.8);breathe(p,t,1.2);p.hip=[.016*a*k,-.008+.014*Math.abs(c)*k,0];p.hipR=[0,5*a*k,-2*a*k];p.chest[1]=-8*a*k;p.head[1]=3*a*k;for(const s of SEI){const q=s=="L"?1:-1,h=Math.max(0,q*a);p["foot"+s]=[0,.13*h*k,q*c*.10*k];p["toe"+s]=26*Math.max(0,q*c)*k;p["h"+s]=[-q*.04,.03+.07*Math.max(0,-q*a)*k,.03-q*c*.15*k];p["e"+s]=[q*.6,0,-1];p["f"+s]=40}p.breit=.6;p.auf=.15}},
  streck:{len:3.9,f(t,p){RUHE.streckt.f(t,p)}},
  traurig:{len:4,f(t,p){const k=huell(t,.7,3.3,3.95);breathe(p,t,1.3);p.head=[13*k,5*sin(t*PI2/2.6)*k,7*k];p.neck[0]+=5*k;p.chest[0]+=5*k;p.shL=p.shR=-5*k;p.hL=[-.03,0,.04];p.hR=[.03,0,.04];p.ear=[-17*k,-17*k];p.blink=.45*k;p.rund=.5*k;p.auf=.2*k;p.hat=-1*k}},
  schlaf:{len:7,f(t,p){const k=huell(t,1,6,6.9),q=BASE();POSES.sleep.f(t%POSES.sleep.len,q);const b=BASE();locker(t,b,.4);Object.assign(p,mixPose(b,q,k))}}
});
const EINMAL={wave:1,bow:1,joy:2,dreh:1,spring:1};for(const n of["bein","hocke","handstand","rad","salto","arme","arm","klatsch","zwinker","lauf","streck","traurig","schlaf"])EINMAL[n]=1;
const HOCH=["spring","joy","handstand","rad","salto","arme","streck"];
// Kleine Kopfbewegungen, die zu jeder Pose dazukommen (sie redet dabei weiter): Dauer in Sekunden, dann was sich bewegt
const KOPF={nick:[1.1,(u,h)=>{h[0]+=11*sin(u*PI2*2)*sin(u*Math.PI)+2}],schuettel:[1.3,(u,h)=>{h[1]+=17*sin(u*PI2*2.5)*sin(u*Math.PI)}],schief:[2.2,(u,h)=>{const k=smooth(0,.2,u)*(1-smooth(.75,1,u));h[2]+=13*k;h[0]-=2*k}],
  umher:[3.2,(u,h)=>{h[1]+=24*sin(u*PI2)*sin(u*Math.PI);h[0]-=3*sin(u*Math.PI)}],mhm:[.8,(u,h)=>{h[0]+=6*sin(u*Math.PI)}]};
const WIND=1.1;
const RING={listening:"#ff5fa6",thinking:"#9d6bff",speaking:"#38dce8"};
// Bildausschnitte: h = sichtbare Höhe in Metern, y = Bildmitte, nach = Standort und Neigung, von = wo sie herkommt
export const SICHT={
  ganz:{h:2.12,y:.70},
  buehne:{h:2.25,y:.79},
  oben:{h:.80,y:1.37},
  rechts:{h:.80,y:1.40,von:[1.45,.10,.35],nach:[.93,.24,.58],blick:-10},
  links:{h:.80,y:1.40,von:[-1.45,.10,-.35],nach:[-.93,.24,-.58],blick:10}};

/** Im Scan kleben die Schuhe aneinander: Punkte einer Seite zuordnen und die Flächen dazwischen weglassen, sonst zieht sich beim Beinheben ein Faden. */
function schuheTrennen(wurzel){
  wurzel.traverse((o)=>{if(!o.isSkinnedMesh||!o.geometry.index)return;const g=o.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,po=g.attributes.position,N=o.skeleton.bones.map((b)=>{const m=b.name.replace(/\W/g,"").match(/^(?:LowerLeg|Foot|Toe)(L|R)/);return m?m[1]:""});
    const n=po.count,seite=new Int8Array(n),v=new THREE.Vector3(),anteil=[0,0];
    let mitte=0,z=0;const xs=new Float32Array(n);
    for(let i=0;i<n;i++){v.fromBufferAttribute(po,i).applyMatrix4(o.bindMatrix);xs[i]=v.x}
    const sum=[0,0],an=[0,0];
    for(let i=0;i<n;i++){anteil[0]=anteil[1]=0;for(let k=0;k<4;k++){const s=N[si.getComponent(i,k)];if(s)anteil[s==="L"?0:1]+=sw.getComponent(i,k)}if(anteil[0]+anteil[1]<.5)continue;const s=anteil[0]>anteil[1]?0:1;sum[s]+=xs[i];an[s]++;seite[i]=s?-1:1}
    if(!an[0]||!an[1])return;mitte=(sum[0]/an[0]+sum[1]/an[1])/2;const links=sum[0]/an[0]>mitte;
    for(let i=0;i<n;i++){if(!seite[i])continue;const l=(xs[i]>mitte)===links;seite[i]=l?1:-1;let rest=0;const w=[0,0,0,0];for(let k=0;k<4;k++){const s=N[si.getComponent(i,k)];w[k]=s&&(s==="L")!==l?0:sw.getComponent(i,k);rest+=w[k]}
      if(rest>.02){for(let k=0;k<4;k++)sw.setComponent(i,k,w[k]/rest)}}
    const alt=g.index,neu=[];for(let i=0;i<alt.count;i+=3){const a=alt.getX(i),b=alt.getX(i+1),c=alt.getX(i+2),l=[seite[a],seite[b],seite[c]];if(l.includes(1)&&l.includes(-1))continue;neu.push(a,b,c)}
    if(neu.length<alt.count){g.setIndex(neu);sw.needsUpdate=true}});
}

export class Lumi3D{
  constructor(canvas){this.c=canvas;this.art="idle";this.grund="idle";this.alt=null;this.t=0;this.k=1;this.rest=0;this.uhr=0;this.last=BASE();this.look=[0,0];this.blick=[0,0];
    this.naechst=2;this.bl=0;this.wob=0;this.da=0;this.ziel=0;this.pegel=0;this.farbe=new THREE.Color("#c9a4ff");this.dreh=0;this.W=this.H=0;this.s="ganz";this.guete=0;this.hand=this.schwung=this.los=0;this.fasst=false;this.mittel=16;this.nr=0}
  async laden(b64){
    const ren=this.ren=new THREE.WebGLRenderer({canvas:this.c,antialias:true,alpha:true,powerPreference:"low-power"});ren.setClearColor(0,0);
    ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
    const s=this.scene=new THREE.Scene(),pm=new THREE.PMREMGenerator(ren);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.42;
    const sonne=new THREE.DirectionalLight(0xfff4ee,1.05);sonne.position.set(.9,3.2,3);sonne.castShadow=true;sonne.shadow.mapSize.set(768,768);ren.shadowMap.autoUpdate=false;
    Object.assign(sonne.shadow.camera,{left:-1.4,right:1.4,top:1.6,bottom:-1.6,near:.5,far:9});sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.012;sonne.target.position.y=.8;
    const kante=new THREE.DirectionalLight(0xbfa0ff,1.2);kante.position.set(-1.5,2,-3);s.add(sonne,sonne.target,kante,new THREE.HemisphereLight(0xffffff,0xc9b0f0,.55));
    const bin=atob(b64),roh=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)roh[i]=bin.charCodeAt(i);
    const luft=()=>new Promise((ja)=>setTimeout(ja,30));await luft();   // zwischen den schweren Schritten darf die Oberfläche malen
    const lader=new GLTFLoader();   // Bilder als <img> laden: fetch auf blob: ist in App und HUD per CSP gesperrt
    lader.register((p)=>{p.textureLoader=new THREE.TextureLoader(p.options.manager);return {name:"LUMI_BILDER"}});
    const g=await lader.parseAsync(roh.buffer,"");
    g.scene.traverse((o)=>{if(!o.isMesh)return;const gesicht=!!o.morphTargetDictionary,m=o.material;o.castShadow=o.receiveShadow=!gesicht;m.metalness=Math.min(m.metalness,.35);m.side=THREE.DoubleSide;for(const x of[m.map,m.normalMap])if(x)x.anisotropy=4});
    try{schuheTrennen(g.scene)}catch(e){console.warn("Schuhe:",e.message)}
    this.fig=new Figur(g.scene);this.root=new THREE.Group();this.root.add(g.scene);s.add(this.root);
    const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),v=x.createRadialGradient(64,64,6,64,64,64);v.addColorStop(0,"rgba(255,255,255,.55)");v.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=v;x.fillRect(0,0,128,128);
    this.ringM=new THREE.MeshBasicMaterial({color:0xc9a4ff,transparent:true});this.ring=new THREE.Mesh(new THREE.RingGeometry(.33,.355,72).rotateX(-Math.PI/2),this.ringM);this.ring.position.y=.003;
    this.scheinM=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false});this.schein=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1).rotateX(-Math.PI/2),this.scheinM);this.schein.position.y=.001;
    s.add(this.ring,this.schein);
    this.cam=new THREE.PerspectiveCamera(24,1,.05,60);this.groesse();
    const bilder=new Set();g.scene.traverse((o)=>{if(o.isMesh)for(const k of["map","normalMap","metalnessMap","roughnessMap"])if(o.material[k])bilder.add(o.material[k])});
    for(const b of bilder){ren.initTexture(b);await luft()}
    if(ren.compileAsync)await ren.compileAsync(s,this.cam);
    ren.shadowMap.needsUpdate=true;this.zeichnen(.016);await luft();   // einmal unsichtbar malen, damit der erste Auftritt nicht hakt
    return this;
  }
  /** Ausschnitt wechseln: "ganz", "oben" (Oberkörper), "links"/"rechts" (schaut vom Rand herein) */
  sicht(n){n=SICHT[n]?n:"ganz";if(n!==this.s){this.raum=null;this.dreh=0;this.alt=null;this.k=1;this.fig&&this.fig.reset()}this.s=n;this.W=0}
  groesse(){const w=this.c.clientWidth,h=this.c.clientHeight;if(!w||!h)return false;if(w===this.W&&h===this.H)return true;this.W=w;this.H=h;const a=SICHT[this.s];
    this.ren.setPixelRatio(Math.min(window.devicePixelRatio||1,[2.6,2.2,1.8][this.guete]));this.ren.setSize(w,h,false);this.cam.aspect=w/h;
    this.cam.position.set(0,a.y,a.h/2/Math.tan(12*Math.PI/180));this.cam.updateProjectionMatrix();return true}
  /** Kommt das Gerät nicht mit, wird das Bild erst gröber und dann ohne Schatten gemalt, statt zu ruckeln. */
  takt(ms){if(ms>120)return;this.mittel+=(ms-this.mittel)*.04;this.zahl=(this.zahl||0)+1;
    if(this.mittel>29&&this.guete<2&&this.zahl>120){this.guete++;this.runter=(this.runter||0)+1;this.mittel=16;this.zahl=0;this.W=0}
    else if(this.mittel<18.5&&this.guete>0&&this.runter<3&&this.zahl>600){this.guete--;this.mittel=16;this.zahl=0;this.W=0}}   // war nur kurz etwas los: wieder scharf
  /** idle | listening | thinking | speaking | dance | sleep bleiben, wave | bow | joy laufen einmal */
  zustand(a){if(!POSES[a])a="idle";const e=EINMAL[a];if(!e){this.grund=a;if(this.art===a&&!this.rest)return}this.alt=this.last;this.k=0;this.art=a;this.t=0;this.ruheBis=0;this.rest=e?e*POSES[a].len:0}
  /** Nächste Ruhehaltung, weich übergeblendet */
  wechsel(n){const[a,b]=RUHE[n].s;this.ruhe=n;this.ruheAb=this.t;this.ruheBis=this.t+a+Math.random()*(b-a);this.alt=this.last;this.k=0}
  /** nick | schuettel | schief | umher | mhm: Kopfbewegung zusätzlich zur laufenden Pose */
  kopf(n){if(KOPF[n])this.kopfart=n,this.kt=0}
  /** Mit dem Finger drehen: Winkel und Tempo in Bogenmaß; fassen(false) lässt los */
  fassen(an){this.fasst=an;this.los=0;if(an)this.schwung=0}
  drehe(dw,dt){this.hand+=dw;if(dt>0)this.schwung+=(dw/dt-this.schwung)*.4;if(!this.hand)this.hand=1e-6}
  streicheln(){this.zustand("joy")}
  hut(){this.wob=1}
  /** Was liegt unter diesem Punkt? y = 0 (oben) bis 1 (unten) der Leinwand */
  teil(x,y){const a=SICHT[this.s],n=a.nach||[0,0,0],m=a.y+(.5-y)*a.h,q=Math.abs((x-.5)*a.h*this.W/this.H-n[0]+(a.nach?Math.sin(n[2])*1.45:0));if(q>.36||m<0||m>1.75)return "";return m>1.52&&q<.16?"hut":m>1.27&&q<.2?"kopf":q<.3?"koerper":""}
  zeichnen(dt){
    if(!this.groesse())return;this.uhr+=dt;this.t+=dt;if(this.rest&&(this.rest-=dt)<=0){this.rest=0;this.zustand(this.grund)}
    this.da+=(this.ziel-this.da)*Math.min(1,dt*(this.ziel?5.5:8));if(Math.abs(this.ziel-this.da)<.002)this.da=this.ziel;
    const lebt=this.leben&&this.art==="idle";
    if(lebt&&this.t>=(this.ruheBis||0)){let n;do{n=RUHIG[Math.random()*RUHIG.length|0]}while(n===this.ruhe&&n!=="steht"||(n==="streckt"&&this.uhr-(this.gestreckt||-40)<40));if(n==="streckt")this.gestreckt=this.uhr;this.wechsel(n)}
    let p=BASE();if(lebt)RUHE[this.ruhe].f(this.t-this.ruheAb,p);else POSES[this.art].f(this.t%POSES[this.art].len,p);if(this.k<1&&this.alt){this.k=Math.min(1,this.k+dt/(lebt?.9:.45));p=mixPose(this.alt,p,smooth(0,1,this.k))}this.last=p;p={...p};
    if(this.uhr>this.naechst){this.bl=1;this.naechst=this.uhr+1.8+Math.random()*3.6}if(this.bl>0){this.bl-=dt/.17;p.blink=Math.max(p.blink,Math.sin(Math.max(0,this.bl)*Math.PI))}
    if(["speaking","wave","joy","dance","dreh","spring","bow"].includes(this.art)&&this.pegel>.03){p.auf=Math.min(1,this.pegel*1.5);p.breit=.3+.3*sin(this.uhr*9);p.rund=.2+.2*sin(this.uhr*6+1)}
    if(this.wob>0){const w=this.wob=Math.max(0,this.wob-dt/1.1);p.ear=[14*w*sin(this.uhr*28),14*w*sin(this.uhr*28+1)];p.head=[p.head[0]+5*w,p.head[1],p.head[2]+4*w*sin(this.uhr*18)]}
    if(this.kopfart){const[l,f]=KOPF[this.kopfart];this.kt+=dt;if(this.kt>=l)this.kopfart="";else{p.head=[...p.head];f(this.kt/l,p.head)}}
    // Drehung um sich selbst: 360 Grad ist wieder vorn. Wird sie unterbrochen, dreht sie den Rest sanft zu Ende.
    const vor=this.dreh;if(this.art==="dreh")this.dreh=PI2*smooth(.1,.92,this.t/POSES.dreh.len);else if(this.dreh){this.dreh+=(PI2-this.dreh)*Math.min(1,dt*6)+dt*.2;if(this.dreh>=PI2)this.dreh=0}
    // Mit dem Finger gedreht: läuft kurz nach, dann schaut sie wieder nach vorn
    if(!this.fasst&&this.hand){this.hand+=this.schwung*dt;this.schwung*=Math.exp(-dt*2.2);this.los+=dt;if(this.los>2.6){const z=Math.round(this.hand/PI2)*PI2;this.hand+=(z-this.hand)*Math.min(1,dt*3);if(Math.abs(z-this.hand)<.01)this.hand=this.schwung=0}}
    const tempo=dt>0?Math.min(8,Math.abs(this.dreh-vor)/dt)*(this.dreh?1:0):0;this.fig.wind.x+=(-tempo*WIND-Math.max(-8,Math.min(8,this.schwung))*(this.hand?.8:0)-this.fig.wind.x)*Math.min(1,dt*8);
    const frei=["idle","listening","speaking"].includes(this.art);for(let i=0;i<2;i++)this.look[i]+=((this.art==="peek"&&!i?SICHT[this.s].blick||0:frei?this.blick[i]:0)-this.look[i])*Math.min(1,dt*4);
    this.fig.apply(p,dt,this.look);const h=this.fig.b.Hat;if(h){const q=this.wob*.28*sin(this.uhr*24);h.scale.set(1+q,1-q,1+q)}
    const d=this.da,f=d<=0?0:1-Math.pow(1-d,3),a=SICHT[this.s],R=this.root,zu=1-f;R.visible=d>.01;
    if(a.nach){const m=(i)=>a.von[i]+(a.nach[i]-a.von[i])*f;R.scale.setScalar(1);R.position.set(m(0),m(1),0);R.rotation.set(0,-Math.sign(a.nach[0])*.35,m(2))}
    else{const ganz=this.s==="ganz"||this.s==="buehne";this.fern=(this.fern||0)+((ganz&&HOCH.includes(this.art)?(this.art==="handstand"||this.art==="rad"?.26:.17):0)-(this.fern||0))*Math.min(1,dt*9);R.scale.setScalar(Math.max(.001,f*(1-this.fern)));const q=this.raum||(this.raum={rz:0,rx:0,yaw:0,y:0}),fn=POSES[this.art].raum,z=fn?fn(this.t):null,rund=(w)=>w-Math.round(w/PI2)*PI2;
      for(const n of["rz","rx","yaw","y"])if(z)q[n]=n==="yaw"||n==="y"?q[n]+((z[n]||0)-q[n])*Math.min(1,dt*14):z[n]||0;else{if(n[0]==="r")q[n]=rund(q[n]);q[n]-=q[n]*Math.min(1,dt*9)}
      this.tief=(this.tief||0)+((this.s==="oben"&&this.art==="joy"?.12:0)-(this.tief||0))*Math.min(1,dt*9);R.position.set(0,zu*(ganz?.85:1.35)-this.tief,0);R.rotation.set(0,zu*(ganz?5.2:1.6)*(this.ziel?-1:1)+this.dreh+this.hand+q.yaw,0);
      const H=1.84*R.scale.x,m=q.rx?.92*R.scale.x:0;if(q.rz){R.rotation.z=q.rz;R.position.x=H/2*sin(q.rz);R.position.y+=H/2*(1-Math.cos(q.rz))}if(q.rx){R.rotation.x=q.rx;R.position.y+=m*(1-Math.cos(q.rx));R.position.z=-m*sin(q.rx)}R.position.y+=q.y*R.scale.x;
      this.fig.wind.y+=((q.rz?-(Math.cos(q.rz)-1)*7:0)-this.fig.wind.y)*Math.min(1,dt*6)}
    this.ring.visible=this.schein.visible=this.s==="ganz"||this.s==="buehne";
    this.farbe.lerp(new THREE.Color(RING[this.art]||"#c9a4ff"),Math.min(1,dt*5));this.ringM.color.copy(this.farbe);this.scheinM.color.copy(this.farbe);this.ringM.opacity=this.scheinM.opacity=f;
    this.ring.scale.setScalar((1+.05*sin(this.uhr*(this.art==="thinking"?9:this.art==="listening"?5:2)))*(.4+.6*f));
    if(this.guete<2&&++this.nr%2===0)this.ren.shadowMap.needsUpdate=true;else if(this.guete===2)this.nr++;
    this.ren.render(this.scene,this.cam)}
}
window.Lumi3D=Lumi3D;
