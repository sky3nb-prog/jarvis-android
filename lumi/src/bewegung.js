// Bewegung: Posen + Bein-/Arm-IK + Federketten. Achsen: x = ihre linke Seite, y = oben, z = vorn. Meter.
import * as THREE from "three";
const V3=THREE.Vector3,Q4=THREE.Quaternion,RAD=Math.PI/180,sin=Math.sin,cos=Math.cos,PI2=Math.PI*2;
const EU=new THREE.Euler();
// Federn: [Zug zur Ruhelage, Dämpfung, Anteil Schwerkraft, größter Ausschlag in Grad]. Der Rock schwingt mit, bleibt beim Turnen aber unten geschlossen.
const FEDER={Hair:[.27,.20,.93,0],Braid:[.20,.16,.96,0],Skirt:[.36,.22,.42,24],Ear:[.55,.2,0,0],Hat:[.32,.11,.1,0],JackeV:[.36,.22,.55,30],JackeH:[.36,.22,.55,26],AermelA:[.34,.22,.55,26],AermelI:[.34,.22,.55,22]};
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// Ruhepose; jede Pose ändert nur, was sie braucht. h = Hände (Ziel, relativ zur Ruhelage), e = Ellbogen-Richtung, t = Drehung des Unterarms
const BASE=()=>({hip:[0,-.002,0],hipR:[0,0,0],spine:[0,0,0],chest:[0,0,0],neck:[0,0,0],head:[0,0,0],shL:0,shR:0,
 hL:[-.012,-.004,.012],hR:[.012,-.004,.012],eL:[.5,0,-1],eR:[-.5,0,-1],tL:0,tR:0,wL:[0,0,0],wR:[0,0,0],fL:16,fR:16,flach:0,riL:[0,0,0,0,0,0,0],riR:[0,0,0,0,0,0,0],
 footL:[0,0,0],footR:[0,0,0],toeL:0,toeR:0,ausL:0,ausR:0,ear:[0,0],hat:0,blink:0,joy:0,auf:0,breit:0,rund:0,zwink:0,atem:0});
const breathe=(p,t,k=1)=>{const b=sin(t*PI2/3);p.chest[0]-=1.1*b*k;p.shL+=.8*b*k;p.shR+=.8*b*k;p.neck[0]+=.6*b*k;p.spine[0]+=.5*b*k;p.atem=b*Math.min(1.3,k)};
const POSES={
 idle:{name:'Idle',len:6,f(t,p){breathe(p,t);const s=sin(t*PI2/6);p.hip[0]=.011*s;p.hipR[2]=-1.6*s;p.spine[2]=1.2*s;p.chest[2]=1.1*s;p.head[2]=1.6*sin(t*PI2/6+.7);p.head[1]=3*sin(t*PI2/6+1);p.hL[2]+=.006*s;p.hR[2]-=.006*s;p.hat=.5*sin(t*PI2/3)}},
 listening:{name:'Zuhoeren',len:12,f(t,p){breathe(p,t);const a=sin(t*PI2/6),b=sin(t*PI2/4),c=sin(t*PI2/3+1),k=smooth(4.2,5.2,t)*(1-smooth(9.4,10.4,t));p.hip[0]=.014*a;p.hipR[2]=-1.8*a;p.spine[2]=1.4*a;p.chest[0]+=3;p.chest[1]=3*b;p.head=[2+1.5*c,-4+4*a,7*cos(t*PI2/12)+1.5*b];
   const v=[-.225+.010*a,.10+.012*b,.17],o=[-.20,.185+.012*b,.175];p.hL=v.map((x,i)=>x+(o[i]-x)*k);p.hR=[.225+.010*a,.108+.012*b,.185];p.hR=p.hR.map((x,i)=>x+([.13,.33+.006*c,.15][i]-x)*k);p.eL=[1,-.4,-.6];p.eR=[-1,-.4-.5*k,-.6+.3*k];p.tL=-28;p.tR=28+34*k;p.fL=26;p.fR=26+22*k;p.breit=.3;p.ear=[7+4*c,7+4*b]}},
 thinking:{name:'Denken',len:4,f(t,p){breathe(p,t*.75);p.hip[0]=-.014;p.hipR[2]=1.5;p.head=[-7+sin(t*PI2/4),13+2*sin(t*PI2/4),-7];p.hR=[.15,.385+.004*sin(t*PI2/2),.13];p.eR=[-.9,-1,-.1];p.tR=70;p.fR=60;p.wR=[0,0,0];p.hL=[-.29,.20,.165];p.eL=[1,-.6,-.4];p.tL=-40;p.ear=[4*sin(t*PI2/2),-6]}},
 speaking:{name:'Reden',len:12,f(t,p){breathe(p,t);const a=sin(t*PI2/2),b=sin(t*PI2/3+.6),c=sin(t*PI2/6),e=sin(t*PI2/1.5),l=smooth(3.6,4.5,t)*(1-smooth(7.4,8.3,t)),r=smooth(7.9,8.8,t)*(1-smooth(11,11.8,t)),z=(u,v,k)=>u.map((x,i)=>x+(v[i]-x)*k);
   p.hR=z(z([.075-.05*a,.20+.04*b,.20],[.05,.03+.01*a,.04+.03*b],l),[-.02-.05*a,.31+.05*e,.17],r);p.hL=z(z([-.09-.035*b,.185+.045*a,.185],[.02+.05*a,.31+.05*e,.17],l),[-.05,.03,.04-.03*b],r);
   p.eR=[-1,-.7,-.5];p.eL=[1,-.7,-.5];p.tR=50+16*a;p.tL=-50+16*b;p.fL=14+10*b;p.fR=14+10*a;p.wR=[0,0,-9*a];p.wL=[0,0,9*b];p.head=[2.5*e+1,6*c+2*b,3.5*a];p.chest[1]=5*c+2*b;p.chest[2]+=1.5*a;p.hip[0]=.016*c;p.hipR=[0,-2.5*c,-2*c];p.spine[2]=1.6*c;
   const m=Math.max(0,.55*sin(t*PI2*2.5)+.35*sin(t*PI2*4.25+1)+.12);p.auf=m*.85;p.breit=Math.max(0,.45*sin(t*PI2*1.75));p.rund=Math.max(0,.4*sin(t*PI2*1.25+2))}},
 wave:{name:'Winken',len:2.4,f(t,p){breathe(p,t*1.25);const a=sin(t*PI2/.8);p.hR=[.005-.04*a,.47+.008*cos(t*PI2/.4),.13];p.eR=[-.8,-1.2,-.1];p.tR=80;p.wR=[0,0,-9*sin(t*PI2/.8-.5)];p.hip[0]=.012;p.hipR[2]=-1.8;p.spine[2]=2;p.head=[0,-3,-6+1.5*a];p.joy=smooth(.5,.62,t)*(1-smooth(1.7,1.82,t));p.breit=.55;p.auf=.25;p.ear=[5*a,5*a]}},
 joy:{name:'Freuen',len:1.2,f(t,p){const u=t/1.2,air=u>.28&&u<.78?sin((u-.28)/.5*Math.PI):0,sq=Math.exp(-(((u-.14)/.09)**2))+.8*Math.exp(-(((u-.88)/.07)**2));p.hip[1]=-.002-.05*sq+.13*air;p.spine[0]=6*sq-3*air;p.head[0]=-5*air+3*sq;
   for(const s of['L','R']){p['foot'+s]=[0,.13*air,-.05*air];p['toe'+s]=32*air;const k=s=='L'?1:-1;p['h'+s]=[k*(-.03+.03*air),.33+.12*air-.03*sq,.13];p['e'+s]=[k,-1,-.2];p['t'+s]=-k*60;p['f'+s]=50}
   p.joy=1;p.auf=.75;p.breit=.2;p.hat=2.5*air-2*sq;p.ear=[-8*sq+9*air,-8*sq+9*air]}},
 dance:{name:'Tanzen',len:4,f(t,p){const w=PI2/1,a=sin(t*w),b=sin(t*w/2),d=Math.abs(sin(t*w));p.hip=[.026*a,-.005-.009*(1-d),0];p.hipR=[0,5*a,-2.5*a];p.spine[2]=3*a;p.chest=[0,-6*a,3*a];p.head=[2*cos(t*w*2),4*a,-6*a];
   p.footL=[0,.035*Math.max(0,-a),0];p.footR=[0,.035*Math.max(0,a),0];p.toeL=16*Math.max(0,-a);p.toeR=16*Math.max(0,a);
   p.hL=[-.09+.05*b,.30+.085*a,.17];p.hR=[.09+.05*b,.30-.085*a,.17];p.eL=[1,-.9,-.3];p.eR=[-1,-.9,-.3];p.tL=-60;p.tR=60;p.fL=45;p.fR=45;p.breit=.5;p.auf=.2;p.joy=smooth(2,2.12,t)*(1-smooth(3.8,3.92,t));p.hat=1.6*cos(t*w*2);p.ear=[4*a,-4*a]}},
 bow:{name:'Verbeugen',len:3.2,f(t,p){const k=smooth(.25,1,t)*(1-smooth(1.9,2.8,t));p.hipR[0]=10*k;p.hip=[0,-.002-.004*k,-.035*k];p.spine[0]=13*k;p.chest[0]=11*k;p.neck[0]=5*k;p.head[0]=9*k;p.hL=[-.012-.185*k,-.004+.17*k,.012+.15*k];p.hR=[.012+.185*k,-.004+.17*k,.012+.17*k];p.eL=[1,-.2,-.7];p.eR=[-1,-.2,-.7];p.tL=-20*k;p.tR=20*k;p.blink=smooth(.7,.95,t)*(1-smooth(1.9,2.1,t));p.breit=.35}}
};
const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const mixPose=(a,b,k)=>{const o={};for(const n in a)o[n]=mix(a[n],b[n],k);return o};

// Rumpf als Ellipsen: [Höhe, halbe Breite, halbe Tiefe] in Ruhelage, Mitte liegt etwas vor der Achse. Arme dürfen da nicht hinein.
const RUMPF=[[.80,.20,.145],[.87,.195,.14],[.95,.168,.127],[1.03,.125,.105],[1.08,.112,.10],[1.15,.125,.112],[1.22,.14,.125],[1.29,.115,.095],[1.35,.055,.055]],MITTE=.026;
class Figur{
 constructor(root){
  this.root=root;this.b={};this.springs=[];root.updateMatrixWorld(true);
  const inv=root.matrixWorld.clone().invert(),m=new THREE.Matrix4(),s=new V3();
  root.traverse(o=>{if(o.isBone)this.b[o.name.replace(/\W/g,'')]=o;if(o.morphTargetDictionary)this.face=o;if(o.isMesh)o.frustumCulled=false});
  for(const n in this.b){const o=this.b[n];o.rP=new V3();o.rQ=new Q4();m.multiplyMatrices(inv,o.matrixWorld).decompose(o.rP,o.rQ,s);o.lQ=o.quaternion.clone();o.lP=o.position.clone();o.P=o.rP.clone();o.Q=o.rQ.clone()}
  for(const n in this.b){const o=this.b[n];o.kid=o.children.find(c=>c.isBone);o.pb=o.parent.isBone?o.parent:null;o.off=o.pb?o.rP.clone().sub(o.pb.rP).applyQuaternion(o.pb.rQ.clone().invert()):o.rP.clone();
   o.dir=new V3(0,1,0).applyQuaternion(o.rQ);const K=FEDER[n.replace(/[\d_].*$|[LR]$/,'')]||null;
   if(K){o.K=K;o.len=o.kid?o.kid.rP.distanceTo(o.rP):n.startsWith('Braid')?.15:/^Aermel/.test(n)?.09:/^Jacke/.test(n)?.12:.08;this.springs.push(o)}}
  this.order=[];const walk=o=>{if(o.isBone)this.order.push(o);o.children.forEach(walk)};walk(this.b.Hips);
  this.wind=new V3();this.welt=new THREE.Matrix4();this.vorher=null;this.g=new V3(0,-1,0);this.reset();
 }
 reset(){this.arm={};for(const o of this.springs)o.tail=null;this.vorher=null}
 // Weltlage (im Modellraum) eines Knochens aus der Elternlage neu bilden, dann um Modellachsen drehen
 set(o,rot,add){const p=o.pb;if(p){o.P.copy(o.off).applyQuaternion(p.Q).add(p.P);o.Q.copy(p.Q).multiply(this.t1.copy(p.rQ).invert()).multiply(o.rQ)}else{o.P.copy(o.rP);o.Q.copy(o.rQ)}
  if(add)o.P.add(add);if(rot){this.t1.setFromEuler(EU.set(rot[0]*RAD,rot[1]*RAD,rot[2]*RAD,'YXZ'));if(p){const f=this.t2.copy(p.Q).multiply(this.t3.copy(p.rQ).invert());o.Q.premultiply(f.clone().multiply(this.t1).multiply(f.clone().invert()))}else o.Q.premultiply(this.t1)}}
 aim(o,dir,tw){const d=o.dir.clone();o.Q.setFromUnitVectors(d,dir).multiply(o.rQ);if(tw)o.Q.premultiply(this.t1.setFromAxisAngle(dir,tw*RAD))}
 ik(a,b,c,target,pole,tw=0){this.set(a);const l1=b.rP.distanceTo(a.rP),l2=c.rP.distanceTo(b.rP),d=target.clone().sub(a.P);let L=d.length();const max=(l1+l2)*.9995;if(a.name.startsWith('Upper')&&a.name.includes('Arm')){const g=(l1+l2)*.90,r=(l1+l2)*.082;if(L>g){const z=g+r*(1-Math.exp(-(L-g)/r));d.multiplyScalar(z/L);L=z}}if(L>max){d.multiplyScalar(max/L);L=max}L=Math.max(L,Math.abs(l1-l2)*1.3+.02);const n=d.clone().normalize(),q=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));
  const knee=a.P.clone().addScaledVector(n,x).addScaledVector(q,h),end=a.P.clone().addScaledVector(n,L);this.aim(a,knee.clone().sub(a.P).normalize());b.P.copy(knee);this.aim(b,end.clone().sub(knee).normalize(),tw);c.P.copy(end)}
 /** Schiebt einen Punkt aus dem Rumpf heraus; m = Abstand (Dicke von Ärmel oder Hand). Gibt die Verschiebung zurück oder null. */
 raus(P,m){const B=this.b;for(const o of[B.Chest,B.Hips]){const f=this.t2.copy(o.Q).multiply(this.t3.copy(o.rQ).invert()),l=this.t.copy(P).sub(o.P).applyQuaternion(this.t1.copy(f).invert()).add(o.rP),oben=l.y>1.09;if(oben!==(o===B.Chest)||l.y<.80||l.y>1.35)continue;
   let i=0;while(i<RUMPF.length-2&&RUMPF[i+1][0]<l.y)i++;const a=RUMPF[i],b=RUMPF[i+1],k=(l.y-a[0])/(b[0]-a[0]),x=a[1]+(b[1]-a[1])*k+m,z=a[2]+(b[2]-a[2])*k+m,q=Math.hypot(l.x/x,(l.z-MITTE)/z);if(q>=1||q<1e-4)return null;
   if(l.z>-.03&&Math.abs(l.x)<.85*x)return new V3(0,0,z*Math.sqrt(1-(l.x/x)**2)+MITTE-l.z).applyQuaternion(f);   // vorn: nach vorn ausweichen, nicht zur Seite springen
   const w=1/q-1;return new V3(l.x*w,0,(l.z-MITTE)*w).applyQuaternion(f)}return null}
 t=new V3();t1=new Q4();t2=new Q4();t3=new Q4();
 // Hand ausrichten: d = wohin die Finger zeigen, m = wohin die Handfläche schaut
 richte(H,k,d,m,w){if(d.lengthSq()<1e-6||m.lengthSq()<1e-6)return;d=d.clone().normalize();m=m.clone().addScaledVector(d,-m.dot(d)).normalize();const a=H.dir.clone(),b=new V3(-k,0,0).addScaledVector(a,k*a.x).normalize(),M=(x,y)=>new THREE.Matrix4().makeBasis(x,y,new V3().crossVectors(x,y));H.Q.slerp(new Q4().setFromRotationMatrix(M(d,m).multiply(M(a,b).transpose())).multiply(H.rQ),w)}
 apply(p,dt,look=[0,0]){
  const B=this.b,v=a=>new V3(...a);
  this.set(B.Hips,p.hipR,v(p.hip));this.set(B.Spine,p.spine);this.set(B.Chest,p.chest);
  this.set(B.Neck,[p.neck[0]+look[1]*.3,p.neck[1]+look[0]*.3,p.neck[2]]);this.set(B.Head,[p.head[0]+look[1]*.7,p.head[1]+look[0]*.7,p.head[2]]);
  const cf=B.Chest.Q.clone().multiply(B.Chest.rQ.clone().invert());
  for(const s of['L','R']){const k=s=='L'?1:-1;this.set(B['Shoulder'+s],[0,0,k*p['sh'+s]]);
   const H=B['Hand'+s],tg=H.rP.clone().add(v(p['h'+s])).sub(B.Chest.rP).applyQuaternion(cf).add(B.Chest.P);
   // Ausweichen: die Verschiebung bleibt von Bild zu Bild erhalten und wächst oder schrumpft nur in kleinen Schritten. Jedes Mal neu gerechnet springen die Arme.
   const k0=k,tg0=tg.clone(),pol0=v(p['e'+s]).applyQuaternion(cf).normalize(),pol=new V3(),U=B['UpperArm'+s],E=B['LowerArm'+s],ci=cf.clone().invert(),h=Math.min(dt,.05),A=this.arm[s]||(this.arm[s]={o:new V3(),q:new V3(),w:new V3(),r:new V3(),e:null,neu:40});
   const ri7=p['ri'+s],setz=()=>{tg.copy(tg0).add(this.t.copy(A.o).applyQuaternion(cf));pol.copy(pol0).add(this.t.copy(A.q).applyQuaternion(cf)).normalize()};
   if(p.flach>.05){A.o.multiplyScalar(Math.exp(-h*9));A.q.multiplyScalar(Math.exp(-h*9))}else{const ab=Math.exp(-h*2.2),n0=A.neu||Math.max(1,Math.round(h*150)),gr=.0055;A.neu=0;A.o.multiplyScalar(ab);A.q.multiplyScalar(ab);
    const o=new V3(),q=new V3(),stoss=(z,d,f)=>{z.add(d.clone().applyQuaternion(ci).multiplyScalar(f))};
    for(let n=0;n<n0;n++){setz();this.ik(U,E,H,tg,pol,0);o.set(0,0,0);q.set(0,0,0);let d=this.raus(tg,.026);if(d)stoss(o,d,.5);
     const g=H.P.clone().sub(E.P).normalize();if(ri7[6]>.05)g.lerp(v(ri7.slice(0,3)).applyQuaternion(cf).normalize(),Math.min(1,ri7[6]));d=this.raus(tg.clone().addScaledVector(g,.085),.016);if(d)stoss(o,d,.4);
     d=this.raus(E.P.clone().lerp(H.P,.7),.044);if(d)stoss(o,d,.5);d=this.raus(E.P.clone().lerp(H.P,.35),.050);if(d){stoss(o,d,.35);stoss(q,d,2.5)}d=this.raus(E.P,.046);if(d)stoss(q,d,4);
     d=this.raus(U.P.clone().lerp(E.P,.8),.032);if(d){q.x+=k0*Math.min(.2,d.length()*4);q.y+=.1*Math.min(.2,d.length()*4);o.z+=d.length()*.10}
     if(o.length()>gr)o.setLength(gr);if(q.length()>.05)q.setLength(.05);A.o.add(o);A.q.add(q);if(A.o.length()>.17)A.o.setLength(.17);if(A.q.length()>2)A.q.setLength(2)}}
   // geglättet anwenden; auch der Ellbogen schwenkt nur begrenzt schnell
   {const f=n0=>1-Math.exp(-h*n0);A.w.lerp(A.o,f(22));A.r.lerp(A.q,f(22));tg.copy(tg0).add(this.t.copy(A.w).applyQuaternion(cf));pol.copy(pol0).add(this.t.copy(A.r).applyQuaternion(cf)).normalize();
    const n=tg.clone().sub(U.P).normalize(),e=pol.clone().addScaledVector(n,-pol.dot(n)),kl=e.length();e.normalize();if(A.e){const a=A.e.clone().applyQuaternion(cf);a.addScaledVector(n,-a.dot(n)).normalize();let w=Math.atan2(this.t.crossVectors(a,e).dot(n),a.dot(e));   // Drehwinkel um die Armachse
      if(Math.abs(w)>2.2){const au=v([k0,0,-.3]).applyQuaternion(cf);if(this.t.crossVectors(n,a).dot(au)*w<0)w-=Math.sign(w)*PI2}   // halbe Drehung: immer außen herum
      const z=Math.max(-7,Math.min(7,w*11*Math.min(1,.12+kl*1.5)));A.dw=(A.dw||0)+(z-(A.dw||0))*f(16);e.copy(a.applyAxisAngle(n,A.dw*h))}
    A.e=e.clone().applyQuaternion(ci);this.ik(U,E,H,tg,e,p['t'+s]*.45)}
   const hp=H.P.clone();this.set(H,p['w'+s]);H.P.copy(hp);const ax=H.P.clone().sub(B['LowerArm'+s].P).normalize();H.Q.premultiply(this.t1.setFromAxisAngle(ax,p['t'+s]*.55*RAD));
   const ri=p['ri'+s];if(ri[6]>.001)this.richte(H,k,v(ri.slice(0,3)).applyQuaternion(cf),v(ri.slice(3,6)).applyQuaternion(cf),Math.min(1,ri[6]));
   if(p.flach>0){this.richte(H,k,new V3(k*.35,0,1),this.g,p.flach)}
   this.set(B['Fingers'+s],[0,0,0]);const fa=new V3(0,0,-k).applyQuaternion(H.Q.clone().multiply(H.rQ.clone().invert()));B['Fingers'+s].Q.premultiply(this.t1.setFromAxisAngle(fa,p['f'+s]*RAD));
   const F=B['Foot'+s],ft=F.rP.clone().add(v(p['foot'+s])),hf=B.Hips.Q.clone().multiply(B.Hips.rQ.clone().invert());
   const au=k*p['aus'+s]*RAD;this.ik(B['UpperLeg'+s],B['LowerLeg'+s],F,ft,new V3(k*.05+sin(au),0,cos(au)).applyQuaternion(hf));const fp=F.P.clone();F.Q.copy(F.rQ).premultiply(this.t1.setFromAxisAngle(new V3(1,0,0),p['toe'+s]*RAD)).premultiply(this.t1.setFromAxisAngle(new V3(0,1,0),au));F.P.copy(fp);this.set(B['Toe'+s]);}
  // Federn in festen 60stel-Schritten; bleibt ein Rest, wird nur nachgeführt. So schwingen Haare gleichmäßig, egal wie schnell die Bilder kommen.
  // Trägheit: dreht oder kippt der ganze Körper, bleiben Haare und Stoff erst einmal, wo sie im Raum waren
  const inv=this.welt.clone().invert();this.g.set(0,-1,0).transformDirection(inv);this.hoch=this.welt.elements[13];
  if(this.vorher){const D=inv.multiply(this.vorher),wi=Math.acos(Math.min(1,Math.max(-1,(D.elements[0]+D.elements[5]+D.elements[10]-1)/2))),bleibt=.8/(1+wi*Math.min(60,1/Math.max(dt,.004))/11);   // je schneller sie dreht, desto mehr wird das Haar mitgenommen
   for(const o of this.springs)if(o.tail&&o.K[2]>.2)for(const a of[o.tail,o.prev])a.lerp(this.t.copy(a).applyMatrix4(D),bleibt)}
  this.vorher=(this.vorher||new THREE.Matrix4()).copy(this.welt);
  this.zeit=Math.min(.07,(this.zeit||0)+dt);let n=0;while(this.zeit>=1/60-1e-4){this.zeit-=1/60;this.spring(p,true);n++}if(!n)this.spring(p,false);
  {const a=p.atem||0;B.Chest.scale.set(1+.010*a,1+.004*a,1+.026*a);B.Spine.scale.set(1+.004*a,1,1+.012*a)}
  // Modelllage zurück in lokale Drehungen
  for(const o of this.order){if(o.pb)o.quaternion.copy(this.t1.copy(o.pb.Q).invert().multiply(o.Q));else{o.quaternion.copy(o.lQ).multiply(this.t1.copy(o.rQ).invert().multiply(o.Q));o.position.copy(o.lP).add(o.P).sub(o.rP)}}
  if(this.face){const d=this.face.morphTargetDictionary,w=this.face.morphTargetInfluences,z=p.zwink||0,j=p.joy;
   // Augen: beim Freuen erst zumachen, dann wandert die Wimper zum Bogen. Der Lidrand unter der Wimper kommt erst am Schluss dazu.
   const auge=(S,b,j)=>{const f=Math.max(0,j-.5)*2,c=Math.max(b,Math.min(1,j*2)),q=Math.min(1,Math.max(0,(c-.72)/.28));w[d['Froehlich_'+S]]=f;w[d['Blinzeln_'+S]]=c*(1-f);if(d['Unten_'+S]!==undefined)w[d['Unten_'+S]]=q*q*(3-2*q)*(1-f)};
   auge('L',Math.max(p.blink,z),j*(1-z));auge('R',p.blink,j);let a=p.auf,b=p.breit*Math.min(1,p.auf*3),r=p.rund*Math.min(1,p.auf*3),s=Math.max(1,a+b+r);w[d.Mund_Auf]=a/s;w[d.Mund_Breit]=b/s;w[d.Mund_Rund]=r/s}
 }
 spring(p,rechnen=true){const B=this.b,g=new V3(),want=new V3(),back=B.Chest.P.z-B.Chest.rP.z;
  for(const o of this.springs){this.set(o);const n=o.name;if(n.startsWith('Ear'))this.t1.setFromAxisAngle(new V3(0,0,1),(n.includes('L')?1:-1)*p.ear[n.includes('L')?0:1]*RAD),o.Q.premultiply(this.t1);
   // Ziel: Ruherichtung mit dem Körper mitgedreht, plus das, was die Schwerkraft jetzt anders zieht als im Stehen
   const f=this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()),rest=o.dir.clone().applyQuaternion(f);
   want.copy(rest).addScaledVector(this.t.set(0,-1,0).applyQuaternion(f).multiplyScalar(-1).add(this.g),o.K[2]);if(want.lengthSq()<1e-4)want.copy(rest);want.normalize();
   const aimP=want.clone().multiplyScalar(o.len).add(o.P);if(!o.tail){o.tail=aimP.clone();o.prev=aimP.clone()}
   if(rechnen){const vel=o.tail.clone().sub(o.prev).multiplyScalar(1-o.K[1]);o.prev.copy(o.tail);o.tail.add(vel).lerp(aimP,o.K[0]*.35).addScaledVector(this.wind,o.len*.01);}
   if(/^(Hair|Braid)/.test(n)){const y=this.t.copy(this.g).dot(o.tail)*-1+this.hoch;if(y<.03){o.tail.addScaledVector(this.g,y-.03);if(rechnen&&this.g.y>0)o.tail.x+=(/L$/.test(n)?1:/R$/.test(n)?-1:0)*.006}}   // Haare liegen auf dem Boden auf
   if(n.startsWith('Hair')&&this.g.y<-.5)for(const q of['L','R']){const c=B['LowerArm'+q].P,x=this.t.copy(o.tail).sub(c),l=x.length(),R=.115;if(l<R){x.z=Math.min(x.z,-.02);o.tail.addScaledVector(x.normalize(),(R-l)*.6)}}   // Haar liegt hinter dem Ellbogen, nicht darin
   if(/^(Hair|Braid)/.test(n)&&o.kid){const lim=o.kid.rP.z+back+.012;if(o.tail.z>lim)o.tail.z=lim}
   if(n.startsWith('Skirt')){ // Rock bleibt außerhalb der Oberschenkel
    for(const s of['L','R']){const a=B['UpperLeg'+s],c=a.P.clone().lerp(B['LowerLeg'+s].P,.22),rx=o.tail.clone().sub(c);rx.y=0;const R=.085,l=rx.length();if(l<R)o.tail.addScaledVector(rx.normalize(),R-l)}}
   g.copy(o.tail).sub(o.P).normalize();if(!o.K[3]&&o.K[2]>.2&&this.hoch-this.g.dot(o.tail)>.16){const w=g.angleTo(want),m=(n[0]==='B'?34:26)*RAD;if(w>m){g.lerpVectors(want,g,m/w).normalize();if(rechnen)o.prev.lerp(this.t.copy(o.P).addScaledVector(g,o.len),.5)}}
   if(o.K[3]){const w=g.angleTo(rest),m=(n[0]==='S'?13+(o.K[3]-13)*(1+this.g.y)/2:o.K[3])*RAD;if(w>m)g.lerpVectors(rest,g,m/w).normalize()}o.tail.copy(o.P).addScaledVector(g,o.len);
   const cur=o.dir.clone().applyQuaternion(this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()));o.Q.premultiply(this.t1.setFromUnitVectors(cur,g));
  }}
}
export {V3,PI2,sin,cos,smooth,BASE,breathe,POSES,mixPose,Figur};
