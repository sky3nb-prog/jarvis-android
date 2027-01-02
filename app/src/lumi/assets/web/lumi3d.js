(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nf=0,fh=1,Uf=2;var Ra=1,ol=2,Tr=3,ei=0,hn=1,qe=2,Mi=0,Ss=1,dh=2,ph=3,mh=4,Ff=5;var Qi=100,Of=101,Bf=102,kf=103,zf=104,Hf=200,Vf=201,Gf=202,Wf=203,Ro=204,Co=205,Xf=206,qf=207,Yf=208,Zf=209,Kf=210,Jf=211,jf=212,$f=213,Qf=214,Io=0,Po=1,Lo=2,Es=3,Do=4,No=5,Uo=6,Fo=7,ll=0,ed=1,td=2,ni=0,gh=1,xh=2,_h=3,yh=4,vh=5,Mh=6,bh=7,Jc="attached",nd="detached",Sh=300,ss=301,Bs=302,cl=303,hl=304,Ca=306,ln=1e3,Xn=1001,lr=1002,Gt=1003,ul=1004;var ks=1005;var Ut=1006,wr=1007;var ii=1008;var In=1009,Eh=1010,Th=1011,Ar=1012,fl=1013,si=1014,kn=1015,bi=1016,dl=1017,pl=1018,Rr=1020,wh=35902,Ah=35899,Rh=1021,Ch=1022,zn=1023,pi=1026,rs=1027,ml=1028,gl=1029,as=1030,xl=1031;var _l=1033,Ia=33776,Pa=33777,La=33778,Da=33779,yl=35840,vl=35841,Ml=35842,bl=35843,Sl=36196,El=37492,Tl=37496,wl=37488,Al=37489,Na=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Hl=37820,Vl=37821,Gl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ua=36285,Zl=36286;var Ts=2300,ws=2301,Ao=2302,jc=2303,$c=2400,Qc=2401,eh=2402,id=2500;var Ih=0,Fa=1,Cr=2,sd=3200;var Oa=0,rd=1,Vi="",ft="srgb",yn="srgb-linear",jr="linear",yt="srgb";var bs=7680;var th=519,ad=512,od=513,ld=514,Kl=515,cd=516,hd=517,Jl=518,ud=519,Oo=35044;var Ph="300 es",Qn=2e3,cr=2001;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=hr("canvas");return i.style.display="block",i}var Xu={},ur=null;function $r(...i){let e="THREE."+i.shift();ur?ur("log",e,...i):console.log(e,...i)}function dd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=dd(i);let e="THREE."+i.shift();if(ur)ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=dd(i);let e="THREE."+i.shift();if(ur)ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bo(...i){let e=i.join(" ");e in Xu||(Xu[e]=!0,Oe(...i))}function pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var md={[Io]:Po,[Lo]:Uo,[Do]:Fo,[Es]:No,[Po]:Io,[Uo]:Lo,[Fo]:Do,[No]:Es},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,Yr=Math.PI/180,As=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Lh(i,e){return(i%e+e)%e}function Lp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dp(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Np(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Up(i,e=1){return e-Math.abs(Lh(i,e*2)-e)}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kp(i,e){return i+Math.random()*(e-i)}function zp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*Yr}function Gp(i){return i*As}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dh={DEG2RAD:Yr,RAD2DEG:As,generateUUID:qn,clamp:at,euclideanModulo:Lh,mapLinear:Lp,inverseLerp:Dp,lerp:Zr,damp:Np,pingpong:Up,smoothstep:Fp,smootherstep:Op,randInt:Bp,randFloat:kp,randFloatSpread:zp,seededRandom:Hp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:vt,denormalize:$n},ue=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==g){let p=l*h+c*d+u*g+f*x;p<0&&(h=-h,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new F,Yu=new Jt,tt=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],w=s[8];return r[0]=a*x+o*_+l*T,r[3]=a*p+o*v+l*S,r[6]=a*m+o*y+l*w,r[1]=c*x+u*_+f*T,r[4]=c*p+u*v+f*S,r[7]=c*m+u*y+f*w,r[2]=h*x+d*_+g*T,r[5]=h*p+d*v+g*S,r[8]=h*m+d*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=t*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new tt,Zu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}var ht=Zp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=hr("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Jp=0,Ec=new F,Qt=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Ut,a=ii,o=zn,l=In,c=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=qn(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Sh;Qt.DEFAULT_ANISOTROPY=1;var xt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,T=(m+1)/2,S=(u+h)/4,w=(f+x)/4,M=(g+p)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=w/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,p)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jp,e,$p)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),qi.crossVectors(n,Ln),qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),qi.crossVectors(n,Ln)),qi.normalize(),$a.crossVectors(Ln,qi),s[0]=qi.x,s[4]=$a.x,s[8]=Ln.x,s[1]=qi.y,s[5]=$a.y,s[9]=Ln.y,s[2]=qi.z,s[6]=$a.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],v=n[7],y=n[11],T=n[15],S=s[0],w=s[4],M=s[8],b=s[12],E=s[1],A=s[5],P=s[9],U=s[13],B=s[2],L=s[6],I=s[10],N=s[14],k=s[3],H=s[7],Y=s[11],J=s[15];return r[0]=a*S+o*E+l*B+c*k,r[4]=a*w+o*A+l*L+c*H,r[8]=a*M+o*P+l*I+c*Y,r[12]=a*b+o*U+l*N+c*J,r[1]=u*S+f*E+h*B+d*k,r[5]=u*w+f*A+h*L+d*H,r[9]=u*M+f*P+h*I+d*Y,r[13]=u*b+f*U+h*N+d*J,r[2]=g*S+x*E+p*B+m*k,r[6]=g*w+x*A+p*L+m*H,r[10]=g*M+x*P+p*I+m*Y,r[14]=g*b+x*U+p*N+m*J,r[3]=_*S+v*E+y*B+T*k,r[7]=_*w+v*A+y*L+T*H,r[11]=_*M+v*P+y*I+T*Y,r[15]=_*b+v*U+y*N+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15],_=l*d-c*h,v=o*d-c*f,y=o*h-l*f,T=a*d-c*u,S=a*h-l*u,w=a*f-o*u;return t*(x*_-p*v+m*y)-n*(g*_-p*T+m*S)+s*(g*v-x*T+m*w)-r*(g*y-x*S+p*w)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=t*o-n*a,v=t*l-s*a,y=t*c-r*a,T=n*l-s*o,S=n*c-r*o,w=s*c-r*l,M=u*x-f*g,b=u*p-h*g,E=u*m-d*g,A=f*p-h*x,P=f*m-d*x,U=h*m-d*p,B=_*U-v*P+y*A+T*E-S*b+w*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/B;return e[0]=(o*U-l*P+c*A)*L,e[1]=(s*P-n*U-r*A)*L,e[2]=(x*w-p*S+m*T)*L,e[3]=(h*S-f*w-d*T)*L,e[4]=(l*E-a*U-c*b)*L,e[5]=(t*U-s*E+r*b)*L,e[6]=(p*y-g*w-m*v)*L,e[7]=(u*w-h*y+d*v)*L,e[8]=(a*P-o*E+c*M)*L,e[9]=(n*E-t*P-r*M)*L,e[10]=(g*S-x*y+m*_)*L,e[11]=(f*y-u*S-d*_)*L,e[12]=(o*b-a*A-l*M)*L,e[13]=(t*A-n*b+s*M)*L,e[14]=(x*v-g*T-p*_)*L,e[15]=(u*T-f*v+h*_)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,x=a*u,p=a*f,m=o*f,_=l*c,v=l*u,y=l*f,T=n.x,S=n.y,w=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(h+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+v)*w,s[9]=(p-_)*w,s[10]=(1-(h+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zs.set(s[0],s[1],s[2]).length(),o=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,u=1/o,f=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Qn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===cr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Qn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===cr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new F,Kn=new Ze,jp=new F(0,0,0),$p=new F(1,1,1),qi=new F,$a=new F,Ln=new F,Ju=new Ze,ju=new Jt,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,$u=new F,Ks=new Jt,Ri=new Ze,Qa=new F,Br=new F,e0=new F,t0=new Jt,Qu=new F(1,0,0),ef=new F(0,1,0),tf=new F(0,0,1),nf={type:"added"},n0={type:"removed"},Js={type:"childadded",child:null},Tc={type:"childremoved",child:null},Rt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Tn,n=new Jt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new tt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Br,Qa,this.up):Ri.lookAt(Qa,Br,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),Js.child=e,this.dispatchEvent(Js),Js.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new F(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Lh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return ht.workingToColorSpace(mn.copy(this),e),Math.round(at(mn.r*255,0,255))*65536+Math.round(at(mn.g*255,0,255))*256+Math.round(at(mn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=ft){ht.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(eo);let n=Zr(Yi.h,eo.h,t),s=Zr(Yi.s,eo.s,t),r=Zr(Yi.l,eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new be;be.NAMES=gd;var Rs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new F,Ci=new F,Ac=new F,Ii=new F,js=new F,$s=new F,sf=new F,Rc=new F,Cc=new F,Ic=new F,Pc=new xt,Lc=new xt,Dc=new xt,$i=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ci.subVectors(n,t),Ac.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Ci),l=Jn.dot(Ac),c=Ci.dot(Ci),u=Ci.dot(Ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ci.subVectors(e,t),Jn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),$s.subVectors(r,n),Rc.subVectors(e,n);let l=js.dot(Rc),c=$s.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,s);let u=js.dot(Cc),f=$s.dot(Cc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(js,a);Ic.subVectors(e,r);let d=js.dot(Ic),g=$s.dot(Ic);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($s,o);let p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return sf.subVectors(r,s),o=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(sf,o);let m=1/(p+x+h);return a=x*m,o=h*m,t.copy(n).addScaledVector(js,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),no.subVectors(this.max,kr),Qs.subVectors(e.a,kr),er.subVectors(e.b,kr),tr.subVectors(e.c,kr),Zi.subVectors(er,Qs),Ki.subVectors(tr,er),_s.subVectors(Qs,tr);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-_s.y,_s.x,0];return!Nc(t,Qs,er,tr,no)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,Qs,er,tr,no))?!1:(io.crossVectors(Zi,Ki),t=[io.x,io.y,io.z],Nc(t,Qs,er,tr,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],jn=new F,to=new Un,Qs=new F,er=new F,tr=new F,Zi=new F,Ki=new F,_s=new F,kr=new F,no=new F,io=new F,ys=new F;function Nc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Zt=new F,so=new ue,s0=0,gt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oo,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Cs=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},r0=new Un,zr=new F,Uc=new F,wn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):r0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Uc)),this.expandByPoint(zr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},a0=0,Wn=new Ze,Fc=new Rt,nr=new F,Dn=new Un,Hr=new Un,an=new F,je=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?ta:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Dn.min,Hr.min),Dn.expandByPoint(an),an.addVectors(Dn.max,Hr.max),Dn.expandByPoint(an)):(Dn.expandByPoint(Hr.min),Dn.expandByPoint(Hr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),an.add(nr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new F,l[M]=new F;let c=new F,u=new F,f=new F,h=new ue,d=new ue,g=new ue,x=new F,p=new F;function m(M,b,E){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),h.fromBufferAttribute(r,M),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,E),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(A),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(A),o[M].add(x),o[b].add(x),o[E].add(x),l[M].add(p),l[b].add(p),l[E].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,b=_.length;M<b;++M){let E=_[M],A=E.start,P=E.count;for(let U=A,B=A+P;U<B;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new F,y=new F,T=new F,S=new F;function w(M){T.fromBufferAttribute(s,M),S.copy(T);let b=o[M];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let A=y.dot(l[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,A)}for(let M=0,b=_.length;M<b;++M){let E=_[M],A=E.start,P=E.count;for(let U=A,B=A+P;U<B;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[d++]}return new gt(h,u,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new F,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},o0=0,vn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Ss,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new F,Oc=new F,ro=new F,Ji=new F,Bc=new F,ao=new F,kc=new F,Is=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oc.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=Ji.dot(this.direction),l=-Ji.dot(ro),c=Ji.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oc).addScaledVector(ro,h),d}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){Bc.subVectors(t,e),ao.subVectors(n,e),kc.crossVectors(Bc,ao);let a=this.direction.dot(kc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);let l=o*this.direction.dot(ao.crossVectors(Ji,ao));if(l<0)return null;let c=o*this.direction.dot(Bc.cross(Ji));if(c<0||l+c>a)return null;let u=-o*Ji.dot(kc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new Ze,vs=new Is,oo=new wn,af=new F,lo=new F,co=new F,ho=new F,zc=new F,uo=new F,of=new F,fo=new F,nt=class extends Rt{constructor(e=new je,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(zc.fromBufferAttribute(f,e),a?uo.addScaledVector(zc,u):uo.addScaledVector(zc.sub(t),u))}t.add(uo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(oo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(oo,af)===null||vs.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(rf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(rf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=o.getX(y),w=o.getX(y+1),M=o.getX(y+2);s=po(this,m,e,n,c,u,f,S,w,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);s=po(this,a,e,n,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=y,w=y+1,M=y+2;s=po(this,m,e,n,c,u,f,S,w,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,v=p+1,y=p+2;s=po(this,a,e,n,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function l0(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);let u=l0(i,e,t,n,lo,co,ho,of);if(u){let f=new F;$i.getBarycoord(of,lo,co,ho,f),s&&(u.uv=$i.getInterpolatedAttribute(s,o,l,c,f,new ue)),r&&(u.uv1=$i.getInterpolatedAttribute(r,o,l,c,f,new ue)),a&&(u.normal=$i.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};$i.getNormal(lo,co,ho,h.normal),u.face=h,u.barycoord=f}return u}var Vr=new xt,lf=new xt,cf=new xt,c0=new xt,hf=new Ze,mo=new F,Hc=new wn,uf=new Ze,Vc=new Is,Ps=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingSphere.expandByPoint(mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),e.ray.intersectsSphere(Hc)!==!1&&(uf.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(uf),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lf.fromBufferAttribute(s.attributes.skinIndex,e),cf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vr.copy(t),t.set(0,0,0,0)):(Vr.set(...t,1),t.set(0,0,0)),Vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cf.getComponent(r);if(a!==0){let o=lf.getComponent(r);hf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(c0.copy(Vr).applyMatrix4(hf),a)}}return t.isVector4&&(t.w=Vr.w),t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Gt,u=Gt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=new Ze,h0=new Ze,na=class i{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:h0;ff.multiplyMatrices(o,t[r]),ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xr(t,e,e,zn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Oe("Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},es=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Ze,df=new Ze,go=[],pf=new Un,u0=new Ze,Gr=new nt,Wr=new wn,Ui=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),pf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Wr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),df.multiplyMatrices(n,ir),Gr.matrixWorld=df,Gr.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,ml,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gc=new F,f0=new F,d0=new tt,ui=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new wn,p0=new ue(.5,.5),xo=new F,_r=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,m-g,T-_).normalize(),s[1].setComponents(c+a,d+u,m+g,T+_).normalize(),s[2].setComponents(c+o,d+f,m+x,T+v).normalize(),s[3].setComponents(c-o,d-f,m-x,T-v).normalize(),n)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,d-h,m-p,T-y).normalize();else if(s[4].setComponents(c-l,d-h,m-p,T-y).normalize(),t===Qn)s[5].setComponents(c+l,d+h,m+p,T+y).normalize();else if(t===cr)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=p0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new F,Go=new F,mf=new Ze,Xr=new Is,_o=new wn,Wc=new F,gf=new F,Ls=class extends Rt{constructor(e=new je,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vo.fromBufferAttribute(t,s-1),Go.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Go);e.setAttribute("lineDistance",new Re(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;mf.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=u.getX(x),_=u.getX(x+1),v=yo(this,e,Xr,l,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(d),m=yo(this,e,Xr,l,x,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=yo(this,e,Xr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=yo(this,e,Xr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),t.distanceSqToSegment(Vo,Go,Wc,gf)>n)return;Wc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var xf=new F,_f=new F,ia=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xf.distanceTo(_f);e.setAttribute("lineDistance",new Re(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ts=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new Ze,nh=new Is,vo=new wn,Mo=new F,Ds=class extends Rt{constructor(e=new je,t=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;yf.copy(s).invert(),nh.copy(e.ray).applyMatrix4(yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,x=d;g<x;g++){let p=c.getX(g);Mo.fromBufferAttribute(f,p),vf(Mo,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,x=d;g<x;g++)Mo.fromBufferAttribute(f,g),vf(Mo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vf(i,e,t,n,s,r,a){let o=nh.distanceSqToPoint(i);if(o<t){let l=new F;nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends Qt{constructor(e=[],t=ss,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pt=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Qt{constructor(e,t,n=si,s,r,a,o=Gt,l=Gt,c,u=pi,f=1){if(u!==pi&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends Fi{constructor(e,t=si,n=ss,s,r,a=Gt,o=Gt,l,c=pi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class i extends je{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function g(x,p,m,_,v,y,T,S,w,M,b){let E=y/w,A=T/M,P=y/2,U=T/2,B=S/2,L=w+1,I=M+1,N=0,k=0,H=new F;for(let Y=0;Y<I;Y++){let J=Y*A-U;for(let X=0;X<L;X++){let fe=X*E-P;H[x]=fe*_,H[p]=J*v,H[m]=B,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=S>0?1:-1,u.push(H.x,H.y,H.z),f.push(X/w),f.push(1-Y/M),N+=1}}for(let Y=0;Y<M;Y++)for(let J=0;J<w;J++){let X=h+J+L*Y,fe=h+J+L*(Y+1),ne=h+(J+1)+L*(Y+1),me=h+(J+1)+L*Y;l.push(X,fe,me),l.push(fe,ne,me),k+=6}o.addGroup(d,k,b),d+=k,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},vr=class i extends je{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,g=n*2+r,x=s+1,p=new F,m=new F;for(let _=0;_<=g;_++){let v=0,y=0,T=0,S=0;if(_<=n){let b=_/n,E=b*Math.PI/2;y=-u-e*Math.cos(E),T=e*Math.sin(E),S=-e*Math.cos(E),v=b*f}else if(_<=n+r){let b=(_-n)/r;y=-u+b*t,T=e,S=0,v=f+b*h}else{let b=(_-n-r)/n,E=b*Math.PI/2;y=u+e*Math.sin(E),T=e*Math.cos(E),S=e*Math.sin(E),v=f+h+b*f}let w=Math.max(0,Math.min(1,v/d)),M=0;_===0?M=.5/s:_===g&&(M=-.5/s);for(let b=0;b<=s;b++){let E=b/s,A=E*Math.PI*2,P=Math.sin(A),U=Math.cos(A);m.x=-T*U,m.y=y,m.z=T*P,o.push(m.x,m.y,m.z),p.set(-T*U,S,T*P),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+M,w)}if(_>0){let b=(_-1)*x;for(let E=0;E<s;E++){let A=b+E,P=b+E+1,U=_*x+E,B=_*x+E+1;a.push(A,P,U),a.push(P,B,U)}}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},oa=class i extends je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends je{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,x=[],p=n/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function _(){let y=new F,T=new F,S=0,w=(t-e)/n;for(let M=0;M<=r;M++){let b=[],E=M/r,A=E*(t-e)+e;for(let P=0;P<=s;P++){let U=P/s,B=U*l+o,L=Math.sin(B),I=Math.cos(B);T.x=A*L,T.y=-E*n+p,T.z=A*I,f.push(T.x,T.y,T.z),y.set(L,w,I).normalize(),h.push(y.x,y.y,y.z),d.push(U,1-E),b.push(g++)}x.push(b)}for(let M=0;M<s;M++)for(let b=0;b<r;b++){let E=x[b][M],A=x[b+1][M],P=x[b+1][M+1],U=x[b][M+1];(e>0||b!==0)&&(u.push(E,A,U),S+=3),(t>0||b!==r-1)&&(u.push(A,P,U),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let T=g,S=new ue,w=new F,M=0,b=y===!0?e:t,E=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*E,0),h.push(0,E,0),d.push(.5,.5),g++;let A=g;for(let P=0;P<=s;P++){let B=P/s*l+o,L=Math.cos(B),I=Math.sin(B);w.x=b*I,w.y=p*E,w.z=b*L,f.push(w.x,w.y,w.z),h.push(0,E,0),S.x=L*.5+.5,S.y=I*.5*E+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){let U=T+P,B=A+P;y===!0?u.push(B,B+1,U):u.push(B+1,B,U),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class i extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xo=class extends Mr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mf=new F,bf=new F,Xc=new Nh,qc=new Nh,Yc=new Nh,Lt=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(bf.subVectors(s[0],s[1]).add(s[0]),c=bf);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Xc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,x,p),qc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,x,p),Yc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),qc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Yc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function m0(i,e){let t=1-i;return t*t*e}function g0(i,e){return 2*(1-i)*i*e}function x0(i,e){return i*i*e}function Kr(i,e,t,n){return m0(i,e)+g0(i,t)+x0(i,n)}function _0(i,e){let t=1-i;return t*t*t*e}function y0(i,e){let t=1-i;return 3*t*t*i*e}function v0(i,e){return 3*(1-i)*i*i*e}function M0(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return _0(i,e)+y0(i,t)+v0(i,n)+M0(i,s)}var la=class extends Fn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Fn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Fn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends Fn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Fn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Fn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y),Kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Sf(o,l.x,c.x,u.x,f.x),Sf(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:Lt,CubicBezierCurve:la,CubicBezierCurve3:qo,EllipseCurve:Mr,LineCurve:ca,LineCurve3:br,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:fa}),Zo=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yo[s.type]().fromJSON(s))}return this}},da=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ha(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new la(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Mr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends da{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}};function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=xd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=A0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=i[h],g=i[h+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return pa(r,a,t,o,l,c,0),a}function xd(i,e,t,n,s){let r;if(s===B0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ef(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ef(a/n|0,i[a],i[a+1],r);return r&&Sr(r,r.next)&&(ga(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&L0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?E0(i,n,s,r):S0(i)){e.push(l.i,i.i,c.i),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=T0(Ns(i),e),pa(i,e,t,n,s,r,2)):a===2&&w0(i,e,t,n,s,r):pa(Ns(i),e,t,n,s,r,1);break}}}function S0(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&qr(s,o,r,l,a,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function E0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),g=Math.min(u,f,h),x=Math.max(o,l,c),p=Math.max(u,f,h),m=ih(d,g,e,t,n),_=ih(x,p,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&qr(o,u,l,f,c,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&qr(o,u,l,f,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&qr(o,u,l,f,c,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&qr(o,u,l,f,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sr(n,s)&&yd(n,t,t.next,s)&&ma(n,s)&&ma(s,n)&&(e.push(n.i,t.i,s.i),ga(t),ga(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function w0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&U0(a,o)){let l=vd(a,o);a=Ns(a,a.next),l=Ns(l,l.next),pa(a,e,t,n,s,r,0),pa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function A0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=xd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(N0(c))}s.sort(R0);for(let r=0;r<s.length;r++)t=C0(s[r],t);return t}function R0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function C0(i,e){let t=I0(i,e);if(!t)return e;let n=vd(t,i);return Ns(n,n.next),Ns(t,t.next)}function I0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_d(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ma(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&P0(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function P0(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function L0(i,e,t,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _d(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_d(i,e,t,n,s,r,a,o)}function U0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F0(i,e)&&(ma(i,e)&&ma(e,i)&&O0(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Sr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function yd(i,e,t,n){let s=So(Nt(i,e,t)),r=So(Nt(i,e,n)),a=So(Nt(t,n,i)),o=So(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&bo(i,t,e)||r===0&&bo(i,n,e)||a===0&&bo(t,i,n)||o===0&&bo(t,e,n))}function bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function F0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function O0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=sh(i.i,i.x,i.y),n=sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ef(i,e,t,n){let s=sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var rh=class{static triangulate(e,t,n=2){return b0(e,t,n)}},fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tf(e),wf(n,e);let a=e.length;t.forEach(Tf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wf(n,t[l]);let o=rh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends je{constructor(e=new On([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:k0,v,y=!1,T,S,w,M;if(m){v=m.getSpacedPoints(u),y=!0,h=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ee),S=new F,w=new F,M=new F}h||(p=0,d=0,g=0,x=0);let b=o.extractPoints(c),E=b.shape,A=b.holes;if(!fi.isClockWise(E)){E=E.reverse();for(let ee=0,ce=A.length;ee<ce;ee++){let se=A[ee];fi.isClockWise(se)&&(A[ee]=se.reverse())}}function U(ee){let se=10000000000000001e-36,Ee=ee[0];for(let Se=1;Se<=ee.length;Se++){let Ke=Se%ee.length,O=ee[Ke],Qe=O.x-Ee.x,Be=O.y-Ee.y,Je=Qe*Qe+Be*Be,de=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(Ee.x),Math.abs(Ee.y)),_t=se*de*de;if(Je<=_t){ee.splice(Ke,1),Se--;continue}Ee=O}}U(E),A.forEach(U);let B=A.length,L=E;for(let ee=0;ee<B;ee++){let ce=A[ee];E=E.concat(ce)}function I(ee,ce,se){return ce||Ye("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ce,se)}let N=E.length;function k(ee,ce,se){let Ee,Se,Ke,O=ee.x-ce.x,Qe=ee.y-ce.y,Be=se.x-ee.x,Je=se.y-ee.y,de=O*O+Qe*Qe,_t=O*Je-Qe*Be;if(Math.abs(_t)>Number.EPSILON){let D=Math.sqrt(de),R=Math.sqrt(Be*Be+Je*Je),G=ce.x-Qe/D,Q=ce.y+O/D,le=se.x-Je/R,pe=se.y+Be/R,ye=((le-G)*Je-(pe-Q)*Be)/(O*Je-Qe*Be);Ee=G+O*ye-ee.x,Se=Q+Qe*ye-ee.y;let j=Ee*Ee+Se*Se;if(j<=2)return new ue(Ee,Se);Ke=Math.sqrt(j/2)}else{let D=!1;O>Number.EPSILON?Be>Number.EPSILON&&(D=!0):O<-Number.EPSILON?Be<-Number.EPSILON&&(D=!0):Math.sign(Qe)===Math.sign(Je)&&(D=!0),D?(Ee=-Qe,Se=O,Ke=Math.sqrt(de)):(Ee=O,Se=Qe,Ke=Math.sqrt(de/2))}return new ue(Ee/Ke,Se/Ke)}let H=[];for(let ee=0,ce=L.length,se=ce-1,Ee=ee+1;ee<ce;ee++,se++,Ee++)se===ce&&(se=0),Ee===ce&&(Ee=0),H[ee]=k(L[ee],L[se],L[Ee]);let Y=[],J,X=H.concat();for(let ee=0,ce=B;ee<ce;ee++){let se=A[ee];J=[];for(let Ee=0,Se=se.length,Ke=Se-1,O=Ee+1;Ee<Se;Ee++,Ke++,O++)Ke===Se&&(Ke=0),O===Se&&(O=0),J[Ee]=k(se[Ee],se[Ke],se[O]);Y.push(J),X=X.concat(J)}let fe;if(p===0)fe=fi.triangulateShape(L,A);else{let ee=[],ce=[];for(let se=0;se<p;se++){let Ee=se/p,Se=d*Math.cos(Ee*Math.PI/2),Ke=g*Math.sin(Ee*Math.PI/2)+x;for(let O=0,Qe=L.length;O<Qe;O++){let Be=I(L[O],H[O],Ke);Ie(Be.x,Be.y,-Se),Ee===0&&ee.push(Be)}for(let O=0,Qe=B;O<Qe;O++){let Be=A[O];J=Y[O];let Je=[];for(let de=0,_t=Be.length;de<_t;de++){let D=I(Be[de],J[de],Ke);Ie(D.x,D.y,-Se),Ee===0&&Je.push(D)}Ee===0&&ce.push(Je)}}fe=fi.triangulateShape(ee,ce)}let ne=fe.length,me=g+x;for(let ee=0;ee<N;ee++){let ce=h?I(E[ee],X[ee],me):E[ee];y?(w.copy(T.normals[0]).multiplyScalar(ce.x),S.copy(T.binormals[0]).multiplyScalar(ce.y),M.copy(v[0]).add(w).add(S),Ie(M.x,M.y,M.z)):Ie(ce.x,ce.y,0)}for(let ee=1;ee<=u;ee++)for(let ce=0;ce<N;ce++){let se=h?I(E[ce],X[ce],me):E[ce];y?(w.copy(T.normals[ee]).multiplyScalar(se.x),S.copy(T.binormals[ee]).multiplyScalar(se.y),M.copy(v[ee]).add(w).add(S),Ie(M.x,M.y,M.z)):Ie(se.x,se.y,f/u*ee)}for(let ee=p-1;ee>=0;ee--){let ce=ee/p,se=d*Math.cos(ce*Math.PI/2),Ee=g*Math.sin(ce*Math.PI/2)+x;for(let Se=0,Ke=L.length;Se<Ke;Se++){let O=I(L[Se],H[Se],Ee);Ie(O.x,O.y,f+se)}for(let Se=0,Ke=A.length;Se<Ke;Se++){let O=A[Se];J=Y[Se];for(let Qe=0,Be=O.length;Qe<Be;Qe++){let Je=I(O[Qe],J[Qe],Ee);y?Ie(Je.x,Je.y+v[u-1].y,v[u-1].x+se):Ie(Je.x,Je.y,f+se)}}}K(),ae();function K(){let ee=s.length/3;if(h){let ce=0,se=N*ce;for(let Ee=0;Ee<ne;Ee++){let Se=fe[Ee];Fe(Se[2]+se,Se[1]+se,Se[0]+se)}ce=u+p*2,se=N*ce;for(let Ee=0;Ee<ne;Ee++){let Se=fe[Ee];Fe(Se[0]+se,Se[1]+se,Se[2]+se)}}else{for(let ce=0;ce<ne;ce++){let se=fe[ce];Fe(se[2],se[1],se[0])}for(let ce=0;ce<ne;ce++){let se=fe[ce];Fe(se[0]+N*u,se[1]+N*u,se[2]+N*u)}}n.addGroup(ee,s.length/3-ee,0)}function ae(){let ee=s.length/3,ce=0;re(L,ce),ce+=L.length;for(let se=0,Ee=A.length;se<Ee;se++){let Se=A[se];re(Se,ce),ce+=Se.length}n.addGroup(ee,s.length/3-ee,1)}function re(ee,ce){let se=ee.length;for(;--se>=0;){let Ee=se,Se=se-1;Se<0&&(Se=ee.length-1);for(let Ke=0,O=u+p*2;Ke<O;Ke++){let Qe=N*Ke,Be=N*(Ke+1),Je=ce+Ee+Qe,de=ce+Se+Qe,_t=ce+Se+Be,D=ce+Ee+Be;Ue(Je,de,_t,D)}}}function Ie(ee,ce,se){l.push(ee),l.push(ce),l.push(se)}function Fe(ee,ce,se){$e(ee),$e(ce),$e(se);let Ee=s.length/3,Se=_.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);ze(Se[0]),ze(Se[1]),ze(Se[2])}function Ue(ee,ce,se,Ee){$e(ee),$e(ce),$e(Ee),$e(ce),$e(se),$e(Ee);let Se=s.length/3,Ke=_.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);ze(Ke[0]),ze(Ke[1]),ze(Ke[3]),ze(Ke[1]),ze(Ke[2]),ze(Ke[3])}function $e(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ze(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yo[s.type]().fromJSON(s)),new i(n,e.options)}},k0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-f),new ue(h,1-g),new ue(x,1-m)]:[new ue(o,1-l),new ue(u,1-f),new ue(d,1-g),new ue(p,1-m)]}};function z0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xa=class i extends je{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new F,h=new ue,d=new F,g=new F,x=new F,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let v=n+_*u*s,y=Math.sin(v),T=Math.cos(v);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*T,a.push(f.x,f.y,f.z),h.x=_/t,h.y=S/(e.length-1),o.push(h.x,h.y);let w=l[3*S+0]*y,M=l[3*S+1],b=l[3*S+0]*T;c.push(w,M,b)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,T=y,S=y+e.length,w=y+e.length+1,M=y+1;r.push(T,S,M),r.push(w,M,S)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bi=class i extends je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let _=m*h-a;for(let v=0;v<c;v++){let y=v*f-r;g.push(y,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,y=_+c*(m+1),T=_+1+c*(m+1),S=_+1+c*m;d.push(v,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_a=class i extends je{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new F,g=new ue;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let _=m+p,v=_,y=_+n+1,T=_+n+2,S=_+1;o.push(v,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ya=class i extends je{constructor(e=new On([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,g=h.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];fi.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=fi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],v=_[0]+f,y=_[1]+f,T=_[2]+f;n.push(v,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return H0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function H0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Wt=class i extends je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,h=new F,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;f.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(S+y,1-v),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=u[m][_+1],y=u[m][_],T=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&d.push(v,y,S),(m!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bt=class i extends je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new F,d=new F,g=new F;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,v=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,_,y),l.push(_,v,y)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xt=class i extends je{constructor(e=new ua(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ue,u=new F,f=[],h=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),m()}function p(v){u=e.getPointAt(v/t,u);let y=a.normals[v],T=a.binormals[v];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,M=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+M*T.x,l.y=b*y.y+M*T.y,l.z=b*y.z+M*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let T=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),w=(s+1)*v+y,M=(s+1)*(v-1)+y;g.push(T,S,M),g.push(S,w,M)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Af(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Md={clone:zs,merge:gn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ko=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends Ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var va=class extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function X0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function bd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+_*a[c+T]+v*a[l+T]+y*a[f+T];return r}},Qo=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},el=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,h=u.outTangents;if(!f||!h){let x=(n-t)/(s-t),p=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let p=a[c+x],m=a[l+x],_=g*d+x*2,v=h[_],y=h[_+1],T=e*d+x*2,S=f[T],w=f[T+1],M=(n-t)/(s-t),b,E,A,P,U;for(let B=0;B<8;B++){b=M*M,E=b*M,A=1-M,P=A*A,U=P*A;let I=U*t+3*P*M*v+3*A*b*S+E*s-n;if(Math.abs(I)<1e-10)break;let N=3*P*(v-t)+6*A*M*(S-v)+3*b*(s-S);if(Math.abs(N)<1e-10)break;M=M-I/N,M=Math.max(0,Math.min(1,M))}r[x]=U*p+3*P*M*y+3*A*b*w+E*m}return r}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break;case jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ws;var ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ts;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="color";var xi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="number";var nl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},_i=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Cn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ts;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};yi.prototype.ValueTypeName="vector";var ba=class{constructor(e="",t=-1,n=[],s=id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Y0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=X0(l);l=Rf(l,1,u),c=Rf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Oe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ye("AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,g,x){if(d.length!==0){let p=[],m=[];bd(d,p,m,g),p.length!==0&&x.push(new f(h,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)d[h[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let _=0;_!==h[g].morphTargets.length;++_){let v=h[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new xi(".morphTargetInfluence["+x+"]",p,m))}l=d.length*a}else{let d=".bones["+t[f].name+"]";n(yi,d+".position",h,"pos",s),n(_i,d+".quaternion",h,"rot",s),n(yi,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function q0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Ma;case"quaternion":return _i;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Y0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q0(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var il=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new il,vi=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},Er=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Di[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,p=new ReadableStream({start(m){_();function _(){f.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,w=u.length;S<w;S++){let M=u[S];M.onProgress&&M.onProgress(T)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(p)}else throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{di.add(`file:${e}`,c);let u=Di[e];delete Di[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Di[e];if(u===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,sl=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=sr.get(a);f===void 0&&(f=[],sr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=hr("img");function l(){u(),t&&t(this);let f=sr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),di.remove(`image:${e}`);let h=sr.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Us=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,a=new sl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sa=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zc=new Ze,If=new F,Pf=new F,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===cr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},To=new F,wo=new Jt,hi=new F,Ta=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,wo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,wo,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(To,wo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,wo,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new F,Lf=new ue,Df=new ue,Kt=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Df),t.subVectors(Df,Lf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oh=class extends Ea{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wa=class extends Fs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lh=class extends Ea{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Os=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends Ea{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kc=new WeakMap,Aa=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Kc.has(a)===!0?(s&&s(Kc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),Kc.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=-90,ar=1,rl=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new Kt(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new Kt(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new Kt(rr,ar,e,t);o.layers=this.layers,this.add(o);let l=new Kt(rr,ar,e,t);l.layers=this.layers,this.add(l);let c=new Kt(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fh="\\[\\]\\.:\\/",Z0=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",K0="[^"+Fh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),j0=/(WCOD+)?/.source.replace("WCOD",K0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),em=new RegExp("^"+J0+j0+$0+Q0+"$"),tm=["material","materials","bones","map"],hh=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=em.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=hh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var uh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bh(i,e,t,n){let s=nm(n);switch(t){case Rh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case as:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Ch:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case El:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Na:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ua:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nm(i){switch(i){case In:case Eh:return{byteLength:1,components:1};case Ar:case Th:case bi:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case si:case fl:case kn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sm(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_m=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Im=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,jm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,e1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,d1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,p1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,v1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:ym,clipping_planes_fragment:vm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:wm,color_vertex:Am,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Pm,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Um,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:km,envmap_pars_vertex:zm,envmap_physical_pars_fragment:jm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:$m,lights_toon_pars_fragment:Qm,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:yg,morphnormal_vertex:vg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Sg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:wg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Kg,specularmap_pars_fragment:Jg,tonemapping_fragment:jg,tonemapping_pars_fragment:$g,transmission_fragment:Qg,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:a1,backgroundCube_vert:o1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:_1,meshbasic_vert:y1,meshbasic_frag:v1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:S1,meshmatcap_frag:E1,meshnormal_vert:T1,meshnormal_frag:w1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:L1,points_vert:D1,points_frag:N1,shadow_vert:U1,shadow_frag:F1,sprite_vert:O1,sprite_frag:B1},Te={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ei={basic:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:gn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:gn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new be(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:gn([Te.points,Te.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:gn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:gn([Te.common,Te.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:gn([Te.sprite,Te.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:gn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:gn([Te.lights,Te.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ei.physical={uniforms:gn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var jl={r:0,b:0,g:0},k1=new Ze,Yd=new tt;Yd.set(-1,0,0,0,1,0,0,0,1);function z1(i,e,t,n,s,r){let a=new be(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=e.get(v,y)}return v}function g(_){let v=!1,y=d(_);y===null?p(a,o):y&&y.isColor&&(p(y,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=d(v);y&&(y.isCubeTexture||y.mapping===Ca)?(c===void 0&&(c=new nt(new Rn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:zs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nt(new Bi(2,2),new Bn({name:"BackgroundMaterial",uniforms:zs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(jl,Uh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:x,dispose:m}}function H1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(A,P,U,B,L){let I=!1,N=f(A,B,U,P);r!==N&&(r=N,c(r.object)),I=d(A,B,U,L),I&&g(A,B,U,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(A,P,U,B),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,P,U,B){let L=B.wireframe===!0,I=n[P.id];I===void 0&&(I={},n[P.id]=I);let N=A.isInstancedMesh===!0?A.id:0,k=I[N];k===void 0&&(k={},I[N]=k);let H=k[U.id];H===void 0&&(H={},k[U.id]=H);let Y=H[L];return Y===void 0&&(Y=h(l()),H[L]=Y),Y}function h(A){let P=[],U=[],B=[];for(let L=0;L<t;L++)P[L]=0,U[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:A,attributes:{},index:null}}function d(A,P,U,B){let L=r.attributes,I=P.attributes,N=0,k=U.getAttributes();for(let H in k)if(k[H].location>=0){let J=L[H],X=I[H];if(X===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),J===void 0||J.attribute!==X||X&&J.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function g(A,P,U,B){let L={},I=P.attributes,N=0,k=U.getAttributes();for(let H in k)if(k[H].location>=0){let J=I[H];J===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(J=A.instanceColor));let X={};X.attribute=J,J&&J.data&&(X.data=J.data),L[H]=X,N++}r.attributes=L,r.attributesNum=N,r.index=B}function x(){let A=r.newAttributes;for(let P=0,U=A.length;P<U;P++)A[P]=0}function p(A){m(A,0)}function m(A,P){let U=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;U[A]=1,B[A]===0&&(i.enableVertexAttribArray(A),B[A]=1),L[A]!==P&&(i.vertexAttribDivisor(A,P),L[A]=P)}function _(){let A=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==A[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(A,P,U,B,L,I,N){N===!0?i.vertexAttribIPointer(A,P,U,L,I):i.vertexAttribPointer(A,P,U,B,L,I)}function y(A,P,U,B){x();let L=B.attributes,I=U.getAttributes(),N=P.defaultAttributeValues;for(let k in I){let H=I[k];if(H.location>=0){let Y=L[k];if(Y===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let J=Y.normalized,X=Y.itemSize,fe=e.get(Y);if(fe===void 0)continue;let ne=fe.buffer,me=fe.type,K=fe.bytesPerElement,ae=me===i.INT||me===i.UNSIGNED_INT||Y.gpuType===fl;if(Y.isInterleavedBufferAttribute){let re=Y.data,Ie=re.stride,Fe=Y.offset;if(re.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue,re.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)p(H.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ue=0;Ue<H.locationSize;Ue++)v(H.location+Ue,X/H.locationSize,me,J,Ie*K,(Fe+X/H.locationSize*Ue)*K,ae)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)m(H.location+re,Y.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<H.locationSize;re++)p(H.location+re);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let re=0;re<H.locationSize;re++)v(H.location+re,X/H.locationSize,me,J,X*K,X/H.locationSize*re*K,ae)}}else if(N!==void 0){let J=N[k];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(H.location,J);break;case 3:i.vertexAttrib3fv(H.location,J);break;case 4:i.vertexAttrib4fv(H.location,J);break;default:i.vertexAttrib1fv(H.location,J)}}}}_()}function T(){b();for(let A in n){let P=n[A];for(let U in P){let B=P[U];for(let L in B){let I=B[L];for(let N in I)u(I[N].object),delete I[N];delete B[L]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let U in P){let B=P[U];for(let L in B){let I=B[L];for(let N in I)u(I[N].object),delete I[N];delete B[L]}}delete n[A.id]}function w(A){for(let P in n){let U=n[P];for(let B in U){let L=U[B];if(L[A.id]===void 0)continue;let I=L[A.id];for(let N in I)u(I[N].object),delete I[N];delete L[A.id]}}}function M(A){for(let P in n){let U=n[P],B=A.isInstancedMesh===!0?A.id:0,L=U[B];if(L!==void 0){for(let I in L){let N=L[I];for(let k in N)u(N[k].object),delete N[k];delete L[I]}delete U[B],Object.keys(U).length===0&&delete n[P]}}}function b(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function V1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==zn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let M=w===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==In&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==kn&&!M)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:T,samples:S}}function W1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ui,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:n,v=_*4,y=m.clippingState||null;l.value=y,y=u(g,h,v,d);for(let T=0;T!==v;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var os=4,Ed=[.125,.215,.35,.446,.526,.582],Hs=20,X1=256,Ba=new ns,Td=new be,kh=null,zh=0,Hh=0,Vh=!1,q1=new F,Lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=q1}=r;kh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kh,zh,Hh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:bi,format:zn,colorSpace:yn,depthBuffer:!1},s=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Y1(r)),this._blurMaterial=K1(r,e,t),this._ggxMaterial=Z1(r,e,t)}return s}_compileMaterial(e){let t=new nt(new je,e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Td),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nt(new Rn,new An({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,m=!0):(p.color.copy(Td),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Ir(s,y*T,v>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}f.toneMapping=d,f.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ss||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ba)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,d=f*h,{_lodMax:g}=this,x=this._sizeLods[n],p=3*x*(n>g-os?n-g+os:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,Ir(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(o,Ba),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Ir(e,p,m,3*x,2*x),s.setRenderTarget(e),s.render(o,Ba)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ye("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Hs;p>Hs&&Oe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hs}`);let m=[],_=0;for(let w=0;w<Hs;++w){let M=w/x,b=Math.exp(-M*M/2);m.push(b),w===0?_+=b:w<p&&(_+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let y=this._sizeLods[s],T=3*y*(s>v-os?s-v+os:0),S=4*(this._cubeSize-y);Ir(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(f,Ba)}};function Y1(i){let e=[],t=[],n=[],s=i,r=i-os+1+Ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=Ed[a-i+os-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),v=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,M=S>2?0:-1,b=[w,M,0,w+2/3,M,0,w+2/3,M+1,0,w,M,0,w+2/3,M+1,0,w,M+1,0];_.set(b,x*g*S),v.set(h,p*g*S);let E=[S,S,S,S,S,S];y.set(E,m*g*S)}let T=new je;T.setAttribute("position",new gt(_,x)),T.setAttribute("uv",new gt(v,p)),T.setAttribute("faceIndex",new gt(y,m)),n.push(new nt(T,null)),s>os&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function wd(i,e,t){let n=new Nn(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z1(i,e,t){return new Bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:X1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function K1(i,e,t){let n=new Float32Array(Hs),s=new F(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ad(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Rd(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ql=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Rn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Ut),new rl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function J1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===cl||d===hl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ql(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,g=d===cl||d===hl,x=d===ss||d===Bs;if(g||x){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Lr(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Lr(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===cl?h.mapping=ss:d===hl&&(h.mapping=Bs),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function j1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bo("WebGLRenderer: "+n+" extension not supported."),s}}}function $1(i,e,t,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],w=_[v+2];h.push(T,S,S,w,w,T)}}else{let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,w=v+2;h.push(T,S,S,w,w,T)}}let p=new(g.count>=65535?ta:Cs)(h,1);p.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Q1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*f),w=new Qr(S,y,T,f);w.type=kn,w.needsUpdate=!0;let M=v*4;for(let E=0;E<f;E++){let A=p[E],P=m[E],U=_[E],B=y*T*4*E;for(let L=0;L<A.count;L++){let I=L*M;d===!0&&(s.fromBufferAttribute(A,L),S[B+I+0]=s.x,S[B+I+1]=s.y,S[B+I+2]=s.z,S[B+I+3]=0),g===!0&&(s.fromBufferAttribute(P,L),S[B+I+4]=s.x,S[B+I+5]=s.y,S[B+I+6]=s.z,S[B+I+7]=0),x===!0&&(s.fromBufferAttribute(U,L),S[B+I+8]=s.x,S[B+I+9]=s.y,S[B+I+10]=s.z,S[B+I+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new ue(y,T)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function nx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ix={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function sx(i,e,t,n,s){let r=new Nn(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Fi(e,t):void 0}),a=new Nn(e,t,{type:bi,depthBuffer:!1,stencilBuffer:!1}),o=new je;o.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Re([0,2,0,0,2,0],2));let l=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new nt(o,l),u=new ns(-1,1,1,-1,0,1),f=null,h=null,d=!1,g,x=null,p=[],m=!1;this.setSize=function(_,v){r.setSize(_,v),a.setSize(_,v);for(let y=0;y<p.length;y++){let T=p[y];T.setSize&&T.setSize(_,v)}},this.setEffects=function(_){p=_,m=p.length>0&&p[0].isRenderPass===!0;let v=r.width,y=r.height;for(let T=0;T<p.length;T++){let S=p[T];S.setSize&&S.setSize(v,y)}},this.begin=function(_,v){if(d||_.toneMapping===ni&&p.length===0)return!1;if(x=v,v!==null){let y=v.width,T=v.height;(r.width!==y||r.height!==T)&&this.setSize(y,T)}return m===!1&&_.setRenderTarget(r),g=_.toneMapping,_.toneMapping=ni,!0},this.hasRenderPass=function(){return m},this.end=function(_,v){_.toneMapping=g,d=!0;let y=r,T=a;for(let S=0;S<p.length;S++){let w=p[S];if(w.enabled!==!1&&(w.render(_,T,y,v),w.needsSwap!==!1)){let M=y;y=T,T=M}}if(f!==_.outputColorSpace||h!==_.toneMapping){f=_.outputColorSpace,h=_.toneMapping,l.defines={},ht.getTransfer(f)===yt&&(l.defines.SRGB_TRANSFER="");let S=ix[h];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(x),_.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Zd=new Qt,Xh=new Fi(1,1),Kd=new Qr,Jd=new Ho,jd=new ra,Cd=[],Id=[],Pd=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),tn(t,n)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),tn(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),tn(t,n)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=t.isReversedDepthBuffer()?Jl:Kl,r=Xh):r=Zd,t.setTexture2D(e||r,s)}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jd,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jd,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function Ex(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function wx(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Rx(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cx(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ix(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Px(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Dx(i,e){i.uniform2iv(this.addr,e)}function Nx(i,e){i.uniform3iv(this.addr,e)}function Ux(i,e){i.uniform4iv(this.addr,e)}function Fx(i,e){i.uniform1uiv(this.addr,e)}function Ox(i,e){i.uniform2uiv(this.addr,e)}function Bx(i,e){i.uniform3uiv(this.addr,e)}function kx(i,e){i.uniform4uiv(this.addr,e)}function zx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xh:a=Zd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jd,r[a])}function Vx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jd,r[a])}function Gx(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function Wx(i){switch(i){case 5126:return Tx;case 35664:return wx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}var qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}},Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function Xx(i,e,t){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(t,c===void 0?new qh(o,i,e):new Yh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Zh(o),Nd(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Xx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qx=37297,Yx=0;function Zx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fd=new tt;function Kx(i){ht._getMatrix(Fd,ht.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),o)}else return r}function Jx(i,e){let t=Kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var jx={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[yh]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[vh]:"Custom"};function $x(i,e){let t=jx[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new F;function Qx(){ht.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function t_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function za(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(i_,r_)}var s_=new Map;function r_(i,e){let t=lt[e];if(t===void 0){let n=s_.get(e);if(n!==void 0)t=lt[n],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kh(t)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(i){return i.replace(a_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var l_={[Ra]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function c_(i){return l_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[ss]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[Ca]:"ENVMAP_TYPE_CUBE_UV"};function u_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":h_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var f_={[Bs]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[ll]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c_(t),c=u_(t),u=d_(t),f=m_(t),h=g_(t),d=e_(t),g=t_(r),x=s.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),m.length>0&&(m+=`
`)):(p=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?lt.tonemapping_pars_fragment:"",t.toneMapping!==ni?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),a=Kh(a),a=Bd(a,t),a=kd(a,t),o=Kh(o),o=Bd(o,t),o=kd(o,t),a=zd(a),o=zd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+p+a,y=_+m+o,T=Ud(s,s.VERTEX_SHADER,v),S=Ud(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(S)||"",L=P.trim(),I=U.trim(),N=B.trim(),k=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let Y=Od(s,T,"vertex"),J=Od(s,S,"fragment");Ye("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+Y+`
`+J)}else L!==""?Oe("WebGLProgram: Program Info Log:",L):(I===""||N==="")&&(H=!1);H&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:I,prefix:p},fragmentShader:{log:N,prefix:m}})}s.deleteShader(T),s.deleteShader(S),M=new Pr(s,x),b=n_(s,x)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,qx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var __=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}};function y_(i){return i===as||i===Na||i===Ua}function v_(i,e,t,n,s,r){let a=new ea,o=new Jh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,b,E,A,P,U){let B=A.fog,L=P.geometry,I=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||I,N),H=k&&k.mapping===Ca?k.image.height:null,Y=d[M.type];M.precision!==null&&(h=n.getMaxPrecision(M.precision),h!==M.precision&&Oe("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=J!==void 0?J.length:0,fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let ne,me,K,ae;if(Y){let it=Ei[Y];ne=it.vertexShader,me=it.fragmentShader}else ne=M.vertexShader,me=M.fragmentShader,o.update(M),K=o.getVertexShaderID(M),ae=o.getFragmentShaderID(M);let re=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,$e=!!M.map,ze=!!M.matcap,ee=!!k,ce=!!M.aoMap,se=!!M.lightMap,Ee=!!M.bumpMap,Se=!!M.normalMap,Ke=!!M.displacementMap,O=!!M.emissiveMap,Qe=!!M.metalnessMap,Be=!!M.roughnessMap,Je=M.anisotropy>0,de=M.clearcoat>0,_t=M.dispersion>0,D=M.iridescence>0,R=M.sheen>0,G=M.transmission>0,Q=Je&&!!M.anisotropyMap,le=de&&!!M.clearcoatMap,pe=de&&!!M.clearcoatNormalMap,ye=de&&!!M.clearcoatRoughnessMap,j=D&&!!M.iridescenceMap,ie=D&&!!M.iridescenceThicknessMap,Ce=R&&!!M.sheenColorMap,De=R&&!!M.sheenRoughnessMap,ve=!!M.specularMap,ge=!!M.specularColorMap,et=!!M.specularIntensityMap,rt=G&&!!M.transmissionMap,mt=G&&!!M.thicknessMap,z=!!M.gradientMap,xe=!!M.alphaMap,$=M.alphaTest>0,Pe=!!M.alphaHash,Me=!!M.extensions,he=ni;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(he=i.toneMapping);let He={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:ne,fragmentShader:me,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:ze,envMap:ee,envMapMode:ee&&k.mapping,envMapCubeUVHeight:H,aoMap:ce,lightMap:se,bumpMap:Ee,normalMap:Se,displacementMap:Ke,emissiveMap:O,normalMapObjectSpace:Se&&M.normalMapType===rd,normalMapTangentSpace:Se&&M.normalMapType===Oa,packedNormalMap:Se&&M.normalMapType===Oa&&y_(M.normalMap.format),metalnessMap:Qe,roughnessMap:Be,anisotropy:Je,anisotropyMap:Q,clearcoat:de,clearcoatMap:le,clearcoatNormalMap:pe,clearcoatRoughnessMap:ye,dispersion:_t,iridescence:D,iridescenceMap:j,iridescenceThicknessMap:ie,sheen:R,sheenColorMap:Ce,sheenRoughnessMap:De,specularMap:ve,specularColorMap:ge,specularIntensityMap:et,transmission:G,transmissionMap:rt,thicknessMap:mt,gradientMap:z,opaque:M.transparent===!1&&M.blending===Ss&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:$,alphaHash:Pe,combine:M.combine,mapUv:$e&&g(M.map.channel),aoMapUv:ce&&g(M.aoMap.channel),lightMapUv:se&&g(M.lightMap.channel),bumpMapUv:Ee&&g(M.bumpMap.channel),normalMapUv:Se&&g(M.normalMap.channel),displacementMapUv:Ke&&g(M.displacementMap.channel),emissiveMapUv:O&&g(M.emissiveMap.channel),metalnessMapUv:Qe&&g(M.metalnessMap.channel),roughnessMapUv:Be&&g(M.roughnessMap.channel),anisotropyMapUv:Q&&g(M.anisotropyMap.channel),clearcoatMapUv:le&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&g(M.sheenRoughnessMap.channel),specularMapUv:ve&&g(M.specularMap.channel),specularColorMapUv:ge&&g(M.specularColorMap.channel),specularIntensityMapUv:et&&g(M.specularIntensityMap.channel),transmissionMapUv:rt&&g(M.transmissionMap.channel),thicknessMapUv:mt&&g(M.thicknessMap.channel),alphaMapUv:xe&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Se||Je),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&($e||xe),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&Se===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ie,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:O&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qe,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(m(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),M.push(a.mask)}function v(M){let b=d[M.type],E;if(b){let A=Ei[b];E=Md.clone(A.uniforms)}else E=M.uniforms;return E}function y(M,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new x_(i,b,M,s),c.push(E),u.set(b,E)),E}function T(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:w}}function M_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,x,p,m){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=g,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=p,_.group=m),e++,_}function l(h,d,g,x,p,m){let _=o(h,d,g,x,p,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(h,d,g,x,p,m){let _=o(h,d,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||b_),n.length>1&&n.sort(d||Vd),s.length>1&&s.sort(d||Vd)}function f(){for(let h=e,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function S_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gd,i.set(n,[a])):s>=r.length?(a=new Gd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new be};break;case"SpotLight":t={position:new F,direction:new F,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function T_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w_=0;function A_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R_(i){let e=new E_,t=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ze,a=new Ze;function o(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,v=0,y=0,T=0,S=0,w=0;c.sort(A_);for(let b=0,E=c.length;b<E;b++){let A=c[b],P=A.color,U=A.intensity,B=A.distance,L=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===as?L=A.shadow.map.texture:L=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=P.r*U,f+=P.g*U,h+=P.b*U;else if(A.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(A.sh.coefficients[I],U);w++}else if(A.isDirectionalLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,k=t.get(A);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=A.shadow.matrix,_++}n.directional[d]=I,d++}else if(A.isSpotLight){let I=e.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(P).multiplyScalar(U),I.distance=B,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,n.spot[x]=I;let N=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,N.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[x]=N.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=L,y++}x++}else if(A.isRectAreaLight){let I=e.get(A);I.color.copy(P).multiplyScalar(U),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=I,p++}else if(A.isPointLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let N=A.shadow,k=t.get(A);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,k.shadowCameraNear=N.camera.near,k.shadowCameraFar=N.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=I,g++}else if(A.isHemisphereLight){let I=e.get(A);I.skyColor.copy(A.color).multiplyScalar(U),I.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[m]=I,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let M=n.hash;(M.directionalLength!==d||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==p||M.hemiLength!==m||M.numDirectionalShadows!==_||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==T||M.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,M.directionalLength=d,M.pointLength=g,M.spotLength=x,M.rectAreaLength=p,M.hemiLength=m,M.numDirectionalShadows=_,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=T,M.numLightProbes=w,n.version=w_++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Wd(i){let e=new R_(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function C_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wd(i),e.set(s,[o])):r>=a.length?(o=new Wd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,L_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],D_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Xd=new Ze,ka=new F,Wh=new F;function N_(i,e,t){let n=new _r,s=new ue,r=new ue,a=new xt,o=new Jo,l=new jo,c={},u=t.maxTextureSize,f={[ei]:hn,[hn]:ei,[qe]:qe},h=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:I_,fragmentShader:P_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let m=this.type;this.render=function(S,w,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ol&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ra);let b=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Mi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==this.type;U&&w.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(L=>L.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,L=S.length;B<L;B++){let I=S[B],N=I.shadow;if(N===void 0){Oe("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Tr){if(I.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Nn(s.x,s.y,{format:as,type:bi,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new Fi(s.x,s.y,kn),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=pi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Gt,N.map.depthTexture.magFilter=Gt}else I.isPointLight?(N.map=new Ql(s.x),N.map.depthTexture=new Wo(s.x,si)):(N.map=new Nn(s.x,s.y),N.map.depthTexture=new Fi(s.x,s.y,si)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=pi,this.type===Ra?(N.map.depthTexture.compareFunction=H?Jl:Kl,N.map.depthTexture.minFilter=Ut,N.map.depthTexture.magFilter=Ut):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Gt,N.map.depthTexture.magFilter=Gt);N.camera.updateProjectionMatrix()}let Y=N.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<Y;J++){if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,J),i.clear();else{J===0&&(i.setRenderTarget(N.map),i.clear());let X=N.getViewport(J);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a)}if(I.isPointLight){let X=N.camera,fe=N.matrix,ne=I.distance||X.far;ne!==X.far&&(X.far=ne,X.updateProjectionMatrix()),ka.setFromMatrixPosition(I.matrixWorld),X.position.copy(ka),Wh.copy(X.position),Wh.add(L_[J]),X.up.copy(D_[J]),X.lookAt(Wh),X.updateMatrixWorld(),fe.makeTranslation(-ka.x,-ka.y,-ka.z),Xd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Xd,X.coordinateSystem,X.reversedDepth)}else N.updateMatrices(I);n=N.getFrustum(),y(w,M,N.camera,I,this.type)}N.isPointLightShadow!==!0&&this.type===Tr&&_(N,M),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,E,A)};function _(S,w){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(s.x,s.y,{format:as,type:bi})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,M,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,M,d,x,null)}function v(S,w,M,b){let E=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)E=A;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=E.uuid,U=w.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let L=B[U];L===void 0&&(L=E.clone(),B[U]=L,w.addEventListener("dispose",T)),E=L}if(E.visible=w.visible,E.wireframe=w.wireframe,b===Tr?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=M}return E}function y(S,w,M,b,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Tr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let L=U.groups;for(let I=0,N=L.length;I<N;I++){let k=L[I],H=B[k.materialIndex];if(H&&H.visible){let Y=v(S,H,b,E);S.onBeforeShadow(i,S,w,M,U,Y,k),i.renderBufferDirect(M,null,U,Y,S,k),S.onAfterShadow(i,S,w,M,U,Y,k)}}}else if(B.visible){let L=v(S,B,b,E);S.onBeforeShadow(i,S,w,M,U,L,null),i.renderBufferDirect(M,null,U,L,S,null),S.onAfterShadow(i,S,w,M,U,L,null)}}let P=S.children;for(let U=0,B=P.length;U<B;U++)y(P[U],w,M,b,E)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let b=c[M],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function U_(i,e){function t(){let z=!1,xe=new xt,$=null,Pe=new xt(0,0,0,0);return{setMask:function(Me){$!==Me&&!z&&(i.colorMask(Me,Me,Me,Me),$=Me)},setLocked:function(Me){z=Me},setClear:function(Me,he,He,it,zt){zt===!0&&(Me*=it,he*=it,He*=it),xe.set(Me,he,He,it),Pe.equals(xe)===!1&&(i.clearColor(Me,he,He,it),Pe.copy(xe))},reset:function(){z=!1,$=null,Pe.set(-1,0,0,0)}}}function n(){let z=!1,xe=!1,$=null,Pe=null,Me=null;return{setReversed:function(he){if(xe!==he){let He=e.get("EXT_clip_control");he?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let it=Me;Me=null,this.setClear(it)}},getReversed:function(){return xe},setTest:function(he){he?re(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(he){$!==he&&!z&&(i.depthMask(he),$=he)},setFunc:function(he){if(xe&&(he=md[he]),Pe!==he){switch(he){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=he}},setLocked:function(he){z=he},setClear:function(he){Me!==he&&(Me=he,xe&&(he=1-he),i.clearDepth(he))},reset:function(){z=!1,$=null,Pe=null,Me=null,xe=!1}}}function s(){let z=!1,xe=null,$=null,Pe=null,Me=null,he=null,He=null,it=null,zt=null;return{setTest:function(bt){z||(bt?re(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!z&&(i.stencilMask(bt),xe=bt)},setFunc:function(bt,Ai,li){($!==bt||Pe!==Ai||Me!==li)&&(i.stencilFunc(bt,Ai,li),$=bt,Pe=Ai,Me=li)},setOp:function(bt,Ai,li){(he!==bt||He!==Ai||it!==li)&&(i.stencilOp(bt,Ai,li),he=bt,He=Ai,it=li)},setLocked:function(bt){z=bt},setClear:function(bt){zt!==bt&&(i.clearStencil(bt),zt=bt)},reset:function(){z=!1,xe=null,$=null,Pe=null,Me=null,he=null,He=null,it=null,zt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,v=null,y=null,T=null,S=null,w=null,M=new be(0,0,0),b=0,E=!1,A=null,P=null,U=null,B=null,L=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=k>=2);let Y=null,J={},X=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ne=new xt().fromArray(X),me=new xt().fromArray(fe);function K(z,xe,$,Pe){let Me=new Uint8Array(4),he=i.createTexture();i.bindTexture(z,he),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<$;He++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(xe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return he}let ae={};ae[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Es),Ee(!1),Se(fh),re(i.CULL_FACE),ce(Mi);function re(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Ie(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Fe(z,xe){return h[z]!==xe?(i.bindFramebuffer(z,xe),h[z]=xe,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ue(z,xe){let $=g,Pe=!1;if(z){$=d.get(xe),$===void 0&&($=[],d.set(xe,$));let Me=z.textures;if($.length!==Me.length||$[0]!==i.COLOR_ATTACHMENT0){for(let he=0,He=Me.length;he<He;he++)$[he]=i.COLOR_ATTACHMENT0+he;$.length=Me.length,Pe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers($)}function $e(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let ze={[Qi]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};ze[kf]=i.MIN,ze[zf]=i.MAX;let ee={[Hf]:i.ZERO,[Vf]:i.ONE,[Gf]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,xe,$,Pe,Me,he,He,it,zt,bt){if(z===Mi){p===!0&&(Ie(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),z!==Ff){if(z!==m||bt!==E){if((_!==Qi||T!==Qi)&&(i.blendEquation(i.FUNC_ADD),_=Qi,T=Qi),bt)switch(z){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",z);break}else switch(z){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",z);break}v=null,y=null,S=null,w=null,M.set(0,0,0),b=0,m=z,E=bt}return}Me=Me||xe,he=he||$,He=He||Pe,(xe!==_||Me!==T)&&(i.blendEquationSeparate(ze[xe],ze[Me]),_=xe,T=Me),($!==v||Pe!==y||he!==S||He!==w)&&(i.blendFuncSeparate(ee[$],ee[Pe],ee[he],ee[He]),v=$,y=Pe,S=he,w=He),(it.equals(M)===!1||zt!==b)&&(i.blendColor(it.r,it.g,it.b,zt),M.copy(it),b=zt),m=z,E=!1}function se(z,xe){z.side===qe?Ie(i.CULL_FACE):re(i.CULL_FACE);let $=z.side===hn;xe&&($=!$),Ee($),z.blending===Ss&&z.transparent===!1?ce(Mi):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Pe=z.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(z){A!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),A=z)}function Se(z){z!==Nf?(re(i.CULL_FACE),z!==P&&(z===fh?i.cullFace(i.BACK):z===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),P=z}function Ke(z){z!==U&&(N&&i.lineWidth(z),U=z)}function O(z,xe,$){z?(re(i.POLYGON_OFFSET_FILL),(B!==xe||L!==$)&&(B=xe,L=$,a.getReversed()&&(xe=-xe),i.polygonOffset(xe,$))):Ie(i.POLYGON_OFFSET_FILL)}function Qe(z){z?re(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function Be(z){z===void 0&&(z=i.TEXTURE0+I-1),Y!==z&&(i.activeTexture(z),Y=z)}function Je(z,xe,$){$===void 0&&(Y===null?$=i.TEXTURE0+I-1:$=Y);let Pe=J[$];Pe===void 0&&(Pe={type:void 0,texture:void 0},J[$]=Pe),(Pe.type!==z||Pe.texture!==xe)&&(Y!==$&&(i.activeTexture($),Y=$),i.bindTexture(z,xe||ae[z]),Pe.type=z,Pe.texture=xe)}function de(){let z=J[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function R(){try{i.texSubImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function G(){try{i.texSubImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function pe(){try{i.texStorage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function ye(){try{i.texStorage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function j(){try{i.texImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function ie(){try{i.texImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function Ce(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function De(z,xe){f[z]!==xe&&(i.pixelStorei(z,xe),f[z]=xe)}function ve(z){ne.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ne.copy(z))}function ge(z){me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function et(z,xe){let $=c.get(xe);$===void 0&&($=new WeakMap,c.set(xe,$));let Pe=$.get(z);Pe===void 0&&(Pe=i.getUniformBlockIndex(xe,z.name),$.set(z,Pe))}function rt(z,xe){let Pe=c.get(xe).get(z);l.get(xe)!==Pe&&(i.uniformBlockBinding(xe,Pe,z.__bindingPointIndex),l.set(xe,Pe))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,J={},h={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,v=null,y=null,T=null,S=null,w=null,M=new be(0,0,0),b=0,E=!1,A=null,P=null,U=null,B=null,L=null,ne.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ie,bindFramebuffer:Fe,drawBuffers:Ue,useProgram:$e,setBlending:ce,setMaterial:se,setFlipSided:Ee,setCullFace:Se,setLineWidth:Ke,setPolygonOffset:O,setScissorTest:Qe,activeTexture:Be,bindTexture:Je,unbindTexture:de,compressedTexImage2D:_t,compressedTexImage3D:D,texImage2D:j,texImage3D:ie,pixelStorei:De,getParameter:Ce,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:pe,texStorage3D:ye,texSubImage2D:R,texSubImage3D:G,compressedTexSubImage2D:Q,compressedTexSubImage3D:le,scissor:ve,viewport:ge,reset:mt}}function F_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,f=new Set,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,R){return g?new OffscreenCanvas(D,R):hr("canvas")}function p(D,R,G){let Q=1,le=_t(D);if((le.width>G||le.height>G)&&(Q=G/Math.max(le.width,le.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pe=Math.floor(Q*le.width),ye=Math.floor(Q*le.height);h===void 0&&(h=x(pe,ye));let j=R?x(pe,ye):h;return j.width=pe,j.height=ye,j.getContext("2d").drawImage(D,0,0,pe,ye),Oe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+pe+"x"+ye+")."),j}else return"data"in D&&Oe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function m(D){return D.generateMipmaps}function _(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,R,G,Q,le,pe=!1){if(D!==null){if(i[D]!==void 0)return i[D];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ye;Q&&(ye=e.get("EXT_texture_norm16"),ye||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=R;if(R===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),G===i.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),R===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),G===i.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),R===i.RGB&&(G===i.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),G===i.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),R===i.RGBA){let ie=pe?jr:ht.getTransfer(le);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=ie===yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),G===i.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function T(D,R){let G;return D?R===null||R===si||R===Rr?G=i.DEPTH24_STENCIL8:R===kn?G=i.DEPTH32F_STENCIL8:R===Ar&&(G=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===si||R===Rr?G=i.DEPTH_COMPONENT24:R===kn?G=i.DEPTH_COMPONENT32F:R===Ar&&(G=i.DEPTH_COMPONENT16),G}function S(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Gt&&D.minFilter!==Ut?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){let R=D.target;R.removeEventListener("dispose",w),b(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function M(D){let R=D.target;R.removeEventListener("dispose",M),A(R)}function b(D){let R=n.get(D);if(R.__webglInit===void 0)return;let G=D.source,Q=d.get(G);if(Q){let le=Q[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(D),Object.keys(Q).length===0&&d.delete(G)}n.remove(D)}function E(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let G=D.source,Q=d.get(G);delete Q[R.__cacheKey],a.memory.textures--}function A(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let le=0;le<R.__webglFramebuffer[Q].length;le++)i.deleteFramebuffer(R.__webglFramebuffer[Q][le]);else i.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)i.deleteFramebuffer(R.__webglFramebuffer[Q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=D.textures;for(let Q=0,le=G.length;Q<le;Q++){let pe=n.get(G[Q]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(D)}let P=0;function U(){P=0}function B(){return P}function L(D){P=D}function I(){let D=P;return D>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function N(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function k(D,R){let G=n.get(D);if(D.isVideoTexture&&Je(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let Q=D.image;if(Q===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function H(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Ie(G,D,R);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function Y(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Ie(G,D,R);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function J(D,R){let G=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){Fe(G,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}let X={[ln]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},fe={[Gt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},ne={[ad]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[Kl]:i.LEQUAL,[ld]:i.EQUAL,[Jl]:i.GEQUAL,[cd]:i.GREATER,[hd]:i.NOTEQUAL};function me(D,R){if(R.type===kn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ut||R.magFilter===wr||R.magFilter===ks||R.magFilter===ii||R.minFilter===Ut||R.minFilter===wr||R.minFilter===ks||R.minFilter===ii)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,fe[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,fe[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ne[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gt||R.minFilter!==ks&&R.minFilter!==ii||R.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function K(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));let Q=R.source,le=d.get(Q);le===void 0&&(le={},d.set(Q,le));let pe=N(R);if(pe!==D.__cacheKey){le[pe]===void 0&&(le[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),le[pe].usedTimes++;let ye=le[D.__cacheKey];ye!==void 0&&(le[D.__cacheKey].usedTimes--,ye.usedTimes===0&&E(R)),D.__cacheKey=pe,D.__webglTexture=le[pe].texture}return G}function ae(D,R,G){return Math.floor(Math.floor(D/G)/R)}function re(D,R,G,Q){let pe=D.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,G,Q,R.data);else{pe.sort((De,ve)=>De.start-ve.start);let ye=0;for(let De=1;De<pe.length;De++){let ve=pe[ye],ge=pe[De],et=ve.start+ve.count,rt=ae(ge.start,R.width,4),mt=ae(ve.start,R.width,4);ge.start<=et+1&&rt===mt&&ae(ge.start+ge.count-1,R.width,4)===rt?ve.count=Math.max(ve.count,ge.start+ge.count-ve.start):(++ye,pe[ye]=ge)}pe.length=ye+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let De=0,ve=pe.length;De<ve;De++){let ge=pe[De],et=Math.floor(ge.start/4),rt=Math.ceil(ge.count/4),mt=et%R.width,z=Math.floor(et/R.width),xe=rt,$=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,mt,z,xe,$,G,Q,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function Ie(D,R,G){let Q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=i.TEXTURE_3D);let le=K(D,R),pe=R.source;t.bindTexture(Q,D.__webglTexture,i.TEXTURE0+G);let ye=n.get(pe);if(pe.version!==ye.__version||le===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let $=ht.getPrimaries(ht.workingColorSpace),Pe=R.colorSpace===Vi?null:ht.getPrimaries(R.colorSpace),Me=R.colorSpace===Vi||$===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ie=p(R.image,!1,s.maxTextureSize);ie=de(R,ie);let Ce=r.convert(R.format,R.colorSpace),De=r.convert(R.type),ve=y(R.internalFormat,Ce,De,R.normalized,R.colorSpace,R.isVideoTexture);me(Q,R);let ge,et=R.mipmaps,rt=R.isVideoTexture!==!0,mt=ye.__version===void 0||le===!0,z=pe.dataReady,xe=S(R,ie);if(R.isDepthTexture)ve=T(R.format===rs,R.type),mt&&(rt?t.texStorage2D(i.TEXTURE_2D,1,ve,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,ve,ie.width,ie.height,0,Ce,De,null));else if(R.isDataTexture)if(et.length>0){rt&&mt&&t.texStorage2D(i.TEXTURE_2D,xe,ve,et[0].width,et[0].height);for(let $=0,Pe=et.length;$<Pe;$++)ge=et[$],rt?z&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,Ce,De,ge.data):t.texImage2D(i.TEXTURE_2D,$,ve,ge.width,ge.height,0,Ce,De,ge.data);R.generateMipmaps=!1}else rt?(mt&&t.texStorage2D(i.TEXTURE_2D,xe,ve,ie.width,ie.height),z&&re(R,ie,Ce,De)):t.texImage2D(i.TEXTURE_2D,0,ve,ie.width,ie.height,0,Ce,De,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){rt&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ve,et[0].width,et[0].height,ie.depth);for(let $=0,Pe=et.length;$<Pe;$++)if(ge=et[$],R.format!==zn)if(Ce!==null)if(rt){if(z)if(R.layerUpdates.size>0){let Me=Bh(ge.width,ge.height,R.format,R.type);for(let he of R.layerUpdates){let He=ge.data.subarray(he*Me/ge.data.BYTES_PER_ELEMENT,(he+1)*Me/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,he,ge.width,ge.height,1,Ce,He)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ie.depth,Ce,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,ve,ge.width,ge.height,ie.depth,0,ge.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ie.depth,Ce,De,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,ve,ge.width,ge.height,ie.depth,0,Ce,De,ge.data)}else{rt&&mt&&t.texStorage2D(i.TEXTURE_2D,xe,ve,et[0].width,et[0].height);for(let $=0,Pe=et.length;$<Pe;$++)ge=et[$],R.format!==zn?Ce!==null?rt?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,Ce,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,$,ve,ge.width,ge.height,0,ge.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?z&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,Ce,De,ge.data):t.texImage2D(i.TEXTURE_2D,$,ve,ge.width,ge.height,0,Ce,De,ge.data)}else if(R.isDataArrayTexture)if(rt){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ve,ie.width,ie.height,ie.depth),z)if(R.layerUpdates.size>0){let $=Bh(ie.width,ie.height,R.format,R.type);for(let Pe of R.layerUpdates){let Me=ie.data.subarray(Pe*$/ie.data.BYTES_PER_ELEMENT,(Pe+1)*$/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ie.width,ie.height,1,Ce,De,Me)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ce,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,ie.width,ie.height,ie.depth,0,Ce,De,ie.data);else if(R.isData3DTexture)rt?(mt&&t.texStorage3D(i.TEXTURE_3D,xe,ve,ie.width,ie.height,ie.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ce,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,ve,ie.width,ie.height,ie.depth,0,Ce,De,ie.data);else if(R.isFramebufferTexture){if(mt)if(rt)t.texStorage2D(i.TEXTURE_2D,xe,ve,ie.width,ie.height);else{let $=ie.width,Pe=ie.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ve,$,Pe,0,Ce,De,null),$>>=1,Pe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ie.parentNode!==$){$.appendChild(ie),f.add(R),$.onpaint=it=>{let zt=it.changedElements;for(let bt of f)zt.includes(bt.image)&&(bt.needsUpdate=!0)},$.requestPaint();return}let Pe=0,Me=i.RGBA,he=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Pe,Me,he,He,ie),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&mt){let $=_t(et[0]);t.texStorage2D(i.TEXTURE_2D,xe,ve,$.width,$.height)}for(let $=0,Pe=et.length;$<Pe;$++)ge=et[$],rt?z&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Ce,De,ge):t.texImage2D(i.TEXTURE_2D,$,ve,Ce,De,ge);R.generateMipmaps=!1}else if(rt){if(mt){let $=_t(ie);t.texStorage2D(i.TEXTURE_2D,xe,ve,$.width,$.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,ve,Ce,De,ie);m(R)&&_(Q),ye.__version=pe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Fe(D,R,G){if(R.image.length!==6)return;let Q=K(D,R),le=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let pe=n.get(le);if(le.version!==pe.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let ye=ht.getPrimaries(ht.workingColorSpace),j=R.colorSpace===Vi?null:ht.getPrimaries(R.colorSpace),ie=R.colorSpace===Vi||ye===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,De=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let he=0;he<6;he++)!Ce&&!De?ve[he]=p(R.image[he],!0,s.maxCubemapSize):ve[he]=De?R.image[he].image:R.image[he],ve[he]=de(R,ve[he]);let ge=ve[0],et=r.convert(R.format,R.colorSpace),rt=r.convert(R.type),mt=y(R.internalFormat,et,rt,R.normalized,R.colorSpace),z=R.isVideoTexture!==!0,xe=pe.__version===void 0||Q===!0,$=le.dataReady,Pe=S(R,ge);me(i.TEXTURE_CUBE_MAP,R);let Me;if(Ce){z&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,mt,ge.width,ge.height);for(let he=0;he<6;he++){Me=ve[he].mipmaps;for(let He=0;He<Me.length;He++){let it=Me[He];R.format!==zn?et!==null?z?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,0,0,it.width,it.height,et,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,mt,it.width,it.height,0,it.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,0,0,it.width,it.height,et,rt,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,mt,it.width,it.height,0,et,rt,it.data)}}}else{if(Me=R.mipmaps,z&&xe){Me.length>0&&Pe++;let he=_t(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,mt,he.width,he.height)}for(let he=0;he<6;he++)if(De){z?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ve[he].width,ve[he].height,et,rt,ve[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,mt,ve[he].width,ve[he].height,0,et,rt,ve[he].data);for(let He=0;He<Me.length;He++){let zt=Me[He].image[he].image;z?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,0,0,zt.width,zt.height,et,rt,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,mt,zt.width,zt.height,0,et,rt,zt.data)}}else{z?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,et,rt,ve[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,mt,et,rt,ve[he]);for(let He=0;He<Me.length;He++){let it=Me[He];z?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,0,0,et,rt,it.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,mt,et,rt,it.image[he])}}}m(R)&&_(i.TEXTURE_CUBE_MAP),pe.__version=le.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ue(D,R,G,Q,le,pe){let ye=r.convert(G.format,G.colorSpace),j=r.convert(G.type),ie=y(G.internalFormat,ye,j,G.normalized,G.colorSpace),Ce=n.get(R),De=n.get(G);if(De.__renderTarget=R,!Ce.__hasExternalTextures){let ve=Math.max(1,R.width>>pe),ge=Math.max(1,R.height>>pe);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,pe,ie,ve,ge,R.depth,0,ye,j,null):t.texImage2D(le,pe,ie,ve,ge,0,ye,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,le,De.__webglTexture,0,Qe(R)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,le,De.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(D,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let Q=R.depthTexture,le=Q&&Q.isDepthTexture?Q.type:null,pe=T(R.stencilBuffer,le),ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Be(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(R),pe,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(R),pe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,pe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,D)}else{let Q=R.textures;for(let le=0;le<Q.length;le++){let pe=Q[le],ye=r.convert(pe.format,pe.colorSpace),j=r.convert(pe.type),ie=y(pe.internalFormat,ye,j,pe.normalized,pe.colorSpace);Be(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(R),ie,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(R),ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ie,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(D,R,G){let Q=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(R.depthTexture);if(le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Q){if(le.__webglInit===void 0&&(le.__webglInit=!0,R.depthTexture.addEventListener("dispose",w)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),me(i.TEXTURE_CUBE_MAP,R.depthTexture);let Ce=r.convert(R.depthTexture.format),De=r.convert(R.depthTexture.type),ve;R.depthTexture.format===pi?ve=i.DEPTH_COMPONENT24:R.depthTexture.format===rs&&(ve=i.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ve,R.width,R.height,0,Ce,De,null)}}else k(R.depthTexture,0);let pe=le.__webglTexture,ye=Qe(R),j=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ie=R.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===pi)Be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,pe,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,pe,0);else if(R.depthTexture.format===rs)Be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,pe,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,pe,0);else throw new Error("Unknown depthTexture format")}function ee(D){let R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let Q=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){let le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",le)};Q.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=Q}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(G)for(let Q=0;Q<6;Q++)ze(R.__webglFramebuffer[Q],D,Q);else{let Q=D.texture.mipmaps;Q&&Q.length>0?ze(R.__webglFramebuffer[0],D,0):ze(R.__webglFramebuffer,D,0)}else if(G){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=i.createRenderbuffer(),$e(R.__webglDepthbuffer[Q],D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,pe)}}else{let Q=D.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),$e(R.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,pe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(D,R,G){let Q=n.get(D);R!==void 0&&Ue(Q.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(D)}function se(D){let R=D.texture,G=n.get(D),Q=n.get(R);D.addEventListener("dispose",M);let le=D.textures,pe=D.isWebGLCubeRenderTarget===!0,ye=le.length>1;if(ye||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=R.version,a.memory.textures++),pe){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ie=0;ie<R.mipmaps.length;ie++)G.__webglFramebuffer[j][ie]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ye)for(let j=0,ie=le.length;j<ie;j++){let Ce=n.get(le[j]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Be(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<le.length;j++){let ie=le[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let Ce=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),ve=y(ie.internalFormat,Ce,De,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),ge=Qe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ve,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),me(i.TEXTURE_CUBE_MAP,R);for(let j=0;j<6;j++)if(R.mipmaps&&R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)Ue(G.__webglFramebuffer[j][ie],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Ue(G.__webglFramebuffer[j],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(R)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let j=0,ie=le.length;j<ie;j++){let Ce=le[j],De=n.get(Ce),ve=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,De.__webglTexture),me(ve,Ce),Ue(G.__webglFramebuffer,D,Ce,i.COLOR_ATTACHMENT0+j,ve,0),m(Ce)&&_(ve)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,Q.__webglTexture),me(j,R),R.mipmaps&&R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)Ue(G.__webglFramebuffer[ie],D,R,i.COLOR_ATTACHMENT0,j,ie);else Ue(G.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,j,0);m(R)&&_(j),t.unbindTexture()}D.depthBuffer&&ee(D)}function Ee(D){let R=D.textures;for(let G=0,Q=R.length;G<Q;G++){let le=R[G];if(m(le)){let pe=v(D),ye=n.get(le).__webglTexture;t.bindTexture(pe,ye),_(pe),t.unbindTexture()}}}let Se=[],Ke=[];function O(D){if(D.samples>0){if(Be(D)===!1){let R=D.textures,G=D.width,Q=D.height,le=i.COLOR_BUFFER_BIT,pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(D),j=R.length>1;if(j)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let ie=D.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ce]);let De=n.get(R[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,le,i.NEAREST),l===!0&&(Se.length=0,Ke.length=0,Se.push(i.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Se.push(pe),Ke.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ce]);let De=n.get(R[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Qe(D){return Math.min(s.maxSamples,D.samples)}function Be(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Je(D){let R=a.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function de(D,R){let G=D.colorSpace,Q=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==yn&&G!==Vi&&(ht.getTransfer(G)===yt?(Q!==zn||le!==In)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),R}function _t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.getTextureUnits=B,this.setTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=ce,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function O_(i,e){function t(n,s=Vi){let r,a=ht.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===zn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===as)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===El||n===Tl||n===wl||n===Al||n===Na||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===El)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ua||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new $h,m={},_=t.getContextAttributes(),v=null,y=null,T=[],S=[],w=new ue,M=null,b=new Kt;b.viewport=new xt;let E=new Kt;E.viewport=new xt;let A=[b,E],P=new al,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=T[K];return ae===void 0&&(ae=new dr,T[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=T[K];return ae===void 0&&(ae=new dr,T[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=T[K];return ae===void 0&&(ae=new dr,T[K]=ae),ae.getHandSpace()};function L(K){let ae=S.indexOf(K.inputSource);if(ae===-1)return;let re=T[ae];re!==void 0&&(re.update(K.inputSource,K.frame,c||a),re.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",N);for(let K=0;K<T.length;K++){let ae=S[K];ae!==null&&(S[K]=null,T[K].disconnect(ae))}U=null,B=null,p.reset();for(let K in m)delete m[K];e.setRenderTarget(v),d=null,h=null,f=null,s=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",I),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ie=null,Fe=null;_.depth&&(Fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?rs:pi,Ie=_.stencil?Rr:si);let Ue={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Nn(h.textureWidth,h.textureHeight,{format:zn,type:In,depthTexture:new Fi(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Nn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(K){for(let ae=0;ae<K.removed.length;ae++){let re=K.removed[ae],Ie=S.indexOf(re);Ie>=0&&(S[Ie]=null,T[Ie].disconnect(re))}for(let ae=0;ae<K.added.length;ae++){let re=K.added[ae],Ie=S.indexOf(re);if(Ie===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=S.length){S.push(re),Ie=Ue;break}else if(S[Ue]===null){S[Ue]=re,Ie=Ue;break}if(Ie===-1)break}let Fe=T[Ie];Fe&&Fe.connect(re)}}let k=new F,H=new F;function Y(K,ae,re){k.setFromMatrixPosition(ae.matrixWorld),H.setFromMatrixPosition(re.matrixWorld);let Ie=k.distanceTo(H),Fe=ae.projectionMatrix.elements,Ue=re.projectionMatrix.elements,$e=Fe[14]/(Fe[10]-1),ze=Fe[14]/(Fe[10]+1),ee=(Fe[9]+1)/Fe[5],ce=(Fe[9]-1)/Fe[5],se=(Fe[8]-1)/Fe[0],Ee=(Ue[8]+1)/Ue[0],Se=$e*se,Ke=$e*Ee,O=Ie/(-se+Ee),Qe=O*-se;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qe),K.translateZ(O),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Fe[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Be=$e+O,Je=ze+O,de=Se-Qe,_t=Ke+(Ie-Qe),D=ee*ze/Je*Be,R=ce*ze/Je*Be;K.projectionMatrix.makePerspective(de,_t,D,R,Be,Je),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,re=K.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(re=p.depthFar)),P.near=E.near=b.near=ae,P.far=E.far=b.far=re,(U!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,B=P.far),P.layers.mask=K.layers.mask|6,b.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ie=K.parent,Fe=P.cameras;J(P,Ie);for(let Ue=0;Ue<Fe.length;Ue++)J(Fe[Ue],Ie);Fe.length===2?Y(P,b,E):P.projectionMatrix.copy(b.projectionMatrix),X(K,P,Ie)};function X(K,ae,re){re===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=As*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let fe=null;function ne(K,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ie=!1;re.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let ze=0;ze<re.length;ze++){let ee=re[ze],ce=null;if(d!==null)ce=d.getViewport(ee);else{let Ee=f.getViewSubImage(h,ee);ce=Ee.viewport,ze===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let se=A[ze];se===void 0&&(se=new Kt,se.layers.enable(ze),se.viewport=new xt,A[ze]=se),se.matrix.fromArray(ee.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ee.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ce.x,ce.y,ce.width,ce.height),ze===0&&(P.matrix.copy(se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(se)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ze=f.getDepthInformation(re[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ze=0;ze<re.length;ze++){let ee=re[ze].camera;if(ee){let ce=m[ee];ce||(ce=new aa,m[ee]=ce);let se=f.getCameraImage(ee);ce.sourceTexture=se}}}}for(let re=0;re<T.length;re++){let Ie=S[re],Fe=T[re];Ie!==null&&Fe!==void 0&&Fe.update(Ie,ae,c||a)}fe&&fe(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let me=new qd;me.setAnimationLoop(ne),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},z_=new Ze,$d=new tt;$d.set(-1,0,0,0,1,0,0,0,1);function H_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Uh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($d),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function u(_){let v=f();_.__bindingPointIndex=v;let y=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,w=y.length;S<w;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=M.length;b<E;b++){let A=M[b];if(d(A,S,b,T)===!0){let P=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],B=0;for(let L=0;L<U.length;L++){let I=U[L],N=x(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+B,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):ArrayBuffer.isView(I)?A.__data.set(new I.constructor(I.buffer,I.byteOffset,A.__data.length)):(I.toArray(A.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,y,T){let S=_.value,w=v+"_"+y;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:ArrayBuffer.isView(S)?T[w]=S.slice():T[w]=S.clone(),!0;{let M=T[w];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return T[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function g(_){let v=_.uniforms,y=0,T=16;for(let w=0,M=v.length;w<M;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,A=b.length;E<A;E++){let P=b[E],U=Array.isArray(P.value)?P.value:[P.value];for(let B=0,L=U.length;B<L;B++){let I=U[B],N=x(I),k=y%T,H=k%N.boundary,Y=k+H;y+=H,Y!==0&&T-Y<N.storage&&(y+=T-Y),P.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=N.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function W_(){return Si===null&&(Si=new xr(G_,16,16,as,bi),Si.name="DFG_LUT",Si.minFilter=Ut,Si.magFilter=Ut,Si.wrapS=Xn,Si.wrapT=Xn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var ec=class{constructor(e={}){let{canvas:t=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([_l,xl,gl]),m=new Set([In,si,Ar,Rr,dl,pl]),_=new Uint32Array(4),v=new Int32Array(4),y=new F,T=null,S=null,w=[],M=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,P=null;this._outputColorSpace=ft;let U=0,B=0,L=null,I=-1,N=null,k=new xt,H=new xt,Y=null,J=new be(0),X=0,fe=t.width,ne=t.height,me=1,K=null,ae=null,re=new xt(0,0,fe,ne),Ie=new xt(0,0,fe,ne),Fe=!1,Ue=new _r,$e=!1,ze=!1,ee=new Ze,ce=new F,se=new xt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ke(){return L===null?me:1}let O=n;function Qe(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",it,!1),O===null){let V="webgl2";if(O=Qe(V,C),O===null)throw Qe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw Ye("WebGLRenderer: "+C.message),C}let Be,Je,de,_t,D,R,G,Q,le,pe,ye,j,ie,Ce,De,ve,ge,et,rt,mt,z,xe,$;function Pe(){Be=new j1(O),Be.init(),z=new O_(O,Be),Je=new G1(O,Be,e,z),de=new U_(O,Be),Je.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),_t=new ex(O),D=new M_,R=new F_(O,Be,de,D,Je,z,_t),G=new J1(E),Q=new sm(O),xe=new H1(O,Q),le=new $1(O,Q,_t,xe),pe=new nx(O,le,Q,xe,_t),et=new tx(O,Je,R),De=new W1(D),ye=new v_(E,G,Be,Je,xe,De),j=new H_(E,D),ie=new S_,Ce=new C_(Be),ge=new z1(E,G,de,pe,g,l),ve=new N_(E,pe,Je),$=new V_(O,_t,Je,de),rt=new V1(O,Be,_t),mt=new Q1(O,Be,_t),_t.programs=ye.programs,E.capabilities=Je,E.extensions=Be,E.properties=D,E.renderLists=ie,E.shadowMap=ve,E.state=de,E.info=_t}Pe(),x!==In&&(b=new sx(x,t.width,t.height,s,r));let Me=new Qh(E,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(C){C!==void 0&&(me=C,this.setSize(fe,ne,!1))},this.getSize=function(C){return C.set(fe,ne)},this.setSize=function(C,V,Z=!0){if(Me.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=C,ne=V,t.width=Math.floor(C*me),t.height=Math.floor(V*me),Z===!0&&(t.style.width=C+"px",t.style.height=V+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(fe*me,ne*me).floor()},this.setDrawingBufferSize=function(C,V,Z){fe=C,ne=V,me=Z,t.width=Math.floor(C*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(x===In){Ye("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Oe("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,V,Z,W){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,V,Z,W),de.viewport(k.copy(re).multiplyScalar(me).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,V,Z,W){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,V,Z,W),de.scissor(H.copy(Ie).multiplyScalar(me).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){de.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Z=!0){let W=0;if(C){let q=!1;if(L!==null){let Ae=L.texture.format;q=p.has(Ae)}if(q){let Ae=L.texture.type,Ne=m.has(Ae),we=ge.getClearColor(),ke=ge.getClearAlpha(),Ve=we.r,st=we.g,ct=we.b;Ne?(_[0]=Ve,_[1]=st,_[2]=ct,_[3]=ke,O.clearBufferuiv(O.COLOR,0,_)):(v[0]=Ve,v[1]=st,v[2]=ct,v[3]=ke,O.clearBufferiv(O.COLOR,0,v))}else W|=O.COLOR_BUFFER_BIT}V&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",it,!1),ge.dispose(),ie.dispose(),Ce.dispose(),D.dispose(),G.dispose(),pe.dispose(),xe.dispose(),$.dispose(),ye.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ou),Me.removeEventListener("sessionend",Bu),xs.stop()};function he(C){C.preventDefault(),$r("WebGLRenderer: Context Lost."),A=!0}function He(){$r("WebGLRenderer: Context Restored."),A=!1;let C=_t.autoReset,V=ve.enabled,Z=ve.autoUpdate,W=ve.needsUpdate,q=ve.type;Pe(),_t.autoReset=C,ve.enabled=V,ve.autoUpdate=Z,ve.needsUpdate=W,ve.type=q}function it(C){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function zt(C){let V=C.target;V.removeEventListener("dispose",zt),bt(V)}function bt(C){Ai(C),D.remove(C)}function Ai(C){let V=D.get(C).programs;V!==void 0&&(V.forEach(function(Z){ye.releaseProgram(Z)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Z,W,q,Ae){V===null&&(V=Ee);let Ne=q.isMesh&&q.matrixWorld.determinant()<0,we=Ep(C,V,Z,W,q);de.setMaterial(W,Ne);let ke=Z.index,Ve=1;if(W.wireframe===!0){if(ke=le.getWireframeAttribute(Z),ke===void 0)return;Ve=2}let st=Z.drawRange,ct=Z.attributes.position,We=st.start*Ve,St=(st.start+st.count)*Ve;Ae!==null&&(We=Math.max(We,Ae.start*Ve),St=Math.min(St,(Ae.start+Ae.count)*Ve)),ke!==null?(We=Math.max(We,0),St=Math.min(St,ke.count)):ct!=null&&(We=Math.max(We,0),St=Math.min(St,ct.count));let Ht=St-We;if(Ht<0||Ht===1/0)return;xe.setup(q,W,we,Z,ke);let Ot,Et=rt;if(ke!==null&&(Ot=Q.get(ke),Et=mt,Et.setIndex(Ot)),q.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*Ke()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(q.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),de.setLineWidth(dn*Ke()),q.isLineSegments?Et.setMode(O.LINES):q.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else q.isPoints?Et.setMode(O.POINTS):q.isSprite&&Et.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Le=q._multiDrawCounts,Pn=q._multiDrawCount,pt=ke?Q.get(ke).bytesPerElement:1,Gn=D.get(W).currentProgram.getUniforms();for(let ci=0;ci<Pn;ci++)Gn.setValue(O,"_gl_DrawID",ci),Et.render(dn[ci]/pt,Le[ci])}else if(q.isInstancedMesh)Et.renderInstances(We,Ht,q.count);else if(Z.isInstancedBufferGeometry){let dn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,dn);Et.renderInstances(We,Ht,Le)}else Et.render(We,Ht)};function li(C,V,Z){C.transparent===!0&&C.side===qe&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,ja(C,V,Z),C.side=ei,C.needsUpdate=!0,ja(C,V,Z),C.side=qe):ja(C,V,Z)}this.compile=function(C,V,Z=null){Z===null&&(Z=C),S=Ce.get(Z),S.init(V),M.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights();let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let we=Ae[Ne];li(we,Z,q),W.add(we)}else li(Ae,Z,q),W.add(Ae)}),S=M.pop(),W},this.compileAsync=function(C,V,Z=null){let W=this.compile(C,V,Z);return new Promise(q=>{function Ae(){if(W.forEach(function(Ne){D.get(Ne).currentProgram.isReady()&&W.delete(Ne)}),W.size===0){q(C);return}setTimeout(Ae,10)}Be.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let yc=null;function bp(C){yc&&yc(C)}function Ou(){xs.stop()}function Bu(){xs.start()}let xs=new qd;xs.setAnimationLoop(bp),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(C){yc=C,Me.setAnimationLoop(C),C===null?xs.stop():xs.start()},Me.addEventListener("sessionstart",Ou),Me.addEventListener("sessionend",Bu),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(C,V);let Z=Me.enabled===!0&&Me.isPresenting===!0,W=b!==null&&(L===null||Z)&&b.begin(E,L);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(V),V=Me.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,L),S=Ce.get(C,M.length),S.init(V),S.state.textureUnits=R.getTextureUnits(),M.push(S),ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ue.setFromProjectionMatrix(ee,Qn,V.reversedDepth),ze=this.localClippingEnabled,$e=De.init(this.clippingPlanes,ze),T=ie.get(C,w.length),T.init(),w.push(T),Me.enabled===!0&&Me.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&vc(Ne,V,-1/0,E.sortObjects)}vc(C,V,0,E.sortObjects),T.finish(),E.sortObjects===!0&&T.sort(K,ae),Se=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Se&&ge.addToRenderList(T,C),this.info.render.frame++,$e===!0&&De.beginShadows();let q=S.state.shadowsArray;if(ve.render(q,C,V),$e===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&b.hasRenderPass())===!1){let Ne=T.opaque,we=T.transmissive;if(S.setupLights(),V.isArrayCamera){let ke=V.cameras;if(we.length>0)for(let Ve=0,st=ke.length;Ve<st;Ve++){let ct=ke[Ve];zu(Ne,we,C,ct)}Se&&ge.render(C);for(let Ve=0,st=ke.length;Ve<st;Ve++){let ct=ke[Ve];ku(T,C,ct,ct.viewport)}}else we.length>0&&zu(Ne,we,C,V),Se&&ge.render(C),ku(T,C,V)}L!==null&&B===0&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),W&&b.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),xe.resetDefaultState(),I=-1,N=null,M.pop(),M.length>0?(S=M[M.length-1],R.setTextureUnits(S.state.textureUnits),$e===!0&&De.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?T=w[w.length-1]:T=null,P!==null&&P.renderEnd()};function vc(C,V,Z,W){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ue.intersectsSprite(C)){W&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);let Ne=pe.update(C),we=C.material;we.visible&&T.push(C,Ne,we,Z,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ue.intersectsObject(C))){let Ne=pe.update(C),we=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),se.copy(Ne.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(we)){let ke=Ne.groups;for(let Ve=0,st=ke.length;Ve<st;Ve++){let ct=ke[Ve],We=we[ct.materialIndex];We&&We.visible&&T.push(C,Ne,We,Z,se.z,ct)}}else we.visible&&T.push(C,Ne,we,Z,se.z,null)}}let Ae=C.children;for(let Ne=0,we=Ae.length;Ne<we;Ne++)vc(Ae[Ne],V,Z,W)}function ku(C,V,Z,W){let{opaque:q,transmissive:Ae,transparent:Ne}=C;S.setupLightsView(Z),$e===!0&&De.setGlobalState(E.clippingPlanes,Z),W&&de.viewport(k.copy(W)),q.length>0&&Ja(q,V,Z),Ae.length>0&&Ja(Ae,V,Z),Ne.length>0&&Ja(Ne,V,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function zu(C,V,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let We=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Nn(1,1,{generateMipmaps:!0,type:We?bi:In,minFilter:ii,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[W.id],Ne=W.viewport||k;Ae.setSize(Ne.z*E.transmissionResolutionScale,Ne.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),ke=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(Ae),E.getClearColor(J),X=E.getClearAlpha(),X<1&&E.setClearColor(16777215,.5),E.clear(),Se&&ge.render(Z);let st=E.toneMapping;E.toneMapping=ni;let ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),$e===!0&&De.setGlobalState(E.clippingPlanes,W),Ja(C,Z,W),R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae),Be.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let St=0,Ht=V.length;St<Ht;St++){let Ot=V[St],{object:Et,geometry:dn,material:Le,group:Pn}=Ot;if(Le.side===qe&&Et.layers.test(W.layers)){let pt=Le.side;Le.side=hn,Le.needsUpdate=!0,Hu(Et,Z,W,dn,Le,Pn),Le.side=pt,Le.needsUpdate=!0,We=!0}}We===!0&&(R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae))}E.setRenderTarget(we,ke,Ve),E.setClearColor(J,X),ct!==void 0&&(W.viewport=ct),E.toneMapping=st}function Ja(C,V,Z){let W=V.isScene===!0?V.overrideMaterial:null;for(let q=0,Ae=C.length;q<Ae;q++){let Ne=C[q],{object:we,geometry:ke,group:Ve}=Ne,st=Ne.material;st.allowOverride===!0&&W!==null&&(st=W),we.layers.test(Z.layers)&&Hu(we,V,Z,ke,st,Ve)}}function Hu(C,V,Z,W,q,Ae){C.onBeforeRender(E,V,Z,W,q,Ae),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(E,V,Z,W,C,Ae),q.transparent===!0&&q.side===qe&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,E.renderBufferDirect(Z,V,W,q,C,Ae),q.side=ei,q.needsUpdate=!0,E.renderBufferDirect(Z,V,W,q,C,Ae),q.side=qe):E.renderBufferDirect(Z,V,W,q,C,Ae),C.onAfterRender(E,V,Z,W,q,Ae)}function ja(C,V,Z){V.isScene!==!0&&(V=Ee);let W=D.get(C),q=S.state.lights,Ae=S.state.shadowsArray,Ne=q.state.version,we=ye.getParameters(C,q.state,Ae,V,Z,S.state.lightProbeGridArray),ke=ye.getProgramCacheKey(we),Ve=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,W.fog=V.fog;let st=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=G.get(C.envMap||W.environment,st),W.envMapRotation=W.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",zt),Ve=new Map,W.programs=Ve);let ct=Ve.get(ke);if(ct!==void 0){if(W.currentProgram===ct&&W.lightsStateVersion===Ne)return Gu(C,we),ct}else we.uniforms=ye.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,Z,we),C.onBeforeCompile(we,E),ct=ye.acquireProgram(we,ke),Ve.set(ke,ct),W.uniforms=we.uniforms;let We=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=De.uniform),Gu(C,we),W.needsLights=wp(C),W.lightsStateVersion=Ne,W.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=ct,W.uniformsList=null,ct}function Vu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Pr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Gu(C,V){let Z=D.get(C);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Sp(C,V){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(V.matrixWorld);for(let Z=0,W=C.length;Z<W;Z++){let q=C[Z];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function Ep(C,V,Z,W,q){V.isScene!==!0&&(V=Ee),R.resetTextureUnits();let Ae=V.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?V.environment:null,we=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ht.workingColorSpace,ke=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=G.get(W.envMap||Ne,ke),st=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ct=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),We=!!Z.morphAttributes.position,St=!!Z.morphAttributes.normal,Ht=!!Z.morphAttributes.color,Ot=ni;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let Et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dn=Et!==void 0?Et.length:0,Le=D.get(W),Pn=S.state.lights;if($e===!0&&(ze===!0||C!==N)){let At=C===N&&W.id===I;De.setState(W,C,At)}let pt=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Pn.state.version||Le.outputColorSpace!==we||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Ve||W.fog===!0&&Le.fog!==Ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==De.numPlanes||Le.numIntersection!==De.numIntersection)||Le.vertexAlphas!==st||Le.vertexTangents!==ct||Le.morphTargets!==We||Le.morphNormals!==St||Le.morphColors!==Ht||Le.toneMapping!==Ot||Le.morphTargetsCount!==dn||!!Le.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,Le.__version=W.version);let Gn=Le.currentProgram;pt===!0&&(Gn=ja(W,V,q),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Gn,Le));let ci=!1,Gi=!1,Xs=!1,Tt=Gn.getUniforms(),Vt=Le.uniforms;if(de.useProgram(Gn.program)&&(ci=!0,Gi=!0,Xs=!0),W.id!==I&&(I=W.id,Gi=!0),Le.needsLights){let At=Sp(S.state.lightProbeGridArray,q);Le.lightProbeGrid!==At&&(Le.lightProbeGrid=At,Gi=!0)}if(ci||N!==C){de.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Tt.setValue(O,"projectionMatrix",C.projectionMatrix),Tt.setValue(O,"viewMatrix",C.matrixWorldInverse);let Xi=Tt.map.cameraPosition;Xi!==void 0&&Xi.setValue(O,ce.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&Tt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,Gi=!0,Xs=!0)}if(Le.needsLights&&(Pn.state.directionalShadowMap.length>0&&Tt.setValue(O,"directionalShadowMap",Pn.state.directionalShadowMap,R),Pn.state.spotShadowMap.length>0&&Tt.setValue(O,"spotShadowMap",Pn.state.spotShadowMap,R),Pn.state.pointShadowMap.length>0&&Tt.setValue(O,"pointShadowMap",Pn.state.pointShadowMap,R)),q.isSkinnedMesh){Tt.setOptional(O,q,"bindMatrix"),Tt.setOptional(O,q,"bindMatrixInverse");let At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Tt.setValue(O,"boneTexture",At.boneTexture,R))}q.isBatchedMesh&&(Tt.setOptional(O,q,"batchingTexture"),Tt.setValue(O,"batchingTexture",q._matricesTexture,R),Tt.setOptional(O,q,"batchingIdTexture"),Tt.setValue(O,"batchingIdTexture",q._indirectTexture,R),Tt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Tt.setValue(O,"batchingColorTexture",q._colorsTexture,R));let Wi=Z.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&et.update(q,Z,Gn),(Gi||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,Tt.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&V.environment!==null&&(Vt.envMapIntensity.value=V.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=W_()),Gi){if(Tt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&Tp(Vt,Xs),Ae&&W.fog===!0&&j.refreshFogUniforms(Vt,Ae),j.refreshMaterialUniforms(Vt,W,me,ne,S.state.transmissionRenderTarget[C.id]),Le.needsLights&&Le.lightProbeGrid){let At=Le.lightProbeGrid;Vt.probesSH.value=At.texture,Vt.probesMin.value.copy(At.boundingBox.min),Vt.probesMax.value.copy(At.boundingBox.max),Vt.probesResolution.value.copy(At.resolution)}Pr.upload(O,Vu(Le),Vt,R)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pr.upload(O,Vu(Le),Vt,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(O,"center",q.center),Tt.setValue(O,"modelViewMatrix",q.modelViewMatrix),Tt.setValue(O,"normalMatrix",q.normalMatrix),Tt.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let At=W.uniformsGroups;for(let Xi=0,qs=At.length;Xi<qs;Xi++){let Wu=At[Xi];$.update(Wu,Gn),$.bind(Wu,Gn)}}return Gn}function Tp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function wp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,V,Z){let W=D.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),D.get(C.texture).__webglTexture=V,D.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Z=D.get(C);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Ap=O.createFramebuffer();this.setRenderTarget=function(C,V=0,Z=0){L=C,U=V,B=Z;let W=null,q=!1,Ae=!1;if(C){let we=D.get(C);if(we.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,we.__webglFramebuffer),k.copy(C.viewport),H.copy(C.scissor),Y=C.scissorTest,de.viewport(k),de.scissor(H),de.setScissorTest(Y),I=-1;return}else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(we.__hasExternalTextures)R.rebindTextures(C,D.get(C.texture).__webglTexture,D.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let st=C.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&D.has(st)&&(C.width!==st.image.width||C.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ae=!0);let Ve=D.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?W=Ve[V][Z]:W=Ve[V],q=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?W=D.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Z]:W=Ve,k.copy(C.viewport),H.copy(C.scissor),Y=C.scissorTest}else k.copy(re).multiplyScalar(me).floor(),H.copy(Ie).multiplyScalar(me).floor(),Y=Fe;if(Z!==0&&(W=Ap),de.bindFramebuffer(O.FRAMEBUFFER,W)&&de.drawBuffers(C,W),de.viewport(k),de.scissor(H),de.setScissorTest(Y),q){let we=D.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,Z)}else if(Ae){let we=V;for(let ke=0;ke<C.textures.length;ke++){let Ve=D.get(C.textures[ke]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,Z,we)}}else if(C!==null&&Z!==0){let we=D.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,Z)}I=-1},this.readRenderTargetPixels=function(C,V,Z,W,q,Ae,Ne,we=0){if(!(C&&C.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=D.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){de.bindFramebuffer(O.FRAMEBUFFER,ke);try{let Ve=C.textures[we],st=Ve.format,ct=Ve.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),!Je.textureFormatReadable(st)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(ct)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-W&&Z>=0&&Z<=C.height-q&&O.readPixels(V,Z,W,q,z.convert(st),z.convert(ct),Ae)}finally{let Ve=L!==null?D.get(L).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,V,Z,W,q,Ae,Ne,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=D.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke)if(V>=0&&V<=C.width-W&&Z>=0&&Z<=C.height-q){de.bindFramebuffer(O.FRAMEBUFFER,ke);let Ve=C.textures[we],st=Ve.format,ct=Ve.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),!Je.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),O.readPixels(V,Z,W,q,z.convert(st),z.convert(ct),0);let St=L!==null?D.get(L).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,St);let Ht=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pd(O,Ht,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.deleteBuffer(We),O.deleteSync(Ht),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(C.image.width*W),Ae=Math.floor(C.image.height*W),Ne=V!==null?V.x:0,we=V!==null?V.y:0;R.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ne,we,q,Ae),de.unbindTexture()};let Rp=O.createFramebuffer(),Cp=O.createFramebuffer();this.copyTextureToTexture=function(C,V,Z=null,W=null,q=0,Ae=0){let Ne,we,ke,Ve,st,ct,We,St,Ht,Ot=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(Z!==null)Ne=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,ke=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,st=Z.min.y,ct=Z.isBox3?Z.min.z:0;else{let Vt=Math.pow(2,-q);Ne=Math.floor(Ot.width*Vt),we=Math.floor(Ot.height*Vt),C.isDataArrayTexture?ke=Ot.depth:C.isData3DTexture?ke=Math.floor(Ot.depth*Vt):ke=1,Ve=0,st=0,ct=0}W!==null?(We=W.x,St=W.y,Ht=W.z):(We=0,St=0,Ht=0);let Et=z.convert(V.format),dn=z.convert(V.type),Le;V.isData3DTexture?(R.setTexture3D(V,0),Le=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(R.setTexture2DArray(V,0),Le=O.TEXTURE_2D_ARRAY):(R.setTexture2D(V,0),Le=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=de.getParameter(O.UNPACK_ROW_LENGTH),pt=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=de.getParameter(O.UNPACK_SKIP_PIXELS),ci=de.getParameter(O.UNPACK_SKIP_ROWS),Gi=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Ot.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),de.pixelStorei(O.UNPACK_SKIP_ROWS,st),de.pixelStorei(O.UNPACK_SKIP_IMAGES,ct);let Xs=C.isDataArrayTexture||C.isData3DTexture,Tt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Vt=D.get(C),Wi=D.get(V),At=D.get(Vt.__renderTarget),Xi=D.get(Wi.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,At.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qs=0;qs<ke;qs++)Xs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,D.get(C).__webglTexture,q,ct+qs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,D.get(V).__webglTexture,Ae,Ht+qs)),O.blitFramebuffer(Ve,st,Ne,we,We,St,Ne,we,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||D.has(C)){let Vt=D.get(C),Wi=D.get(V);de.bindFramebuffer(O.READ_FRAMEBUFFER,Rp),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Cp);for(let At=0;At<ke;At++)Xs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.__webglTexture,q,ct+At):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Vt.__webglTexture,q),Tt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wi.__webglTexture,Ae,Ht+At):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Wi.__webglTexture,Ae),q!==0?O.blitFramebuffer(Ve,st,Ne,we,We,St,Ne,we,O.COLOR_BUFFER_BIT,O.NEAREST):Tt?O.copyTexSubImage3D(Le,Ae,We,St,Ht+At,Ve,st,Ne,we):O.copyTexSubImage2D(Le,Ae,We,St,Ve,st,Ne,we);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Tt?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Le,Ae,We,St,Ht,Ne,we,ke,Et,dn,Ot.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,Ae,We,St,Ht,Ne,we,ke,Et,Ot.data):O.texSubImage3D(Le,Ae,We,St,Ht,Ne,we,ke,Et,dn,Ot):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ae,We,St,Ne,we,Et,dn,Ot.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ae,We,St,Ot.width,Ot.height,Et,Ot.data):O.texSubImage2D(O.TEXTURE_2D,Ae,We,St,Ne,we,Et,dn,Ot);de.pixelStorei(O.UNPACK_ROW_LENGTH,Pn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),de.pixelStorei(O.UNPACK_SKIP_ROWS,ci),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Gi),Ae===0&&V.generateMipmaps&&O.generateMipmap(Le),de.unbindTexture()},this.initRenderTarget=function(C){D.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),de.unbindTexture()},this.resetState=function(){U=0,B=0,L=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function eu(i,e){if(e===Ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cr||e===Fa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Cr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Qd(i){let e=new Map,t=new Map,n=i.clone();return ep(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ep(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ep(i.children[n],e.children[n],t)}var ic=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new sc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);a=Hi.resolveURL(c,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Er(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===rp){try{a[ut.KHR_BINARY_GLTF]=new Mu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case ut.KHR_MATERIALS_UNLIT:a[f]=new ru;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[f]=new bu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[f]=new Su;break;case ut.KHR_MESH_QUANTIZATION:a[f]=new Eu;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function X_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},su=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new is(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Os(u),c.distance=f;break;case"spot":c=new wa(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ru=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return An}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(r[0],r[1],r[2],yn),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_u=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},sc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},vu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let g of f){let x=new Ze,p=new F,m=new Jt,_=new F(1,1,1),v=new Ui(g.geometry,g.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(p,m,_));for(let y in l)if(y==="_COLOR_0"){let T=l[y];v.instanceColor=new es(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Rt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},rp="glTF",Ha=12,tp={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===tp.JSON){let c=new Uint8Array(e,Ha+a,o);this.content=n.decode(c)}else if(l===tp.BIN){let c=Ha+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=wu[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=wu[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Nr[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}f(d)},o,c,yn,h)})})}},Su=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},rc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,g=e*c,x=g-c,p=-2*d+3*h,m=d-h,_=1-p,v=m-h+f;for(let y=0;y!==o;y++){let T=a[x+y+o],S=a[x+y+l]*u,w=a[g+y+o],M=a[g+y]*u;r[y]=_*T+v*S+p*w+m*M}return r}},q_=new Jt,Tu=class extends rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return q_.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},np={9728:Gt,9729:Ut,9984:ul,9985:wr,9986:ks,9987:ii},ip={33071:Xn,33648:lr,10497:ln},tu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y_={CUBICSPLINE:void 0,LINEAR:ws,STEP:Ts},nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ge({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function J_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j_(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+iu(t.attributes):e=i.indices+":"+iu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+iu(i.targets[n]);return e}function iu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Au(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Q_=new Ze,Ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Us(this.options.manager):this.textureLoader=new Aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Er(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Vs(r,o,s),Ti(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=tu[s.type],o=Nr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new gt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=tu[s.type],c=Nr[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==f){let m=Math.floor(h/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new c(o,m*d,s.count*d/u),v=new pr(x,d/u),t.cache.add(_,v)),p=new mr(v,l,h%d/u,g)}else o===null?x=new c(s.count*l):x=new c(o,h,s.count*l),p=new gt(x,l,g);if(s.sparse!==void 0){let m=tu.SCALAR,_=Nr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new _(a[1],v,s.sparse.count*m),S=new c(a[2],y,s.sparse.count*l);o!==null&&(p=new gt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,M=T.length;w<M;w++){let b=T[w];if(p.setX(b,S[w*l]),l>=2&&p.setY(b,S[w*l+1]),l>=3&&p.setZ(b,S[w*l+2]),l>=4&&p.setW(b,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=np[h.magFilter]||Ut,u.minFilter=np[h.minFilter]||ii,u.wrapS=ip[h.wrapS]||ln,u.wrapT=ip[h.wrapT]||ln,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==Ut,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Qt(x);p.needsUpdate=!0,h(p)}),t.load(Hi.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Ti(f,a),f.userData.mimeType=a.mimeType||$_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ts,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new yr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ge}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let f=s[ut.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],yn),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qe);let u=r.alphaMode||nu.OPAQUE;if(u===nu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===nu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==An&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==An&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==An){let f=r.emissiveFactor;o.emissive=new be().setRGB(f[0],f[1],f[2],yn)}return r.emissiveTexture!==void 0&&a!==An&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ft)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ti(f,r),t.associations.set(f,{materials:e}),r.extensions&&Vs(s,f,r),f})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=j_(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=sp(new je,c,t),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Z_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],p=a[d],m,_=c[d];if(p.mode===Yn.TRIANGLES||p.mode===Yn.TRIANGLE_STRIP||p.mode===Yn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Ps(x,_):new nt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Yn.TRIANGLE_STRIP?m.geometry=eu(m.geometry,Fa):p.mode===Yn.TRIANGLE_FAN&&(m.geometry=eu(m.geometry,Cr));else if(p.mode===Yn.LINES)m=new ia(x,_);else if(p.mode===Yn.LINE_STRIP)m=new Ls(x,_);else if(p.mode===Yn.LINE_LOOP)m=new sa(x,_);else if(p.mode===Yn.POINTS)m=new Ds(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&J_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ti(m,r),p.extensions&&Vs(s,m,p),t.assignFinalMaterial(m),f.push(m)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Vs(s,f[0],r),f[0];let h=new ot;r.extensions&&Vs(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Dh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new Ze;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new na(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],g=f[2],x=f[3],p=f[4],m=[];for(let v=0,y=h.length;v<y;v++){let T=h[v],S=d[v],w=g[v],M=x[v],b=p[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,S,w,M,b);if(E)for(let A=0;A<E.length;A++)m.push(E[A])}let _=new ba(r,void 0,m);return Ti(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Q_)});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,g=f[0];u.pivot=new F().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new gr:c.length>1?u=new ot:c.length===1?u=c[0]:u=new Rt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Ti(u,r),r.extensions&&Vs(n,u,r),r.matrix!==void 0){let f=new Ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&Vs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Qd(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof vn||h instanceof Qt)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}cs[r.path]===cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(cs[r.path]){case cs.weights:u=xi;break;case cs.rotation:u=_i;break;case cs.translation:case cs.scale:u=yi;break;default:n.itemSize===1?u=xi:u=yi;break}let f=s.interpolation!==void 0?Y_[s.interpolation]:ws,h=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new u(l[d]+"."+cs[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Au(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof _i?Tu:rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ey(i,e,t){let n=e.attributes,s=new Un;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let u=Au(Nr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let x=Au(Nr[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function sp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=wu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ti(i,e),ey(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?K_(i,e.targets,t):i})}var ac=class extends Rs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rn;e.deleteAttribute("uv");let t=new Ge({side:hn}),n=new Ge,s=new Os(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ui(e,n,6),o=new Rt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nt(e,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nt(e,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new nt(e,Ur(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new nt(e,Ur(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new nt(e,Ur(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new nt(e,Ur(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(i){return new va({color:0,emissive:16777215,emissiveIntensity:i})}var Ct=F,Va=Jt,ri=Math.PI/180,te=Math.sin,Ga=Math.cos,_e=Math.PI*2,ty=new Tn,ny={Hair:[.27,.2,.93,0],Braid:[.2,.16,.96,0],Skirt:[.36,.22,.42,24],Ear:[.55,.2,0,0],Hat:[.32,.11,.1,0],JackeV:[.36,.22,.55,30],JackeH:[.36,.22,.55,26],AermelA:[.34,.22,.55,26],AermelI:[.34,.22,.55,22]},oe=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),hs=()=>({hip:[0,-.002,0],hipR:[0,0,0],spine:[0,0,0],chest:[0,0,0],neck:[0,0,0],head:[0,0,0],shL:0,shR:0,hL:[-.012,-.004,.012],hR:[.012,-.004,.012],eL:[.5,0,-1],eR:[-.5,0,-1],tL:0,tR:0,wL:[0,0,0],wR:[0,0,0],fL:16,fR:16,flach:0,riL:[0,0,0,0,0,0,0],riR:[0,0,0,0,0,0,0],footL:[0,0,0],footR:[0,0,0],toeL:0,toeR:0,ausL:0,ausR:0,ear:[0,0],hat:0,blink:0,joy:0,auf:0,breit:0,rund:0,zwink:0,atem:0}),Hn=(i,e,t=1)=>{let n=te(e*_e/3);i.chest[0]-=1.1*n*t,i.shL+=.8*n*t,i.shR+=.8*n*t,i.neck[0]+=.6*n*t,i.spine[0]+=.5*n*t,i.atem=n*Math.min(1.3,t)},It={idle:{name:"Idle",len:6,f(i,e){Hn(e,i);let t=te(i*_e/6);e.hip[0]=.011*t,e.hipR[2]=-1.6*t,e.spine[2]=1.2*t,e.chest[2]=1.1*t,e.head[2]=1.6*te(i*_e/6+.7),e.head[1]=3*te(i*_e/6+1),e.hL[2]+=.006*t,e.hR[2]-=.006*t,e.hat=.5*te(i*_e/3)}},listening:{name:"Zuhoeren",len:12,f(i,e){Hn(e,i);let t=te(i*_e/6),n=te(i*_e/4),s=te(i*_e/3+1),r=oe(4.2,5.2,i)*(1-oe(9.4,10.4,i));e.hip[0]=.014*t,e.hipR[2]=-1.8*t,e.spine[2]=1.4*t,e.chest[0]+=3,e.chest[1]=3*n,e.head=[2+1.5*s,-4+4*t,7*Ga(i*_e/12)+1.5*n];let a=[-.225+.01*t,.1+.012*n,.17],o=[-.2,.185+.012*n,.175];e.hL=a.map((l,c)=>l+(o[c]-l)*r),e.hR=[.225+.01*t,.108+.012*n,.185],e.hR=e.hR.map((l,c)=>l+([.13,.33+.006*s,.15][c]-l)*r),e.eL=[1,-.4,-.6],e.eR=[-1,-.4-.5*r,-.6+.3*r],e.tL=-28,e.tR=28+34*r,e.fL=26,e.fR=26+22*r,e.breit=.3,e.ear=[7+4*s,7+4*n]}},thinking:{name:"Denken",len:4,f(i,e){Hn(e,i*.75),e.hip[0]=-.014,e.hipR[2]=1.5,e.head=[-7+te(i*_e/4),13+2*te(i*_e/4),-7],e.hR=[.15,.385+.004*te(i*_e/2),.13],e.eR=[-.9,-1,-.1],e.tR=70,e.fR=60,e.wR=[0,0,0],e.hL=[-.29,.2,.165],e.eL=[1,-.6,-.4],e.tL=-40,e.ear=[4*te(i*_e/2),-6]}},speaking:{name:"Reden",len:12,f(i,e){Hn(e,i);let t=te(i*_e/2),n=te(i*_e/3+.6),s=te(i*_e/6),r=te(i*_e/1.5),a=oe(3.6,4.5,i)*(1-oe(7.4,8.3,i)),o=oe(7.9,8.8,i)*(1-oe(11,11.8,i)),l=(u,f,h)=>u.map((d,g)=>d+(f[g]-d)*h);e.hR=l(l([.075-.05*t,.2+.04*n,.2],[.05,.03+.01*t,.04+.03*n],a),[-.02-.05*t,.31+.05*r,.17],o),e.hL=l(l([-.09-.035*n,.185+.045*t,.185],[.02+.05*t,.31+.05*r,.17],a),[-.05,.03,.04-.03*n],o),e.eR=[-1,-.7,-.5],e.eL=[1,-.7,-.5],e.tR=50+16*t,e.tL=-50+16*n,e.fL=14+10*n,e.fR=14+10*t,e.wR=[0,0,-9*t],e.wL=[0,0,9*n],e.head=[2.5*r+1,6*s+2*n,3.5*t],e.chest[1]=5*s+2*n,e.chest[2]+=1.5*t,e.hip[0]=.016*s,e.hipR=[0,-2.5*s,-2*s],e.spine[2]=1.6*s;let c=Math.max(0,.55*te(i*_e*2.5)+.35*te(i*_e*4.25+1)+.12);e.auf=c*.85,e.breit=Math.max(0,.45*te(i*_e*1.75)),e.rund=Math.max(0,.4*te(i*_e*1.25+2))}},wave:{name:"Winken",len:2.4,f(i,e){Hn(e,i*1.25);let t=te(i*_e/.8);e.hR=[.005-.04*t,.47+.008*Ga(i*_e/.4),.13],e.eR=[-.8,-1.2,-.1],e.tR=80,e.wR=[0,0,-9*te(i*_e/.8-.5)],e.hip[0]=.012,e.hipR[2]=-1.8,e.spine[2]=2,e.head=[0,-3,-6+1.5*t],e.joy=oe(.5,.62,i)*(1-oe(1.7,1.82,i)),e.breit=.55,e.auf=.25,e.ear=[5*t,5*t]}},joy:{name:"Freuen",len:1.2,f(i,e){let t=i/1.2,n=t>.28&&t<.78?te((t-.28)/.5*Math.PI):0,s=Math.exp(-(((t-.14)/.09)**2))+.8*Math.exp(-(((t-.88)/.07)**2));e.hip[1]=-.002-.05*s+.13*n,e.spine[0]=6*s-3*n,e.head[0]=-5*n+3*s;for(let r of["L","R"]){e["foot"+r]=[0,.13*n,-.05*n],e["toe"+r]=32*n;let a=r=="L"?1:-1;e["h"+r]=[a*(-.03+.03*n),.33+.12*n-.03*s,.13],e["e"+r]=[a,-1,-.2],e["t"+r]=-a*60,e["f"+r]=50}e.joy=1,e.auf=.75,e.breit=.2,e.hat=2.5*n-2*s,e.ear=[-8*s+9*n,-8*s+9*n]}},dance:{name:"Tanzen",len:4,f(i,e){let t=_e/1,n=te(i*t),s=te(i*t/2),r=Math.abs(te(i*t));e.hip=[.026*n,-.005-.009*(1-r),0],e.hipR=[0,5*n,-2.5*n],e.spine[2]=3*n,e.chest=[0,-6*n,3*n],e.head=[2*Ga(i*t*2),4*n,-6*n],e.footL=[0,.035*Math.max(0,-n),0],e.footR=[0,.035*Math.max(0,n),0],e.toeL=16*Math.max(0,-n),e.toeR=16*Math.max(0,n),e.hL=[-.09+.05*s,.3+.085*n,.17],e.hR=[.09+.05*s,.3-.085*n,.17],e.eL=[1,-.9,-.3],e.eR=[-1,-.9,-.3],e.tL=-60,e.tR=60,e.fL=45,e.fR=45,e.breit=.5,e.auf=.2,e.joy=oe(2,2.12,i)*(1-oe(3.8,3.92,i)),e.hat=1.6*Ga(i*t*2),e.ear=[4*n,-4*n]}},bow:{name:"Verbeugen",len:3.2,f(i,e){let t=oe(.25,1,i)*(1-oe(1.9,2.8,i));e.hipR[0]=10*t,e.hip=[0,-.002-.004*t,-.035*t],e.spine[0]=13*t,e.chest[0]=11*t,e.neck[0]=5*t,e.head[0]=9*t,e.hL=[-.012-.185*t,-.004+.17*t,.012+.15*t],e.hR=[.012+.185*t,-.004+.17*t,.012+.17*t],e.eL=[1,-.2,-.7],e.eR=[-1,-.2,-.7],e.tL=-20*t,e.tR=20*t,e.blink=oe(.7,.95,i)*(1-oe(1.9,2.1,i)),e.breit=.35}}},iy=(i,e,t)=>Array.isArray(i)?i.map((n,s)=>n+(e[s]-n)*t):i+(e-i)*t,Wa=(i,e,t)=>{let n={};for(let s in i)n[s]=iy(i[s],e[s],t);return n},oc=[[.8,.2,.145],[.87,.195,.14],[.95,.168,.127],[1.03,.125,.105],[1.08,.112,.1],[1.15,.125,.112],[1.22,.14,.125],[1.29,.115,.095],[1.35,.055,.055]],Cu=.026,lc=class{constructor(e){this.root=e,this.b={},this.springs=[],e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Ze,s=new Ct;e.traverse(a=>{a.isBone&&(this.b[a.name.replace(/\W/g,"")]=a),a.morphTargetDictionary&&(this.face=a),a.isMesh&&(a.frustumCulled=!1)});for(let a in this.b){let o=this.b[a];o.rP=new Ct,o.rQ=new Va,n.multiplyMatrices(t,o.matrixWorld).decompose(o.rP,o.rQ,s),o.lQ=o.quaternion.clone(),o.lP=o.position.clone(),o.P=o.rP.clone(),o.Q=o.rQ.clone()}for(let a in this.b){let o=this.b[a];o.kid=o.children.find(c=>c.isBone),o.pb=o.parent.isBone?o.parent:null,o.off=o.pb?o.rP.clone().sub(o.pb.rP).applyQuaternion(o.pb.rQ.clone().invert()):o.rP.clone(),o.dir=new Ct(0,1,0).applyQuaternion(o.rQ);let l=ny[a.replace(/[\d_].*$|[LR]$/,"")]||null;l&&(o.K=l,o.len=o.kid?o.kid.rP.distanceTo(o.rP):a.startsWith("Braid")?.15:/^Aermel/.test(a)?.09:/^Jacke/.test(a)?.12:.08,this.springs.push(o))}this.order=[];let r=a=>{a.isBone&&this.order.push(a),a.children.forEach(r)};r(this.b.Hips),this.wind=new Ct,this.welt=new Ze,this.vorher=null,this.g=new Ct(0,-1,0),this.reset()}reset(){this.arm={};for(let e of this.springs)e.tail=null;this.vorher=null}set(e,t,n){let s=e.pb;if(s?(e.P.copy(e.off).applyQuaternion(s.Q).add(s.P),e.Q.copy(s.Q).multiply(this.t1.copy(s.rQ).invert()).multiply(e.rQ)):(e.P.copy(e.rP),e.Q.copy(e.rQ)),n&&e.P.add(n),t)if(this.t1.setFromEuler(ty.set(t[0]*ri,t[1]*ri,t[2]*ri,"YXZ")),s){let r=this.t2.copy(s.Q).multiply(this.t3.copy(s.rQ).invert());e.Q.premultiply(r.clone().multiply(this.t1).multiply(r.clone().invert()))}else e.Q.premultiply(this.t1)}aim(e,t,n){let s=e.dir.clone();e.Q.setFromUnitVectors(s,t).multiply(e.rQ),n&&e.Q.premultiply(this.t1.setFromAxisAngle(t,n*ri))}ik(e,t,n,s,r,a=0){this.set(e);let o=t.rP.distanceTo(e.rP),l=n.rP.distanceTo(t.rP),c=s.clone().sub(e.P),u=c.length(),f=(o+l)*.9995;if(e.name.startsWith("Upper")&&e.name.includes("Arm")){let _=(o+l)*.9,v=(o+l)*.082;if(u>_){let y=_+v*(1-Math.exp(-(u-_)/v));c.multiplyScalar(y/u),u=y}}u>f&&(c.multiplyScalar(f/u),u=f),u=Math.max(u,Math.abs(o-l)*1.3+.02);let h=c.clone().normalize(),d=r.clone().addScaledVector(h,-r.dot(h)).normalize(),g=(o*o-l*l+u*u)/(2*u),x=Math.sqrt(Math.max(0,o*o-g*g)),p=e.P.clone().addScaledVector(h,g).addScaledVector(d,x),m=e.P.clone().addScaledVector(h,u);this.aim(e,p.clone().sub(e.P).normalize()),t.P.copy(p),this.aim(t,m.clone().sub(p).normalize(),a),n.P.copy(m)}raus(e,t){let n=this.b;for(let s of[n.Chest,n.Hips]){let r=this.t2.copy(s.Q).multiply(this.t3.copy(s.rQ).invert()),a=this.t.copy(e).sub(s.P).applyQuaternion(this.t1.copy(r).invert()).add(s.rP);if(a.y>1.09!==(s===n.Chest)||a.y<.8||a.y>1.35)continue;let l=0;for(;l<oc.length-2&&oc[l+1][0]<a.y;)l++;let c=oc[l],u=oc[l+1],f=(a.y-c[0])/(u[0]-c[0]),h=c[1]+(u[1]-c[1])*f+t,d=c[2]+(u[2]-c[2])*f+t,g=Math.hypot(a.x/h,(a.z-Cu)/d);if(g>=1||g<1e-4)return null;if(a.z>-.03&&Math.abs(a.x)<.85*h)return new Ct(0,0,d*Math.sqrt(1-(a.x/h)**2)+Cu-a.z).applyQuaternion(r);let x=1/g-1;return new Ct(a.x*x,0,(a.z-Cu)*x).applyQuaternion(r)}return null}t=new Ct;t1=new Va;t2=new Va;t3=new Va;richte(e,t,n,s,r){if(n.lengthSq()<1e-6||s.lengthSq()<1e-6)return;n=n.clone().normalize(),s=s.clone().addScaledVector(n,-s.dot(n)).normalize();let a=e.dir.clone(),o=new Ct(-t,0,0).addScaledVector(a,t*a.x).normalize(),l=(c,u)=>new Ze().makeBasis(c,u,new Ct().crossVectors(c,u));e.Q.slerp(new Va().setFromRotationMatrix(l(n,s).multiply(l(a,o).transpose())).multiply(e.rQ),r)}apply(e,t,n=[0,0]){let s=this.b,r=c=>new Ct(...c);this.set(s.Hips,e.hipR,r(e.hip)),this.set(s.Spine,e.spine),this.set(s.Chest,e.chest),this.set(s.Neck,[e.neck[0]+n[1]*.3,e.neck[1]+n[0]*.3,e.neck[2]]),this.set(s.Head,[e.head[0]+n[1]*.7,e.head[1]+n[0]*.7,e.head[2]]);let a=s.Chest.Q.clone().multiply(s.Chest.rQ.clone().invert());for(let c of["L","R"]){let u=c=="L"?1:-1;this.set(s["Shoulder"+c],[0,0,u*e["sh"+c]]);let f=s["Hand"+c],h=f.rP.clone().add(r(e["h"+c])).sub(s.Chest.rP).applyQuaternion(a).add(s.Chest.P),d=u,g=h.clone(),x=r(e["e"+c]).applyQuaternion(a).normalize(),p=new Ct,m=s["UpperArm"+c],_=s["LowerArm"+c],v=a.clone().invert(),y=Math.min(t,.05),T=this.arm[c]||(this.arm[c]={o:new Ct,q:new Ct,w:new Ct,r:new Ct,e:null,neu:40}),S=e["ri"+c],w=()=>{h.copy(g).add(this.t.copy(T.o).applyQuaternion(a)),p.copy(x).add(this.t.copy(T.q).applyQuaternion(a)).normalize()};if(e.flach>.05)T.o.multiplyScalar(Math.exp(-y*9)),T.q.multiplyScalar(Math.exp(-y*9));else{let N=Math.exp(-y*2.2),k=T.neu||Math.max(1,Math.round(y*150)),H=.0055;T.neu=0,T.o.multiplyScalar(N),T.q.multiplyScalar(N);let Y=new Ct,J=new Ct,X=(fe,ne,me)=>{fe.add(ne.clone().applyQuaternion(v).multiplyScalar(me))};for(let fe=0;fe<k;fe++){w(),this.ik(m,_,f,h,p,0),Y.set(0,0,0),J.set(0,0,0);let ne=this.raus(h,.026);ne&&X(Y,ne,.5);let me=f.P.clone().sub(_.P).normalize();S[6]>.05&&me.lerp(r(S.slice(0,3)).applyQuaternion(a).normalize(),Math.min(1,S[6])),ne=this.raus(h.clone().addScaledVector(me,.085),.016),ne&&X(Y,ne,.4),ne=this.raus(_.P.clone().lerp(f.P,.7),.044),ne&&X(Y,ne,.5),ne=this.raus(_.P.clone().lerp(f.P,.35),.05),ne&&(X(Y,ne,.35),X(J,ne,2.5)),ne=this.raus(_.P,.046),ne&&X(J,ne,4),ne=this.raus(m.P.clone().lerp(_.P,.8),.032),ne&&(J.x+=d*Math.min(.2,ne.length()*4),J.y+=.1*Math.min(.2,ne.length()*4),Y.z+=ne.length()*.1),Y.length()>H&&Y.setLength(H),J.length()>.05&&J.setLength(.05),T.o.add(Y),T.q.add(J),T.o.length()>.17&&T.o.setLength(.17),T.q.length()>2&&T.q.setLength(2)}}{let N=J=>1-Math.exp(-y*J);T.w.lerp(T.o,N(22)),T.r.lerp(T.q,N(22)),h.copy(g).add(this.t.copy(T.w).applyQuaternion(a)),p.copy(x).add(this.t.copy(T.r).applyQuaternion(a)).normalize();let k=h.clone().sub(m.P).normalize(),H=p.clone().addScaledVector(k,-p.dot(k)),Y=H.length();if(H.normalize(),T.e){let J=T.e.clone().applyQuaternion(a);J.addScaledVector(k,-J.dot(k)).normalize();let X=Math.atan2(this.t.crossVectors(J,H).dot(k),J.dot(H));if(Math.abs(X)>2.2){let ne=r([d,0,-.3]).applyQuaternion(a);this.t.crossVectors(k,J).dot(ne)*X<0&&(X-=Math.sign(X)*_e)}let fe=Math.max(-7,Math.min(7,X*11*Math.min(1,.12+Y*1.5)));T.dw=(T.dw||0)+(fe-(T.dw||0))*N(16),H.copy(J.applyAxisAngle(k,T.dw*y))}T.e=H.clone().applyQuaternion(v),this.ik(m,_,f,h,H,e["t"+c]*.45)}let M=f.P.clone();this.set(f,e["w"+c]),f.P.copy(M);let b=f.P.clone().sub(s["LowerArm"+c].P).normalize();f.Q.premultiply(this.t1.setFromAxisAngle(b,e["t"+c]*.55*ri));let E=e["ri"+c];E[6]>.001&&this.richte(f,u,r(E.slice(0,3)).applyQuaternion(a),r(E.slice(3,6)).applyQuaternion(a),Math.min(1,E[6])),e.flach>0&&this.richte(f,u,new Ct(u*.35,0,1),this.g,e.flach),this.set(s["Fingers"+c],[0,0,0]);let A=new Ct(0,0,-u).applyQuaternion(f.Q.clone().multiply(f.rQ.clone().invert()));s["Fingers"+c].Q.premultiply(this.t1.setFromAxisAngle(A,e["f"+c]*ri));let P=s["Foot"+c],U=P.rP.clone().add(r(e["foot"+c])),B=s.Hips.Q.clone().multiply(s.Hips.rQ.clone().invert()),L=u*e["aus"+c]*ri;this.ik(s["UpperLeg"+c],s["LowerLeg"+c],P,U,new Ct(u*.05+te(L),0,Ga(L)).applyQuaternion(B));let I=P.P.clone();P.Q.copy(P.rQ).premultiply(this.t1.setFromAxisAngle(new Ct(1,0,0),e["toe"+c]*ri)).premultiply(this.t1.setFromAxisAngle(new Ct(0,1,0),L)),P.P.copy(I),this.set(s["Toe"+c])}let o=this.welt.clone().invert();if(this.g.set(0,-1,0).transformDirection(o),this.hoch=this.welt.elements[13],this.vorher){let c=o.multiply(this.vorher),u=Math.acos(Math.min(1,Math.max(-1,(c.elements[0]+c.elements[5]+c.elements[10]-1)/2))),f=.8/(1+u*Math.min(60,1/Math.max(t,.004))/11);for(let h of this.springs)if(h.tail&&h.K[2]>.2)for(let d of[h.tail,h.prev])d.lerp(this.t.copy(d).applyMatrix4(c),f)}this.vorher=(this.vorher||new Ze).copy(this.welt),this.zeit=Math.min(.07,(this.zeit||0)+t);let l=0;for(;this.zeit>=1/60-1e-4;)this.zeit-=1/60,this.spring(e,!0),l++;l||this.spring(e,!1);{let c=e.atem||0;s.Chest.scale.set(1+.01*c,1+.004*c,1+.026*c),s.Spine.scale.set(1+.004*c,1,1+.012*c)}for(let c of this.order)c.pb?c.quaternion.copy(this.t1.copy(c.pb.Q).invert().multiply(c.Q)):(c.quaternion.copy(c.lQ).multiply(this.t1.copy(c.rQ).invert().multiply(c.Q)),c.position.copy(c.lP).add(c.P).sub(c.rP));if(this.face){let c=this.face.morphTargetDictionary,u=this.face.morphTargetInfluences,f=e.zwink||0,h=e.joy,d=(_,v,y)=>{let T=Math.max(0,y-.5)*2,S=Math.max(v,Math.min(1,y*2)),w=Math.min(1,Math.max(0,(S-.72)/.28));u[c["Froehlich_"+_]]=T,u[c["Blinzeln_"+_]]=S*(1-T),c["Unten_"+_]!==void 0&&(u[c["Unten_"+_]]=w*w*(3-2*w)*(1-T))};d("L",Math.max(e.blink,f),h*(1-f)),d("R",e.blink,h);let g=e.auf,x=e.breit*Math.min(1,e.auf*3),p=e.rund*Math.min(1,e.auf*3),m=Math.max(1,g+x+p);u[c.Mund_Auf]=g/m,u[c.Mund_Breit]=x/m,u[c.Mund_Rund]=p/m}}spring(e,t=!0){let n=this.b,s=new Ct,r=new Ct,a=n.Chest.P.z-n.Chest.rP.z;for(let o of this.springs){this.set(o);let l=o.name;l.startsWith("Ear")&&(this.t1.setFromAxisAngle(new Ct(0,0,1),(l.includes("L")?1:-1)*e.ear[l.includes("L")?0:1]*ri),o.Q.premultiply(this.t1));let c=this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()),u=o.dir.clone().applyQuaternion(c);r.copy(u).addScaledVector(this.t.set(0,-1,0).applyQuaternion(c).multiplyScalar(-1).add(this.g),o.K[2]),r.lengthSq()<1e-4&&r.copy(u),r.normalize();let f=r.clone().multiplyScalar(o.len).add(o.P);if(o.tail||(o.tail=f.clone(),o.prev=f.clone()),t){let d=o.tail.clone().sub(o.prev).multiplyScalar(1-o.K[1]);o.prev.copy(o.tail),o.tail.add(d).lerp(f,o.K[0]*.35).addScaledVector(this.wind,o.len*.01)}if(/^(Hair|Braid)/.test(l)){let d=this.t.copy(this.g).dot(o.tail)*-1+this.hoch;d<.03&&(o.tail.addScaledVector(this.g,d-.03),t&&this.g.y>0&&(o.tail.x+=(/L$/.test(l)?1:/R$/.test(l)?-1:0)*.006))}if(l.startsWith("Hair")&&this.g.y<-.5)for(let d of["L","R"]){let g=n["LowerArm"+d].P,x=this.t.copy(o.tail).sub(g),p=x.length(),m=.115;p<m&&(x.z=Math.min(x.z,-.02),o.tail.addScaledVector(x.normalize(),(m-p)*.6))}if(/^(Hair|Braid)/.test(l)&&o.kid){let d=o.kid.rP.z+a+.012;o.tail.z>d&&(o.tail.z=d)}if(l.startsWith("Skirt"))for(let d of["L","R"]){let g=n["UpperLeg"+d],x=g.P.clone().lerp(n["LowerLeg"+d].P,.22),p=o.tail.clone().sub(x);p.y=0;let m=.085,_=p.length();_<m&&o.tail.addScaledVector(p.normalize(),m-_)}if(s.copy(o.tail).sub(o.P).normalize(),!o.K[3]&&o.K[2]>.2&&this.hoch-this.g.dot(o.tail)>.16){let d=s.angleTo(r),g=(l[0]==="B"?34:26)*ri;d>g&&(s.lerpVectors(r,s,g/d).normalize(),t&&o.prev.lerp(this.t.copy(o.P).addScaledVector(s,o.len),.5))}if(o.K[3]){let d=s.angleTo(u),g=(l[0]==="S"?13+(o.K[3]-13)*(1+this.g.y)/2:o.K[3])*ri;d>g&&s.lerpVectors(u,s,g/d).normalize()}o.tail.copy(o.P).addScaledVector(s,o.len);let h=o.dir.clone().applyQuaternion(this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()));o.Q.premultiply(this.t1.setFromUnitVectors(h,s))}}};var Ft=F,op=Jt,Zn=Math.PI*2,dt=(i,e={})=>new Ge({color:i,roughness:.55,metalness:.05,...e}),Xe=(i,e,t=0,n=0,s=0)=>{let r=new nt(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.frustumCulled=!1,r},Gs=(i,e=32)=>new xa(i.map(([t,n])=>new ue(t,n)),e);function lp(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");if(s.fillStyle=i,s.fillRect(0,0,128,128),s.fillStyle=e,t)for(let a=0;a<4;a++)for(let o=0;o<4;o++)s.beginPath(),s.arc(a*32+(o%2?24:8),o*32+16,7,0,Zn),s.fill();else for(let a=-4;a<4;a++)s.beginPath(),s.moveTo(a*32,128),s.lineTo(a*32+16,128),s.lineTo(a*32+144,0),s.lineTo(a*32+128,0),s.fill();let r=new Pt(n);return r.colorSpace=ft,r.wrapS=ln,r.repeat.set(2,1),r}var Xa=(i,e,t)=>Xe(new Wt(i,20,14),dt(e,t)),hc={party(){let i=new ot,e=Xe(new ti(.052,.16,36,1,!0),new Ge({map:lp("#ff5fa6","#ffd34d"),roughness:.35,metalness:.3,side:qe}),0,.062,0),t=Xa(.019,"#35e0d0",{roughness:.9});t.position.y=.145;let n=Xe(new Bt(.052,.008,10,36).rotateX(Math.PI/2),dt("#ffd34d",{metalness:.6,roughness:.3}),0,-.016,0);return i.add(e,t,n),i.rotation.z=-.2,i.position.x=.014,i},hase(){let i=new ot;for(let e of[1,-1]){let t=new ot,n=Xe(new Wt(1,20,16),dt("#fdf6ff",{roughness:.95}),0,.095,0),s=Xe(new Wt(1,20,16),dt("#ff9ac6",{roughness:.9}),0,.092,.007);n.scale.set(.028,.105,.014),s.scale.set(.016,.078,.0105),t.add(n,s),t.position.set(e*.032,-.02,0),t.rotation.z=-e*.2,t.userData.ohr=e,i.add(t)}return i.add(Xe(new Bt(.069,.007,8,40).rotateX(Math.PI/2),dt("#fdf6ff"),0,-.045,0)),i},santa(){let i=new ot,e=dt("#e01f3c",{roughness:.85}),t=dt("#ffffff",{roughness:1}),n=-.062,s=0,r=.079,a=[];for(let h=0;h<=8;h++){let d=h/8;a.push([.079*Math.pow(1-d,.8)+.008,-.062+.21*d-.05*d*d,.1*d*d])}let o=new je,l=[],c=[],u=28;a.forEach(([h,d,g])=>{for(let x=0;x<=u;x++){let p=x/u*Zn;l.push(g+Math.cos(p)*h,d,Math.sin(p)*h)}});for(let h=0;h<8;h++)for(let d=0;d<u;d++){let g=h*(u+1)+d,x=g+u+1;c.push(g,x,g+1,x,x+1,g+1)}o.setAttribute("position",new Re(l,3)),o.setIndex(c),o.computeVertexNormals(),e.side=qe,i.add(Xe(o,e),Xe(new Bt(.079,.02,12,40).rotateX(Math.PI/2),t,0,-.06,0));let f=Xa(.026,"#ffffff",{roughness:1});return f.position.set(.108,.098,0),i.add(f),i},hexe(){let i=new ot,e=dt("#2a1440",{roughness:.7,side:qe});return i.add(Xe(Gs([[.158,-.052],[.15,-.044],[.08,-.05],[.074,-.03],[.045,.07],[.02,.15],[.001,.185]]),e),Xe(new Bt(.073,.01,10,40).rotateX(Math.PI/2),dt("#ff8a1f",{emissive:"#ff6a00",emissiveIntensity:.35}),0,-.03,0)),i.rotation.z=-.1,i},herz(){let i=new ot,e=new On;e.moveTo(0,-.022),e.bezierCurveTo(-.045,.01,-.022,.038,0,.016),e.bezierCurveTo(.022,.038,.045,.01,0,-.022);let t=new Oi(e,{depth:.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3});t.center(),i.add(Xe(new Bt(.069,.006,8,40).rotateX(Math.PI/2),dt("#ff2e6e"),0,-.045,0));for(let n of[1,-1]){let s=new ot;s.add(Xe(new cn(.003,.003,.1,8),dt("#ff2e6e"),0,.03,0),Xe(t,dt("#ff2e6e",{roughness:.25}),0,.1,0)),s.position.set(n*.04,-.02,0),s.rotation.z=-n*.3,s.userData.ohr=n,i.add(s)}return i}};hc.schlaf=()=>{let i=new ot,e=.0715,t=[],n=[],s=40,r=12,a=l=>{let c=Math.abs(l);return[.0235*Math.sqrt(Math.max(0,1-Math.pow(c,4)))+.002,-.0235*Math.sqrt(Math.max(0,1-Math.pow(c,4)))*(1-.42*Math.exp(-c*c*26))-.002]};for(let l=0;l<=s;l++){let c=l/s*2-1,[u,f]=a(c),h=c*.98;for(let d=0;d<=r;d++){let g=d/r,x=f+(u-f)*g,p=Math.sin(g*Math.PI),m=e+.004+.0055*Math.sqrt(p)*Math.sqrt(1-Math.pow(Math.abs(c),6));t.push(Math.sin(h)*m,-.06+x,Math.cos(h)*m)}}for(let l=0;l<s;l++)for(let c=0;c<r;c++){let u=l*(r+1)+c,f=u+r+1;n.push(u,f,u+1,f,f+1,u+1)}let o=new je;o.setAttribute("position",new Re(t,3)),o.setIndex(n),o.computeVertexNormals(),i.add(Xe(o,dt("#4a3d80",{roughness:.8,side:qe}))),i.add(Xe(new Bt(e+.001,.0042,8,56).rotateX(Math.PI/2),dt("#1f1836",{roughness:.9}),0,-.06,0));for(let l of[1,-1]){let c=l*.42,u=e+.0098,f=l>0?"#63e3ec":"#ff8fbe",h=Xe(new Bt(.0105,.0021,8,22,Math.PI),dt(f,{emissive:f,emissiveIntensity:.45}),Math.sin(c)*u,-.057,Math.cos(c)*u);h.rotation.set(0,c,Math.PI,"YXZ"),i.add(h);for(let d of[-1,0,1]){let g=Xe(new vr(.0016,.0045,4,8),dt(f,{emissive:f,emissiveIntensity:.45}),Math.sin(c+d*.1)*u,-.0695+.002*Math.abs(d),Math.cos(c+d*.1)*u);g.rotation.set(0,c,d*.5,"YXZ"),i.add(g)}}return i};var sy=(i,e)=>{let t=document.createElement("canvas");t.width=i*16,t.height=e*16;let n=t.getContext("2d");n.fillStyle="#a9a3b6",n.fillRect(0,0,i*16,e*16),n.strokeStyle="#fff",n.lineWidth=5.6,n.lineCap="round";for(let r=0;r<i;r++)for(let a=0;a<e;a++)for(let o of[1,-1])n.beginPath(),n.moveTo(r*16+8+o*6,a*16+2),n.lineTo(r*16+8+o*2.6,a*16+13),n.stroke();let s=new Pt(t);return s.colorSpace=ft,s};hc.muetze=()=>{let i=new ot,e=[];for(let f=0;f<=16;f++){let h=f/16*Math.PI/2;e.push([Math.max(5e-4,Math.cos(h)*.0585),-.03+Math.pow(Math.sin(h),.9)*.066])}let t=Xe(Gs(e,64),new Ge({map:sy(40,8),color:"#ff5fa6",roughness:1,side:qe})),n=new Bt(.059,.01,14,160).rotateX(Math.PI/2),s=n.attributes.position;for(let f=0;f<s.count;f++){let h=Math.atan2(s.getZ(f),s.getX(f)),d=1+.022*Math.sin(h*44);s.setXYZ(f,s.getX(f)*d,s.getY(f)*1.25,s.getZ(f)*d)}n.computeVertexNormals(),i.add(t,Xe(n,dt("#fff6ea",{roughness:1}),0,-.032,0));let r=new ot,a=5,o=()=>(a=a*16807%2147483647)/2147483647,l=new Ui(new ti(.0024,.016,5).translate(0,.007,0),dt("#ffffff",{roughness:1}),520),c=new Ze,u=new op;for(let f=0;f<520;f++){let h=o()*2-1,d=o()*Zn,g=Math.sqrt(1-h*h),x=new Ft(g*Math.cos(d),h,g*Math.sin(d));u.setFromUnitVectors(new Ft(0,1,0),x.clone().add(new Ft(o()-.5,o()-.5,o()-.5).multiplyScalar(.5)).normalize()),c.compose(x.multiplyScalar(.017),u,new Ft(1,1,1).multiplyScalar(.8+.4*o())),l.setMatrixAt(f,c)}return l.frustumCulled=!1,r.add(l,Xa(.019,"#f1ebfa",{roughness:1})),r.position.y=.046,i.add(r),i.rotation.z=-.13,i.position.x=.006,i};var qa={sekt(){let i=new ot,e=new jt({color:"#eaf6ff",roughness:.05,metalness:0,transparent:!0,opacity:.34,side:qe,depthWrite:!1,envMapIntensity:3});i.add(Xe(Gs([[.034,-.072],[.033,-.069],[.005,-.064],[.0042,0],[.0045,.02],[.014,.032],[.024,.06],[.0275,.1],[.0265,.15]]),e));let t=Xe(Gs([[5e-4,.028],[.012,.033],[.0222,.061],[.0252,.1],[.0252,.128],[5e-4,.128]]),new Ge({color:"#ffcf5a",emissive:"#d98a10",emissiveIntensity:.42,roughness:.2,transparent:!0,opacity:.86}));t.renderOrder=-1,i.add(t);let n=26,s=new Float32Array(n*3),r=new Ds(new je().setAttribute("position",new gt(s,3)),new ts({color:"#fffbe0",size:.0055,transparent:!0,opacity:.95,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=2;let a=Array.from({length:n},()=>[Math.random()*Zn,Math.random()*.017,Math.random()]);return i.add(r),i.userData.lauf=o=>{a.forEach(([l,c,u],f)=>{let h=(o*.55+u)%1;s[f*3]=Math.cos(l+o*.4)*c,s[f*3+1]=.045+h*.082,s[f*3+2]=Math.sin(l+o*.4)*c+.012}),r.geometry.attributes.position.needsUpdate=!0},i},ei(){let i=new ot,e=Xe(new Wt(.04,28,20),new Ge({map:lp("#8fe9ff","#ff7ab8",!0),roughness:.45}),0,.035,0);return e.scale.y=1.3,i.add(e),i}};qa.schirm=()=>{let i=new ot,e=.45,t=.9,n=.285,s=8,r=s*10,a=18,o=dt("#dcd6ea",{metalness:.75,roughness:.25}),l=dt("#fff6ff",{roughness:.5,side:qe}),c=(v,y,T=0)=>{let S=(y/Zn*s%1+1)%1,w=Math.sin(S*Math.PI),M=v*1.36,b=(e*Math.sin(M)/Math.sin(1.36)+T)*(1-.045*v*w);return new Ft(Math.cos(y)*b,t-n*(1-Math.cos(M))/(1-Math.cos(1.36))+.04*w*Math.pow(v,5)-.006*w*Math.sin(v*Math.PI)+T*.6,Math.sin(y)*b)},u=(v,y,T,S)=>{let w=[],M=[];for(let E=0;E<=T;E++)for(let A=0;A<=r;A++){let P=c(v+(y-v)*E/T,A/r*Zn,S);w.push(P.x,P.y,P.z)}for(let E=0;E<T;E++)for(let A=0;A<r;A++){let P=E*(r+1)+A,U=P+r+1;M.push(P,P+1,U,U,P+1,U+1)}let b=new je;return b.setAttribute("position",new Re(w,3)),b.setIndex(M),b.computeVertexNormals(),b},f=new Lt([[0,-.055,0],[0,-.11,0],[0,-.155,0],[.012,-.186,0],[.038,-.198,0],[.063,-.184,0],[.071,-.158,0]].map(v=>new Ft(...v))),h=dt("#ff5fa6",{roughness:.3});i.add(Xe(new cn(.0065,.0065,t+.07,16),o,0,t/2-.02,0),Xe(new Xt(f,48,.0125,14),h));let d=u(0,1,a,0).toNonIndexed(),g=[],x=d.attributes.position,p=new Float32Array(x.count*3);for(let v=0;v<x.count;v+=3)g.push(Math.floor((Math.atan2(x.getZ(v)+x.getZ(v+1)+x.getZ(v+2),x.getX(v)+x.getX(v+1)+x.getX(v+2))/Zn+1)%1*s)%2);let m=new be("#ff7ab8"),_=new be("#5fe3ea");for(let v=0;v<x.count;v++)(g[v/3|0]?m:_).toArray(p,v*3);d.setAttribute("color",new gt(p,3)),d.userData.feld=g,i.add(Xe(d,new Ge({vertexColors:!0,roughness:.42,side:qe}))),i.add(Xe(u(.945,1.004,3,.0022),l),Xe(new Wt(.0125,18,12),h,.071,-.155,0));for(let v=0;v<s;v++){let y=v/s*Zn,T=new Lt([.02,.2,.4,.6,.8,1].map(E=>c(E,y,-.005)));i.add(Xe(new Xt(T,24,.0026,6),o));let S=c(1.01,y),w=Xa(.0085,"#fff6ff",{roughness:.3});w.position.copy(S),i.add(w);let M=c(.56,y,-.006),b=new Ft(0,t-.3,0);i.add(Xe(new Xt(new br(b,M),2,.0021,6),o))}i.add(Xe(new cn(.0135,.0135,.03,18),o,0,t-.3,0),Xe(new Wt(.015,20,14),h,0,t+.008,0));for(let v of[1,-1]){let y=v>0?0:Math.PI,T=c(.4,y),S=new Ft(v*.48,.88,0).normalize(),w=new ot,M=new ti(.058,.1,4,1).rotateY(Math.PI/4);M.scale(1,1,.42);let b=new ti(.036,.068,4,1).rotateY(Math.PI/4);b.scale(1,1,.42),w.add(Xe(M,l,0,.053,0),Xe(b,h,0,.043,.0125)),w.position.copy(T),w.quaternion.setFromUnitVectors(new Ft(0,1,0),S),i.add(w)}return i.userData.schraeg=1,i};qa.tasse=()=>{let i=new ot,e=dt("#f4effc",{roughness:.3});i.add(Xe(Gs([[5e-4,-.045],[.034,-.045],[.038,-.03],[.04,.045],[.036,.045],[.033,-.035],[5e-4,-.036]]),e),Xe(new oa(.035,24).rotateX(-Math.PI/2),dt("#7a4326",{roughness:.4}),0,.034,0),Xe(new Bt(.022,.007,10,20),e,.045,0,0)),i.children.forEach(t=>{t.position.z+=.021,t.position.x+=.013});for(let[t,n]of[[-.008,.006],[.014,.018],[.002,.026]]){let s=Xa(.0095,"#fffaf0",{roughness:1});s.position.set(t+.006,.036,n),s.scale.y=.75,i.add(s)}return i};qa.eis=()=>{let i=new ot,e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#e2a65a",t.fillRect(0,0,256,256);for(let[o,l,c]of[["#a9682c",7,0],["#f6cd8b",3,-5]]){t.strokeStyle=o,t.lineWidth=l;for(let u=-8;u<16;u++)t.beginPath(),t.moveTo(u*32+c,0),t.lineTo(u*32+128+c,256),t.moveTo(u*32+c,0),t.lineTo(u*32-128+c,256),t.stroke()}let n=new Pt(e);n.colorSpace=ft,n.wrapS=n.wrapT=ln,n.repeat.set(1,2.6),i.add(Xe(Gs([[.001,-.055],[.006,-.05],[.033,.07],[.0355,.071],[.0355,.079],[.03,.079]],40),new Ge({map:n,roughness:.75,side:qe})));let s=(o,l,c,u,f)=>{let h=new Wt(o,48,36),d=h.attributes.position;for(let x=0;x<d.count;x++){let p=d.getX(x),m=d.getY(x),_=d.getZ(x),v=Math.atan2(_,p),y=m/o,T=1+.016*Math.sin(v*5+m*190)+.012*Math.sin(v*9-m*260)+(f&&y<-.25&&y>-.8?.13*Math.sin((y+.25)/-.55*Math.PI)*(1+.35*Math.sin(v*7)):0);d.setXYZ(x,p*T,m*(y<-.5?.9:1),_*T)}h.computeVertexNormals();let g=Xe(h,dt(c,{roughness:.55}),0,l,0);return i.add(g),g};s(.0385,.1,"#ff9ac6",0,1),s(.0345,.151,"#8fe9ff",0,1);let r=["#ffd667","#ff5fa6","#8f6bff","#ffffff","#ff8a4c"];for(let o=0;o<34;o++){let l=o*2.4,c=.05+.9*(o*.755%1),u=Math.sqrt(1-c*c),f=new Ft(Math.cos(l)*u,c,Math.sin(l)*u),h=Xe(new vr(.0017,.006,3,8),dt(r[o%5],{roughness:.4}));h.position.copy(f).multiplyScalar(.0375),h.position.y+=.151,h.quaternion.setFromUnitVectors(new Ft(0,1,0),new Ft(-f.z+.3*f.y,.4*Math.sin(o*7),f.x).normalize()),i.add(h)}let a=Xe(new cn(.0055,.0055,.07,18),dt("#d9924a",{roughness:.7}),.016,.19,-.006);return a.rotation.z=-.42,i.add(a),i};hc.taucher=()=>{let i=new ot,e=dt("#ff5fa6",{roughness:.35}),t=.0655,n=-.066,s=Array.from({length:72},(u,f)=>{let h=f/72*Zn,d=Math.cos(h),g=Math.sin(h),x=(p,m)=>Math.sign(p)*Math.pow(Math.abs(p),m);return[.046*x(d,.62),.0185*x(g,.7)-(g<0?.006*Math.exp(-Math.pow(d*4.2,2))*-1.4:0)]}),r=(u,f,h)=>{let d=u/t,g=.0375+f,x=Math.sqrt(Math.max(3e-4,t*t-g*g))+h;return new Ft(Math.sin(d)*x,n+g,Math.cos(d)*x)};i.add(Xe(new Xt(new Lt(s.map(([u,f])=>r(u,f,.006)),!0),144,.0042,10,!0),e));{let u=[],f=[],h=s.length;for(let x=0;x<=5;x++)for(let[p,m]of s){let _=r(p*x/5,m*x/5,.0075);u.push(_.x,_.y,_.z)}for(let x=0;x<5;x++)for(let p=0;p<h;p++){let m=x*h+p,_=x*h+(p+1)%h;f.push(m,m+h,_,_,m+h,_+h)}let d=new je;d.setAttribute("position",new Re(u,3)),d.setIndex(f),d.computeVertexNormals();let g=Xe(d,new jt({color:"#9ff0ff",roughness:.04,transparent:!0,opacity:.55,side:qe,depthWrite:!1,envMapIntensity:3}));g.castShadow=!1,i.add(g)}let a=[];for(let u=0;u<=30;u++){let f=.72+(Zn-1.44)*u/30;a.push(r(f*t,-.002,.0025))}let o=Xe(new Xt(new Lt(a),70,.0042,8),dt("#2b2a5c",{roughness:.6}));i.add(o);let l=.071,c=new Lt([[l-.03,-.082,.052],[l-.006,-.083,.03],[l,-.06,.006],[l+.002,-.015,-.002],[l+.003,.02,-.005],[l-.002,.044,-.01]].map(u=>new Ft(...u)));return i.add(Xe(new Xt(c,60,.0062,12),dt("#39c3d4",{roughness:.35})),Xe(new cn(.0072,.0072,.018,16),e,l-.001,.043,-.01)),i};qa.limo=()=>{let i=new ot,e=new jt({color:"#eefaff",roughness:.05,transparent:!0,opacity:.3,side:qe,depthWrite:!1,envMapIntensity:3}),t=document.createElement("canvas");t.width=4,t.height=128;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,128);s.addColorStop(0,"#ffc93a"),s.addColorStop(.5,"#ff8a3c"),s.addColorStop(1,"#ff2f76"),n.fillStyle=s,n.fillRect(0,0,4,128);let r=new Pt(t);r.colorSpace=ft;let a=new cn(.0335,.0265,.12,40),o=Xe(a,new Ge({map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.3,roughness:.25}),0,.012,0);o.renderOrder=-1,i.add(o);let l=Xe(Gs([[5e-4,-.056],[.0285,-.056],[.0295,-.05],[.0375,.092],[.0365,.094],[.0355,.092],[.028,-.046]],48),e);l.castShadow=!1;let c=dt("#f4fdff",{roughness:.1,transparent:!0,opacity:.75});for(let[m,_,v,y]of[[-.011,.072,.008,.4],[.012,.075,-.006,1.1],[-.004,.073,-.016,2]]){let T=Xe(new Rn(.017,.017,.017),c,m,_,v);T.rotation.set(y,y*2,.3),i.add(T)}let u=new ot;u.add(Xe(new cn(.02,.02,.005,32),dt("#ffd93b",{roughness:.5})),Xe(new cn(.017,.017,.0056,32),dt("#fff3b0",{roughness:.5})));for(let m=0;m<8;m++){let _=m/8*Zn,v=Xe(new Rn(.0125,.0062,.0011),dt("#ffcf2e"),Math.cos(_)*.0085,0,Math.sin(_)*.0085);v.rotation.y=-_,u.add(v)}u.rotation.set(Math.PI/2,0,.2),u.position.set(.033,.098,.01),i.add(u);let f=Xe(new cn(.0035,.0035,.155,12),dt("#ff5fa6",{roughness:.4}),-.014,.082,-.004);f.rotation.z=.2,i.add(f);let h=new ot;h.add(Xe(new cn(.0012,.0012,.085,6),dt("#d9a066"),0,-.03,0));let d=new ti(.034,.016,8,1,!0).toNonIndexed(),g=new Float32Array(d.attributes.position.count*3),x=new be("#8f6bff"),p=new be("#5fe3ea");for(let m=0;m<g.length/3;m++)((m/6|0)%2?x:p).toArray(g,m*3);return d.setAttribute("color",new gt(g,3)),d.computeVertexNormals(),h.add(Xe(d,new Ge({vertexColors:!0,roughness:.7,side:qe}),0,.008,0)),h.position.set(.012,.128,.016),h.rotation.set(.3,0,-.34),i.add(h,l),i};var ap={morgen:["schlaf","tasse"],regen:["","schirm"],kalt:["muetze",""],sonne:["","eis"],bad:["taucher","limo"],silvester:["party","sekt"],neujahr:["party","sekt"],geburtstag:["party",""],ostern:["hase","ei"],weihnachten:["santa",""],halloween:["hexe",""],valentin:["herz",""]},cc=class{constructor(e){this.f=e,this.n="",this.k=0,this.prost=0,this.t=0}setze(e){if(ap[e]||(e=""),e===this.n||(this.weg(),this.n=e,!e))return;let[t,n]=ap[e],s=this.f.b,r=(a,o,l,c,u)=>{let f=o.rQ.clone().invert();a.applyQuaternion(f),a.position.copy(new Ft(l,c,u).add(a.position.clone()).sub(o.rP).applyQuaternion(f));let h=new Ft;o.getWorldScale(h);let d=new Ft;this.f.root.getWorldScale(d),a.scale.multiplyScalar(d.x/h.x),a.position.multiplyScalar(d.x/h.x),o.add(a)};if(t){this.kopf=hc[t]();let a=new ot;a.add(this.kopf),this.kopf.scale.multiplyScalar({party:.86,hase:.9}[t]||1),r(a,s.Hat,0,t==="party"?1.694:t==="santa"||t==="schlaf"?1.688:1.692,0),this.kw=a,this.kg=a.scale.x,this.kd=1}n&&(this.hand=qa[n](),this.f.root.add(this.hand))}weg(){for(let e of[this.kw,this.hand])e&&(e.removeFromParent(),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}));this.kw=this.kopf=this.hand=null,this.n=""}faerben(e){if(e=e||{},this.kopf&&(this.n==="morgen"||this.n==="kalt")&&this.kopf.children[0].material.color.set(e.muetze||(this.n==="kalt"?"#ff5fa6":"#4a3d80")),this.hand&&this.n==="regen"){let t=this.hand.children[2].geometry.attributes.color,n=new be(e.schirm||"#ff7ab8"),s=new be(e.schirm?"#ffffff":"#5fe3ea"),r=this.hand.children[2].geometry.userData.feld;for(let a=0;a<t.count;a++){let o=r[a/3|0]?n:s;t.setXYZ(a,o.r,o.g,o.b)}t.needsUpdate=!0}}anstossen(){this.prost=2.6}pose(e,t,n,s,r,a){this.t+=s;let o=this.hand&&n?1:0;if(this.k+=(o-this.k)*Math.min(1,s*(o?4:9)),this.prost>0&&(this.prost-=s),!this.hand||this.k<.01)return;let l=2.6-this.prost,c=this.prost>0?a(0,.45,l)*(1-a(1.9,2.6,l)):0,u=Math.sin(this.t*1.7),f=t==="dance"?Math.sin(this.t*Zn):0;r(e,"R",this.k,[-.175-(this.n==="regen"?.034:0)+.05*c+.012*f,1.13+.008*u+.26*c+.014*f,.205+.07*c],[.42-.2*c,.16+.1*c,.9],[.9,-.05,-.42],72,[-1,-.75,-.35]),c>.02&&(e.joy=Math.max(e.joy,c>.5?1:0),e.breit=.5,e.auf=Math.max(e.auf,.3*c),e.head=[e.head[0]-4*c,e.head[1]-5*c,e.head[2]+4*c])}lauf(e,t){let n=this.f;if(this.kw&&(this.kd+=((e?0:1)-this.kd)*Math.min(1,t*7),this.kw.scale.setScalar(this.kg*Math.max(.001,this.kd)),this.kw.visible=this.kd>.03),this.hand){let s=n.b.HandR,r=n.b.FingersR,a=new op().copy(s.Q).multiply(s.rQ.clone().invert()),o=s.P.clone().add(new Ft(-.048,-.082,.018).applyQuaternion(a)).add(new Ft(.03,0,0).applyQuaternion(a));this.hand.position.copy(o);let l=new Ft(0,0,1).applyQuaternion(a),c=this.hand.userData.schraeg?new Ft(.045,1,-.1).normalize():new Ft(0,1,0).lerp(l,.22).normalize();this.hand.quaternion.setFromUnitVectors(new Ft(0,1,0),c),this.hand.scale.setScalar(Math.max(.001,this.k>.5?Math.min(1,(this.k-.5)*3):0)),this.hand.visible=this.k>.5,this.hand.userData.lauf&&this.hand.userData.lauf(this.t)}this.kopf&&this.kopf.traverse(s=>{s.userData.ohr&&(s.rotation.x=.1*Math.sin(this.t*2.1+s.userData.ohr))})}};var Iu=Math.cos,ai=Math.PI,Mn=(i,e,t,n,s,r,a,o)=>{let l=e==="L"?1:-1;i["h"+e]=[l*(t-.2533),n-.9327,s-.0044],i["e"+e]=[l*r[0],r[1],r[2]],i["t"+e]=-l*a,i["f"+e]=o},bn=(i,e,t)=>i+(e-i)*t,us=(i,e,t=1)=>{let n=Iu(_e*i);e.hip[1]=-.018-.014*t*n,e.head[0]=4.5*t*n,e.hat=1.8*t*n,e.breit=.5,e.auf=.14+.1*t*Math.max(0,n),e.ear=[4*n*t,4*n*t]},uc={wiege(i,e){us(i,e);let t=te(ai*i);e.hip[0]=.05*t,e.hipR=[0,8*t,-5*t],e.spine[2]=5.5*t,e.chest=[0,-10*t,5*t],e.head[1]=5*t,e.head[2]=-7*t,e.toeL=20*Math.max(0,-t),e.toeR=20*Math.max(0,t),e.footL=[0,.03*Math.max(0,-t),0],e.footR=[0,.03*Math.max(0,t),0],Mn(e,"L",.17-.05*t,1.24+.11*t,.19,[1,-.9,-.3],60,45),Mn(e,"R",.17+.05*t,1.24-.11*t,.19,[1,-.9,-.3],60,45)},schritt(i,e){us(i,e);let t=(i%4+4)%4,n=.16,s=oe(0,.62,t)-oe(3,3.62,t),r=oe(1,1.62,t)-oe(2,2.62,t),a=(u,f)=>t>u&&t<f?te((t-u)/(f-u)*ai):0;e.footL=[n*(s-.5),.045*(a(0,.62)+a(3,3.62)),0],e.footR=[n*(r-.5),.045*(a(1,1.62)+a(2,2.62)),0],e.toeL=16*a(3,3.62),e.toeR=16*a(1,1.62);let o=(s+r)/2-.5,l=Math.max(a(.55,1.45),a(2.55,3.45));e.hip[0]=n*o*1.05,e.hipR=[0,-10*o,3*o],e.spine[2]=-4*o,e.chest=[0,16*o,-4*o],e.head[2]=6*o,e.head[1]=8*o;let c=.25-.205*l;Mn(e,"L",c+.03*o,1.13+.07*l,.17+.05*l,[1,-.7,-.5],62*(1-.6*l),30*(1-l)+8),Mn(e,"R",c-.03*o,1.13+.07*l,.17+.05*l,[1,-.7,-.5],62*(1-.6*l),30*(1-l)+8)},welle(i,e){us(i,e,.7);let t=te(ai*i/2),n=te(ai*i/2-.5);e.hip[0]=-.05*t,e.hipR=[0,0,4.5*t],e.spine[2]=-6*t,e.chest=[-4,0,-6*n],e.head[2]=-5*n,e.head[0]-=5,e.toeL=14*Math.max(0,t),e.toeR=14*Math.max(0,-t),e.hL=[-.065-.085*n,.74-.045*t,.09],e.hR=[.065-.085*n,.74+.045*t,.09],e.eL=[1,.1,-.4],e.eR=[-1,.1,-.4],e.tL=-24,e.tR=24,e.fL=e.fR=8,e.wL=[0,0,-14*n],e.wR=[0,0,-14*n],e.joy=oe(4,4.3,i%8)*(1-oe(7,7.4,i%8))},faust(i,e){us(i,e,1.35);let t=i%8<4?"R":"L",n=t==="R"?"L":"R",s=t==="R"?-1:1,r=Iu(_e*i),a=i%4,o=oe(0,.6,a)*(1-oe(3.4,4,a)),l=s*o;e.spine[2]=-l*3,e.chest=[-3-2*r,l*9,-l*3],e.head[2]=l*5,e.hip[0]=-l*.025,e.hipR=[0,-l*4,l*2],Mn(e,t,bn(.21,.17,o),bn(1.24,1.6,o)+.1*r*o,bn(.16,.1,o),[1,bn(-.5,-.1,o),bn(-.6,-.3,o)],bn(52,60,o),70),Mn(e,n,.21,bn(1.24,1.1,o)-.02*r*o,bn(.16,.15,o),[1,-.5,-.6],52,70),e.auf=.45},huefte(i,e){us(i,e,.5);let t=te(ai*i),n=Iu(ai*i);e.hip[0]=.052*t,e.hip[2]=.026*n,e.hipR=[5*n,6*t,-6*t],e.spine=[-4*n,0,5*t],e.chest=[-1,-7*t,4*t],e.head=[2,9*te(ai*i/4),-7*t],e.toeL=18*Math.max(0,-t),e.toeR=18*Math.max(0,t),Mn(e,"L",.215+.05*t,1.02,.055,[1,.05,-.55],34,34),Mn(e,"R",.215-.05*t,1.02,.055,[1,.05,-.55],34,34),e.zwink=oe(3.8,4,i%8)*(1-oe(4.5,4.7,i%8))},disco(i,e){us(i,e,.9);let t=i%8<4?"R":"L",n=t==="R"?"L":"R",s=t==="R"?-1:1,r=i%4,a=oe(0,.7,r)-oe(1,1.7,r)+oe(2,2.7,r)-oe(3,3.7,r);e.hip[0]=-s*(.045*a-.015),e.hipR=[0,s*9*(a-.4),s*5*a],e.spine[2]=-s*5*a,e.chest=[-4*a,-s*13*(1-a)+s*6*a,-s*5*a],e.head=[3-9*a,s*17*a-s*4,s*4*a],e["toe"+t]=22*a;let o=oe(0,.6,r)*(1-oe(3.35,4,r));for(let l of["chest","hipR","head"])e[l]=e[l].map(c=>c*o);e.hip[0]*=o,Mn(e,t,bn(.215,.06+.3*a,o),bn(1.03,1.05+.5*a,o),bn(.06,.22-.07*a,o),[1,bn(.05,-.35,o),bn(-.55,-.4,o)],bn(34,40-18*a,o),bn(34,55-30*a,o)),Mn(e,n,.215,1.03,.06,[1,.05,-.55],34,34),e.joy=oe(6,6.3,i%8)*(1-oe(7.4,7.8,i%8))},hopser(i,e){let t=te(ai*i)**2,n=Math.floor(i)%2===0;e.hip[1]=-.034+.055*t,e.head[0]=3-6*t,e.hat=2*t,e.ear=[9*t,9*t];for(let s of["L","R"]){let r=s==="L"===n;e["foot"+s]=[0,(r?.17:.03)*t,(r?.07:0)*t],e["toe"+s]=(r?26:12)*t;let a=s==="L"===n?-1:1;Mn(e,s,.2,1.2+.1*a*t,.16+.05*a*t,[1,-.6,-.7],58,62)}e.chest=[2,(n?-9:9)*t,0],e.hipR=[0,(n?5:-5)*t,0],e.joy=0,e.breit=.55,e.auf=.45},schulter(i,e){us(i,e,.6);let t=te(_e*i),n=te(ai*i/4);e.shL=7*t,e.shR=-7*t,e.chest=[5*n,8*t,0],e.spine=[4*n,0,0],e.hip[2]=-.02*n,e.head=[-3*n,-5*t,5*te(ai*i/2)],e.hipR=[0,-4*t,0],e.toeL=10*Math.max(0,t),e.toeR=10*Math.max(0,-t),Mn(e,"L",.24,1.16+.02*t,.2+.045*t,[1,-.5,-.6],70,20),Mn(e,"R",.24,1.16-.02*t,.2-.045*t,[1,-.5,-.6],70,20),e.auf=.25},runter(i,e){us(i,e,.8);let t=i%8,n=oe(.2,3.2,t)*(1-oe(4.6,7.4,t)),s=te(ai*i);e.hip[1]-=.2*n,e.hip[2]=-.05*n,e.hip[0]=.045*s*(1-.4*n),e.hipR=[9*n,5*s,-4*s],e.spine=[5*n,0,4*s],e.chest=[4*n,-6*s,3*s],e.head[0]-=9*n,e.head[2]=-6*s,e.footL=[.05*n,0,0],e.footR=[-.05*n,0,0],e.ausL=8*n,e.ausR=8*n,Mn(e,"L",.2+.04*s,1.22+.34*n+.05*s,.18-.05*n,[1,-.5,-.4],56,20),Mn(e,"R",.2-.04*s,1.22+.34*n-.05*s,.18-.05*n,[1,-.5,-.4],56,20)}},ry=Object.keys(uc),fc=class{constructor(){this.n="wiege",this.ab=0,this.vor=null,this.b=0,this.zuletzt=["wiege"],this.nl=null}start(){this.n="wiege",this.ab=0,this.vor=null,this.b=0}weiter(e){if(!uc[e]){let s=ry.filter(r=>!this.zuletzt.includes(r));e=s[Math.random()*s.length|0]}for(this.zuletzt.push(e);this.zuletzt.length>4;)this.zuletzt.shift();let t=this.n,n=this.ab;return this.vor=this.vor&&this.nl?(s=>()=>s)(this.nl):s=>{let r=hs();return uc[t](s-n,r),r},this.n=e,this.ab=this.b,this.lang=this.b%1,e}pose(e){let t=this.b=e*2,n=!1;if(t-this.ab>=8){let o=this.ab+8;this.weiter(),this.ab=o,n=!0}let s=hs();uc[this.n](Math.max(0,t-this.ab),s);let r=s,a=(t-this.ab)/1.1;return a<1&&this.vor?r=Wa(this.vor(t),s,oe(0,1,Math.max(0,a))):this.vor=null,this.nl=r,this.neu=n,r}};var Sn=(i,e,t,n,s,r,a,o,l,c)=>{let u=-(a-s),f=r-n,h=Math.hypot(u,f)||1;for(let d=0;d<=35;d++){let g=d/35,x=Math.sin(Math.PI*g)*o,p=n+(r-n)*g+u/h*x,m=s+(a-s)*g+f/h*x,_=l*(.5+.5*Math.sin(Math.PI*g)),v=c*Math.sin(Math.PI*Math.min(1,g*1.15))*.32,y=Math.ceil(_*2.4);for(let T=-y;T<=y;T++)for(let S=-y;S<=y;S++){let w=(Math.round(p+S)+e)%e,M=Math.round(m+T);M<0||M>=t||(i[M*e+w]+=v*Math.exp(-(S*S+T*T)/(_*_)))}}},Fr={};function Vn(i,e,t,n,s,r){let a=e.getImageData(0,0,s,r),o=a.data,l=(h,d)=>n[Math.max(0,Math.min(r-1,d))*s+(h+s)%s],c=i&&Fr[i];if(!c){let h=t.createImageData(s,r),d=h.data,g=new Float32Array(s*r);c={F:n,l:g,n:t.canvas},i&&(Fr[i]=c);for(let x=0;x<r;x++)for(let p=0;p<s;p++){let m=x*s+p,_=m*4,v=n[m],y=l(p+2,x)-l(p-2,x),T=l(p,x+2)-l(p,x-2);g[m]=Math.max(.52,Math.min(1.34,.97+.2*Math.tanh(v*1.1)-T*.62-y*.16-(x<70?(70-x)/70*.28:0)-Math.max(0,(x-r+82)/82)*.1));let S=Math.hypot(y*1.6,T*1.6,1);d[_]=128-y*1.6/S*127,d[_+1]=128+T*1.6/S*127,d[_+2]=127/S+128,d[_+3]=255}t.putImageData(h,0,0)}for(let h=0,d=0;h<c.l.length;h++,d+=4){let g=c.l[h],x=g>1?(g-1)*60:0;o[d]=o[d]*g+x,o[d+1]=o[d+1]*g+x,o[d+2]=o[d+2]*g+x}e.putImageData(a,0,0);let u=new Pt(e.canvas),f=new Pt(c.n);u.colorSpace=ft;for(let h of[u,f])h.wrapS=ln,h.anisotropy=8;return{map:u,nor:f,h:l}}var En=Math.PI*2,fs=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),kt=(i,e,t)=>new F(i,e,t),un=(i,e)=>"#"+new be(i).multiplyScalar(e).getHexString(),Pu=i=>{let e=new be(i);return e.r*.3+e.g*.59+e.b*.11},wi=[[.592,.066,.12,-.006],[.58,.092,.142,-.026],[.564,.114,.162,-.042],[.545,.13,.184,-.053],[.52,.139,.205,-.061],[.494,.142,.217,-.063],[.465,.141,.22,-.058],[.43,.137,.219,-.05],[.4,.136,.218,-.045],[.376,.137,.219,-.044],[.366,.13,.212,-.038],[.342,.129,.211,-.037],[.337,.123,.204,-.031]],ay=[[.592,.05],[.57,.078],[.545,.096],[.52,.102],[.49,.098],[.46,.09],[.42,.078],[.38,.07],[.337,.066]],Ya=(i,e)=>{for(let t=1;t<i.length;t++)if(e>=i[t][0]){let n=Math.max(0,Math.min(1,(i[t-1][0]-e)/(i[t-1][0]-i[t][0])));return i[t-1].map((s,r)=>s+(i[t][r]-s)*n)}return i[i.length-1]},dc=(i,e,t=99)=>{let n=[];for(let s=0;s<i.length-1;s++){let r=o=>i[Math.max(0,Math.min(i.length-1,o))],a=s>=t?2:e;for(let o=0;o<a;o++){let l=o/a;n.push(i[s].map((c,u)=>{let f=r(s-1)[u],h=r(s+1)[u],d=r(s+2)[u];return s>=t?c+(h-c)*l:.5*(2*c+(h-f)*l+(2*f-5*c+4*h-d)*l*l+(3*c-f-3*h+d)*l*l*l)}))}}return n.push(i[i.length-1]),n},on=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")},ds=i=>{let e=new Pt(i);return e.colorSpace=ft,e.anisotropy=8,e},Za={"":{ballon:1,jacke:"#f4f1fb",kragen:"hai",zahn:"#1b1626",futter:"#17131f",neon:"#39c9dc",neon2:"#8f6bff",gurt:"#4b3fb4",bund:1},college:{ballon:1,kragen:"bund",futter:"#2a1f5c",neon:"",gurt:"",streif:1,patch:1,bund:1},nacht:{ballon:1,kragen:"hai",zahn:"#0c0a12",futter:"#0e0b16",neon:"#35e6ff",neon2:"#ff5fd0",gurt:"",leucht:1,bund:1},regen:{kragen:"kapuze",futter:"#1e5f6b",neon:"",gurt:"",lack:1,knopf:1,bund:0},kalt:{jacke:"#dcd6f5",kragen:"fell",futter:"#3a2f63",neon:"",gurt:"",stepp:1,bund:1},sonne:{jacke:"#fff1dc",kragen:"hemd",futter:"#f0d9b8",neon:"",gurt:"",kurz:1,bund:0}},cp={flaeche(i,e){return Ya(wi,i)},gew(i,e,t=.42){let n=this.bn||(this.bn=this.m[0].skeleton.bones.map(o=>o.name)),s=o=>n.indexOf(o),r=fs(.36,.45,e),a=t*fs(.105,.19,Math.abs(i))*fs(.42,.5,e);return[[s("Chest"),s("Spine"),s(i>0?"UpperArmL":"UpperArmR"),0],[r*(1-a),(1-r)*(1-a),a,0]]},tuch(i,e,t,n){let s=[],r=[],a=[],o=[],l=[],c=i[0].length-1;i.forEach((f,h)=>f.forEach((d,g)=>{s.push(d.x,d.y,d.z);let x=n?n(h/(i.length-1),g/c,d):[g/c,1-h/(i.length-1)];r.push(x[0],x[1]);let p=this.gew(d.x,d.y,t);o.push(...p[0]),l.push(...p[1])}));for(let f=0;f<i.length-1;f++)for(let h=0;h<c;h++){let d=f*(c+1)+h,g=d+c+1;a.push(d,g,d+1,g,g+1,d+1)}let u=new je;return u.setAttribute("position",new Re(s,3)),u.setAttribute("uv",new Re(r,2)),u.setIndex(a),this.haut(u,e,o,l)},punkt(i,e,t=0){let[,n,s,r]=Ya(wi,i),a=Math.cos(e),o=Math.sin(e),l=Math.sign(a)*Math.pow(Math.abs(a),.86);return kt(o*(n+t),i,.072+l*((a>0?s-.072:.072-r)+t))},winkel(i){let e=Ya(ay,i)[1],t=Ya(wi,i)[1];return Math.asin(Math.min(.98,e/t))},unterhemd(i){let t=[[.612,.046,.098,.008],[.598,.06,.112,-.004],[.58,.08,.126,-.02],[.56,.1,.14,-.032],[.535,.112,.158,-.042],[.505,.116,.178,-.046],[.47,.114,.186,-.042],[.435,.108,.18,-.032],[.4,.101,.168,-.018],[.375,.0965,.16,-.006],[.358,.094,.155,.002]],n=dc(t,4).map(([r,a,o,l])=>Array.from({length:73},(c,u)=>{let f=(u/72-.5)*En,h=Math.cos(f),d=Math.sin(f)*a;return kt(d,r,.072+h*(h>0?o-.072:.072-l)-(h>0?.04*fs(.092,.066,Math.abs(d)):0))})),s=on(512,128);s.fillStyle=i.kOben||"#1f1b27",s.fillRect(0,0,512,128),s.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<64;r++)s.fillRect(r*8,0,2,110);s.fillStyle="#8d5bd6",s.fillRect(0,117,512,11),this.tuch(n,new Ge({map:ds(s.canvas),roughness:.8,side:qe}),.3)},jackenstoff(i,e){let r=new Float32Array(655360),a=on(1024,640),o=on(1024,640),l=wi[0][0],c=wi[wi.length-1][0],u=_=>(l-_)/(l-c)*640,f=u(.368),h=i.jacke,d=Pu(h)>.35,g=(..._)=>Sn(r,1024,640,..._);if(!e.stepp)for(let _ of[1,-1]){let v=y=>512+_*y;for(let[y,T,S,w,M,b,E]of[[300,190,150,330,20,17,.9],[310,260,170,400,22,16,.9],[290,330,120,430,16,15,.9],[280,420,110,500,14,14,1],[300,480,140,545,12,13,1],[360,160,340,420,14,20,.7],[430,200,420,500,-12,20,.6],[120,500,210,560,-10,12,.8]])g(v(y),T,v(S),w,_*M,b,E*1.1),g(v(y)+_*b*1.5,T+b,v(S)+_*b*1.2,w+b,_*M,b*.9,-E*.85)}if(e.stepp)for(let _=0;_<640;_++)for(let v=0;v<1024;v++){let y=_%104/104;r[_*1024+v]=1.5*Math.pow(Math.sin(y*Math.PI),.55)-.9+.16*Math.sin(v*.11+Math.sin(_*.05)*2)*(1-Math.sin(y*Math.PI))}if(e.bund)for(let _=Math.ceil(f);_<640;_++)for(let v=0;v<1024;v++)r[_*1024+v]=.42*Math.sin(v/1024*En*96);a.fillStyle=h,a.fillRect(0,0,1024,640);let x=e.leucht?on(1024,640):null;x&&(x.fillStyle="#000",x.fillRect(0,0,1024,640));let p=(_,v,y,T=1)=>{for(let S of[1,-1])for(let[w,M]of[[T?"rgba(14,9,26,.55)":"",y+5],[v,y]]){if(!w)continue;let b=E=>{E.strokeStyle=w,E.lineWidth=M,E.lineJoin=E.lineCap="round",E.beginPath(),_.forEach(([A,P],U)=>E[U?"lineTo":"moveTo"](512+S*A,P)),E.stroke()};b(a),x&&w===v&&b(x)}};if(i.art!=="ohne"&&e.kurz&&this.hawaii(a,1024,640,h),e.neon){let _=i.streifen||e.neon;p([[222,0],[222,u(.5)],[196,u(.465)],[196,u(.425)],[214,u(.405)],[214,f-6]],_,11),p([[240,0],[240,u(.505)],[214,u(.47)],[214,u(.43)],[232,u(.41)],[232,f-6]],e.neon2,4,0)}if(e.gurt)for(let _ of[1,-1]){let v=512+_*150,y=512+_*420,T=Math.min(v,y),S=Math.abs(y-v),w=u(.405),M=u(.378)-w;a.fillStyle="rgba(14,9,26,.45)",a.fillRect(T-3,w-3,S+6,M+8),a.fillStyle=e.gurt,a.fillRect(T,w,S,M),a.fillStyle="rgba(255,255,255,.16)",a.fillRect(T,w+4,S,5),a.fillStyle="rgba(0,0,0,.28)",a.fillRect(T,w+M*.5,S,3),a.fillStyle="#c9c3da",a.fillRect(512+_*176-9,w-3,18,M+6),a.fillStyle=e.gurt,a.fillRect(512+_*176-4,w+4,8,M-8)}if(!e.stepp&&!e.kurz&&(a.setLineDash([7,5]),p([[258,0],[258,f]],d?"rgba(90,80,130,.5)":"rgba(255,255,255,.22)",2,0),a.setLineDash([])),e.patch){a.save(),a.translate(680,u(.437)),a.scale(.8,.86),a.lineJoin="round";let _=()=>{a.beginPath(),a.moveTo(-30,-44),a.lineTo(6,-44),a.lineTo(6,-30),a.lineTo(-2,-30),a.lineTo(-2,26),a.lineTo(20,26),a.lineTo(20,10),a.lineTo(34,10),a.lineTo(34,44),a.lineTo(-30,44),a.lineTo(-30,30),a.lineTo(-22,30),a.lineTo(-22,-30),a.lineTo(-30,-30),a.closePath()};_(),a.strokeStyle="#ff8fbe",a.lineWidth=15,a.stroke(),_(),a.strokeStyle="#fff8ec",a.lineWidth=8,a.stroke(),_(),a.fillStyle="#5fe3ea",a.fill(),a.restore()}if(e.bund){let _=e.streif?un(h,.72):e.leucht?"#15111f":d?un(h,.9):un(h,.8);a.fillStyle=_,a.fillRect(0,f,1024,640-f),e.streif&&(a.fillStyle=i.arm,a.fillRect(0,f+20,1024,11),a.fillRect(0,f+42,1024,11)),a.fillStyle="rgba(8,5,18,.30)",a.fillRect(0,f-3,1024,5)}else a.fillStyle="rgba(8,5,18,.25)",a.fillRect(0,594,1024,3);if(d&&!e.stepp)for(let _=0;_<r.length;_++)r[_]*=.62;let m=Vn("",a,o,r,1024,640);return x&&(m.leu=ds(x.canvas)),m},material(i,e,t={}){return new Ge({map:i.map,normalMap:i.nor,normalScale:new ue(e.stepp?1.4:.9,e.stepp?1.4:.9),roughness:e.lack?.22:e.leucht?.5:.8,metalness:0,side:qe,...i.leu?{emissiveMap:i.leu,emissive:new be("#ffffff"),emissiveIntensity:.95}:{},...t})},jacke(i){let e={...Za[i.basis]||Za[""]};this.schnitt=e,this.unterhemd(i);let t=this.jackenstoff(i,e),n=this.material(t,e),s=90,r=[],a=wi[0][0],o=wi[wi.length-1][0];for(let l of dc(wi,5,10)){let c=l[0],u=this.winkel(c);r.push(Array.from({length:s+1},(f,h)=>{let d=u+(En-2*u)*h/s,g=e.stepp&&c>.372?.0085*Math.pow(Math.abs(Math.sin((a-c)/(a-o)*640/104*Math.PI)),.6):0,x=this.punkt(c,d,g+(c>.37?.0016*Math.sin(d*7+c*50):0));return x.w=d,x}))}this.tuch(r,n,.42,(l,c,u)=>[(u.w/En+.5)%1===0?0:u.w/En+.5,(u.y-o)/(a-o)]),this.tuch(r.map(l=>l.map(c=>kt(c.x*.965,c.y+(c.y<.34?.002:0),.072+(c.z-.072)*.965))),new Ge({color:e.futter,roughness:.9,side:qe}),.42);for(let l of[1,-1]){let c=[];for(let h=0;h<=16;h++){let d=.575+-.23649999999999993*h/16;c.push(this.punkt(d,l*this.winkel(d),8e-4))}let u=new Lt(c);if(((h,d,g)=>{let x=new Xt(u,60,h,8);this.netzgew(x,new Ge({color:d,roughness:.5,...g}))})(.0042,e.streif?i.arm:e.lack?un(i.jacke,.82):e.leucht?i.streifen||e.neon:e.kurz?i.jacke:e.stepp?un(i.jacke,.8):"#2a2438",e.leucht?{emissive:i.streifen||e.neon,emissiveIntensity:.8}:e.lack?{roughness:.25}:{}),e.knopf||e.streif||e.kurz)for(let h=0;h<(e.kurz?4:5);h++){let d=.505-h*.032-(e.kurz?.01:0),g=this.punkt(d,l*(this.winkel(d)+.11),.002),x=new Wt(.0058,18,10);x.scale(1,1,.45),x.rotateY(l*.45),x.translate(g.x,g.y,g.z),this.netzgew(x,new Ge({color:e.streif||e.kurz?"#fff6e4":"#dfeff2",roughness:.25,metalness:e.kurz?0:.5}))}}this.jaermel(i,e),this["k_"+e.kragen](i,e)},netzgew(i,e){let t=i.attributes.position,n=[],s=[];for(let r=0;r<t.count;r++){let a=this.gew(t.getX(r),t.getY(r));n.push(...a[0]),s.push(...a[1])}return this.haut(i,e,n,s)},kragennetz(i,e,t,n){let s=i.map(a=>new Lt([...a.map(o=>kt(...o)),...a.slice(0,-1).reverse().map(([o,l,c])=>kt(-o,l,c))],!1,"centripetal")),r=[];for(let a=0;a<=e;a++){let o=a/e,l=new Lt(s.map(c=>c.getPoint(o)),!1,"centripetal");r.push(Array.from({length:t+1},(c,u)=>{let f=l.getPoint(u/t);return n&&n(f,o,u/t),f}))}return r},hailinien(){return[[[.064,.345,.203],[.071,.4,.208],[.086,.455,.206],[.11,.505,.18],[.126,.552,.118],[.124,.58,.05],[.085,.592,-.02],[0,.596,-.045]],[[.066,.345,.216],[.075,.402,.226],[.096,.462,.226],[.137,.52,.19],[.166,.577,.118],[.166,.612,.034],[.108,.628,-.04],[0,.632,-.07]],[[.074,.345,.219],[.09,.4,.229],[.118,.458,.226],[.164,.514,.186],[.192,.566,.11],[.19,.597,.022],[.124,.612,-.058],[0,.615,-.088]],[[.079,.345,.212],[.104,.392,.217],[.145,.432,.198],[.19,.476,.156],[.212,.523,.09],[.204,.552,.004],[.134,.56,-.064],[0,.56,-.09]],[[.075,.346,.205],[.099,.395,.208],[.138,.437,.188],[.181,.482,.148],[.202,.528,.086],[.194,.556,.006],[.128,.564,-.058],[0,.564,-.084]]]},k_hai(i,e){let s=on(1536,256),r=e.leucht?on(1536,256):null,a=i.streifen||e.neon;s.fillStyle=e.futter,s.fillRect(0,0,1536,256);let o=256*.25;s.fillStyle=i.jacke,s.fillRect(0,o-10,1536,256-o+10),s.fillStyle=e.zahn,s.fillRect(0,o+12,1536,16);for(let f=0;f<26;f++){let h=f*1536/26,d=1536/26,g=f%2?60:44;s.beginPath(),s.moveTo(h,o+26),s.lineTo(h+d*.5,o+26+g),s.lineTo(h+d,o+26),s.fill()}let l=(f,h,d)=>{s.fillStyle=h,s.fillRect(0,f,1536,d),r&&(r.fillStyle=h,r.fillRect(0,f,1536,d))};if(r){r.fillStyle="#000",r.fillRect(0,0,1536,256);for(let f of[s,r]){f.strokeStyle=a,f.lineWidth=5,f.lineJoin="round",f.beginPath();for(let h=0;h<26;h++){let d=h*1536/26,g=1536/26,x=h%2?60:44;h||f.moveTo(d,o+28),f.lineTo(d+g*.5,o+28+x),f.lineTo(d+g,o+28)}f.stroke()}l(256*.72,e.neon2,5)}else s.fillStyle="rgba(40,30,70,.30)",s.fillRect(0,256*.715,1536,3),s.fillStyle=un(i.jacke,.88),s.fillRect(0,256*.74,1536,256*.26);let c=this.kragennetz(this.hailinien(),110,26),u=new Ge({map:ds(s.canvas),roughness:e.leucht?.5:.8,side:qe,...r?{emissiveMap:ds(r.canvas),emissive:new be("#fff"),emissiveIntensity:.95}:{}});this.tuch(c,u,.3,(f,h)=>[f,1-h])},k_kapuze(i,e){let s=on(1024,256);s.fillStyle=e.futter,s.fillRect(0,0,1024,256),s.fillStyle=i.jacke,s.fillRect(0,256*.22,1024,256),s.fillStyle=un(i.jacke,.8),s.fillRect(0,256*.345,1024,4),s.fillRect(0,256*.7,1024,4),this.tuch(this.kragennetz(this.hailinien(),110,26,(r,a,o)=>{r.y+=.006*Math.sin(a*31)*Math.sin(o*Math.PI)}),new Ge({map:ds(s.canvas),roughness:.22,side:qe}),.3,(r,a)=>[r,1-a]);for(let r of[1,-1]){let a=[kt(r*.092,.462,.233),kt(r*.096,.43,.24),kt(r*.098,.395,.238)],o=new Lt(a);this.netzgew(new Xt(o,20,.0032,8),new Ge({color:"#f6f2ff",roughness:.6}));let l=new Wt(.0075,16,12);l.translate(r*.098,.39,.238),this.netzgew(l,new Ge({color:e.futter,roughness:.3}))}},k_bund(i,e){let s=on(1024,128),r=on(1024,128),a=new Float32Array(1024*128);for(let h=0;h<128;h++)for(let d=0;d<1024;d++)a[h*1024+d]=.5*Math.sin(d/1024*En*90);s.fillStyle=un(i.jacke,.72),s.fillRect(0,0,1024,128),s.fillStyle=i.arm;for(let h of[.18,.34,.62,.78])s.fillRect(0,128*h,1024,128*.07);let o=Vn("",s,r,a,1024,128),l=[],c=[],u=[];for(let[h,d]of[[.5,0],[.525,0],[.55,0],[.57,0],[.584,0]]){let g=this.winkel(h),x=this.punkt(h,g,.001);l.push([x.x,x.y,x.z])}let f=[[.072,.592,.098],[.078,.597,.055],[.06,.6,.012],[0,.602,-.006]];l.push(...f),l.forEach(([h,d,g],x)=>{let p=Math.min(1,x/5);c.push([h-.01*(1-p*.3),d+.004+.024*p,g+.012-.01*p]),u.push([h+.012,d-.004+.004*p,g+.01-.004*p])}),this.tuch(this.kragennetz([l.map(([h,d,g])=>[h-.006,d,g-.004]),c,u.map(([h,d,g])=>[h+.004,d+.006,g+.003]),u.map(([h,d,g])=>[h+.008,d-.012,g+.001])],90,16),this.material(o,e),.2,(h,d)=>[h,1-d])},k_hemd(i){let e=[[.072,.478,.208],[.09,.512,.196],[.092,.545,.17],[.084,.572,.135],[.078,.59,.092],[.076,.598,.05],[.056,.602,.012],[0,.604,-.006]],t=[[.073,.478,.212],[.092,.514,.204],[.096,.549,.18],[.09,.579,.145],[.086,.603,.095],[.082,.613,.048],[.06,.617,.004],[0,.618,-.014]],n=[[.078,.476,.212],[.136,.498,.184],[.14,.528,.162],[.132,.552,.132],[.118,.575,.09],[.112,.586,.04],[.076,.588,-.018],[0,.588,-.034]];this.tuch(this.kragennetz([e,t,t.map((s,r)=>s.map((a,o)=>a+(n[r][o]-a)*.45+(o===1?.004:0))),n],90,16),new Ge({color:un(i.jacke,1.02),roughness:.8,side:qe}),.2)},k_fell(i){let e=this.hailinien();this.fell(this.kragennetz(e,90,20),"#fffaf4",.026,[11,2.6])},fell(i,e,t,n,s){let r=on(256,256),a=r.createImageData(256,256),o=7,l=()=>(o=o*16807%2147483647)/2147483647;for(let x=0;x<256*256;x++)a.data[x*4]=a.data[x*4+1]=a.data[x*4+2]=255,a.data[x*4+3]=0;for(let x=0;x<5200;x++){let p=l()*256|0,m=l()*256|0,_=90+l()*165;for(let[v,y,T]of[[0,0,1],[1,0,.8],[0,1,.8],[1,1,.7],[-1,0,.6],[0,-1,.6],[2,0,.35],[0,2,.35]]){let S=((m+y+256)%256*256+(p+v+256)%256)*4+3;a.data[S]=Math.max(a.data[S],_*T)}}r.putImageData(a,0,0);let c=i[0].length,u=i.map((x,p)=>x.map((m,_)=>{let v=i[Math.min(i.length-1,p+1)][_].clone().sub(i[Math.max(0,p-1)][_]),y=x[Math.min(c-1,_+1)].clone().sub(x[Math.max(0,_-1)]);return v.cross(y).normalize()})),f=0;i.forEach((x,p)=>x.forEach((m,_)=>{_>c*.4&&_<c*.7&&(f+=u[p][_].dot(kt(m.x,0,m.z-.06)))}));let h=f<0?-1:1,d=14,g=new be(e);for(let x=0;x<=d;x++){let p=x/d,m=new Pt(r.canvas);m.wrapS=m.wrapT=ln,m.generateMipmaps=!1,m.minFilter=Ut;let _=i.map((T,S)=>T.map((w,M)=>{let b=w.clone().addScaledVector(u[S][M],h*t*p);return b.y-=t*.55*p*p,b.x+=t*.16*p*Math.sin(S*1.9+M*2.3),b.z+=t*.16*p*Math.cos(S*2.7+M*1.3),b})),v=new Ge({color:g.clone().multiplyScalar(.74+.06*p),emissive:g.clone().multiplyScalar(.2+.1*p),roughness:1,side:qe,...x?{alphaMap:null,map:m,alphaTest:.06+.74*p,transparent:!1}:{}}),y=this.tuch(_,v,.3,(T,S)=>[T*n[0]/2,S*n[1]/4]);y.castShadow=!x,y.receiveShadow=!1}},hawaii(i,e,t,n){let s=11,r=()=>(s=s*16807%2147483647)/2147483647,a=Pu(n)>.55,o=(c,u,f,h,d)=>{i.save(),i.translate(c,u),i.rotate(f),i.fillStyle=d,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(h*.5,-h*.22,h,0),i.quadraticCurveTo(h*.5,h*.22,0,0),i.fill(),i.restore()},l=(c,u,f,h)=>{let d=r()*6;for(let g=0;g<5;g++){let x=d+g/5*En;i.fillStyle=h,i.beginPath(),i.ellipse(c+Math.cos(x)*f*.62,u+Math.sin(x)*f*.62,f*.62,f*.44,x,0,En),i.fill()}i.fillStyle="#ffd667",i.beginPath(),i.arc(c,u,f*.28,0,En),i.fill()};for(let c=0;c<Math.ceil(t/92)+1;c++)for(let u=0;u<Math.round(e/102.4);u++){let f=(u+(c%2?.5:0)+.18*(r()-.5))*102.4,h=c*92+14*(r()-.5),d=[a?"#ff6fa8":"#fff4e6",a?"#39c3dc":"#ff9cc4",a?"#9a78ff":"#ffe08a"][(u+c*2)%3];for(let g of[0,e]){for(let x=0;x<4;x++)o(f-(g&&f>e/2?g:0),h,x*1.6+u+c,46,a?x%2?"#3fb39a":"#7fd3b4":x%2?un(n,.62):un(n,.78));l(f-(g&&f>e/2?g:0),h,19+(u*7+c*3)%3*3,d)}}},jaermel(i,e){let t=i.arm||i.jacke;if(e.kurz||this.gelenk(),e.kurz){this.arme(),this.rohrarm(i,{...i,jacke:i.jacke},e,[[.06,.528,.036,.05],[.095,.521,.056,.062],[.13,.494,.06,.066],[.158,.446,.059,.066],[.178,.405,.06,.067],[.186,.388,.0605,.0675]],99,0,"kurz");return}this.rohrarm(i,{...i,jacke:t},e,e.ballon?[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.062,.066],[.165,.43,.058,.062],[.194,.368,.058,.062],[.222,.312,.071,.074],[.246,.258,.088,.091],[.266,.206,.095,.098],[.281,.166,.086,.09],[.292,.14,.06,.064],[.2965,.129,.0465,.0495],[.3085,.086,.0445,.047],[.3105,.076,.036,.038]]:[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.064,.068],[.165,.43,.064,.068],[.196,.368,.064,.067],[.226,.312,.067,.07],[.25,.254,.071,.074],[.27,.2,.07,.073],[.284,.163,.061,.064],[.291,.146,.047,.05],[.295,.135,.0465,.0495],[.3085,.086,.0445,.047],[.3105,.076,.036,.038]],e.ballon?9:8,.066,"lang")},rohrarm(i,e,t,n,s,r,a){let o=this.bn,l=48,c=.053,u=dc(n,7,s),f=[0];for(let M=1;M<u.length;M++)f.push(f[M-1]+Math.hypot(u[M][0]-u[M-1][0],u[M][1]-u[M-1][1]));let h=f[f.length-1],d=768,g=t.kurz?320:896,x=new Float32Array(d*g),p=on(d,g),m=on(d,g),_=r?g*(1-r/h):g,v=M=>(M%d+d)%d,y=Pu(e.jacke)>.35;if(t.stepp)for(let b=0;b<_;b++)for(let E=0;E<d;E++){let A=b%92/92;x[b*d+E]=1.5*Math.pow(Math.sin(A*Math.PI),.55)-.9+.16*Math.sin(E*.15+Math.sin(b*.04)*2)*(1-Math.sin(A*Math.PI))}else{let M=(b,E,A,P,U,B,L)=>Sn(x,d,g,b*1.5,E*1.4,A*1.5,P*1.4,U*1.5,B*1.45,L);for(let[b,E,A,P,U,B,L]of t.kurz?[[330,20,420,110,16,14,.8],[180,20,100,110,-16,14,.8],[40,40,90,170,10,15,.7],[470,40,420,170,-10,15,.7]]:[[330,70,420,170,16,14,.9],[180,70,100,170,-16,14,.9],[300,190,420,250,18,13,.9],[210,200,90,255,-18,13,.9],[60,290,180,330,14,13,1.1],[460,290,340,335,-14,13,1.1],[30,330,150,372,14,12,1.1],[490,332,360,378,-14,12,1.1],[300,400,330,500,10,17,.8],[200,400,180,500,-10,17,.8],[420,420,400,520,10,17,.7],[100,420,120,520,-10,17,.7]])M(b,E,A,P,U,B,L*1.2),M(b,E+B*1.5,A,P+B*1.5,U,B*.9,-L);if(r)for(let b=0;b<12;b++){let E=b*43+10,A=_/1.4;M(E,A-8,E+(b%2?10:-8),A-76-b%3*18,4,10,1.1),M(E+20,A-8,E+20+(b%2?8:-10),A-60,4,9,-.9)}}if(r)for(let M=Math.ceil(_);M<g;M++)for(let b=0;b<d;b++)x[M*d+b]=.42*Math.sin(b/d*En*40);p.fillStyle=e.jacke,p.fillRect(0,0,d,g);let T=t.leucht?on(d,g):null;if(T&&(T.fillStyle="#000",T.fillRect(0,0,d,g)),t.kurz&&(e.art!=="ohne"&&this.hawaii(p,d,g,e.jacke),p.fillStyle=un(e.jacke,.78),p.fillRect(0,g-26,d,3)),t.neon){let M=i.streifen||t.neon;for(let[b,E,A]of[["rgba(12,8,24,.5)",24,0],[M,15,0],["rgba(12,8,24,.35)",13,40],[M,7,40],[t.neon2,5,-22]]){let P=[[384+A,0],[384+A,_*.44],[408+A,_*.5],[408+A,_*.84],[384+A,_*.9],[384+A,_-4]],U=B=>{B.strokeStyle=b,B.lineWidth=E,B.lineJoin="round",B.beginPath(),P.forEach(([L,I],N)=>B[N?"lineTo":"moveTo"](L,I)),B.stroke()};U(p),T&&b[0]==="#"&&U(T)}}if(r&&(p.fillStyle=t.streif?un(i.jacke,.72):t.leucht?"#15111f":t.lack?un(e.jacke,.86):y?un(e.jacke,.9):un(e.jacke,.8),p.fillRect(0,_,d,g-_),t.streif&&(p.fillStyle=e.jacke,p.fillRect(0,_+(g-_)*.24,d,(g-_)*.14),p.fillRect(0,_+(g-_)*.54,d,(g-_)*.14)),p.fillStyle="rgba(8,5,18,.30)",p.fillRect(0,_-3,d,5)),y&&!t.stepp)for(let M=0;M<x.length;M++)x[M]*=.58;let S=Vn("",p,m,x,d,g);T&&(S.leu=ds(T.canvas));let w=this.material(S,t);for(let M of[1,-1])this.armnetz(M,u,f,h,l,c,w,(b,E,A)=>t.stepp&&A<1-r/h?.007*Math.pow(Math.abs(Math.sin(A*g/92*Math.PI)),.6)/.064:E<.46&&E>.16?.022*Math.sin(b*4+E*40):0)},armnetz(i,e,t,n,s,r,a,o,l=.36,c=.27){let u=this.bn,f=i>0?"L":"R",h=u.indexOf("Chest"),d=u.indexOf("UpperArm"+f),g=u.indexOf("LowerArm"+f),x=u.indexOf("Hand"+f),p=[],m=[],_=[],v=[],y=[];e.forEach(([M,b,E,A],P)=>{let U=e[Math.max(0,P-1)],B=e[Math.min(e.length-1,P+1)],L=Math.hypot(B[0]-U[0],B[1]-U[1])||1,I=-(B[1]-U[1])/L,N=(B[0]-U[0])/L,k=fs(.075,.15,M),H=fs(l,c,b),Y=fs(.15,.115,b)*.7;for(let J=0;J<=s;J++){let X=(J/s-.5)*En,fe=1+o(X,b,t[P]/n),ne=Math.cos(X)*E*fe,me=Math.sin(X)*A*fe;p.push(i*(M+I*ne),b+N*ne,r+me),m.push((i>0,J/s),1-t[P]/n),v.push(h,d,g,x),y.push(1-k,k*(1-H),k*H*(1-Y),k*H*Y)}});for(let M=0;M<e.length-1;M++)for(let b=0;b<s;b++){let E=M*(s+1)+b,A=E+s+1;i>0?_.push(E,A,E+1,A,A+1,E+1):_.push(E,E+1,A,A,E+1,A+1)}let T=new je;T.setAttribute("position",new Re(p,3)),T.setAttribute("uv",new Re(m,2)),T.setIndex(_);let S=this.haut(T,a,v,y),w=T.attributes.normal;for(let M=0;M<e.length;M++){let b=M*(s+1),E=b+s,A=kt(w.getX(b)+w.getX(E),w.getY(b)+w.getY(E),w.getZ(b)+w.getZ(E)).normalize();w.setXYZ(b,A.x,A.y,A.z),w.setXYZ(E,A.x,A.y,A.z)}return S},gelenk(){this.bn||this.gew(0,.5);let i=dc([[.29,.14,.0235,.025],[.298,.112,.0235,.0265],[.303,.092,.0225,.0275],[.305,.082,.0165,.022],[.306,.077,.004,.008]],5),e=new Ge({color:"#e9c0b3",roughness:.7,emissive:"#f6c6b8",emissiveIntensity:.27});for(let t of[1,-1])this.armnetz(t,i,i.map((n,s)=>s),i.length-1,32,.05,e,()=>0)}};Object.assign(cp,{kapuze(i){this.gelenk();let e=[[[.002,.556,.146],[.036,.57,.138],[.066,.585,.106],[.078,.598,.06],[.068,.606,.01],[0,.608,-.01]],[[.002,.558,.166],[.044,.58,.158],[.084,.606,.116],[.1,.624,.055],[.088,.632,-.01],[0,.634,-.04]],[[.004,.545,.184],[.06,.564,.172],[.109,.59,.116],[.125,.604,.045],[.11,.606,-.035],[0,.6,-.075]],[[.006,.53,.188],[.064,.54,.176],[.119,.562,.11],[.133,.568,.04],[.12,.562,-.04],[0,.52,-.095]],[[.006,.533,.178],[.06,.545,.165],[.111,.565,.103],[.125,.57,.04],[.112,.564,-.036],[0,.524,-.085]]],t=1024,n=256,s=on(t,n),r=on(t,n),a=new Float32Array(t*n);for(let[l,c,u,f,h,d,g]of[[90,90,300,130,16,14,.8],[934,90,724,130,-16,14,.8],[200,160,420,120,-14,13,.7],[824,160,604,120,14,13,.7],[40,170,160,200,10,11,.7],[984,170,864,200,-10,11,.7]])Sn(a,t,n,l,c,u,f,h,d,g),Sn(a,t,n,l,c+d*1.5,u,f+d*1.5,h,d*.9,-g*.9);s.fillStyle=i.jacke,s.fillRect(0,0,t,n),s.fillStyle="#1a1526",s.fillRect(0,0,t,n*.2),s.fillStyle=i.kStreif,s.fillRect(0,n*.205,t,4),s.strokeStyle="rgba(255,255,255,.22)",s.lineWidth=2,s.setLineDash([7,5]),s.beginPath(),s.moveTo(0,n*.3),s.lineTo(t,n*.3),s.stroke();let o=Vn("",s,r,a,t,n);this.tuch(this.kragennetz(e,100,24),this.material(o,{}),.15,(l,c)=>[l,1-c])},strick(i,e,t){let n=on(e*16,t*16),s=on(e*16,t*16);s.fillStyle="#333",s.fillRect(0,0,e*16,t*16);for(let r=0;r<e;r++){let a=i[Math.floor(r/e*i.length)];n.fillStyle=un(a,.66),n.fillRect(r*16,0,16,t*16);for(let o=0;o<t;o++)for(let l of[1,-1])for(let[c,u,f]of[[n,a,5.6],[s,"#fff",4.6]])c.strokeStyle=u,c.lineWidth=f,c.lineCap="round",c.beginPath(),c.moveTo(r*16+2,o*16+8+l*6),c.lineTo(r*16+13,o*16+8+l*2.6),c.stroke()}return{map:ds(n.canvas),bumpMap:new Pt(s.canvas)}},schal(i){let e=i||"#ff6fa8",t="#fff6ea",n=[e,e,e,t,t,e,e,e,e,t,t,e],s=this.strick([...n,...n],96,7),r=new Ge({map:s.map,bumpMap:s.bumpMap,bumpScale:2.2,roughness:1,side:qe});for(let[h,d,g,x,p,m,_]of[[.629,.066,.062,.05,.0265,.1,.4],[.604,.083,.081,.05,.0285,.2,1.6]]){let v=[];for(let S=0;S<=18;S++)v.push(Array.from({length:121},(w,M)=>{let b=M/120*En,E=S/18*En,A=1+.07*Math.sin(b*3+_)+.05*Math.sin(b*7+_*2),P=p*A*(1+.07*Math.sin(E*3+b*2)),U=d+Math.cos(E)*P*.82,B=g+Math.cos(E)*P*.82;return kt(Math.sin(b)*U,h+Math.sin(E)*P*1.06-m*Math.cos(b)*B*.9+.004*Math.sin(b*2+_),x+Math.cos(b)*B)}));this.tuch(v,r,0,(S,w)=>[w,S])}let a=[[.66,.1],[.6,.158],[.575,.172],[.545,.196],[.51,.222],[.47,.229],[.43,.224],[.39,.216],[.35,.214],[.3,.222]],o=this.strick([e,e,t,e,e,e,e,e,t,t,e,t],44,9),l=new Ge({map:o.map,bumpMap:o.bumpMap,bumpScale:2.2,roughness:1,side:qe}),c=h=>{let d=g=>Ya(a,g)[1];return(d(h-.012)+d(h)+d(h+.012))/3};for(let[h,d,g,x]of[[.016,.04,.372,.006],[-.01,-.034,.425,.002]]){let _=[];for(let v=0;v<=44;v++){let y=v/44,T=.594+(g-.594)*y,S=h+(d-h)*y,w=.021+.012*fs(0,.35,y);_.push(Array.from({length:21},(M,b)=>{let E=b/20*En,A=Math.cos(E),P=Math.sin(E),U=Math.sign(A)*Math.pow(Math.abs(A),.5)*w;return kt(S+U,T,c(T)+x+.008+Math.sign(P)*Math.pow(Math.abs(P),.6)*.0068-U*U*5+.0028*Math.sin(U*170+y*5)*(1-y*.4))}))}this.tuch(_,l,0,(v,y)=>[v,y*2]);for(let v=0;v<9;v++){let y=(v/8-.5)*.06,T=g,S=c(T)+x+.008-y*y*5,w=new Lt([kt(d+y,T+.004,S),kt(d+y*1.05,T-.016,S+.002),kt(d+y*1.12+.0015*Math.sin(v*5),T-.034,S+.001)]);this.netzgew(new Xt(w,8,.003,7),new Ge({color:v%2?e:t,roughness:1}))}}let u=new Wt(1,36,24);u.scale(.033,.027,.022),u.translate(.003,.59,.165);let f=this.strick([e,e,e,t,e,e],24,12);this.fest(u,new Ge({map:f.map,bumpMap:f.bumpMap,bumpScale:2.2,roughness:1}),"Chest")},brille(i){let e=i||"#ff5fa6",t=new Ge({color:e,roughness:.22}),n=on(64,64),s=n.createLinearGradient(0,0,0,64);s.addColorStop(0,e),s.addColorStop(1,"#ffd0a0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new jt({map:ds(n.canvas),roughness:.05,transparent:!0,opacity:.46,side:qe,depthWrite:!1,envMapIntensity:2}),a=Array.from({length:60},(l,c)=>{let u=c/60*En;return[16*Math.pow(Math.sin(u),3)/16*.0345,(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))/16*.0315+.003]});for(let l of[1,-1]){let c=p=>(p.rotateZ(-l*.1),p.rotateY(l*.3),p.translate(l*.0415,.75,.1515),p),u=new Lt(a.map(([p,m])=>kt(p,m,0)),!0);this.fest(c(new Xt(u,120,.0036,10,!0)),t,"Head");let f=new On(a.map(([p,m])=>new ue(p,m))),h=new ya(f,2),d=h.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,.5,(d.getY(p)+.035)/.07);let g=this.fest(c(h),r,"Head");g.castShadow=!1;let x=new Lt([kt(l*.073,.757,.142),kt(l*.086,.759,.118),kt(l*.09,.762,.06)]);this.fest(new Xt(x,20,.0028,8),t,"Head")}let o=new Lt([kt(-.0135,.754,.16),kt(0,.759,.1655),kt(.0135,.754,.16)]);this.fest(new Xt(o,14,.003,8),t,"Head")}});var hp=i=>Object.assign(i.prototype,cp);var fn=Math.PI*2,ps=F,nn=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Lu=(i,e)=>"#"+new be(i).multiplyScalar(e).getHexString(),pc=(i,e)=>{let t=[];for(let n=0;n<i.length-1;n++){let s=r=>i[Math.max(0,Math.min(i.length-1,r))];for(let r=0;r<e;r++){let a=r/e;t.push(i[n].map((o,l)=>{let c=s(n-1)[l],u=s(n+1)[l],f=s(n+2)[l];return .5*(2*o+(u-c)*a+(2*c-5*o+4*u-f)*a*a+(3*o-c-3*u+f)*a*a*a)}))}}return t.push(i[i.length-1]),t},ms=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")},Mt=(i,e,t)=>Math.exp(-(((i-e)/t)**2)),sn=i=>Math.max(0,i),up=(i,e,t)=>{let n=sn(-t);return[1+.1*Mt(i,.475,.035)*sn(e)+.075*Mt(i,.405,.04)*sn(t)+.045*Mt(i,.415,.045)*n-.035*Mt(i,.345,.018)+.135*Mt(i,.252,.04)*sn(e*.8+t*.3)+.06*Mt(i,.24,.04)*n+.15*Mt(i,.312,.013)*n*n*n-.045*Mt(i,.175,.03)*sn(t)+.095*Mt(i,.137,.0085)*sn(e*.8-t*.5)**3,.9*Mt(i,.313,.02)*n*n+.35*Mt(i,.1,.028)+.25*Mt(i,.137,.01)*sn(e),.75*Mt(i,.318,.01)*sn(t)**2+.28*sn(-e)*Mt(i,.37,.1)+.55*nn(.395,.44,i)+.3*Mt(i,.205,.055)*sn(-e)*sn(t)]},oy=(i,e,t)=>{let n=sn(-t);return[1+.05*Mt(i,-.15,.09)*sn(t)+.09*Mt(i,-.322,.026)*t*Math.abs(t)*(t>0?1:0)-.05*Mt(i,-.372,.018)*sn(t)-.055*Mt(i,-.325,.03)*n+.1*Mt(i,-.455,.075)*n*(1+.35*e)+.04*Mt(i,-.47,.07)*sn(-e)-.04*Mt(i,-.55,.1)*sn(t)+.13*Mt(i,-.838,.014)*Math.abs(e)**3,.85*Mt(i,-.325,.03)*sn(t)**2+.35*Mt(i,-.84,.03),.5*Mt(i,-.33,.022)*n*n+.3*Mt(i,-.355,.02)*(1-Math.abs(e))*sn(t)+.25*sn(-e)*Mt(i,-.2,.14)+.18*Mt(i,-.6,.12)*n]},fp=()=>new Ge({color:"#f6d2c5",vertexColors:!0,roughness:.62,emissive:"#f6c6b8",emissiveIntensity:.17}),ly=[[.08,.528,.05,.03,.036],[.118,.5,.05,.0385,.041],[.16,.436,.05,.0335,.035],[.19,.376,.05,.0312,.0325],[.226,.315,.05,.03,.0312],[.243,.268,.05,.0298,.0305],[.264,.212,.05,.0268,.0278],[.282,.167,.05,.0238,.0248],[.298,.134,.0505,.0222,.025],[.311,.112,.0515,.024,.0288],[.319,.097,.052,.0262,.0312],[.325,.085,.0525,.0215,.0275],[.33,.073,.053,.01,.016]],cy=[[.092,.06,.082,.08,.086],[.091,0,.085,.079,.087],[.088,-.06,.086,.0745,.083],[.083,-.13,.083,.0665,.0745],[.076,-.2,.08,.0575,.0645],[.071,-.27,.076,.0495,.056],[.074,-.326,.068,.0465,.052],[.078,-.38,.05,.0465,.05],[.082,-.45,.033,.048,.0515],[.085,-.52,.026,.046,.0495],[.084,-.6,.025,.0385,.042],[.08,-.68,.023,.0305,.0345],[.077,-.76,.021,.027,.0315],[.075,-.83,.021,.0275,.033],[.074,-.9,.024,.03,.037]],mc=[[.354,.107,.184,-.018],[.318,.111,.189,-.027],[.3,.114,.192,-.032],[.285,.12,.194,-.037],[.24,.147,.199,-.052],[.18,.18,.212,-.074],[.12,.209,.226,-.094],[.045,.238,.246,-.118]],Ka=[[.59,.058,.12,-.004],[.581,.072,.13,-.016],[.566,.088,.146,-.03],[.545,.098,.168,-.042],[.52,.106,.19,-.05],[.494,.115,.203,-.053],[.465,.12,.205,-.048],[.43,.116,.196,-.037],[.392,.109,.182,-.024],[.352,.108,.179,-.02],[.318,.117,.184,-.028],[.285,.126,.19,-.036],[.262,.131,.191,-.039]],hy=[[.345,.1,.17,-.012],[.318,.112,.179,-.02],[.285,.123,.184,-.029],[.24,.141,.187,-.036],[.19,.157,.189,-.036],[.15,.163,.187,-.031],[.11,.152,.172,-.018],[.075,.115,.15,.006],[.05,.05,.11,.05]],dp=i=>Object.assign(i.prototype,{glied(e,t,n,s,r,a=40,o=6,l=up){let c=this.m[0].skeleton.bones.map(w=>w.name),u=pc(t,o),f=u.map(([w,M,b])=>new ps(e*w,M,b)),h=[0];for(let w=1;w<u.length;w++)h.push(h[w-1]+f[w].distanceTo(f[w-1]));let d=new je,g=u.length,x=new Float32Array(g*(a+1)*3),p=[];for(let w=0;w<g-1;w++)for(let M=0;M<a;M++){let b=w*(a+1)+M,E=b+a+1;p.push(b,E,b+1,E,E+1,b+1)}d.setAttribute("position",new gt(x,3)),d.setAttribute("normal",new gt(new Float32Array(x.length),3)),d.setIndex(p),r.side=qe;let m=new Float32Array(g*(a+1)),_=new Float32Array(m.length),v=new Float32Array(m.length),y=new Float32Array(m.length*3);for(let w=0;w<g;w++)for(let M=0;M<=a;M++){let b=M/a*fn,E=f[w].y,[A,P,U]=l(E,-e*Math.cos(b),Math.sin(b)),B=l===up?1.55:1.1,L=1+(A-1)*B,I=w*(a+1)+M,N=.03*Math.sin(E*61+b*2+e)*Math.sin(b*3+E*23)+.014*Math.sin(E*150+b*5);m[I]=L,y[I*3]=1-.13*U*B+N*.5,y[I*3+1]=1-.19*P*B-.27*U*B+N,y[I*3+2]=1-.16*P*B-.25*U*B+N}for(let w=0;w<g;w++)for(let M=0;M<=a;M++){let b=w*(a+1)+M,E=w*(a+1),A=Math.max(0,w-1),P=Math.min(g-1,w+1);_[b]=(m[E+(M+1)%a]-m[E+(M+a-1)%a])/(2*fn/a),v[b]=(m[P*(a+1)+M]-m[A*(a+1)+M])/(h[P]-h[A]||1)}d.setAttribute("color",new gt(y,3));let T=new nt(d,r);T.frustumCulled=!1,T.castShadow=!0,this.root.add(T),this.teile.push(T);let S={o:T,s:e,R:u,c:f,S:h,n:a,fa:m,dw:_,ds:v,K:n.map(w=>c.indexOf(w)),J:s.map(([w,M])=>[h[w*o],M,f[w*o]]),F:f.map(()=>({p:new ps,x:new ps,y:new ps,t:new ps,f:1})),ringe:[]};return(this.glieder||(this.glieder=[])).push(S),S},reif(e,t,n,s,r=1){let a=new Bt(1,1,10,44),o=a.attributes.position,l=e.c.reduce((d,g,x)=>Math.abs(g.y-t)<Math.abs(e.c[d].y-t)?x:d,0),[,,,c,u]=e.R[l],f=0;for(let d=0;d<=10;d++)for(let g=0;g<=44;g++){let x=d/10*fn,p=g/44*fn,m=Math.cos(x)*n;o.setXYZ(f++,Math.cos(p)*(c+.0012+n*.6+m),Math.sin(p)*(u+.0012+n*.6+m),Math.sin(x)*n*r)}a.computeVertexNormals();let h=new nt(a,new Ge({color:s,roughness:.6}));h.matrixAutoUpdate=!1,h.frustumCulled=!1,this.root.add(h),this.teile.push(h),e.ringe.push([h,l])},takt(){if(!this.glieder||!this.glieder.length)return;let e=this.m[0].skeleton,t=this.m[0].bindMatrix;this.root.updateMatrixWorld(!0);let n=this.root.matrixWorld.clone().invert();for(let s of this.glieder){let r=s.K.map(p=>n.clone().multiply(e.bones[p].matrixWorld).multiply(e.boneInverses[p]).multiply(t)),a=r.map(p=>new Jt().setFromRotationMatrix(new Ze().extractRotation(p))),o=new ps().setFromMatrixColumn(r[0],0).length(),l=p=>{let m=0;for(;m<s.S.length-2&&s.S[m+1]<p;)m++;let _=(p-s.S[m])/(s.S[m+1]-s.S[m]);return s.c[m].clone().lerp(s.c[m+1],Math.max(0,Math.min(1,_)))},c=s.J.map(([p,m,_],v)=>[l(p-m).applyMatrix4(r[v]),_.clone().applyMatrix4(r[v]).lerp(_.clone().applyMatrix4(r[v+1]),.5),l(p+m).applyMatrix4(r[v+1])]),u=new Jt,f=new ps;s.F.forEach((p,m)=>{let _=s.S[m],v=0,y=-1,T=0;if(s.J.forEach(([S,w],M)=>{_>S+w?v=M+1:_>S-w&&(y=M,T=(_-S+w)/(2*w))}),y>=0){let[S,w,M]=c[y],b=1-T;p.p.set(0,0,0).addScaledVector(S,b*b).addScaledVector(w,2*b*T).addScaledVector(M,T*T),u.copy(a[y]).slerp(a[y+1],T*T*(3-2*T))}else p.p.copy(s.c[m]).applyMatrix4(r[v]),u.copy(a[v]);p.y.set(0,0,1).applyQuaternion(u)});let h=s.o.geometry.attributes.position,d=s.o.geometry.attributes.normal,g=s.F.length,x=0;for(let p=0;p<g;p++){let m=s.F[p],_=s.F[Math.max(0,p-1)].p,v=s.F[Math.min(g-1,p+1)].p;m.t.copy(v).sub(_).normalize(),m.y.addScaledVector(m.t,-m.y.dot(m.t)).normalize(),m.x.crossVectors(m.t,m.y).normalize();let[,,,y,T]=s.R[p],S=s.R[Math.max(0,p-1)],w=s.R[Math.min(g-1,p+1)],M=(w[3]-S[3])/(s.S[Math.min(g-1,p+1)]-s.S[Math.max(0,p-1)]);for(let b=0;b<=s.n;b++,x++){let E=b/s.n*fn,A=s.fa[x],P=Math.cos(E),U=Math.sin(E),B=P*A,L=U*A,I=-s.dw[x]/A;h.setXYZ(x,m.p.x+o*(m.x.x*B*y+m.y.x*L*T),m.p.y+o*(m.x.y*B*y+m.y.y*L*T),m.p.z+o*(m.x.z*B*y+m.y.z*L*T)),f.set(0,0,0).addScaledVector(m.x,P*T).addScaledVector(m.y,U*y).normalize().addScaledVector(m.x,-U*I).addScaledVector(m.y,P*I).addScaledVector(m.t,-Math.max(-.8,Math.min(.8,M+y*s.ds[x]))).normalize(),d.setXYZ(x,f.x,f.y,f.z)}}h.needsUpdate=d.needsUpdate=!0;for(let[p,m]of s.ringe){let _=s.F[m];p.matrix.makeBasis(_.x.clone().multiplyScalar(o),_.y.clone().multiplyScalar(o),_.t.clone().multiplyScalar(o)).setPosition(_.p),p.matrixWorldNeedsUpdate=!0}}},arme(e){for(let t of[1,-1]){let n=t>0?"L":"R",s=this.glied(t,ly,["UpperArm"+n,"LowerArm"+n,"Hand"+n],[[4,.052],[9,.02]],fp()),r=e||(t>0?["#39c9dc","#ffd667","#ff7ab8"]:["#ff7ab8","#ffd667","#39c9dc"]);this.reif(s,.1035,.0052,r[2],2.7),this.reif(s,.1275,.0034,r[1]),this.reif(s,.1365,.004,r[0])}},beine(){for(let e of[1,-1]){let t=e>0?"L":"R";this.glied(e,cy,["UpperLeg"+t,"LowerLeg"+t,"Foot"+t],[[6,.085],[13,.035]],fp(),44,6,oy)}},rundum(e,t,n,s,r,a){let o=this.m[0].skeleton.bones.map(m=>m.name),l=pc(e,n),c=[],u=[],f=[],h=[],d=[],g=e[0][0],x=e[e.length-1][0];for(let[m,_,v,y]of l)for(let T=0;T<=t;T++){let S=(T/t-.5)*fn,w=Math.cos(S),M=Math.sin(S),b=a?a(S,m):0,E=Math.sign(w)*Math.pow(Math.abs(w),.88);c.push(M*(_+b),m,.072+E*((w>0?v-.072:.072-y)+b)),u.push(T/t,(m-x)/(g-x));let A=r(M,m,S);for(let P=0;P<4;P++)h.push(A[P]?o.indexOf(A[P][0]):0),d.push(A[P]?A[P][1]:0)}for(let m=0;m<l.length-1;m++)for(let _=0;_<t;_++){let v=m*(t+1)+_,y=v+t+1;f.push(v,y,v+1,y,y+1,v+1)}let p=new je;return p.setAttribute("position",new Re(c,3)),p.setAttribute("uv",new Re(u,2)),p.setIndex(f),this.haut(p,s,h,d)},rockknochen(){let e=this.m[0].skeleton,t=this.m[0].bindMatrix.clone().invert(),n=r=>{let a=e.bones.findIndex(o=>o.name===r);return new ps().setFromMatrixPosition(e.boneInverses[a].clone().invert().premultiply(t))},s=Array.from({length:8},(r,a)=>{let o=n(`Skirt${a}_2`);return[Math.atan2(o.x,o.z-.065),a]}).sort((r,a)=>r[0]-a[0]);return r=>{for(let a=0;a<8;a++){let o=s[a],l=s[(a+1)%8],c=((l[0]-o[0])%fn+fn)%fn,u=((r-o[0])%fn+fn)%fn;if(u<=c)return[o[1],l[1],u/c]}return[0,0,0]}},rockgew(e,t=0){return(n,s,r)=>{if(t&&s>.24){let h=nn(.24,.31,s);if(h>=.999)return[["Spine",1]];let[d,g,x]=e(r),p=nn(.3,.19,s)*(1-h);return[["Spine",h],["Hips",1-h-p],[`Skirt${d}_1`,p*(1-x)],[`Skirt${g}_1`,p*x]]}let a=nn(.3,.19,s),o=nn(.2,.07,s),[l,c,u]=e(r),f=u*u*(3-2*u);return a<=0?[["Hips",1-nn(.3,.35,s)*.5],["Spine",nn(.3,.35,s)*.5]]:o<=0?[["Hips",1-a],[`Skirt${l}_1`,a*(1-f)],[`Skirt${c}_1`,a*f]]:[[`Skirt${l}_1`,(1-o)*(1-f)*a+(1-a)*.5],[`Skirt${c}_1`,(1-o)*f*a+(1-a)*.5],[`Skirt${l}_2`,o*(1-f)*a],[`Skirt${c}_2`,o*f*a]]}},sommerrock(e){let s=ms(2048,512),r=24,a=e.kRock||"#272233",o=mc[0][0],l=o-mc[mc.length-1][0],c=p=>(o-p)/l*512,u=s.createLinearGradient(0,0,0,512);u.addColorStop(0,a),u.addColorStop(.45,a),u.addColorStop(1,e.kRock?Lu(a,1.25):"#56397c"),s.fillStyle=u,s.fillRect(0,0,2048,512);let f=2048/r;for(let p=0;p<r;p++){let m=p*f;if(p===13){let v=s.createLinearGradient(0,0,0,512);v.addColorStop(0,"#2c9fb4"),v.addColorStop(1,"#62e6f0"),s.fillStyle=v,s.fillRect(m,c(.285),f,512)}let _=s.createLinearGradient(m,0,m+f,0);_.addColorStop(0,"rgba(5,2,12,.55)"),_.addColorStop(.14,"rgba(5,2,12,0)"),_.addColorStop(.55,"rgba(255,255,255,.07)"),_.addColorStop(.97,"rgba(5,2,12,.18)"),_.addColorStop(1,"rgba(5,2,12,.6)"),s.fillStyle=_,s.fillRect(m,c(.285),f,512)}s.fillStyle="#62e2ee",s.fillRect(0,450,2048,15),s.fillStyle="rgba(10,5,20,.5)",s.fillRect(0,446,2048,4),s.fillRect(0,465,2048,3),s.fillStyle="#a06be0",s.fillRect(0,505,2048,7);let h=c(.353),d=c(.298);s.fillStyle="#17131f",s.fillRect(0,0,2048,d),s.fillStyle="rgba(255,255,255,.10)",s.fillRect(0,h+4,2048,4),s.fillStyle="rgba(0,0,0,.5)",s.fillRect(0,d,2048,6);for(let p=0;p<32;p++)s.fillStyle="#b9b3c8",s.beginPath(),s.arc(p*64+32,(h+d)/2,5,0,fn),s.fill();s.fillStyle="#cfc9dc",s.fillRect(2048/2-34,h+4,68,d-h-8),s.fillStyle="#17131f",s.fillRect(2048/2-22,h+16,44,d-h-32),s.fillStyle="#cfc9dc",s.fillRect(2048/2-4,h+16,8,d-h-32);let g=new Pt(s.canvas);g.colorSpace=ft,g.anisotropy=8;let x=this.rockknochen();this.rundum(mc,r*8,7,new Ge({map:g,roughness:.72,side:qe}),this.rockgew(x),(p,m)=>{let _=((p/fn+.5)*r%1+1)%1,v=nn(.29,.06,m);return v*.017*(_<.12?_/.12:1-(_-.12)/.88*.85)-v*.008})},baden(e){let t=e.jacke,n=e.arm,s=e.kRock||"#2b2a5c",r=1024,a=640,o=Ka[0][0],l=Ka[Ka.length-1][0],c=I=>(o-I)/(o-l)*a,u=r/2,f=pc(Ka,6);this.ober=(I,N)=>{let k=0;for(;k<f.length-2&&f[k+1][0]>N;)k++;let[H,Y]=[f[k],f[k+1]],J=(H[0]-N)/(H[0]-Y[0]||1),X=ne=>H[ne]+(Y[ne]-H[ne])*J,fe=Math.cos(I);return[Math.sin(I)*X(1),N,.072+Math.sign(fe)*Math.pow(Math.abs(fe),.88)*(fe>0?X(2)-.072:.072-X(3))]};let h=ms(r,a),d=ms(r,a),g=new Float32Array(r*a),x=(...I)=>Sn(g,r,a,...I);for(let I of[1,-1]){let N=k=>u+I*k;for(let[k,H,Y,J,X,fe,ne]of[[250,230,150,330,16,15,.6],[240,330,120,400,14,14,.6],[220,440,90,480,10,13,.55],[230,520,120,560,-9,12,.5]])x(N(k),H,N(Y),J,I*X,fe,ne),x(N(k)+I*fe*1.5,H+fe,N(Y)+I*fe*1.2,J+fe,I*X,fe*.9,-ne*.85)}h.fillStyle=t,h.fillRect(0,0,r,a),h.fillStyle=n;for(let I of[1,-1]){let N=()=>{h.beginPath(),h.moveTo(u+I*214,0),h.bezierCurveTo(u+I*190,c(.5),u+I*150,c(.42),u+I*186,a)};N(),h.lineTo(u+I*330,a),h.lineTo(u+I*330,0),h.fill(),h.strokeStyle="#fff8ef",h.lineWidth=6,N(),h.stroke()}this.motiv(h,u,c(.478),e.art==="monde"?"qualle":e.art);let p=(I,N)=>{let k=.34*nn(.72,.98,Math.abs(I))*nn(.43,.5,N)*(1-nn(.55,.58,N)),H=nn(.37,.46,N),Y=nn(.32,.21,N);return N<.34?[["Spine",1-Y],["Hips",Y]]:[["Chest",H*(1-k)],["Spine",(1-H)*(1-k)],[I>0?"UpperArmL":"UpperArmR",k]]},m=Vn("",h,d,g,r,a),_=(I,N)=>new Ge({map:I.map,normalMap:I.nor,normalScale:new ue(.7,.7),roughness:.36,side:qe,...N});this.rundum(Ka,96,6,_(m),p);let v=ms(1024,512),y=ms(1024,512),T=new Float32Array(1024*512);for(let I of[1,-1])for(let[N,k,H,Y,J,X,fe]of[[90,260,250,330,14,14,.8],[60,340,220,420,14,14,.8],[300,200,380,330,10,16,.6]])Sn(T,1024,512,512+I*N,k,512+I*H,Y,I*J,X,fe),Sn(T,1024,512,512+I*N,k+X*1.5,512+I*H,Y+X*1.5,I*J,X*.9,-fe*.9);let S=(I,N,k)=>{I.fillStyle=s,I.fillRect(0,0,N,k);for(let H=0;H<Math.ceil(k/64);H++){I.strokeStyle=H%2?Lu(s,1.9):Lu(s,1.45),I.lineWidth=5,I.beginPath();for(let Y=0;Y<=N;Y+=4)I[Y?"lineTo":"moveTo"](Y,H*64+30+9*Math.sin(Y/N*fn*(N/128)+H*1.7));I.stroke()}};S(v,1024,512);let w=(.345-.302)/(.345-.05)*512;v.fillStyle=n,v.fillRect(0,0,1024,w),v.fillStyle="#fff8ef",v.fillRect(0,w,1024,5),this.rundum(hy,96,5,_(Vn("",v,y,T,1024,512),{roughness:.7}),(I,N)=>{let k=nn(.33,.22,N),H=.72*(1-nn(.06,.19,N)),Y=nn(-.5,.5,I);return[["Spine",1-k],["Hips",k*(1-H)],["UpperLegL",k*H*Y],["UpperLegR",k*H*(1-Y)]]});let M=ms(512,384),b=ms(512,384),E=new Float32Array(512*384);for(let[I,N,k,H,Y,J,X]of[[30,40,170,110,16,14,.8],[470,50,360,120,-16,14,.8],[120,150,250,230,12,15,.6],[400,170,290,250,-12,15,.6]])Sn(E,512,384,I,N,k,H,Y,J,X),Sn(E,512,384,I,N+J*1.5,k,H+J*1.5,Y,J*.9,-X*.9);S(M,512,384),M.fillStyle=t,M.fillRect(0,344,512,40),M.fillStyle="#fff8ef",M.fillRect(0,338,512,6),M.fillStyle=t,M.fillRect(112,0,32,344),M.fillStyle="#fff8ef",M.fillRect(108,0,4,344),M.fillRect(144,0,4,344);let A=Vn("",M,b,E,512,384),P=_(A,{roughness:.7}),U=this.m[0].skeleton.bones.map(I=>I.name),B=pc([[.19,.058,.074,.086,.078],[.15,.078,.102,.0875,.079],[.11,.086,.106,.09,.079],[.06,.09,.105,.093,.08],[.02,.0875,.098,.0935,.083],[-.02,.084,.094,.092,.084]],6);B.push([-.022,.081,.091,.092,.084],[-.014,.079,.089,.092,.084]);for(let I of[1,-1]){let k=[],H=[],Y=[],J=[],X=[];B.forEach(([ne,me,K,ae,re],Ie)=>{for(let Fe=0;Fe<=52;Fe++){let Ue=Fe/52*fn,$e=1+.022*nn(.02,-.12,ne)*Math.sin(Ue*5+1);k.push(I*Math.max(.0015,ae+Math.sin(Ue)*me*$e),ne,re+Math.cos(Ue)*K*$e),H.push(Fe/52,1-Math.min(1,Ie/(B.length-3)));let ze=nn(.03,.15,ne);J.push(U.indexOf("Hips"),U.indexOf(I>0?"UpperLegL":"UpperLegR"),0,0),X.push(ze,1-ze,0,0)}});for(let ne=0;ne<B.length-1;ne++)for(let me=0;me<52;me++){let K=ne*53+me,ae=K+52+1;I>0?Y.push(K,ae,K+1,ae,ae+1,K+1):Y.push(K,K+1,ae,ae,K+1,ae+1)}let fe=new je;fe.setAttribute("position",new Re(k,3)),fe.setAttribute("uv",new Re(H,2)),fe.setIndex(Y),this.haut(fe,P,J,X)}{let I=ms(2048,256),N=H=>H/2048*fn;S(I,2048,256),I.fillStyle="#fff8ef",I.beginPath(),I.moveTo(0,256);for(let H=0;H<=2048;H+=4)I.lineTo(H,206+9*Math.sin(N(H)*16));I.lineTo(2048,256),I.fill(),I.fillStyle=t,I.beginPath(),I.moveTo(0,256);for(let H=0;H<=2048;H+=4)I.lineTo(H,217+9*Math.sin(N(H)*16));I.lineTo(2048,256),I.fill();let k=new Pt(I.canvas);k.colorSpace=ft,k.anisotropy=8,this.rundum([[.29,.12,.184,-.03],[.262,.134,.194,-.042],[.22,.157,.204,-.055],[.16,.186,.216,-.074],[.09,.21,.228,-.092],[.045,.222,.235,-.101]],160,6,new Ge({map:k,roughness:.6,side:qe}),this.rockgew(this.rockknochen(),1),(H,Y)=>nn(.26,.06,Y)*.012*Math.sin(H*16+Math.sin(H*3)))}this.hals({...e,jacke:n}),this.beine();let L=this.glieder.length;this.arme([n,"#fff8ef",t]);for(let I of this.glieder.slice(L))this.reif(I,.512,.0046,n,1.5)}});var Dt=Math.PI*2,uy={morgen:{jacke:"#6652ab",rock:0,pulli:1},regen:{jacke:"#ffd21f",muster:0,rock:1,schuh:"#ffd21f",glanz:1},kalt:{jacke:"",rock:1,schal:1},sonne:{jacke:"",rock:1,brille:1},bad:{jacke:"#39c3d4",arm:"#ff86b6",rock:0,bad:1},hoodie:{jacke:"#3a3157",rock:1,hoodie:1},college:{jacke:"#5a3fd0",arm:"#f7f2ea",rock:1},nacht:{jacke:"#262036",rock:1,leucht:1}};function Du(i,e,t,n){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),a=new be(i),o=a.r*.3+a.g*.59+a.b*.11>.72;r.fillStyle=i,r.fillRect(0,0,128,128);let l=t||(o?"#8f7bff":"#fff3c4"),c=n||(o?"#ff8fbe":"#ffffff"),u=(d,g,x,p)=>{r.fillStyle=p,r.beginPath();for(let m=0;m<10;m++){let _=m/10*Dt-1.57,v=m%2?x*.45:x;r.lineTo(d+Math.cos(_)*v,g+Math.sin(_)*v)}r.fill()},f=(d,g,x,p)=>{r.fillStyle=p,r.beginPath(),r.moveTo(d,g+x),r.bezierCurveTo(d-x*2,g-x*.4,d-x*.8,g-x*1.5,d,g-x*.4),r.bezierCurveTo(d+x*.8,g-x*1.5,d+x*2,g-x*.4,d,g+x),r.fill()};if(e==="sterne")u(34,38,16,l),u(96,96,12,l),u(98,28,6,c),u(30,102,6,c);else if(e==="herzen")f(34,38,14,t||(o?"#ff6fa8":"#fff")),f(96,98,11,t||(o?"#ff6fa8":"#fff"));else if(e==="punkte"){for(let[d,g]of[[32,32],[96,96]])r.fillStyle=c,r.beginPath(),r.arc(d,g,13,0,Dt),r.fill();for(let[d,g]of[[96,32],[32,96]])r.fillStyle=l,r.beginPath(),r.arc(d,g,7,0,Dt),r.fill()}else if(e==="karos")r.globalAlpha=.38,r.fillStyle=c,r.fillRect(0,0,64,128),r.fillRect(0,0,128,64),r.globalAlpha=.8,r.fillStyle=l,r.fillRect(94,0,4,128),r.fillRect(0,94,128,4),r.globalAlpha=1;else if(e==="pfoten"){let d=(g,x,p,m)=>{r.fillStyle=m,r.beginPath(),r.ellipse(g,x+5*p,9*p,7.5*p,0,0,Dt),r.fill();for(let[_,v]of[[-9,-4],[-3.4,-9],[3.4,-9],[9,-4]])r.beginPath(),r.ellipse(g+_*p,x+v*p,3.1*p,4*p,0,0,Dt),r.fill()};d(36,38,1.35,l),d(96,98,1.05,c)}else e!=="ohne"&&(r.fillStyle=l,r.beginPath(),r.arc(36,40,15,0,Dt),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(43,35,13,0,Dt),r.fill(),u(96,92,9,c),u(90,28,6,c),u(30,104,6,c));let h=new Pt(s);return h.colorSpace=ft,h.wrapS=h.wrapT=ln,h}function Nu(i){let e=typeof i=="string"?{basis:i}:i||{},t=e.f||{},n={...uy[e.basis]||{rock:1}};return n.basis=e.basis||"",n.streifen=t.streifen||"",Za[n.basis]&&(n.genaeht=1,n.jacke||(n.jacke=Za[n.basis].jacke)),n.art=e.muster||(n.hoodie?"qualle":"monde"),n.pulli?t.stoff&&(n.jacke=t.stoff):t.jacke&&(n.jacke=t.jacke),t.arm&&n.arm&&(n.arm=t.arm),n.kStreif=t.streifen||"#5fe3ea",t.stiefel&&(n.schuh=t.stiefel),n.kSchuh=t.socken||"",n.kRock=t.rock||"",n.kOben=t.oben||"",n.kStrumpf=t.strumpf||"",n.kSchal=t.schal||"",n.kBrille=t.brille||"",n}var Or=class{constructor(e,t){this.root=e,this.fig=t,this.teile=[],this.m=[],e.traverse(n=>{n.isSkinnedMesh&&/Body/.test(n.name)&&this.m.push(n)}),this.u={kJ:{value:new be},kS:{value:new be},kAn:{value:new xt(0,0,0,0)},kL:{value:new be},kX:{value:new xt(0,0,0,0)},kR:{value:new be},kO:{value:new be},kT:{value:new be},kAz:{value:new F}};for(let n of this.m){let s=n.geometry,r=s.attributes.position.count,a=new Float32Array(r),o=n.skeleton.bones.map(h=>h.name),l=new Float32Array(r*3),c=new F;for(let h=0;h<r;h++){let d=0,g=0;for(let p=0;p<4;p++){let m=s.attributes.skinWeight.getComponent(h,p);m>d&&(d=m,g=s.attributes.skinIndex.getComponent(h,p))}let x=o[g];a[h]=/Jacke/.test(x)?2:/Aermel|Arm/.test(x)?1:/Skirt/.test(x)?4:/UpperLeg|LowerLeg/.test(x)?5:/Foot|Toe/.test(x)?6:/Chest|Spine|Hips/.test(x)?3:/Neck/.test(x)?8:/Hair|Braid/.test(x)?7:0,c.fromBufferAttribute(s.attributes.position,h),l.set([c.x,c.y,c.z],h*3)}s.setAttribute("teil",new gt(a,1)),s.setAttribute("ort",new gt(l,3)),s.setAttribute("maske",new gt(new Float32Array(r).fill(1),1));let u=n.material,f=u.onBeforeCompile;u.onBeforeCompile=(h,d)=>{f&&f.call(u,h,d),Object.assign(h.uniforms,this.u),h.vertexShader=`attribute float teil;attribute float maske;attribute vec3 ort;flat varying float vT;varying float vM;varying vec3 vO;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teil;vO=ort;vM=maske;`),h.fragmentShader=`flat varying float vT;varying float vM;varying vec3 vO;uniform vec3 kJ,kS,kR,kO,kT,kAz;uniform vec3 kL;uniform vec4 kX;uniform vec4 kAn;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx>0.?(mx-mn)/mx:0.,hell=clamp(dot(c,vec3(.3,.59,.11))*1.25,0.,1.);float tt=floor(vT+.5);
        bool haar=sat>.34&&mx>.32,haut=c.r>c.g&&c.g>c.b&&c.r>.5&&sat>.12&&sat<.5;
        if(kX.w>.5&&(vM<.5||(tt==0.&&abs(vO.x)>.20&&vO.y>.03&&vO.y<.27&&(hell<.34||!(c.r>c.b*1.05&&sat>.07))&&!haar)))discard; // Schlafanzug: Jacke, Rollkragen, Rock, Str\xFCmpfe und Stiefel sind aus
        if(kX.y>.5&&(tt==2.||(tt==3.&&vO.y>.352&&((vO.y<.475&&abs(vO.x)<.118)||(vO.y<.555&&abs(vO.x)<.074)))))discard;
        bool haut2=c.r>c.b*1.05&&sat>.07,stoff=hell>.36&&sat<.30&&!haut2;
        if(kAn.x>.5&&kX.w<.5){ // Jacke umf\xE4rben: weich nach \u201Ewie wei\xDF ist der Stoff\u201C, damit keine Flecken und Zacken bleiben. Bunte Streifen bleiben.
          float ax=abs(vO.x),grau=1.-smoothstep(.34,.46,sat),warm=smoothstep(.02,.09,(c.r-c.b)/max(mx,.01)),m=0.;
          if(tt==1.||tt==2.)m=grau*(vO.y<.155?1.-warm*smoothstep(.10,.16,sat):1.);
          else if((tt==3.||tt==8.)&&vO.y>.345){float ort=vO.y<.535?smoothstep(.062,.074,ax):max(smoothstep(.134,.142,ax),1.-smoothstep(.02,.035,vO.z));m=grau*ort*smoothstep(.20,.34,hell)*(1.-warm*smoothstep(.07,.14,sat));}
          float arm=kX.x>.5?smoothstep(-.003,.003,ax-(.118+max(0.,vO.y-.36)*.30))*(1.-smoothstep(.500,.508,vO.y)):0.;
          diffuseColor.rgb=mix(c,mix(kJ,kL,arm)*(.42+.66*hell),m);
          if(kX.z>.5&&sat>.3&&mx>.4&&(tt==1.||tt==2.||tt==4.||tt==5.||tt==6.)&&!haut2)diffuseColor.rgb*=1.45;
        }
        if(kX.w>.5&&tt==3.&&vO.y>.338&&vO.y<.3625&&vO.x>.05&&vO.z>.03&&!(c.r>.80))diffuseColor.rgb=vec3(.93,.70,.62); // Strich am Bauch, den die alte Jacke hinterl\xE4sst
        bool zier=sat>.42&&mx>.38;float dunkel=min(1.05,.6+2.*hell);bool unten=tt==4.||(tt==3.&&vO.y<.27);
        if(kAz.x>.5&&unten&&!zier&&!haar&&hell<.42&&!(c.r>c.g*1.12&&c.r>.4))diffuseColor.rgb=kR*dunkel;
        if(kAz.y>.5&&(tt==3.||tt==8.)&&!unten&&!zier&&!haar&&hell<.42&&!(c.r>c.g*1.12&&c.r>.4))diffuseColor.rgb=kO*dunkel;
        if(kAz.z>.5&&tt==5.&&!zier&&!haar&&hell<.40&&!(c.r>c.g*1.12&&c.r>.42))diffuseColor.rgb=kT*dunkel;
        if(kAn.w>.5&&(tt==6.||(tt==5.&&vO.y<-.672)))diffuseColor.rgb=kS*(.55+.6*hell);}`)},u.customProgramCacheKey=()=>"kleid"+n.name,u.needsUpdate=!0}}setze(e){this.glieder=[];for(let n of this.teile){n.removeFromParent(),n.geometry.dispose();for(let s of["map","normalMap","emissiveMap"])n.material[s]&&n.material[s].dispose();n.material.dispose()}this.teile=[];let t=Nu(e);if(this.u.kAz.value.set(t.kRock?1:0,t.kOben?1:0,t.kStrumpf?1:0),t.kRock&&this.u.kR.value.set(t.kRock),t.kOben&&this.u.kO.value.set(t.kOben),t.kStrumpf&&this.u.kT.value.set(t.kStrumpf),this.u.kAn.value.set(t.jacke?1:0,0,0,t.schuh?1:0),t.jacke&&this.u.kJ.value.set(t.jacke),this.u.kX.value.set(t.arm?1:0,t.hoodie||t.pulli?1:0,t.leucht?1:0,t.pulli?1:0),t.arm&&this.u.kL.value.set(t.arm),(t.hoodie||t.pulli)&&this.hoodie(t),t.hoodie){this.u.kX.value.set(0,0,0,1),this.maske("hoodie"),this.aermel(t),this.hals(t),this.kapuze(t),this.straehnen(1);for(let n of this.teile)n.receiveShadow=!1}if(t.schuh&&this.u.kS.value.set(t.schuh),t.pulli){this.maske(),this.aermel(t),this.hals(t),this.hose(t),this.straehnen();for(let n of this.teile)n.receiveShadow=!1;this.hausschuhe(t)}if(t.genaeht){this.u.kX.value.w=1;let n=t.basis==="sonne";this.maske(n?"sommer":"jacke"),this.jacke(t),n&&this.sommerrock(t),this.straehnen(1);for(let s of this.teile)s.receiveShadow=!1}if(t.bad){this.u.kX.value.w=1,this.maske("bad"),this.baden(t),this.straehnen();for(let n of this.teile)n.receiveShadow=!1;this.hausschuhe({...t,nass:1})}t.schal&&this.schal(t.kSchal),t.brille&&this.brille(t.kBrille)}haut(e,t,n,s){e.setAttribute("skinIndex",new Cs(n,4)),e.setAttribute("skinWeight",new Re(s,4)),e.computeVertexNormals();let r=this.m[0],a=new Ps(e,t);return a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,a.position.copy(r.position),a.quaternion.copy(r.quaternion),a.scale.copy(r.scale),r.parent.add(a),a.bind(r.skeleton,r.bindMatrix),this.teile.push(a),a}hoodie(e){let t=this.m[0].skeleton.bones.map(y=>y.name),n=y=>t.indexOf(y),s=96,r=[],a=[],o=[],l=[],c=[],u=(y,T,S)=>(S=Math.max(0,Math.min(1,(S-y)/(T-y))),S*S*(3-2*S)),f=e.pulli?.015:.322,h=.598-f,d;d=[[.59,.062,.122,-.004],[.581,.082,.134,-.018],[.566,.107,.153,-.034],[.545,.124,.177,-.047],[.52,.133,.198,-.055],[.494,.136,.209,-.057],[.465,.133,.21,-.052],[.43,.127,.205,-.042],[.392,.121,.199,-.032],[.352,.118,.195,-.027],[.31,.122,.193,-.029],[.265,.133,.194,-.037],[.22,.149,.196,-.047],[.18,.163,.199,-.055],[.14,.177,.204,-.06],[.1,.189,.208,-.064],[.066,.196,.21,-.066],[.055,.191,.205,-.062],[.049,.193,.208,-.064],[.022,.192,.207,-.063],[.015,.186,.201,-.058]].map(([y,T,S,w])=>[y,T,S-.072,.072-w]),e.hoodie&&(d=[...d.slice(0,8).map(([y,T,S,w],M)=>{let b=.006*Math.min(1,M/3);return[y,T+b,S+b,w+b]}),[.395,.13,.136,.106],[.372,.131,.137,.107],[.356,.129,.135,.105],[.349,.12,.128,.097],[.344,.121,.129,.098],[.328,.121,.129,.098],[.322,.115,.123,.092]]);let g=e.pulli?15:10,x=y=>Math.sign(y)*Math.pow(Math.abs(y),.86),p=(y,T,S,w,M)=>.5*(2*T+(S-y)*M+(2*y-5*T+4*S-w)*M*M+(3*T-y-3*S+w)*M*M*M),m=[];for(let y=0;y<d.length-1;y++){let T=y>g?2:5,S=w=>d[Math.max(0,Math.min(d.length-1,w))];for(let w=0;w<T;w++)m.push([0,1,2,3].map(M=>p(S(y-1)[M],S(y)[M],S(y+1)[M],S(y+2)[M],w/T)))}m.push(d[d.length-1]);let _=this.falten(e);this.ober=(y,T)=>{let S=0;for(;S<m.length-2&&m[S+1][0]>T;)S++;let[w,M]=[m[S],m[S+1]],b=(w[0]-T)/(w[0]-M[0]||1),E=P=>w[P]+(M[P]-w[P])*b,A=Math.cos(y);return[Math.sin(y)*E(1),T,.072+x(A)*(A>0?E(2):E(3))]},m.forEach(([y,T,S,w])=>{for(let M=0;M<=s;M++){let b=(M/s-.5)*Dt,E=Math.cos(b),A=Math.sin(b),P=M/s,U=(y-f)/h,B=_.h(P,U)*(e.pulli?.0055*(1-u(.45,.75,Math.abs(A))*u(.33,.42,y)):.0075)*u(.6,.54,y),L=1+.06*Math.pow(Math.abs(A*E),1.2)+(e.pulli?.02*u(.28,.13,y)*Math.sin(b*6+1.3)-.06*Math.pow(Math.abs(A*E),1.2):0);r.push(A*(T*L+B),y,.072+x(E)*((E>0?S:w)*L+B)),a.push(P,U);let I=[],N=.42*u(.72,.98,Math.abs(A))*u(.43,.5,y)*(1-u(.55,.58,y)),k=u(.37,.46,y);if(y<.34){let H=u(.32,.19,y),Y=e.pulli?.88*(1-u(.03,.2,y)):0,J=u(-.55,.55,A);I.push([n("Spine"),1-H],[n("Hips"),H*(1-Y)],[n("UpperLegL"),H*Y*J],[n("UpperLegR"),H*Y*(1-J)])}else I.push([n("Chest"),k*(1-N)],[n("Spine"),(1-k)*(1-N)],[n(A>0?"UpperArmL":"UpperArmR"),N]);for(let H=0;H<4;H++)o.push(I[H]?I[H][0]:0),l.push(I[H]?I[H][1]:0)}});for(let y=0;y<m.length-1;y++)for(let T=0;T<s;T++){let S=y*(s+1)+T,w=S+s+1;c.push(S,w,S+1,w,w+1,S+1)}let v=new je;if(v.setAttribute("position",new Re(r,3)),v.setAttribute("uv",new Re(a,2)),v.setIndex(c),this.stoff=new Ge({map:_.map,normalMap:_.nor,normalScale:new ue(.9,.9),roughness:.82,side:qe}),this.haut(v,this.stoff,o,l),!e.pulli)for(let y of[1,-1]){let T=[];for(let A=0;A<=14;A++){let P=A/14,U=.548-.076*P,B=y*(.39+.01*P+.05*Math.sin(P*3.1)),[L,,I]=this.ober(B,U),N=Math.hypot(L,I-.072)||1;T.push(new F(L+L/N*.006,U,I+(I-.072)/N*.006))}let S=new Lt(T),w=new Ge({color:y>0?"#79e4ec":"#f79abd",roughness:.6}),M=new Ge({color:"#d9d4ea",roughness:.25,metalness:.8});this.fest(new Xt(S,40,.0042,10),w,"Chest");let b=T[14],E=new cn(.0052,.0046,.022,14);E.translate(b.x,b.y-.009,b.z),this.fest(E,M,"Chest")}}falten(e){let t=!!e.pulli,n=768,s=t?1068:512,r=t?"pulli":"hoodie",a=Fr[r],o=a?a.F:new Float32Array(n*s),l=(...S)=>a||Sn(o,n,s,...S);if(!t)for(let S of[1,-1]){let w=M=>n/2+S*M;for(let[M,b,E,A,P,U,B]of[[178,120,70,205,20,13,1],[186,150,92,262,26,15,1.1],[192,185,120,318,22,14,.9],[172,105,40,150,12,11,.7],[196,225,150,368,16,13,.9],[140,330,40,378,-14,13,1],[188,345,92,402,-16,13,1.1],[205,380,130,420,-9,10,.9],[70,300,20,345,-10,11,.6],[225,140,236,300,8,14,.8],[262,160,250,330,-8,15,.8],[300,120,292,380,10,18,.7],[345,140,340,390,-8,18,.6]])l(w(M),b,w(E),A,S*P,U,B*1.1),l(w(M)+S*U*1.5,b+U*.9,w(E)+S*U*1.1,A+U*1.1,S*P,U*.9,-B*.9)}if(t)for(let S of[1,-1]){let w=M=>n/2+S*M;for(let[M,b,E,A,P,U,B]of[[150,250,96,400,14,15,.7],[168,300,120,480,16,16,.7],[60,300,44,430,6,16,.4],[176,420,70,500,18,14,.85],[182,470,90,560,18,14,.85],[30,470,110,520,-10,14,.5],[150,560,96,720,12,18,.6],[60,600,36,790,8,19,.5],[186,600,168,820,8,18,.6],[110,700,122,870,-8,17,.6],[20,720,14,870,6,18,.4],[70,900,20,985,10,17,.7],[200,880,150,975,10,17,.7],[300,890,330,980,-10,17,.6],[240,440,250,640,10,16,.7],[290,500,300,840,-10,20,.7],[345,460,340,840,8,20,.6]])l(w(M),b,w(E),A,S*P,U,B*1.1),l(w(M)+S*U*1.6,b+U,w(E)+S*U*1.3,A+U,S*P,U*.9,-B*.85)}let c=s*(t?.936:.905),u=document.createElement("canvas"),f=document.createElement("canvas");u.width=f.width=n,u.height=f.height=s;let h=u.getContext("2d"),d=f.getContext("2d");if(!a)for(let S=0;S<s;S++)for(let w=0;w<n;w++)S>c&&(o[S*n+w]=o[S*n+w]*.15+.3*Math.sin(w/n*Dt*84));let g=[[-92,296],[92,296],[126,392],[126,446],[-126,446],[-126,392]],x=n/2,p=(S,w)=>{if(w<296||w>446)return 0;let M=w<392?92+34*(w-296)/96:126,b=Math.min(M-Math.abs(S-x),w-296,446-w);return Math.max(0,Math.min(1,b/5))};if(!t&&!a)for(let S=290;S<450;S++)for(let w=x-130|0;w<x+130;w++)o[S*n+w]+=p(w,S)*.55;let m=new be(e.jacke);h.fillStyle="#"+m.getHexString(),h.fillRect(0,0,n,s);let _=(S,w)=>{h.lineJoin="round",h.strokeStyle="rgba(12,8,24,.55)",h.lineWidth=w+5,S(),h.stroke(),h.strokeStyle=e.kStreif,h.lineWidth=w,S(),h.stroke()};for(let S of[1,-1]){let w=M=>x+S*M;_(()=>{h.beginPath(),h.moveTo(w(176),60),h.lineTo(w(170),190),h.lineTo(w(190),222),t||(h.lineTo(w(190),372),h.lineTo(w(174),398)),h.lineTo(w(t?190:174),c)},6),h.strokeStyle="rgba(150,120,255,.95)",h.lineWidth=3,h.beginPath(),h.moveTo(w(186),60),h.lineTo(w(180),186),h.lineTo(w(200),218),t||(h.lineTo(w(200),376),h.lineTo(w(184),402)),h.lineTo(w(t?200:184),c),h.stroke()}if(!t){h.strokeStyle="rgba(8,5,18,.5)",h.lineWidth=2.5,h.beginPath(),g.forEach(([S,w],M)=>h[M?"lineTo":"moveTo"](x+S,w)),h.closePath(),h.stroke(),h.setLineDash([5,4]),h.strokeStyle="rgba(255,255,255,.28)",h.lineWidth=1.4,h.beginPath(),g.forEach(([S,w],M)=>h[M?"lineTo":"moveTo"](x+S*.955,w+(w<300?6:w>440?-6:0))),h.closePath(),h.stroke(),h.setLineDash([]);for(let S of[1,-1])h.strokeStyle=e.kStreif,h.lineWidth=4,h.beginPath(),h.moveTo(x+S*95,302),h.lineTo(x+S*124,386),h.stroke()}t?this.nachtmotiv(h,x,250,e.art,m.r*.3+m.g*.59+m.b*.11>.38):this.motiv(h,x,202,e.art),h.fillStyle="rgba(8,5,18,.32)",h.fillRect(0,c-2,n,4);let{map:v,nor:y,h:T}=Vn(r,h,d,o,n,s);return{map:v,nor:y,h:(S,w)=>Math.tanh(T(Math.round(S*n)%n,Math.round((1-w)*s))*.9)}}motiv(e,t,n,s){if(s==="ohne")return;e.save(),e.translate(t,n),e.scale(.84,1.26);let r=e.createLinearGradient(-44,0,44,0);if(r.addColorStop(0,"#ff8fbe"),r.addColorStop(.5,"#a98bff"),r.addColorStop(1,"#6fe6ee"),e.strokeStyle=r,e.fillStyle=r,e.lineWidth=5.5,e.lineCap=e.lineJoin="round",e.shadowColor="rgba(170,130,255,.7)",e.shadowBlur=10,s==="herz")e.beginPath(),e.moveTo(0,36),e.bezierCurveTo(-62,-6,-34,-52,0,-22),e.bezierCurveTo(34,-52,62,-6,0,36),e.stroke();else if(s==="katze"){e.beginPath(),e.moveTo(-38,-34),e.lineTo(-30,-6),e.bezierCurveTo(-44,34,44,34,30,-6),e.lineTo(38,-34),e.lineTo(14,-20),e.lineTo(-14,-20),e.closePath(),e.stroke();for(let a of[1,-1])e.beginPath(),e.arc(a*13,2,4,0,Dt),e.fill();e.beginPath(),e.moveTo(-7,13),e.quadraticCurveTo(-3.5,18,0,13),e.quadraticCurveTo(3.5,18,7,13),e.lineWidth=4,e.stroke()}else{e.beginPath(),e.moveTo(-40,2),e.bezierCurveTo(-42,-54,42,-54,40,2),e.quadraticCurveTo(30,12,20,2),e.quadraticCurveTo(10,12,0,2),e.quadraticCurveTo(-10,12,-20,2),e.quadraticCurveTo(-30,12,-40,2),e.closePath(),e.stroke();for(let[a,o,l]of[[-26,30,-7],[-9,42,6],[9,42,-6],[26,30,7]])e.beginPath(),e.moveTo(a,14),e.bezierCurveTo(a+l,14+o*.4,a-l,14+o*.7,a+l*.4,14+o),e.stroke();for(let a of[1,-1])e.beginPath(),e.arc(a*12,-15,4,0,Dt),e.fill()}e.restore()}maske(e="pulli"){let t=this.mk||(this.mk={});if(t[e]){this.m.forEach((o,l)=>{let c=o.geometry.attributes.maske;c.array.set(t[e][l]),c.needsUpdate=!0});return}let n=e==="sommer",s=e==="jacke"||n,r=n||e==="bad",a=e!=="pulli"&&e!=="bad";t[e]=[];for(let o of this.m){let l=o.geometry,c=l.attributes.teil,u=l.attributes.ort,f=l.attributes.uv,h=l.attributes.maske,d=c.count,g=l.index,x=null,p=1024;if(o.material.map&&f){let L=document.createElement("canvas");L.width=L.height=p;let I=L.getContext("2d",{willReadFrequently:!0});I.drawImage(o.material.map.image,0,0,p,p),x=I.getImageData(0,0,p,p).data}let m=new Int32Array(d),_=new Map,v=0;for(let L=0;L<d;L++){let I=(Math.round(u.getX(L)*2e4)+3e4)*1e11+(Math.round(u.getY(L)*2e4)+3e4)*1e5+Math.round(u.getZ(L)*2e4)+3e4,N=_.get(I);N===void 0&&_.set(I,N=v++),m[L]=N}let y=new Float32Array(v),T=new Float32Array(v),S=new Uint8Array(v),w=(L,I)=>{for(let N=1;N<I.length;N++)if(L>=I[N][0]){let k=Math.min(1,(I[N-1][0]-L)/(I[N-1][0]-I[N][0]));return[I[N-1][1]+(I[N][1]-I[N-1][1])*Math.max(0,k),I[N-1][2]+(I[N][2]-I[N-1][2])*Math.max(0,k)]}return[9,9]},M=[[.7,.09,.055],[.64,.092,.078],[.6,.1,.1],[.56,.105,.128],[.53,.104,.152]];for(let L=0;L<d;L++){let I=c.getX(L),N=Math.abs(u.getX(L)),k=u.getY(L),H=u.getZ(L),Y=1,J=0;if(a&&u.getX(L)>.048&&u.getX(L)<.098&&k>.285&&k<(s?.455:.4)&&H>.196&&(I===3||I===2)){y[m[L]]-=50,T[m[L]]++;continue}if((a||r)&&(I===0||I===1)&&N>.235&&k>.066&&k<.125&&x){let X=(f.getX(L)%1+1)%1,fe=(f.getY(L)%1+1)%1,ne=((fe*(p-1)|0)*p+(X*(p-1)|0))*4,[me,K,ae]=[x[ne],x[ne+1],x[ne+2]];if(me<85||ae>me||Math.max(me,K,ae)-Math.min(me,K,ae)<9){y[m[L]]-=9,T[m[L]]++;continue}}if(n&&(I===4||I===3&&(k<.326||k<.37&&(N/.104)**2+((H-.078)/.09)**2>1.28)))Y=0;else if(a&&(I===4||I===5||I===6||I===3&&k<.335))Y=1,J=1;else if(I===1||I===2||I===4||I===5||I===6)Y=0;else if(I===3||I===8||(I===0||I===7)&&k<.74&&k>.5&&N<.24){let X=0,fe=0,ne=0;if(x){let Fe=(f.getX(L)%1+1)%1,Ue=(f.getY(L)%1+1)%1,$e=((Ue*(p-1)|0)*p+(Fe*(p-1)|0))*4,ze=x[$e]/255,ee=x[$e+1]/255,ce=x[$e+2]/255;ne=Math.max(ze,ee,ce);let se=ne-Math.min(ze,ee,ce);fe=ne?se/ne:0,X=se?(ne===ze?((ee-ce)/se+6)%6:ne===ee?(ce-ze)/se+2:(ze-ee)/se+4)*60:0}let me=ne>.45&&fe>.16&&(X>165&&X<208||X>315&&X<354),K=ne<.45,[ae,re]=w(k,M),Ie=Math.hypot(N-ae,H-re)<(k<.61?.036:.046);if(s&&(I===3||I===8)&&!Ie){let Fe=ne>.55&&fe<.16||X>165&&X<215&&fe>.2;Y=H>.02&&N<(k<.5?.1:k<.56?.088:.075)&&!(Fe&&N>.05)?1:0}else I===3?Y=k>.548&&Ie&&!K?1:0:I===8?Y=Ie&&!K||me&&k>.632&&(N>.1||H>.045&&N>.06)?1:0:Y=I===7&&k>.555&&k<.618&&H>-.085&&N<.165&&(!me||N<.13)||K&&!me&&(I===7?k<.64:H<.125&&N<.1)?0:1}else J=1;y[m[L]]+=Y,T[m[L]]++,J&&(S[m[L]]=1)}for(let L=0;L<v;L++)y[L]/=T[L];let b=g.array,E=b.length;for(let L=0;L<4;L++){let I=new Float32Array(v),N=new Float32Array(v);for(let k=0;k<E;k+=3){let H=m[b[k]],Y=m[b[k+1]],J=m[b[k+2]],X=y[H]+y[Y]+y[J];I[H]+=X,I[Y]+=X,I[J]+=X,N[H]+=3,N[Y]+=3,N[J]+=3}for(let k=0;k<v;k++)N[k]&&(y[k]=I[k]/N[k])}let A=new Int32Array(v).map((L,I)=>I),P=L=>{for(;A[L]!==L;)L=A[L]=A[A[L]];return L};for(let L=0;L<E;L+=3){let I=m[b[L]],N=m[b[L+1]],k=m[b[L+2]];y[I]<.5||y[N]<.5||y[k]<.5||(A[P(I)]=P(N),A[P(N)]=P(k))}let U=new Int32Array(v);for(let L=0;L<v;L++)y[L]>=.5&&U[P(L)]++;let B=new Uint8Array(v);for(let L=0;L<d;L++){let I=c.getX(L),N=u.getY(L);(N>.44&&N<.76&&(I===3||I===8||I===7||I===0)||a&&I!==4&&I!==5&&N>.2&&N<.47&&u.getX(L)>.03&&u.getX(L)<.13&&u.getZ(L)>.15)&&(B[m[L]]=1)}for(let L=0;L<v;L++)B[L]&&U[P(L)]<220&&(y[L]=0);for(let L=0;L<d;L++){let I=c.getX(L);a&&(I===4&&!n||I===5||I===6)?y[m[L]]=1:(I===2||I===4||I===5||I===6||I===1&&(a||r||u.getY(L)>.112)||I===0&&Math.abs(u.getX(L))>.24&&u.getY(L)>.112&&u.getY(L)<.2)&&(y[m[L]]=0)}for(let L=0;L<d;L++)h.setX(L,y[m[L]]);h.needsUpdate=!0,t[e].push(Float32Array.from(h.array))}}haarpunkt(e,t,n){let s=this.hp||(this.hp=new Map),r=[e,t,n].map(g=>g.toFixed(3)).join(),a=s.get(r);if(a)return a;let o=this.m[0].geometry,l=o.attributes.ort,c=o.attributes.teil,u=o.attributes.skinIndex,f=o.attributes.skinWeight;if(!this.hl){this.hl=[];for(let g=0;g<c.count;g+=2)c.getX(g)===7&&l.getY(g)>.34&&this.hl.push(g)}let h=9,d=0;for(let g of this.hl){let x=(l.getX(g)-e)**2+(l.getY(g)-t)**2+(l.getZ(g)-n)**2;x<h&&(h=x,d=g)}return a=[[0,1,2,3].map(g=>u.getComponent(d,g)),[0,1,2,3].map(g=>f.getComponent(d,g))],s.set(r,a),a}straehnen(e=0){let t=this.m[0].skeleton.bones.map(n=>n.name);for(let n of[1,-1]){let s=new be(n>0?"#8feaf0":"#ffa9c8"),r=new be(n>0?"#4fc3d0":"#ea7ba4"),a=[],o=[],l=[],c=[],u=[],f=x=>t.indexOf(x),h=(x,p,m,_=.6,v=0)=>{let y=new Lt(x.map(([E,A,P])=>new F(n*E,A,P))),T=26,S=10,w=y.computeFrenetFrames(T),M=a.length/3,b;for(let E=0;E<=T;E++){let A=E/T,P=y.getPointAt(A),U=(p+(m-p)*A)*Math.pow(Math.sin(Math.PI*(.1+.9*(1-Math.pow(A,1.7)))),.55)*(v?Math.pow(Math.max(.02,1-Math.pow(A,3)),.8):1);for(let B=0;B<=S;B++){let L=B/S*Dt,I=Math.cos(L)*U,N=Math.sin(L)*U*_*(1+.1*Math.sin(L*5));a.push(P.x+w.normals[E].x*I+w.binormals[E].x*N,P.y+w.normals[E].y*I+w.binormals[E].y*N,P.z+w.normals[E].z*I+w.binormals[E].z*N);let k=.5+.5*Math.sin(L*3+A*5),H=s.clone().lerp(r,k*.75);o.push(H.r,H.g,H.b),v?(c.push(f("Chest"),0,0,0),u.push(1,0,0,0)):(B||(b=this.haarpunkt(P.x,P.y,P.z)),c.push(...b[0]),u.push(...b[1]))}}for(let E=0;E<T;E++)for(let A=0;A<S;A++){let P=M+E*(S+1)+A,U=P+S+1;l.push(P,U,P+1,U,U+1,P+1)}};for(let[x,p,m]of[[0,.074,0],[.016,.062,.006],[-.016,.064,.004],[.009,.07,.012],[-.009,.06,-.01],[.004,.066,-.013],[-.004,.054,.018]])h([[.119+x*.25,.566,.134],[.119+x*.55,.545,.143+m*.5+e*.006],[.119+x*1.25,.545-p*.5,.157+m+e*.02],[.119+x*1,.545-p,.166+m*1.1+e*.036]],.0135,.0125,.8,1);for(let x of[[[.095,.69,.022],[.117,.64,.01],[.147,.585,-.008],[.176,.52,-.032],[.192,.44,-.05]],[[.08,.69,.008],[.099,.635,-.01],[.128,.575,-.032],[.158,.505,-.052],[.175,.42,-.068]],[[.108,.69,.03],[.134,.642,.022],[.163,.592,.004],[.192,.53,-.024],[.208,.45,-.044]],[[.06,.68,0],[.074,.625,-.02],[.098,.56,-.048],[.126,.49,-.07],[.145,.41,-.084]],[[.118,.688,.02],[.146,.64,.006],[.176,.588,-.014],[.203,.525,-.04],[.216,.45,-.056]]])h(x,.021,.012,.5);let d=new je;d.setAttribute("position",new Re(a,3)),d.setAttribute("color",new Re(o,3)),d.setIndex(l),this.haut(d,new Ge({vertexColors:!0,roughness:.5,side:qe}),c,u);let g=new Bt(.0165,.0068,12,30).rotateX(Math.PI/2-.35);g.scale(1,1,.84),g.translate(n*.119,.553,.137),this.fest(g,new Ge({color:"#2a2036",roughness:.6}),"Chest")}}hals(e){let t=this.m[0].skeleton.bones.map(_=>_.name),n=_=>t.indexOf(_),s=40,r=(_,v,y)=>(y=Math.max(0,Math.min(1,(y-_)/(v-_))),y*y*(3-2*y)),a=[],o=[],l=[],c=[],u=[],f=[[.715,.034,.035,.046],[.69,.0345,.0355,.047],[.665,.0345,.036,.049],[.64,.035,.037,.051],[.62,.0365,.039,.053],[.606,.042,.043,.055],[.594,.052,.049,.058],[.582,.066,.06,.062],[.568,.08,.072,.066],[.552,.088,.08,.072]];e.bad&&f.splice(7,3,[.584,.054,.052,.06],[.572,.052,.05,.06]),f.forEach(([_,v,y,T])=>{for(let S=0;S<=s;S++){let w=S/s*Dt;a.push(Math.sin(w)*v,_,T+Math.cos(w)*y);let M=r(.655,.7,_),b=r(.625,.59,_),E=1-.3*r(.625,.685,_)-.12*r(.6,.578,_);o.push(E,E*(.96+.04*E),E*(.94+.06*E)),l.push(n("Head"),n("Neck"),n("Chest"),0),c.push(M,(1-M)*(1-b),(1-M)*b,0)}});for(let _=0;_<f.length-1;_++)for(let v=0;v<s;v++){let y=_*(s+1)+v,T=y+s+1;u.push(y,T,y+1,T,T+1,y+1)}let h=new je;h.setAttribute("position",new Re(a,3)),h.setAttribute("color",new Re(o,3)),h.setIndex(u),this.haut(h,new Ge({color:"#f8d2c6",vertexColors:!0,roughness:.62}),l,c);let d=[],g=[],x=10,p=96;for(let _=0;_<=p;_++){let v=_/p*Dt,[y,T,S]=this.ober(v,.581),w=Math.hypot(y,S-.072)||1,M=_*2%4<2?1:.86;for(let b=0;b<=x;b++){let E=b/x*Dt,A=Math.cos(E)*.0062*M,P=Math.sin(E)*.0095;d.push(y+y/w*A,T+P+.002,S+(S-.072)/w*A)}}for(let _=0;_<p;_++)for(let v=0;v<x;v++){let y=_*(x+1)+v,T=y+x+1;g.push(y,y+1,T,T,y+1,T+1)}let m=new je;m.setAttribute("position",new Re(d,3)),m.setIndex(g),this.fest(m,new Ge({color:new be(e.jacke).multiplyScalar(.82),roughness:.85,side:qe}),"Chest")}aermel(e){let t=this.m[0].skeleton.bones.map(b=>b.name),n=44,s=(b,E,A)=>(A=Math.max(0,Math.min(1,(A-b)/(E-b))),A*A*(3-2*A)),r=.053,a=[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.064,.068],[.165,.43,.064,.068],[.196,.368,.064,.067],[.226,.312,.067,.07],[.25,.254,.071,.074],[.27,.2,.07,.073],[.284,.163,.061,.064],[.291,.146,.047,.05],[.295,.135,.0465,.0495],[.304,.101,.045,.0475],[.306,.092,.036,.038]];e.hoodie&&a.splice(11,2,[.3085,.086,.0445,.047],[.3105,.076,.036,.038]);let o=(b,E,A,P,U)=>.5*(2*E+(A-b)*U+(2*b-5*E+4*A-P)*U*U+(3*E-b-3*A+P)*U*U*U),l=[];for(let b=0;b<a.length-1;b++){let E=b>7?2:7,A=P=>a[Math.max(0,Math.min(a.length-1,P))];for(let P=0;P<E;P++)l.push([0,1,2,3].map(U=>b>7?a[b][U]+(a[b+1][U]-a[b][U])*P/E:o(A(b-1)[U],A(b)[U],A(b+1)[U],A(b+2)[U],P/E)))}l.push(a[a.length-1]);let c=[0];for(let b=1;b<l.length;b++)c.push(c[b-1]+Math.hypot(l[b][0]-l[b-1][0],l[b][1]-l[b-1][1]));let u=c[c.length-1],f=512,h=640,d=Fr.aermel,g=d?d.F:new Float32Array(f*h),x=document.createElement("canvas"),p=document.createElement("canvas");x.width=p.width=f,x.height=p.height=h;let m=x.getContext("2d"),_=p.getContext("2d"),v=h*(1-.056/u),y=(...b)=>d||Sn(g,f,h,...b),T=new be(e.jacke);for(let[b,E,A,P,U,B,L]of[[330,70,420,170,16,14,.9],[180,70,100,170,-16,14,.9],[300,190,420,250,18,13,.9],[210,200,90,255,-18,13,.9],[60,290,180,330,14,13,1.1],[460,290,340,335,-14,13,1.1],[30,330,150,372,14,12,1.1],[490,332,360,378,-14,12,1.1],[300,400,330,500,10,17,.8],[200,400,180,500,-10,17,.8],[420,420,400,520,10,17,.7],[100,420,120,520,-10,17,.7]])y(b,E,A,P,U,B,L*1.2),y(b,E+B*1.5,A,P+B*1.5,U,B*.9,-L);for(let b=0;b<11;b++){let E=b*47+10;y(E,v-8,E+(b%2?10:-8),v-76-b%3*18,4,10,1.1),y(E+20,v-8,E+20+(b%2?8:-10),v-60,4,9,-.9)}if(!d)for(let b=0;b<h;b++)for(let E=0;E<f;E++)b>v&&(g[b*f+E]=.3*Math.sin(E/f*Dt*38));m.fillStyle="#"+T.getHexString(),m.fillRect(0,0,f,h);for(let[b,E,A]of[["rgba(12,8,24,.55)",13,256],[e.kStreif,7,256],["rgba(150,120,255,.95)",3,272]])m.fillStyle=b,m.fillRect(A-E/2,0,E,v);m.fillStyle="rgba(8,5,18,.32)",m.fillRect(0,v-2,f,4);let{map:S,nor:w}=Vn("aermel",m,_,g,f,h),M=new Ge({map:S,normalMap:w,normalScale:new ue(.9,.9),roughness:.82,side:qe});for(let b of[1,-1]){let E=b>0?"L":"R",A=t.indexOf("Chest"),P=t.indexOf("UpperArm"+E),U=t.indexOf("LowerArm"+E),B=t.indexOf("Hand"+E),L=[],I=[],N=[],k=[],H=[];l.forEach(([J,X,fe,ne],me)=>{let K=l[Math.max(0,me-1)],ae=l[Math.min(l.length-1,me+1)],re=Math.hypot(ae[0]-K[0],ae[1]-K[1])||1,Ie=-(ae[1]-K[1])/re,Fe=(ae[0]-K[0])/re,Ue=s(.075,.15,J),$e=s(.36,.27,X),ze=s(.15,.115,X)*.7;for(let ee=0;ee<=n;ee++){let ce=(ee/n-.5)*Dt,se=1+(X<.46&&X>.16?.022*Math.sin(ce*4+X*40):0),Ee=Math.cos(ce)*fe*se,Se=Math.sin(ce)*ne*se;L.push(b*(J+Ie*Ee),X+Fe*Ee,r+Se),I.push(ee/n,1-c[me]/u),k.push(A,P,U,B),H.push(1-Ue,Ue*(1-$e),Ue*$e*(1-ze),Ue*$e*ze)}});for(let J=0;J<l.length-1;J++)for(let X=0;X<n;X++){let fe=J*(n+1)+X,ne=fe+n+1;b>0?N.push(fe,ne,fe+1,ne,ne+1,fe+1):N.push(fe,fe+1,ne,ne,fe+1,ne+1)}let Y=new je;Y.setAttribute("position",new Re(L,3)),Y.setAttribute("uv",new Re(I,2)),Y.setIndex(N),this.haut(Y,M,k,H)}}nachtmotiv(e,t,n,s,r){if(s==="ohne")return;e.save(),e.translate(t,n),e.scale(1.12,1.5);let a=e.createLinearGradient(-50,0,50,0);[["#ff8fbe","#b79bff","#6fe6ee"],["#d6337a","#6a45dd","#1596ab"]][r?1:0].forEach((l,c)=>a.addColorStop(c/2,l)),e.strokeStyle=e.fillStyle=a,e.lineWidth=5,e.lineCap=e.lineJoin="round",e.shadowColor="rgba(170,130,255,.75)",e.shadowBlur=r?0:12;let o=(l,c,u)=>{e.beginPath();for(let f=0;f<8;f++){let h=f/8*Dt-1.57,d=f%2?u*.36:u;e.lineTo(l+Math.cos(h)*d,c+Math.sin(h)*d)}e.closePath(),e.fill()};if(s==="sterne")o(-4,2,40),o(36,-26,15),o(-38,28,12),o(34,30,9);else if(s==="herzen"){e.beginPath(),e.moveTo(0,36),e.bezierCurveTo(-62,-6,-34,-52,0,-22),e.bezierCurveTo(34,-52,62,-6,0,36),e.stroke();for(let l of[1,-1])e.beginPath(),e.arc(l*13,-6,6,.3,Math.PI-.3),e.stroke()}else if(s==="pfoten"){e.beginPath(),e.ellipse(0,14,24,19,0,0,Dt),e.fill();for(let[l,c]of[[-28,-10],[-10,-26],[10,-26],[28,-10]])e.beginPath(),e.ellipse(l,c,8,10.5,l*.012,0,Dt),e.fill()}else{e.beginPath(),e.arc(0,0,40,.62,Dt-1.25),e.bezierCurveTo(-6,-24,-4,20,32.5,23.2),e.closePath(),e.stroke(),e.lineWidth=4,e.beginPath(),e.arc(-21,-4,6,.25,Math.PI-.25),e.stroke(),e.beginPath(),e.arc(-15,13,4.5,.3,Math.PI-.5),e.stroke(),o(28,4,10);let l=(c,u,f)=>{e.lineWidth=f*.28,e.beginPath(),e.moveTo(c-f/2,u-f/2),e.lineTo(c+f/2,u-f/2),e.lineTo(c-f/2,u+f/2),e.lineTo(c+f/2,u+f/2),e.stroke()};l(20,-22,11),l(36,-36,15)}e.restore()}hose(e){let t=this.m[0].skeleton.bones.map(E=>E.name),n=52,s=(E,A,P)=>(P=Math.max(0,Math.min(1,(P-E)/(A-E))),P*P*(3-2*P)),r=-.874,a=.967,o=[[.093,.078,.082,.082,.078],[.06,.083,.088,.085,.08],[.02,.088,.094,.09,.084],[-.02,.09,.096,.091,.086],[-.06,.087,.094,.089,.086],[-.12,.08,.087,.084,.083],[-.18,.073,.081,.077,.081],[-.25,.065,.072,.069,.076],[-.31,.0625,.069,.066,.07],[-.37,.063,.07,.074,.05],[-.43,.066,.072,.082,.035],[-.5,.069,.072,.085,.027],[-.57,.067,.069,.086,.027],[-.64,.063,.066,.082,.029],[-.7,.063,.067,.079,.028],[-.755,.066,.07,.077,.027],[-.792,.061,.065,.0765,.027],[-.804,.0505,.0545,.076,.026],[-.86,.0495,.0535,.075,.025],[-.874,.043,.047,.075,.025]],l=512,c=1024,u=Fr.hose,f=u?u.F:new Float32Array(l*c),h=document.createElement("canvas"),d=document.createElement("canvas");h.width=d.width=l,h.height=d.height=c;let g=h.getContext("2d"),x=d.getContext("2d"),p=c*(.093+.8)/a,m=new be(e.jacke),_=m.r*.3+m.g*.59+m.b*.11,v=m.clone().multiplyScalar(_>.5?.8:.34),y=(...E)=>u||Sn(f,l,c,...E);for(let[E,A,P,U,B,L,I]of[[30,60,150,130,18,14,.8],[470,70,400,150,-16,14,.8],[250,120,150,210,20,15,.7],[20,430,130,470,16,12,.8],[500,440,390,486,-16,12,.8],[40,505,160,520,14,12,.7],[300,470,210,530,16,14,.9],[90,250,84,410,8,18,.6],[440,230,446,420,-8,18,.6],[200,560,190,760,10,18,.6],[350,570,356,780,-10,18,.6],[20,600,26,800,8,18,.5]])y(E,A,P,U,B,L,I*1.2),y(E,A+L*1.5,P,U+L*1.5,B,L*.9,-I);for(let[E,A]of[[846,0],[884,90],[920,30],[948,150]])for(let P=0;P<3;P++){let U=A+P*170;y(U,E,U+150,E+(P%2?16:-10),14,11,1.25),y(U,E+17,U+150,E+17+(P%2?16:-10),14,10,-1.1)}if(!u)for(let E=0;E<c;E++)for(let A=0;A<l;A++)E>p&&(f[E*l+A]=.3*Math.sin(A/l*Dt*46));let T=Du("#"+v.getHexString(),e.art,_>.5?"#8f7bff":"#8b7ae0",_>.5?"#ff8fbe":"#4fb9c6"),S=T.image;T.dispose();for(let E=0;E<4;E++)for(let A=0;A<8;A++)g.drawImage(S,E*128,A*128,128,128);g.fillStyle="#"+v.getHexString(),g.fillRect(0,p,l,c-p);for(let[E,A,P]of[["rgba(12,8,24,.6)",12,128],["#5fe3ea",5,128],["rgba(150,120,255,.95)",2.5,140]])g.fillStyle=E,g.fillRect(P-A/2,0,A,p);g.fillStyle="rgba(8,5,18,.35)",g.fillRect(0,p-2,l,4);let{map:w,nor:M}=Vn("hose",g,x,f,l,c),b=new Ge({map:w,normalMap:M,normalScale:new ue(.9,.9),roughness:.85,side:qe});for(let E of[1,-1]){let A=E>0?"L":"R",P=t.indexOf("Hips"),U=t.indexOf("UpperLeg"+A),B=t.indexOf("LowerLeg"+A),L=[],I=[],N=[],k=[],H=[],Y=[];for(let X=0;X<o.length-1;X++){let fe=X>15?2:5,ne=me=>o[Math.max(0,Math.min(o.length-1,me))];for(let me=0;me<fe;me++){let K=me/fe;Y.push(o[X].map((ae,re)=>X>15?ae+(o[X+1][re]-ae)*K:.5*(2*ae+(o[X+1][re]-ne(X-1)[re])*K+(2*ne(X-1)[re]-5*ae+4*o[X+1][re]-ne(X+2)[re])*K*K+(3*ae-ne(X-1)[re]-3*o[X+1][re]+ne(X+2)[re])*K*K*K)))}}Y.push(o[o.length-1]);for(let[X,fe,ne,me,K]of Y)for(let ae=0;ae<=n;ae++){let re=ae/n*Dt,Ie=1+s(-.3,-.45,X)*s(-.8,-.74,X)*.018*Math.sin(re*5+X*14)+s(-.62,-.72,X)*s(-.8,-.77,X)*.035*Math.sin(X*92+Math.sin(re*2));L.push(E*(me+Math.sin(re)*fe*Ie),X,K+Math.cos(re)*ne*Ie),I.push(ae/n,(X-r)/a);let Fe=s(.02,.16,X),Ue=s(-.25,-.4,X);k.push(P,U,B,0),H.push(Fe,(1-Fe)*(1-Ue),(1-Fe)*Ue,0)}for(let X=0;X<Y.length-1;X++)for(let fe=0;fe<n;fe++){let ne=X*(n+1)+fe,me=ne+n+1;E>0?N.push(ne,me,ne+1,me,me+1,ne+1):N.push(ne,ne+1,me,me,ne+1,me+1)}let J=new je;J.setAttribute("position",new Re(L,3)),J.setAttribute("uv",new Re(I,2)),J.setIndex(N),this.haut(J,b,k,H)}}hausschuhe(e){let t=this.m[0].skeleton.bones.map(a=>a.name),n=(a,o,l)=>(l=Math.max(0,Math.min(1,(l-a)/(o-a))),l*l*(3-2*l)),s=40,r=(a,o)=>new Ge({color:a,roughness:.95,side:qe,...o});for(let a of[1,-1]){let o=a>0?"L":"R",l=e.nass&&e.schuh||e.kSchuh||(a>0?"#63d9e4":"#ff8fbe"),c=a>0?"#ff8fbe":"#63d9e4",u=b=>a*(.074+.012*b),f=(b,E)=>{let A=[],P=[],U=[],B=[];for(let I of b)for(let N=0;N<=s;N++){let[k,H,Y]=I(N/s*Dt);A.push(k,H,Y);let J=n(-.84,-.895,H),X=n(.1,.16,Y)*n(-.86,-.93,H);U.push(t.indexOf("LowerLeg"+o),t.indexOf("Foot"+o),t.indexOf("Toe"+o),0),B.push(1-J,J*(1-X),J*X,0)}for(let I=0;I<b.length-1;I++)for(let N=0;N<s;N++){let k=I*(s+1)+N,H=k+s+1;P.push(k,H,k+1,H,H+1,k+1)}let L=new je;L.setAttribute("position",new Re(A,3)),L.setIndex(P),this.haut(L,E,U,B)},h=[[-.82,.035,.038,.0755,.025],[-.84,.036,.04,.0752,.024],[-.86,.037,.043,.0748,.023],[-.92,.038,.046,.074,.022]];e.nass||f(h.map(([b,E,A,P,U])=>B=>[a*P+Math.sin(B)*E,b,U+Math.cos(B)*A]),r("#241d3a"));let d=b=>Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(b-.62)/.38),2.5)))*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(.16-b)/.16),2.2))),g=(b,E,A=0)=>{let P=Math.max(.015,d(b)),U=(.066-.027*n(.2,.48,b)+.007*n(.5,.78,b))*P+A,B=(.043+.014*n(.15,.7,b))*P+A,L=Math.cos(E);return[u(b)+Math.sin(E)*B,-.949+(L<0?Math.max(-.041*Math.pow(P,.55)-A,L*U*1.25):L*U),-.046+.262*b+A*n(.7,1,b)]},x=[];for(let b=0;b<=48;b++){let E=b/48,A=E<.12?.12*(1-Math.cos(E/.12*1.5708)):E>.6?.6+.4*Math.sin((E-.6)/.4*1.5708):E;x.push(P=>g(A,P))}f(x,r(l));{let b=[];for(let E=0;E<=40;E++){let A=E/40,P=A<.12?.12*(1-Math.cos(A/.12*1.5708)):A>.6?.6+.4*Math.sin((A-.6)/.4*1.5708):A;b.push(U=>{let[B,,L]=g(P,U,.0035),I=Math.max(-1,Math.min(1,Math.cos(U)*2.2));return[B,-.981+I*.0125*Math.pow(Math.max(.001,d(P)),.6),L]})}f(b,r("#f6efff"))}let p=new Bt(.041,.0165,14,60).rotateX(Math.PI/2),m=p.attributes.position;for(let b=0;b<m.count;b++){let E=Math.atan2(m.getZ(b),m.getX(b)),A=1+.045*Math.sin(E*17+m.getY(b)*260)+.03*Math.sin(E*31);m.setXYZ(b,m.getX(b)*A,m.getY(b)*A,m.getZ(b)*A*1.12)}if(p.rotateX(.3),p.translate(a*.0745,-.891,.021),e.nass){p.dispose();let b=new Bt(.0385,.0068,12,48).rotateX(Math.PI/2);b.scale(1,1.3,1.14),b.rotateX(.24),b.translate(a*.0745,-.893,.021),this.fest(b,r("#2b2a5c",{roughness:.5}),"Foot"+o);for(let[E,A]of[[.5,"#fff8ef"],[.57,"#2b2a5c"],[.64,"#fff8ef"]]){let P=[];for(let U=0;U<=14;U++)P.push(new F(...g(E,-1.35+2.7*U/14,4e-4)));this.fest(new Xt(new Lt(P),24,.0036,8),r(A,{roughness:.5}),"Foot"+o)}continue}this.fest(p,r("#f6efff"),"Foot"+o);let _=(b,E,A)=>new F(...g(b,E,A)),v=r("#1c1530",{roughness:.4}),y=(b,E,A)=>this.fest(new Xt(new Lt(b),18,E,8),A,"Toe"+o);for(let b of[1,-1]){let E=_(.66,b*.72,-.004);for(let[A,P,U,B]of[[.017,.034,0,r(l)],[.0105,.022,.0055,r(c)]]){let L=new ti(A,P,24);L.translate(0,P/2-.004,0),L.scale(1,1,.55),L.rotateZ(-b*.42),L.translate(E.x,E.y,E.z+U),this.fest(L,B,"Toe"+o)}y([-1,-.5,0,.5,1].map(A=>_(.875+.022*(1-A*A),b*.62+A*.2,.0012)),.0019,v);for(let A of[-.1,.1])y([0,.5,1].map(P=>_(.955+A*.1,b*(.95+.3*P),.0012)),9e-4,v)}let T=new Wt(.0052,16,12),S=_(.958,0,.001);T.scale(1.25,.85,.8),T.translate(S.x,S.y,S.z),this.fest(T,r(c),"Toe"+o);let w=(b,E,A,P,U,B)=>{b.translate(u(.78)+E,A,P),this.fest(b,U,B+o)},M=r(c);for(let[b,E,A,P]of[[0,.098,.022,.019],[-.026,.132,.0085,.011],[-.0095,.146,.0085,.011],[.0095,.146,.0085,.011],[.026,.132,.0085,.011]]){let U=new Wt(1,20,12);U.scale(A,.003,P),w(U,b-.002*a,-.993,E,M,"Foot")}}}fest(e,t,n){let s=this.m[0].skeleton.bones.map(l=>l.name),r=e.attributes.position.count,a=[],o=[];for(let l=0;l<r;l++)a.push(s.indexOf(n),0,0,0),o.push(1,0,0,0);return this.haut(e,t,a,o)}};hp(Or);dp(Or);var pp=Math.PI*2,mp=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),fy=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Pt(n);return s.colorSpace=ft,s.anisotropy=4,s},oi=i=>new Ge({roughness:.8,...i});var gc=class{constructor(e){this.g=new ot,e.add(this.g);let t=.36,n=1.27,s=oi({color:"#ffe9c9",roughness:.5}),r=oi({map:fy(256,900,a=>{let o=a.createLinearGradient(0,0,0,900);o.addColorStop(0,"#7d5cff"),o.addColorStop(1,"#ff7ab8"),a.fillStyle=o,a.fillRect(0,0,256,900),a.globalAlpha=.55;for(let l=0;l<9;l++)for(let c=0;c<2;c++){let u=70+c*120,f=60+l*100+(c?45:0);a.fillStyle="#fff",a.beginPath();for(let h=0;h<10;h++){let d=h/10*pp-1.57,g=h%2?6:15;a.lineTo(u+Math.cos(d)*g,f+Math.sin(d)*g)}a.fill()}}),side:qe});this.p=[];for(let a=0;a<3;a++){let o=new ot,l=new nt(new Bi(t-.03,n-.08),r);l.position.y=n/2+.03,o.add(l);let c=(u,f,h,d)=>{let g=new nt(new Rn(u,f,.026),s);g.position.set(h,d,0),o.add(g)};c(.026,n+.03,-t/2+.013,n/2),c(.026,n+.03,t/2-.013,n/2),c(t,.03,0,n),c(t,.03,0,.09),o.traverse(u=>{u.castShadow=u.receiveShadow=!0}),this.g.add(o),this.p.push(o)}this.st=[],this.h=n,this.b=t,this.g.visible=!1}sachen(e){for(let[f]of this.st)f.removeFromParent(),f.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&(h.material.map&&h.material.map.dispose(),h.material.dispose())});let t=this.h,n=Nu(e),s=e&&e.f||{};e=n.basis;let r=e==="morgen",a=r?-.55:-.4,o=new On;o.moveTo(-.05,0),o.quadraticCurveTo(0,-.035,.05,0),o.lineTo(.12,-.02),o.bezierCurveTo(.2,-.07,.215,-.2,.205,-.29),o.lineTo(.145,-.29),o.lineTo(.122,-.13),o.lineTo(r?.165:.135,a),o.quadraticCurveTo(0,a-.03,r?-.165:-.135,a),o.lineTo(-.122,-.13),o.lineTo(-.145,-.29),o.lineTo(-.205,-.29),o.bezierCurveTo(-.215,-.2,-.2,-.07,-.12,-.02),o.closePath();let l=new Oi(o,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:14}),c;if(r){let f=Du(n.jacke,n.art);f.repeat.set(8,8),c=oi({map:f,roughness:.95})}else c=oi({color:n.jacke||"#eee6fb",roughness:e==="regen"?.4:.8});let u=new nt(l,c);if(this.st=[[u,2,[-.02,t+.022,.055],[0,0,.03],1]],!r){let f=new nt(new Rn(.012,.36,.004).translate(0,-.21,.021),oi({color:"#7d5cff"}));u.add(f)}if(r){let f=new On;f.moveTo(-.1,.01),f.bezierCurveTo(-.1,.055,.1,.055,.1,.01),f.bezierCurveTo(.1,-.05,.03,-.05,0,-.012),f.bezierCurveTo(-.03,-.05,-.1,-.05,-.1,.01);let h=new ot,d=new nt(new Oi(f,{depth:.012,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),oi({color:s.muetze||"#4a3d80",roughness:.85}));h.add(d);for(let g of[1,-1]){let x=new nt(new Bt(.018,.0035,8,20,Math.PI),oi({color:g>0?"#63e3ec":"#ff8fbe"}));x.rotation.z=Math.PI,x.position.set(g*.05,.008,.02),h.add(x)}this.st.push([h,2.45,[-.37,t+.03,.02],[0,0,.25],1])}if(e==="kalt"){let f=new ot,[h,d]=[s.muetze||"#ff5fa6","#ffffff"],g=new nt(new Wt(.085,24,14,0,pp,0,Math.PI/2),oi({color:h})),x=new nt(new Bt(.082,.022,10,32).rotateX(Math.PI/2),oi({color:d})),p=new nt(new Wt(.03,16,12).translate(0,.1,0),oi({color:d}));f.add(g,x,p),this.st.push([f,2.45,[-.37,t+.03,0],[0,0,.32],1])}if(r){let f=new On;f.moveTo(-.035,0),f.lineTo(.035,0),f.lineTo(.035,-.22),f.quadraticCurveTo(.13,-.235,.13,-.275),f.quadraticCurveTo(.12,-.31,.05,-.305),f.quadraticCurveTo(-.035,-.31,-.035,-.25),f.closePath();for(let[h,d,g,x]of[[2.95,.3,-.05,"#ff8fbe"],[3.15,.41,.09,"#63d9e4"]])this.st.push([new nt(new Oi(f,{depth:.012,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),oi({color:n.kSchuh||x,roughness:1})),h,[d,t+.02,.02],[0,-.3,g],.95])}for(let[f]of this.st)f.traverse(h=>{h.castShadow=h.receiveShadow=!0}),this.g.add(f),f.visible=!1}lauf(e){let t=mp(.35,1,e),n=mp(4.75,5.35,e),s=t*(1-n);this.g.visible=e>.35&&e<5.36;let r=f=>e>f?Math.sin((e-f)*26)*Math.exp(-(e-f)*6):0,a=r(1)*1.2+r(2.45)*.8+r(2.9)*.6+r(3.45)*1.1+r(3.85)*1.1;this.g.position.set(t<1?1.25*(1-t):-1.35*n,0,.4),this.g.rotation.z=a*.022;let o=.3+.9*(1-s),l=0,c=[];for(let f=0;f<3;f++){let h=(f%2?-1:1)*o;c.push(this.b*Math.cos(h))}l=-(c[0]+c[1]+c[2])/2;for(let f=0;f<3;f++){let h=(f%2?-1:1)*o;this.p[f].position.set(l+c[f]/2,0,0),this.p[f].rotation.y=h,l+=c[f]}for(let[f,h,d,g,x]of this.st){let p=(e-h)/.55;if(f.visible=p>0,p<=0)continue;let m=Math.min(1,p),_=m,v=1.18,y=p>1?Math.sin((p-1)*11)*Math.exp(-(p-1)*3.2):0,T=n>0?.6+.4*(1-n):1;f.position.set(d[0]*_*T,v+(d[1]-v)*_+1*m*(1-m)*1.9,-.42+(d[2]+.42)*Math.min(1,_*1.25)),f.rotation.set(g[0]+(1-m)*1.2+y*.12,g[1]+(1-m)*2.5,g[2]+(1-m)*2.2+y*.16),f.scale.setScalar(x*(.45+.55*Math.min(1,m*1.6)))}}};It.sleep={name:"Schlaf",len:6,f(i,e){Hn(e,i*.5,1.6),e.head=[15+1.2*te(i*_e/6),4,11],e.neck[0]=6,e.chest[0]+=4,e.blink=1,e.ear=[-9,-9]}};It.peek={name:"Reinschauen",len:5,f(i,e){Hn(e,i),e.head=[2,0,2*te(i*_e/2.5)],e.breit=.6,e.auf=.12,e.joy=oe(1.7,1.85,i)*(1-oe(2.7,2.85,i)),e.ear=[7*te(i*_e/1.25),7*te(i*_e/1.25+1)]}};It.dreh={name:"Drehen",len:1.9,f(i,e){let t=i/1.9,n=oe(0,.18,t)*(1-oe(.82,1,t));e.hip[1]=-.002+.02*Math.abs(te(t*_e*2))*n;for(let s of["L","R"]){let r=s=="L"?1:-1;e["h"+s]=[r*.13*n,.12*n,.05*n],e["e"+s]=[r,-.4,-.7],e["t"+s]=-r*20*n,e["w"+s]=[0,0,r*14*n],e["toe"+s]=14*n}e.head[2]=5*n,e.breit=.6,e.auf=.25,e.joy=n,e.ear=[8*n,8*n]}};It.spring={name:"Springen",len:1.5,f(i,e){let t=i/1.5,n=t>.24&&t<.74?te((t-.24)/.5*Math.PI):0,s=Math.exp(-(((t-.13)/.08)**2))+.9*Math.exp(-(((t-.82)/.06)**2));e.hip[1]=-.002-.065*s+.17*n,e.spine[0]=8*s-3*n,e.head[0]=-7*n+4*s;for(let r of["L","R"]){let a=r=="L"?1:-1;e["foot"+r]=[a*.02*n,.17*n,-.07*n],e["toe"+r]=34*n,e["h"+r]=[a*(.02+.08*n),.1+.36*n-.05*s,.08],e["e"+r]=[a,-1,-.2],e["t"+r]=-a*40*n,e["f"+r]=30}e.joy=oe(.2,.3,t),e.auf=.7*n+.2,e.breit=.4,e.hat=4*n-2*s,e.ear=[-10*s+13*n,-10*s+13*n]}};var $t=(i,e,t=1)=>{let n=te(i*_e/5.2),s=te(i*_e/3.7+1),r=te(i*_e/8.3);Hn(e,i,1.35),e.hipR=[0,3.5*r*t,0],e.chest[1]+=-6*r*t,e.head=[1.5*s,8*r,-3*n],e.fL=20+7*s,e.fR=20-7*n,e.hL=[-.045+.014*n,.014+.006*s,.035+.026*s],e.hR=[.045+.014*n,.014-.006*s,.035-.026*s],e.eL=[.75,0,-1],e.eR=[-.75,0,-1],e.tL=-14,e.tR=14,e.breit=.35,e.auf=.05,e.hat=.8*s,e.ear=[3*s,-3*n]},gp=new Set(["idle","listening","speaking","thinking","wave","sleep","peek","zwinker","klatsch","arm","arme","traurig","schlaf","kratz","kratzarm","gaehn","bow","streck"]),dy=(i,e,t,n,s)=>{let r=te(n*.83)+.6*te(n*1.37+1),a=te(n*.61+2)+.6*te(n*1.13),o=te(n*.97+4)+.5*te(n*1.71+3),l=Math.min(1,Math.abs(t)),c=Math.max(0,-e),u=Math.max(0,e),f=(p,m)=>p.map((_,v)=>_+m[v]*s);i.hip=f(i.hip,[.06*e+.008*r,-.016-.012*l,.01*a]),i.hipR=f(i.hipR,[2+1.6*a,-7*e+2*o,8.5*e+1*r]),i.spine=f(i.spine,[-3.5+2.4*r,4*e+1.6*a,-8.5*e-1.1*r]),i.chest=f(i.chest,[1.5-2.2*a,6*e+2.4*r,-5*e+1.6*o]),i.neck=f(i.neck,[1*o,0,2.4*e]),i.head=f(i.head,[1.2*o,-3*e+2*a,4.5*e+1.3*r]),i.shL+=(-4.5*e+1.4*a)*s,i.shR+=(4.5*e+1.4*o)*s,i.footL=f(i.footL,[.022+.03*c,.016*l*c+.004*c,.052*c-.012*u]),i.footR=f(i.footR,[-.022-.03*u,.016*l*u+.004*u,.052*u-.012*c]),i.toeL+=(9*c+9*l*c)*s,i.toeR+=(9*u+9*l*u)*s,i.ausL+=(7+13*c)*s,i.ausR+=(7+13*u)*s;let h=oe(.12,.62,i.hL[1]),d=oe(.12,.62,i.hR[1]),g=Math.max(0,i.hL[2]-.04),x=Math.max(0,i.hR[2]-.04);i.shL+=13*h,i.shR+=13*d,i.chest=[i.chest[0]-2*(h+d),i.chest[1]+34*(x-g),i.chest[2]+5*(h-d)],i.spine=[i.spine[0],i.spine[1]+16*(x-g),i.spine[2]+3.5*(h-d)]},xc={hip:[2.6,.85],hipR:[2.3,.8],spine:[1.9,.72],chest:[1.6,.66],neck:[1.7,.68],head:[1.9,.64],shL:[2.4,.7],shR:[2.4,.7],hL:[3.6,.68],hR:[3.4,.68],eL:[2.6,.8],eR:[2.6,.8],wL:[3,.6],wR:[3,.6],fL:[5,.8],fR:[5,.8],riL:[4,.85],riR:[4,.85],tL:[4,.8],tR:[4,.8]},Uu=class{constructor(){this.x=null,this.v={},this.h=1}weg(){this.x=null}lauf(e,t,n){if(this.h+=((n?1:0)-this.h)*Math.min(1,t*(n?9:3)),!this.x){this.x={};for(let a in xc)this.x[a]=Array.isArray(e[a])?[...e[a]]:e[a],this.v[a]=Array.isArray(e[a])?e[a].map(()=>0):0}let s=Math.max(1,Math.ceil(t*120)),r=t/s;for(let a in xc){let o=xc[a][0]*_e*(1+2.2*this.h),l=2*Math.min(1,xc[a][1]+.3*this.h)*o;if(Array.isArray(e[a])){let c=this.x[a],u=this.v[a],f=e[a];for(let h=0;h<c.length;h++)for(let d=0;d<s;d++)u[h]=(u[h]+o*o*(f[h]-c[h])*r)/(1+l*r),c[h]+=u[h]*r;e[a]=f.map((h,d)=>c[d]+(h-c[d])*this.h)}else{for(let c=0;c<s;c++)this.v[a]=(this.v[a]+o*o*(e[a]-this.x[a])*r)/(1+l*r),this.x[a]+=this.v[a]*r;e[a]=this.x[a]+(e[a]-this.x[a])*this.h}}return e}},rn=(i,e,t,n,s,r,a,o)=>{let l=e=="L"?1:-1,c="h"+e;i[c]=xn(i[c],[n[0]-l*.2533,n[1]-.9327,n[2]-.0044],t),i["ri"+e]=[...s,...r,t],i["f"+e]+=(a-i["f"+e])*t,o&&(i["e"+e]=xn(i["e"+e],o,t)),i["t"+e]*=1-t},Ws={steht:{s:[5,8],f:(i,e)=>$t(i,e)},schwingt:{s:[5,7],f(i,e){$t(i,e,.7);let t=te(i*_e/1.9),n=te(i*_e/1.9-.5);e.hL=[-.03+.075*t,.02+.03*t*t,.04+.13*t],e.hR=[.03+.075*t,.02+.03*t*t,.04-.13*t],e.chest[1]=11*n,e.chest[2]+=2.5*n,e.hipR[1]=-7*n,e.head[1]=-6*n,e.head[2]=-4*n,e.tL=-10-14*t,e.tR=10-14*t,e.joy=0,e.breit=.6,e.auf=.12}},huefte:{s:[5,8],f(i,e){$t(i,e,.6);let t=te(i*_e/3.7);e.head[2]=4+1.5*t,rn(e,"R",1,[-.178,1.088+.003*t,0],[.5,-.6,.62],[.9,.1,-.35],26,[-1.6,0,-.5]),e.breit=.5}},vorn:{s:[5,8],f(i,e){$t(i,e,.7);let t=te(i*_e/3.1),n=.955+.005*t;rn(e,"L",1,[.075+.008*t,n,.165],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.6]),rn(e,"R",1,[-.07+.008*t,n+.004,.195],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.6]),e.chest[1]=4*t,e.head[2]+=3*t}},haare:{s:[3.6,3.6],f(i,e){$t(i,e,.6);let t=oe(0,.8,i)*(1-oe(2.7,3.5,i)),n=oe(1,2.4,i);rn(e,"R",t,[-.155,1.35-.045*n,.135],[.55,.55-.5*n,.35],[.75,-.1,-.6],30+12*n,[-1,-.8,-.2]),e.head=[e.head[0]+3*t,e.head[1]-7*t,e.head[2]-6*t],e.joy=0,e.breit=.35+.35*t}},streckt:{s:[4.2,4.2],f(i,e){$t(i,e,.5);let t=oe(0,1.2,i)*(1-oe(2.7,3.9,i)),n=te(i*_e*2)*.004*t;e.hL=xn(e.hL,[-.12+n,.6,.02],t),e.hR=xn(e.hR,[.12+n,.6,.02],t),e.eL=xn(e.eL,[1,.1,-.5],t),e.eR=xn(e.eR,[-1,.1,-.5],t),e.tL=-14-30*t,e.tR=14+30*t,e.chest[0]-=7*t,e.spine[0]-=4*t,e.head[0]-=6*t,e.hip[1]+=.018*t,e.toeL=e.toeR=16*t,e.footL=e.footR=[0,.02*t,0],e.blink=oe(.7,1.1,i)*(1-oe(2.6,2.9,i)),e.auf=.05+.3*t,e.rund=.5*t,e.ear=[-7*t,-7*t]}}};Object.assign(Ws,{kratzkopf:{s:[3.8,3.8],f(i,e){$t(i,e,.5);let t=oe(.1,.9,i)*(1-oe(2.8,3.6,i)),n=t*oe(.8,1,i)*(1-oe(2.6,2.8,i))*te(i*_e*3.6);rn(e,"R",t,[-.185,1.475+.009*n,.045],[.55,.82,-.05],[.85,-.5,-.1],34+16*n,[-1,-.25,-.1]),e.head=[e.head[0]+5*t,e.head[1]+5*t,e.head[2]-9*t+.8*n],e.ear=[2,-9*t+3*n],e.blink=.25*t}},kratzarm:{s:[3.8,3.8],f(i,e){$t(i,e,.6);let t=oe(.1,.9,i)*(1-oe(2.8,3.6,i)),n=t*oe(.8,1,i)*(1-oe(2.6,2.8,i))*te(i*_e*3.2);rn(e,"L",t,[.085,1.03,.265],[-.75,-.25,.5],[-.8,-.1,-.4],20,[1,-.1,-.7]),rn(e,"R",t,[-.035+.014*n,1.105+.008*n,.285],[.93,-.05,.05],[0,-.75,-.6],30+14*n,[-1,-.45,-.2]),e.head=[e.head[0]+9*t,e.head[1]+13*t,e.head[2]+3*t]}},nacken:{s:[4,4],f(i,e){$t(i,e,.5);let t=oe(.1,1,i)*(1-oe(3,3.8,i)),n=t*te(i*_e*1.4);rn(e,"L",t,[.185,1.39+.01*n,.03],[-.72,.35,-.6],[-.55,-.1,.8],24+8*n,[1,-.45,-.25]),e.head=[e.head[0]+7*t,e.head[1]-7*t,e.head[2]-8*t+1.5*n],e.shL+=5*t,e.breit=.5}},gaehnt:{s:[4.2,4.2],f(i,e){$t(i,e,.4);let t=oe(.3,1.3,i)*(1-oe(2.9,3.7,i)),n=oe(.5,1.3,i)*(1-oe(2.5,3.1,i));rn(e,"R",t,[-.075,1.36,.175],[.62,.78,.05],[.1,0,-1],14,[-.9,-.9,-.1]),e.head=[e.head[0]-5*n,e.head[1],e.head[2]+4*t],e.chest[0]-=3*n,e.shL+=5*n,e.shR+=5*n,e.auf=n,e.rund=.7*n,e.breit=0,e.blink=oe(.6,1.1,i)*(1-oe(2.9,3.3,i)),e.ear=[-10*n,-10*n]}},rock:{s:[3.4,3.4],f(i,e){$t(i,e,.4);let t=oe(0,.7,i)*(1-oe(2.5,3.3,i)),n=i*1.1%1,s=.03-.07*oe(0,.7,n)+.07*oe(.75,1,n);for(let r of["L","R"]){let a=r=="L"?1:-1;rn(e,r,t,[a*.165,1+s,.115],[-a*.05,-1,.18],[-a*.55,0,-.8],8,[a,-.1,-.7])}e.head=[e.head[0]+13*t,e.head[1]*(1-t),e.head[2]],e.spine[0]=4*t,e.chest[0]+=3*t}}});It.listening={name:"Zuhoeren",len:16,f(i,e){let t=te(i*_e/8),n=te(i*_e/4),s=te(i*_e/3.2+1),r=oe(5,6.2,i)*(1-oe(12.5,13.7,i));$t(i*1,e,.75),rn(e,"L",r,[.08,.945+.003*n,.18],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.5]),rn(e,"R",r,[-.075,.949+.003*n,.212],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.5]),e.chest[0]+=2.5,e.head=[2+1.4*s,-3+4*t,7*Math.cos(i*_e/16)+1.4*n],e.breit=.35,e.auf=0,e.ear=[7+4*s,7+4*n]}};It.speaking={name:"Reden",len:12,f(i,e){let t=te(i*_e/2.4),n=te(i*_e/3+.6),s=te(i*_e/6),r=te(i*_e/1.5),a=(u,f)=>oe(u,u+.8,i)*(1-oe(f-.9,f,i)),o=Math.max(a(.2,5.2),a(8.6,11.9)),l=Math.max(a(3.6,8.8),a(9.4,11.9)*.8);$t(i,e,.6),rn(e,"R",o,[-.2-.03*t,1.115+.035*n,.185],[-.12+.25*t,.22+.15*n,.95],[.45,.85,.1],20+10*t,[-1,-.6,-.6]),rn(e,"L",l,[.2+.03*n,1.105+.035*t,.18],[.12-.25*n,.22+.15*t,.95],[-.45,.85,.1],20+10*n,[1,-.6,-.6]),e.head=[2.5*r+1,6*s+2*n,3.5*t],e.chest[1]=5*s+2*n,e.hipR[1]=-2.5*s;let c=Math.max(0,.55*te(i*_e*2.5)+.35*te(i*_e*4.25+1)+.12);e.auf=c*.85,e.breit=Math.max(0,.45*te(i*_e*1.75)),e.rund=Math.max(0,.4*te(i*_e*1.25+2))}};It.bow={name:"Verbeugen",len:3.2,f(i,e){let t=oe(.25,1,i)*(1-oe(1.9,2.8,i));e.hipR[0]=10*t,e.hip=[0,-.002-.004*t,-.035*t],e.spine[0]=13*t,e.chest[0]=11*t,e.neck[0]=5*t,e.head[0]=9*t,rn(e,"L",t,[.075,.985,.15],[-.85,-.5,.12],[-.1,.1,-1],20,[1,-.2,-.7]),rn(e,"R",t,[-.07,.99,.18],[.85,-.5,.08],[.1,.1,-1],22,[-1,-.2,-.7]),e.blink=oe(.7,.95,i)*(1-oe(1.9,2.1,i)),e.breit=.35}};It.thinking={name:"Denken",len:4,f(i,e){let t=te(i*_e/4),n=te(i*_e/2);Hn(e,i*.75),e.head=[-5+t,11+2*t,-6],e.hL=[-.04,.015,.04],e.eL=[.75,0,-1],e.tL=-14,e.fL=24,rn(e,"R",1,[-.105,1.315+.004*n,.165],[.42,.86,.12],[.35,-.1,-.9],58+8*n,[-1,-.8,-.1]),e.ear=[4*n,-6]}};var xn=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),xp=["steht","steht","schwingt","schwingt","huefte","vorn","haare","streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"].filter(i=>i!=="kratzarm"),_p=["streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"],Yt=(i,e,t,n)=>oe(0,e,i)*(1-oe(t,n,i)),gs=["L","R"];Object.assign(It,{bein:{len:3.6,f(i,e){$t(i,e,.2);let t=Yt(i,.8,2.7,3.5),n=te(i*_e/.9)*t;e.hip[0]=.045*t,e.hip[1]-=.006*t,e.hipR=[0,0,-4*t],e.spine[2]=4*t,e.footR=[.02*t,(.4+.03*n)*t,(.2+.05*n)*t],e.toeR=26*t;for(let s of gs){let r=s=="L"?1:-1;e["h"+s]=xn(e["h"+s],[r*.17,.26+.02*n*r,.06],t),e["e"+s]=[r,-.5,-.6],e["t"+s]=-r*20}e.head[2]=-5*t,e.breit=.6,e.auf=.2,e.joy=t*oe(1,1.1,i)}},hocke:{len:7,raum:i=>({yaw:.72*Yt(i,.8,6.1,6.9)}),f(i,e){$t(i,e,.15);let t=Yt(i,.9,6,6.9);e.hip[1]=-.002-.47*t,e.hip[2]=-.1*t,e.hipR=[14*t,0,0],e.spine[0]=13*t,e.chest[0]+=9*t,e.neck[0]-=10*t,e.head[0]=-15*t+2*te(i*_e/3),e.head[2]=6*t,e.toeL=e.toeR=20*t,e.footL=e.footR=[0,.022*t,0],e.hL=xn(e.hL,[-.17,.02,.33],t),e.hR=xn(e.hR,[.17,.03,.35],t),e.eL=[1,-.3,-.5],e.eR=[-1,-.3,-.5],e.tL=-30*t,e.tR=30*t,e.fL=e.fR=24,e.breit=.6,e.auf=.1}},handstand:{len:6.2,raum(i){let e=oe(.75,1.7,i),t=oe(4.55,5.5,i),n=Yt(i-1.6,.4,2.7,3.1);return{rz:Math.PI*(e+t)+n*(.045*te(i*3.4)+.025*te(i*5.3)),yaw:.32*Yt(i,.7,4.7,5.8),hand:Yt(i-1.1,.5,3.45,3.9)}},f(i,e){let t=Math.exp(-(((i-.45)/.24)**2)),n=Yt(i-.35,.75,4.55,5.2),s=Yt(i-1.9,.5,2.2,2.6),r=oe(.8,1.35,i)*(1-oe(1.55,2.15,i)),a=oe(4.3,4.75,i)*(1-oe(4.95,5.6,i)),o=te(i*3.4+.6),l=te(i*5.3);e.hip[1]=-.002-.05*t,e.hipR=[0,0,-5*s*o],e.spine=[9*t-5*n,0,4*s*o],e.chest=[-6*n,0,3*s*l],e.head=[-20*n+3*o*s,6*s*l,4*s*o],e.shL=e.shR=12*n;for(let c of gs){let u=c=="L"?1:-1;e["h"+c]=xn([u*.02,.02,.03],[u*-.05,1.03-.012*s*(1+l),.03],n),e["e"+c]=[u,0,-.4],e["t"+c]=0,e["f"+c]=16-14*n,e["toe"+c]=34*n}e.footL=[.3*r+.05*s*o+.34*a,.06*r+.09*a+.01*s,-.03*s],e.footR=[-.34*r-.03*s-.02*s*l-.24*a,.1*r+.05*a+(.17+.05*o)*s,-(.17+.05*l)*s],e.flach=Yt(i-.95,.55,3.7,4.1),e.joy=oe(2.6,2.75,i)*(1-oe(4.1,4.3,i)),e.breit=.6,e.auf=.35*n}},rad:{len:2,raum:i=>({rz:_e*oe(.4,1.6,i)}),f(i,e){let t=Yt(i,.4,1.55,1.95);for(let n of gs){let s=n=="L"?1:-1;e["h"+n]=[s*.12*t,.88*t,.03*t],e["e"+n]=[s,0,-.4],e["foot"+n]=[s*.4*t*t,.13*t*t,-.03*t],e["toe"+n]=30*t}e.flach=t*Yt(i-.6,.2,.6,.8),e.joy=t,e.auf=.6*t,e.breit=.3}},salto:{len:1.9,raum(i){let e=(i-.45)/.85,t=e>0&&e<1?te(e*Math.PI):0;return{yaw:1.25*Yt(i,.42,1.35,1.85),rx:-_e*oe(.45,1.3,i),y:.42*t}},f(i,e){let t=Math.exp(-(((i-.28)/.15)**2))+.9*Math.exp(-(((i-1.42)/.13)**2)),n=Yt(i-.45,.18,.55,.85);e.hip[1]=-.002-.1*t,e.spine[0]=12*t+16*n;for(let s of gs){let r=s=="L"?1:-1;e["foot"+s]=[0,.36*n,.1*n],e["toe"+s]=30*n,e["h"+s]=[r*(-.02+.04*t),.1+.25*oe(.2,.45,i)*(1-oe(1.2,1.6,i)),.16],e["e"+s]=[r,-.6,-.4]}e.joy=oe(.5,.6,i),e.auf=.7*n+.2,e.breit=.4}},arme:{len:3.4,f(i,e){$t(i,e,.4);let t=Yt(i,.6,2.6,3.3),n=te(i*_e/.8)*t;for(let s of gs){let r=s=="L"?1:-1;e["h"+s]=xn(e["h"+s],[r*(.05+.03*n*r),.86,.05],t),e["e"+s]=xn(e["e"+s],[r,0,-.4],t),e["t"+s]=-r*30*t}e.joy=t,e.auf=.6*t,e.breit=.35,e.chest[0]-=4*t,e.ear=[6*n,-6*n]}},arm:{len:3.2,f(i,e){$t(i,e,.4);let t=Yt(i,.6,2.4,3.1);e.hR=xn(e.hR,[.02,.86,.05],t),e.eR=xn(e.eR,[-1,0,-.4],t),e.tR=14+16*t,e.spine[2]+=4*t,e.head[2]-=5*t,e.breit=.6,e.auf=.2}},klatsch:{len:2.6,f(i,e){$t(i,e,.5);let t=Yt(i,.4,2.1,2.55),n=.5+.5*Math.cos(i*_e/.36);for(let s of gs){let r=s=="L"?1:-1;rn(e,s,t,[r*(.032+.085*n),1.17+(r>0?.01:0),.215],[-r*.12,.72,.62],[-r,-.1*r,0],6,[r,-.6,-.5])}e.joy=t,e.auf=.5*t,e.breit=.5}},zwinker:{len:2,f(i,e){$t(i,e,.6);let t=Yt(i,.35,1.35,1.8);e.zwink=Yt(i-.45,.1,.65,.8),e.head[2]=10*t,e.head[1]=-6*t,e.breit=.85,e.auf=.15*t,e.hR=xn(e.hR,[.1,.4,.15],t),e.eR=xn(e.eR,[-1,-.9,-.2],t),e.tR=14+66*t,e.fR=20+20*t}},lauf:{len:4.8,f(i,e){let t=Yt(i,.4,4.2,4.75),n=te(i*_e/.8),s=Math.cos(i*_e/.8);Hn(e,i,1.2),e.hip=[.016*n*t,-.008+.014*Math.abs(s)*t,0],e.hipR=[0,5*n*t,-2*n*t],e.chest[1]=-8*n*t,e.head[1]=3*n*t;for(let r of gs){let a=r=="L"?1:-1,o=Math.max(0,a*n);e["foot"+r]=[0,.13*o*t,a*s*.1*t],e["toe"+r]=26*Math.max(0,a*s)*t,e["h"+r]=[-a*.04,.03+.07*Math.max(0,-a*n)*t,.03-a*s*.15*t],e["e"+r]=[a*.6,0,-1],e["f"+r]=40}e.breit=.6,e.auf=.15}},streck:{len:3.9,f(i,e){Ws.streckt.f(i,e)}},traurig:{len:4,f(i,e){let t=Yt(i,.7,3.3,3.95);Hn(e,i,1.3),e.head=[13*t,5*te(i*_e/2.6)*t,7*t],e.neck[0]+=5*t,e.chest[0]+=5*t,e.shL=e.shR=-5*t,e.hL=[-.03,0,.04],e.hR=[.03,0,.04],e.ear=[-17*t,-17*t],e.blink=.45*t,e.rund=.5*t,e.auf=.2*t,e.hat=-1*t}},kratz:{len:3.8,f(i,e){Ws.kratzkopf.f(i,e)}},kratzarm:{len:3.8,f(i,e){Ws.kratzarm.f(i,e)}},gaehn:{len:4.2,f(i,e){Ws.gaehnt.f(i,e)}},schlaf:{len:7,f(i,e){let t=Yt(i,1,6,6.9),n=hs();It.sleep.f(i%It.sleep.len,n);let s=hs();$t(i,s,.4),Object.assign(e,Wa(s,n,t))}}});It.tanz={len:1e9,f(){}};It.sitzt={len:6,f(i,e){Hn(e,i);let t=te(i*_e/3),n=te(i*_e/6);e.hip=[0,-.03,0],e.footL=[.02,.43+.02*t,.34+.05*t],e.footR=[-.02,.43-.02*t,.34-.05*t],e.toeL=10,e.toeR=10,e.chest[0]+=2,e.head=[3+2*n,10*n,5*n],e.hL=[.02,.06,-.02],e.hR=[-.02,.06,-.02],e.eL=[1,0,-.6],e.eR=[-1,0,-.6],e.ear=[5*t,5*t],e.breit=.4}};var Mp={wave:1,bow:1,joy:2,dreh:1,spring:1};for(let i of["bein","hocke","handstand","rad","salto","arme","arm","klatsch","zwinker","lauf","streck","traurig","schlaf","kratz","kratzarm","gaehn"])Mp[i]=1;var py=["spring","joy","handstand","rad","salto","arme","streck"],yp={nick:[1.1,(i,e)=>{e[0]+=11*te(i*_e*2)*te(i*Math.PI)+2}],schuettel:[1.3,(i,e)=>{e[1]+=17*te(i*_e*2.5)*te(i*Math.PI)}],schief:[2.2,(i,e)=>{let t=oe(0,.2,i)*(1-oe(.75,1,i));e[2]+=13*t,e[0]-=2*t}],umher:[3.2,(i,e)=>{e[1]+=24*te(i*_e)*te(i*Math.PI),e[0]-=3*te(i*Math.PI)}],mhm:[.8,(i,e)=>{e[0]+=6*te(i*Math.PI)}]};var my={listening:"#ff5fa6",thinking:"#9d6bff",speaking:"#38dce8"},_c={ganz:{h:2.12,y:.7},buehne:{h:2.25,y:.79},oben:{h:.8,y:1.37},rechts:{h:.8,y:1.4,von:[1.45,.1,.35],nach:[.93,.24,.58],blick:-10},links:{h:.8,y:1.4,von:[-1.45,.1,-.35],nach:[-.93,.24,-.58],blick:10}};function gy(i){i.traverse(e=>{if(!e.isSkinnedMesh||!e.geometry.index)return;let t=e.geometry,n=t.attributes.skinIndex,s=t.attributes.skinWeight,r=t.attributes.position,a=e.skeleton.bones.map(v=>{let y=v.name.replace(/\W/g,"").match(/^(?:LowerLeg|Foot|Toe)(L|R)/);return y?y[1]:""}),o=r.count,l=new Int8Array(o),c=new F,u=[0,0],f=0,h=0,d=new Float32Array(o);for(let v=0;v<o;v++)c.fromBufferAttribute(r,v).applyMatrix4(e.bindMatrix),d[v]=c.x;let g=[0,0],x=[0,0];for(let v=0;v<o;v++){u[0]=u[1]=0;for(let T=0;T<4;T++){let S=a[n.getComponent(v,T)];S&&(u[S==="L"?0:1]+=s.getComponent(v,T))}if(u[0]+u[1]<.5)continue;let y=u[0]>u[1]?0:1;g[y]+=d[v],x[y]++,l[v]=y?-1:1}if(!x[0]||!x[1])return;f=(g[0]/x[0]+g[1]/x[1])/2;let p=g[0]/x[0]>f;for(let v=0;v<o;v++){if(!l[v])continue;let y=d[v]>f===p;l[v]=y?1:-1;let T=0,S=[0,0,0,0];for(let w=0;w<4;w++){let M=a[n.getComponent(v,w)];S[w]=M&&M==="L"!==y?0:s.getComponent(v,w),T+=S[w]}if(T>.02)for(let w=0;w<4;w++)s.setComponent(v,w,S[w]/T)}let m=t.index,_=[];for(let v=0;v<m.count;v+=3){let y=m.getX(v),T=m.getX(v+1),S=m.getX(v+2),w=[l[y],l[T],l[S]];w.includes(1)&&w.includes(-1)||_.push(y,T,S)}_.length<m.count&&(t.setIndex(_),s.needsUpdate=!0)})}var vp=i=>typeof i=="string"?i:!i.basis&&!i.muster&&!Object.values(i.f||{}).some(Boolean)?"":JSON.stringify([i.basis||"",i.muster||"",Object.entries(i.f||{}).filter(e=>e[1]).sort()]),Fu=class{static kid(e){return vp(e||"")}constructor(e){this.c=e,this.art="idle",this.grund="idle",this.alt=null,this.t=0,this.k=1,this.rest=0,this.uhr=0,this.last=hs(),this.look=[0,0],this.blick=[0,0],this.naechst=2,this.bl=0,this.wob=0,this.da=0,this.ziel=0,this.pegel=0,this.farbe=new be("#c9a4ff"),this.dreh=0,this.W=this.H=0,this.s="ganz",this.guete=0,this.hand=this.schwung=this.los=0,this.fasst=!1,this.mittel=16,this.nr=0}async laden(e){let t=this.ren=new ec({canvas:this.c,antialias:!0,alpha:!0,powerPreference:"low-power"});t.setClearColor(0,0),t.shadowMap.enabled=!0,t.shadowMap.type=ol;let n=this.scene=new Rs,s=new Lr(t);n.environment=s.fromScene(new ac,.04).texture,n.environmentIntensity=.42;let r=new is(16774382,1.05);r.position.set(.9,3.2,3),r.castShadow=!0,r.shadow.mapSize.set(768,768),t.shadowMap.autoUpdate=!1,Object.assign(r.shadow.camera,{left:-1.4,right:1.4,top:1.6,bottom:-1.6,near:.5,far:9}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.target.position.y=.8;let a=new is(12558591,1.2);a.position.set(-1.5,2,-3),this.lichter=[r,a].map(p=>[p,p.position.x,p.position.y,p.position.z]),n.add(r,r.target,a,new Sa(16777215,13218032,.55));let o=atob(e),l=new Uint8Array(o.length);for(let p=0;p<o.length;p++)l[p]=o.charCodeAt(p);let c=()=>new Promise(p=>setTimeout(p,30));await c();let u=new ic;u.register(p=>(p.textureLoader=new Us(p.options.manager),{name:"LUMI_BILDER"}));let f=await u.parseAsync(l.buffer,"");f.scene.traverse(p=>{if(!p.isMesh)return;let m=!!p.morphTargetDictionary,_=p.material;p.castShadow=p.receiveShadow=!m,_.metalness=Math.min(_.metalness,.35),_.side=qe;for(let v of[_.map,_.normalMap])v&&(v.anisotropy=4)});try{gy(f.scene)}catch(p){console.warn("Schuhe:",p.message)}this.fig=new lc(f.scene),this.root=new ot,this.root.add(f.scene),n.add(this.root),this.anl=new cc(this.fig),this.kl=new Or(this.root,this.fig),this.kl.setze(this.kd||""),this.wunsch&&(this.anl.setze(this.wunsch),this.anl.faerben(this.kd&&this.kd.f));let h=document.createElement("canvas");h.width=h.height=128;let d=h.getContext("2d"),g=d.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,"rgba(255,255,255,.55)"),g.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=g,d.fillRect(0,0,128,128),this.ringM=new An({color:13214975,transparent:!0}),this.ring=new nt(new _a(.33,.355,72).rotateX(-Math.PI/2),this.ringM),this.ring.position.y=.003,this.scheinM=new An({map:new Pt(h),transparent:!0,depthWrite:!1}),this.schein=new nt(new Bi(1.1,1.1).rotateX(-Math.PI/2),this.scheinM),this.schein.position.y=.001,n.add(this.ring,this.schein),this.cam=new Kt(24,1,.05,60),this.groesse();let x=new Set;f.scene.traverse(p=>{if(p.isMesh)for(let m of["map","normalMap","metalnessMap","roughnessMap"])p.material[m]&&x.add(p.material[m])});for(let p of x)t.initTexture(p),await c();return t.compileAsync&&await t.compileAsync(n,this.cam),t.shadowMap.needsUpdate=!0,this.zeichnen(.016),await c(),this}sicht(e){e=_c[e]?e:"ganz",e!==this.s&&(this.vorn(!0),this.raum=null,this.dreh=0,this.alt=null,this.nach&&this.nach.weg(),this.k=1,this.fig&&this.fig.reset()),this.s=e,this.W=0}groesse(){let e=this.c.clientWidth,t=this.c.clientHeight;if(!e||!t)return!1;if(e===this.W&&t===this.H)return!0;this.W=e,this.H=t;let n=this.mass();return this.ren.setPixelRatio(Math.min(window.devicePixelRatio||1,[2.6,2.2,1.8][this.guete])),this.ren.setSize(e,t,!1),this.cam.aspect=e/t,this.cz||(this.cam.rotation.set(0,0,0),this.cam.position.set(0,n.y,n.h/2/Math.tan(12*Math.PI/180))),this.cam.updateProjectionMatrix(),!0}takt(e){e>120||(this.mittel+=(e-this.mittel)*.04,this.zahl=(this.zahl||0)+1,this.mittel>29&&this.guete<2&&this.zahl>120?(this.guete++,this.runter=(this.runter||0)+1,this.mittel=16,this.zahl=0,this.W=0):this.mittel<18.5&&this.guete>0&&this.runter<3&&this.zahl>600&&(this.guete--,this.mittel=16,this.zahl=0,this.W=0))}zustand(e){It[e]||(e="idle");let t=Mp[e];!t&&(this.grund=e,this.art===e&&!this.rest)||(this.alt=this.last,this.k=0,this.art=e,this.t=0,this.ruheBis=0,this.rest=t?t*It[e].len:0)}wechsel(e){let[t,n]=Ws[e].s;this.ruhe=e,this.ruheAb=this.t,this.ruheBis=this.t+t+Math.random()*(n-t),this.alt=this.last,this.k=0}kopf(e){yp[e]&&(this.kopfart=e,this.kt=0)}fassen(e){this.fasst=e,this.los=0,e&&(this.schwung=0)}drehe(e,t){this.hand+=e,t>0&&(this.schwung+=(e/t-this.schwung)*.4),this.hand||(this.hand=1e-6)}ansicht(){if(!this.cz){let e=this.mass();this.cz={az:0,el:0,h:e.h,x:0,y:e.y,z:0},this.ci={...this.cz},this.cv=0}return this.heim=!1,this.cz}get freieSicht(){return!!this.cz&&!this.heim}umkreisen(e,t,n){let s=this.ansicht();s.az-=e,s.el+=t,this.grenze(s),n>0&&(this.cv+=(-e/n-this.cv)*.4)}grenze(e){let t=oe(1.5,1,e.h),n=oe(1.2,.5,e.y);e.el=Math.max(-.35-.6*oe(.45,.25,e.y),Math.min(1.45-.45*t*n,e.el))}auslauf(e){e||(this.cv=0),this.cl=e}naeher(e,t,n,s,r){let a=this.ansicht(),o=Math.max(.2,Math.min(2.9,a.h/e)),l=-t*a.h+s*(a.h-o),c=n*a.h-r*(a.h-o),u=a.az,f=a.el;a.h=o,a.x+=l*Math.cos(u)-c*te(f)*te(u),a.z+=-l*te(u)-c*te(f)*Math.cos(u),a.y+=c*Math.cos(f);let h=(d,g,x)=>Math.max(g,Math.min(x,d));a.x=h(a.x,-.6,.6),a.z=h(a.z,-.6,.6),a.y=h(a.y,-.05,1.85),this.grenze(a)}stelle(e){let t={kopf:[1.44,.66,0],oben:[1.1,.74,0],beine:[.5,.95,0],schuhe:[.13,.46,.2]}[e];if(!t)return;let n=this.ansicht();Object.assign(n,{x:0,z:0,y:t[0],h:t[1],el:t[2]}),this.cv=0}vorn(e){if(this.hand=this.schwung=0,!this.cz)return;if(this.cv=0,e){this.cz=this.ci=null,this.heim=!1,this.W=0,this.versatz=0,this.cam&&(this.cam.fov=24,this.cam.clearViewOffset()),this.licht(0);return}let t=this.mass(),n=Math.round(this.ci.az/_e)*_e;Object.assign(this.cz,{az:n,el:0,h:t.h,x:0,y:t.y,z:0}),this.heim=!0}licht(e){if(!(!this.lichter||this.la===e)){this.la=e;for(let[t,n,s,r]of this.lichter)t.position.set(n*Math.cos(e)+r*te(e),s,r*Math.cos(e)-n*te(e))}}kamera(e){let t=this.cz,n=this.ci;if(!t)return;this.cl&&!this.heim&&Math.abs(this.cv)>.02&&(t.az+=this.cv*e,this.cv*=Math.exp(-e*3.2));let s=1-Math.exp(-e*(this.heim?7:13)),r=0;for(let l in t){let c=t[l]-n[l];n[l]+=c*s,r=Math.max(r,Math.abs(c))}if(this.heim&&r<.002){this.vorn(!0),this.groesse(),this.cam.rotation.set(0,0,0);return}let a=Math.max(1.95,n.h/2/Math.tan(12*Math.PI/180)),o=Math.cos(n.el);this.cam.fov=360/Math.PI*Math.atan(n.h/2/a),this.versatz=.11*oe(1.5,1,n.h),this.cam.setViewOffset(this.W,this.H,this.versatz*this.W,0,this.W,this.H),this.cam.position.set(n.x+a*o*te(n.az),n.y+a*te(n.el),n.z+a*o*Math.cos(n.az)),this.cam.lookAt(n.x,n.y,n.z),this.licht(n.az)}mass(){let e=_c[this.s],t=this.um?this.um.schmuck==="regen"||this.um.alt==="regen":this.anl&&this.anl.n==="regen";if(this.s==="oben"&&t)return{h:1.26,y:1.53};if(!this.weit&&t&&!e.nach)return{...e,h:e.h*1.3,y:e.y+.19};if(this.weit)return{...e,h:e.h*this.weit,y:e.y+(this.weit-1)*.62};if(!this.anl||!this.anl.kopf)return e;let n=this.s==="ganz"||this.s==="buehne";return{...e,h:e.h*(n?1.09:1.25),y:e.y+(n?.05:.062)}}anlass(e){this.wunsch=e||"",this.anl&&(this.anl.setze(this.wunsch),this.anl.faerben(this.kd&&this.kd.f)),this.W=0}kleid(e){e=e||"";let t=vp(e);t!==(this.kn||"")&&(this.kn=t,this.kd=e,this.kb=typeof e=="string"?e:e.basis||"",this.fig&&(this.kl.setze(e),this.anl.faerben(e.f)))}umziehen(e,t,n){return this.um?!1:(this.um={t:0,kleid:e,schmuck:t,fertig:n,s:0,alt:this.kb||""},this.W=0,this.wa||(this.wa=new gc(this.scene)),this.wa.sachen(this.kd||""),!0)}umzug(e){let t=this.um;if(!t)return;t.t+=e;let n=(s,r,a)=>{t.s===s&&t.t>=r&&(t.s++,a())};n(0,1,()=>this.zustand("arme")),n(1,2,()=>{this.kleid(t.kleid),this.anlass(t.schmuck)}),n(2,3,()=>this.zustand("idle")),n(3,5.15,()=>this.zustand("joy")),this.wa.lauf(t.t),this.fern=0,t.t>5.5&&(this.um=null,this.W=0,t.fertig&&t.fertig())}schirmbild(){let e=this.anl&&this.anl.hand;if(!e||!e.visible||!e.userData.schraeg)return[];let t=e.children[2];if(!t)return[];t.updateWorldMatrix(!0,!1);let n=t.geometry.attributes.position,s=new F,r=[],a=65;for(let o=0;o<n.count;o+=2){s.fromBufferAttribute(n,o).applyMatrix4(t.matrixWorld);let l=s.z;s.project(this.cam),r.push([(s.x+1)/2,(1-s.y)/2,o>=n.count-a?1:0,l])}return r}prost(){this.anl&&this.anl.anstossen()}wirbel(e){this.fasst||(this.schwung=e*13.82,this.hand=(this.hand||0)+e*1e-4,this.los=0)}tanzWeiter(e){this.art==="tanz"&&this.tz&&this.tz.weiter(e)}streicheln(){this.zustand("joy")}hut(){this.wob=1}teil(e,t){let n=this.mass(),s=n.nach||[0,0,0],r=n.y+(.5-t)*n.h,a=Math.abs((e-.5)*n.h*this.W/this.H-s[0]+(n.nach?Math.sin(s[2])*1.45:0));return a>.36||r<0||r>1.75?"":r>1.52&&a<.16?"hut":r>1.27&&a<.2?"kopf":a<.3?"koerper":""}zeichnen(e){if(!this.groesse())return;this.kamera(e),this.umzug(e),this.uhr+=e,this.t+=this.art==="dance"||this.art==="tanz"?e*(this.tempo||1):e,this.rest&&(this.rest-=e)<=0&&(this.rest=0,this.zustand(this.grund)),this.da+=(this.ziel-this.da)*Math.min(1,e*(this.ziel?5.5:8)),Math.abs(this.ziel-this.da)<.002&&(this.da=this.ziel);let t=this.leben&&this.art==="idle"&&!this.um&&!this.freieSicht;if(t&&this.t>=(this.ruheBis||0)){let p;do p=xp[Math.random()*xp.length|0];while(p===this.ruhe&&p!=="steht"||_p.includes(p)&&(this.uhr-(this.selten||-9)<13||p===this.zuletzt));_p.includes(p)&&(this.selten=this.uhr,this.zuletzt=p),this.wechsel(p)}let n=hs();if(this.art==="tanz"?(this.tz||(this.tz=new fc),this.t<this.tzt&&this.tz.start(),this.tzt=this.t,n=this.tz.pose(this.t),this.tz.neu&&!this.hand&&Math.random()<.3&&this.wirbel(Math.random()<.5?1:-1)):t?Ws[this.ruhe].f(this.t-this.ruheAb,n):It[this.art].f(this.t%It[this.art].len,n),this.k<1&&this.alt&&(this.k=Math.min(1,this.k+e/(t?.9:.45)),n=Wa(this.alt,n,oe(0,1,this.k))),this.last=n,n={...n},this.uhr>this.naechst&&(this.bl=1,this.naechst=this.uhr+1.8+Math.random()*3.6),this.bl>0&&(this.bl-=e/.17,n.blink=Math.max(n.blink,Math.sin(Math.max(0,this.bl)*Math.PI))),["speaking","wave","joy","dance","dreh","spring","bow"].includes(this.art)&&this.pegel>.03&&(n.auf=Math.min(1,this.pegel*1.5),n.breit=.3+.3*te(this.uhr*9),n.rund=.2+.2*te(this.uhr*6+1)),this.wob>0){let p=this.wob=Math.max(0,this.wob-e/1.1);n.ear=[14*p*te(this.uhr*28),14*p*te(this.uhr*28+1)],n.head=[n.head[0]+5*p,n.head[1],n.head[2]+4*p*te(this.uhr*18)]}if(this.kopfart){let[p,m]=yp[this.kopfart];this.kt+=e,this.kt>=p?this.kopfart="":(n.head=[...n.head],m(this.kt/p,n.head))}let s=gp.has(this.art),r=this.gZiel===void 0?this.gZiel=1:this.gZiel;s&&this.uhr>(this.gBis||0)&&(this.gZiel=(r>0?-1:1)*(.7+.3*Math.random()),this.gBis=this.uhr+3.5+Math.random()*5),t&&this.ruhe==="huefte"&&(this.gZiel=-1);{let p=this.gv||0,m=this.g||0,_=3.1;this.gv=(p+_*_*(this.gZiel-m)*e)/(1+2*.82*_*e),this.g=m+this.gv*e}this.kk=(this.kk||0)+((s?1:0)-(this.kk||0))*Math.min(1,e*(s?4:7)),this.kk>.01&&dy(n,this.g,this.gv,this.uhr,this.kk),this.anl.pose(n,this.art,(gp.has(this.art)||["dance","joy","spring"].includes(this.art))&&!["klatsch","arme","kratz","kratzarm","gaehn","schlaf","sleep"].includes(this.art),e,rn,oe);let a=this.dreh;if(this.art==="dreh"?this.dreh=_e*oe(.1,.92,this.t/It.dreh.len):this.dreh&&(this.dreh+=(_e-this.dreh)*Math.min(1,e*6)+e*.2,this.dreh>=_e&&(this.dreh=0)),!this.fasst&&this.hand&&(this.hand+=this.schwung*e,this.schwung*=Math.exp(-e*2.2),this.los+=e,this.los>2.6)){let p=Math.round(this.hand/_e)*_e;this.hand+=(p-this.hand)*Math.min(1,e*3),Math.abs(p-this.hand)<.01&&(this.hand=this.schwung=0)}this.nach||(this.nach=new Uu);{let p=Math.max(-7,Math.min(7,e>0?(this.dreh+this.hand-(this.dv||0))/e:0));this.dv=this.dreh+this.hand;let m=Math.abs(p)<7?p:0;this.dw=(this.dw||0)+((Math.abs(p)>=7?Math.sign(p)*5:m)-(this.dw||0))*Math.min(1,e*10);let _=this.dw,v=Math.min(1,Math.abs(_)/6);if(!It[this.art].raum){n.spine=[n.spine[0],n.spine[1]-2.6*_,n.spine[2]],n.chest=[n.chest[0],n.chest[1]-3.4*_,n.chest[2]],n.head=[n.head[0],n.head[1]-2.4*_,n.head[2]];for(let y of gs){let T=y==="L"?1:-1,S=n["h"+y];n["h"+y]=[S[0]+T*.055*v,S[1]+.03*v,S[2]]}}this.nach.lauf(n,Math.min(e,.06),!!It[this.art].raum||["joy","spring","klatsch","lauf"].includes(this.art))}let o=["idle","listening","speaking"].includes(this.art);for(let p=0;p<2;p++)this.look[p]+=((this.art==="peek"&&!p?_c[this.s].blick||0:o?this.blick[p]:0)-this.look[p])*Math.min(1,e*4);let l=this.da,c=l<=0?0:1-Math.pow(1-l,3),u=_c[this.s],f=this.root,h=1-c;if(f.visible=l>.01,u.nach){this.fig.welt.identity();let p=m=>u.von[m]+(u.nach[m]-u.von[m])*c;f.scale.setScalar(1),f.position.set(p(0),p(1),0),f.rotation.set(0,-Math.sign(u.nach[0])*.35,p(2))}else{let p=this.s==="ganz"||this.s==="buehne";this.fern=(this.fern||0)+((p&&py.includes(this.art)?this.s==="buehne"?{handstand:.22,rad:.26,salto:.24}[this.art]||0:{handstand:.26,rad:.26,salto:.3,joy:.07}[this.art]||.17:0)-(this.fern||0))*Math.min(1,e*5),f.scale.setScalar(Math.max(.001,c*(1-this.fern)));let m=this.raum||(this.raum={rz:0,rx:0,yaw:0,y:0}),_=It[this.art].raum,v=_?_(this.t):null,y=E=>E-Math.round(E/_e)*_e;for(let E of["rz","rx","yaw","y"])v?m[E]=E==="yaw"||E==="y"?m[E]+((v[E]||0)-m[E])*Math.min(1,e*14):v[E]||0:(E[0]==="r"&&(m[E]=y(m[E])),m[E]-=m[E]*Math.min(1,e*9));this.tief=(this.tief||0)+((this.s==="oben"&&this.art==="joy"?.12:0)-(this.tief||0))*Math.min(1,e*9),f.position.set(0,h*(p?.85:1.35)-this.tief,0),f.rotation.order="YXZ",f.rotation.set(0,h*(p?5.2:1.6)*(this.ziel?-1:1)+this.dreh+this.hand+m.yaw,0);let T=this.dreh+this.hand+m.yaw,S=(E,A,P)=>{if(P.set(0,0,0),m.rz&&(P.x=.92*E*te(m.rz),P.y+=.92*E*(1-Math.cos(m.rz))),m.rx){P.y+=.92*E*(1-Math.cos(m.rx));let U=-.92*E*te(m.rx);P.z=U*Math.cos(T),P.x=U*te(T)}return P.y+=m.y*E,P};m.rz&&(f.rotation.z=m.rz),m.rx&&(f.rotation.x=m.rx);let w=f.scale.x,M=f.position.y;f.position.copy(S(w,0,new F)),f.position.y+=M;let b=this.fig.welt;b.makeRotationFromEuler(new Tn(m.rx||0,T,m.rz||0,"YXZ")),b.setPosition(S(1,0,new F)),b.elements[13]+=n.hip&&this.boden||0}let d=this.fig.wind,g=this.uhr;d.set(.22*te(g*.7)+.12*te(g*1.9),0,.15*te(g*1.1+1)),this.fig.apply(n,e,this.look),this.kl.takt(),this.anl.lauf(!!It[this.art].raum,e);let x=this.fig.b.Hat;if(x){let p=this.wob*.28*te(this.uhr*24);x.scale.set(1+p,1-p,1+p)}{let p=It[this.art].raum&&!u.nach&&It[this.art].raum(this.t).hand||0;if(p>0){let m=this.fig.welt,_=this.fig.b,v=T=>new F().copy(T.P).applyMatrix4(m).y,y=Math.min(v(_.HandL)-.045,v(_.HandR)-.045,v(_.FingersL)-.02,v(_.FingersR)-.02);this.boden=((this.boden||0)-y)*p}else this.boden=0;f.position.y+=this.boden*f.scale.x}this.ring.visible=this.schein.visible=this.s==="ganz"||this.s==="buehne",this.farbe.lerp(new be(my[this.art]||"#c9a4ff"),Math.min(1,e*5)),this.ringM.color.copy(this.farbe),this.scheinM.color.copy(this.farbe),this.ringM.opacity=this.scheinM.opacity=c,this.ring.scale.setScalar((1+.05*te(this.uhr*(this.art==="thinking"?9:this.art==="listening"?5:2)))*(.4+.6*c)),this.guete<2&&++this.nr%2===0?this.ren.shadowMap.needsUpdate=!0:this.guete===2&&this.nr++,this.ren.render(this.scene,this.cam)}};window.Lumi3D=Fu;})();
