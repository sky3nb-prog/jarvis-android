// Gemalter Stoff: Falten als Höhen, daraus Licht, Schatten und Oberfläche
import * as THREE from "three";
/** Eine Falte ins Höhenbild malen: Bogen von (x0,y0) nach (x1,y1), b = Durchhang, d = Breite, st = Höhe */
export const falte=(F,W,H,x0,y0,x1,y1,b,d,st)=>{const nx=-(y1-y0),ny=x1-x0,l=Math.hypot(nx,ny)||1;for(let i=0;i<=35;i++){const t=i/35,q=Math.sin(Math.PI*t)*b,x=x0+(x1-x0)*t+nx/l*q,y=y0+(y1-y0)*t+ny/l*q,r=d*(.5+.5*Math.sin(Math.PI*t)),s=st*Math.sin(Math.PI*Math.min(1,t*1.15))*.32,R=Math.ceil(r*2.4);for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const X=(Math.round(x+u)+W)%W,Y=Math.round(y+v);if(Y<0||Y>=H)continue;F[Y*W+X]+=s*Math.exp(-(u*u+v*v)/(r*r))}}};
/** Aus gemalter Farbe (x) und Höhen wird Stoff mit Licht, Schatten und Oberfläche (z). Alles außer der Farbe bleibt in FORM liegen, Umfärben geht dadurch schnell. */
export const FORM={};
export function stoffbild(art,x,z,F,W,H){const B=x.getImageData(0,0,W,H),D=B.data,h=(u,y)=>F[Math.max(0,Math.min(H-1,y))*W+((u+W)%W)];let C=art&&FORM[art];
  if(!C){const O=z.createImageData(W,H),E=O.data,l=new Float32Array(W*H);C={F,l,n:z.canvas};if(art)FORM[art]=C;
    for(let y=0;y<H;y++)for(let u=0;u<W;u++){const k=y*W+u,i=k*4,f=F[k],dx=h(u+2,y)-h(u-2,y),dy=h(u,y+2)-h(u,y-2);l[k]=Math.max(.52,Math.min(1.34,.97+.20*Math.tanh(f*1.1)-dy*.62-dx*.16-(y<70?(70-y)/70*.28:0)-Math.max(0,(y-H+82)/82)*.10));const L=Math.hypot(dx*1.6,dy*1.6,1);E[i]=128-dx*1.6/L*127;E[i+1]=128+dy*1.6/L*127;E[i+2]=127/L+128;E[i+3]=255}z.putImageData(O,0,0)}
  for(let k=0,i=0;k<C.l.length;k++,i+=4){const l=C.l[k],o=l>1?(l-1)*60:0;D[i]=D[i]*l+o;D[i+1]=D[i+1]*l+o;D[i+2]=D[i+2]*l+o}x.putImageData(B,0,0);
  const map=new THREE.CanvasTexture(x.canvas),nor=new THREE.CanvasTexture(C.n);map.colorSpace=THREE.SRGBColorSpace;for(const t of[map,nor]){t.wrapS=THREE.RepeatWrapping;t.anisotropy=8}return{map,nor,h}}
