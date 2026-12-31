// Tanzen im Musikscreen: neun Schritte, jeder 8 Schläge lang, weich ineinander. b = Schläge seit Beginn, damit alles auf dem Takt liegt.
import {PI2,sin,smooth,BASE,mixPose} from "./bewegung.js";
const cos=Math.cos,PI=Math.PI;
// Hand absolut setzen: Abstand zur Mitte (nach außen), Höhe, nach vorn
const H=(p,s,a,y,z,e,t,f)=>{const q=s==="L"?1:-1;p["h"+s]=[q*(a-.2533),y-.9327,z-.0044];p["e"+s]=[q*e[0],e[1],e[2]];p["t"+s]=-q*t;p["f"+s]=f};
const L3=(a,b,k)=>a+(b-a)*k;
const takt=(b,p,k=1)=>{const c=cos(PI2*b);p.hip[1]=-.018-.014*k*c;p.head[0]=4.5*k*c;p.hat=1.8*k*c;p.breit=.5;p.auf=.14+.1*k*Math.max(0,c);p.ear=[4*c*k,4*c*k]};
export const TANZ={
  wiege(b,p){takt(b,p);const a=sin(PI*b);p.hip[0]=.05*a;p.hipR=[0,8*a,-5*a];p.spine[2]=5.5*a;p.chest=[0,-10*a,5*a];p.head[1]=5*a;p.head[2]=-7*a;p.toeL=20*Math.max(0,-a);p.toeR=20*Math.max(0,a);p.footL=[0,.03*Math.max(0,-a),0];p.footR=[0,.03*Math.max(0,a),0];
    H(p,"L",.17-.05*a,1.24+.11*a,.19,[1,-.9,-.3],60,45);H(p,"R",.17+.05*a,1.24-.11*a,.19,[1,-.9,-.3],60,45)},
  schritt(b,p){takt(b,p);const u=((b%4)+4)%4,D=.16,l=smooth(0,.62,u)-smooth(3,3.62,u),r=smooth(1,1.62,u)-smooth(2,2.62,u),h=(x,y)=>u>x&&u<y?sin((u-x)/(y-x)*PI):0;
    p.footL=[D*(l-.5),.045*(h(0,.62)+h(3,3.62)),0];p.footR=[D*(r-.5),.045*(h(1,1.62)+h(2,2.62)),0];p.toeL=16*h(3,3.62);p.toeR=16*h(1,1.62);const x=(l+r)/2-.5,k=Math.max(h(.55,1.45),h(2.55,3.45));p.hip[0]=D*x*1.05;p.hipR=[0,-10*x,3*x];p.spine[2]=-4*x;p.chest=[0,16*x,-4*x];p.head[2]=6*x;p.head[1]=8*x;
    const w=.25-.205*k;H(p,"L",w+.03*x,1.13+.07*k,.17+.05*k,[1,-.7,-.5],62*(1-.6*k),30*(1-k)+8);H(p,"R",w-.03*x,1.13+.07*k,.17+.05*k,[1,-.7,-.5],62*(1-.6*k),30*(1-k)+8)},
  welle(b,p){takt(b,p,.7);const a=sin(PI*b/2),c=sin(PI*b/2-.5);p.hip[0]=-.05*a;p.hipR=[0,0,4.5*a];p.spine[2]=-6*a;p.chest=[-4,0,-6*c];p.head[2]=-5*c;p.head[0]-=5;p.toeL=14*Math.max(0,a);p.toeR=14*Math.max(0,-a);
    p.hL=[-.065-.085*c,.74-.045*a,.09];p.hR=[.065-.085*c,.74+.045*a,.09];p.eL=[1,.1,-.4];p.eR=[-1,.1,-.4];p.tL=-24;p.tR=24;p.fL=p.fR=8;p.wL=[0,0,-14*c];p.wR=[0,0,-14*c];p.joy=smooth(4,4.3,b%8)*(1-smooth(7,7.4,b%8))},
  faust(b,p){takt(b,p,1.35);const v=b%8<4?"R":"L",o=v==="R"?"L":"R",q=v==="R"?-1:1,c=cos(PI2*b),u=b%4,m=smooth(0,.6,u)*(1-smooth(3.4,4,u)),n=q*m;p.spine[2]=-n*3;p.chest=[-3-2*c,n*9,-n*3];p.head[2]=n*5;p.hip[0]=-n*.025;p.hipR=[0,-n*4,n*2];   // m blendet beim Seitenwechsel über eine gemeinsame Mitte
    H(p,v,L3(.21,.17,m),L3(1.24,1.60,m)+.10*c*m,L3(.16,.10,m),[1,L3(-.5,-.1,m),L3(-.6,-.3,m)],L3(52,60,m),70);H(p,o,.21,L3(1.24,1.10,m)-.02*c*m,L3(.16,.15,m),[1,-.5,-.6],52,70);p.auf=.45},
  huefte(b,p){takt(b,p,.5);const a=sin(PI*b),c=cos(PI*b);p.hip[0]=.052*a;p.hip[2]=.026*c;p.hipR=[5*c,6*a,-6*a];p.spine=[-4*c,0,5*a];p.chest=[-1,-7*a,4*a];p.head=[2,9*sin(PI*b/4),-7*a];p.toeL=18*Math.max(0,-a);p.toeR=18*Math.max(0,a);
    H(p,"L",.215+.05*a,1.02,.055,[1,.05,-.55],34,34);H(p,"R",.215-.05*a,1.02,.055,[1,.05,-.55],34,34);p.zwink=smooth(3.8,4,b%8)*(1-smooth(4.5,4.7,b%8))},
  disco(b,p){takt(b,p,.9);const v=b%8<4?"R":"L",o=v==="R"?"L":"R",q=v==="R"?-1:1,u=b%4,k=smooth(0,.7,u)-smooth(1,1.7,u)+smooth(2,2.7,u)-smooth(3,3.7,u);p.hip[0]=-q*(.045*k-.015);p.hipR=[0,q*9*(k-.4),q*5*k];p.spine[2]=-q*5*k;p.chest=[-4*k,-q*13*(1-k)+q*6*k,-q*5*k];p.head=[3-9*k,q*17*k-q*4,q*4*k];p["toe"+v]=22*k;const m=smooth(0,.6,u)*(1-smooth(3.35,4,u));for(const n of["chest","hipR","head"])p[n]=p[n].map((x)=>x*m);p.hip[0]*=m;
    H(p,v,L3(.215,.06+.30*k,m),L3(1.03,1.05+.50*k,m),L3(.06,.22-.07*k,m),[1,L3(.05,-.35,m),L3(-.55,-.4,m)],L3(34,40-18*k,m),L3(34,55-30*k,m));H(p,o,.215,1.03,.06,[1,.05,-.55],34,34);p.joy=smooth(6,6.3,b%8)*(1-smooth(7.4,7.8,b%8))},
  hopser(b,p){const l=sin(PI*b)**2,li=Math.floor(b)%2===0;p.hip[1]=-.034+.055*l;p.head[0]=3-6*l;p.hat=2*l;p.ear=[9*l,9*l];for(const s of["L","R"]){const hoch=(s==="L")===li;p["foot"+s]=[0,(hoch?.17:.03)*l,(hoch?.07:0)*l];p["toe"+s]=(hoch?26:12)*l;const g=(s==="L")===li?-1:1;H(p,s,.20,1.20+.10*g*l,.16+.05*g*l,[1,-.6,-.7],58,62)}
    p.chest=[2,(li?-9:9)*l,0];p.hipR=[0,(li?5:-5)*l,0];p.joy=.0;p.breit=.55;p.auf=.45},
  schulter(b,p){takt(b,p,.6);const a=sin(PI2*b),v=sin(PI*b/4);p.shL=7*a;p.shR=-7*a;p.chest=[5*v,8*a,0];p.spine=[4*v,0,0];p.hip[2]=-.02*v;p.head=[-3*v,-5*a,5*sin(PI*b/2)];p.hipR=[0,-4*a,0];p.toeL=10*Math.max(0,a);p.toeR=10*Math.max(0,-a);
    H(p,"L",.24,1.16+.02*a,.20+.045*a,[1,-.5,-.6],70,20);H(p,"R",.24,1.16-.02*a,.20-.045*a,[1,-.5,-.6],70,20);p.auf=.25},
  runter(b,p){takt(b,p,.8);const u=b%8,k=smooth(.2,3.2,u)*(1-smooth(4.6,7.4,u)),a=sin(PI*b);p.hip[1]-=.20*k;p.hip[2]=-.05*k;p.hip[0]=.045*a*(1-.4*k);p.hipR=[9*k,5*a,-4*a];p.spine=[5*k,0,4*a];p.chest=[4*k,-6*a,3*a];p.head[0]-=9*k;p.head[2]=-6*a;p.footL=[.05*k,0,0];p.footR=[-.05*k,0,0];p.ausL=8*k;p.ausR=8*k;
    H(p,"L",.20+.04*a,1.22+.34*k+.05*a,.18-.05*k,[1,-.5,-.4],56,20);H(p,"R",.20-.04*a,1.22+.34*k-.05*a,.18-.05*k,[1,-.5,-.4],56,20)}
};
const NAMEN=Object.keys(TANZ);
export class Tanz{
  constructor(){this.n="wiege";this.ab=0;this.vor=null;this.b=0;this.zuletzt=["wiege"];this.nl=null}
  start(){this.n="wiege";this.ab=0;this.vor=null;this.b=0}
  /** Anderer Schritt, sofort. Ohne Namen einer, der länger nicht dran war. */
  weiter(n){if(!TANZ[n]){const f=NAMEN.filter((x)=>!this.zuletzt.includes(x));n=f[Math.random()*f.length|0]}this.zuletzt.push(n);while(this.zuletzt.length>4)this.zuletzt.shift();const alt=this.n,ab=this.ab;this.vor=this.vor&&this.nl?((l)=>()=>l)(this.nl):(b)=>{const p=BASE();TANZ[alt](b-ab,p);return p};this.n=n;this.ab=this.b;this.lang=this.b%1;return n}
  pose(t){const b=this.b=t*2;let neu=false;if(b-this.ab>=8){const ab=this.ab+8;this.weiter();this.ab=ab;neu=true}const p=BASE();TANZ[this.n](Math.max(0,b-this.ab),p);let r=p;const k=(b-this.ab)/1.1;if(k<1&&this.vor)r=mixPose(this.vor(b),p,smooth(0,1,Math.max(0,k)));else this.vor=null;this.nl=r;this.neu=neu;return r}
}
