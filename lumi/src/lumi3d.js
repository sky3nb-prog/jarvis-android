// Lumi in 3D: Laden, Licht, Zustände, Gesicht. Gebaut mit bauen.sh zu lumi3d.js (window.Lumi3D). Die Steuerung sitzt in lumi.js.
import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {PI2,sin,smooth,BASE,breathe,POSES,mixPose,Figur} from "./bewegung.js";
import {Anlass} from "./anlass.js";
import {Tanz} from "./tanz.js";
import {Kleid} from "./kleid.js";
import {Wand} from "./wand.js";

POSES.sleep={name:"Schlaf",len:6,f(t,p){breathe(p,t*.5,1.6);p.head=[15+1.2*sin(t*PI2/6),4,11];p.neck[0]=6;p.chest[0]+=4;p.blink=1;p.ear=[-9,-9]}};
POSES.peek={name:"Reinschauen",len:5,f(t,p){breathe(p,t);p.head=[2,0,2*sin(t*PI2/2.5)];p.breit=.6;p.auf=.12;p.joy=smooth(1.7,1.85,t)*(1-smooth(2.7,2.85,t));p.ear=[7*sin(t*PI2/1.25),7*sin(t*PI2/1.25+1)]}};
POSES.dreh={name:"Drehen",len:1.9,f(t,p){const u=t/1.9,k=smooth(0,.18,u)*(1-smooth(.82,1,u));p.hip[1]=-.002+.02*Math.abs(sin(u*PI2*2))*k;for(const s of["L","R"]){const q=s=="L"?1:-1;p["h"+s]=[q*.13*k,.12*k,.05*k];p["e"+s]=[q,-.4,-.7];p["t"+s]=-q*20*k;p["w"+s]=[0,0,q*14*k];p["toe"+s]=14*k}p.head[2]=5*k;p.breit=.6;p.auf=.25;p.joy=k;p.ear=[8*k,8*k]}};
POSES.spring={name:"Springen",len:1.5,f(t,p){const u=t/1.5,air=u>.24&&u<.74?sin((u-.24)/.5*Math.PI):0,sq=Math.exp(-(((u-.13)/.08)**2))+.9*Math.exp(-(((u-.82)/.06)**2));p.hip[1]=-.002-.065*sq+.17*air;p.spine[0]=8*sq-3*air;p.head[0]=-7*air+4*sq;
  for(const s of["L","R"]){const k=s=="L"?1:-1;p["foot"+s]=[k*.02*air,.17*air,-.07*air];p["toe"+s]=34*air;p["h"+s]=[k*(.02+.08*air),.10+.36*air-.05*sq,.08];p["e"+s]=[k,-1,-.2];p["t"+s]=-k*40*air;p["f"+s]=30}
  p.joy=smooth(.2,.3,u);p.auf=.7*air+.2;p.breit=.4;p.hat=4*air-2*sq;p.ear=[-10*sq+13*air,-10*sq+13*air]}};
// Ruhe: mehrere Haltungen, die ineinander übergehen, damit sie nicht wie eine Puppe dasteht. Hände relativ zur Ruhelage, Meter.
const locker=(t,p,k=1)=>{const a=sin(t*PI2/5.2),b=sin(t*PI2/3.7+1),c=sin(t*PI2/8.3);breathe(p,t,1.35);p.hipR=[0,3.5*c*k,0];p.chest[1]+=-6*c*k;p.head=[1.5*b,8*c,-3*a];p.fL=20+7*b;p.fR=20-7*a;
  p.hL=[-.045+.014*a,.014+.006*b,.035+.026*b];p.hR=[.045+.014*a,.014-.006*b,.035-.026*b];p.eL=[.75,0,-1];p.eR=[-.75,0,-1];p.tL=-14;p.tR=14;p.breit=.35;p.auf=.05;p.hat=.8*b;p.ear=[3*b,-3*a]};
/* Körperschicht: läuft unter allen Haltungen im Stehen mit.
   Gewicht liegt immer auf einem Bein (g = -1 ihr rechtes, 1 ihr linkes) und wechselt ab und zu. Standbein gestreckt, Hüfte dort höher und herausgeschoben,
   Wirbelsäule und Schultern gleichen aus, das andere Knie ist locker und der Fuß steht versetzt. Dazu kommt, dass Arme den Oberkörper mitnehmen. */
const STEHT=new Set(["idle","listening","speaking","thinking","wave","sleep","peek","zwinker","klatsch","arm","arme","traurig","schlaf","kratz","kratzarm","gaehn","bow","streck"]);
const koerper=(p,g,dg,u,k)=>{const n1=sin(u*.83)+.6*sin(u*1.37+1),n2=sin(u*.61+2)+.6*sin(u*1.13),n3=sin(u*.97+4)+.5*sin(u*1.71+3),q=Math.min(1,Math.abs(dg)),lf=Math.max(0,-g),rf=Math.max(0,g),plus=(a,b)=>a.map((v,i)=>v+b[i]*k);
  p.hip=plus(p.hip,[.060*g+.008*n1,-.016-.012*q,.010*n2]);p.hipR=plus(p.hipR,[2+1.6*n2,-7*g+2*n3,8.5*g+1.0*n1]);
  p.spine=plus(p.spine,[-3.5+2.4*n1,4*g+1.6*n2,-8.5*g-1.1*n1]);p.chest=plus(p.chest,[1.5-2.2*n2,6*g+2.4*n1,-5*g+1.6*n3]);p.neck=plus(p.neck,[1*n3,0,2.4*g]);p.head=plus(p.head,[1.2*n3,-3*g+2*n2,4.5*g+1.3*n1]);
  p.shL+=(-4.5*g+1.4*n2)*k;p.shR+=(4.5*g+1.4*n3)*k;
  p.footL=plus(p.footL,[.022+.030*lf,.016*q*lf+.004*lf,.052*lf-.012*rf]);p.footR=plus(p.footR,[-.022-.030*rf,.016*q*rf+.004*rf,.052*rf-.012*lf]);p.toeL+=(9*lf+9*q*lf)*k;p.toeR+=(9*rf+9*q*rf)*k;p.ausL+=(7+13*lf)*k;p.ausR+=(7+13*rf)*k;
  // gehobene Arme nehmen Schulter und Brustkorb mit
  const l=smooth(.12,.62,p.hL[1]),r=smooth(.12,.62,p.hR[1]),vl=Math.max(0,p.hL[2]-.04),vr=Math.max(0,p.hR[2]-.04);p.shL+=13*l;p.shR+=13*r;p.chest=[p.chest[0]-2*(l+r),p.chest[1]+34*(vr-vl),p.chest[2]+5*(l-r)];p.spine=[p.spine[0],p.spine[1]+16*(vr-vl),p.spine[2]+3.5*(l-r)]};
/* Nachlauf: kein Teil kommt gleichzeitig an. Becken zuerst, dann Rücken, Brust, Kopf, mit leichtem Überschwingen. [Hertz, Dämpfung] */
const NACH={hip:[2.6,.85],hipR:[2.3,.8],spine:[1.9,.72],chest:[1.6,.66],neck:[1.7,.68],head:[1.9,.64],shL:[2.4,.7],shR:[2.4,.7],hL:[3.6,.68],hR:[3.4,.68],eL:[2.6,.8],eR:[2.6,.8],wL:[3,.6],wR:[3,.6],fL:[5,.8],fR:[5,.8],riL:[4,.85],riR:[4,.85],tL:[4,.8],tR:[4,.8]};
class Nachlauf{
  constructor(){this.x=null;this.v={};this.h=1}
  weg(){this.x=null}
  // hart = 1: folgt genau (Turnen), 0: weich
  lauf(p,dt,hart){this.h+=((hart?1:0)-this.h)*Math.min(1,dt*(hart?9:3));if(!this.x){this.x={};for(const n in NACH)this.x[n]=Array.isArray(p[n])?[...p[n]]:p[n],this.v[n]=Array.isArray(p[n])?p[n].map(()=>0):0}
    const m=Math.max(1,Math.ceil(dt*120)),d=dt/m;for(const n in NACH){const w=NACH[n][0]*PI2*(1+2.2*this.h),z=2*Math.min(1,NACH[n][1]+.3*this.h)*w;
      if(Array.isArray(p[n])){const x=this.x[n],v=this.v[n],t=p[n];for(let i=0;i<x.length;i++)for(let s=0;s<m;s++){v[i]=(v[i]+w*w*(t[i]-x[i])*d)/(1+z*d);x[i]+=v[i]*d}p[n]=t.map((y,i)=>x[i]+(y-x[i])*this.h)}
      else{for(let s=0;s<m;s++){this.v[n]=(this.v[n]+w*w*(p[n]-this.x[n])*d)/(1+z*d);this.x[n]+=this.v[n]*d}p[n]=this.x[n]+(p[n]-this.x[n])*this.h}}
    return p}}
// Handgelenk an eine Stelle im Raum (Meter, x = ihre linke Seite) und Hand ausgerichtet: Finger nach d, Handfläche nach m
const hand=(p,s,k,o,d,m,f,e)=>{const q=s=="L"?1:-1,h="h"+s;p[h]=mix3(p[h],[o[0]-q*.2533,o[1]-.9327,o[2]-.0044],k);p["ri"+s]=[...d,...m,k];p["f"+s]+=(f-p["f"+s])*k;if(e)p["e"+s]=mix3(p["e"+s],e,k);p["t"+s]*=1-k};
const RUHE={
  steht:{s:[5,8],f:(t,p)=>locker(t,p)},
  schwingt:{s:[5,7],f(t,p){locker(t,p,.7);const w=sin(t*PI2/1.9),v=sin(t*PI2/1.9-.5);p.hL=[-.03+.075*w,.02+.03*w*w,.04+.13*w];p.hR=[.03+.075*w,.02+.03*w*w,.04-.13*w];p.chest[1]=11*v;p.chest[2]+=2.5*v;p.hipR[1]=-7*v;p.head[1]=-6*v;p.head[2]=-4*v;p.tL=-10-14*w;p.tR=10-14*w;p.joy=0;p.breit=.6;p.auf=.12}},
  huefte:{s:[5,8],f(t,p){locker(t,p,.6);const b=sin(t*PI2/3.7);p.head[2]=4+1.5*b;hand(p,"R",1,[-.178,1.088+.003*b,.0],[.5,-.6,.62],[.9,.1,-.35],26,[-1.6,0,-.5]);p.breit=.5}},
  vorn:{s:[5,8],f(t,p){locker(t,p,.7);const w=sin(t*PI2/3.1),y=.955+.005*w;hand(p,"L",1,[.075+.008*w,y,.165],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.6]);hand(p,"R",1,[-.07+.008*w,y+.004,.195],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.6]);p.chest[1]=4*w;p.head[2]+=3*w}},
  haare:{s:[3.6,3.6],f(t,p){locker(t,p,.6);const k=smooth(0,.8,t)*(1-smooth(2.7,3.5,t)),u=smooth(1,2.4,t);hand(p,"R",k,[-.155,1.35-.045*u,.135],[.55,.55-.5*u,.35],[.75,-.1,-.6],30+12*u,[-1,-.8,-.2]);p.head=[p.head[0]+3*k,p.head[1]-7*k,p.head[2]-6*k];p.joy=0;p.breit=.35+.35*k}},
  streckt:{s:[4.2,4.2],f(t,p){locker(t,p,.5);const k=smooth(0,1.2,t)*(1-smooth(2.7,3.9,t)),z=sin(t*PI2*2)*.004*k;p.hL=mix3(p.hL,[-.12+z,.60,.02],k);p.hR=mix3(p.hR,[.12+z,.60,.02],k);p.eL=mix3(p.eL,[1,.1,-.5],k);p.eR=mix3(p.eR,[-1,.1,-.5],k);p.tL=-14-30*k;p.tR=14+30*k;p.chest[0]-=7*k;p.spine[0]-=4*k;p.head[0]-=6*k;p.hip[1]+=.018*k;p.toeL=p.toeR=16*k;p.footL=p.footR=[0,.02*k,0];p.blink=smooth(.7,1.1,t)*(1-smooth(2.6,2.9,t));p.auf=.05+.3*k;p.rund=.5*k;p.ear=[-7*k,-7*k]}}
};
// Kleine Angewohnheiten: am Kopf oder Arm kratzen, Nacken reiben, gähnen, Rock glattstreichen
Object.assign(RUHE,{
  kratzkopf:{s:[3.8,3.8],f(t,p){locker(t,p,.5);const k=smooth(.1,.9,t)*(1-smooth(2.8,3.6,t)),w=k*smooth(.8,1,t)*(1-smooth(2.6,2.8,t))*sin(t*PI2*3.6);hand(p,"R",k,[-.185,1.475+.009*w,.045],[.55,.82,-.05],[.85,-.5,-.1],34+16*w,[-1,-.25,-.1]);p.head=[p.head[0]+5*k,p.head[1]+5*k,p.head[2]-9*k+.8*w];p.ear=[2,-9*k+3*w];p.blink=.25*k}},
  kratzarm:{s:[3.8,3.8],f(t,p){locker(t,p,.6);const k=smooth(.1,.9,t)*(1-smooth(2.8,3.6,t)),w=k*smooth(.8,1,t)*(1-smooth(2.6,2.8,t))*sin(t*PI2*3.2);hand(p,"L",k,[.085,1.03,.265],[-.75,-.25,.5],[-.8,-.1,-.4],20,[1,-.1,-.7]);hand(p,"R",k,[-.035+.014*w,1.105+.008*w,.285],[.93,-.05,.05],[0,-.75,-.6],30+14*w,[-1,-.45,-.2]);p.head=[p.head[0]+9*k,p.head[1]+13*k,p.head[2]+3*k]}},
  nacken:{s:[4,4],f(t,p){locker(t,p,.5);const k=smooth(.1,1,t)*(1-smooth(3,3.8,t)),w=k*sin(t*PI2*1.4);hand(p,"L",k,[.185,1.39+.010*w,.03],[-.72,.35,-.6],[-.55,-.1,.8],24+8*w,[1,-.45,-.25]);p.head=[p.head[0]+7*k,p.head[1]-7*k,p.head[2]-8*k+1.5*w];p.shL+=5*k;p.breit=.5}},
  gaehnt:{s:[4.2,4.2],f(t,p){locker(t,p,.4);const k=smooth(.3,1.3,t)*(1-smooth(2.9,3.7,t)),m=smooth(.5,1.3,t)*(1-smooth(2.5,3.1,t));hand(p,"R",k,[-.075,1.36,.175],[.62,.78,.05],[.1,0,-1],14,[-.9,-.9,-.1]);p.head=[p.head[0]-5*m,p.head[1],p.head[2]+4*k];p.chest[0]-=3*m;p.shL+=5*m;p.shR+=5*m;p.auf=m;p.rund=.7*m;p.breit=0;p.blink=smooth(.6,1.1,t)*(1-smooth(2.9,3.3,t));p.ear=[-10*m,-10*m]}},
  rock:{s:[3.4,3.4],f(t,p){locker(t,p,.4);const k=smooth(0,.7,t)*(1-smooth(2.5,3.3,t)),u=(t*1.1)%1,w=.03-.07*smooth(0,.7,u)+.07*smooth(.75,1,u);for(const s of["L","R"]){const q=s=="L"?1:-1;hand(p,s,k,[q*.165,1.0+w,.115],[-q*.05,-1,.18],[-q*.55,0,-.8],8,[q,-.1,-.7])}p.head=[p.head[0]+13*k,p.head[1]*(1-k),p.head[2]];p.spine[0]=4*k;p.chest[0]+=3*k}}
});
// Zuhören: locker stehen, Kopf schief, zwischendurch den eigenen Arm halten. Reden: eine Hand erzählt, die andere bleibt ruhig.
POSES.listening={name:"Zuhoeren",len:16,f(t,p){const a=sin(t*PI2/8),b=sin(t*PI2/4),c=sin(t*PI2/3.2+1),k=smooth(5,6.2,t)*(1-smooth(12.5,13.7,t));locker(t*1.0,p,.75);hand(p,"L",k,[.080,.945+.003*b,.180],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.5]);hand(p,"R",k,[-.075,.949+.003*b,.212],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.5]);p.chest[0]+=2.5;p.head=[2+1.4*c,-3+4*a,7*Math.cos(t*PI2/16)+1.4*b];p.breit=.35;p.auf=0;p.ear=[7+4*c,7+4*b]}};
POSES.speaking={name:"Reden",len:12,f(t,p){const a=sin(t*PI2/2.4),b=sin(t*PI2/3+.6),c=sin(t*PI2/6),e=sin(t*PI2/1.5),W=(x,y)=>smooth(x,x+.8,t)*(1-smooth(y-.9,y,t)),r=Math.max(W(.2,5.2),W(8.6,11.9)),l=Math.max(W(3.6,8.8),W(9.4,11.9)*.8);locker(t,p,.6);
  hand(p,"R",r,[-.20-.03*a,1.115+.035*b,.185],[-.12+.25*a,.22+.15*b,.95],[.45,.85,.1],20+10*a,[-1,-.6,-.6]);hand(p,"L",l,[.20+.03*b,1.105+.035*a,.18],[.12-.25*b,.22+.15*a,.95],[-.45,.85,.1],20+10*b,[1,-.6,-.6]);
  p.head=[2.5*e+1,6*c+2*b,3.5*a];p.chest[1]=5*c+2*b;p.hipR[1]=-2.5*c;
  const m=Math.max(0,.55*sin(t*PI2*2.5)+.35*sin(t*PI2*4.25+1)+.12);p.auf=m*.85;p.breit=Math.max(0,.45*sin(t*PI2*1.75));p.rund=Math.max(0,.4*sin(t*PI2*1.25+2))}};
POSES.bow={name:"Verbeugen",len:3.2,f(t,p){const k=smooth(.25,1,t)*(1-smooth(1.9,2.8,t));p.hipR[0]=10*k;p.hip=[0,-.002-.004*k,-.035*k];p.spine[0]=13*k;p.chest[0]=11*k;p.neck[0]=5*k;p.head[0]=9*k;hand(p,"L",k,[.075,.985,.15],[-.85,-.5,.12],[-.1,.1,-1],20,[1,-.2,-.7]);hand(p,"R",k,[-.07,.99,.18],[.85,-.5,.08],[.1,.1,-1],22,[-1,-.2,-.7]);p.blink=smooth(.7,.95,t)*(1-smooth(1.9,2.1,t));p.breit=.35}};
POSES.thinking={name:"Denken",len:4,f(t,p){const a=sin(t*PI2/4),b=sin(t*PI2/2);breathe(p,t*.75);p.head=[-5+a,11+2*a,-6];p.hL=[-.04,.015,.04];p.eL=[.75,0,-1];p.tL=-14;p.fL=24;hand(p,"R",1,[-.105,1.315+.004*b,.165],[.42,.86,.12],[.35,-.1,-.9],58+8*b,[-1,-.8,-.1]);p.ear=[4*b,-6]}};
const mix3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const RUHIG=["steht","steht","schwingt","schwingt","huefte","vorn","haare","streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"].filter((n)=>n!=="kratzarm"),SELTEN=["streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"];
// Turnen auf Zuruf. raum = Lage des ganzen Körpers: rz Rad seitwärts, rx Überschlag, yaw zur Seite gedreht, y Höhe
const huell=(t,a,b,c)=>smooth(0,a,t)*(1-smooth(b,c,t)),SEI=["L","R"];
Object.assign(POSES,{
  bein:{len:3.6,f(t,p){locker(t,p,.2);const k=huell(t,.8,2.7,3.5),w=sin(t*PI2/.9)*k;p.hip[0]=.045*k;p.hip[1]-=.006*k;p.hipR=[0,0,-4*k];p.spine[2]=4*k;p.footR=[.02*k,(.40+.03*w)*k,(.20+.05*w)*k];p.toeR=26*k;for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3(p["h"+s],[q*.17,.26+.02*w*q,.06],k);p["e"+s]=[q,-.5,-.6];p["t"+s]=-q*20}p.head[2]=-5*k;p.breit=.6;p.auf=.2;p.joy=k*smooth(1,1.1,t)}},
  hocke:{len:7,raum:(t)=>({yaw:.72*huell(t,.8,6.1,6.9)}),f(t,p){locker(t,p,.15);const k=huell(t,.9,6,6.9);p.hip[1]=-.002-.47*k;p.hip[2]=-.10*k;p.hipR=[14*k,0,0];p.spine[0]=13*k;p.chest[0]+=9*k;p.neck[0]-=10*k;p.head[0]=-15*k+2*sin(t*PI2/3);p.head[2]=6*k;p.toeL=p.toeR=20*k;p.footL=p.footR=[0,.022*k,0];p.hL=mix3(p.hL,[-.17,.02,.33],k);p.hR=mix3(p.hR,[.17,.03,.35],k);p.eL=[1,-.3,-.5];p.eR=[-1,-.3,-.5];p.tL=-30*k;p.tR=30*k;p.fL=p.fR=24;p.breit=.6;p.auf=.1}},
  // Handstand: Schwung holen, ein Bein nach dem anderen hoch, oben ausbalancieren, nacheinander wieder runter
  handstand:{len:6.2,raum(t){const a=smooth(.75,1.7,t),z=smooth(4.55,5.5,t),o=huell(t-1.6,.4,2.7,3.1);return{rz:Math.PI*(a+z)+o*(.045*sin(t*3.4)+.025*sin(t*5.3)),yaw:.32*huell(t,.7,4.7,5.8),hand:huell(t-1.1,.5,3.45,3.9)}},
    f(t,p){const v=Math.exp(-(((t-.45)/.24)**2)),k=huell(t-.35,.75,4.55,5.2),o=huell(t-1.9,.5,2.2,2.6),a=smooth(.8,1.35,t)*(1-smooth(1.55,2.15,t)),z=smooth(4.3,4.75,t)*(1-smooth(4.95,5.6,t)),w=sin(t*3.4+.6),x=sin(t*5.3);
      p.hip[1]=-.002-.05*v;p.hipR=[0,0,-5*o*w];p.spine=[9*v-5*k,0,4*o*w];p.chest=[-6*k,0,3*o*x];p.head=[-20*k+3*w*o,6*o*x,4*o*w];p.shL=p.shR=12*k;
      for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3([q*.02,.02,.03],[q*(-.05),1.03-.012*o*(1+x),.03],k);p["e"+s]=[q,0,-.4];p["t"+s]=0;p["f"+s]=16-14*k;p["toe"+s]=34*k}
      // Beine: beim Schwung gespreizt, oben eins gestreckt, das andere sucht das Gleichgewicht
      p.footL=[.30*a+.05*o*w+.34*z,.06*a+.09*z+.01*o,-.03*o];p.footR=[-.34*a-.03*o-.02*o*x-.24*z,.10*a+.05*z+(.17+.05*w)*o,-(.17+.05*x)*o];
      p.flach=huell(t-.95,.55,3.7,4.1);p.joy=smooth(2.6,2.75,t)*(1-smooth(4.1,4.3,t));p.breit=.6;p.auf=.35*k}},
  rad:{len:2,raum:(t)=>({rz:PI2*smooth(.4,1.6,t)}),f(t,p){const k=huell(t,.4,1.55,1.95);for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=[q*.12*k,.88*k,.03*k];p["e"+s]=[q,0,-.4];p["foot"+s]=[q*.40*k*k,.13*k*k,-.03*k];p["toe"+s]=30*k}p.flach=k*huell(t-.6,.2,.6,.8);p.joy=k;p.auf=.6*k;p.breit=.3}},
  salto:{len:1.9,raum(t){const u=(t-.45)/.85,a=u>0&&u<1?sin(u*Math.PI):0;return{yaw:1.25*huell(t,.42,1.35,1.85),rx:-PI2*smooth(.45,1.3,t),y:.42*a}},f(t,p){const sq=Math.exp(-(((t-.28)/.15)**2))+.9*Math.exp(-(((t-1.42)/.13)**2)),k=huell(t-.45,.18,.55,.85);p.hip[1]=-.002-.10*sq;p.spine[0]=12*sq+16*k;for(const s of SEI){const q=s=="L"?1:-1;p["foot"+s]=[0,.36*k,.10*k];p["toe"+s]=30*k;p["h"+s]=[q*(-.02+.04*sq),.10+.25*smooth(.2,.45,t)*(1-smooth(1.2,1.6,t)),.16];p["e"+s]=[q,-.6,-.4]}p.joy=smooth(.5,.6,t);p.auf=.7*k+.2;p.breit=.4}},
  arme:{len:3.4,f(t,p){locker(t,p,.4);const k=huell(t,.6,2.6,3.3),w=sin(t*PI2/.8)*k;for(const s of SEI){const q=s=="L"?1:-1;p["h"+s]=mix3(p["h"+s],[q*(.05+.03*w*q),.86,.05],k);p["e"+s]=mix3(p["e"+s],[q,0,-.4],k);p["t"+s]=-q*30*k}p.joy=k;p.auf=.6*k;p.breit=.35;p.chest[0]-=4*k;p.ear=[6*w,-6*w]}},
  arm:{len:3.2,f(t,p){locker(t,p,.4);const k=huell(t,.6,2.4,3.1);p.hR=mix3(p.hR,[.02,.86,.05],k);p.eR=mix3(p.eR,[-1,0,-.4],k);p.tR=14+16*k;p.spine[2]+=4*k;p.head[2]-=5*k;p.breit=.6;p.auf=.2}},
  klatsch:{len:2.6,f(t,p){locker(t,p,.5);const k=huell(t,.4,2.1,2.55),c=.5+.5*Math.cos(t*PI2/.36);for(const s of SEI){const q=s=="L"?1:-1;hand(p,s,k,[q*(.032+.085*c),1.17+(q>0?.01:0),.215],[-q*.12,.72,.62],[-q,-.1*q,0],6,[q,-.6,-.5])}p.joy=k;p.auf=.5*k;p.breit=.5}},
  zwinker:{len:2,f(t,p){locker(t,p,.6);const k=huell(t,.35,1.35,1.8);p.zwink=huell(t-.45,.1,.65,.8);p.head[2]=10*k;p.head[1]=-6*k;p.breit=.85;p.auf=.15*k;p.hR=mix3(p.hR,[.10,.40,.15],k);p.eR=mix3(p.eR,[-1,-.9,-.2],k);p.tR=14+66*k;p.fR=20+20*k}},
  lauf:{len:4.8,f(t,p){const k=huell(t,.4,4.2,4.75),a=sin(t*PI2/.8),c=Math.cos(t*PI2/.8);breathe(p,t,1.2);p.hip=[.016*a*k,-.008+.014*Math.abs(c)*k,0];p.hipR=[0,5*a*k,-2*a*k];p.chest[1]=-8*a*k;p.head[1]=3*a*k;for(const s of SEI){const q=s=="L"?1:-1,h=Math.max(0,q*a);p["foot"+s]=[0,.13*h*k,q*c*.10*k];p["toe"+s]=26*Math.max(0,q*c)*k;p["h"+s]=[-q*.04,.03+.07*Math.max(0,-q*a)*k,.03-q*c*.15*k];p["e"+s]=[q*.6,0,-1];p["f"+s]=40}p.breit=.6;p.auf=.15}},
  streck:{len:3.9,f(t,p){RUHE.streckt.f(t,p)}},
  traurig:{len:4,f(t,p){const k=huell(t,.7,3.3,3.95);breathe(p,t,1.3);p.head=[13*k,5*sin(t*PI2/2.6)*k,7*k];p.neck[0]+=5*k;p.chest[0]+=5*k;p.shL=p.shR=-5*k;p.hL=[-.03,0,.04];p.hR=[.03,0,.04];p.ear=[-17*k,-17*k];p.blink=.45*k;p.rund=.5*k;p.auf=.2*k;p.hat=-1*k}},
  kratz:{len:3.8,f(t,p){RUHE.kratzkopf.f(t,p)}},kratzarm:{len:3.8,f(t,p){RUHE.kratzarm.f(t,p)}},gaehn:{len:4.2,f(t,p){RUHE.gaehnt.f(t,p)}},
  schlaf:{len:7,f(t,p){const k=huell(t,1,6,6.9),q=BASE();POSES.sleep.f(t%POSES.sleep.len,q);const b=BASE();locker(t,b,.4);Object.assign(p,mixPose(b,q,k))}}
});
POSES.tanz={len:1e9,f(){}};   // Ablauf in tanz.js
POSES.sitzt={len:6,f(t,p){breathe(p,t);const a=sin(t*PI2/3),b=sin(t*PI2/6);p.hip=[0,-.03,0];p.footL=[.02,.43+.02*a,.34+.05*a];p.footR=[-.02,.43-.02*a,.34-.05*a];p.toeL=10;p.toeR=10;p.chest[0]+=2;p.head=[3+2*b,10*b,5*b];p.hL=[.02,.06,-.02];p.hR=[-.02,.06,-.02];p.eL=[1,0,-.6];p.eR=[-1,0,-.6];p.ear=[5*a,5*a];p.breit=.4}};   // sitzt auf einer Kante (panel/lumi.html)
const EINMAL={wave:1,bow:1,joy:2,dreh:1,spring:1};for(const n of["bein","hocke","handstand","rad","salto","arme","arm","klatsch","zwinker","lauf","streck","traurig","schlaf","kratz","kratzarm","gaehn"])EINMAL[n]=1;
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

/** Eindeutiger Name eines Looks (nur, was man sieht) */
const kid=(n)=>typeof n==="string"?n:!n.basis&&!n.muster&&!Object.values(n.f||{}).some(Boolean)?"":JSON.stringify([n.basis||"",n.muster||"",Object.entries(n.f||{}).filter((e)=>e[1]).sort()]);
export class Lumi3D{
  static kid(n){return kid(n||"")}
  constructor(canvas){this.c=canvas;this.art="idle";this.grund="idle";this.alt=null;this.t=0;this.k=1;this.rest=0;this.uhr=0;this.last=BASE();this.look=[0,0];this.blick=[0,0];
    this.naechst=2;this.bl=0;this.wob=0;this.da=0;this.ziel=0;this.pegel=0;this.farbe=new THREE.Color("#c9a4ff");this.dreh=0;this.W=this.H=0;this.s="ganz";this.guete=0;this.hand=this.schwung=this.los=0;this.fasst=false;this.mittel=16;this.nr=0}
  async laden(b64){
    const ren=this.ren=new THREE.WebGLRenderer({canvas:this.c,antialias:true,alpha:true,powerPreference:"low-power"});ren.setClearColor(0,0);
    ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
    const s=this.scene=new THREE.Scene(),pm=new THREE.PMREMGenerator(ren);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.42;
    const sonne=new THREE.DirectionalLight(0xfff4ee,1.05);sonne.position.set(.9,3.2,3);sonne.castShadow=true;sonne.shadow.mapSize.set(768,768);ren.shadowMap.autoUpdate=false;
    Object.assign(sonne.shadow.camera,{left:-1.4,right:1.4,top:1.6,bottom:-1.6,near:.5,far:9});sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.012;sonne.target.position.y=.8;
    const kante=new THREE.DirectionalLight(0xbfa0ff,1.2);kante.position.set(-1.5,2,-3);this.lichter=[sonne,kante].map((l)=>[l,l.position.x,l.position.y,l.position.z]);s.add(sonne,sonne.target,kante,new THREE.HemisphereLight(0xffffff,0xc9b0f0,.55));
    const bin=atob(b64),roh=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)roh[i]=bin.charCodeAt(i);
    const luft=()=>new Promise((ja)=>setTimeout(ja,30));await luft();   // zwischen den schweren Schritten darf die Oberfläche malen
    const lader=new GLTFLoader();   // Bilder als <img> laden: fetch auf blob: ist in App und HUD per CSP gesperrt
    lader.register((p)=>{p.textureLoader=new THREE.TextureLoader(p.options.manager);return {name:"LUMI_BILDER"}});
    const g=await lader.parseAsync(roh.buffer,"");
    g.scene.traverse((o)=>{if(!o.isMesh)return;const gesicht=!!o.morphTargetDictionary,m=o.material;o.castShadow=o.receiveShadow=!gesicht;m.metalness=Math.min(m.metalness,.35);m.side=THREE.DoubleSide;for(const x of[m.map,m.normalMap])if(x)x.anisotropy=4});
    try{schuheTrennen(g.scene)}catch(e){console.warn("Schuhe:",e.message)}
    this.fig=new Figur(g.scene);this.root=new THREE.Group();this.root.add(g.scene);s.add(this.root);this.anl=new Anlass(this.fig);this.kl=new Kleid(this.root,this.fig);this.kl.setze(this.kd||"");if(this.wunsch){this.anl.setze(this.wunsch);this.anl.faerben(this.kd&&this.kd.f)}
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
  sicht(n){n=SICHT[n]?n:"ganz";if(n!==this.s){this.vorn(true);this.raum=null;this.dreh=0;this.alt=null;this.nach&&this.nach.weg();this.k=1;this.fig&&this.fig.reset()}this.s=n;this.W=0}
  groesse(){const w=this.c.clientWidth,h=this.c.clientHeight;if(!w||!h)return false;if(w===this.W&&h===this.H)return true;this.W=w;this.H=h;const a=this.mass();
    this.ren.setPixelRatio(Math.min(window.devicePixelRatio||1,[2.6,2.2,1.8][this.guete]));this.ren.setSize(w,h,false);this.cam.aspect=w/h;
    if(!this.cz){this.cam.rotation.set(0,0,0);this.cam.position.set(0,a.y,a.h/2/Math.tan(12*Math.PI/180))}this.cam.updateProjectionMatrix();return true}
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
  // --- Freie Ansicht (Garderobe): Kamera um sie herum, näher ran, verschieben. Ohne freie Ansicht steht die Kamera wie immer vorn.
  /** az = um sie herum, el = von oben (+) oder unten (-), h = sichtbare Höhe in Metern, x/y/z = Punkt, auf den man schaut */
  ansicht(){if(!this.cz){const a=this.mass();this.cz={az:0,el:0,h:a.h,x:0,y:a.y,z:0};this.ci={...this.cz};this.cv=0}this.heim=false;return this.cz}
  get freieSicht(){return !!this.cz&&!this.heim}
  /** Ein Finger: drehen, auch von oben und unten (Bogenmaß) */
  umkreisen(da,de,dt){const z=this.ansicht();z.az-=da;z.el+=de;this.grenze(z);if(dt>0)this.cv+=(-da/dt-this.cv)*.4}
  /** Nah an Beinen oder Schuhen nicht ganz senkrecht von oben: da wären nur Hut und Haare im Weg. Von unten nur flach, bei den Schuhen so weit, dass man die Sohlen sieht */
  grenze(z){const nah=smooth(1.5,1,z.h),tief=smooth(1.2,.5,z.y);z.el=Math.max(-.35-.6*smooth(.45,.25,z.y),Math.min(1.45-.45*nah*tief,z.el))}
  auslauf(an){if(!an)this.cv=0;this.cl=an}
  /** Zwei Finger: f > 1 = näher, dx/dy = Verschiebung, mx/my = Punkt zwischen den Fingern; alles in Anteilen der Bildhöhe ab Bildmitte */
  naeher(f,dx,dy,mx,my){const z=this.ansicht(),h=Math.max(.2,Math.min(2.9,z.h/f)),u=-dx*z.h+mx*(z.h-h),v=dy*z.h-my*(z.h-h),A=z.az,E=z.el;z.h=h;
    z.x+=u*Math.cos(A)-v*sin(E)*sin(A);z.z+=-u*sin(A)-v*sin(E)*Math.cos(A);z.y+=v*Math.cos(E);const g=(w,a,b)=>Math.max(a,Math.min(b,w));z.x=g(z.x,-.6,.6);z.z=g(z.z,-.6,.6);z.y=g(z.y,-.05,1.85);this.grenze(z)}
  /** Zu einer Stelle fahren: kopf | oben | beine | schuhe. Die Drehung bleibt. */
  stelle(n){const s={kopf:[1.44,.66,0],oben:[1.1,.74,0],beine:[.5,.95,0],schuhe:[.13,.46,.2]}[n];if(!s)return;const z=this.ansicht();Object.assign(z,{x:0,z:0,y:s[0],h:s[1],el:s[2]});this.cv=0}
  /** Zurück nach vorn, auf dem kurzen Weg; sofort = ohne Fahrt */
  vorn(sofort){this.hand=this.schwung=0;if(!this.cz)return;this.cv=0;if(sofort){this.cz=this.ci=null;this.heim=false;this.W=0;this.versatz=0;if(this.cam){this.cam.fov=24;this.cam.clearViewOffset()}this.licht(0);return}const a=this.mass(),q=Math.round(this.ci.az/PI2)*PI2;Object.assign(this.cz,{az:q,el:0,h:a.h,x:0,y:a.y,z:0});this.heim=true}
  licht(a){if(!this.lichter||this.la===a)return;this.la=a;for(const[l,x,y,z]of this.lichter)l.position.set(x*Math.cos(a)+z*sin(a),y,z*Math.cos(a)-x*sin(a))}
  kamera(dt){const z=this.cz,i=this.ci;if(!z)return;if(this.cl&&!this.heim&&Math.abs(this.cv)>.02){z.az+=this.cv*dt;this.cv*=Math.exp(-dt*3.2)}
    const k=1-Math.exp(-dt*(this.heim?7:13));let rest=0;for(const n in z){const d=z[n]-i[n];i[n]+=d*k;rest=Math.max(rest,Math.abs(d))}
    if(this.heim&&rest<.002){this.vorn(true);this.groesse();this.cam.rotation.set(0,0,0);return}
    const d=Math.max(1.95,i.h/2/Math.tan(12*Math.PI/180)),c=Math.cos(i.el);this.cam.fov=360/Math.PI*Math.atan(i.h/2/d);this.versatz=.11*smooth(1.5,1,i.h);this.cam.setViewOffset(this.W,this.H,this.versatz*this.W,0,this.W,this.H);this.cam.position.set(i.x+d*c*sin(i.az),i.y+d*sin(i.el),i.z+d*c*Math.cos(i.az));this.cam.lookAt(i.x,i.y,i.z);this.licht(i.az)}
  /** Bildausschnitt, mit Hut etwas mehr Platz nach oben */
  mass(){const a=SICHT[this.s],nass=this.um?this.um.schmuck==='regen'||this.um.alt==='regen':this.anl&&this.anl.n==='regen';if(this.s==='oben'&&nass)return{h:1.26,y:1.53};if(!this.weit&&nass&&!a.nach)return{...a,h:a.h*1.3,y:a.y+.19};if(this.weit)return{...a,h:a.h*this.weit,y:a.y+(this.weit-1)*.62};if(!this.anl||!this.anl.kopf)return a;const g=this.s==='ganz'||this.s==='buehne';return{...a,h:a.h*(g?1.09:1.25),y:a.y+(g?.05:.062)}}
  /** silvester | neujahr | geburtstag | ostern | weihnachten | halloween | valentin | "" (siehe anlass.js) */
  anlass(n){this.wunsch=n||"";if(this.anl){this.anl.setze(this.wunsch);this.anl.faerben(this.kd&&this.kd.f)}this.W=0}
  /** morgen | regen | kalt | sonne | "" (siehe kleid.js) */
  kleid(n){n=n||"";const k=kid(n);if(k===(this.kn||""))return;this.kn=k;this.kd=n;this.kb=typeof n==="string"?n:n.basis||"";if(!this.fig)return;this.kl.setze(n);this.anl.faerben(n.f)}
  /** Hinter der Stellwand umziehen: neue Kleidung, neuer Schmuck, danach fertig() */
  umziehen(kleid,schmuck,fertig){if(this.um)return false;this.um={t:0,kleid,schmuck,fertig,s:0,alt:this.kb||""};this.W=0;if(!this.wa)this.wa=new Wand(this.scene);this.wa.sachen(this.kd||"");return true}
  umzug(dt){const u=this.um;if(!u)return;u.t+=dt;const ab=(n,t,f)=>{if(u.s===n&&u.t>=t){u.s++;f()}};
    ab(0,1,()=>this.zustand("arme"));ab(1,2,()=>{this.kleid(u.kleid);this.anlass(u.schmuck)});ab(2,3,()=>this.zustand("idle"));ab(3,5.15,()=>this.zustand("joy"));this.wa.lauf(u.t);this.fern=0;if(u.t>5.5){this.um=null;this.W=0;if(u.fertig)u.fertig()}}
  /** Umriss des Schirms auf der Leinwand: Punkte [x,y,rand] in 0..1 */
  schirmbild(){const h=this.anl&&this.anl.hand;if(!h||!h.visible||!h.userData.schraeg)return[];const m=h.children[2];if(!m)return[];m.updateWorldMatrix(true,false);const P=m.geometry.attributes.position,v=new THREE.Vector3(),r=[],n=65;for(let i=0;i<P.count;i+=2){v.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld);const z=v.z;v.project(this.cam);r.push([(v.x+1)/2,(1-v.y)/2,i>=P.count-n?1:0,z])}return r}
  prost(){if(this.anl)this.anl.anstossen()}
  /** Einmal um sich selbst drehen, dir = 1 oder -1. Schwung und Auslauf wie beim Drehen mit dem Finger. */
  wirbel(dir){if(this.fasst)return;this.schwung=dir*13.82;this.hand=(this.hand||0)+dir*1e-4;this.los=0}
  /** Anderer Tanzschritt (Namen in tanz.js) */
  tanzWeiter(n){if(this.art==="tanz"&&this.tz)this.tz.weiter(n)}
  streicheln(){this.zustand("joy")}
  hut(){this.wob=1}
  /** Was liegt unter diesem Punkt? y = 0 (oben) bis 1 (unten) der Leinwand */
  teil(x,y){const a=this.mass(),n=a.nach||[0,0,0],m=a.y+(.5-y)*a.h,q=Math.abs((x-.5)*a.h*this.W/this.H-n[0]+(a.nach?Math.sin(n[2])*1.45:0));if(q>.36||m<0||m>1.75)return "";return m>1.52&&q<.16?"hut":m>1.27&&q<.2?"kopf":q<.3?"koerper":""}
  zeichnen(dt){
    if(!this.groesse())return;this.kamera(dt);this.umzug(dt);this.uhr+=dt;this.t+=this.art==="dance"||this.art==="tanz"?dt*(this.tempo||1):dt;if(this.rest&&(this.rest-=dt)<=0){this.rest=0;this.zustand(this.grund)}
    this.da+=(this.ziel-this.da)*Math.min(1,dt*(this.ziel?5.5:8));if(Math.abs(this.ziel-this.da)<.002)this.da=this.ziel;
    const lebt=this.leben&&this.art==="idle"&&!this.um&&!this.freieSicht;
    if(lebt&&this.t>=(this.ruheBis||0)){let n;do{n=RUHIG[Math.random()*RUHIG.length|0]}while(n===this.ruhe&&n!=="steht"||(SELTEN.includes(n)&&(this.uhr-(this.selten||-9)<13||n===this.zuletzt)));if(SELTEN.includes(n)){this.selten=this.uhr;this.zuletzt=n}this.wechsel(n)}
    let p=BASE();if(this.art==="tanz"){if(!this.tz)this.tz=new Tanz();if(this.t<this.tzt)this.tz.start();this.tzt=this.t;p=this.tz.pose(this.t);if(this.tz.neu&&!this.hand&&Math.random()<.3)this.wirbel(Math.random()<.5?1:-1)}else if(lebt)RUHE[this.ruhe].f(this.t-this.ruheAb,p);else POSES[this.art].f(this.t%POSES[this.art].len,p);if(this.k<1&&this.alt){this.k=Math.min(1,this.k+dt/(lebt?.9:.45));p=mixPose(this.alt,p,smooth(0,1,this.k))}this.last=p;p={...p};
    if(this.uhr>this.naechst){this.bl=1;this.naechst=this.uhr+1.8+Math.random()*3.6}if(this.bl>0){this.bl-=dt/.17;p.blink=Math.max(p.blink,Math.sin(Math.max(0,this.bl)*Math.PI))}
    if(["speaking","wave","joy","dance","dreh","spring","bow"].includes(this.art)&&this.pegel>.03){p.auf=Math.min(1,this.pegel*1.5);p.breit=.3+.3*sin(this.uhr*9);p.rund=.2+.2*sin(this.uhr*6+1)}
    if(this.wob>0){const w=this.wob=Math.max(0,this.wob-dt/1.1);p.ear=[14*w*sin(this.uhr*28),14*w*sin(this.uhr*28+1)];p.head=[p.head[0]+5*w,p.head[1],p.head[2]+4*w*sin(this.uhr*18)]}
    if(this.kopfart){const[l,f]=KOPF[this.kopfart];this.kt+=dt;if(this.kt>=l)this.kopfart="";else{p.head=[...p.head];f(this.kt/l,p.head)}}
    // Gewicht auf ein Bein, ab und zu wechseln (nie im selben Takt)
    const steht=STEHT.has(this.art),gz=this.gZiel===undefined?(this.gZiel=1):this.gZiel;if(steht&&this.uhr>(this.gBis||0)){this.gZiel=(gz>0?-1:1)*(.7+.3*Math.random());this.gBis=this.uhr+3.5+Math.random()*5}
    if(lebt&&this.ruhe==="huefte")this.gZiel=-1;{const v0=this.gv||0,x=this.g||0,w=3.1;this.gv=(v0+w*w*(this.gZiel-x)*dt)/(1+2*.82*w*dt);this.g=x+this.gv*dt}
    this.kk=(this.kk||0)+((steht?1:0)-(this.kk||0))*Math.min(1,dt*(steht?4:7));if(this.kk>.01)koerper(p,this.g,this.gv,this.uhr,this.kk);
    this.anl.pose(p,this.art,(STEHT.has(this.art)||["dance","joy","spring"].includes(this.art))&&!["klatsch","arme","kratz","kratzarm","gaehn","schlaf","sleep"].includes(this.art),dt,hand,smooth);
    // Drehung um sich selbst: 360 Grad ist wieder vorn. Wird sie unterbrochen, dreht sie den Rest sanft zu Ende.
    const vor=this.dreh;if(this.art==="dreh")this.dreh=PI2*smooth(.1,.92,this.t/POSES.dreh.len);else if(this.dreh){this.dreh+=(PI2-this.dreh)*Math.min(1,dt*6)+dt*.2;if(this.dreh>=PI2)this.dreh=0}
    // Mit dem Finger gedreht: läuft kurz nach, dann schaut sie wieder nach vorn
    if(!this.fasst&&this.hand){this.hand+=this.schwung*dt;this.schwung*=Math.exp(-dt*2.2);this.los+=dt;if(this.los>2.6){const z=Math.round(this.hand/PI2)*PI2;this.hand+=(z-this.hand)*Math.min(1,dt*3);if(Math.abs(z-this.hand)<.01)this.hand=this.schwung=0}}
    // Beim Drehen kommt der Oberkörper erst nach, die Arme gehen etwas nach außen
    if(!this.nach)this.nach=new Nachlauf();{const v=Math.max(-7,Math.min(7,dt>0?(this.dreh+this.hand-(this.dv||0))/dt:0));this.dv=this.dreh+this.hand;const x=Math.abs(v)<7?v:0;this.dw=(this.dw||0)+((Math.abs(v)>=7?Math.sign(v)*5:x)-(this.dw||0))*Math.min(1,dt*10);const m=this.dw,a=Math.min(1,Math.abs(m)/6);
      if(!POSES[this.art].raum){p.spine=[p.spine[0],p.spine[1]-2.6*m,p.spine[2]];p.chest=[p.chest[0],p.chest[1]-3.4*m,p.chest[2]];p.head=[p.head[0],p.head[1]-2.4*m,p.head[2]];for(const s of SEI){const q=s==="L"?1:-1,h=p["h"+s];p["h"+s]=[h[0]+q*.055*a,h[1]+.03*a,h[2]]}}
      this.nach.lauf(p,Math.min(dt,.06),!!POSES[this.art].raum||["joy","spring","klatsch","lauf"].includes(this.art))}
    const frei=["idle","listening","speaking"].includes(this.art);for(let i=0;i<2;i++)this.look[i]+=((this.art==="peek"&&!i?SICHT[this.s].blick||0:frei?this.blick[i]:0)-this.look[i])*Math.min(1,dt*4);
    const d=this.da,f=d<=0?0:1-Math.pow(1-d,3),a=SICHT[this.s],R=this.root,zu=1-f;R.visible=d>.01;
    if(a.nach){this.fig.welt.identity();const m=(i)=>a.von[i]+(a.nach[i]-a.von[i])*f;R.scale.setScalar(1);R.position.set(m(0),m(1),0);R.rotation.set(0,-Math.sign(a.nach[0])*.35,m(2))}
    else{const ganz=this.s==="ganz"||this.s==="buehne";this.fern=(this.fern||0)+((ganz&&HOCH.includes(this.art)?(this.s==="buehne"?({handstand:.22,rad:.26,salto:.24}[this.art]||0):{handstand:.26,rad:.26,salto:.3,joy:.07}[this.art]||.17):0)-(this.fern||0))*Math.min(1,dt*5);R.scale.setScalar(Math.max(.001,f*(1-this.fern)));const q=this.raum||(this.raum={rz:0,rx:0,yaw:0,y:0}),fn=POSES[this.art].raum,z=fn?fn(this.t):null,rund=(w)=>w-Math.round(w/PI2)*PI2;
      for(const n of["rz","rx","yaw","y"])if(z)q[n]=n==="yaw"||n==="y"?q[n]+((z[n]||0)-q[n])*Math.min(1,dt*14):z[n]||0;else{if(n[0]==="r")q[n]=rund(q[n]);q[n]-=q[n]*Math.min(1,dt*9)}
      this.tief=(this.tief||0)+((this.s==="oben"&&this.art==="joy"?.12:0)-(this.tief||0))*Math.min(1,dt*9);R.position.set(0,zu*(ganz?.85:1.35)-this.tief,0);R.rotation.order="YXZ";R.rotation.set(0,zu*(ganz?5.2:1.6)*(this.ziel?-1:1)+this.dreh+this.hand+q.yaw,0);
      // Haltung im Raum einmal in echter Größe für die Physik, dann mit Bildgröße für die Anzeige
      const yaw=this.dreh+this.hand+q.yaw,lage=(k,e,pos)=>{pos.set(0,0,0);if(q.rz){pos.x=.92*k*sin(q.rz);pos.y+=.92*k*(1-Math.cos(q.rz))}if(q.rx){pos.y+=.92*k*(1-Math.cos(q.rx));const z=-.92*k*sin(q.rx);pos.z=z*Math.cos(yaw);pos.x=z*sin(yaw)}pos.y+=q.y*k;return pos};
      if(q.rz)R.rotation.z=q.rz;if(q.rx)R.rotation.x=q.rx;const k=R.scale.x,ys=R.position.y;R.position.copy(lage(k,0,new THREE.Vector3()));R.position.y+=ys;
      const W=this.fig.welt;W.makeRotationFromEuler(new THREE.Euler(q.rx||0,yaw,q.rz||0,"YXZ"));W.setPosition(lage(1,0,new THREE.Vector3()));W.elements[13]+=p.hip?(this.boden||0):0}
    const L=this.fig.wind,u=this.uhr;L.set(.22*sin(u*.7)+.12*sin(u*1.9),0,.15*sin(u*1.1+1));   // ein Hauch Luft, damit nichts ganz still hängt
    this.fig.apply(p,dt,this.look);this.kl.takt();this.anl.lauf(!!POSES[this.art].raum,dt);const h=this.fig.b.Hat;if(h){const q=this.wob*.28*sin(this.uhr*24);h.scale.set(1+q,1-q,1+q)}
    // Im Handstand tragen die Hände: Körper so hoch setzen, dass die Handflächen genau auf dem Ring stehen
    {const z=POSES[this.art].raum&&!a.nach?POSES[this.art].raum(this.t).hand||0:0;if(z>0){const W=this.fig.welt,B=this.fig.b,y=(o)=>new THREE.Vector3().copy(o.P).applyMatrix4(W).y;const m=Math.min(y(B.HandL)-.045,y(B.HandR)-.045,y(B.FingersL)-.02,y(B.FingersR)-.02);this.boden=((this.boden||0)-m)*z}else this.boden=0;R.position.y+=this.boden*R.scale.x}
    this.ring.visible=this.schein.visible=this.s==="ganz"||this.s==="buehne";
    this.farbe.lerp(new THREE.Color(RING[this.art]||"#c9a4ff"),Math.min(1,dt*5));this.ringM.color.copy(this.farbe);this.scheinM.color.copy(this.farbe);this.ringM.opacity=this.scheinM.opacity=f;
    this.ring.scale.setScalar((1+.05*sin(this.uhr*(this.art==="thinking"?9:this.art==="listening"?5:2)))*(.4+.6*f));
    if(this.guete<2&&++this.nr%2===0)this.ren.shadowMap.needsUpdate=true;else if(this.guete===2)this.nr++;
    this.ren.render(this.scene,this.cam)}
}
window.Lumi3D=Lumi3D;
