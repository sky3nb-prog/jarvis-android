// Lumi passt sich dem Tag an: Partyhut und Sektglas an Silvester, Hasenohren an Ostern … Alles aus einfachen Formen, hängt an ihren Knochen.
import * as THREE from "three";
const V3=THREE.Vector3,Q4=THREE.Quaternion,TAU=Math.PI*2;
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.05,...o});
const netz=(g,m,x=0,y=0,z=0)=>{const n=new THREE.Mesh(g,m);n.position.set(x,y,z);n.castShadow=true;n.frustumCulled=false;return n};
const dreh=(l,n=32)=>new THREE.LatheGeometry(l.map(([x,y])=>new THREE.Vector2(x,y)),n);
function streifen(a,b,punkte){const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.fillStyle=a;x.fillRect(0,0,128,128);x.fillStyle=b;if(punkte)for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(i*32+(j%2?24:8),j*32+16,7,0,TAU);x.fill()}else for(let i=-4;i<4;i++){x.beginPath();x.moveTo(i*32,128);x.lineTo(i*32+16,128);x.lineTo(i*32+144,0);x.lineTo(i*32+128,0);x.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.repeat.set(2,1);return t}
const kugel=(r,c,o)=>netz(new THREE.SphereGeometry(r,20,14),mat(c,o));
// Kopfschmuck: Ursprung sitzt oben auf ihrem Quallenhut
const KOPF={
  party(){const g=new THREE.Group(),k=netz(new THREE.ConeGeometry(.052,.16,36,1,true),new THREE.MeshStandardMaterial({map:streifen("#ff5fa6","#ffd34d"),roughness:.35,metalness:.3,side:THREE.DoubleSide}),0,.062,0);const b=kugel(.019,"#35e0d0",{roughness:.9});b.position.y=.145;const r=netz(new THREE.TorusGeometry(.052,.008,10,36).rotateX(Math.PI/2),mat("#ffd34d",{metalness:.6,roughness:.3}),0,-.016,0);g.add(k,b,r);g.rotation.z=-.2;g.position.x=.014;return g},
  hase(){const g=new THREE.Group();for(const s of[1,-1]){const o=new THREE.Group(),a=netz(new THREE.SphereGeometry(1,20,16),mat("#fdf6ff",{roughness:.95}),0,.095,0),i=netz(new THREE.SphereGeometry(1,20,16),mat("#ff9ac6",{roughness:.9}),0,.092,.007);a.scale.set(.028,.105,.014);i.scale.set(.016,.078,.0105);o.add(a,i);o.position.set(s*.032,-.02,0);o.rotation.z=-s*.2;o.userData.ohr=s;g.add(o)}g.add(netz(new THREE.TorusGeometry(.069,.007,8,40).rotateX(Math.PI/2),mat("#fdf6ff"),0,-.045,0));return g},
  santa(){const g=new THREE.Group(),rot=mat("#e01f3c",{roughness:.85}),w=mat("#ffffff",{roughness:1});let y=-.062,x=0,r=.079;const pts=[];for(let i=0;i<=8;i++){const u=i/8;pts.push([.079*Math.pow(1-u,.8)+.008,-.062+.21*u-.05*u*u,.10*u*u])}
    const geo=new THREE.BufferGeometry(),p=[],idx=[],n=28;pts.forEach(([ra,yy,xx])=>{for(let j=0;j<=n;j++){const a=j/n*TAU;p.push(xx+Math.cos(a)*ra,yy,Math.sin(a)*ra)}});for(let i=0;i<8;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;idx.push(a,b,a+1,b,b+1,a+1)}geo.setAttribute("position",new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();rot.side=THREE.DoubleSide;
    g.add(netz(geo,rot),netz(new THREE.TorusGeometry(.079,.02,12,40).rotateX(Math.PI/2),w,0,-.06,0));const b=kugel(.026,"#ffffff",{roughness:1});b.position.set(.108,.098,0);g.add(b);return g},
  hexe(){const g=new THREE.Group(),m=mat("#2a1440",{roughness:.7,side:THREE.DoubleSide});g.add(netz(dreh([[.158,-.052],[.15,-.044],[.08,-.05],[.074,-.03],[.045,.07],[.02,.15],[.001,.185]]),m),netz(new THREE.TorusGeometry(.073,.010,10,40).rotateX(Math.PI/2),mat("#ff8a1f",{emissive:"#ff6a00",emissiveIntensity:.35}),0,-.03,0));g.rotation.z=-.1;return g},
  herz(){const g=new THREE.Group(),f=new THREE.Shape();f.moveTo(0,-.022);f.bezierCurveTo(-.045,.01,-.022,.038,0,.016);f.bezierCurveTo(.022,.038,.045,.01,0,-.022);const h=new THREE.ExtrudeGeometry(f,{depth:.008,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:3});h.center();
    g.add(netz(new THREE.TorusGeometry(.069,.006,8,40).rotateX(Math.PI/2),mat("#ff2e6e"),0,-.045,0));for(const s of[1,-1]){const o=new THREE.Group();o.add(netz(new THREE.CylinderGeometry(.003,.003,.10,8),mat("#ff2e6e"),0,.03,0),netz(h,mat("#ff2e6e",{roughness:.25}),0,.10,0));o.position.set(s*.04,-.02,0);o.rotation.z=-s*.3;o.userData.ohr=s;g.add(o)}return g}};
// In der Hand: Ursprung = da, wo die Finger zugreifen, y = oben
const HAND={
  sekt(){const g=new THREE.Group(),glas=new THREE.MeshPhysicalMaterial({color:"#eaf6ff",roughness:.05,metalness:0,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:3});
    g.add(netz(dreh([[.034,-.072],[.033,-.069],[.005,-.064],[.0042,.0],[.0045,.02],[.014,.032],[.024,.06],[.0275,.10],[.0265,.150]]),glas));const s=netz(dreh([[.0005,.028],[.012,.033],[.0222,.061],[.0252,.10],[.0252,.128],[.0005,.128]]),new THREE.MeshStandardMaterial({color:"#ffcf5a",emissive:"#d98a10",emissiveIntensity:.42,roughness:.2,transparent:true,opacity:.86}));s.renderOrder=-1;g.add(s);
    const n=26,p=new Float32Array(n*3),b=new THREE.Points(new THREE.BufferGeometry().setAttribute("position",new THREE.BufferAttribute(p,3)),new THREE.PointsMaterial({color:"#fffbe0",size:.0055,transparent:true,opacity:.95,depthWrite:false}));b.frustumCulled=false;b.renderOrder=2;const z=Array.from({length:n},()=>[Math.random()*TAU,Math.random()*.017,Math.random()]);g.add(b);
    g.userData.lauf=(t)=>{z.forEach(([a,r,o],i)=>{const u=(t*.55+o)%1;p[i*3]=Math.cos(a+t*.4)*r;p[i*3+1]=.045+u*.082;p[i*3+2]=Math.sin(a+t*.4)*r+.012});b.geometry.attributes.position.needsUpdate=true};return g},
  ei(){const g=new THREE.Group(),e=netz(new THREE.SphereGeometry(.04,28,20),new THREE.MeshStandardMaterial({map:streifen("#8fe9ff","#ff7ab8",true),roughness:.45}),0,.035,0);e.scale.y=1.3;g.add(e);return g}};
export const ANLASS={silvester:["party","sekt"],neujahr:["party","sekt"],geburtstag:["party",""],ostern:["hase","ei"],weihnachten:["santa",""],halloween:["hexe",""],valentin:["herz",""]};
export class Anlass{
  constructor(fig){this.f=fig;this.n="";this.k=0;this.prost=0;this.t=0}
  setze(n){if(!ANLASS[n])n="";if(n===this.n)return;this.weg();this.n=n;if(!n)return;const[a,b]=ANLASS[n],B=this.f.b;
    // Knochen kurz in Grundstellung denken: Lage im Modell umrechnen in die Lage am Knochen
    const an=(o,k,x,y,z)=>{const q=k.rQ.clone().invert();o.applyQuaternion(q);o.position.copy(new V3(x,y,z).add(o.position.clone()).sub(k.rP).applyQuaternion(q));const s=new V3();k.getWorldScale(s);const r=new V3();this.f.root.getWorldScale(r);o.scale.multiplyScalar(r.x/s.x);o.position.multiplyScalar(r.x/s.x);k.add(o)};
    if(a){this.kopf=KOPF[a]();const w=new THREE.Group();w.add(this.kopf);this.kopf.scale.multiplyScalar({party:.86,hase:.9}[a]||1);an(w,B.Hat,0,a==="party"?1.694:a==="santa"?1.688:1.692,0);this.kw=w;this.kg=w.scale.x;this.kd=1}
    if(b){this.hand=HAND[b]();this.f.root.add(this.hand)}}
  weg(){for(const o of[this.kw,this.hand])if(o){o.removeFromParent();o.traverse((x)=>{if(x.geometry)x.geometry.dispose();if(x.material){if(x.material.map)x.material.map.dispose();x.material.dispose()}})}this.kw=this.kopf=this.hand=null;this.n=""}
  anstossen(){this.prost=2.6}
  /** Rechte Hand hält etwas: nur im Stehen und beim Tanzen, beim Turnen verschwindet es kurz */
  pose(p,art,darf,dt,hand,smooth){this.t+=dt;const an=this.hand&&darf?1:0;this.k+=(an-this.k)*Math.min(1,dt*(an?4:9));if(this.prost>0)this.prost-=dt;if(!this.hand||this.k<.01)return;
    const u=2.6-this.prost,h=this.prost>0?smooth(0,.45,u)*(1-smooth(1.9,2.6,u)):0,w=Math.sin(this.t*1.7),tanz=art==="dance"?Math.sin(this.t*TAU):0;
    hand(p,"R",this.k,[-.175+.05*h+.012*tanz,1.13+.008*w+.26*h+.014*tanz,.205+.07*h],[.42-.2*h,.16+.1*h,.9],[.9,-.05,-.42],72,[-1,-.75,-.35]);if(h>.02){p.joy=Math.max(p.joy,h>.5?1:0);p.breit=.5;p.auf=Math.max(p.auf,.3*h);p.head=[p.head[0]-4*h,p.head[1]-5*h,p.head[2]+4*h]}}
  /** Nach der Pose: Glas in die Faust setzen und senkrecht halten, Ohren wippen */
  lauf(turnt,dt){const F=this.f;if(this.kw){this.kd+=((turnt?0:1)-this.kd)*Math.min(1,dt*7);this.kw.scale.setScalar(this.kg*Math.max(.001,this.kd));this.kw.visible=this.kd>.03}if(this.hand){const H=F.b.HandR,g=F.b.FingersR,f=new Q4().copy(H.Q).multiply(H.rQ.clone().invert()),pos=H.P.clone().add(new V3(-.048,-.082,.018).applyQuaternion(f)).add(new V3(.030,0,.0).applyQuaternion(f));this.hand.position.copy(pos);
      const hoch=new V3(0,0,1).applyQuaternion(f),grad=new V3(0,1,0).lerp(hoch,.22).normalize();this.hand.quaternion.setFromUnitVectors(new V3(0,1,0),grad);this.hand.scale.setScalar(Math.max(.001,this.k>.5?Math.min(1,(this.k-.5)*3):0));this.hand.visible=this.k>.5;if(this.hand.userData.lauf)this.hand.userData.lauf(this.t)}
    if(this.kopf)this.kopf.traverse((o)=>{if(o.userData.ohr)o.rotation.x=.10*Math.sin(this.t*2.1+o.userData.ohr)})}
}
