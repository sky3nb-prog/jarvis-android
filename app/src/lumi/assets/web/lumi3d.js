(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tf=0,nh=1,Ef=2;var Ma=1,el=2,xr=3,Xn=0,an=1,$e=2,pi=0,gs=1,ih=2,sh=3,rh=4,wf=5;var Ki=100,Af=101,Rf=102,Cf=103,If=104,Pf=200,Lf=201,Df=202,Nf=203,Mo=204,bo=205,Uf=206,Ff=207,Of=208,Bf=209,kf=210,zf=211,Hf=212,Vf=213,Gf=214,So=0,To=1,Eo=2,_s=3,wo=4,Ao=5,Ro=6,Co=7,tl=0,Wf=1,Xf=2,Zn=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7,zc="attached",qf="detached",dh=300,es=301,Ps=302,nl=303,il=304,ba=306,nn=1e3,On=1001,tr=1002,Bt=1003,sl=1004;var Ls=1005;var Lt=1006,yr=1007;var Kn=1008;var Sn=1009,ph=1010,mh=1011,vr=1012,rl=1013,Jn=1014,Ln=1015,mi=1016,al=1017,ol=1018,Mr=1020,gh=35902,_h=35899,xh=1021,yh=1022,Dn=1023,ai=1026,ts=1027,ll=1028,cl=1029,ns=1030,hl=1031;var ul=1033,Sa=33776,Ta=33777,Ea=33778,wa=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,Aa=37490,Ml=37491,bl=37808,Sl=37809,Tl=37810,El=37811,wl=37812,Al=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,kl=36283,zl=36284,Ra=36285,Hl=36286;var xs=2300,ys=2301,vo=2302,Hc=2303,Vc=2400,Gc=2401,Wc=2402,Yf=2500;var vh=0,Ca=1,br=2,Zf=3200;var Ia=0,Kf=1,Ui="",pt="srgb",pn="srgb-linear",Wr="linear",_t="srgb";var ms=7680;var Xc=519,Jf=512,jf=513,$f=514,Vl=515,Qf=516,ed=517,Gl=518,td=519,Io=35044;var Mh="300 es",Wn=2e3,nr=2001;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){let i=ir("canvas");return i.style.display="block",i}var Uu={},sr=null;function Xr(...i){let e="THREE."+i.shift();sr?sr("log",e,...i):console.log(e,...i)}function id(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=id(i);let e="THREE."+i.shift();if(sr)sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=id(i);let e="THREE."+i.shift();if(sr)sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Po(...i){let e=i.join(" ");e in Uu||(Uu[e]=!0,Fe(...i))}function sd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rd={[So]:To,[Eo]:Ro,[wo]:Co,[_s]:Ao,[To]:So,[Ro]:Eo,[Co]:wo,[Ao]:_s},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,zr=Math.PI/180,vs=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function yp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vp(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function bp(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function Sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wp(i,e){return i+Math.random()*(e-i)}function Ap(i){return i*(.5-Math.random())}function Rp(i){i!==void 0&&(Fu=i);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cp(i){return i*zr}function Ip(i){return i*vs}function Pp(i){return(i&i-1)===0&&i!==0}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),f=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*f,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sh={DEG2RAD:zr,RAD2DEG:vs,generateUUID:Bn,clamp:rt,euclideanModulo:bh,mapLinear:yp,inverseLerp:vp,lerp:Hr,damp:Mp,pingpong:bp,smoothstep:Sp,smootherstep:Tp,randInt:Ep,randFloat:wp,randFloatSpread:Ap,seededRandom:Rp,degToRad:Cp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Np,normalize:xt,denormalize:Gn},le=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==d||f!==m){let p=l*h+c*d+f*m+u*_;p<0&&(h=-h,d=-d,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);g=Math.sin(g*x)/v,o=Math.sin(o*x)/v,l=l*g+h*o,c=c*g+d*o,f=f*g+m*o,u=u*g+_*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+m*o,u=u*g+_*o;let x=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=x,c*=x,f*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+f*u+l*d-c*h,e[t+1]=l*m+f*h+c*u-o*d,e[t+2]=c*m+f*d+o*h-l*u,e[t+3]=f*m-o*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u+h*d*m;break;case"YZX":this._x=h*f*u+c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u-h*d*m;break;case"XZY":this._x=h*f*u-c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u+h*d*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new U,Ou=new sn,je=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],v=s[4],y=s[7],E=s[2],S=s[5],R=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*p+o*v+l*S,r[6]=a*g+o*y+l*R,r[1]=c*_+f*x+u*E,r[4]=c*p+f*v+u*S,r[7]=c*g+f*y+u*R,r[2]=h*_+d*x+m*E,r[5]=h*p+d*v+m*S,r[8]=h*g+d*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,m=t*u+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-f*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fc.makeScale(e,t)),this}rotate(e){return this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new je,Bu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Po("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Po("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}var ct=Up();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=ir("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fp=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Op=0,pc=new U,Kt=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Lt,a=Kn,o=Dn,l=Sn,c=i.DEFAULT_ANISOTROPY,f=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Bn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=dh;Kt.DEFAULT_ANISOTROPY=1;var mt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,E=(g+1)/2,S=(f+h)/4,R=(u+_)/4,M=(m+p)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=R/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(h-f)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,f,u,h,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,u,h,d,m,_,p)}set(e,t,n,s,r,a,o,l,c,f,u,h,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*f,d=a*u,m=o*f,_=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,d=l*u,m=c*f,_=c*u;t[0]=h+_*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,d=l*u,m=c*f,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,d=a*u,m=o*f,_=o*u;t[0]=l*f,t[4]=m*c-d,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*f,t[4]=_-h*u,t[8]=m*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*u+m,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+_,t[5]=a*f,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*f,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Vi.crossVectors(n,En),Vi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Vi.crossVectors(n,En)),Vi.normalize(),Xa.crossVectors(En,Vi),s[0]=Vi.x,s[4]=Xa.x,s[8]=En.x,s[1]=Vi.y,s[5]=Xa.y,s[9]=En.y,s[2]=Vi.z,s[6]=Xa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],v=n[7],y=n[11],E=n[15],S=s[0],R=s[4],M=s[8],b=s[12],T=s[1],w=s[5],P=s[9],I=s[13],N=s[2],D=s[6],F=s[10],B=s[14],q=s[3],W=s[7],J=s[11],j=s[15];return r[0]=a*S+o*T+l*N+c*q,r[4]=a*R+o*w+l*D+c*W,r[8]=a*M+o*P+l*F+c*J,r[12]=a*b+o*I+l*B+c*j,r[1]=f*S+u*T+h*N+d*q,r[5]=f*R+u*w+h*D+d*W,r[9]=f*M+u*P+h*F+d*J,r[13]=f*b+u*I+h*B+d*j,r[2]=m*S+_*T+p*N+g*q,r[6]=m*R+_*w+p*D+g*W,r[10]=m*M+_*P+p*F+g*J,r[14]=m*b+_*I+p*B+g*j,r[3]=x*S+v*T+y*N+E*q,r[7]=x*R+v*w+y*D+E*W,r[11]=x*M+v*P+y*F+E*J,r[15]=x*b+v*I+y*B+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=l*d-c*h,v=o*d-c*u,y=o*h-l*u,E=a*d-c*f,S=a*h-l*f,R=a*u-o*f;return t*(_*x-p*v+g*y)-n*(m*x-p*E+g*S)+s*(m*v-_*E+g*R)-r*(m*y-_*S+p*R)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*o-n*a,v=t*l-s*a,y=t*c-r*a,E=n*l-s*o,S=n*c-r*o,R=s*c-r*l,M=f*_-u*m,b=f*p-h*m,T=f*g-d*m,w=u*p-h*_,P=u*g-d*_,I=h*g-d*p,N=x*I-v*P+y*w+E*T-S*b+R*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return e[0]=(o*I-l*P+c*w)*D,e[1]=(s*P-n*I-r*w)*D,e[2]=(_*R-p*S+g*E)*D,e[3]=(h*S-u*R-d*E)*D,e[4]=(l*T-a*I-c*b)*D,e[5]=(t*I-s*T+r*b)*D,e[6]=(p*y-m*R-g*v)*D,e[7]=(f*R-h*y+d*v)*D,e[8]=(a*P-o*T+c*M)*D,e[9]=(n*T-t*P-r*M)*D,e[10]=(m*S-_*y+g*x)*D,e[11]=(u*y-f*S-d*x)*D,e[12]=(o*b-a*w-l*M)*D,e[13]=(t*w-n*b+s*M)*D,e[14]=(_*v-m*E-p*x)*D,e[15]=(f*E-u*v+h*x)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,m=r*u,_=a*f,p=a*u,g=o*u,x=l*c,v=l*f,y=l*u,E=n.x,S=n.y,R=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+y)*E,s[2]=(m-v)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(h+g))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(m+v)*R,s[9]=(p-x)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,f=1/o,u=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=f,zn.elements[5]*=f,zn.elements[6]*=f,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Wn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===nr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new U,zn=new qe,Bp=new U(0,0,0),kp=new U(1,1,1),Vi=new U,Xa=new U,En=new U,zu=new qe,Hu=new sn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,Vu=new U,Vs=new sn,Mi=new qe,qa=new U,Pr=new U,Hp=new U,Vp=new sn,Gu=new U(1,0,0),Wu=new U(0,1,0),Xu=new U(0,0,1),qu={type:"added"},Gp={type:"removed"},Gs={type:"childadded",child:null},mc={type:"childremoved",child:null},wt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new yn,n=new sn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Pr,qa,this.up):Mi.lookAt(qa,Pr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new U(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=bh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return ct.workingToColorSpace(hn.copy(this),e),Math.round(rt(hn.r*255,0,255))*65536+Math.round(rt(hn.g*255,0,255))*256+Math.round(rt(hn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=pt){ct.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Ya);let n=Hr(Gi.h,Ya.h,t),s=Hr(Gi.s,Ya.s,t),r=Hr(Gi.l,Ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new be;be.NAMES=ad;var Ms=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new U,bi=new U,_c=new U,Si=new U,Ws=new U,Xs=new U,Yu=new U,xc=new U,yc=new U,vc=new U,Mc=new mt,bc=new mt,Sc=new mt,Zi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),bi.subVectors(n,t),_c.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(bi),l=Hn.dot(_c),c=bi.dot(bi),f=bi.dot(_c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,m=(a*f-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),bi.subVectors(e,t),Hn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Hn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),xc.subVectors(e,n);let l=Ws.dot(xc),c=Xs.dot(xc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,s);let f=Ws.dot(yc),u=Xs.dot(yc);if(f>=0&&u<=f)return t.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Ws,a);vc.subVectors(e,r);let d=Ws.dot(vc),m=Xs.dot(vc);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Xs,o);let p=f*m-d*u;if(p<=0&&u-f>=0&&d-m>=0)return Yu.subVectors(r,s),o=(u-f)/(u-f+(d-m)),t.copy(s).addScaledVector(Yu,o);let g=1/(p+_+h);return a=_*g,o=h*g,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Ka.subVectors(this.max,Lr),qs.subVectors(e.a,Lr),Ys.subVectors(e.b,Lr),Zs.subVectors(e.c,Lr),Wi.subVectors(Ys,qs),Xi.subVectors(Zs,Ys),us.subVectors(qs,Zs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return!Tc(t,qs,Ys,Zs,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,qs,Ys,Zs,Ka))?!1:(Ja.crossVectors(Wi,Xi),t=[Ja.x,Ja.y,Ja.z],Tc(t,qs,Ys,Zs,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new U,new U,new U,new U,new U,new U,new U,new U],Vn=new U,Za=new Rn,qs=new U,Ys=new U,Zs=new U,Wi=new U,Xi=new U,us=new U,Lr=new U,Ka=new U,Ja=new U,fs=new U;function Tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),f=n.dot(fs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Wt=new U,ja=new le,Xp=0,Tt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Io&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var bs=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qp=new Rn,Dr=new U,Ec=new U,vn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Ec)),this.expandByPoint(Dr.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yp=0,Fn=new qe,wc=new wt,Ks=new U,wn=new Rn,Nr=new Rn,Qt=new U,it=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?Zr:bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(wn.min,Nr.min),wn.expandByPoint(Qt),Qt.addVectors(wn.max,Nr.max),wn.expandByPoint(Qt)):(wn.expandByPoint(Nr.min),wn.expandByPoint(Nr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Qt.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(e,c),Qt.add(Ks)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new U,l[M]=new U;let c=new U,f=new U,u=new U,h=new le,d=new le,m=new le,_=new U,p=new U;function g(M,b,T){c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),h.fromBufferAttribute(r,M),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),f.sub(c),u.sub(c),d.sub(h),m.sub(h);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(w),o[M].add(_),o[b].add(_),o[T].add(_),l[M].add(p),l[b].add(p),l[T].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let M=0,b=x.length;M<b;++M){let T=x[M],w=T.start,P=T.count;for(let I=w,N=w+P;I<N;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new U,y=new U,E=new U,S=new U;function R(M){E.fromBufferAttribute(s,M),S.copy(E);let b=o[M];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(S,b);let w=y.dot(l[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,w)}for(let M=0,b=x.length;M<b;++M){let T=x[M],w=T.start,P=T.count;for(let I=w,N=w+P;I<N;I+=3)R(e.getX(I+0)),R(e.getX(I+1)),R(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,f=new U,u=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let g=0;g<f;g++)h[m++]=c[d++]}return new Tt(h,f,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zp=0,mn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=gs,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=bo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new U,Ac=new U,$a=new U,qi=new U,Rc=new U,Qa=new U,Cc=new U,Ss=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=qi.dot(this.direction),l=-qi.dot($a),c=qi.lengthSq(),f=Math.abs(1-a*a),u,h,d,m;if(f>0)if(u=a*l-o,h=a*o-l,m=r*f,u>=0)if(h>=-m)if(h<=m){let _=1/f;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ac).addScaledVector($a,h),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){Rc.subVectors(t,e),Qa.subVectors(n,e),Cc.crossVectors(Rc,Qa);let a=this.direction.dot(Cc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,e);let l=o*this.direction.dot(Qa.crossVectors(qi,Qa));if(l<0)return null;let c=o*this.direction.dot(Rc.cross(qi));if(c<0||l+c>a)return null;let f=-o*qi.dot(Cc);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new qe,ds=new Ss,eo=new vn,Ku=new U,to=new U,no=new U,io=new U,Ic=new U,so=new U,Ju=new U,ro=new U,st=class extends wt{constructor(e=new it,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],u=r[l];f!==0&&(Ic.fromBufferAttribute(u,e),a?so.addScaledVector(Ic,f):so.addScaledVector(Ic.sub(t),f))}t.add(so)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(eo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(eo,Ku)===null||ds.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=a[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=v;y<E;y+=3){let S=o.getX(y),R=o.getX(y+1),M=o.getX(y+2);s=ao(this,g,e,n,c,f,u,S,R,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);s=ao(this,a,e,n,c,f,u,x,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=a[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,E=v;y<E;y+=3){let S=y,R=y+1,M=y+2;s=ao(this,g,e,n,c,f,u,S,R,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,v=p+1,y=p+2;s=ao(this,a,e,n,c,f,u,x,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Kp(i,e,t,n,s,r,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Xn,o),l===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,to),i.getVertexPosition(l,no),i.getVertexPosition(c,io);let f=Kp(i,e,t,n,to,no,io,Ju);if(f){let u=new U;Zi.getBarycoord(Ju,to,no,io,u),s&&(f.uv=Zi.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(f.uv1=Zi.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(f.normal=Zi.getInterpolatedAttribute(a,o,l,c,u,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Zi.getNormal(to,no,io,h.normal),f.face=h,f.barycoord=u}return f}var Ur=new mt,ju=new mt,$u=new mt,Jp=new mt,Qu=new qe,oo=new U,Pc=new vn,ef=new qe,Lc=new Ss,Ts=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(ef.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,e),$u.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ur.copy(t),t.set(0,0,0,0)):(Ur.set(...t,1),t.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=$u.getComponent(r);if(a!==0){let o=ju.getComponent(r);Qu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Jp.copy(Ur).applyMatrix4(Qu),a)}}return t.isVector4&&(t.w=Ur.w),t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,f=Bt,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new qe,jp=new qe,Kr=class i{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jp;tf.multiplyMatrices(o,t[r]),tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ji=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new qe,nf=new qe,lo=[],sf=new Rn,$p=new qe,Fr=new st,Or=new vn,Ri=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),sf.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Or.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),nf.multiplyMatrices(n,Js),Fr.matrixWorld=nf,Fr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,ll,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dc=new U,Qp=new U,em=new je,ii=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dc.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new vn,tm=new le(.5,.5),co=new U,ur=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],v=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,g-m,E-x).normalize(),s[1].setComponents(c+a,d+f,g+m,E+x).normalize(),s[2].setComponents(c+o,d+u,g+_,E+v).normalize(),s[3].setComponents(c-o,d-u,g-_,E-v).normalize(),n)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,d-h,g-p,E-y).normalize();else if(s[4].setComponents(c-l,d-h,g-p,E-y).normalize(),t===Wn)s[5].setComponents(c+l,d+h,g+p,E+y).normalize();else if(t===nr)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=tm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new U,Fo=new U,rf=new qe,Br=new Ss,ho=new vn,Nc=new U,af=new U,Es=class extends wt{constructor(e=new it,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uo.fromBufferAttribute(t,s-1),Fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(Fo);e.setAttribute("lineDistance",new Pe(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;rf.copy(s).invert(),Br.copy(e.ray).applyMatrix4(rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){let g=f.getX(_),x=f.getX(_+1),v=uo(this,e,Br,l,g,x,_);v&&t.push(v)}if(this.isLineLoop){let _=f.getX(m-1),p=f.getX(d),g=uo(this,e,Br,l,_,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){let g=uo(this,e,Br,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=uo(this,e,Br,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),t.distanceSqToSegment(Uo,Fo,Nc,af)>n)return;Nc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nc);if(!(c<e.near||c>e.far))return{distance:c,point:af.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var of=new U,lf=new U,Jr=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)of.fromBufferAttribute(t,s),lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+of.distanceTo(lf);e.setAttribute("lineDistance",new Pe(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cf=new qe,qc=new Ss,fo=new vn,po=new U,ws=class extends wt{constructor(e=new it,t=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;cf.copy(s).invert(),qc.copy(e.ray).applyMatrix4(cf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,_=d;m<_;m++){let p=c.getX(m);po.fromBufferAttribute(u,p),hf(po,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=h,_=d;m<_;m++)po.fromBufferAttribute(u,m),hf(po,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hf(i,e,t,n,s,r,a){let o=qc.distanceSqToPoint(i);if(o<t){let l=new U;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $r=class extends Kt{constructor(e=[],t=es,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qt=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Kt{constructor(e,t,n=Jn,s,r,a,o=Bt,l=Bt,c,f=ai,u=1){if(f!==ai&&f!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oo=class extends Ci{constructor(e,t=Jn,n=es,s,r,a=Bt,o=Bt,l,c=ai){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(u,2));function m(_,p,g,x,v,y,E,S,R,M,b){let T=y/R,w=E/M,P=y/2,I=E/2,N=S/2,D=R+1,F=M+1,B=0,q=0,W=new U;for(let J=0;J<F;J++){let j=J*w-I;for(let Y=0;Y<D;Y++){let Me=Y*T-P;W[_]=Me*x,W[p]=j*v,W[g]=N,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=S>0?1:-1,f.push(W.x,W.y,W.z),u.push(Y/R),u.push(1-J/M),B+=1}}for(let J=0;J<M;J++)for(let j=0;j<R;j++){let Y=h+j+D*J,Me=h+j+D*(J+1),ue=h+(j+1)+D*(J+1),Se=h+(j+1)+D*J;l.push(Y,Me,Se),l.push(Me,ue,Se),q+=6}o.addGroup(d,q,b),d+=q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},dr=class i extends it{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],f=t/2,u=Math.PI/2*e,h=t,d=2*u+h,m=n*2+r,_=s+1,p=new U,g=new U;for(let x=0;x<=m;x++){let v=0,y=0,E=0,S=0;if(x<=n){let b=x/n,T=b*Math.PI/2;y=-f-e*Math.cos(T),E=e*Math.sin(T),S=-e*Math.cos(T),v=b*u}else if(x<=n+r){let b=(x-n)/r;y=-f+b*t,E=e,S=0,v=u+b*h}else{let b=(x-n-r)/n,T=b*Math.PI/2;y=f+e*Math.sin(T),E=e*Math.cos(T),S=e*Math.sin(T),v=u+h+b*u}let R=Math.max(0,Math.min(1,v/d)),M=0;x===0?M=.5/s:x===m&&(M=-.5/s);for(let b=0;b<=s;b++){let T=b/s,w=T*Math.PI*2,P=Math.sin(w),I=Math.cos(w);g.x=-E*I,g.y=y,g.z=E*P,o.push(g.x,g.y,g.z),p.set(-E*I,S,E*P),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,R)}if(x>0){let b=(x-1)*_;for(let T=0;T<s;T++){let w=b+T,P=b+T+1,I=x*_+T,N=x*_+T+1;a.push(w,P,I),a.push(P,N,I)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ea=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,f=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],m=0,_=[],p=n/2,g=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function x(){let y=new U,E=new U,S=0,R=(t-e)/n;for(let M=0;M<=r;M++){let b=[],T=M/r,w=T*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,N=I*l+o,D=Math.sin(N),F=Math.cos(N);E.x=w*D,E.y=-T*n+p,E.z=w*F,u.push(E.x,E.y,E.z),y.set(D,R,F).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-T),b.push(m++)}_.push(b)}for(let M=0;M<s;M++)for(let b=0;b<r;b++){let T=_[b][M],w=_[b+1][M],P=_[b+1][M+1],I=_[b][M+1];(e>0||b!==0)&&(f.push(T,w,I),S+=3),(t>0||b!==r-1)&&(f.push(w,P,I),S+=3)}c.addGroup(g,S,0),g+=S}function v(y){let E=m,S=new le,R=new U,M=0,b=y===!0?e:t,T=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*T,0),h.push(0,T,0),d.push(.5,.5),m++;let w=m;for(let P=0;P<=s;P++){let N=P/s*l+o,D=Math.cos(N),F=Math.sin(N);R.x=b*F,R.y=p*T,R.z=b*D,u.push(R.x,R.y,R.z),h.push(0,T,0),S.x=D*.5+.5,S.y=F*.5*T+.5,d.push(S.x,S.y),m++}for(let P=0;P<s;P++){let I=E+P,N=w+P;y===!0?f.push(N,N+1,I):f.push(N+1,N,I),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},li=class i extends Yn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new qe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bo=class extends pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var uf=new U,ff=new U,Uc=new Th,Fc=new Th,Oc=new Th,Yt=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),c=ff);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Uc.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,m,_,p),Fc.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,m,_,p),Oc.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,m,_,p)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),Fc.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Oc.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(Uc.calc(l),Fc.calc(l),Oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function nm(i,e){let t=1-i;return t*t*e}function im(i,e){return 2*(1-i)*i*e}function sm(i,e){return i*i*e}function Vr(i,e,t,n){return nm(i,e)+im(i,t)+sm(i,n)}function rm(i,e){let t=1-i;return t*t*t*e}function am(i,e){let t=1-i;return 3*t*t*i*e}function om(i,e){return 3*(1-i)*i*i*e}function lm(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return rm(i,e)+am(i,t)+om(i,n)+lm(i,s)}var ta=class extends Cn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends Cn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y),Gr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Cn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends Cn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Cn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Cn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(df(o,l.x,c.x,f.x,u.x),df(o,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Yt,CubicBezierCurve:ta,CubicBezierCurve3:ko,EllipseCurve:pr,LineCurve:na,LineCurve3:mr,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ra}),Ho=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zo[s.type]().fromJSON(s))}return this}},aa=class extends Ho{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ia(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ta(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new pr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},In=class extends aa{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new aa().fromJSON(s))}return this}};function cm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=od(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let f=o,u=l;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>f&&(f=d),m>u&&(u=m)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return oa(r,a,t,o,l,c,0),a}function od(i,e,t,n,s){let r;if(s===Em(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=pf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pf(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(ca(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ym(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?um(i,n,s,r):hm(i)){e.push(l.i,i.i,c.i),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fm(As(i),e),oa(i,e,t,n,s,r,2)):a===2&&dm(i,e,t,n,s,r):oa(As(i),e,t,n,s,r,1);break}}}function hm(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=d&&kr(s,o,r,l,a,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function um(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(f,u,h),_=Math.max(o,l,c),p=Math.max(f,u,h),g=Yc(d,m,e,t,n),x=Yc(_,p,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&kr(o,f,l,u,c,h,v.x,v.y)&&Pt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,f,l,u,c,h,y.x,y.y)&&Pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&kr(o,f,l,u,c,h,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,f,l,u,c,h,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gr(n,s)&&cd(n,t,t.next,s)&&la(n,s)&&la(s,n)&&(e.push(n.i,t.i,s.i),ca(t),ca(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function dm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bm(a,o)){let l=hd(a,o);a=As(a,a.next),l=As(l,l.next),oa(a,e,t,n,s,r,0),oa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=od(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mm(c))}s.sort(mm);for(let r=0;r<s.length;r++)t=gm(s[r],t);return t}function mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gm(i,e){let t=_m(i,e);if(!t)return e;let n=hd(t,i);return As(n,n.next),As(t,t.next)}function _m(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);la(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&xm(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function xm(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function ym(i,e,t,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ld(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function kr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ld(i,e,t,n,s,r,a,o)}function bm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sm(i,e)&&(la(i,e)&&la(e,i)&&Tm(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||gr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function cd(i,e,t,n){let s=go(Pt(i,e,t)),r=go(Pt(i,e,n)),a=go(Pt(t,n,i)),o=go(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&mo(i,t,e)||r===0&&mo(i,n,e)||a===0&&mo(t,i,n)||o===0&&mo(t,e,n))}function mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function go(i){return i>0?1:i<0?-1:0}function Sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Tm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hd(i,e){let t=Zc(i.i,i.x,i.y),n=Zc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pf(i,e,t,n){let s=Zc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Em(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kc=class{static triangulate(e,t,n=2){return cm(e,t,n)}},si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mf(e),gf(n,e);let a=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gf(n,t[l]);let o=Kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ii=class i extends it{constructor(e=new In([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:wm,v,y=!1,E,S,R,M;if(g){v=g.getSpacedPoints(f),y=!0,h=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,ee),S=new U,R=new U,M=new U}h||(p=0,d=0,m=0,_=0);let b=o.extractPoints(c),T=b.shape,w=b.holes;if(!si.isClockWise(T)){T=T.reverse();for(let ee=0,ce=w.length;ee<ce;ee++){let se=w[ee];si.isClockWise(se)&&(w[ee]=se.reverse())}}function I(ee){let se=10000000000000001e-36,Te=ee[0];for(let ve=1;ve<=ee.length;ve++){let Ye=ve%ee.length,O=ee[Ye],Ke=O.x-Te.x,Oe=O.y-Te.y,Ze=Ke*Ke+Oe*Oe,fe=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(Te.x),Math.abs(Te.y)),gt=se*fe*fe;if(Ze<=gt){ee.splice(Ye,1),ve--;continue}Te=O}}I(T),w.forEach(I);let N=w.length,D=T;for(let ee=0;ee<N;ee++){let ce=w[ee];T=T.concat(ce)}function F(ee,ce,se){return ce||We("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ce,se)}let B=T.length;function q(ee,ce,se){let Te,ve,Ye,O=ee.x-ce.x,Ke=ee.y-ce.y,Oe=se.x-ee.x,Ze=se.y-ee.y,fe=O*O+Ke*Ke,gt=O*Ze-Ke*Oe;if(Math.abs(gt)>Number.EPSILON){let L=Math.sqrt(fe),A=Math.sqrt(Oe*Oe+Ze*Ze),H=ce.x-Ke/L,Q=ce.y+O/L,ae=se.x-Ze/A,de=se.y+Oe/A,_e=((ae-H)*Ze-(de-Q)*Oe)/(O*Ze-Ke*Oe);Te=H+O*_e-ee.x,ve=Q+Ke*_e-ee.y;let Z=Te*Te+ve*ve;if(Z<=2)return new le(Te,ve);Ye=Math.sqrt(Z/2)}else{let L=!1;O>Number.EPSILON?Oe>Number.EPSILON&&(L=!0):O<-Number.EPSILON?Oe<-Number.EPSILON&&(L=!0):Math.sign(Ke)===Math.sign(Ze)&&(L=!0),L?(Te=-Ke,ve=O,Ye=Math.sqrt(fe)):(Te=O,ve=Ke,Ye=Math.sqrt(fe/2))}return new le(Te/Ye,ve/Ye)}let W=[];for(let ee=0,ce=D.length,se=ce-1,Te=ee+1;ee<ce;ee++,se++,Te++)se===ce&&(se=0),Te===ce&&(Te=0),W[ee]=q(D[ee],D[se],D[Te]);let J=[],j,Y=W.concat();for(let ee=0,ce=N;ee<ce;ee++){let se=w[ee];j=[];for(let Te=0,ve=se.length,Ye=ve-1,O=Te+1;Te<ve;Te++,Ye++,O++)Ye===ve&&(Ye=0),O===ve&&(O=0),j[Te]=q(se[Te],se[Ye],se[O]);J.push(j),Y=Y.concat(j)}let Me;if(p===0)Me=si.triangulateShape(D,w);else{let ee=[],ce=[];for(let se=0;se<p;se++){let Te=se/p,ve=d*Math.cos(Te*Math.PI/2),Ye=m*Math.sin(Te*Math.PI/2)+_;for(let O=0,Ke=D.length;O<Ke;O++){let Oe=F(D[O],W[O],Ye);Le(Oe.x,Oe.y,-ve),Te===0&&ee.push(Oe)}for(let O=0,Ke=N;O<Ke;O++){let Oe=w[O];j=J[O];let Ze=[];for(let fe=0,gt=Oe.length;fe<gt;fe++){let L=F(Oe[fe],j[fe],Ye);Le(L.x,L.y,-ve),Te===0&&Ze.push(L)}Te===0&&ce.push(Ze)}}Me=si.triangulateShape(ee,ce)}let ue=Me.length,Se=m+_;for(let ee=0;ee<B;ee++){let ce=h?F(T[ee],Y[ee],Se):T[ee];y?(R.copy(E.normals[0]).multiplyScalar(ce.x),S.copy(E.binormals[0]).multiplyScalar(ce.y),M.copy(v[0]).add(R).add(S),Le(M.x,M.y,M.z)):Le(ce.x,ce.y,0)}for(let ee=1;ee<=f;ee++)for(let ce=0;ce<B;ce++){let se=h?F(T[ce],Y[ce],Se):T[ce];y?(R.copy(E.normals[ee]).multiplyScalar(se.x),S.copy(E.binormals[ee]).multiplyScalar(se.y),M.copy(v[ee]).add(R).add(S),Le(M.x,M.y,M.z)):Le(se.x,se.y,u/f*ee)}for(let ee=p-1;ee>=0;ee--){let ce=ee/p,se=d*Math.cos(ce*Math.PI/2),Te=m*Math.sin(ce*Math.PI/2)+_;for(let ve=0,Ye=D.length;ve<Ye;ve++){let O=F(D[ve],W[ve],Te);Le(O.x,O.y,u+se)}for(let ve=0,Ye=w.length;ve<Ye;ve++){let O=w[ve];j=J[ve];for(let Ke=0,Oe=O.length;Ke<Oe;Ke++){let Ze=F(O[Ke],j[Ke],Te);y?Le(Ze.x,Ze.y+v[f-1].y,v[f-1].x+se):Le(Ze.x,Ze.y,u+se)}}}K(),he();function K(){let ee=s.length/3;if(h){let ce=0,se=B*ce;for(let Te=0;Te<ue;Te++){let ve=Me[Te];ke(ve[2]+se,ve[1]+se,ve[0]+se)}ce=f+p*2,se=B*ce;for(let Te=0;Te<ue;Te++){let ve=Me[Te];ke(ve[0]+se,ve[1]+se,ve[2]+se)}}else{for(let ce=0;ce<ue;ce++){let se=Me[ce];ke(se[2],se[1],se[0])}for(let ce=0;ce<ue;ce++){let se=Me[ce];ke(se[0]+B*f,se[1]+B*f,se[2]+B*f)}}n.addGroup(ee,s.length/3-ee,0)}function he(){let ee=s.length/3,ce=0;ie(D,ce),ce+=D.length;for(let se=0,Te=w.length;se<Te;se++){let ve=w[se];ie(ve,ce),ce+=ve.length}n.addGroup(ee,s.length/3-ee,1)}function ie(ee,ce){let se=ee.length;for(;--se>=0;){let Te=se,ve=se-1;ve<0&&(ve=ee.length-1);for(let Ye=0,O=f+p*2;Ye<O;Ye++){let Ke=B*Ye,Oe=B*(Ye+1),Ze=ce+Te+Ke,fe=ce+ve+Ke,gt=ce+ve+Oe,L=ce+Te+Oe;Ue(Ze,fe,gt,L)}}}function Le(ee,ce,se){l.push(ee),l.push(ce),l.push(se)}function ke(ee,ce,se){Qe(ee),Qe(ce),Qe(se);let Te=s.length/3,ve=x.generateTopUV(n,s,Te-3,Te-2,Te-1);Ge(ve[0]),Ge(ve[1]),Ge(ve[2])}function Ue(ee,ce,se,Te){Qe(ee),Qe(ce),Qe(Te),Qe(ce),Qe(se),Qe(Te);let ve=s.length/3,Ye=x.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Ge(Ye[0]),Ge(Ye[1]),Ge(Ye[3]),Ge(Ye[1]),Ge(Ye[2]),Ge(Ye[3])}function Qe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Ge(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Am(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,e.options)}},wm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(h,1-m),new le(_,1-g)]:[new le(o,1-l),new le(f,1-u),new le(d,1-m),new le(p,1-g)]}};function Am(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ha=class i extends it{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,u=new U,h=new le,d=new U,m=new U,_=new U,p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=t;x++){let v=n+x*f*s,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),h.x=x/t,h.y=S/(e.length-1),o.push(h.x,h.y);let R=l[3*S+0]*y,M=l[3*S+1],b=l[3*S+0]*E;c.push(R,M,b)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,E=y,S=y+e.length,R=y+e.length+1,M=y+1;r.push(E,S,M),r.push(R,M,S)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pi=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=e/o,h=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<f;g++){let x=g*h-a;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-x,0),_.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,y=x+c*(g+1),E=x+1+c*(g+1),S=x+1+c*g;d.push(v,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ua=class i extends it{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],u=e,h=(t-e)/s,d=new U,m=new le;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}u+=h}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,v=x,y=x+n+1,E=x+n+2,S=x+1;o.push(v,y,S),o.push(y,E,S)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fa=class i extends it{constructor(e=new In([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(f){let u=s.length/3,h=f.extractPoints(t),d=h.shape,m=h.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];si.isClockWise(x)===!0&&(m[p]=x.reverse())}let _=si.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];d=d.concat(x)}for(let p=0,g=d.length;p<g;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,g=_.length;p<g;p++){let x=_[p],v=x[0]+u,y=x[1]+u,E=x[2]+u;n.push(v,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Rm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Rm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var kt=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new U,h=new U,d=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],v=g/n,y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let S=E/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),p.push(S+y,1-v),x.push(c++)}f.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let v=f[g][x+1],y=f[g][x],E=f[g+1][x],S=f[g+1][x+1];(g!==0||a>0)&&d.push(v,y,S),(g!==n-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zt=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],u=[],h=new U,d=new U,m=new U;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(d,h).normalize(),f.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,v=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(g,x,y),l.push(x,v,y)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rn=class i extends it{constructor(e=new sa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new le,f=new U,u=[],h=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function _(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),x(),g()}function p(v){f=e.getPointAt(v/t,f);let y=a.normals[v],E=a.binormals[v];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,M=Math.sin(R),b=-Math.cos(R);l.x=b*y.x+M*E.x,l.y=b*y.y+M*E.y,l.z=b*y.z+M*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),R=(s+1)*v+y,M=(s+1)*(v-1)+y;m.push(E,S,M),m.push(S,R,M)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_f(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var ud={clone:Ds,merge:un},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vo=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var da=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function fd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,o=2*t-n;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:a=e,l=2*n-t;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-h*p+2*h*_-h*m,x=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*m+1,v=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let E=0;E!==o;++E)r[E]=g*a[f+E]+x*a[c+E]+v*a[l+E]+y*a[u+E];return r}},qo=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},Yo=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,u=f.inTangents,h=f.outTangents;if(!u||!h){let _=(n-t)/(s-t),p=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*p+a[l+g]*_;return r}let d=o*2,m=e-1;for(let _=0;_!==o;++_){let p=a[c+_],g=a[l+_],x=m*d+_*2,v=h[x],y=h[x+1],E=e*d+_*2,S=u[E],R=u[E+1],M=(n-t)/(s-t),b,T,w,P,I;for(let N=0;N<8;N++){b=M*M,T=b*M,w=1-M,P=w*w,I=P*w;let F=I*t+3*P*M*v+3*w*b*S+T*s-n;if(Math.abs(F)<1e-10)break;let B=3*P*(v-t)+6*w*M*(S-v)+3*b*(s-S);if(Math.abs(B)<1e-10)break;M=M-F/B,M=Math.max(0,Math.min(1,M))}r[_]=I*p+3*P*M*y+3*w*b*R+T*g}return r}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[h+m]||_!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ys;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=xs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var hi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};hi.prototype.ValueTypeName="number";var Ko=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ui=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=xs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};fi.prototype.ValueTypeName="vector";var ma=class{constructor(e="",t=-1,n=[],s=Yf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Nm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let f=Lm(l);l=xf(l,1,f),c=xf(c,1,f),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],f=c.name.match(r);if(f&&f.length>1){let u=f[1],h=s[u];h||(s[u]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return We("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,d,m,_){if(d.length!==0){let p=[],g=[];fd(d,p,g,m),p.length!==0&&_.push(new u(h,p,g))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let _=0;_<h[m].morphTargets.length;_++)d[h[m].morphTargets[_]]=-1;for(let _ in d){let p=[],g=[];for(let x=0;x!==h[m].morphTargets.length;++x){let v=h[m];p.push(v.time),g.push(v.morphTarget===_?1:0)}s.push(new hi(".morphTargetInfluence["+_+"]",p,g))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(fi,d+".position",h,"pos",s),n(ui,d+".quaternion",h,"rot",s),n(fi,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return pa;case"quaternion":return ui;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Nm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dm(i.type);if(i.times===void 0){let t=[],n=[];fd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new Jo,di=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Jc=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=wi[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,_=0,p=new ReadableStream({start(g){x();function x(){u.read().then(({done:v,value:y})=>{if(v)g.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let S=0,R=f.length;S<R;S++){let M=f[S];M.onProgress&&M.onProgress(E)}g.enqueue(y),x()}},v=>{g.error(v)})}}});return new Response(p)}else throw new Jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ri.add(`file:${e}`,c);let f=wi[e];delete wi[e];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=wi[e];if(f===void 0)throw this.manager.itemError(e),c;delete wi[e];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=new WeakMap,jo=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=js.get(a);u===void 0&&(u=[],js.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ir("img");function l(){f(),t&&t(this);let u=js.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),ri.remove(`image:${e}`);let h=js.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(u)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Rs=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new jo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cs=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bc=new qe,vf=new U,Mf=new U,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===nr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new U,yo=new sn,ni=new U,xa=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,yo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(xo,yo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new U,bf=new le,Sf=new le,Xt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Sf),t.subVectors(Sf,bf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends _a{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ya=class extends Cs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$c=class extends _a{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends Cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$i=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends _a{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var kc=new WeakMap,va=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ri.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{kc.has(a)===!0?(s&&s(kc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),kc.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=-90,Qs=1,$o=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt($s,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Xt($s,Qs,e,t);r.layers=this.layers,this.add(r);let a=new Xt($s,Qs,e,t);a.layers=this.layers,this.add(a);let o=new Xt($s,Qs,e,t);o.layers=this.layers,this.add(o);let l=new Xt($s,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Xt($s,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qo=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",Um=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",Fm="[^"+wh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Hm=new RegExp("^"+Om+Bm+km+zm+"$"),Vm=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=eh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var th=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Rh(i,e,t,n){let s=Gm(n);switch(t){case xh:return i*e;case ll:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case Aa:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(i){switch(i){case Sn:case ph:return{byteLength:1,components:1};case vr:case mh:case mi:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Jn:case rl:case Ln:return{byteLength:4,components:1};case gh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xm(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<u.length;d++){let m=u[h],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,f1=`#define NORMAL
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
}`,d1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,g1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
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
}`,v1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Km,alphatest_fragment:Jm,alphatest_pars_fragment:jm,aomap_fragment:$m,aomap_pars_fragment:Qm,batching_pars_vertex:e0,batching_vertex:t0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:_0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:w0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:k0,lights_toon_pars_fragment:z0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:$0,map_fragment:Q0,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:vg,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Pg,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:zg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:jg,depth_vert:$g,depth_frag:Qg,distance_vert:e1,distance_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:a1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:f1,meshnormal_frag:d1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:_1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:v1,points_frag:M1,shadow_vert:b1,shadow_frag:S1,sprite_vert:T1,sprite_frag:E1},Ee={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},_i={basic:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:un([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:un([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:un([Ee.points,Ee.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:un([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:un([Ee.common,Ee.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:un([Ee.sprite,Ee.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:un([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:un([Ee.lights,Ee.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_i.physical={uniforms:un([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Wl={r:0,b:0,g:0},w1=new qe,Od=new je;Od.set(-1,0,0,0,1,0,0,0,1);function A1(i,e,t,n,s,r){let a=new be(0),o=s===!0?0:1,l,c,f=null,u=0,h=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=e.get(v,y)}return v}function m(x){let v=!1,y=d(x);y===null?p(a,o):y&&y.isColor&&(p(y,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let y=d(v);y&&(y.isCubeTexture||y.mapping===ba)?(c===void 0&&(c=new st(new qn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ds(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,(f!==y||u!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new st(new Pi(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ds(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Wl,Eh(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:_,dispose:g}}function R1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,P,I,N,D){let F=!1,B=u(w,N,I,P);r!==B&&(r=B,c(r.object)),F=d(w,N,I,D),F&&m(w,N,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(w,P,I,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function u(w,P,I,N){let D=N.wireframe===!0,F=n[P.id];F===void 0&&(F={},n[P.id]=F);let B=w.isInstancedMesh===!0?w.id:0,q=F[B];q===void 0&&(q={},F[B]=q);let W=q[I.id];W===void 0&&(W={},q[I.id]=W);let J=W[D];return J===void 0&&(J=h(l()),W[D]=J),J}function h(w){let P=[],I=[],N=[];for(let D=0;D<t;D++)P[D]=0,I[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,P,I,N){let D=r.attributes,F=P.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let j=D[W],Y=F[W];if(Y===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),j===void 0||j.attribute!==Y||Y&&j.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(w,P,I,N){let D={},F=P.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let j=F[W];j===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));let Y={};Y.attribute=j,j&&j.data&&(Y.data=j.data),D[W]=Y,B++}r.attributes=D,r.attributesNum=B,r.index=N}function _(){let w=r.newAttributes;for(let P=0,I=w.length;P<I;P++)w[P]=0}function p(w){g(w,0)}function g(w,P){let I=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;I[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),D[w]!==P&&(i.vertexAttribDivisor(w,P),D[w]=P)}function x(){let w=r.newAttributes,P=r.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==w[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function v(w,P,I,N,D,F,B){B===!0?i.vertexAttribIPointer(w,P,I,D,F):i.vertexAttribPointer(w,P,I,N,D,F)}function y(w,P,I,N){_();let D=N.attributes,F=I.getAttributes(),B=P.defaultAttributeValues;for(let q in F){let W=F[q];if(W.location>=0){let J=D[q];if(J===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){let j=J.normalized,Y=J.itemSize,Me=e.get(J);if(Me===void 0)continue;let ue=Me.buffer,Se=Me.type,K=Me.bytesPerElement,he=Se===i.INT||Se===i.UNSIGNED_INT||J.gpuType===rl;if(J.isInterleavedBufferAttribute){let ie=J.data,Le=ie.stride,ke=J.offset;if(ie.isInstancedInterleavedBuffer){for(let Ue=0;Ue<W.locationSize;Ue++)g(W.location+Ue,ie.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)p(W.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Ue=0;Ue<W.locationSize;Ue++)v(W.location+Ue,Y/W.locationSize,Se,j,Le*K,(ke+Y/W.locationSize*Ue)*K,he)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie,J.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ie=0;ie<W.locationSize;ie++)v(W.location+ie,Y/W.locationSize,Se,j,Y*K,Y/W.locationSize*ie*K,he)}}else if(B!==void 0){let j=B[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}x()}function E(){b();for(let w in n){let P=n[w];for(let I in P){let N=P[I];for(let D in N){let F=N[D];for(let B in F)f(F[B].object),delete F[B];delete N[D]}}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let I in P){let N=P[I];for(let D in N){let F=N[D];for(let B in F)f(F[B].object),delete F[B];delete N[D]}}delete n[w.id]}function R(w){for(let P in n){let I=n[P];for(let N in I){let D=I[N];if(D[w.id]===void 0)continue;let F=D[w.id];for(let B in F)f(F[B].object),delete F[B];delete D[w.id]}}}function M(w){for(let P in n){let I=n[P],N=w.isInstancedMesh===!0?w.id:0,D=I[N];if(D!==void 0){for(let F in D){let B=D[F];for(let q in B)f(B[q].object),delete B[q];delete D[F]}delete I[N],Object.keys(I).length===0&&delete n[P]}}}function b(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function C1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let M=R===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!M)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Fe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:E,samples:S}}function P1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?f(null):c();else{let x=r?0:n,v=x*4,y=g.clippingState||null;l.value=y,y=f(m,h,v,d);for(let E=0;E!==v;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,y=d;v!==_;++v,y+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var is=4,pd=[.125,.215,.35,.446,.526,.582],Ns=20,L1=256,Pa=new $i,md=new be,Ch=null,Ih=0,Ph=0,Lh=!1,D1=new U,Er=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=D1}=r;Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ih,Ph),this._renderer.xr.enabled=Lh,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:mi,format:Dn,colorSpace:pn,depthBuffer:!1},s=gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=N1(r)),this._blurMaterial=F1(r,e,t),this._ggxMaterial=U1(r,e,t)}return s}_compileMaterial(e){let t=new st(new it,e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,s,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(md),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new qn,new Mn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,g=!0):(p.color.copy(md),g=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[v]));let E=this._cubeSize;Sr(s,y*E,v>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(_,l),u.render(e,l)}u.toneMapping=d,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===es||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Sr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Pa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=0+c*1.25,d=u*h,{_lodMax:m}=this,_=this._sizeLods[n],p=3*_*(n>m-is?n-m+is:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Sr(r,p,g,3*_,2*_),s.setRenderTarget(r),s.render(o,Pa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Sr(e,p,g,3*_,2*_),s.setRenderTarget(e),s.render(o,Pa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&We("blur direction must be either latitudinal or longitudinal!");let f=3,u=this._lodMeshes[s];u.material=c;let h=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),_=r/m,p=isFinite(r)?1+Math.floor(f*_):Ns;p>Ns&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ns}`);let g=[],x=0;for(let R=0;R<Ns;++R){let M=R/_,b=Math.exp(-M*M/2);g.push(b),R===0?x+=b:R<p&&(x+=2*b)}for(let R=0;R<g.length;R++)g[R]=g[R]/x;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-is?s-v+is:0),S=4*(this._cubeSize-y);Sr(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(u,Pa)}};function N1(i){let e=[],t=[],n=[],s=i,r=i-is+1+pd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-is?l=pd[a-i+is-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,_=3,p=2,g=1,x=new Float32Array(_*m*d),v=new Float32Array(p*m*d),y=new Float32Array(g*m*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,M=S>2?0:-1,b=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];x.set(b,_*m*S),v.set(h,p*m*S);let T=[S,S,S,S,S,S];y.set(T,g*m*S)}let E=new it;E.setAttribute("position",new Tt(x,_)),E.setAttribute("uv",new Tt(v,p)),E.setAttribute("faceIndex",new Tt(y,g)),n.push(new st(E,null)),s>is&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function gd(i,e,t){let n=new An(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function U1(i,e,t){return new Pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function F1(i,e,t){let n=new Float32Array(Ns),s=new U(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function _d(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xd(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}var ql=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:pi});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Lt),new $o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function O1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===nl||d===il)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new ql(m.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,m=d===nl||d===il,_=d===es||d===Ps;if(m||_){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Er(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Er(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function o(h,d){return d===nl?h.mapping=es:d===il&&(h.mapping=Ps),h}function l(h){let d=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Po("WebGLRenderer: "+n+" extension not supported."),s}}}function k1(i,e,t,n){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let v=0,y=x.length;v<y;v+=3){let E=x[v+0],S=x[v+1],R=x[v+2];h.push(E,S,S,R,R,E)}}else{let x=m.array;_=m.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let E=v+0,S=v+1,R=v+2;h.push(E,S,S,R,R,E)}}let p=new(m.count>=65535?Zr:bs)(h,1);p.version=_;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function z1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),t.update(h,n,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=h[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function H1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V1(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*u),R=new qr(S,y,E,u);R.type=Ln,R.needsUpdate=!0;let M=v*4;for(let T=0;T<u;T++){let w=p[T],P=g[T],I=x[T],N=y*E*4*T;for(let D=0;D<w.count;D++){let F=D*M;d===!0&&(s.fromBufferAttribute(w,D),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),m===!0&&(s.fromBufferAttribute(P,D),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),_===!0&&(s.fromBufferAttribute(I,D),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=I.itemSize===4?s.w:1)}}h={count:u,texture:R,size:new le(y,E)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function G1(i,e,t,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var W1={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function X1(i,e,t,n,s){let r=new An(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Ci(e,t):void 0}),a=new An(e,t,{type:mi,depthBuffer:!1,stencilBuffer:!1}),o=new it;o.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let l=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new st(o,l),f=new $i(-1,1,1,-1,0,1),u=null,h=null,d=!1,m,_=null,p=[],g=!1;this.setSize=function(x,v){r.setSize(x,v),a.setSize(x,v);for(let y=0;y<p.length;y++){let E=p[y];E.setSize&&E.setSize(x,v)}},this.setEffects=function(x){p=x,g=p.length>0&&p[0].isRenderPass===!0;let v=r.width,y=r.height;for(let E=0;E<p.length;E++){let S=p[E];S.setSize&&S.setSize(v,y)}},this.begin=function(x,v){if(d||x.toneMapping===Zn&&p.length===0)return!1;if(_=v,v!==null){let y=v.width,E=v.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return g===!1&&x.setRenderTarget(r),m=x.toneMapping,x.toneMapping=Zn,!0},this.hasRenderPass=function(){return g},this.end=function(x,v){x.toneMapping=m,d=!0;let y=r,E=a;for(let S=0;S<p.length;S++){let R=p[S];if(R.enabled!==!1&&(R.render(x,E,y,v),R.needsSwap!==!1)){let M=y;y=E,E=M}}if(u!==x.outputColorSpace||h!==x.toneMapping){u=x.outputColorSpace,h=x.toneMapping,l.defines={},ct.getTransfer(u)===_t&&(l.defines.SRGB_TRANSFER="");let S=W1[h];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(_),x.render(c,f),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Bd=new Kt,Uh=new Ci(1,1),kd=new qr,zd=new No,Hd=new $r,yd=[],vd=[],Md=new Float32Array(16),bd=new Float32Array(9),Sd=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Sd.set(n),i.uniformMatrix2fv(this.addr,!1,Sd),jt(t,n)}}function j1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),jt(t,n)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),jt(t,n)}}function Q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=t.isReversedDepthBuffer()?Gl:Vl,r=Uh):r=Bd,t.setTexture2D(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zd,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hd,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kd,s)}function u_(i){switch(i){case 5126:return q1;case 35664:return Y1;case 35665:return Z1;case 35666:return K1;case 35674:return J1;case 35675:return j1;case 35676:return $1;case 5124:case 35670:return Q1;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function __(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y_(i,e){i.uniform1iv(this.addr,e)}function v_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function b_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function T_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uh:a=Bd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function R_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zd,r[a])}function C_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hd,r[a])}function I_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kd,r[a])}function P_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return T_;case 36295:return E_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Td(t,c===void 0?new Fh(o,i,e):new Oh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Bh(o),Td(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D_=37297,N_=0;function U_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wd=new je;function F_(i){ct._getMatrix(wd,ct.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),o)}else return r}function O_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var B_={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function k_(i,e){let t=B_[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new U;function z_(){ct.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function V_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Da(i){return i!==""}function Rd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(W_,q_)}var X_=new Map;function q_(i,e){let t=at[e];if(t===void 0){let n=X_.get(e);if(n!==void 0)t=at[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(i){return i.replace(Y_,Z_)}function Z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K_={[Ma]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function J_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j_={[es]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function $_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":j_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q_={[Ps]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[tl]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tx[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=J_(t),c=$_(t),f=ex(t),u=nx(t),h=ix(t),d=H_(t),m=V_(r),_=s.createProgram(),p,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?at.tonemapping_pars_fragment:"",t.toneMapping!==Zn?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=kh(a),a=Rd(a,t),a=Cd(a,t),o=kh(o),o=Rd(o,t),o=Cd(o,t),a=Id(a),o=Id(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+p+a,y=x+g+o,E=Ed(s,s.VERTEX_SHADER,v),S=Ed(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(S)||"",D=P.trim(),F=I.trim(),B=N.trim(),q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,S);else{let J=Ad(s,E,"vertex"),j=Ad(s,S,"fragment");We("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+J+`
`+j)}else D!==""?Fe("WebGLProgram: Program Info Log:",D):(F===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:q,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:B,prefix:g}})}s.deleteShader(E),s.deleteShader(S),M=new Tr(s,_),b=G_(s,_)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,D_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var rx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}};function ax(i){return i===ns||i===Aa||i===Ra}function ox(i,e,t,n,s,r){let a=new Yr,o=new zh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,b,T,w,P,I){let N=w.fog,D=P.geometry,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||F,B),W=q&&q.mapping===ba?q.image.height:null,J=d[M.type];M.precision!==null&&(h=n.getMaxPrecision(M.precision),h!==M.precision&&Fe("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=j!==void 0?j.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let ue,Se,K,he;if(J){let et=_i[J];ue=et.vertexShader,Se=et.fragmentShader}else ue=M.vertexShader,Se=M.fragmentShader,o.update(M),K=o.getVertexShaderID(M),he=o.getFragmentShaderID(M);let ie=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,Qe=!!M.map,Ge=!!M.matcap,ee=!!q,ce=!!M.aoMap,se=!!M.lightMap,Te=!!M.bumpMap,ve=!!M.normalMap,Ye=!!M.displacementMap,O=!!M.emissiveMap,Ke=!!M.metalnessMap,Oe=!!M.roughnessMap,Ze=M.anisotropy>0,fe=M.clearcoat>0,gt=M.dispersion>0,L=M.iridescence>0,A=M.sheen>0,H=M.transmission>0,Q=Ze&&!!M.anisotropyMap,ae=fe&&!!M.clearcoatMap,de=fe&&!!M.clearcoatNormalMap,_e=fe&&!!M.clearcoatRoughnessMap,Z=L&&!!M.iridescenceMap,ne=L&&!!M.iridescenceThicknessMap,Re=A&&!!M.sheenColorMap,De=A&&!!M.sheenRoughnessMap,xe=!!M.specularMap,pe=!!M.specularColorMap,Je=!!M.specularIntensityMap,nt=H&&!!M.transmissionMap,dt=H&&!!M.thicknessMap,k=!!M.gradientMap,me=!!M.alphaMap,$=M.alphaTest>0,Ce=!!M.alphaHash,ye=!!M.extensions,oe=Zn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(oe=i.toneMapping);let ze={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:ue,fragmentShader:Se,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:he,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:Ge,envMap:ee,envMapMode:ee&&q.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:se,bumpMap:Te,normalMap:ve,displacementMap:Ye,emissiveMap:O,normalMapObjectSpace:ve&&M.normalMapType===Kf,normalMapTangentSpace:ve&&M.normalMapType===Ia,packedNormalMap:ve&&M.normalMapType===Ia&&ax(M.normalMap.format),metalnessMap:Ke,roughnessMap:Oe,anisotropy:Ze,anisotropyMap:Q,clearcoat:fe,clearcoatMap:ae,clearcoatNormalMap:de,clearcoatRoughnessMap:_e,dispersion:gt,iridescence:L,iridescenceMap:Z,iridescenceThicknessMap:ne,sheen:A,sheenColorMap:Re,sheenRoughnessMap:De,specularMap:xe,specularColorMap:pe,specularIntensityMap:Je,transmission:H,transmissionMap:nt,thicknessMap:dt,gradientMap:k,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:$,alphaHash:Ce,combine:M.combine,mapUv:Qe&&m(M.map.channel),aoMapUv:ce&&m(M.aoMap.channel),lightMapUv:se&&m(M.lightMap.channel),bumpMapUv:Te&&m(M.bumpMap.channel),normalMapUv:ve&&m(M.normalMap.channel),displacementMapUv:Ye&&m(M.displacementMap.channel),emissiveMapUv:O&&m(M.emissiveMap.channel),metalnessMapUv:Ke&&m(M.metalnessMap.channel),roughnessMapUv:Oe&&m(M.roughnessMap.channel),anisotropyMapUv:Q&&m(M.anisotropyMap.channel),clearcoatMapUv:ae&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(M.sheenRoughnessMap.channel),specularMapUv:xe&&m(M.specularMap.channel),specularColorMapUv:pe&&m(M.specularColorMap.channel),specularIntensityMapUv:Je&&m(M.specularIntensityMap.channel),transmissionMapUv:nt&&m(M.transmissionMap.channel),thicknessMapUv:dt&&m(M.thicknessMap.channel),alphaMapUv:me&&m(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ve||Ze),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Qe||me),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&ve===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:O&&M.emissiveMap.isVideoTexture===!0&&ct.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$e,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ye&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&M.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)b.push(T),b.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(g(b,M),x(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function g(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),M.push(a.mask)}function v(M){let b=d[M.type],T;if(b){let w=_i[b];T=ud.clone(w.uniforms)}else T=M.uniforms;return T}function y(M,b){let T=f.get(b);return T!==void 0?++T.usedTimes:(T=new sx(i,b,M,s),c.push(T),f.set(b,T)),T}function E(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:R}}function lx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,_,p,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=m,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=g),e++,x}function l(h,d,m,_,p,g){let x=o(h,d,m,_,p,g);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):t.push(x)}function c(h,d,m,_,p,g){let x=o(h,d,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function f(h,d){t.length>1&&t.sort(h||cx),n.length>1&&n.sort(d||Ld),s.length>1&&s.sort(d||Ld)}function u(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function hx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dd,i.set(n,[a])):s>=r.length?(a=new Dd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new be};break;case"SpotLight":t={position:new U,direction:new U,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new ux,t=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new qe,a=new qe;function o(c){let f=0,u=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,v=0,y=0,E=0,S=0,R=0;c.sort(px);for(let b=0,T=c.length;b<T;b++){let w=c[b],P=w.color,I=w.intensity,N=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ns?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=P.r*I,u+=P.g*I,h+=P.b*I;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],I);R++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,q=t.get(w);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=w.shadow.matrix,x++}n.directional[d]=F,d++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(P).multiplyScalar(I),F.distance=N,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[_]=F;let B=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,B.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[_]=B.matrix,w.castShadow){let q=t.get(w);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=D,y++}_++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(P).multiplyScalar(I),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=F,p++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let B=w.shadow,q=t.get(w);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=w.shadow.matrix,v++}n.point[m]=F,m++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(I),F.groundColor.copy(w.groundColor).multiplyScalar(I),n.hemi[g]=F,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let M=n.hash;(M.directionalLength!==d||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==p||M.hemiLength!==g||M.numDirectionalShadows!==x||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==E||M.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,M.directionalLength=d,M.pointLength=m,M.spotLength=_,M.rectAreaLength=p,M.hemiLength=g,M.numDirectionalShadows=x,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=E,M.numLightProbes=R,n.version=dx++)}function l(c,f){let u=0,h=0,d=0,m=0,_=0,p=f.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let v=c[g];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Nd(i){let e=new mx(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function f(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function gx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nd(i),e.set(s,[o])):r>=a.length?(o=new Nd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`,yx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],vx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ud=new qe,La=new U,Nh=new U;function Mx(i,e,t){let n=new ur,s=new le,r=new le,a=new mt,o=new Go,l=new Wo,c={},f=t.maxTextureSize,u={[Xn]:an,[an]:Xn,[$e]:$e},h=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:_x,fragmentShader:xx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new it;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(S,R,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===el&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ma);let b=i.getRenderTarget(),T=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(pi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=g!==this.type;I&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=S.length;N<D;N++){let F=S[N],B=F.shadow;if(B===void 0){Fe("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xr){if(F.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new An(s.x,s.y,{format:ns,type:mi,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Ci(s.x,s.y,Ln),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=ai,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Bt,B.map.depthTexture.magFilter=Bt}else F.isPointLight?(B.map=new ql(s.x),B.map.depthTexture=new Oo(s.x,Jn)):(B.map=new An(s.x,s.y),B.map.depthTexture=new Ci(s.x,s.y,Jn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=ai,this.type===Ma?(B.map.depthTexture.compareFunction=W?Gl:Vl,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Bt,B.map.depthTexture.magFilter=Bt);B.camera.updateProjectionMatrix()}let J=B.map.isWebGLCubeRenderTarget?6:1;for(let j=0;j<J;j++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,j),i.clear();else{j===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(j);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}if(F.isPointLight){let Y=B.camera,Me=B.matrix,ue=F.distance||Y.far;ue!==Y.far&&(Y.far=ue,Y.updateProjectionMatrix()),La.setFromMatrixPosition(F.matrixWorld),Y.position.copy(La),Nh.copy(Y.position),Nh.add(yx[j]),Y.up.copy(vx[j]),Y.lookAt(Nh),Y.updateMatrixWorld(),Me.makeTranslation(-La.x,-La.y,-La.z),Ud.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ud,Y.coordinateSystem,Y.reversedDepth)}else B.updateMatrices(F);n=B.getFrustum(),y(R,M,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===xr&&x(B,M),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(b,T,w)};function x(S,R){let M=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new An(s.x,s.y,{format:ns,type:mi})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,M,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,M,d,_,null)}function v(S,R,M,b){let T=null,w=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)T=w;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=T.uuid,I=R.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let D=N[I];D===void 0&&(D=T.clone(),N[I]=D,R.addEventListener("dispose",E)),T=D}if(T.visible=R.visible,T.wireframe=R.wireframe,b===xr?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=M}return T}function y(S,R,M,b,T){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===xr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let I=e.update(S),N=S.material;if(Array.isArray(N)){let D=I.groups;for(let F=0,B=D.length;F<B;F++){let q=D[F],W=N[q.materialIndex];if(W&&W.visible){let J=v(S,W,b,T);S.onBeforeShadow(i,S,R,M,I,J,q),i.renderBufferDirect(M,null,I,J,S,q),S.onAfterShadow(i,S,R,M,I,J,q)}}}else if(N.visible){let D=v(S,N,b,T);S.onBeforeShadow(i,S,R,M,I,D,null),i.renderBufferDirect(M,null,I,D,S,null),S.onAfterShadow(i,S,R,M,I,D,null)}}let P=S.children;for(let I=0,N=P.length;I<N;I++)y(P[I],R,M,b,T)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let b=c[M],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function bx(i,e){function t(){let k=!1,me=new mt,$=null,Ce=new mt(0,0,0,0);return{setMask:function(ye){$!==ye&&!k&&(i.colorMask(ye,ye,ye,ye),$=ye)},setLocked:function(ye){k=ye},setClear:function(ye,oe,ze,et,Ut){Ut===!0&&(ye*=et,oe*=et,ze*=et),me.set(ye,oe,ze,et),Ce.equals(me)===!1&&(i.clearColor(ye,oe,ze,et),Ce.copy(me))},reset:function(){k=!1,$=null,Ce.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,$=null,Ce=null,ye=null;return{setReversed:function(oe){if(me!==oe){let ze=e.get("EXT_clip_control");oe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),me=oe;let et=ye;ye=null,this.setClear(et)}},getReversed:function(){return me},setTest:function(oe){oe?ie(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(oe){$!==oe&&!k&&(i.depthMask(oe),$=oe)},setFunc:function(oe){if(me&&(oe=rd[oe]),Ce!==oe){switch(oe){case So:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=oe}},setLocked:function(oe){k=oe},setClear:function(oe){ye!==oe&&(ye=oe,me&&(oe=1-oe),i.clearDepth(oe))},reset:function(){k=!1,$=null,Ce=null,ye=null,me=!1}}}function s(){let k=!1,me=null,$=null,Ce=null,ye=null,oe=null,ze=null,et=null,Ut=null;return{setTest:function(yt){k||(yt?ie(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(yt){me!==yt&&!k&&(i.stencilMask(yt),me=yt)},setFunc:function(yt,vi,ei){($!==yt||Ce!==vi||ye!==ei)&&(i.stencilFunc(yt,vi,ei),$=yt,Ce=vi,ye=ei)},setOp:function(yt,vi,ei){(oe!==yt||ze!==vi||et!==ei)&&(i.stencilOp(yt,vi,ei),oe=yt,ze=vi,et=ei)},setLocked:function(yt){k=yt},setClear:function(yt){Ut!==yt&&(i.clearStencil(yt),Ut=yt)},reset:function(){k=!1,me=null,$=null,Ce=null,ye=null,oe=null,ze=null,et=null,Ut=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,v=null,y=null,E=null,S=null,R=null,M=new be(0,0,0),b=0,T=!1,w=null,P=null,I=null,N=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let J=null,j={},Y=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),ue=new mt().fromArray(Y),Se=new mt().fromArray(Me);function K(k,me,$,Ce){let ye=new Uint8Array(4),oe=i.createTexture();i.bindTexture(k,oe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<$;ze++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(me+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return oe}let he={};he[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(_s),Te(!1),ve(nh),ie(i.CULL_FACE),ce(pi);function ie(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function Le(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function ke(k,me){return h[k]!==me?(i.bindFramebuffer(k,me),h[k]=me,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ue(k,me){let $=m,Ce=!1;if(k){$=d.get(me),$===void 0&&($=[],d.set(me,$));let ye=k.textures;if($.length!==ye.length||$[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ze=ye.length;oe<ze;oe++)$[oe]=i.COLOR_ATTACHMENT0+oe;$.length=ye.length,Ce=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers($)}function Qe(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Ge={[Ki]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};Ge[Cf]=i.MIN,Ge[If]=i.MAX;let ee={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(k,me,$,Ce,ye,oe,ze,et,Ut,yt){if(k===pi){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),k!==wf){if(k!==g||yt!==T){if((x!==Ki||E!==Ki)&&(i.blendEquation(i.FUNC_ADD),x=Ki,E=Ki),yt)switch(k){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",k);break}else switch(k){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",k);break}v=null,y=null,S=null,R=null,M.set(0,0,0),b=0,g=k,T=yt}return}ye=ye||me,oe=oe||$,ze=ze||Ce,(me!==x||ye!==E)&&(i.blendEquationSeparate(Ge[me],Ge[ye]),x=me,E=ye),($!==v||Ce!==y||oe!==S||ze!==R)&&(i.blendFuncSeparate(ee[$],ee[Ce],ee[oe],ee[ze]),v=$,y=Ce,S=oe,R=ze),(et.equals(M)===!1||Ut!==b)&&(i.blendColor(et.r,et.g,et.b,Ut),M.copy(et),b=Ut),g=k,T=!1}function se(k,me){k.side===$e?Le(i.CULL_FACE):ie(i.CULL_FACE);let $=k.side===an;me&&($=!$),Te($),k.blending===gs&&k.transparent===!1?ce(pi):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ce=k.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),O(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function ve(k){k!==Tf?(ie(i.CULL_FACE),k!==P&&(k===nh?i.cullFace(i.BACK):k===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),P=k}function Ye(k){k!==I&&(B&&i.lineWidth(k),I=k)}function O(k,me,$){k?(ie(i.POLYGON_OFFSET_FILL),(N!==me||D!==$)&&(N=me,D=$,a.getReversed()&&(me=-me),i.polygonOffset(me,$))):Le(i.POLYGON_OFFSET_FILL)}function Ke(k){k?ie(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Oe(k){k===void 0&&(k=i.TEXTURE0+F-1),J!==k&&(i.activeTexture(k),J=k)}function Ze(k,me,$){$===void 0&&(J===null?$=i.TEXTURE0+F-1:$=J);let Ce=j[$];Ce===void 0&&(Ce={type:void 0,texture:void 0},j[$]=Ce),(Ce.type!==k||Ce.texture!==me)&&(J!==$&&(i.activeTexture($),J=$),i.bindTexture(k,me||he[k]),Ce.type=k,Ce.texture=me)}function fe(){let k=j[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(k){We("WebGLState:",k)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(k){We("WebGLState:",k)}}function A(){try{i.texSubImage2D(...arguments)}catch(k){We("WebGLState:",k)}}function H(){try{i.texSubImage3D(...arguments)}catch(k){We("WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){We("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){We("WebGLState:",k)}}function de(){try{i.texStorage2D(...arguments)}catch(k){We("WebGLState:",k)}}function _e(){try{i.texStorage3D(...arguments)}catch(k){We("WebGLState:",k)}}function Z(){try{i.texImage2D(...arguments)}catch(k){We("WebGLState:",k)}}function ne(){try{i.texImage3D(...arguments)}catch(k){We("WebGLState:",k)}}function Re(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function De(k,me){u[k]!==me&&(i.pixelStorei(k,me),u[k]=me)}function xe(k){ue.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function pe(k){Se.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Se.copy(k))}function Je(k,me){let $=c.get(me);$===void 0&&($=new WeakMap,c.set(me,$));let Ce=$.get(k);Ce===void 0&&(Ce=i.getUniformBlockIndex(me,k.name),$.set(k,Ce))}function nt(k,me){let Ce=c.get(me).get(k);l.get(me)!==Ce&&(i.uniformBlockBinding(me,Ce,k.__bindingPointIndex),l.set(me,Ce))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},J=null,j={},h={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,v=null,y=null,E=null,S=null,R=null,M=new be(0,0,0),b=0,T=!1,w=null,P=null,I=null,N=null,D=null,ue.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Le,bindFramebuffer:ke,drawBuffers:Ue,useProgram:Qe,setBlending:ce,setMaterial:se,setFlipSided:Te,setCullFace:ve,setLineWidth:Ye,setPolygonOffset:O,setScissorTest:Ke,activeTexture:Oe,bindTexture:Ze,unbindTexture:fe,compressedTexImage2D:gt,compressedTexImage3D:L,texImage2D:Z,texImage3D:ne,pixelStorei:De,getParameter:Re,updateUBOMapping:Je,uniformBlockBinding:nt,texStorage2D:de,texStorage3D:_e,texSubImage2D:A,texSubImage3D:H,compressedTexSubImage2D:Q,compressedTexSubImage3D:ae,scissor:xe,viewport:pe,reset:dt}}function Sx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,f=new WeakMap,u=new Set,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,A){return m?new OffscreenCanvas(L,A):ir("canvas")}function p(L,A,H){let Q=1,ae=gt(L);if((ae.width>H||ae.height>H)&&(Q=H/Math.max(ae.width,ae.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(Q*ae.width),_e=Math.floor(Q*ae.height);h===void 0&&(h=_(de,_e));let Z=A?_(de,_e):h;return Z.width=de,Z.height=_e,Z.getContext("2d").drawImage(L,0,0,de,_e),Fe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+de+"x"+_e+")."),Z}else return"data"in L&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function g(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,A,H,Q,ae,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;Q&&(_e=e.get("EXT_texture_norm16"),_e||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.R16_EXT),H===i.SHORT&&_e&&(Z=_e.R16_SNORM_EXT)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),A===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RG16_EXT),H===i.SHORT&&_e&&(Z=_e.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RGB16_EXT),H===i.SHORT&&_e&&(Z=_e.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){let ne=de?Wr:ct.getTransfer(ae);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=ne===_t?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RGBA16_EXT),H===i.SHORT&&_e&&(Z=_e.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function E(L,A){let H;return L?A===null||A===Jn||A===Mr?H=i.DEPTH24_STENCIL8:A===Ln?H=i.DEPTH32F_STENCIL8:A===vr&&(H=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Jn||A===Mr?H=i.DEPTH_COMPONENT24:A===Ln?H=i.DEPTH_COMPONENT32F:A===vr&&(H=i.DEPTH_COMPONENT16),H}function S(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bt&&L.minFilter!==Lt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){let A=L.target;A.removeEventListener("dispose",R),b(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function M(L){let A=L.target;A.removeEventListener("dispose",M),w(A)}function b(L){let A=n.get(L);if(A.__webglInit===void 0)return;let H=L.source,Q=d.get(H);if(Q){let ae=Q[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(L),Object.keys(Q).length===0&&d.delete(H)}n.remove(L)}function T(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let H=L.source,Q=d.get(H);delete Q[A.__cacheKey],a.memory.textures--}function w(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let ae=0;ae<A.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(A.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=L.textures;for(let Q=0,ae=H.length;Q<ae;Q++){let de=n.get(H[Q]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(L)}let P=0;function I(){P=0}function N(){return P}function D(L){P=L}function F(){let L=P;return L>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function B(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function q(L,A){let H=n.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let Q=L.image;if(Q===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(H,L,A);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function W(L,A){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Le(H,L,A);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function J(L,A){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Le(H,L,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function j(L,A){let H=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){ke(H,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let Y={[nn]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[tr]:i.MIRRORED_REPEAT},Me={[Bt]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ue={[Jf]:i.NEVER,[td]:i.ALWAYS,[jf]:i.LESS,[Vl]:i.LEQUAL,[$f]:i.EQUAL,[Gl]:i.GEQUAL,[Qf]:i.GREATER,[ed]:i.NOTEQUAL};function Se(L,A){if(A.type===Ln&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Lt||A.magFilter===yr||A.magFilter===Ls||A.magFilter===Kn||A.minFilter===Lt||A.minFilter===yr||A.minFilter===Ls||A.minFilter===Kn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Y[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Me[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ue[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bt||A.minFilter!==Ls&&A.minFilter!==Kn||A.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function K(L,A){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",R));let Q=A.source,ae=d.get(Q);ae===void 0&&(ae={},d.set(Q,ae));let de=B(A);if(de!==L.__cacheKey){ae[de]===void 0&&(ae[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ae[de].usedTimes++;let _e=ae[L.__cacheKey];_e!==void 0&&(ae[L.__cacheKey].usedTimes--,_e.usedTimes===0&&T(A)),L.__cacheKey=de,L.__webglTexture=ae[de].texture}return H}function he(L,A,H){return Math.floor(Math.floor(L/H)/A)}function ie(L,A,H,Q){let de=L.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,Q,A.data);else{de.sort((De,xe)=>De.start-xe.start);let _e=0;for(let De=1;De<de.length;De++){let xe=de[_e],pe=de[De],Je=xe.start+xe.count,nt=he(pe.start,A.width,4),dt=he(xe.start,A.width,4);pe.start<=Je+1&&nt===dt&&he(pe.start+pe.count-1,A.width,4)===nt?xe.count=Math.max(xe.count,pe.start+pe.count-xe.start):(++_e,de[_e]=pe)}de.length=_e+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let De=0,xe=de.length;De<xe;De++){let pe=de[De],Je=Math.floor(pe.start/4),nt=Math.ceil(pe.count/4),dt=Je%A.width,k=Math.floor(Je/A.width),me=nt,$=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,dt,k,me,$,H,Q,A.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Le(L,A,H){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let ae=K(L,A),de=A.source;t.bindTexture(Q,L.__webglTexture,i.TEXTURE0+H);let _e=n.get(de);if(de.version!==_e.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let $=ct.getPrimaries(ct.workingColorSpace),Ce=A.colorSpace===Ui?null:ct.getPrimaries(A.colorSpace),ye=A.colorSpace===Ui||$===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ne=p(A.image,!1,s.maxTextureSize);ne=fe(A,ne);let Re=r.convert(A.format,A.colorSpace),De=r.convert(A.type),xe=y(A.internalFormat,Re,De,A.normalized,A.colorSpace,A.isVideoTexture);Se(Q,A);let pe,Je=A.mipmaps,nt=A.isVideoTexture!==!0,dt=_e.__version===void 0||ae===!0,k=de.dataReady,me=S(A,ne);if(A.isDepthTexture)xe=E(A.format===ts,A.type),dt&&(nt?t.texStorage2D(i.TEXTURE_2D,1,xe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,xe,ne.width,ne.height,0,Re,De,null));else if(A.isDataTexture)if(Je.length>0){nt&&dt&&t.texStorage2D(i.TEXTURE_2D,me,xe,Je[0].width,Je[0].height);for(let $=0,Ce=Je.length;$<Ce;$++)pe=Je[$],nt?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,pe.width,pe.height,Re,De,pe.data):t.texImage2D(i.TEXTURE_2D,$,xe,pe.width,pe.height,0,Re,De,pe.data);A.generateMipmaps=!1}else nt?(dt&&t.texStorage2D(i.TEXTURE_2D,me,xe,ne.width,ne.height),k&&ie(A,ne,Re,De)):t.texImage2D(i.TEXTURE_2D,0,xe,ne.width,ne.height,0,Re,De,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,Je[0].width,Je[0].height,ne.depth);for(let $=0,Ce=Je.length;$<Ce;$++)if(pe=Je[$],A.format!==Dn)if(Re!==null)if(nt){if(k)if(A.layerUpdates.size>0){let ye=Rh(pe.width,pe.height,A.format,A.type);for(let oe of A.layerUpdates){let ze=pe.data.subarray(oe*ye/pe.data.BYTES_PER_ELEMENT,(oe+1)*ye/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,oe,pe.width,pe.height,1,Re,ze)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,pe.width,pe.height,ne.depth,Re,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,xe,pe.width,pe.height,ne.depth,0,pe.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,pe.width,pe.height,ne.depth,Re,De,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,xe,pe.width,pe.height,ne.depth,0,Re,De,pe.data)}else{nt&&dt&&t.texStorage2D(i.TEXTURE_2D,me,xe,Je[0].width,Je[0].height);for(let $=0,Ce=Je.length;$<Ce;$++)pe=Je[$],A.format!==Dn?Re!==null?nt?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,pe.width,pe.height,Re,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,$,xe,pe.width,pe.height,0,pe.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,pe.width,pe.height,Re,De,pe.data):t.texImage2D(i.TEXTURE_2D,$,xe,pe.width,pe.height,0,Re,De,pe.data)}else if(A.isDataArrayTexture)if(nt){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,ne.width,ne.height,ne.depth),k)if(A.layerUpdates.size>0){let $=Rh(ne.width,ne.height,A.format,A.type);for(let Ce of A.layerUpdates){let ye=ne.data.subarray(Ce*$/ne.data.BYTES_PER_ELEMENT,(Ce+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ne.width,ne.height,1,Re,De,ye)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Re,De,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ne.width,ne.height,ne.depth,0,Re,De,ne.data);else if(A.isData3DTexture)nt?(dt&&t.texStorage3D(i.TEXTURE_3D,me,xe,ne.width,ne.height,ne.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Re,De,ne.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ne.width,ne.height,ne.depth,0,Re,De,ne.data);else if(A.isFramebufferTexture){if(dt)if(nt)t.texStorage2D(i.TEXTURE_2D,me,xe,ne.width,ne.height);else{let $=ne.width,Ce=ne.height;for(let ye=0;ye<me;ye++)t.texImage2D(i.TEXTURE_2D,ye,xe,$,Ce,0,Re,De,null),$>>=1,Ce>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ne.parentNode!==$){$.appendChild(ne),u.add(A),$.onpaint=et=>{let Ut=et.changedElements;for(let yt of u)Ut.includes(yt.image)&&(yt.needsUpdate=!0)},$.requestPaint();return}let Ce=0,ye=i.RGBA,oe=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Ce,ye,oe,ze,ne),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Je.length>0){if(nt&&dt){let $=gt(Je[0]);t.texStorage2D(i.TEXTURE_2D,me,xe,$.width,$.height)}for(let $=0,Ce=Je.length;$<Ce;$++)pe=Je[$],nt?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Re,De,pe):t.texImage2D(i.TEXTURE_2D,$,xe,Re,De,pe);A.generateMipmaps=!1}else if(nt){if(dt){let $=gt(ne);t.texStorage2D(i.TEXTURE_2D,me,xe,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,De,ne)}else t.texImage2D(i.TEXTURE_2D,0,xe,Re,De,ne);g(A)&&x(Q),_e.__version=de.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ke(L,A,H){if(A.image.length!==6)return;let Q=K(L,A),ae=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let de=n.get(ae);if(ae.version!==de.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let _e=ct.getPrimaries(ct.workingColorSpace),Z=A.colorSpace===Ui?null:ct.getPrimaries(A.colorSpace),ne=A.colorSpace===Ui||_e===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Re=A.isCompressedTexture||A.image[0].isCompressedTexture,De=A.image[0]&&A.image[0].isDataTexture,xe=[];for(let oe=0;oe<6;oe++)!Re&&!De?xe[oe]=p(A.image[oe],!0,s.maxCubemapSize):xe[oe]=De?A.image[oe].image:A.image[oe],xe[oe]=fe(A,xe[oe]);let pe=xe[0],Je=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),dt=y(A.internalFormat,Je,nt,A.normalized,A.colorSpace),k=A.isVideoTexture!==!0,me=de.__version===void 0||Q===!0,$=ae.dataReady,Ce=S(A,pe);Se(i.TEXTURE_CUBE_MAP,A);let ye;if(Re){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,dt,pe.width,pe.height);for(let oe=0;oe<6;oe++){ye=xe[oe].mipmaps;for(let ze=0;ze<ye.length;ze++){let et=ye[ze];A.format!==Dn?Je!==null?k?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,0,0,et.width,et.height,Je,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,dt,et.width,et.height,0,et.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,0,0,et.width,et.height,Je,nt,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,dt,et.width,et.height,0,Je,nt,et.data)}}}else{if(ye=A.mipmaps,k&&me){ye.length>0&&Ce++;let oe=gt(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,dt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(De){k?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,xe[oe].width,xe[oe].height,Je,nt,xe[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,xe[oe].width,xe[oe].height,0,Je,nt,xe[oe].data);for(let ze=0;ze<ye.length;ze++){let Ut=ye[ze].image[oe].image;k?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,0,0,Ut.width,Ut.height,Je,nt,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,dt,Ut.width,Ut.height,0,Je,nt,Ut.data)}}else{k?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Je,nt,xe[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,Je,nt,xe[oe]);for(let ze=0;ze<ye.length;ze++){let et=ye[ze];k?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,0,0,Je,nt,et.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,dt,Je,nt,et.image[oe])}}}g(A)&&x(i.TEXTURE_CUBE_MAP),de.__version=ae.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ue(L,A,H,Q,ae,de){let _e=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),ne=y(H.internalFormat,_e,Z,H.normalized,H.colorSpace),Re=n.get(A),De=n.get(H);if(De.__renderTarget=A,!Re.__hasExternalTextures){let xe=Math.max(1,A.width>>de),pe=Math.max(1,A.height>>de);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,de,ne,xe,pe,A.depth,0,_e,Z,null):t.texImage2D(ae,de,ne,xe,pe,0,_e,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ae,De.__webglTexture,0,Ke(A)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ae,De.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(L,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let Q=A.depthTexture,ae=Q&&Q.isDepthTexture?Q.type:null,de=E(A.stencilBuffer,ae),_e=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Oe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),de,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),de,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,de,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,L)}else{let Q=A.textures;for(let ae=0;ae<Q.length;ae++){let de=Q[ae],_e=r.convert(de.format,de.colorSpace),Z=r.convert(de.type),ne=y(de.internalFormat,_e,Z,de.normalized,de.colorSpace);Oe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),ne,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(L,A,H){let Q=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(A.depthTexture);if(ae.__renderTarget=A,(!ae.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,A.depthTexture.addEventListener("dispose",R)),ae.__webglTexture===void 0){ae.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Se(i.TEXTURE_CUBE_MAP,A.depthTexture);let Re=r.convert(A.depthTexture.format),De=r.convert(A.depthTexture.type),xe;A.depthTexture.format===ai?xe=i.DEPTH_COMPONENT24:A.depthTexture.format===ts&&(xe=i.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,xe,A.width,A.height,0,Re,De,null)}}else q(A.depthTexture,0);let de=ae.__webglTexture,_e=Ke(A),Z=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ne=A.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ai)Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Z,de,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Z,de,0);else if(A.depthTexture.format===ts)Oe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Z,de,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Z,de,0);else throw new Error("Unknown depthTexture format")}function ee(L){let A=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",ae)};Q.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=Q}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let Q=0;Q<6;Q++)Ge(A.__webglFramebuffer[Q],L,Q);else{let Q=L.texture.mipmaps;Q&&Q.length>0?Ge(A.__webglFramebuffer[0],L,0):Ge(A.__webglFramebuffer,L,0)}else if(H){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=i.createRenderbuffer(),Qe(A.__webglDepthbuffer[Q],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,de)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Qe(A.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,de)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(L,A,H){let Q=n.get(L);A!==void 0&&Ue(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ee(L)}function se(L){let A=L.texture,H=n.get(L),Q=n.get(A);L.addEventListener("dispose",M);let ae=L.textures,de=L.isWebGLCubeRenderTarget===!0,_e=ae.length>1;if(_e||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,a.memory.textures++),de){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let ne=0;ne<A.mipmaps.length;ne++)H.__webglFramebuffer[Z][ne]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Z=0,ne=ae.length;Z<ne;Z++){let Re=n.get(ae[Z]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Oe(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<ae.length;Z++){let ne=ae[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let Re=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),xe=y(ne.internalFormat,Re,De,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),pe=Ke(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,xe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Se(i.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)Ue(H.__webglFramebuffer[Z][ne],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne);else Ue(H.__webglFramebuffer[Z],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(A)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let Z=0,ne=ae.length;Z<ne;Z++){let Re=ae[Z],De=n.get(Re),xe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,De.__webglTexture),Se(xe,Re),Ue(H.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+Z,xe,0),g(Re)&&x(xe)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,Q.__webglTexture),Se(Z,A),A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)Ue(H.__webglFramebuffer[ne],L,A,i.COLOR_ATTACHMENT0,Z,ne);else Ue(H.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,Z,0);g(A)&&x(Z),t.unbindTexture()}L.depthBuffer&&ee(L)}function Te(L){let A=L.textures;for(let H=0,Q=A.length;H<Q;H++){let ae=A[H];if(g(ae)){let de=v(L),_e=n.get(ae).__webglTexture;t.bindTexture(de,_e),x(de),t.unbindTexture()}}}let ve=[],Ye=[];function O(L){if(L.samples>0){if(Oe(L)===!1){let A=L.textures,H=L.width,Q=L.height,ae=i.COLOR_BUFFER_BIT,de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(L),Z=A.length>1;if(Z)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ne=L.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Re]);let De=n.get(A[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,ae,i.NEAREST),l===!0&&(ve.length=0,Ye.length=0,ve.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ve.push(de),Ye.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Re]);let De=n.get(A[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ke(L){return Math.min(s.maxSamples,L.samples)}function Oe(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(L){let A=a.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function fe(L,A){let H=L.colorSpace,Q=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==pn&&H!==Ui&&(ct.getTransfer(H)===_t?(Q!==Dn||ae!==Sn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),A}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=N,this.setTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=ce,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Tx(i,e){function t(n,s=Ui){let r,a=ct.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===yh)return i.RGB;if(n===Dn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===Ea||n===wa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===Aa||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Sl||n===Tl||n===El||n===wl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===zl||n===Ra||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:Ex,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Vh,g={},x=t.getContextAttributes(),v=null,y=null,E=[],S=[],R=new le,M=null,b=new Xt;b.viewport=new mt;let T=new Xt;T.viewport=new mt;let w=[b,T],P=new Qo,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=E[K];return he===void 0&&(he=new ar,E[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=E[K];return he===void 0&&(he=new ar,E[K]=he),he.getGripSpace()},this.getHand=function(K){let he=E[K];return he===void 0&&(he=new ar,E[K]=he),he.getHandSpace()};function D(K){let he=S.indexOf(K.inputSource);if(he===-1)return;let ie=E[he];ie!==void 0&&(ie.update(K.inputSource,K.frame,c||a),ie.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let K=0;K<E.length;K++){let he=S[K];he!==null&&(S[K]=null,E[K].disconnect(he))}I=null,N=null,p.reset();for(let K in g)delete g[K];e.setRenderTarget(v),d=null,h=null,u=null,s=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Le=null,ke=null;x.depth&&(ke=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?ts:ai,Le=x.stencil?Mr:Jn);let Ue={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new An(h.textureWidth,h.textureHeight,{format:Dn,type:Sn,depthTexture:new Ci(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new An(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(K){for(let he=0;he<K.removed.length;he++){let ie=K.removed[he],Le=S.indexOf(ie);Le>=0&&(S[Le]=null,E[Le].disconnect(ie))}for(let he=0;he<K.added.length;he++){let ie=K.added[he],Le=S.indexOf(ie);if(Le===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=S.length){S.push(ie),Le=Ue;break}else if(S[Ue]===null){S[Ue]=ie,Le=Ue;break}if(Le===-1)break}let ke=E[Le];ke&&ke.connect(ie)}}let q=new U,W=new U;function J(K,he,ie){q.setFromMatrixPosition(he.matrixWorld),W.setFromMatrixPosition(ie.matrixWorld);let Le=q.distanceTo(W),ke=he.projectionMatrix.elements,Ue=ie.projectionMatrix.elements,Qe=ke[14]/(ke[10]-1),Ge=ke[14]/(ke[10]+1),ee=(ke[9]+1)/ke[5],ce=(ke[9]-1)/ke[5],se=(ke[8]-1)/ke[0],Te=(Ue[8]+1)/Ue[0],ve=Qe*se,Ye=Qe*Te,O=Le/(-se+Te),Ke=O*-se;if(he.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ke),K.translateZ(O),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ke[10]===-1)K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Oe=Qe+O,Ze=Ge+O,fe=ve-Ke,gt=Ye+(Le-Ke),L=ee*Ge/Ze*Oe,A=ce*Ge/Ze*Oe;K.projectionMatrix.makePerspective(fe,gt,L,A,Oe,Ze),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,ie=K.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),P.near=T.near=b.near=he,P.far=T.far=b.far=ie,(I!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,N=P.far),P.layers.mask=K.layers.mask|6,b.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let Le=K.parent,ke=P.cameras;j(P,Le);for(let Ue=0;Ue<ke.length;Ue++)j(ke[Ue],Le);ke.length===2?J(P,b,T):P.projectionMatrix.copy(b.projectionMatrix),Y(K,P,Le)};function Y(K,he,ie){ie===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return g[K]};let Me=null;function ue(K,he){if(f=he.getViewerPose(c||a),m=he,f!==null){let ie=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Le=!1;ie.length!==P.cameras.length&&(P.cameras.length=0,Le=!0);for(let Ge=0;Ge<ie.length;Ge++){let ee=ie[Ge],ce=null;if(d!==null)ce=d.getViewport(ee);else{let Te=u.getViewSubImage(h,ee);ce=Te.viewport,Ge===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let se=w[Ge];se===void 0&&(se=new Xt,se.layers.enable(Ge),se.viewport=new mt,w[Ge]=se),se.matrix.fromArray(ee.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ee.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ce.x,ce.y,ce.width,ce.height),Ge===0&&(P.matrix.copy(se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Le===!0&&P.cameras.push(se)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ge=u.getDepthInformation(ie[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,s.renderState)}if(ke&&ke.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ge=0;Ge<ie.length;Ge++){let ee=ie[Ge].camera;if(ee){let ce=g[ee];ce||(ce=new Qr,g[ee]=ce);let se=u.getCameraImage(ee);ce.sourceTexture=se}}}}for(let ie=0;ie<E.length;ie++){let Le=S[ie],ke=E[ie];Le!==null&&ke!==void 0&&ke.update(Le,he,c||a)}Me&&Me(K,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let Se=new Fd;Se.setAnimationLoop(ue),this.setAnimationLoop=function(K){Me=K},this.dispose=function(){}}},Ax=new qe,Vd=new je;Vd.set(-1,0,0,0,1,0,0,0,1);function Rx(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Eh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===an&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===an&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),v=x.envMap,y=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(m(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(x,E);let S=e.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function f(x){let v=u();x.__bindingPointIndex=v;let y=i.createBuffer(),E=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return We("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let v=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,R=y.length;S<R;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,T=M.length;b<T;b++){let w=M[b];if(d(w,S,b,E)===!0){let P=w.__offset,I=Array.isArray(w.value)?w.value:[w.value],N=0;for(let D=0;D<I.length;D++){let F=I[D],B=_(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+N,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):ArrayBuffer.isView(F)?w.__data.set(new F.constructor(F.buffer,F.byteOffset,w.__data.length)):(F.toArray(w.__data,N),N+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,y,E){let S=x.value,R=v+"_"+y;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:ArrayBuffer.isView(S)?E[R]=S.slice():E[R]=S.clone(),!0;{let M=E[R];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return E[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function m(x){let v=x.uniforms,y=0,E=16;for(let R=0,M=v.length;R<M;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,w=b.length;T<w;T++){let P=b[T],I=Array.isArray(P.value)?P.value:[P.value];for(let N=0,D=I.length;N<D;N++){let F=I[N],B=_(F),q=y%E,W=q%B.boundary,J=q+W;y+=W,J!==0&&E-J<B.storage&&(y+=E-J),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=B.storage}}}let S=y%E;return S>0&&(y+=E-S),x.__size=y,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Px(){return gi===null&&(gi=new hr(Ix,16,16,ns,mi),gi.name="DFG_LUT",gi.minFilter=Lt,gi.magFilter=Lt,gi.wrapS=On,gi.wrapT=On,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Yl=class{constructor(e={}){let{canvas:t=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=d,p=new Set([ul,hl,cl]),g=new Set([Sn,Jn,vr,Mr,al,ol]),x=new Uint32Array(4),v=new Int32Array(4),y=new U,E=null,S=null,R=[],M=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,P=null;this._outputColorSpace=pt;let I=0,N=0,D=null,F=-1,B=null,q=new mt,W=new mt,J=null,j=new be(0),Y=0,Me=t.width,ue=t.height,Se=1,K=null,he=null,ie=new mt(0,0,Me,ue),Le=new mt(0,0,Me,ue),ke=!1,Ue=new ur,Qe=!1,Ge=!1,ee=new qe,ce=new U,se=new mt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ye(){return D===null?Se:1}let O=n;function Ke(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",et,!1),O===null){let z="webgl2";if(O=Ke(z,C),O===null)throw Ke(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw We("WebGLRenderer: "+C.message),C}let Oe,Ze,fe,gt,L,A,H,Q,ae,de,_e,Z,ne,Re,De,xe,pe,Je,nt,dt,k,me,$;function Ce(){Oe=new B1(O),Oe.init(),k=new Tx(O,Oe),Ze=new I1(O,Oe,e,k),fe=new bx(O,Oe),Ze.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),gt=new H1(O),L=new lx,A=new Sx(O,Oe,fe,L,Ze,k,gt),H=new O1(T),Q=new Xm(O),me=new R1(O,Q),ae=new k1(O,Q,gt,me),de=new G1(O,ae,Q,me,gt),Je=new V1(O,Ze,A),De=new P1(L),_e=new ox(T,H,Oe,Ze,me,De),Z=new Rx(T,L),ne=new hx,Re=new gx(Oe),pe=new A1(T,H,fe,de,m,l),xe=new Mx(T,de,Ze),$=new Cx(O,gt,Ze,fe),nt=new C1(O,Oe,gt),dt=new z1(O,Oe,gt),gt.programs=_e.programs,T.capabilities=Ze,T.extensions=Oe,T.properties=L,T.renderLists=ne,T.shadowMap=xe,T.state=fe,T.info=gt}Ce(),_!==Sn&&(b=new X1(_,t.width,t.height,s,r));let ye=new Gh(T,O);this.xr=ye,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(C){C!==void 0&&(Se=C,this.setSize(Me,ue,!1))},this.getSize=function(C){return C.set(Me,ue)},this.setSize=function(C,z,X=!0){if(ye.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=C,ue=z,t.width=Math.floor(C*Se),t.height=Math.floor(z*Se),X===!0&&(t.style.width=C+"px",t.style.height=z+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Me*Se,ue*Se).floor()},this.setDrawingBufferSize=function(C,z,X){Me=C,ue=z,Se=X,t.width=Math.floor(C*X),t.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(_===Sn){We("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Fe("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,z,X,V){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,z,X,V),fe.viewport(q.copy(ie).multiplyScalar(Se).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,z,X,V){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,z,X,V),fe.scissor(W.copy(Le).multiplyScalar(Se).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(C){fe.setScissorTest(ke=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let V=0;if(C){let G=!1;if(D!==null){let Ae=D.texture.format;G=p.has(Ae)}if(G){let Ae=D.texture.type,Ne=g.has(Ae),we=pe.getClearColor(),Be=pe.getClearAlpha(),He=we.r,tt=we.g,lt=we.b;Ne?(x[0]=He,x[1]=tt,x[2]=lt,x[3]=Be,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=He,v[1]=tt,v[2]=lt,v[3]=Be,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}z&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",et,!1),pe.dispose(),ne.dispose(),Re.dispose(),L.dispose(),H.dispose(),de.dispose(),me.dispose(),$.dispose(),_e.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Au),ye.removeEventListener("sessionend",Ru),hs.stop()};function oe(C){C.preventDefault(),Xr("WebGLRenderer: Context Lost."),w=!0}function ze(){Xr("WebGLRenderer: Context Restored."),w=!1;let C=gt.autoReset,z=xe.enabled,X=xe.autoUpdate,V=xe.needsUpdate,G=xe.type;Ce(),gt.autoReset=C,xe.enabled=z,xe.autoUpdate=X,xe.needsUpdate=V,xe.type=G}function et(C){We("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ut(C){let z=C.target;z.removeEventListener("dispose",Ut),yt(z)}function yt(C){vi(C),L.remove(C)}function vi(C){let z=L.get(C).programs;z!==void 0&&(z.forEach(function(X){_e.releaseProgram(X)}),C.isShaderMaterial&&_e.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,V,G,Ae){z===null&&(z=Te);let Ne=G.isMesh&&G.matrixWorld.determinant()<0,we=up(C,z,X,V,G);fe.setMaterial(V,Ne);let Be=X.index,He=1;if(V.wireframe===!0){if(Be=ae.getWireframeAttribute(X),Be===void 0)return;He=2}let tt=X.drawRange,lt=X.attributes.position,Ve=tt.start*He,vt=(tt.start+tt.count)*He;Ae!==null&&(Ve=Math.max(Ve,Ae.start*He),vt=Math.min(vt,(Ae.start+Ae.count)*He)),Be!==null?(Ve=Math.max(Ve,0),vt=Math.min(vt,Be.count)):lt!=null&&(Ve=Math.max(Ve,0),vt=Math.min(vt,lt.count));let Ft=vt-Ve;if(Ft<0||Ft===1/0)return;me.setup(G,V,we,X,Be);let Dt,Mt=nt;if(Be!==null&&(Dt=Q.get(Be),Mt=dt,Mt.setIndex(Dt)),G.isMesh)V.wireframe===!0?(fe.setLineWidth(V.wireframeLinewidth*Ye()),Mt.setMode(O.LINES)):Mt.setMode(O.TRIANGLES);else if(G.isLine){let ln=V.linewidth;ln===void 0&&(ln=1),fe.setLineWidth(ln*Ye()),G.isLineSegments?Mt.setMode(O.LINES):G.isLineLoop?Mt.setMode(O.LINE_LOOP):Mt.setMode(O.LINE_STRIP)}else G.isPoints?Mt.setMode(O.POINTS):G.isSprite&&Mt.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ln=G._multiDrawStarts,Ie=G._multiDrawCounts,Tn=G._multiDrawCount,ft=Be?Q.get(Be).bytesPerElement:1,Un=L.get(V).currentProgram.getUniforms();for(let ti=0;ti<Tn;ti++)Un.setValue(O,"_gl_DrawID",ti),Mt.render(ln[ti]/ft,Ie[ti])}else if(G.isInstancedMesh)Mt.renderInstances(Ve,Ft,G.count);else if(X.isInstancedBufferGeometry){let ln=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,ln);Mt.renderInstances(Ve,Ft,Ie)}else Mt.render(Ve,Ft)};function ei(C,z,X){C.transparent===!0&&C.side===$e&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,Wa(C,z,X),C.side=Xn,C.needsUpdate=!0,Wa(C,z,X),C.side=$e):Wa(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),S=Re.get(X),S.init(z),M.push(S),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),C!==X&&C.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights();let V=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ae=G.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let we=Ae[Ne];ei(we,X,G),V.add(we)}else ei(Ae,X,G),V.add(Ae)}),S=M.pop(),V},this.compileAsync=function(C,z,X=null){let V=this.compile(C,z,X);return new Promise(G=>{function Ae(){if(V.forEach(function(Ne){L.get(Ne).currentProgram.isReady()&&V.delete(Ne)}),V.size===0){G(C);return}setTimeout(Ae,10)}Oe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let cc=null;function cp(C){cc&&cc(C)}function Au(){hs.stop()}function Ru(){hs.start()}let hs=new Fd;hs.setAnimationLoop(cp),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(C){cc=C,ye.setAnimationLoop(C),C===null?hs.stop():hs.start()},ye.addEventListener("sessionstart",Au),ye.addEventListener("sessionend",Ru),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;P!==null&&P.renderStart(C,z);let X=ye.enabled===!0&&ye.isPresenting===!0,V=b!==null&&(D===null||X)&&b.begin(T,D);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(z),z=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,z,D),S=Re.get(C,M.length),S.init(z),S.state.textureUnits=A.getTextureUnits(),M.push(S),ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ue.setFromProjectionMatrix(ee,Wn,z.reversedDepth),Ge=this.localClippingEnabled,Qe=De.init(this.clippingPlanes,Ge),E=ne.get(C,R.length),E.init(),R.push(E),ye.enabled===!0&&ye.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&hc(Ne,z,-1/0,T.sortObjects)}hc(C,z,0,T.sortObjects),E.finish(),T.sortObjects===!0&&E.sort(K,he),ve=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ve&&pe.addToRenderList(E,C),this.info.render.frame++,Qe===!0&&De.beginShadows();let G=S.state.shadowsArray;if(xe.render(G,C,z),Qe===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&b.hasRenderPass())===!1){let Ne=E.opaque,we=E.transmissive;if(S.setupLights(),z.isArrayCamera){let Be=z.cameras;if(we.length>0)for(let He=0,tt=Be.length;He<tt;He++){let lt=Be[He];Iu(Ne,we,C,lt)}ve&&pe.render(C);for(let He=0,tt=Be.length;He<tt;He++){let lt=Be[He];Cu(E,C,lt,lt.viewport)}}else we.length>0&&Iu(Ne,we,C,z),ve&&pe.render(C),Cu(E,C,z)}D!==null&&N===0&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),V&&b.end(T),C.isScene===!0&&C.onAfterRender(T,C,z),me.resetDefaultState(),F=-1,B=null,M.pop(),M.length>0?(S=M[M.length-1],A.setTextureUnits(S.state.textureUnits),Qe===!0&&De.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,P!==null&&P.renderEnd()};function hc(C,z,X,V){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ue.intersectsSprite(C)){V&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);let Ne=de.update(C),we=C.material;we.visible&&E.push(C,Ne,we,X,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ue.intersectsObject(C))){let Ne=de.update(C),we=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),se.copy(Ne.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(we)){let Be=Ne.groups;for(let He=0,tt=Be.length;He<tt;He++){let lt=Be[He],Ve=we[lt.materialIndex];Ve&&Ve.visible&&E.push(C,Ne,Ve,X,se.z,lt)}}else we.visible&&E.push(C,Ne,we,X,se.z,null)}}let Ae=C.children;for(let Ne=0,we=Ae.length;Ne<we;Ne++)hc(Ae[Ne],z,X,V)}function Cu(C,z,X,V){let{opaque:G,transmissive:Ae,transparent:Ne}=C;S.setupLightsView(X),Qe===!0&&De.setGlobalState(T.clippingPlanes,X),V&&fe.viewport(q.copy(V)),G.length>0&&Ga(G,z,X),Ae.length>0&&Ga(Ae,z,X),Ne.length>0&&Ga(Ne,z,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Iu(C,z,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ve=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new An(1,1,{generateMipmaps:!0,type:Ve?mi:Sn,minFilter:Kn,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[V.id],Ne=V.viewport||q;Ae.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let we=T.getRenderTarget(),Be=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(j),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),ve&&pe.render(X);let tt=T.toneMapping;T.toneMapping=Zn;let lt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Qe===!0&&De.setGlobalState(T.clippingPlanes,V),Ga(C,X,V),A.updateMultisampleRenderTarget(Ae),A.updateRenderTargetMipmap(Ae),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let vt=0,Ft=z.length;vt<Ft;vt++){let Dt=z[vt],{object:Mt,geometry:ln,material:Ie,group:Tn}=Dt;if(Ie.side===$e&&Mt.layers.test(V.layers)){let ft=Ie.side;Ie.side=an,Ie.needsUpdate=!0,Pu(Mt,X,V,ln,Ie,Tn),Ie.side=ft,Ie.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(Ae),A.updateRenderTargetMipmap(Ae))}T.setRenderTarget(we,Be,He),T.setClearColor(j,Y),lt!==void 0&&(V.viewport=lt),T.toneMapping=tt}function Ga(C,z,X){let V=z.isScene===!0?z.overrideMaterial:null;for(let G=0,Ae=C.length;G<Ae;G++){let Ne=C[G],{object:we,geometry:Be,group:He}=Ne,tt=Ne.material;tt.allowOverride===!0&&V!==null&&(tt=V),we.layers.test(X.layers)&&Pu(we,z,X,Be,tt,He)}}function Pu(C,z,X,V,G,Ae){C.onBeforeRender(T,z,X,V,G,Ae),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(T,z,X,V,C,Ae),G.transparent===!0&&G.side===$e&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,T.renderBufferDirect(X,z,V,G,C,Ae),G.side=Xn,G.needsUpdate=!0,T.renderBufferDirect(X,z,V,G,C,Ae),G.side=$e):T.renderBufferDirect(X,z,V,G,C,Ae),C.onAfterRender(T,z,X,V,G,Ae)}function Wa(C,z,X){z.isScene!==!0&&(z=Te);let V=L.get(C),G=S.state.lights,Ae=S.state.shadowsArray,Ne=G.state.version,we=_e.getParameters(C,G.state,Ae,z,X,S.state.lightProbeGridArray),Be=_e.getProgramCacheKey(we),He=V.programs;V.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;V.envMap=H.get(C.envMap||V.environment,tt),V.envMapRotation=V.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Ut),He=new Map,V.programs=He);let lt=He.get(Be);if(lt!==void 0){if(V.currentProgram===lt&&V.lightsStateVersion===Ne)return Du(C,we),lt}else we.uniforms=_e.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,X,we),C.onBeforeCompile(we,T),lt=_e.acquireProgram(we,Be),He.set(Be,lt),V.uniforms=we.uniforms;let Ve=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=De.uniform),Du(C,we),V.needsLights=dp(C),V.lightsStateVersion=Ne,V.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=S.state.lightProbeGridArray.length>0,V.currentProgram=lt,V.uniformsList=null,lt}function Lu(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Du(C,z){let X=L.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function hp(C,z){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let X=0,V=C.length;X<V;X++){let G=C[X];if(G.texture!==null&&G.boundingBox.containsPoint(y))return G}return null}function up(C,z,X,V,G){z.isScene!==!0&&(z=Te),A.resetTextureUnits();let Ae=z.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,we=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ct.workingColorSpace,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,He=H.get(V.envMap||Ne,Be),tt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,lt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ve=!!X.morphAttributes.position,vt=!!X.morphAttributes.normal,Ft=!!X.morphAttributes.color,Dt=Zn;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Dt=T.toneMapping);let Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ln=Mt!==void 0?Mt.length:0,Ie=L.get(V),Tn=S.state.lights;if(Qe===!0&&(Ge===!0||C!==B)){let Et=C===B&&V.id===F;De.setState(V,C,Et)}let ft=!1;V.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Tn.state.version||Ie.outputColorSpace!==we||G.isBatchedMesh&&Ie.batching===!1||!G.isBatchedMesh&&Ie.batching===!0||G.isBatchedMesh&&Ie.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ie.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ie.instancing===!1||!G.isInstancedMesh&&Ie.instancing===!0||G.isSkinnedMesh&&Ie.skinning===!1||!G.isSkinnedMesh&&Ie.skinning===!0||G.isInstancedMesh&&Ie.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ie.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ie.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ie.instancingMorph===!1&&G.morphTexture!==null||Ie.envMap!==He||V.fog===!0&&Ie.fog!==Ae||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==De.numPlanes||Ie.numIntersection!==De.numIntersection)||Ie.vertexAlphas!==tt||Ie.vertexTangents!==lt||Ie.morphTargets!==Ve||Ie.morphNormals!==vt||Ie.morphColors!==Ft||Ie.toneMapping!==Dt||Ie.morphTargetsCount!==ln||!!Ie.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,Ie.__version=V.version);let Un=Ie.currentProgram;ft===!0&&(Un=Wa(V,z,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,Un,Ie));let ti=!1,ki=!1,Bs=!1,bt=Un.getUniforms(),Ot=Ie.uniforms;if(fe.useProgram(Un.program)&&(ti=!0,ki=!0,Bs=!0),V.id!==F&&(F=V.id,ki=!0),Ie.needsLights){let Et=hp(S.state.lightProbeGridArray,G);Ie.lightProbeGrid!==Et&&(Ie.lightProbeGrid=Et,ki=!0)}if(ti||B!==C){fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(O,"projectionMatrix",C.projectionMatrix),bt.setValue(O,"viewMatrix",C.matrixWorldInverse);let Hi=bt.map.cameraPosition;Hi!==void 0&&Hi.setValue(O,ce.setFromMatrixPosition(C.matrixWorld)),Ze.logarithmicDepthBuffer&&bt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&bt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,ki=!0,Bs=!0)}if(Ie.needsLights&&(Tn.state.directionalShadowMap.length>0&&bt.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,A),Tn.state.spotShadowMap.length>0&&bt.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,A),Tn.state.pointShadowMap.length>0&&bt.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,A)),G.isSkinnedMesh){bt.setOptional(O,G,"bindMatrix"),bt.setOptional(O,G,"bindMatrixInverse");let Et=G.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),bt.setValue(O,"boneTexture",Et.boneTexture,A))}G.isBatchedMesh&&(bt.setOptional(O,G,"batchingTexture"),bt.setValue(O,"batchingTexture",G._matricesTexture,A),bt.setOptional(O,G,"batchingIdTexture"),bt.setValue(O,"batchingIdTexture",G._indirectTexture,A),bt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(O,"batchingColorTexture",G._colorsTexture,A));let zi=X.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Je.update(G,X,Un),(ki||Ie.receiveShadow!==G.receiveShadow)&&(Ie.receiveShadow=G.receiveShadow,bt.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(Ot.envMapIntensity.value=z.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Px()),ki){if(bt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&fp(Ot,Bs),Ae&&V.fog===!0&&Z.refreshFogUniforms(Ot,Ae),Z.refreshMaterialUniforms(Ot,V,Se,ue,S.state.transmissionRenderTarget[C.id]),Ie.needsLights&&Ie.lightProbeGrid){let Et=Ie.lightProbeGrid;Ot.probesSH.value=Et.texture,Ot.probesMin.value.copy(Et.boundingBox.min),Ot.probesMax.value.copy(Et.boundingBox.max),Ot.probesResolution.value.copy(Et.resolution)}Tr.upload(O,Lu(Ie),Ot,A)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(O,Lu(Ie),Ot,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&bt.setValue(O,"center",G.center),bt.setValue(O,"modelViewMatrix",G.modelViewMatrix),bt.setValue(O,"normalMatrix",G.normalMatrix),bt.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let Hi=0,ks=Et.length;Hi<ks;Hi++){let Nu=Et[Hi];$.update(Nu,Un),$.bind(Nu,Un)}}return Un}function fp(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function dp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,z,X){let V=L.get(C);V.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),L.get(C.texture).__webglTexture=z,L.get(C.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let X=L.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let pp=O.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){D=C,I=z,N=X;let V=null,G=!1,Ae=!1;if(C){let we=L.get(C);if(we.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,we.__webglFramebuffer),q.copy(C.viewport),W.copy(C.scissor),J=C.scissorTest,fe.viewport(q),fe.scissor(W),fe.setScissorTest(J),F=-1;return}else if(we.__webglFramebuffer===void 0)A.setupRenderTarget(C);else if(we.__hasExternalTextures)A.rebindTextures(C,L.get(C.texture).__webglTexture,L.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if(we.__boundDepthTexture!==tt){if(tt!==null&&L.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ae=!0);let He=L.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[z])?V=He[z][X]:V=He[z],G=!0):C.samples>0&&A.useMultisampledRTT(C)===!1?V=L.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[X]:V=He,q.copy(C.viewport),W.copy(C.scissor),J=C.scissorTest}else q.copy(ie).multiplyScalar(Se).floor(),W.copy(Le).multiplyScalar(Se).floor(),J=ke;if(X!==0&&(V=pp),fe.bindFramebuffer(O.FRAMEBUFFER,V)&&fe.drawBuffers(C,V),fe.viewport(q),fe.scissor(W),fe.setScissorTest(J),G){let we=L.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,X)}else if(Ae){let we=z;for(let Be=0;Be<C.textures.length;Be++){let He=L.get(C.textures[Be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Be,He.__webglTexture,X,we)}}else if(C!==null&&X!==0){let we=L.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,X)}F=-1},this.readRenderTargetPixels=function(C,z,X,V,G,Ae,Ne,we=0){if(!(C&&C.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=L.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be){fe.bindFramebuffer(O.FRAMEBUFFER,Be);try{let He=C.textures[we],tt=He.format,lt=He.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),!Ze.textureFormatReadable(tt)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(lt)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-V&&X>=0&&X<=C.height-G&&O.readPixels(z,X,V,G,k.convert(tt),k.convert(lt),Ae)}finally{let He=D!==null?L.get(D).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,V,G,Ae,Ne,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=L.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be)if(z>=0&&z<=C.width-V&&X>=0&&X<=C.height-G){fe.bindFramebuffer(O.FRAMEBUFFER,Be);let He=C.textures[we],tt=He.format,lt=He.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+we),!Ze.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),O.readPixels(z,X,V,G,k.convert(tt),k.convert(lt),0);let vt=D!==null?L.get(D).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,vt);let Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sd(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.deleteBuffer(Ve),O.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){let V=Math.pow(2,-X),G=Math.floor(C.image.width*V),Ae=Math.floor(C.image.height*V),Ne=z!==null?z.x:0,we=z!==null?z.y:0;A.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ne,we,G,Ae),fe.unbindTexture()};let mp=O.createFramebuffer(),gp=O.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,V=null,G=0,Ae=0){let Ne,we,Be,He,tt,lt,Ve,vt,Ft,Dt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(X!==null)Ne=X.max.x-X.min.x,we=X.max.y-X.min.y,Be=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,tt=X.min.y,lt=X.isBox3?X.min.z:0;else{let Ot=Math.pow(2,-G);Ne=Math.floor(Dt.width*Ot),we=Math.floor(Dt.height*Ot),C.isDataArrayTexture?Be=Dt.depth:C.isData3DTexture?Be=Math.floor(Dt.depth*Ot):Be=1,He=0,tt=0,lt=0}V!==null?(Ve=V.x,vt=V.y,Ft=V.z):(Ve=0,vt=0,Ft=0);let Mt=k.convert(z.format),ln=k.convert(z.type),Ie;z.isData3DTexture?(A.setTexture3D(z,0),Ie=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Ie=O.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Ie=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=fe.getParameter(O.UNPACK_ROW_LENGTH),ft=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),Un=fe.getParameter(O.UNPACK_SKIP_PIXELS),ti=fe.getParameter(O.UNPACK_SKIP_ROWS),ki=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,He),fe.pixelStorei(O.UNPACK_SKIP_ROWS,tt),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);let Bs=C.isDataArrayTexture||C.isData3DTexture,bt=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Ot=L.get(C),zi=L.get(z),Et=L.get(Ot.__renderTarget),Hi=L.get(zi.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Et.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let ks=0;ks<Be;ks++)Bs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,L.get(C).__webglTexture,G,lt+ks),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,L.get(z).__webglTexture,Ae,Ft+ks)),O.blitFramebuffer(He,tt,Ne,we,Ve,vt,Ne,we,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||L.has(C)){let Ot=L.get(C),zi=L.get(z);fe.bindFramebuffer(O.READ_FRAMEBUFFER,mp),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,gp);for(let Et=0;Et<Be;Et++)Bs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.__webglTexture,G,lt+Et):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,G),bt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zi.__webglTexture,Ae,Ft+Et):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zi.__webglTexture,Ae),G!==0?O.blitFramebuffer(He,tt,Ne,we,Ve,vt,Ne,we,O.COLOR_BUFFER_BIT,O.NEAREST):bt?O.copyTexSubImage3D(Ie,Ae,Ve,vt,Ft+Et,He,tt,Ne,we):O.copyTexSubImage2D(Ie,Ae,Ve,vt,He,tt,Ne,we);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bt?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Ie,Ae,Ve,vt,Ft,Ne,we,Be,Mt,ln,Dt.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,Ae,Ve,vt,Ft,Ne,we,Be,Mt,Dt.data):O.texSubImage3D(Ie,Ae,Ve,vt,Ft,Ne,we,Be,Mt,ln,Dt):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ae,Ve,vt,Ne,we,Mt,ln,Dt.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ae,Ve,vt,Dt.width,Dt.height,Mt,Dt.data):O.texSubImage2D(O.TEXTURE_2D,Ae,Ve,vt,Ne,we,Mt,ln,Dt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Un),fe.pixelStorei(O.UNPACK_SKIP_ROWS,ti),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ki),Ae===0&&z.generateMipmaps&&O.generateMipmap(Ie),fe.unbindTexture()},this.initRenderTarget=function(C){L.get(C).__webglFramebuffer===void 0&&A.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),fe.unbindTexture()},this.resetState=function(){I=0,N=0,D=null,fe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Wh(i,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===br||e===Ca){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===br)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gd(i){let e=new Map,t=new Map,n=i.clone();return Wd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Wd(i.children[n],e.children[n],t)}var Jl=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new jl(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jl(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(e);a=Ni.resolveURL(c,this.path)}else a=Ni.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _r(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(f){t(f),r.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kd){try{a[ht.KHR_BINARY_GLTF]=new uu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let u=r.extensionsUsed[f],h=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new Kh;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new fu(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new du;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new pu;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Lx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ht(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,f=new be(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qi(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Is(f),c.distance=u;break;case"spot":c=new ya(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Kh=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(r[0],r[1],r[2],pn),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pt)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},lu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},cu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},jl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,f=s.count,u=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(d),f,u,h,s.mode,s.filter),d})})}else return null}},hu=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(f=>(l[c]=f,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let m of u){let _=new qe,p=new U,g=new sn,x=new U(1,1,1),v=new Ri(m.geometry,m.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,_.compose(p,g,x));for(let y in l)if(y==="_COLOR_0"){let E=l[y];v.instanceColor=new Ji(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);wt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Kd="glTF",Na=12,Xd={JSON:1313821514,BIN:5130562},uu=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Na),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Na,r=new DataView(e,Na),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Xd.JSON){let c=new Uint8Array(e,Na+a,o);this.content=n.decode(c)}else if(l===Xd.BIN){let c=Na+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let f in a){let u=gu[f]||f.toLowerCase();o[u]=a[f]}for(let f in e.attributes){let u=gu[f]||f.toLowerCase();if(a[f]!==void 0){let h=n.accessors[e.attributes[f]],d=Ar[h.componentType];c[u]=d.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,h){s.decodeDracoFile(f,function(d){for(let m in d.attributes){let _=d.attributes[m],p=l[m];p!==void 0&&(_.normalized=p)}u(d)},o,c,pn,h)})})}},du=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pu=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},$l=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,f=s-t,u=(n-t)/f,h=u*u,d=h*u,m=e*c,_=m-c,p=-2*d+3*h,g=d-h,x=1-p,v=g-h+u;for(let y=0;y!==o;y++){let E=a[_+y+o],S=a[_+y+l]*f,R=a[m+y+o],M=a[m+y]*f;r[y]=x*E+v*S+p*R+g*M}return r}},Dx=new sn,mu=class extends $l{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Dx.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qd={9728:Bt,9729:Lt,9984:sl,9985:yr,9986:Ls,9987:Kn},Yd={33071:On,33648:tr,10497:nn},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nx={CUBICSPLINE:void 0,LINEAR:ys,STEP:xs},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ux(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fx(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,f=e.length;c<f;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,f=e.length;c<f;c++){let u=e[c];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(s){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Ox(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bx(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yh(t.attributes):e=i.indices+":"+Yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yh(i.targets[n]);return e}function Yh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zx=new qe,xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Rs(this.options.manager):this.textureLoader=new va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Fs(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,f]of a.children.entries())r(f,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ni.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Xh[s.type],o=Ar[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Tt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Xh[s.type],c=Ar[s.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,p;if(d&&d!==u){let g=Math.floor(h/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(x);v||(_=new c(o,g*d,s.count*d/f),v=new or(_,d/f),t.cache.add(x,v)),p=new lr(v,l,h%d/f,m)}else o===null?_=new c(s.count*l):_=new c(o,h,s.count*l),p=new Tt(_,l,m);if(s.sparse!==void 0){let g=Xh.SCALAR,x=Ar[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new x(a[1],v,s.sparse.count*g),S=new c(a[2],y,s.sparse.count*l);o!==null&&(p=new Tt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,M=E.length;R<M;R++){let b=E[R];if(p.setX(b,S[R*l]),l>=2&&p.setY(b,S[R*l+1]),l>=3&&p.setZ(b,S[R*l+2]),l>=4&&p.setW(b,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return f.magFilter=qd[h.magFilter]||Lt,f.minFilter=qd[h.minFilter]||Kn,f.wrapS=Yd[h.wrapS]||nn,f.wrapT=Yd[h.wrapT]||nn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Bt&&f.minFilter!==Lt,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(h,d){let m=h;t.isImageBitmapLoader===!0&&(m=function(_){let p=new Kt(_);p.needsUpdate=!0,h(p)}),t.load(Ni.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),xi(u,a),u.userData.mimeType=a.mimeType||kx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ji,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new fr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xe}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let u=s[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],pn),o.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$e);let f=r.alphaMode||qh.OPAQUE;if(f===qh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===qh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mn){let u=r.emissiveFactor;o.emissive=new be().setRGB(u[0],u[1],u[2],pn)}return r.emissiveTexture!==void 0&&a!==Mn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Zd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],f=Bx(c),u=s[f];if(u)a.push(u.promise);else{let h;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Zd(new it,c,t),s[f]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let f=a[l].material===void 0?Ux(this.cache):this.getDependency("material",a[l].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let d=0,m=f.length;d<m;d++){let _=f[d],p=a[d],g,x=c[d];if(p.mode===kn.TRIANGLES||p.mode===kn.TRIANGLE_STRIP||p.mode===kn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new Ts(_,x):new st(_,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===kn.TRIANGLE_STRIP?g.geometry=Wh(g.geometry,Ca):p.mode===kn.TRIANGLE_FAN&&(g.geometry=Wh(g.geometry,br));else if(p.mode===kn.LINES)g=new Jr(_,x);else if(p.mode===kn.LINE_STRIP)g=new Es(_,x);else if(p.mode===kn.LINE_LOOP)g=new jr(_,x);else if(p.mode===kn.POINTS)g=new ws(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ox(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),xi(g,r),p.extensions&&Fs(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fs(s,u[0],r),u[0];let h=new ut;r.extensions&&Fs(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Sh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,f=a.length;c<f;c++){let u=a[c];if(u){o.push(u);let h=new qe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],f=[];for(let u=0,h=s.channels.length;u<h;u++){let d=s.channels[u],m=s.samplers[d.sampler],_=d.target,p=_.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(m),f.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],m=u[2],_=u[3],p=u[4],g=[];for(let v=0,y=h.length;v<y;v++){let E=h[v],S=d[v],R=m[v],M=_[v],b=p[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let T=n._createAnimationTracks(E,S,R,M,b);if(T)for(let w=0;w<T.length;w++)g.push(T[w])}let x=new ma(r,void 0,g);return xi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,f=o.length;c<f;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,zx)});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,m=u[0];f.pivot=new U().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],m.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let f;if(r.isBone===!0?f=new cr:c.length>1?f=new ut:c.length===1?f=c[0]:f=new wt,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(r.name&&(f.userData.name=r.name,f.name=a),xi(f,r),r.extensions&&Fs(n,f,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&Fs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?r.add(Gd(h)):r.add(h)}let c=f=>{let u=new Map;for(let[h,d]of s.associations)(h instanceof mn||h instanceof Kt)&&u.set(h,d);return f.traverse(h=>{let d=s.associations.get(h);d!=null&&u.set(h,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let f;switch(ss[r.path]){case ss.weights:f=hi;break;case ss.rotation:f=ui;break;case ss.translation:case ss.scale:f=fi;break;default:n.itemSize===1?f=hi:f=fi;break}let u=s.interpolation!==void 0?Nx[s.interpolation]:ys,h=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let _=new f(l[d]+"."+ss[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_u(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ui?mu:$l;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hx(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let f=_u(Ar[o.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,f=r.length;c<f;c++){let u=r[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){let _=_u(Ar[h.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Zd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=gu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),xi(i,e),Hx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Fx(i,e.targets,t):i})}var Ql=class extends Ms{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qn;e.deleteAttribute("uv");let t=new Xe({side:an}),n=new Xe,s=new Is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new st(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ri(e,n,6),o=new wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new st(e,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new st(e,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new st(e,Rr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new st(e,Rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new st(e,Rr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new st(e,Rr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Rr(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}var At=U,Ua=sn,jn=Math.PI/180,te=Math.sin,Fa=Math.cos,ge=Math.PI*2,Vx=new yn,Gx={Hair:[.27,.2,.93,0],Braid:[.2,.16,.96,0],Skirt:[.36,.22,.42,24],Ear:[.55,.2,0,0],Hat:[.32,.11,.1,0],JackeV:[.36,.22,.55,30],JackeH:[.36,.22,.55,26],AermelA:[.34,.22,.55,26],AermelI:[.34,.22,.55,22]},re=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),rs=()=>({hip:[0,-.002,0],hipR:[0,0,0],spine:[0,0,0],chest:[0,0,0],neck:[0,0,0],head:[0,0,0],shL:0,shR:0,hL:[-.012,-.004,.012],hR:[.012,-.004,.012],eL:[.5,0,-1],eR:[-.5,0,-1],tL:0,tR:0,wL:[0,0,0],wR:[0,0,0],fL:16,fR:16,flach:0,riL:[0,0,0,0,0,0,0],riR:[0,0,0,0,0,0,0],footL:[0,0,0],footR:[0,0,0],toeL:0,toeR:0,ausL:0,ausR:0,ear:[0,0],hat:0,blink:0,joy:0,auf:0,breit:0,rund:0,zwink:0,atem:0}),Nn=(i,e,t=1)=>{let n=te(e*ge/3);i.chest[0]-=1.1*n*t,i.shL+=.8*n*t,i.shR+=.8*n*t,i.neck[0]+=.6*n*t,i.spine[0]+=.5*n*t,i.atem=n*Math.min(1.3,t)},Ct={idle:{name:"Idle",len:6,f(i,e){Nn(e,i);let t=te(i*ge/6);e.hip[0]=.011*t,e.hipR[2]=-1.6*t,e.spine[2]=1.2*t,e.chest[2]=1.1*t,e.head[2]=1.6*te(i*ge/6+.7),e.head[1]=3*te(i*ge/6+1),e.hL[2]+=.006*t,e.hR[2]-=.006*t,e.hat=.5*te(i*ge/3)}},listening:{name:"Zuhoeren",len:12,f(i,e){Nn(e,i);let t=te(i*ge/6),n=te(i*ge/4),s=te(i*ge/3+1),r=re(4.2,5.2,i)*(1-re(9.4,10.4,i));e.hip[0]=.014*t,e.hipR[2]=-1.8*t,e.spine[2]=1.4*t,e.chest[0]+=3,e.chest[1]=3*n,e.head=[2+1.5*s,-4+4*t,7*Fa(i*ge/12)+1.5*n];let a=[-.225+.01*t,.1+.012*n,.17],o=[-.2,.185+.012*n,.175];e.hL=a.map((l,c)=>l+(o[c]-l)*r),e.hR=[.225+.01*t,.108+.012*n,.185],e.hR=e.hR.map((l,c)=>l+([.13,.33+.006*s,.15][c]-l)*r),e.eL=[1,-.4,-.6],e.eR=[-1,-.4-.5*r,-.6+.3*r],e.tL=-28,e.tR=28+34*r,e.fL=26,e.fR=26+22*r,e.breit=.3,e.ear=[7+4*s,7+4*n]}},thinking:{name:"Denken",len:4,f(i,e){Nn(e,i*.75),e.hip[0]=-.014,e.hipR[2]=1.5,e.head=[-7+te(i*ge/4),13+2*te(i*ge/4),-7],e.hR=[.15,.385+.004*te(i*ge/2),.13],e.eR=[-.9,-1,-.1],e.tR=70,e.fR=60,e.wR=[0,0,0],e.hL=[-.29,.2,.165],e.eL=[1,-.6,-.4],e.tL=-40,e.ear=[4*te(i*ge/2),-6]}},speaking:{name:"Reden",len:12,f(i,e){Nn(e,i);let t=te(i*ge/2),n=te(i*ge/3+.6),s=te(i*ge/6),r=te(i*ge/1.5),a=re(3.6,4.5,i)*(1-re(7.4,8.3,i)),o=re(7.9,8.8,i)*(1-re(11,11.8,i)),l=(f,u,h)=>f.map((d,m)=>d+(u[m]-d)*h);e.hR=l(l([.075-.05*t,.2+.04*n,.2],[.05,.03+.01*t,.04+.03*n],a),[-.02-.05*t,.31+.05*r,.17],o),e.hL=l(l([-.09-.035*n,.185+.045*t,.185],[.02+.05*t,.31+.05*r,.17],a),[-.05,.03,.04-.03*n],o),e.eR=[-1,-.7,-.5],e.eL=[1,-.7,-.5],e.tR=50+16*t,e.tL=-50+16*n,e.fL=14+10*n,e.fR=14+10*t,e.wR=[0,0,-9*t],e.wL=[0,0,9*n],e.head=[2.5*r+1,6*s+2*n,3.5*t],e.chest[1]=5*s+2*n,e.chest[2]+=1.5*t,e.hip[0]=.016*s,e.hipR=[0,-2.5*s,-2*s],e.spine[2]=1.6*s;let c=Math.max(0,.55*te(i*ge*2.5)+.35*te(i*ge*4.25+1)+.12);e.auf=c*.85,e.breit=Math.max(0,.45*te(i*ge*1.75)),e.rund=Math.max(0,.4*te(i*ge*1.25+2))}},wave:{name:"Winken",len:2.4,f(i,e){Nn(e,i*1.25);let t=te(i*ge/.8);e.hR=[.005-.04*t,.47+.008*Fa(i*ge/.4),.13],e.eR=[-.8,-1.2,-.1],e.tR=80,e.wR=[0,0,-9*te(i*ge/.8-.5)],e.hip[0]=.012,e.hipR[2]=-1.8,e.spine[2]=2,e.head=[0,-3,-6+1.5*t],e.joy=re(.5,.62,i)*(1-re(1.7,1.82,i)),e.breit=.55,e.auf=.25,e.ear=[5*t,5*t]}},joy:{name:"Freuen",len:1.2,f(i,e){let t=i/1.2,n=t>.28&&t<.78?te((t-.28)/.5*Math.PI):0,s=Math.exp(-(((t-.14)/.09)**2))+.8*Math.exp(-(((t-.88)/.07)**2));e.hip[1]=-.002-.05*s+.13*n,e.spine[0]=6*s-3*n,e.head[0]=-5*n+3*s;for(let r of["L","R"]){e["foot"+r]=[0,.13*n,-.05*n],e["toe"+r]=32*n;let a=r=="L"?1:-1;e["h"+r]=[a*(-.03+.03*n),.33+.12*n-.03*s,.13],e["e"+r]=[a,-1,-.2],e["t"+r]=-a*60,e["f"+r]=50}e.joy=1,e.auf=.75,e.breit=.2,e.hat=2.5*n-2*s,e.ear=[-8*s+9*n,-8*s+9*n]}},dance:{name:"Tanzen",len:4,f(i,e){let t=ge/1,n=te(i*t),s=te(i*t/2),r=Math.abs(te(i*t));e.hip=[.026*n,-.005-.009*(1-r),0],e.hipR=[0,5*n,-2.5*n],e.spine[2]=3*n,e.chest=[0,-6*n,3*n],e.head=[2*Fa(i*t*2),4*n,-6*n],e.footL=[0,.035*Math.max(0,-n),0],e.footR=[0,.035*Math.max(0,n),0],e.toeL=16*Math.max(0,-n),e.toeR=16*Math.max(0,n),e.hL=[-.09+.05*s,.3+.085*n,.17],e.hR=[.09+.05*s,.3-.085*n,.17],e.eL=[1,-.9,-.3],e.eR=[-1,-.9,-.3],e.tL=-60,e.tR=60,e.fL=45,e.fR=45,e.breit=.5,e.auf=.2,e.joy=re(2,2.12,i)*(1-re(3.8,3.92,i)),e.hat=1.6*Fa(i*t*2),e.ear=[4*n,-4*n]}},bow:{name:"Verbeugen",len:3.2,f(i,e){let t=re(.25,1,i)*(1-re(1.9,2.8,i));e.hipR[0]=10*t,e.hip=[0,-.002-.004*t,-.035*t],e.spine[0]=13*t,e.chest[0]=11*t,e.neck[0]=5*t,e.head[0]=9*t,e.hL=[-.012-.185*t,-.004+.17*t,.012+.15*t],e.hR=[.012+.185*t,-.004+.17*t,.012+.17*t],e.eL=[1,-.2,-.7],e.eR=[-1,-.2,-.7],e.tL=-20*t,e.tR=20*t,e.blink=re(.7,.95,i)*(1-re(1.9,2.1,i)),e.breit=.35}}},Wx=(i,e,t)=>Array.isArray(i)?i.map((n,s)=>n+(e[s]-n)*t):i+(e-i)*t,Oa=(i,e,t)=>{let n={};for(let s in i)n[s]=Wx(i[s],e[s],t);return n},ec=[[.8,.2,.145],[.87,.195,.14],[.95,.168,.127],[1.03,.125,.105],[1.08,.112,.1],[1.15,.125,.112],[1.22,.14,.125],[1.29,.115,.095],[1.35,.055,.055]],yu=.026,tc=class{constructor(e){this.root=e,this.b={},this.springs=[],e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new qe,s=new At;e.traverse(a=>{a.isBone&&(this.b[a.name.replace(/\W/g,"")]=a),a.morphTargetDictionary&&(this.face=a),a.isMesh&&(a.frustumCulled=!1)});for(let a in this.b){let o=this.b[a];o.rP=new At,o.rQ=new Ua,n.multiplyMatrices(t,o.matrixWorld).decompose(o.rP,o.rQ,s),o.lQ=o.quaternion.clone(),o.lP=o.position.clone(),o.P=o.rP.clone(),o.Q=o.rQ.clone()}for(let a in this.b){let o=this.b[a];o.kid=o.children.find(c=>c.isBone),o.pb=o.parent.isBone?o.parent:null,o.off=o.pb?o.rP.clone().sub(o.pb.rP).applyQuaternion(o.pb.rQ.clone().invert()):o.rP.clone(),o.dir=new At(0,1,0).applyQuaternion(o.rQ);let l=Gx[a.replace(/[\d_].*$|[LR]$/,"")]||null;l&&(o.K=l,o.len=o.kid?o.kid.rP.distanceTo(o.rP):a.startsWith("Braid")?.15:/^Aermel/.test(a)?.09:/^Jacke/.test(a)?.12:.08,this.springs.push(o))}this.order=[];let r=a=>{a.isBone&&this.order.push(a),a.children.forEach(r)};r(this.b.Hips),this.wind=new At,this.welt=new qe,this.vorher=null,this.g=new At(0,-1,0),this.reset()}reset(){this.arm={};for(let e of this.springs)e.tail=null;this.vorher=null}set(e,t,n){let s=e.pb;if(s?(e.P.copy(e.off).applyQuaternion(s.Q).add(s.P),e.Q.copy(s.Q).multiply(this.t1.copy(s.rQ).invert()).multiply(e.rQ)):(e.P.copy(e.rP),e.Q.copy(e.rQ)),n&&e.P.add(n),t)if(this.t1.setFromEuler(Vx.set(t[0]*jn,t[1]*jn,t[2]*jn,"YXZ")),s){let r=this.t2.copy(s.Q).multiply(this.t3.copy(s.rQ).invert());e.Q.premultiply(r.clone().multiply(this.t1).multiply(r.clone().invert()))}else e.Q.premultiply(this.t1)}aim(e,t,n){let s=e.dir.clone();e.Q.setFromUnitVectors(s,t).multiply(e.rQ),n&&e.Q.premultiply(this.t1.setFromAxisAngle(t,n*jn))}ik(e,t,n,s,r,a=0){this.set(e);let o=t.rP.distanceTo(e.rP),l=n.rP.distanceTo(t.rP),c=s.clone().sub(e.P),f=c.length(),u=(o+l)*.9995;if(e.name.startsWith("Upper")&&e.name.includes("Arm")){let x=(o+l)*.9,v=(o+l)*.082;if(f>x){let y=x+v*(1-Math.exp(-(f-x)/v));c.multiplyScalar(y/f),f=y}}f>u&&(c.multiplyScalar(u/f),f=u),f=Math.max(f,Math.abs(o-l)*1.3+.02);let h=c.clone().normalize(),d=r.clone().addScaledVector(h,-r.dot(h)).normalize(),m=(o*o-l*l+f*f)/(2*f),_=Math.sqrt(Math.max(0,o*o-m*m)),p=e.P.clone().addScaledVector(h,m).addScaledVector(d,_),g=e.P.clone().addScaledVector(h,f);this.aim(e,p.clone().sub(e.P).normalize()),t.P.copy(p),this.aim(t,g.clone().sub(p).normalize(),a),n.P.copy(g)}raus(e,t){let n=this.b;for(let s of[n.Chest,n.Hips]){let r=this.t2.copy(s.Q).multiply(this.t3.copy(s.rQ).invert()),a=this.t.copy(e).sub(s.P).applyQuaternion(this.t1.copy(r).invert()).add(s.rP);if(a.y>1.09!==(s===n.Chest)||a.y<.8||a.y>1.35)continue;let l=0;for(;l<ec.length-2&&ec[l+1][0]<a.y;)l++;let c=ec[l],f=ec[l+1],u=(a.y-c[0])/(f[0]-c[0]),h=c[1]+(f[1]-c[1])*u+t,d=c[2]+(f[2]-c[2])*u+t,m=Math.hypot(a.x/h,(a.z-yu)/d);if(m>=1||m<1e-4)return null;if(a.z>-.03&&Math.abs(a.x)<.85*h)return new At(0,0,d*Math.sqrt(1-(a.x/h)**2)+yu-a.z).applyQuaternion(r);let _=1/m-1;return new At(a.x*_,0,(a.z-yu)*_).applyQuaternion(r)}return null}t=new At;t1=new Ua;t2=new Ua;t3=new Ua;richte(e,t,n,s,r){if(n.lengthSq()<1e-6||s.lengthSq()<1e-6)return;n=n.clone().normalize(),s=s.clone().addScaledVector(n,-s.dot(n)).normalize();let a=e.dir.clone(),o=new At(-t,0,0).addScaledVector(a,t*a.x).normalize(),l=(c,f)=>new qe().makeBasis(c,f,new At().crossVectors(c,f));e.Q.slerp(new Ua().setFromRotationMatrix(l(n,s).multiply(l(a,o).transpose())).multiply(e.rQ),r)}apply(e,t,n=[0,0]){let s=this.b,r=c=>new At(...c);this.set(s.Hips,e.hipR,r(e.hip)),this.set(s.Spine,e.spine),this.set(s.Chest,e.chest),this.set(s.Neck,[e.neck[0]+n[1]*.3,e.neck[1]+n[0]*.3,e.neck[2]]),this.set(s.Head,[e.head[0]+n[1]*.7,e.head[1]+n[0]*.7,e.head[2]]);let a=s.Chest.Q.clone().multiply(s.Chest.rQ.clone().invert());for(let c of["L","R"]){let f=c=="L"?1:-1;this.set(s["Shoulder"+c],[0,0,f*e["sh"+c]]);let u=s["Hand"+c],h=u.rP.clone().add(r(e["h"+c])).sub(s.Chest.rP).applyQuaternion(a).add(s.Chest.P),d=f,m=h.clone(),_=r(e["e"+c]).applyQuaternion(a).normalize(),p=new At,g=s["UpperArm"+c],x=s["LowerArm"+c],v=a.clone().invert(),y=Math.min(t,.05),E=this.arm[c]||(this.arm[c]={o:new At,q:new At,w:new At,r:new At,e:null,neu:40}),S=e["ri"+c],R=()=>{h.copy(m).add(this.t.copy(E.o).applyQuaternion(a)),p.copy(_).add(this.t.copy(E.q).applyQuaternion(a)).normalize()};if(e.flach>.05)E.o.multiplyScalar(Math.exp(-y*9)),E.q.multiplyScalar(Math.exp(-y*9));else{let B=Math.exp(-y*2.2),q=E.neu||Math.max(1,Math.round(y*150)),W=.0055;E.neu=0,E.o.multiplyScalar(B),E.q.multiplyScalar(B);let J=new At,j=new At,Y=(Me,ue,Se)=>{Me.add(ue.clone().applyQuaternion(v).multiplyScalar(Se))};for(let Me=0;Me<q;Me++){R(),this.ik(g,x,u,h,p,0),J.set(0,0,0),j.set(0,0,0);let ue=this.raus(h,.026);ue&&Y(J,ue,.5);let Se=u.P.clone().sub(x.P).normalize();S[6]>.05&&Se.lerp(r(S.slice(0,3)).applyQuaternion(a).normalize(),Math.min(1,S[6])),ue=this.raus(h.clone().addScaledVector(Se,.085),.016),ue&&Y(J,ue,.4),ue=this.raus(x.P.clone().lerp(u.P,.7),.044),ue&&Y(J,ue,.5),ue=this.raus(x.P.clone().lerp(u.P,.35),.05),ue&&(Y(J,ue,.35),Y(j,ue,2.5)),ue=this.raus(x.P,.046),ue&&Y(j,ue,4),ue=this.raus(g.P.clone().lerp(x.P,.8),.032),ue&&(j.x+=d*Math.min(.2,ue.length()*4),j.y+=.1*Math.min(.2,ue.length()*4),J.z+=ue.length()*.1),J.length()>W&&J.setLength(W),j.length()>.05&&j.setLength(.05),E.o.add(J),E.q.add(j),E.o.length()>.17&&E.o.setLength(.17),E.q.length()>2&&E.q.setLength(2)}}{let B=j=>1-Math.exp(-y*j);E.w.lerp(E.o,B(22)),E.r.lerp(E.q,B(22)),h.copy(m).add(this.t.copy(E.w).applyQuaternion(a)),p.copy(_).add(this.t.copy(E.r).applyQuaternion(a)).normalize();let q=h.clone().sub(g.P).normalize(),W=p.clone().addScaledVector(q,-p.dot(q)),J=W.length();if(W.normalize(),E.e){let j=E.e.clone().applyQuaternion(a);j.addScaledVector(q,-j.dot(q)).normalize();let Y=Math.atan2(this.t.crossVectors(j,W).dot(q),j.dot(W));if(Math.abs(Y)>2.2){let ue=r([d,0,-.3]).applyQuaternion(a);this.t.crossVectors(q,j).dot(ue)*Y<0&&(Y-=Math.sign(Y)*ge)}let Me=Math.max(-7,Math.min(7,Y*11*Math.min(1,.12+J*1.5)));E.dw=(E.dw||0)+(Me-(E.dw||0))*B(16),W.copy(j.applyAxisAngle(q,E.dw*y))}E.e=W.clone().applyQuaternion(v),this.ik(g,x,u,h,W,e["t"+c]*.45)}let M=u.P.clone();this.set(u,e["w"+c]),u.P.copy(M);let b=u.P.clone().sub(s["LowerArm"+c].P).normalize();u.Q.premultiply(this.t1.setFromAxisAngle(b,e["t"+c]*.55*jn));let T=e["ri"+c];T[6]>.001&&this.richte(u,f,r(T.slice(0,3)).applyQuaternion(a),r(T.slice(3,6)).applyQuaternion(a),Math.min(1,T[6])),e.flach>0&&this.richte(u,f,new At(f*.35,0,1),this.g,e.flach),this.set(s["Fingers"+c],[0,0,0]);let w=new At(0,0,-f).applyQuaternion(u.Q.clone().multiply(u.rQ.clone().invert()));s["Fingers"+c].Q.premultiply(this.t1.setFromAxisAngle(w,e["f"+c]*jn));let P=s["Foot"+c],I=P.rP.clone().add(r(e["foot"+c])),N=s.Hips.Q.clone().multiply(s.Hips.rQ.clone().invert()),D=f*e["aus"+c]*jn;this.ik(s["UpperLeg"+c],s["LowerLeg"+c],P,I,new At(f*.05+te(D),0,Fa(D)).applyQuaternion(N));let F=P.P.clone();P.Q.copy(P.rQ).premultiply(this.t1.setFromAxisAngle(new At(1,0,0),e["toe"+c]*jn)).premultiply(this.t1.setFromAxisAngle(new At(0,1,0),D)),P.P.copy(F),this.set(s["Toe"+c])}let o=this.welt.clone().invert();if(this.g.set(0,-1,0).transformDirection(o),this.hoch=this.welt.elements[13],this.vorher){let c=o.multiply(this.vorher),f=Math.acos(Math.min(1,Math.max(-1,(c.elements[0]+c.elements[5]+c.elements[10]-1)/2))),u=.8/(1+f*Math.min(60,1/Math.max(t,.004))/11);for(let h of this.springs)if(h.tail&&h.K[2]>.2)for(let d of[h.tail,h.prev])d.lerp(this.t.copy(d).applyMatrix4(c),u)}this.vorher=(this.vorher||new qe).copy(this.welt),this.zeit=Math.min(.07,(this.zeit||0)+t);let l=0;for(;this.zeit>=1/60-1e-4;)this.zeit-=1/60,this.spring(e,!0),l++;l||this.spring(e,!1);{let c=e.atem||0;s.Chest.scale.set(1+.01*c,1+.004*c,1+.026*c),s.Spine.scale.set(1+.004*c,1,1+.012*c)}for(let c of this.order)c.pb?c.quaternion.copy(this.t1.copy(c.pb.Q).invert().multiply(c.Q)):(c.quaternion.copy(c.lQ).multiply(this.t1.copy(c.rQ).invert().multiply(c.Q)),c.position.copy(c.lP).add(c.P).sub(c.rP));if(this.face){let c=this.face.morphTargetDictionary,f=this.face.morphTargetInfluences,u=e.zwink||0,h=e.joy,d=(x,v,y)=>{let E=Math.max(0,y-.5)*2,S=Math.max(v,Math.min(1,y*2)),R=Math.min(1,Math.max(0,(S-.72)/.28));f[c["Froehlich_"+x]]=E,f[c["Blinzeln_"+x]]=S*(1-E),c["Unten_"+x]!==void 0&&(f[c["Unten_"+x]]=R*R*(3-2*R)*(1-E))};d("L",Math.max(e.blink,u),h*(1-u)),d("R",e.blink,h);let m=e.auf,_=e.breit*Math.min(1,e.auf*3),p=e.rund*Math.min(1,e.auf*3),g=Math.max(1,m+_+p);f[c.Mund_Auf]=m/g,f[c.Mund_Breit]=_/g,f[c.Mund_Rund]=p/g}}spring(e,t=!0){let n=this.b,s=new At,r=new At,a=n.Chest.P.z-n.Chest.rP.z;for(let o of this.springs){this.set(o);let l=o.name;l.startsWith("Ear")&&(this.t1.setFromAxisAngle(new At(0,0,1),(l.includes("L")?1:-1)*e.ear[l.includes("L")?0:1]*jn),o.Q.premultiply(this.t1));let c=this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()),f=o.dir.clone().applyQuaternion(c);r.copy(f).addScaledVector(this.t.set(0,-1,0).applyQuaternion(c).multiplyScalar(-1).add(this.g),o.K[2]),r.lengthSq()<1e-4&&r.copy(f),r.normalize();let u=r.clone().multiplyScalar(o.len).add(o.P);if(o.tail||(o.tail=u.clone(),o.prev=u.clone()),t){let d=o.tail.clone().sub(o.prev).multiplyScalar(1-o.K[1]);o.prev.copy(o.tail),o.tail.add(d).lerp(u,o.K[0]*.35).addScaledVector(this.wind,o.len*.01)}if(/^(Hair|Braid)/.test(l)){let d=this.t.copy(this.g).dot(o.tail)*-1+this.hoch;d<.03&&(o.tail.addScaledVector(this.g,d-.03),t&&this.g.y>0&&(o.tail.x+=(/L$/.test(l)?1:/R$/.test(l)?-1:0)*.006))}if(l.startsWith("Hair")&&this.g.y<-.5)for(let d of["L","R"]){let m=n["LowerArm"+d].P,_=this.t.copy(o.tail).sub(m),p=_.length(),g=.115;p<g&&(_.z=Math.min(_.z,-.02),o.tail.addScaledVector(_.normalize(),(g-p)*.6))}if(/^(Hair|Braid)/.test(l)&&o.kid){let d=o.kid.rP.z+a+.012;o.tail.z>d&&(o.tail.z=d)}if(l.startsWith("Skirt"))for(let d of["L","R"]){let m=n["UpperLeg"+d],_=m.P.clone().lerp(n["LowerLeg"+d].P,.22),p=o.tail.clone().sub(_);p.y=0;let g=.085,x=p.length();x<g&&o.tail.addScaledVector(p.normalize(),g-x)}if(s.copy(o.tail).sub(o.P).normalize(),!o.K[3]&&o.K[2]>.2&&this.hoch-this.g.dot(o.tail)>.16){let d=s.angleTo(r),m=(l[0]==="B"?34:26)*jn;d>m&&(s.lerpVectors(r,s,m/d).normalize(),t&&o.prev.lerp(this.t.copy(o.P).addScaledVector(s,o.len),.5))}if(o.K[3]){let d=s.angleTo(f),m=(l[0]==="S"?13+(o.K[3]-13)*(1+this.g.y)/2:o.K[3])*jn;d>m&&s.lerpVectors(f,s,m/d).normalize()}o.tail.copy(o.P).addScaledVector(s,o.len);let h=o.dir.clone().applyQuaternion(this.t1.copy(o.Q).multiply(this.t2.copy(o.rQ).invert()));o.Q.premultiply(this.t1.setFromUnitVectors(h,s))}}};var Vt=U,jd=sn,Fi=Math.PI*2,Rt=(i,e={})=>new Xe({color:i,roughness:.55,metalness:.05,...e}),ot=(i,e,t=0,n=0,s=0)=>{let r=new st(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.frustumCulled=!1,r},Cr=(i,e=32)=>new ha(i.map(([t,n])=>new le(t,n)),e);function $d(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d");if(s.fillStyle=i,s.fillRect(0,0,128,128),s.fillStyle=e,t)for(let a=0;a<4;a++)for(let o=0;o<4;o++)s.beginPath(),s.arc(a*32+(o%2?24:8),o*32+16,7,0,Fi),s.fill();else for(let a=-4;a<4;a++)s.beginPath(),s.moveTo(a*32,128),s.lineTo(a*32+16,128),s.lineTo(a*32+144,0),s.lineTo(a*32+128,0),s.fill();let r=new qt(n);return r.colorSpace=pt,r.wrapS=nn,r.repeat.set(2,1),r}var Ba=(i,e,t)=>ot(new kt(i,20,14),Rt(e,t)),vu={party(){let i=new ut,e=ot(new li(.052,.16,36,1,!0),new Xe({map:$d("#ff5fa6","#ffd34d"),roughness:.35,metalness:.3,side:$e}),0,.062,0),t=Ba(.019,"#35e0d0",{roughness:.9});t.position.y=.145;let n=ot(new zt(.052,.008,10,36).rotateX(Math.PI/2),Rt("#ffd34d",{metalness:.6,roughness:.3}),0,-.016,0);return i.add(e,t,n),i.rotation.z=-.2,i.position.x=.014,i},hase(){let i=new ut;for(let e of[1,-1]){let t=new ut,n=ot(new kt(1,20,16),Rt("#fdf6ff",{roughness:.95}),0,.095,0),s=ot(new kt(1,20,16),Rt("#ff9ac6",{roughness:.9}),0,.092,.007);n.scale.set(.028,.105,.014),s.scale.set(.016,.078,.0105),t.add(n,s),t.position.set(e*.032,-.02,0),t.rotation.z=-e*.2,t.userData.ohr=e,i.add(t)}return i.add(ot(new zt(.069,.007,8,40).rotateX(Math.PI/2),Rt("#fdf6ff"),0,-.045,0)),i},santa(){let i=new ut,e=Rt("#e01f3c",{roughness:.85}),t=Rt("#ffffff",{roughness:1}),n=-.062,s=0,r=.079,a=[];for(let h=0;h<=8;h++){let d=h/8;a.push([.079*Math.pow(1-d,.8)+.008,-.062+.21*d-.05*d*d,.1*d*d])}let o=new it,l=[],c=[],f=28;a.forEach(([h,d,m])=>{for(let _=0;_<=f;_++){let p=_/f*Fi;l.push(m+Math.cos(p)*h,d,Math.sin(p)*h)}});for(let h=0;h<8;h++)for(let d=0;d<f;d++){let m=h*(f+1)+d,_=m+f+1;c.push(m,_,m+1,_,_+1,m+1)}o.setAttribute("position",new Pe(l,3)),o.setIndex(c),o.computeVertexNormals(),e.side=$e,i.add(ot(o,e),ot(new zt(.079,.02,12,40).rotateX(Math.PI/2),t,0,-.06,0));let u=Ba(.026,"#ffffff",{roughness:1});return u.position.set(.108,.098,0),i.add(u),i},hexe(){let i=new ut,e=Rt("#2a1440",{roughness:.7,side:$e});return i.add(ot(Cr([[.158,-.052],[.15,-.044],[.08,-.05],[.074,-.03],[.045,.07],[.02,.15],[.001,.185]]),e),ot(new zt(.073,.01,10,40).rotateX(Math.PI/2),Rt("#ff8a1f",{emissive:"#ff6a00",emissiveIntensity:.35}),0,-.03,0)),i.rotation.z=-.1,i},herz(){let i=new ut,e=new In;e.moveTo(0,-.022),e.bezierCurveTo(-.045,.01,-.022,.038,0,.016),e.bezierCurveTo(.022,.038,.045,.01,0,-.022);let t=new Ii(e,{depth:.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3});t.center(),i.add(ot(new zt(.069,.006,8,40).rotateX(Math.PI/2),Rt("#ff2e6e"),0,-.045,0));for(let n of[1,-1]){let s=new ut;s.add(ot(new Yn(.003,.003,.1,8),Rt("#ff2e6e"),0,.03,0),ot(t,Rt("#ff2e6e",{roughness:.25}),0,.1,0)),s.position.set(n*.04,-.02,0),s.rotation.z=-n*.3,s.userData.ohr=n,i.add(s)}return i}};vu.schlaf=()=>{let i=new ut,e=.0715,t=[],n=[],s=40,r=12,a=l=>{let c=Math.abs(l);return[.0235*Math.sqrt(Math.max(0,1-Math.pow(c,4)))+.002,-.0235*Math.sqrt(Math.max(0,1-Math.pow(c,4)))*(1-.42*Math.exp(-c*c*26))-.002]};for(let l=0;l<=s;l++){let c=l/s*2-1,[f,u]=a(c),h=c*.98;for(let d=0;d<=r;d++){let m=d/r,_=u+(f-u)*m,p=Math.sin(m*Math.PI),g=e+.004+.0055*Math.sqrt(p)*Math.sqrt(1-Math.pow(Math.abs(c),6));t.push(Math.sin(h)*g,-.06+_,Math.cos(h)*g)}}for(let l=0;l<s;l++)for(let c=0;c<r;c++){let f=l*(r+1)+c,u=f+r+1;n.push(f,u,f+1,u,u+1,f+1)}let o=new it;o.setAttribute("position",new Pe(t,3)),o.setIndex(n),o.computeVertexNormals(),i.add(ot(o,Rt("#4a3d80",{roughness:.8,side:$e}))),i.add(ot(new zt(e+.001,.0042,8,56).rotateX(Math.PI/2),Rt("#1f1836",{roughness:.9}),0,-.06,0));for(let l of[1,-1]){let c=l*.42,f=e+.0098,u=l>0?"#63e3ec":"#ff8fbe",h=ot(new zt(.0105,.0021,8,22,Math.PI),Rt(u,{emissive:u,emissiveIntensity:.45}),Math.sin(c)*f,-.057,Math.cos(c)*f);h.rotation.set(0,c,Math.PI,"YXZ"),i.add(h);for(let d of[-1,0,1]){let m=ot(new dr(.0016,.0045,4,8),Rt(u,{emissive:u,emissiveIntensity:.45}),Math.sin(c+d*.1)*f,-.0695+.002*Math.abs(d),Math.cos(c+d*.1)*f);m.rotation.set(0,c,d*.5,"YXZ"),i.add(m)}}return i};var Xx=(i,e)=>{let t=document.createElement("canvas");t.width=i*16,t.height=e*16;let n=t.getContext("2d");n.fillStyle="#a9a3b6",n.fillRect(0,0,i*16,e*16),n.strokeStyle="#fff",n.lineWidth=5.6,n.lineCap="round";for(let r=0;r<i;r++)for(let a=0;a<e;a++)for(let o of[1,-1])n.beginPath(),n.moveTo(r*16+8+o*6,a*16+2),n.lineTo(r*16+8+o*2.6,a*16+13),n.stroke();let s=new qt(t);return s.colorSpace=pt,s};vu.muetze=()=>{let i=new ut,e=[];for(let u=0;u<=16;u++){let h=u/16*Math.PI/2;e.push([Math.max(5e-4,Math.cos(h)*.0585),-.03+Math.pow(Math.sin(h),.9)*.066])}let t=ot(Cr(e,64),new Xe({map:Xx(40,8),color:"#ff5fa6",roughness:1,side:$e})),n=new zt(.059,.01,14,160).rotateX(Math.PI/2),s=n.attributes.position;for(let u=0;u<s.count;u++){let h=Math.atan2(s.getZ(u),s.getX(u)),d=1+.022*Math.sin(h*44);s.setXYZ(u,s.getX(u)*d,s.getY(u)*1.25,s.getZ(u)*d)}n.computeVertexNormals(),i.add(t,ot(n,Rt("#fff6ea",{roughness:1}),0,-.032,0));let r=new ut,a=5,o=()=>(a=a*16807%2147483647)/2147483647,l=new Ri(new li(.0024,.016,5).translate(0,.007,0),Rt("#ffffff",{roughness:1}),520),c=new qe,f=new jd;for(let u=0;u<520;u++){let h=o()*2-1,d=o()*Fi,m=Math.sqrt(1-h*h),_=new Vt(m*Math.cos(d),h,m*Math.sin(d));f.setFromUnitVectors(new Vt(0,1,0),_.clone().add(new Vt(o()-.5,o()-.5,o()-.5).multiplyScalar(.5)).normalize()),c.compose(_.multiplyScalar(.017),f,new Vt(1,1,1).multiplyScalar(.8+.4*o())),l.setMatrixAt(u,c)}return l.frustumCulled=!1,r.add(l,Ba(.019,"#f1ebfa",{roughness:1})),r.position.y=.046,i.add(r),i.rotation.z=-.13,i.position.x=.006,i};var ic={sekt(){let i=new ut,e=new en({color:"#eaf6ff",roughness:.05,metalness:0,transparent:!0,opacity:.34,side:$e,depthWrite:!1,envMapIntensity:3});i.add(ot(Cr([[.034,-.072],[.033,-.069],[.005,-.064],[.0042,0],[.0045,.02],[.014,.032],[.024,.06],[.0275,.1],[.0265,.15]]),e));let t=ot(Cr([[5e-4,.028],[.012,.033],[.0222,.061],[.0252,.1],[.0252,.128],[5e-4,.128]]),new Xe({color:"#ffcf5a",emissive:"#d98a10",emissiveIntensity:.42,roughness:.2,transparent:!0,opacity:.86}));t.renderOrder=-1,i.add(t);let n=26,s=new Float32Array(n*3),r=new ws(new it().setAttribute("position",new Tt(s,3)),new ji({color:"#fffbe0",size:.0055,transparent:!0,opacity:.95,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=2;let a=Array.from({length:n},()=>[Math.random()*Fi,Math.random()*.017,Math.random()]);return i.add(r),i.userData.lauf=o=>{a.forEach(([l,c,f],u)=>{let h=(o*.55+f)%1;s[u*3]=Math.cos(l+o*.4)*c,s[u*3+1]=.045+h*.082,s[u*3+2]=Math.sin(l+o*.4)*c+.012}),r.geometry.attributes.position.needsUpdate=!0},i},ei(){let i=new ut,e=ot(new kt(.04,28,20),new Xe({map:$d("#8fe9ff","#ff7ab8",!0),roughness:.45}),0,.035,0);return e.scale.y=1.3,i.add(e),i}};ic.schirm=()=>{let i=new ut,e=.45,t=.9,n=.285,s=8,r=s*10,a=18,o=Rt("#dcd6ea",{metalness:.75,roughness:.25}),l=Rt("#fff6ff",{roughness:.5,side:$e}),c=(v,y,E=0)=>{let S=(y/Fi*s%1+1)%1,R=Math.sin(S*Math.PI),M=v*1.36,b=(e*Math.sin(M)/Math.sin(1.36)+E)*(1-.045*v*R);return new Vt(Math.cos(y)*b,t-n*(1-Math.cos(M))/(1-Math.cos(1.36))+.04*R*Math.pow(v,5)-.006*R*Math.sin(v*Math.PI)+E*.6,Math.sin(y)*b)},f=(v,y,E,S)=>{let R=[],M=[];for(let T=0;T<=E;T++)for(let w=0;w<=r;w++){let P=c(v+(y-v)*T/E,w/r*Fi,S);R.push(P.x,P.y,P.z)}for(let T=0;T<E;T++)for(let w=0;w<r;w++){let P=T*(r+1)+w,I=P+r+1;M.push(P,P+1,I,I,P+1,I+1)}let b=new it;return b.setAttribute("position",new Pe(R,3)),b.setIndex(M),b.computeVertexNormals(),b},u=new Yt([[0,-.055,0],[0,-.11,0],[0,-.155,0],[.012,-.186,0],[.038,-.198,0],[.063,-.184,0],[.071,-.158,0]].map(v=>new Vt(...v))),h=Rt("#ff5fa6",{roughness:.3});i.add(ot(new Yn(.0065,.0065,t+.07,16),o,0,t/2-.02,0),ot(new rn(u,48,.0125,14),h));let d=f(0,1,a,0).toNonIndexed(),m=[],_=d.attributes.position,p=new Float32Array(_.count*3);for(let v=0;v<_.count;v+=3)m.push(Math.floor((Math.atan2(_.getZ(v)+_.getZ(v+1)+_.getZ(v+2),_.getX(v)+_.getX(v+1)+_.getX(v+2))/Fi+1)%1*s)%2);let g=new be("#ff7ab8"),x=new be("#5fe3ea");for(let v=0;v<_.count;v++)(m[v/3|0]?g:x).toArray(p,v*3);d.setAttribute("color",new Tt(p,3)),d.userData.feld=m,i.add(ot(d,new Xe({vertexColors:!0,roughness:.42,side:$e}))),i.add(ot(f(.945,1.004,3,.0022),l),ot(new kt(.0125,18,12),h,.071,-.155,0));for(let v=0;v<s;v++){let y=v/s*Fi,E=new Yt([.02,.2,.4,.6,.8,1].map(T=>c(T,y,-.005)));i.add(ot(new rn(E,24,.0026,6),o));let S=c(1.01,y),R=Ba(.0085,"#fff6ff",{roughness:.3});R.position.copy(S),i.add(R);let M=c(.56,y,-.006),b=new Vt(0,t-.3,0);i.add(ot(new rn(new mr(b,M),2,.0021,6),o))}i.add(ot(new Yn(.0135,.0135,.03,18),o,0,t-.3,0),ot(new kt(.015,20,14),h,0,t+.008,0));for(let v of[1,-1]){let y=v>0?0:Math.PI,E=c(.4,y),S=new Vt(v*.48,.88,0).normalize(),R=new ut,M=new li(.058,.1,4,1).rotateY(Math.PI/4);M.scale(1,1,.42);let b=new li(.036,.068,4,1).rotateY(Math.PI/4);b.scale(1,1,.42),R.add(ot(M,l,0,.053,0),ot(b,h,0,.043,.0125)),R.position.copy(E),R.quaternion.setFromUnitVectors(new Vt(0,1,0),S),i.add(R)}return i.userData.schraeg=1,i};ic.tasse=()=>{let i=new ut,e=Rt("#f4effc",{roughness:.3});i.add(ot(Cr([[5e-4,-.045],[.034,-.045],[.038,-.03],[.04,.045],[.036,.045],[.033,-.035],[5e-4,-.036]]),e),ot(new ea(.035,24).rotateX(-Math.PI/2),Rt("#7a4326",{roughness:.4}),0,.034,0),ot(new zt(.022,.007,10,20),e,.045,0,0)),i.children.forEach(t=>{t.position.z+=.021,t.position.x+=.013});for(let[t,n]of[[-.008,.006],[.014,.018],[.002,.026]]){let s=Ba(.0095,"#fffaf0",{roughness:1});s.position.set(t+.006,.036,n),s.scale.y=.75,i.add(s)}return i};ic.eis=()=>{let i=new ut,e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#e2a65a",t.fillRect(0,0,256,256);for(let[o,l,c]of[["#a9682c",7,0],["#f6cd8b",3,-5]]){t.strokeStyle=o,t.lineWidth=l;for(let f=-8;f<16;f++)t.beginPath(),t.moveTo(f*32+c,0),t.lineTo(f*32+128+c,256),t.moveTo(f*32+c,0),t.lineTo(f*32-128+c,256),t.stroke()}let n=new qt(e);n.colorSpace=pt,n.wrapS=n.wrapT=nn,n.repeat.set(1,2.6),i.add(ot(Cr([[.001,-.055],[.006,-.05],[.033,.07],[.0355,.071],[.0355,.079],[.03,.079]],40),new Xe({map:n,roughness:.75,side:$e})));let s=(o,l,c,f,u)=>{let h=new kt(o,48,36),d=h.attributes.position;for(let _=0;_<d.count;_++){let p=d.getX(_),g=d.getY(_),x=d.getZ(_),v=Math.atan2(x,p),y=g/o,E=1+.016*Math.sin(v*5+g*190)+.012*Math.sin(v*9-g*260)+(u&&y<-.25&&y>-.8?.13*Math.sin((y+.25)/-.55*Math.PI)*(1+.35*Math.sin(v*7)):0);d.setXYZ(_,p*E,g*(y<-.5?.9:1),x*E)}h.computeVertexNormals();let m=ot(h,Rt(c,{roughness:.55}),0,l,0);return i.add(m),m};s(.0385,.1,"#ff9ac6",0,1),s(.0345,.151,"#8fe9ff",0,1);let r=["#ffd667","#ff5fa6","#8f6bff","#ffffff","#ff8a4c"];for(let o=0;o<34;o++){let l=o*2.4,c=.05+.9*(o*.755%1),f=Math.sqrt(1-c*c),u=new Vt(Math.cos(l)*f,c,Math.sin(l)*f),h=ot(new dr(.0017,.006,3,8),Rt(r[o%5],{roughness:.4}));h.position.copy(u).multiplyScalar(.0375),h.position.y+=.151,h.quaternion.setFromUnitVectors(new Vt(0,1,0),new Vt(-u.z+.3*u.y,.4*Math.sin(o*7),u.x).normalize()),i.add(h)}let a=ot(new Yn(.0055,.0055,.07,18),Rt("#d9924a",{roughness:.7}),.016,.19,-.006);return a.rotation.z=-.42,i.add(a),i};var Jd={morgen:["schlaf","tasse"],regen:["","schirm"],kalt:["muetze",""],sonne:["","eis"],silvester:["party","sekt"],neujahr:["party","sekt"],geburtstag:["party",""],ostern:["hase","ei"],weihnachten:["santa",""],halloween:["hexe",""],valentin:["herz",""]},nc=class{constructor(e){this.f=e,this.n="",this.k=0,this.prost=0,this.t=0}setze(e){if(Jd[e]||(e=""),e===this.n||(this.weg(),this.n=e,!e))return;let[t,n]=Jd[e],s=this.f.b,r=(a,o,l,c,f)=>{let u=o.rQ.clone().invert();a.applyQuaternion(u),a.position.copy(new Vt(l,c,f).add(a.position.clone()).sub(o.rP).applyQuaternion(u));let h=new Vt;o.getWorldScale(h);let d=new Vt;this.f.root.getWorldScale(d),a.scale.multiplyScalar(d.x/h.x),a.position.multiplyScalar(d.x/h.x),o.add(a)};if(t){this.kopf=vu[t]();let a=new ut;a.add(this.kopf),this.kopf.scale.multiplyScalar({party:.86,hase:.9}[t]||1),r(a,s.Hat,0,t==="party"?1.694:t==="santa"||t==="schlaf"?1.688:1.692,0),this.kw=a,this.kg=a.scale.x,this.kd=1}n&&(this.hand=ic[n](),this.f.root.add(this.hand))}weg(){for(let e of[this.kw,this.hand])e&&(e.removeFromParent(),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}));this.kw=this.kopf=this.hand=null,this.n=""}faerben(e){if(e=e||{},this.kopf&&(this.n==="morgen"||this.n==="kalt")&&this.kopf.children[0].material.color.set(e.muetze||(this.n==="kalt"?"#ff5fa6":"#4a3d80")),this.hand&&this.n==="regen"){let t=this.hand.children[2].geometry.attributes.color,n=new be(e.schirm||"#ff7ab8"),s=new be(e.schirm?"#ffffff":"#5fe3ea"),r=this.hand.children[2].geometry.userData.feld;for(let a=0;a<t.count;a++){let o=r[a/3|0]?n:s;t.setXYZ(a,o.r,o.g,o.b)}t.needsUpdate=!0}}anstossen(){this.prost=2.6}pose(e,t,n,s,r,a){this.t+=s;let o=this.hand&&n?1:0;if(this.k+=(o-this.k)*Math.min(1,s*(o?4:9)),this.prost>0&&(this.prost-=s),!this.hand||this.k<.01)return;let l=2.6-this.prost,c=this.prost>0?a(0,.45,l)*(1-a(1.9,2.6,l)):0,f=Math.sin(this.t*1.7),u=t==="dance"?Math.sin(this.t*Fi):0;r(e,"R",this.k,[-.175-(this.n==="regen"?.034:0)+.05*c+.012*u,1.13+.008*f+.26*c+.014*u,.205+.07*c],[.42-.2*c,.16+.1*c,.9],[.9,-.05,-.42],72,[-1,-.75,-.35]),c>.02&&(e.joy=Math.max(e.joy,c>.5?1:0),e.breit=.5,e.auf=Math.max(e.auf,.3*c),e.head=[e.head[0]-4*c,e.head[1]-5*c,e.head[2]+4*c])}lauf(e,t){let n=this.f;if(this.kw&&(this.kd+=((e?0:1)-this.kd)*Math.min(1,t*7),this.kw.scale.setScalar(this.kg*Math.max(.001,this.kd)),this.kw.visible=this.kd>.03),this.hand){let s=n.b.HandR,r=n.b.FingersR,a=new jd().copy(s.Q).multiply(s.rQ.clone().invert()),o=s.P.clone().add(new Vt(-.048,-.082,.018).applyQuaternion(a)).add(new Vt(.03,0,0).applyQuaternion(a));this.hand.position.copy(o);let l=new Vt(0,0,1).applyQuaternion(a),c=this.hand.userData.schraeg?new Vt(.045,1,-.1).normalize():new Vt(0,1,0).lerp(l,.22).normalize();this.hand.quaternion.setFromUnitVectors(new Vt(0,1,0),c),this.hand.scale.setScalar(Math.max(.001,this.k>.5?Math.min(1,(this.k-.5)*3):0)),this.hand.visible=this.k>.5,this.hand.userData.lauf&&this.hand.userData.lauf(this.t)}this.kopf&&this.kopf.traverse(s=>{s.userData.ohr&&(s.rotation.x=.1*Math.sin(this.t*2.1+s.userData.ohr))})}};var Mu=Math.cos,$n=Math.PI,gn=(i,e,t,n,s,r,a,o)=>{let l=e==="L"?1:-1;i["h"+e]=[l*(t-.2533),n-.9327,s-.0044],i["e"+e]=[l*r[0],r[1],r[2]],i["t"+e]=-l*a,i["f"+e]=o},_n=(i,e,t)=>i+(e-i)*t,as=(i,e,t=1)=>{let n=Mu(ge*i);e.hip[1]=-.018-.014*t*n,e.head[0]=4.5*t*n,e.hat=1.8*t*n,e.breit=.5,e.auf=.14+.1*t*Math.max(0,n),e.ear=[4*n*t,4*n*t]},sc={wiege(i,e){as(i,e);let t=te($n*i);e.hip[0]=.05*t,e.hipR=[0,8*t,-5*t],e.spine[2]=5.5*t,e.chest=[0,-10*t,5*t],e.head[1]=5*t,e.head[2]=-7*t,e.toeL=20*Math.max(0,-t),e.toeR=20*Math.max(0,t),e.footL=[0,.03*Math.max(0,-t),0],e.footR=[0,.03*Math.max(0,t),0],gn(e,"L",.17-.05*t,1.24+.11*t,.19,[1,-.9,-.3],60,45),gn(e,"R",.17+.05*t,1.24-.11*t,.19,[1,-.9,-.3],60,45)},schritt(i,e){as(i,e);let t=(i%4+4)%4,n=.16,s=re(0,.62,t)-re(3,3.62,t),r=re(1,1.62,t)-re(2,2.62,t),a=(f,u)=>t>f&&t<u?te((t-f)/(u-f)*$n):0;e.footL=[n*(s-.5),.045*(a(0,.62)+a(3,3.62)),0],e.footR=[n*(r-.5),.045*(a(1,1.62)+a(2,2.62)),0],e.toeL=16*a(3,3.62),e.toeR=16*a(1,1.62);let o=(s+r)/2-.5,l=Math.max(a(.55,1.45),a(2.55,3.45));e.hip[0]=n*o*1.05,e.hipR=[0,-10*o,3*o],e.spine[2]=-4*o,e.chest=[0,16*o,-4*o],e.head[2]=6*o,e.head[1]=8*o;let c=.25-.205*l;gn(e,"L",c+.03*o,1.13+.07*l,.17+.05*l,[1,-.7,-.5],62*(1-.6*l),30*(1-l)+8),gn(e,"R",c-.03*o,1.13+.07*l,.17+.05*l,[1,-.7,-.5],62*(1-.6*l),30*(1-l)+8)},welle(i,e){as(i,e,.7);let t=te($n*i/2),n=te($n*i/2-.5);e.hip[0]=-.05*t,e.hipR=[0,0,4.5*t],e.spine[2]=-6*t,e.chest=[-4,0,-6*n],e.head[2]=-5*n,e.head[0]-=5,e.toeL=14*Math.max(0,t),e.toeR=14*Math.max(0,-t),e.hL=[-.065-.085*n,.74-.045*t,.09],e.hR=[.065-.085*n,.74+.045*t,.09],e.eL=[1,.1,-.4],e.eR=[-1,.1,-.4],e.tL=-24,e.tR=24,e.fL=e.fR=8,e.wL=[0,0,-14*n],e.wR=[0,0,-14*n],e.joy=re(4,4.3,i%8)*(1-re(7,7.4,i%8))},faust(i,e){as(i,e,1.35);let t=i%8<4?"R":"L",n=t==="R"?"L":"R",s=t==="R"?-1:1,r=Mu(ge*i),a=i%4,o=re(0,.6,a)*(1-re(3.4,4,a)),l=s*o;e.spine[2]=-l*3,e.chest=[-3-2*r,l*9,-l*3],e.head[2]=l*5,e.hip[0]=-l*.025,e.hipR=[0,-l*4,l*2],gn(e,t,_n(.21,.17,o),_n(1.24,1.6,o)+.1*r*o,_n(.16,.1,o),[1,_n(-.5,-.1,o),_n(-.6,-.3,o)],_n(52,60,o),70),gn(e,n,.21,_n(1.24,1.1,o)-.02*r*o,_n(.16,.15,o),[1,-.5,-.6],52,70),e.auf=.45},huefte(i,e){as(i,e,.5);let t=te($n*i),n=Mu($n*i);e.hip[0]=.052*t,e.hip[2]=.026*n,e.hipR=[5*n,6*t,-6*t],e.spine=[-4*n,0,5*t],e.chest=[-1,-7*t,4*t],e.head=[2,9*te($n*i/4),-7*t],e.toeL=18*Math.max(0,-t),e.toeR=18*Math.max(0,t),gn(e,"L",.215+.05*t,1.02,.055,[1,.05,-.55],34,34),gn(e,"R",.215-.05*t,1.02,.055,[1,.05,-.55],34,34),e.zwink=re(3.8,4,i%8)*(1-re(4.5,4.7,i%8))},disco(i,e){as(i,e,.9);let t=i%8<4?"R":"L",n=t==="R"?"L":"R",s=t==="R"?-1:1,r=i%4,a=re(0,.7,r)-re(1,1.7,r)+re(2,2.7,r)-re(3,3.7,r);e.hip[0]=-s*(.045*a-.015),e.hipR=[0,s*9*(a-.4),s*5*a],e.spine[2]=-s*5*a,e.chest=[-4*a,-s*13*(1-a)+s*6*a,-s*5*a],e.head=[3-9*a,s*17*a-s*4,s*4*a],e["toe"+t]=22*a;let o=re(0,.6,r)*(1-re(3.35,4,r));for(let l of["chest","hipR","head"])e[l]=e[l].map(c=>c*o);e.hip[0]*=o,gn(e,t,_n(.215,.06+.3*a,o),_n(1.03,1.05+.5*a,o),_n(.06,.22-.07*a,o),[1,_n(.05,-.35,o),_n(-.55,-.4,o)],_n(34,40-18*a,o),_n(34,55-30*a,o)),gn(e,n,.215,1.03,.06,[1,.05,-.55],34,34),e.joy=re(6,6.3,i%8)*(1-re(7.4,7.8,i%8))},hopser(i,e){let t=te($n*i)**2,n=Math.floor(i)%2===0;e.hip[1]=-.034+.055*t,e.head[0]=3-6*t,e.hat=2*t,e.ear=[9*t,9*t];for(let s of["L","R"]){let r=s==="L"===n;e["foot"+s]=[0,(r?.17:.03)*t,(r?.07:0)*t],e["toe"+s]=(r?26:12)*t;let a=s==="L"===n?-1:1;gn(e,s,.2,1.2+.1*a*t,.16+.05*a*t,[1,-.6,-.7],58,62)}e.chest=[2,(n?-9:9)*t,0],e.hipR=[0,(n?5:-5)*t,0],e.joy=0,e.breit=.55,e.auf=.45},schulter(i,e){as(i,e,.6);let t=te(ge*i),n=te($n*i/4);e.shL=7*t,e.shR=-7*t,e.chest=[5*n,8*t,0],e.spine=[4*n,0,0],e.hip[2]=-.02*n,e.head=[-3*n,-5*t,5*te($n*i/2)],e.hipR=[0,-4*t,0],e.toeL=10*Math.max(0,t),e.toeR=10*Math.max(0,-t),gn(e,"L",.24,1.16+.02*t,.2+.045*t,[1,-.5,-.6],70,20),gn(e,"R",.24,1.16-.02*t,.2-.045*t,[1,-.5,-.6],70,20),e.auf=.25},runter(i,e){as(i,e,.8);let t=i%8,n=re(.2,3.2,t)*(1-re(4.6,7.4,t)),s=te($n*i);e.hip[1]-=.2*n,e.hip[2]=-.05*n,e.hip[0]=.045*s*(1-.4*n),e.hipR=[9*n,5*s,-4*s],e.spine=[5*n,0,4*s],e.chest=[4*n,-6*s,3*s],e.head[0]-=9*n,e.head[2]=-6*s,e.footL=[.05*n,0,0],e.footR=[-.05*n,0,0],e.ausL=8*n,e.ausR=8*n,gn(e,"L",.2+.04*s,1.22+.34*n+.05*s,.18-.05*n,[1,-.5,-.4],56,20),gn(e,"R",.2-.04*s,1.22+.34*n-.05*s,.18-.05*n,[1,-.5,-.4],56,20)}},qx=Object.keys(sc),rc=class{constructor(){this.n="wiege",this.ab=0,this.vor=null,this.b=0,this.zuletzt=["wiege"],this.nl=null}start(){this.n="wiege",this.ab=0,this.vor=null,this.b=0}weiter(e){if(!sc[e]){let s=qx.filter(r=>!this.zuletzt.includes(r));e=s[Math.random()*s.length|0]}for(this.zuletzt.push(e);this.zuletzt.length>4;)this.zuletzt.shift();let t=this.n,n=this.ab;return this.vor=this.vor&&this.nl?(s=>()=>s)(this.nl):s=>{let r=rs();return sc[t](s-n,r),r},this.n=e,this.ab=this.b,this.lang=this.b%1,e}pose(e){let t=this.b=e*2,n=!1;if(t-this.ab>=8){let o=this.ab+8;this.weiter(),this.ab=o,n=!0}let s=rs();sc[this.n](Math.max(0,t-this.ab),s);let r=s,a=(t-this.ab)/1.1;return a<1&&this.vor?r=Oa(this.vor(t),s,re(0,1,Math.max(0,a))):this.vor=null,this.nl=r,this.neu=n,r}};var Oi=(i,e,t,n,s,r,a,o,l,c)=>{let f=-(a-s),u=r-n,h=Math.hypot(f,u)||1;for(let d=0;d<=35;d++){let m=d/35,_=Math.sin(Math.PI*m)*o,p=n+(r-n)*m+f/h*_,g=s+(a-s)*m+u/h*_,x=l*(.5+.5*Math.sin(Math.PI*m)),v=c*Math.sin(Math.PI*Math.min(1,m*1.15))*.32,y=Math.ceil(x*2.4);for(let E=-y;E<=y;E++)for(let S=-y;S<=y;S++){let R=(Math.round(p+S)+e)%e,M=Math.round(g+E);M<0||M>=t||(i[M*e+R]+=v*Math.exp(-(S*S+E*E)/(x*x)))}}},Ir={};function Bi(i,e,t,n,s,r){let a=e.getImageData(0,0,s,r),o=a.data,l=(h,d)=>n[Math.max(0,Math.min(r-1,d))*s+(h+s)%s],c=i&&Ir[i];if(!c){let h=t.createImageData(s,r),d=h.data,m=new Float32Array(s*r);c={F:n,l:m,n:t.canvas},i&&(Ir[i]=c);for(let _=0;_<r;_++)for(let p=0;p<s;p++){let g=_*s+p,x=g*4,v=n[g],y=l(p+2,_)-l(p-2,_),E=l(p,_+2)-l(p,_-2);m[g]=Math.max(.52,Math.min(1.34,.97+.2*Math.tanh(v*1.1)-E*.62-y*.16-(_<70?(70-_)/70*.28:0)-Math.max(0,(_-r+82)/82)*.1));let S=Math.hypot(y*1.6,E*1.6,1);d[x]=128-y*1.6/S*127,d[x+1]=128+E*1.6/S*127,d[x+2]=127/S+128,d[x+3]=255}t.putImageData(h,0,0)}for(let h=0,d=0;h<c.l.length;h++,d+=4){let m=c.l[h],_=m>1?(m-1)*60:0;o[d]=o[d]*m+_,o[d+1]=o[d+1]*m+_,o[d+2]=o[d+2]*m+_}e.putImageData(a,0,0);let f=new qt(e.canvas),u=new qt(c.n);f.colorSpace=pt;for(let h of[f,u])h.wrapS=nn,h.anisotropy=8;return{map:f,nor:u,h:l}}var xn=Math.PI*2,os=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Nt=(i,e,t)=>new U(i,e,t),on=(i,e)=>"#"+new be(i).multiplyScalar(e).getHexString(),bu=i=>{let e=new be(i);return e.r*.3+e.g*.59+e.b*.11},yi=[[.592,.066,.12,-.006],[.58,.092,.142,-.026],[.564,.114,.162,-.042],[.545,.13,.184,-.053],[.52,.139,.205,-.061],[.494,.142,.217,-.063],[.465,.141,.22,-.058],[.43,.137,.219,-.05],[.4,.136,.218,-.045],[.376,.137,.219,-.044],[.366,.13,.212,-.038],[.342,.129,.211,-.037],[.337,.123,.204,-.031]],Yx=[[.592,.05],[.57,.078],[.545,.096],[.52,.102],[.49,.098],[.46,.09],[.42,.078],[.38,.07],[.337,.066]],za=(i,e)=>{for(let t=1;t<i.length;t++)if(e>=i[t][0]){let n=Math.max(0,Math.min(1,(i[t-1][0]-e)/(i[t-1][0]-i[t][0])));return i[t-1].map((s,r)=>s+(i[t][r]-s)*n)}return i[i.length-1]},ka=(i,e,t=99)=>{let n=[];for(let s=0;s<i.length-1;s++){let r=o=>i[Math.max(0,Math.min(i.length-1,o))],a=s>=t?2:e;for(let o=0;o<a;o++){let l=o/a;n.push(i[s].map((c,f)=>{let u=r(s-1)[f],h=r(s+1)[f],d=r(s+2)[f];return s>=t?c+(h-c)*l:.5*(2*c+(h-u)*l+(2*u-5*c+4*h-d)*l*l+(3*c-u-3*h+d)*l*l*l)}))}}return n.push(i[i.length-1]),n},tn=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")},ls=i=>{let e=new qt(i);return e.colorSpace=pt,e.anisotropy=8,e},Ha={"":{ballon:1,jacke:"#f4f1fb",kragen:"hai",zahn:"#1b1626",futter:"#17131f",neon:"#39c9dc",neon2:"#8f6bff",gurt:"#4b3fb4",bund:1},college:{ballon:1,kragen:"bund",futter:"#2a1f5c",neon:"",gurt:"",streif:1,patch:1,bund:1},nacht:{ballon:1,kragen:"hai",zahn:"#0c0a12",futter:"#0e0b16",neon:"#35e6ff",neon2:"#ff5fd0",gurt:"",leucht:1,bund:1},regen:{kragen:"kapuze",futter:"#1e5f6b",neon:"",gurt:"",lack:1,knopf:1,bund:0},kalt:{jacke:"#dcd6f5",kragen:"fell",futter:"#3a2f63",neon:"",gurt:"",stepp:1,bund:1},sonne:{jacke:"#fff1dc",kragen:"hemd",futter:"#f0d9b8",neon:"",gurt:"",kurz:1,bund:0}},Qd={flaeche(i,e){return za(yi,i)},gew(i,e,t=.42){let n=this.bn||(this.bn=this.m[0].skeleton.bones.map(o=>o.name)),s=o=>n.indexOf(o),r=os(.36,.45,e),a=t*os(.105,.19,Math.abs(i))*os(.42,.5,e);return[[s("Chest"),s("Spine"),s(i>0?"UpperArmL":"UpperArmR"),0],[r*(1-a),(1-r)*(1-a),a,0]]},tuch(i,e,t,n){let s=[],r=[],a=[],o=[],l=[],c=i[0].length-1;i.forEach((u,h)=>u.forEach((d,m)=>{s.push(d.x,d.y,d.z);let _=n?n(h/(i.length-1),m/c,d):[m/c,1-h/(i.length-1)];r.push(_[0],_[1]);let p=this.gew(d.x,d.y,t);o.push(...p[0]),l.push(...p[1])}));for(let u=0;u<i.length-1;u++)for(let h=0;h<c;h++){let d=u*(c+1)+h,m=d+c+1;a.push(d,m,d+1,m,m+1,d+1)}let f=new it;return f.setAttribute("position",new Pe(s,3)),f.setAttribute("uv",new Pe(r,2)),f.setIndex(a),this.haut(f,e,o,l)},punkt(i,e,t=0){let[,n,s,r]=za(yi,i),a=Math.cos(e),o=Math.sin(e),l=Math.sign(a)*Math.pow(Math.abs(a),.86);return Nt(o*(n+t),i,.072+l*((a>0?s-.072:.072-r)+t))},winkel(i){let e=za(Yx,i)[1],t=za(yi,i)[1];return Math.asin(Math.min(.98,e/t))},unterhemd(i){let t=[[.612,.046,.098,.008],[.598,.06,.112,-.004],[.58,.08,.126,-.02],[.56,.1,.14,-.032],[.535,.112,.158,-.042],[.505,.116,.178,-.046],[.47,.114,.186,-.042],[.435,.108,.18,-.032],[.4,.101,.168,-.018],[.375,.0965,.16,-.006],[.358,.094,.155,.002]],n=ka(t,4).map(([r,a,o,l])=>Array.from({length:73},(c,f)=>{let u=(f/72-.5)*xn,h=Math.cos(u),d=Math.sin(u)*a;return Nt(d,r,.072+h*(h>0?o-.072:.072-l)-(h>0?.04*os(.092,.066,Math.abs(d)):0))})),s=tn(512,128);s.fillStyle=i.kOben||"#1f1b27",s.fillRect(0,0,512,128),s.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<64;r++)s.fillRect(r*8,0,2,110);s.fillStyle="#8d5bd6",s.fillRect(0,117,512,11),this.tuch(n,new Xe({map:ls(s.canvas),roughness:.8,side:$e}),.3)},jackenstoff(i,e){let r=new Float32Array(655360),a=tn(1024,640),o=tn(1024,640),l=yi[0][0],c=yi[yi.length-1][0],f=x=>(l-x)/(l-c)*640,u=f(.368),h=i.jacke,d=bu(h)>.35,m=(...x)=>Oi(r,1024,640,...x);if(!e.stepp)for(let x of[1,-1]){let v=y=>512+x*y;for(let[y,E,S,R,M,b,T]of[[300,190,150,330,20,17,.9],[310,260,170,400,22,16,.9],[290,330,120,430,16,15,.9],[280,420,110,500,14,14,1],[300,480,140,545,12,13,1],[360,160,340,420,14,20,.7],[430,200,420,500,-12,20,.6],[120,500,210,560,-10,12,.8]])m(v(y),E,v(S),R,x*M,b,T*1.1),m(v(y)+x*b*1.5,E+b,v(S)+x*b*1.2,R+b,x*M,b*.9,-T*.85)}if(e.stepp)for(let x=0;x<640;x++)for(let v=0;v<1024;v++){let y=x%104/104;r[x*1024+v]=1.5*Math.pow(Math.sin(y*Math.PI),.55)-.9+.16*Math.sin(v*.11+Math.sin(x*.05)*2)*(1-Math.sin(y*Math.PI))}if(e.bund)for(let x=Math.ceil(u);x<640;x++)for(let v=0;v<1024;v++)r[x*1024+v]=.42*Math.sin(v/1024*xn*96);a.fillStyle=h,a.fillRect(0,0,1024,640);let _=e.leucht?tn(1024,640):null;_&&(_.fillStyle="#000",_.fillRect(0,0,1024,640));let p=(x,v,y,E=1)=>{for(let S of[1,-1])for(let[R,M]of[[E?"rgba(14,9,26,.55)":"",y+5],[v,y]]){if(!R)continue;let b=T=>{T.strokeStyle=R,T.lineWidth=M,T.lineJoin=T.lineCap="round",T.beginPath(),x.forEach(([w,P],I)=>T[I?"lineTo":"moveTo"](512+S*w,P)),T.stroke()};b(a),_&&R===v&&b(_)}};if(i.art!=="ohne"&&e.kurz&&this.hawaii(a,1024,640,h),e.neon){let x=i.streifen||e.neon;p([[222,0],[222,f(.5)],[196,f(.465)],[196,f(.425)],[214,f(.405)],[214,u-6]],x,11),p([[240,0],[240,f(.505)],[214,f(.47)],[214,f(.43)],[232,f(.41)],[232,u-6]],e.neon2,4,0)}if(e.gurt)for(let x of[1,-1]){let v=512+x*150,y=512+x*420,E=Math.min(v,y),S=Math.abs(y-v),R=f(.405),M=f(.378)-R;a.fillStyle="rgba(14,9,26,.45)",a.fillRect(E-3,R-3,S+6,M+8),a.fillStyle=e.gurt,a.fillRect(E,R,S,M),a.fillStyle="rgba(255,255,255,.16)",a.fillRect(E,R+4,S,5),a.fillStyle="rgba(0,0,0,.28)",a.fillRect(E,R+M*.5,S,3),a.fillStyle="#c9c3da",a.fillRect(512+x*176-9,R-3,18,M+6),a.fillStyle=e.gurt,a.fillRect(512+x*176-4,R+4,8,M-8)}if(!e.stepp&&!e.kurz&&(a.setLineDash([7,5]),p([[258,0],[258,u]],d?"rgba(90,80,130,.5)":"rgba(255,255,255,.22)",2,0),a.setLineDash([])),e.patch){a.save(),a.translate(680,f(.437)),a.scale(.8,.86),a.lineJoin="round";let x=()=>{a.beginPath(),a.moveTo(-30,-44),a.lineTo(6,-44),a.lineTo(6,-30),a.lineTo(-2,-30),a.lineTo(-2,26),a.lineTo(20,26),a.lineTo(20,10),a.lineTo(34,10),a.lineTo(34,44),a.lineTo(-30,44),a.lineTo(-30,30),a.lineTo(-22,30),a.lineTo(-22,-30),a.lineTo(-30,-30),a.closePath()};x(),a.strokeStyle="#ff8fbe",a.lineWidth=15,a.stroke(),x(),a.strokeStyle="#fff8ec",a.lineWidth=8,a.stroke(),x(),a.fillStyle="#5fe3ea",a.fill(),a.restore()}if(e.bund){let x=e.streif?on(h,.72):e.leucht?"#15111f":d?on(h,.9):on(h,.8);a.fillStyle=x,a.fillRect(0,u,1024,640-u),e.streif&&(a.fillStyle=i.arm,a.fillRect(0,u+20,1024,11),a.fillRect(0,u+42,1024,11)),a.fillStyle="rgba(8,5,18,.30)",a.fillRect(0,u-3,1024,5)}else a.fillStyle="rgba(8,5,18,.25)",a.fillRect(0,594,1024,3);if(d&&!e.stepp)for(let x=0;x<r.length;x++)r[x]*=.62;let g=Bi("",a,o,r,1024,640);return _&&(g.leu=ls(_.canvas)),g},material(i,e,t={}){return new Xe({map:i.map,normalMap:i.nor,normalScale:new le(e.stepp?1.4:.9,e.stepp?1.4:.9),roughness:e.lack?.22:e.leucht?.5:.8,metalness:0,side:$e,...i.leu?{emissiveMap:i.leu,emissive:new be("#ffffff"),emissiveIntensity:.95}:{},...t})},jacke(i){let e={...Ha[i.basis]||Ha[""]};this.schnitt=e,this.unterhemd(i);let t=this.jackenstoff(i,e),n=this.material(t,e),s=90,r=[],a=yi[0][0],o=yi[yi.length-1][0];for(let l of ka(yi,5,10)){let c=l[0],f=this.winkel(c);r.push(Array.from({length:s+1},(u,h)=>{let d=f+(xn-2*f)*h/s,m=e.stepp&&c>.372?.0085*Math.pow(Math.abs(Math.sin((a-c)/(a-o)*640/104*Math.PI)),.6):0,_=this.punkt(c,d,m+(c>.37?.0016*Math.sin(d*7+c*50):0));return _.w=d,_}))}this.tuch(r,n,.42,(l,c,f)=>[(f.w/xn+.5)%1===0?0:f.w/xn+.5,(f.y-o)/(a-o)]),this.tuch(r.map(l=>l.map(c=>Nt(c.x*.965,c.y+(c.y<.34?.002:0),.072+(c.z-.072)*.965))),new Xe({color:e.futter,roughness:.9,side:$e}),.42);for(let l of[1,-1]){let c=[];for(let h=0;h<=16;h++){let d=.575+-.23649999999999993*h/16;c.push(this.punkt(d,l*this.winkel(d),8e-4))}let f=new Yt(c);if(((h,d,m)=>{let _=new rn(f,60,h,8);this.netzgew(_,new Xe({color:d,roughness:.5,...m}))})(.0042,e.streif?i.arm:e.lack?on(i.jacke,.82):e.leucht?i.streifen||e.neon:e.kurz?i.jacke:e.stepp?on(i.jacke,.8):"#2a2438",e.leucht?{emissive:i.streifen||e.neon,emissiveIntensity:.8}:e.lack?{roughness:.25}:{}),e.knopf||e.streif||e.kurz)for(let h=0;h<(e.kurz?4:5);h++){let d=.505-h*.032-(e.kurz?.01:0),m=this.punkt(d,l*(this.winkel(d)+.11),.002),_=new kt(.0058,18,10);_.scale(1,1,.45),_.rotateY(l*.45),_.translate(m.x,m.y,m.z),this.netzgew(_,new Xe({color:e.streif||e.kurz?"#fff6e4":"#dfeff2",roughness:.25,metalness:e.kurz?0:.5}))}}this.jaermel(i,e),this["k_"+e.kragen](i,e)},netzgew(i,e){let t=i.attributes.position,n=[],s=[];for(let r=0;r<t.count;r++){let a=this.gew(t.getX(r),t.getY(r));n.push(...a[0]),s.push(...a[1])}return this.haut(i,e,n,s)},kragennetz(i,e,t,n){let s=i.map(a=>new Yt([...a.map(o=>Nt(...o)),...a.slice(0,-1).reverse().map(([o,l,c])=>Nt(-o,l,c))],!1,"centripetal")),r=[];for(let a=0;a<=e;a++){let o=a/e,l=new Yt(s.map(c=>c.getPoint(o)),!1,"centripetal");r.push(Array.from({length:t+1},(c,f)=>{let u=l.getPoint(f/t);return n&&n(u,o,f/t),u}))}return r},hailinien(){return[[[.064,.345,.203],[.071,.4,.208],[.086,.455,.206],[.11,.505,.18],[.126,.552,.118],[.124,.58,.05],[.085,.592,-.02],[0,.596,-.045]],[[.066,.345,.216],[.075,.402,.226],[.096,.462,.226],[.137,.52,.19],[.166,.577,.118],[.166,.612,.034],[.108,.628,-.04],[0,.632,-.07]],[[.074,.345,.219],[.09,.4,.229],[.118,.458,.226],[.164,.514,.186],[.192,.566,.11],[.19,.597,.022],[.124,.612,-.058],[0,.615,-.088]],[[.079,.345,.212],[.104,.392,.217],[.145,.432,.198],[.19,.476,.156],[.212,.523,.09],[.204,.552,.004],[.134,.56,-.064],[0,.56,-.09]],[[.075,.346,.205],[.099,.395,.208],[.138,.437,.188],[.181,.482,.148],[.202,.528,.086],[.194,.556,.006],[.128,.564,-.058],[0,.564,-.084]]]},k_hai(i,e){let s=tn(1536,256),r=e.leucht?tn(1536,256):null,a=i.streifen||e.neon;s.fillStyle=e.futter,s.fillRect(0,0,1536,256);let o=256*.25;s.fillStyle=i.jacke,s.fillRect(0,o-10,1536,256-o+10),s.fillStyle=e.zahn,s.fillRect(0,o+12,1536,16);for(let u=0;u<26;u++){let h=u*1536/26,d=1536/26,m=u%2?60:44;s.beginPath(),s.moveTo(h,o+26),s.lineTo(h+d*.5,o+26+m),s.lineTo(h+d,o+26),s.fill()}let l=(u,h,d)=>{s.fillStyle=h,s.fillRect(0,u,1536,d),r&&(r.fillStyle=h,r.fillRect(0,u,1536,d))};if(r){r.fillStyle="#000",r.fillRect(0,0,1536,256);for(let u of[s,r]){u.strokeStyle=a,u.lineWidth=5,u.lineJoin="round",u.beginPath();for(let h=0;h<26;h++){let d=h*1536/26,m=1536/26,_=h%2?60:44;h||u.moveTo(d,o+28),u.lineTo(d+m*.5,o+28+_),u.lineTo(d+m,o+28)}u.stroke()}l(256*.72,e.neon2,5)}else s.fillStyle="rgba(40,30,70,.30)",s.fillRect(0,256*.715,1536,3),s.fillStyle=on(i.jacke,.88),s.fillRect(0,256*.74,1536,256*.26);let c=this.kragennetz(this.hailinien(),110,26),f=new Xe({map:ls(s.canvas),roughness:e.leucht?.5:.8,side:$e,...r?{emissiveMap:ls(r.canvas),emissive:new be("#fff"),emissiveIntensity:.95}:{}});this.tuch(c,f,.3,(u,h)=>[u,1-h])},k_kapuze(i,e){let s=tn(1024,256);s.fillStyle=e.futter,s.fillRect(0,0,1024,256),s.fillStyle=i.jacke,s.fillRect(0,256*.22,1024,256),s.fillStyle=on(i.jacke,.8),s.fillRect(0,256*.345,1024,4),s.fillRect(0,256*.7,1024,4),this.tuch(this.kragennetz(this.hailinien(),110,26,(r,a,o)=>{r.y+=.006*Math.sin(a*31)*Math.sin(o*Math.PI)}),new Xe({map:ls(s.canvas),roughness:.22,side:$e}),.3,(r,a)=>[r,1-a]);for(let r of[1,-1]){let a=[Nt(r*.092,.462,.233),Nt(r*.096,.43,.24),Nt(r*.098,.395,.238)],o=new Yt(a);this.netzgew(new rn(o,20,.0032,8),new Xe({color:"#f6f2ff",roughness:.6}));let l=new kt(.0075,16,12);l.translate(r*.098,.39,.238),this.netzgew(l,new Xe({color:e.futter,roughness:.3}))}},k_bund(i,e){let s=tn(1024,128),r=tn(1024,128),a=new Float32Array(1024*128);for(let h=0;h<128;h++)for(let d=0;d<1024;d++)a[h*1024+d]=.5*Math.sin(d/1024*xn*90);s.fillStyle=on(i.jacke,.72),s.fillRect(0,0,1024,128),s.fillStyle=i.arm;for(let h of[.18,.34,.62,.78])s.fillRect(0,128*h,1024,128*.07);let o=Bi("",s,r,a,1024,128),l=[],c=[],f=[];for(let[h,d]of[[.5,0],[.525,0],[.55,0],[.57,0],[.584,0]]){let m=this.winkel(h),_=this.punkt(h,m,.001);l.push([_.x,_.y,_.z])}let u=[[.072,.592,.098],[.078,.597,.055],[.06,.6,.012],[0,.602,-.006]];l.push(...u),l.forEach(([h,d,m],_)=>{let p=Math.min(1,_/5);c.push([h-.01*(1-p*.3),d+.004+.024*p,m+.012-.01*p]),f.push([h+.012,d-.004+.004*p,m+.01-.004*p])}),this.tuch(this.kragennetz([l.map(([h,d,m])=>[h-.006,d,m-.004]),c,f.map(([h,d,m])=>[h+.004,d+.006,m+.003]),f.map(([h,d,m])=>[h+.008,d-.012,m+.001])],90,16),this.material(o,e),.2,(h,d)=>[h,1-d])},k_hemd(i){let e=[[.072,.478,.208],[.09,.512,.196],[.092,.545,.17],[.084,.572,.135],[.078,.59,.092],[.076,.598,.05],[.056,.602,.012],[0,.604,-.006]],t=[[.073,.478,.212],[.092,.514,.204],[.096,.549,.18],[.09,.579,.145],[.086,.603,.095],[.082,.613,.048],[.06,.617,.004],[0,.618,-.014]],n=[[.078,.476,.212],[.136,.498,.184],[.14,.528,.162],[.132,.552,.132],[.118,.575,.09],[.112,.586,.04],[.076,.588,-.018],[0,.588,-.034]];this.tuch(this.kragennetz([e,t,t.map((s,r)=>s.map((a,o)=>a+(n[r][o]-a)*.45+(o===1?.004:0))),n],90,16),new Xe({color:on(i.jacke,1.02),roughness:.8,side:$e}),.2)},k_fell(i){let e=this.hailinien();this.fell(this.kragennetz(e,90,20),"#fffaf4",.026,[11,2.6])},fell(i,e,t,n,s){let r=tn(256,256),a=r.createImageData(256,256),o=7,l=()=>(o=o*16807%2147483647)/2147483647;for(let _=0;_<256*256;_++)a.data[_*4]=a.data[_*4+1]=a.data[_*4+2]=255,a.data[_*4+3]=0;for(let _=0;_<5200;_++){let p=l()*256|0,g=l()*256|0,x=90+l()*165;for(let[v,y,E]of[[0,0,1],[1,0,.8],[0,1,.8],[1,1,.7],[-1,0,.6],[0,-1,.6],[2,0,.35],[0,2,.35]]){let S=((g+y+256)%256*256+(p+v+256)%256)*4+3;a.data[S]=Math.max(a.data[S],x*E)}}r.putImageData(a,0,0);let c=i[0].length,f=i.map((_,p)=>_.map((g,x)=>{let v=i[Math.min(i.length-1,p+1)][x].clone().sub(i[Math.max(0,p-1)][x]),y=_[Math.min(c-1,x+1)].clone().sub(_[Math.max(0,x-1)]);return v.cross(y).normalize()})),u=0;i.forEach((_,p)=>_.forEach((g,x)=>{x>c*.4&&x<c*.7&&(u+=f[p][x].dot(Nt(g.x,0,g.z-.06)))}));let h=u<0?-1:1,d=14,m=new be(e);for(let _=0;_<=d;_++){let p=_/d,g=new qt(r.canvas);g.wrapS=g.wrapT=nn,g.generateMipmaps=!1,g.minFilter=Lt;let x=i.map((E,S)=>E.map((R,M)=>{let b=R.clone().addScaledVector(f[S][M],h*t*p);return b.y-=t*.55*p*p,b.x+=t*.16*p*Math.sin(S*1.9+M*2.3),b.z+=t*.16*p*Math.cos(S*2.7+M*1.3),b})),v=new Xe({color:m.clone().multiplyScalar(.9+.14*p),roughness:1,side:$e,..._?{alphaMap:null,map:g,alphaTest:.06+.74*p,transparent:!1}:{}}),y=this.tuch(x,v,.3,(E,S)=>[E*n[0]/2,S*n[1]/4]);y.castShadow=!_,y.receiveShadow=!1}},hawaii(i,e,t,n){let s=11,r=()=>(s=s*16807%2147483647)/2147483647,a=bu(n)>.55,o=(c,f,u,h,d)=>{i.save(),i.translate(c,f),i.rotate(u),i.fillStyle=d,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(h*.5,-h*.22,h,0),i.quadraticCurveTo(h*.5,h*.22,0,0),i.fill(),i.restore()},l=(c,f,u,h)=>{let d=r()*6;for(let m=0;m<5;m++){let _=d+m/5*xn;i.fillStyle=h,i.beginPath(),i.ellipse(c+Math.cos(_)*u*.62,f+Math.sin(_)*u*.62,u*.62,u*.44,_,0,xn),i.fill()}i.fillStyle="#ffd667",i.beginPath(),i.arc(c,f,u*.28,0,xn),i.fill()};for(let c=0;c<Math.ceil(t/92)+1;c++)for(let f=0;f<Math.round(e/102.4);f++){let u=(f+(c%2?.5:0)+.18*(r()-.5))*102.4,h=c*92+14*(r()-.5),d=[a?"#ff6fa8":"#fff4e6",a?"#39c3dc":"#ff9cc4",a?"#9a78ff":"#ffe08a"][(f+c*2)%3];for(let m of[0,e]){for(let _=0;_<4;_++)o(u-(m&&u>e/2?m:0),h,_*1.6+f+c,46,a?_%2?"#3fb39a":"#7fd3b4":_%2?on(n,.62):on(n,.78));l(u-(m&&u>e/2?m:0),h,19+(f*7+c*3)%3*3,d)}}},jaermel(i,e){let t=i.arm||i.jacke;if(this.gelenk(),e.kurz){this.arme(),this.rohrarm(i,{...i,jacke:i.jacke},e,[[.06,.528,.036,.05],[.095,.521,.056,.062],[.13,.494,.06,.066],[.158,.446,.059,.066],[.178,.405,.06,.067],[.186,.388,.0605,.0675],[.1865,.387,.057,.064]],4,0,"kurz");return}this.rohrarm(i,{...i,jacke:t},e,e.ballon?[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.062,.066],[.165,.43,.058,.062],[.194,.368,.058,.062],[.222,.312,.071,.074],[.246,.258,.088,.091],[.266,.206,.095,.098],[.281,.166,.086,.09],[.292,.14,.06,.064],[.2965,.129,.0465,.0495],[.3085,.086,.0445,.047],[.3105,.076,.036,.038]]:[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.064,.068],[.165,.43,.064,.068],[.196,.368,.064,.067],[.226,.312,.067,.07],[.25,.254,.071,.074],[.27,.2,.07,.073],[.284,.163,.061,.064],[.291,.146,.047,.05],[.295,.135,.0465,.0495],[.3085,.086,.0445,.047],[.3105,.076,.036,.038]],e.ballon?9:8,.066,"lang")},rohrarm(i,e,t,n,s,r,a){let o=this.bn,l=48,c=.053,f=ka(n,7,s),u=[0];for(let M=1;M<f.length;M++)u.push(u[M-1]+Math.hypot(f[M][0]-f[M-1][0],f[M][1]-f[M-1][1]));let h=u[u.length-1],d=768,m=t.kurz?320:896,_=new Float32Array(d*m),p=tn(d,m),g=tn(d,m),x=r?m*(1-r/h):m,v=M=>(M%d+d)%d,y=bu(e.jacke)>.35;if(t.stepp)for(let b=0;b<x;b++)for(let T=0;T<d;T++){let w=b%92/92;_[b*d+T]=1.5*Math.pow(Math.sin(w*Math.PI),.55)-.9+.16*Math.sin(T*.15+Math.sin(b*.04)*2)*(1-Math.sin(w*Math.PI))}else{let M=(b,T,w,P,I,N,D)=>Oi(_,d,m,b*1.5,T*1.4,w*1.5,P*1.4,I*1.5,N*1.45,D);for(let[b,T,w,P,I,N,D]of t.kurz?[[330,20,420,110,16,14,.8],[180,20,100,110,-16,14,.8],[40,40,90,170,10,15,.7],[470,40,420,170,-10,15,.7]]:[[330,70,420,170,16,14,.9],[180,70,100,170,-16,14,.9],[300,190,420,250,18,13,.9],[210,200,90,255,-18,13,.9],[60,290,180,330,14,13,1.1],[460,290,340,335,-14,13,1.1],[30,330,150,372,14,12,1.1],[490,332,360,378,-14,12,1.1],[300,400,330,500,10,17,.8],[200,400,180,500,-10,17,.8],[420,420,400,520,10,17,.7],[100,420,120,520,-10,17,.7]])M(b,T,w,P,I,N,D*1.2),M(b,T+N*1.5,w,P+N*1.5,I,N*.9,-D);if(r)for(let b=0;b<12;b++){let T=b*43+10,w=x/1.4;M(T,w-8,T+(b%2?10:-8),w-76-b%3*18,4,10,1.1),M(T+20,w-8,T+20+(b%2?8:-10),w-60,4,9,-.9)}}if(r)for(let M=Math.ceil(x);M<m;M++)for(let b=0;b<d;b++)_[M*d+b]=.42*Math.sin(b/d*xn*40);p.fillStyle=e.jacke,p.fillRect(0,0,d,m);let E=t.leucht?tn(d,m):null;if(E&&(E.fillStyle="#000",E.fillRect(0,0,d,m)),t.kurz&&(e.art!=="ohne"&&this.hawaii(p,d,m,e.jacke),p.fillStyle=on(e.jacke,.78),p.fillRect(0,m-26,d,3)),t.neon){let M=i.streifen||t.neon;for(let[b,T,w]of[["rgba(12,8,24,.5)",24,0],[M,15,0],["rgba(12,8,24,.35)",13,40],[M,7,40],[t.neon2,5,-22]]){let P=[[384+w,0],[384+w,x*.44],[408+w,x*.5],[408+w,x*.84],[384+w,x*.9],[384+w,x-4]],I=N=>{N.strokeStyle=b,N.lineWidth=T,N.lineJoin="round",N.beginPath(),P.forEach(([D,F],B)=>N[B?"lineTo":"moveTo"](D,F)),N.stroke()};I(p),E&&b[0]==="#"&&I(E)}}if(r&&(p.fillStyle=t.streif?on(i.jacke,.72):t.leucht?"#15111f":t.lack?on(e.jacke,.86):y?on(e.jacke,.9):on(e.jacke,.8),p.fillRect(0,x,d,m-x),t.streif&&(p.fillStyle=e.jacke,p.fillRect(0,x+(m-x)*.24,d,(m-x)*.14),p.fillRect(0,x+(m-x)*.54,d,(m-x)*.14)),p.fillStyle="rgba(8,5,18,.30)",p.fillRect(0,x-3,d,5)),y&&!t.stepp)for(let M=0;M<_.length;M++)_[M]*=.58;let S=Bi("",p,g,_,d,m);E&&(S.leu=ls(E.canvas));let R=this.material(S,t);for(let M of[1,-1])this.armnetz(M,f,u,h,l,c,R,(b,T,w)=>t.stepp&&w<1-r/h?.007*Math.pow(Math.abs(Math.sin(w*m/92*Math.PI)),.6)/.064:T<.46&&T>.16?.022*Math.sin(b*4+T*40):0)},armnetz(i,e,t,n,s,r,a,o,l=.36,c=.27){let f=this.bn,u=i>0?"L":"R",h=f.indexOf("Chest"),d=f.indexOf("UpperArm"+u),m=f.indexOf("LowerArm"+u),_=f.indexOf("Hand"+u),p=[],g=[],x=[],v=[],y=[];e.forEach(([M,b,T,w],P)=>{let I=e[Math.max(0,P-1)],N=e[Math.min(e.length-1,P+1)],D=Math.hypot(N[0]-I[0],N[1]-I[1])||1,F=-(N[1]-I[1])/D,B=(N[0]-I[0])/D,q=os(.075,.15,M),W=os(l,c,b),J=os(.15,.115,b)*.7;for(let j=0;j<=s;j++){let Y=(j/s-.5)*xn,Me=1+o(Y,b,t[P]/n),ue=Math.cos(Y)*T*Me,Se=Math.sin(Y)*w*Me;p.push(i*(M+F*ue),b+B*ue,r+Se),g.push((i>0,j/s),1-t[P]/n),v.push(h,d,m,_),y.push(1-q,q*(1-W),q*W*(1-J),q*W*J)}});for(let M=0;M<e.length-1;M++)for(let b=0;b<s;b++){let T=M*(s+1)+b,w=T+s+1;i>0?x.push(T,w,T+1,w,w+1,T+1):x.push(T,T+1,w,w,T+1,w+1)}let E=new it;E.setAttribute("position",new Pe(p,3)),E.setAttribute("uv",new Pe(g,2)),E.setIndex(x);let S=this.haut(E,a,v,y),R=E.attributes.normal;for(let M=0;M<e.length;M++){let b=M*(s+1),T=b+s,w=Nt(R.getX(b)+R.getX(T),R.getY(b)+R.getY(T),R.getZ(b)+R.getZ(T)).normalize();R.setXYZ(b,w.x,w.y,w.z),R.setXYZ(T,w.x,w.y,w.z)}return S},gelenk(){this.bn||this.gew(0,.5);let i=ka([[.29,.14,.0235,.025],[.298,.112,.0235,.0265],[.303,.092,.0225,.0275],[.305,.082,.0165,.022],[.306,.077,.004,.008]],5),e=new Xe({color:"#e9c0b3",roughness:.7,emissive:"#f6c6b8",emissiveIntensity:.27});for(let t of[1,-1])this.armnetz(t,i,i.map((n,s)=>s),i.length-1,32,.05,e,()=>0)},arme(){this.bn||this.gew(0,.5);let i=ka([[.085,.52,.034,.04],[.125,.492,.037,.04],[.16,.436,.034,.036],[.19,.376,.0315,.033],[.219,.315,.0305,.0318],[.24,.268,.03,.031],[.262,.212,.027,.028],[.28,.165,.0235,.0245],[.292,.13,.0215,.023],[.299,.104,.021,.0235],[.305,.08,.02,.024]],8),e=new Xe({color:"#e9c0b3",roughness:.7,emissive:"#f6c6b8",emissiveIntensity:.27});for(let t of[1,-1]){this.armnetz(t,i,i.map((s,r)=>r),i.length-1,36,.05,e,()=>0,.355,.275);let n=this.bn;for(let[s,r,a]of[[0,t>0?"#ff7ab8":"#39c9dc",.0042],[.01,"#ffd667",.0034],[.019,t>0?"#39c9dc":"#ff7ab8",.0042]]){let o=new zt(.0265,a,10,40);if(o.scale(1,1.02,1.6),o.rotateX(Math.PI/2),o.rotateZ(-.27),t<0&&o.scale(1,1,1),o.translate(.3015-s*.28,.099+s,.05),t<0){o.scale(-1,1,1);let l=o.index.array;for(let c=0;c<l.length;c+=3){let f=l[c];l[c]=l[c+1],l[c+1]=f}}this.fest(o,new Xe({color:r,roughness:.7}),"Hand"+(t>0?"L":"R"))}}}};Object.assign(Qd,{kapuze(i){this.gelenk();let e=[[[.002,.556,.146],[.036,.57,.138],[.066,.585,.106],[.078,.598,.06],[.068,.606,.01],[0,.608,-.01]],[[.002,.558,.166],[.044,.58,.158],[.084,.606,.116],[.1,.624,.055],[.088,.632,-.01],[0,.634,-.04]],[[.004,.545,.184],[.06,.564,.172],[.109,.59,.116],[.125,.604,.045],[.11,.606,-.035],[0,.6,-.075]],[[.006,.53,.188],[.064,.54,.176],[.119,.562,.11],[.133,.568,.04],[.12,.562,-.04],[0,.52,-.095]],[[.006,.533,.178],[.06,.545,.165],[.111,.565,.103],[.125,.57,.04],[.112,.564,-.036],[0,.524,-.085]]],t=1024,n=256,s=tn(t,n),r=tn(t,n),a=new Float32Array(t*n);for(let[l,c,f,u,h,d,m]of[[90,90,300,130,16,14,.8],[934,90,724,130,-16,14,.8],[200,160,420,120,-14,13,.7],[824,160,604,120,14,13,.7],[40,170,160,200,10,11,.7],[984,170,864,200,-10,11,.7]])Oi(a,t,n,l,c,f,u,h,d,m),Oi(a,t,n,l,c+d*1.5,f,u+d*1.5,h,d*.9,-m*.9);s.fillStyle=i.jacke,s.fillRect(0,0,t,n),s.fillStyle="#1a1526",s.fillRect(0,0,t,n*.2),s.fillStyle=i.kStreif,s.fillRect(0,n*.205,t,4),s.strokeStyle="rgba(255,255,255,.22)",s.lineWidth=2,s.setLineDash([7,5]),s.beginPath(),s.moveTo(0,n*.3),s.lineTo(t,n*.3),s.stroke();let o=Bi("",s,r,a,t,n);this.tuch(this.kragennetz(e,100,24),this.material(o,{}),.15,(l,c)=>[l,1-c])},strick(i,e,t){let n=tn(e*16,t*16),s=tn(e*16,t*16);s.fillStyle="#333",s.fillRect(0,0,e*16,t*16);for(let r=0;r<e;r++){let a=i[Math.floor(r/e*i.length)];n.fillStyle=on(a,.66),n.fillRect(r*16,0,16,t*16);for(let o=0;o<t;o++)for(let l of[1,-1])for(let[c,f,u]of[[n,a,5.6],[s,"#fff",4.6]])c.strokeStyle=f,c.lineWidth=u,c.lineCap="round",c.beginPath(),c.moveTo(r*16+2,o*16+8+l*6),c.lineTo(r*16+13,o*16+8+l*2.6),c.stroke()}return{map:ls(n.canvas),bumpMap:new qt(s.canvas)}},schal(i){let e=i||"#ff6fa8",t="#fff6ea",n=[e,e,e,t,t,e,e,e,e,t,t,e],s=this.strick([...n,...n],96,7),r=new Xe({map:s.map,bumpMap:s.bumpMap,bumpScale:2.2,roughness:1,side:$e});for(let[h,d,m,_,p,g,x]of[[.629,.066,.062,.05,.0265,.1,.4],[.604,.083,.081,.05,.0285,.2,1.6]]){let v=[];for(let S=0;S<=18;S++)v.push(Array.from({length:121},(R,M)=>{let b=M/120*xn,T=S/18*xn,w=1+.07*Math.sin(b*3+x)+.05*Math.sin(b*7+x*2),P=p*w*(1+.07*Math.sin(T*3+b*2)),I=d+Math.cos(T)*P*.82,N=m+Math.cos(T)*P*.82;return Nt(Math.sin(b)*I,h+Math.sin(T)*P*1.06-g*Math.cos(b)*N*.9+.004*Math.sin(b*2+x),_+Math.cos(b)*N)}));this.tuch(v,r,0,(S,R)=>[R,S])}let a=[[.66,.1],[.6,.158],[.575,.172],[.545,.196],[.51,.222],[.47,.229],[.43,.224],[.39,.216],[.35,.214],[.3,.222]],o=this.strick([e,e,t,e,e,e,e,e,t,t,e,t],44,9),l=new Xe({map:o.map,bumpMap:o.bumpMap,bumpScale:2.2,roughness:1,side:$e}),c=h=>{let d=m=>za(a,m)[1];return(d(h-.012)+d(h)+d(h+.012))/3};for(let[h,d,m,_]of[[.016,.04,.372,.006],[-.01,-.034,.425,.002]]){let x=[];for(let v=0;v<=44;v++){let y=v/44,E=.594+(m-.594)*y,S=h+(d-h)*y,R=.021+.012*os(0,.35,y);x.push(Array.from({length:21},(M,b)=>{let T=b/20*xn,w=Math.cos(T),P=Math.sin(T),I=Math.sign(w)*Math.pow(Math.abs(w),.5)*R;return Nt(S+I,E,c(E)+_+.008+Math.sign(P)*Math.pow(Math.abs(P),.6)*.0068-I*I*5+.0028*Math.sin(I*170+y*5)*(1-y*.4))}))}this.tuch(x,l,0,(v,y)=>[v,y*2]);for(let v=0;v<9;v++){let y=(v/8-.5)*.06,E=m,S=c(E)+_+.008-y*y*5,R=new Yt([Nt(d+y,E+.004,S),Nt(d+y*1.05,E-.016,S+.002),Nt(d+y*1.12+.0015*Math.sin(v*5),E-.034,S+.001)]);this.netzgew(new rn(R,8,.003,7),new Xe({color:v%2?e:t,roughness:1}))}}let f=new kt(1,36,24);f.scale(.033,.027,.022),f.translate(.003,.59,.165);let u=this.strick([e,e,e,t,e,e],24,12);this.fest(f,new Xe({map:u.map,bumpMap:u.bumpMap,bumpScale:2.2,roughness:1}),"Chest")},brille(i){let e=i||"#ff5fa6",t=new Xe({color:e,roughness:.22}),n=tn(64,64),s=n.createLinearGradient(0,0,0,64);s.addColorStop(0,e),s.addColorStop(1,"#ffd0a0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new en({map:ls(n.canvas),roughness:.05,transparent:!0,opacity:.46,side:$e,depthWrite:!1,envMapIntensity:2}),a=Array.from({length:60},(l,c)=>{let f=c/60*xn;return[16*Math.pow(Math.sin(f),3)/16*.0345,(13*Math.cos(f)-5*Math.cos(2*f)-2*Math.cos(3*f)-Math.cos(4*f))/16*.0315+.003]});for(let l of[1,-1]){let c=p=>(p.rotateZ(-l*.1),p.rotateY(l*.3),p.translate(l*.0415,.75,.1515),p),f=new Yt(a.map(([p,g])=>Nt(p,g,0)),!0);this.fest(c(new rn(f,120,.0036,10,!0)),t,"Head");let u=new In(a.map(([p,g])=>new le(p,g))),h=new fa(u,2),d=h.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,.5,(d.getY(p)+.035)/.07);let m=this.fest(c(h),r,"Head");m.castShadow=!1;let _=new Yt([Nt(l*.073,.757,.142),Nt(l*.086,.759,.118),Nt(l*.09,.762,.06)]);this.fest(new rn(_,20,.0028,8),t,"Head")}let o=new Yt([Nt(-.0135,.754,.16),Nt(0,.759,.1655),Nt(.0135,.754,.16)]);this.fest(new rn(o,14,.003,8),t,"Head")}});var ep=i=>Object.assign(i.prototype,Qd);var It=Math.PI*2,Zx={morgen:{jacke:"#6652ab",rock:0,pulli:1},regen:{jacke:"#ffd21f",muster:0,rock:1,schuh:"#ffd21f",glanz:1},kalt:{jacke:"",rock:1,schal:1},sonne:{jacke:"",rock:1,brille:1},hoodie:{jacke:"#3a3157",rock:1,hoodie:1},college:{jacke:"#5a3fd0",arm:"#f7f2ea",rock:1},nacht:{jacke:"#262036",rock:1,leucht:1}};function Su(i,e,t,n){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),a=new be(i),o=a.r*.3+a.g*.59+a.b*.11>.72;r.fillStyle=i,r.fillRect(0,0,128,128);let l=t||(o?"#8f7bff":"#fff3c4"),c=n||(o?"#ff8fbe":"#ffffff"),f=(d,m,_,p)=>{r.fillStyle=p,r.beginPath();for(let g=0;g<10;g++){let x=g/10*It-1.57,v=g%2?_*.45:_;r.lineTo(d+Math.cos(x)*v,m+Math.sin(x)*v)}r.fill()},u=(d,m,_,p)=>{r.fillStyle=p,r.beginPath(),r.moveTo(d,m+_),r.bezierCurveTo(d-_*2,m-_*.4,d-_*.8,m-_*1.5,d,m-_*.4),r.bezierCurveTo(d+_*.8,m-_*1.5,d+_*2,m-_*.4,d,m+_),r.fill()};if(e==="sterne")f(34,38,16,l),f(96,96,12,l),f(98,28,6,c),f(30,102,6,c);else if(e==="herzen")u(34,38,14,t||(o?"#ff6fa8":"#fff")),u(96,98,11,t||(o?"#ff6fa8":"#fff"));else if(e==="punkte"){for(let[d,m]of[[32,32],[96,96]])r.fillStyle=c,r.beginPath(),r.arc(d,m,13,0,It),r.fill();for(let[d,m]of[[96,32],[32,96]])r.fillStyle=l,r.beginPath(),r.arc(d,m,7,0,It),r.fill()}else if(e==="karos")r.globalAlpha=.38,r.fillStyle=c,r.fillRect(0,0,64,128),r.fillRect(0,0,128,64),r.globalAlpha=.8,r.fillStyle=l,r.fillRect(94,0,4,128),r.fillRect(0,94,128,4),r.globalAlpha=1;else if(e==="pfoten"){let d=(m,_,p,g)=>{r.fillStyle=g,r.beginPath(),r.ellipse(m,_+5*p,9*p,7.5*p,0,0,It),r.fill();for(let[x,v]of[[-9,-4],[-3.4,-9],[3.4,-9],[9,-4]])r.beginPath(),r.ellipse(m+x*p,_+v*p,3.1*p,4*p,0,0,It),r.fill()};d(36,38,1.35,l),d(96,98,1.05,c)}else e!=="ohne"&&(r.fillStyle=l,r.beginPath(),r.arc(36,40,15,0,It),r.fill(),r.fillStyle=i,r.beginPath(),r.arc(43,35,13,0,It),r.fill(),f(96,92,9,c),f(90,28,6,c),f(30,104,6,c));let h=new qt(s);return h.colorSpace=pt,h.wrapS=h.wrapT=nn,h}function Tu(i){let e=typeof i=="string"?{basis:i}:i||{},t=e.f||{},n={...Zx[e.basis]||{rock:1}};return n.basis=e.basis||"",n.streifen=t.streifen||"",Ha[n.basis]&&(n.genaeht=1,n.jacke||(n.jacke=Ha[n.basis].jacke)),n.art=e.muster||(n.hoodie?"qualle":"monde"),n.pulli?t.stoff&&(n.jacke=t.stoff):t.jacke&&(n.jacke=t.jacke),t.arm&&n.arm&&(n.arm=t.arm),n.kStreif=t.streifen||"#5fe3ea",t.stiefel&&(n.schuh=t.stiefel),n.kSchuh=t.socken||"",n.kRock=t.rock||"",n.kOben=t.oben||"",n.kStrumpf=t.strumpf||"",n.kSchal=t.schal||"",n.kBrille=t.brille||"",n}var Va=class{constructor(e,t){this.root=e,this.fig=t,this.teile=[],this.m=[],e.traverse(n=>{n.isSkinnedMesh&&/Body/.test(n.name)&&this.m.push(n)}),this.u={kJ:{value:new be},kS:{value:new be},kAn:{value:new mt(0,0,0,0)},kL:{value:new be},kX:{value:new mt(0,0,0,0)},kR:{value:new be},kO:{value:new be},kT:{value:new be},kAz:{value:new U}};for(let n of this.m){let s=n.geometry,r=s.attributes.position.count,a=new Float32Array(r),o=n.skeleton.bones.map(h=>h.name),l=new Float32Array(r*3),c=new U;for(let h=0;h<r;h++){let d=0,m=0;for(let p=0;p<4;p++){let g=s.attributes.skinWeight.getComponent(h,p);g>d&&(d=g,m=s.attributes.skinIndex.getComponent(h,p))}let _=o[m];a[h]=/Jacke/.test(_)?2:/Aermel|Arm/.test(_)?1:/Skirt/.test(_)?4:/UpperLeg|LowerLeg/.test(_)?5:/Foot|Toe/.test(_)?6:/Chest|Spine|Hips/.test(_)?3:/Neck/.test(_)?8:/Hair|Braid/.test(_)?7:0,c.fromBufferAttribute(s.attributes.position,h),l.set([c.x,c.y,c.z],h*3)}s.setAttribute("teil",new Tt(a,1)),s.setAttribute("ort",new Tt(l,3)),s.setAttribute("maske",new Tt(new Float32Array(r).fill(1),1));let f=n.material,u=f.onBeforeCompile;f.onBeforeCompile=(h,d)=>{u&&u.call(f,h,d),Object.assign(h.uniforms,this.u),h.vertexShader=`attribute float teil;attribute float maske;attribute vec3 ort;flat varying float vT;varying float vM;varying vec3 vO;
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
        if(kAn.w>.5&&(tt==6.||(tt==5.&&vO.y<-.672)))diffuseColor.rgb=kS*(.55+.6*hell);}`)},f.customProgramCacheKey=()=>"kleid"+n.name,f.needsUpdate=!0}}setze(e){for(let n of this.teile){n.removeFromParent(),n.geometry.dispose();for(let s of["map","normalMap","emissiveMap"])n.material[s]&&n.material[s].dispose();n.material.dispose()}this.teile=[];let t=Tu(e);if(this.u.kAz.value.set(t.kRock?1:0,t.kOben?1:0,t.kStrumpf?1:0),t.kRock&&this.u.kR.value.set(t.kRock),t.kOben&&this.u.kO.value.set(t.kOben),t.kStrumpf&&this.u.kT.value.set(t.kStrumpf),this.u.kAn.value.set(t.jacke?1:0,0,0,t.schuh?1:0),t.jacke&&this.u.kJ.value.set(t.jacke),this.u.kX.value.set(t.arm?1:0,t.hoodie||t.pulli?1:0,t.leucht?1:0,t.pulli?1:0),t.arm&&this.u.kL.value.set(t.arm),(t.hoodie||t.pulli)&&this.hoodie(t),t.hoodie){this.u.kX.value.set(0,0,0,1),this.maske("hoodie"),this.aermel(t),this.hals(t),this.kapuze(t),this.straehnen(1);for(let n of this.teile)n.receiveShadow=!1}if(t.schuh&&this.u.kS.value.set(t.schuh),t.pulli){this.maske(),this.aermel(t),this.hals(t),this.hose(t),this.straehnen();for(let n of this.teile)n.receiveShadow=!1;this.hausschuhe(t)}if(t.genaeht){this.u.kX.value.w=1,this.maske("jacke"),this.jacke(t),this.straehnen(1);for(let n of this.teile)n.receiveShadow=!1}t.schal&&this.schal(t.kSchal),t.brille&&this.brille(t.kBrille)}haut(e,t,n,s){e.setAttribute("skinIndex",new bs(n,4)),e.setAttribute("skinWeight",new Pe(s,4)),e.computeVertexNormals();let r=this.m[0],a=new Ts(e,t);return a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,a.position.copy(r.position),a.quaternion.copy(r.quaternion),a.scale.copy(r.scale),r.parent.add(a),a.bind(r.skeleton,r.bindMatrix),this.teile.push(a),a}hoodie(e){let t=this.m[0].skeleton.bones.map(y=>y.name),n=y=>t.indexOf(y),s=96,r=[],a=[],o=[],l=[],c=[],f=(y,E,S)=>(S=Math.max(0,Math.min(1,(S-y)/(E-y))),S*S*(3-2*S)),u=e.pulli?.015:.322,h=.598-u,d;d=[[.59,.062,.122,-.004],[.581,.082,.134,-.018],[.566,.107,.153,-.034],[.545,.124,.177,-.047],[.52,.133,.198,-.055],[.494,.136,.209,-.057],[.465,.133,.21,-.052],[.43,.127,.205,-.042],[.392,.121,.199,-.032],[.352,.118,.195,-.027],[.31,.122,.193,-.029],[.265,.133,.194,-.037],[.22,.149,.196,-.047],[.18,.163,.199,-.055],[.14,.177,.204,-.06],[.1,.189,.208,-.064],[.066,.196,.21,-.066],[.055,.191,.205,-.062],[.049,.193,.208,-.064],[.022,.192,.207,-.063],[.015,.186,.201,-.058]].map(([y,E,S,R])=>[y,E,S-.072,.072-R]),e.hoodie&&(d=[...d.slice(0,8).map(([y,E,S,R],M)=>{let b=.006*Math.min(1,M/3);return[y,E+b,S+b,R+b]}),[.395,.13,.136,.106],[.372,.131,.137,.107],[.356,.129,.135,.105],[.349,.12,.128,.097],[.344,.121,.129,.098],[.328,.121,.129,.098],[.322,.115,.123,.092]]);let m=e.pulli?15:10,_=y=>Math.sign(y)*Math.pow(Math.abs(y),.86),p=(y,E,S,R,M)=>.5*(2*E+(S-y)*M+(2*y-5*E+4*S-R)*M*M+(3*E-y-3*S+R)*M*M*M),g=[];for(let y=0;y<d.length-1;y++){let E=y>m?2:5,S=R=>d[Math.max(0,Math.min(d.length-1,R))];for(let R=0;R<E;R++)g.push([0,1,2,3].map(M=>p(S(y-1)[M],S(y)[M],S(y+1)[M],S(y+2)[M],R/E)))}g.push(d[d.length-1]);let x=this.falten(e);this.ober=(y,E)=>{let S=0;for(;S<g.length-2&&g[S+1][0]>E;)S++;let[R,M]=[g[S],g[S+1]],b=(R[0]-E)/(R[0]-M[0]||1),T=P=>R[P]+(M[P]-R[P])*b,w=Math.cos(y);return[Math.sin(y)*T(1),E,.072+_(w)*(w>0?T(2):T(3))]},g.forEach(([y,E,S,R])=>{for(let M=0;M<=s;M++){let b=(M/s-.5)*It,T=Math.cos(b),w=Math.sin(b),P=M/s,I=(y-u)/h,N=x.h(P,I)*(e.pulli?.0055*(1-f(.45,.75,Math.abs(w))*f(.33,.42,y)):.0075)*f(.6,.54,y),D=1+.06*Math.pow(Math.abs(w*T),1.2)+(e.pulli?.02*f(.28,.13,y)*Math.sin(b*6+1.3)-.06*Math.pow(Math.abs(w*T),1.2):0);r.push(w*(E*D+N),y,.072+_(T)*((T>0?S:R)*D+N)),a.push(P,I);let F=[],B=.42*f(.72,.98,Math.abs(w))*f(.43,.5,y)*(1-f(.55,.58,y)),q=f(.37,.46,y);if(y<.34){let W=f(.32,.19,y),J=e.pulli?.88*(1-f(.03,.2,y)):0,j=f(-.55,.55,w);F.push([n("Spine"),1-W],[n("Hips"),W*(1-J)],[n("UpperLegL"),W*J*j],[n("UpperLegR"),W*J*(1-j)])}else F.push([n("Chest"),q*(1-B)],[n("Spine"),(1-q)*(1-B)],[n(w>0?"UpperArmL":"UpperArmR"),B]);for(let W=0;W<4;W++)o.push(F[W]?F[W][0]:0),l.push(F[W]?F[W][1]:0)}});for(let y=0;y<g.length-1;y++)for(let E=0;E<s;E++){let S=y*(s+1)+E,R=S+s+1;c.push(S,R,S+1,R,R+1,S+1)}let v=new it;if(v.setAttribute("position",new Pe(r,3)),v.setAttribute("uv",new Pe(a,2)),v.setIndex(c),this.stoff=new Xe({map:x.map,normalMap:x.nor,normalScale:new le(.9,.9),roughness:.82,side:$e}),this.haut(v,this.stoff,o,l),!e.pulli)for(let y of[1,-1]){let E=[];for(let w=0;w<=14;w++){let P=w/14,I=.548-.076*P,N=y*(.39+.01*P+.05*Math.sin(P*3.1)),[D,,F]=this.ober(N,I),B=Math.hypot(D,F-.072)||1;E.push(new U(D+D/B*.006,I,F+(F-.072)/B*.006))}let S=new Yt(E),R=new Xe({color:y>0?"#79e4ec":"#f79abd",roughness:.6}),M=new Xe({color:"#d9d4ea",roughness:.25,metalness:.8});this.fest(new rn(S,40,.0042,10),R,"Chest");let b=E[14],T=new Yn(.0052,.0046,.022,14);T.translate(b.x,b.y-.009,b.z),this.fest(T,M,"Chest")}}falten(e){let t=!!e.pulli,n=768,s=t?1068:512,r=t?"pulli":"hoodie",a=Ir[r],o=a?a.F:new Float32Array(n*s),l=(...S)=>a||Oi(o,n,s,...S);if(!t)for(let S of[1,-1]){let R=M=>n/2+S*M;for(let[M,b,T,w,P,I,N]of[[178,120,70,205,20,13,1],[186,150,92,262,26,15,1.1],[192,185,120,318,22,14,.9],[172,105,40,150,12,11,.7],[196,225,150,368,16,13,.9],[140,330,40,378,-14,13,1],[188,345,92,402,-16,13,1.1],[205,380,130,420,-9,10,.9],[70,300,20,345,-10,11,.6],[225,140,236,300,8,14,.8],[262,160,250,330,-8,15,.8],[300,120,292,380,10,18,.7],[345,140,340,390,-8,18,.6]])l(R(M),b,R(T),w,S*P,I,N*1.1),l(R(M)+S*I*1.5,b+I*.9,R(T)+S*I*1.1,w+I*1.1,S*P,I*.9,-N*.9)}if(t)for(let S of[1,-1]){let R=M=>n/2+S*M;for(let[M,b,T,w,P,I,N]of[[150,250,96,400,14,15,.7],[168,300,120,480,16,16,.7],[60,300,44,430,6,16,.4],[176,420,70,500,18,14,.85],[182,470,90,560,18,14,.85],[30,470,110,520,-10,14,.5],[150,560,96,720,12,18,.6],[60,600,36,790,8,19,.5],[186,600,168,820,8,18,.6],[110,700,122,870,-8,17,.6],[20,720,14,870,6,18,.4],[70,900,20,985,10,17,.7],[200,880,150,975,10,17,.7],[300,890,330,980,-10,17,.6],[240,440,250,640,10,16,.7],[290,500,300,840,-10,20,.7],[345,460,340,840,8,20,.6]])l(R(M),b,R(T),w,S*P,I,N*1.1),l(R(M)+S*I*1.6,b+I,R(T)+S*I*1.3,w+I,S*P,I*.9,-N*.85)}let c=s*(t?.936:.905),f=document.createElement("canvas"),u=document.createElement("canvas");f.width=u.width=n,f.height=u.height=s;let h=f.getContext("2d"),d=u.getContext("2d");if(!a)for(let S=0;S<s;S++)for(let R=0;R<n;R++)S>c&&(o[S*n+R]=o[S*n+R]*.15+.3*Math.sin(R/n*It*84));let m=[[-92,296],[92,296],[126,392],[126,446],[-126,446],[-126,392]],_=n/2,p=(S,R)=>{if(R<296||R>446)return 0;let M=R<392?92+34*(R-296)/96:126,b=Math.min(M-Math.abs(S-_),R-296,446-R);return Math.max(0,Math.min(1,b/5))};if(!t&&!a)for(let S=290;S<450;S++)for(let R=_-130|0;R<_+130;R++)o[S*n+R]+=p(R,S)*.55;let g=new be(e.jacke);h.fillStyle="#"+g.getHexString(),h.fillRect(0,0,n,s);let x=(S,R)=>{h.lineJoin="round",h.strokeStyle="rgba(12,8,24,.55)",h.lineWidth=R+5,S(),h.stroke(),h.strokeStyle=e.kStreif,h.lineWidth=R,S(),h.stroke()};for(let S of[1,-1]){let R=M=>_+S*M;x(()=>{h.beginPath(),h.moveTo(R(176),60),h.lineTo(R(170),190),h.lineTo(R(190),222),t||(h.lineTo(R(190),372),h.lineTo(R(174),398)),h.lineTo(R(t?190:174),c)},6),h.strokeStyle="rgba(150,120,255,.95)",h.lineWidth=3,h.beginPath(),h.moveTo(R(186),60),h.lineTo(R(180),186),h.lineTo(R(200),218),t||(h.lineTo(R(200),376),h.lineTo(R(184),402)),h.lineTo(R(t?200:184),c),h.stroke()}if(!t){h.strokeStyle="rgba(8,5,18,.5)",h.lineWidth=2.5,h.beginPath(),m.forEach(([S,R],M)=>h[M?"lineTo":"moveTo"](_+S,R)),h.closePath(),h.stroke(),h.setLineDash([5,4]),h.strokeStyle="rgba(255,255,255,.28)",h.lineWidth=1.4,h.beginPath(),m.forEach(([S,R],M)=>h[M?"lineTo":"moveTo"](_+S*.955,R+(R<300?6:R>440?-6:0))),h.closePath(),h.stroke(),h.setLineDash([]);for(let S of[1,-1])h.strokeStyle=e.kStreif,h.lineWidth=4,h.beginPath(),h.moveTo(_+S*95,302),h.lineTo(_+S*124,386),h.stroke()}t?this.nachtmotiv(h,_,250,e.art,g.r*.3+g.g*.59+g.b*.11>.38):this.motiv(h,_,202,e.art),h.fillStyle="rgba(8,5,18,.32)",h.fillRect(0,c-2,n,4);let{map:v,nor:y,h:E}=Bi(r,h,d,o,n,s);return{map:v,nor:y,h:(S,R)=>Math.tanh(E(Math.round(S*n)%n,Math.round((1-R)*s))*.9)}}motiv(e,t,n,s){if(s==="ohne")return;e.save(),e.translate(t,n),e.scale(.84,1.26);let r=e.createLinearGradient(-44,0,44,0);if(r.addColorStop(0,"#ff8fbe"),r.addColorStop(.5,"#a98bff"),r.addColorStop(1,"#6fe6ee"),e.strokeStyle=r,e.fillStyle=r,e.lineWidth=5.5,e.lineCap=e.lineJoin="round",e.shadowColor="rgba(170,130,255,.7)",e.shadowBlur=10,s==="herz")e.beginPath(),e.moveTo(0,36),e.bezierCurveTo(-62,-6,-34,-52,0,-22),e.bezierCurveTo(34,-52,62,-6,0,36),e.stroke();else if(s==="katze"){e.beginPath(),e.moveTo(-38,-34),e.lineTo(-30,-6),e.bezierCurveTo(-44,34,44,34,30,-6),e.lineTo(38,-34),e.lineTo(14,-20),e.lineTo(-14,-20),e.closePath(),e.stroke();for(let a of[1,-1])e.beginPath(),e.arc(a*13,2,4,0,It),e.fill();e.beginPath(),e.moveTo(-7,13),e.quadraticCurveTo(-3.5,18,0,13),e.quadraticCurveTo(3.5,18,7,13),e.lineWidth=4,e.stroke()}else{e.beginPath(),e.moveTo(-40,2),e.bezierCurveTo(-42,-54,42,-54,40,2),e.quadraticCurveTo(30,12,20,2),e.quadraticCurveTo(10,12,0,2),e.quadraticCurveTo(-10,12,-20,2),e.quadraticCurveTo(-30,12,-40,2),e.closePath(),e.stroke();for(let[a,o,l]of[[-26,30,-7],[-9,42,6],[9,42,-6],[26,30,7]])e.beginPath(),e.moveTo(a,14),e.bezierCurveTo(a+l,14+o*.4,a-l,14+o*.7,a+l*.4,14+o),e.stroke();for(let a of[1,-1])e.beginPath(),e.arc(a*12,-15,4,0,It),e.fill()}e.restore()}maske(e="pulli"){let t=this.mk||(this.mk={});if(t[e]){this.m.forEach((r,a)=>{let o=r.geometry.attributes.maske;o.array.set(t[e][a]),o.needsUpdate=!0});return}let n=e==="jacke",s=e!=="pulli";t[e]=[];for(let r of this.m){let a=r.geometry,o=a.attributes.teil,l=a.attributes.ort,c=a.attributes.uv,f=a.attributes.maske,u=o.count,h=a.index,d=null,m=1024;if(r.material.map&&c){let I=document.createElement("canvas");I.width=I.height=m;let N=I.getContext("2d",{willReadFrequently:!0});N.drawImage(r.material.map.image,0,0,m,m),d=N.getImageData(0,0,m,m).data}let _=new Int32Array(u),p=new Map,g=0;for(let I=0;I<u;I++){let N=(Math.round(l.getX(I)*2e4)+3e4)*1e11+(Math.round(l.getY(I)*2e4)+3e4)*1e5+Math.round(l.getZ(I)*2e4)+3e4,D=p.get(N);D===void 0&&p.set(N,D=g++),_[I]=D}let x=new Float32Array(g),v=new Float32Array(g),y=new Uint8Array(g),E=(I,N)=>{for(let D=1;D<N.length;D++)if(I>=N[D][0]){let F=Math.min(1,(N[D-1][0]-I)/(N[D-1][0]-N[D][0]));return[N[D-1][1]+(N[D][1]-N[D-1][1])*Math.max(0,F),N[D-1][2]+(N[D][2]-N[D-1][2])*Math.max(0,F)]}return[9,9]},S=[[.7,.09,.055],[.64,.092,.078],[.6,.1,.1],[.56,.105,.128],[.53,.104,.152]];for(let I=0;I<u;I++){let N=o.getX(I),D=Math.abs(l.getX(I)),F=l.getY(I),B=l.getZ(I),q=1,W=0;if(s&&l.getX(I)>.048&&l.getX(I)<.098&&F>.285&&F<(n?.455:.4)&&B>.196&&(N===3||N===2)){x[_[I]]-=50,v[_[I]]++;continue}if(s&&(N===0||N===1)&&D>.235&&F>.066&&F<.125&&d){let J=(c.getX(I)%1+1)%1,j=(c.getY(I)%1+1)%1,Y=((j*(m-1)|0)*m+(J*(m-1)|0))*4,[Me,ue,Se]=[d[Y],d[Y+1],d[Y+2]];if(Me<85||Se>Me||Math.max(Me,ue,Se)-Math.min(Me,ue,Se)<9){x[_[I]]-=9,v[_[I]]++;continue}}if(s&&(N===4||N===5||N===6||N===3&&F<.335))q=1,W=1;else if(N===1||N===2||N===4||N===5||N===6)q=0;else if(N===3||N===8||(N===0||N===7)&&F<.74&&F>.5&&D<.24){let J=0,j=0,Y=0;if(d){let ie=(c.getX(I)%1+1)%1,Le=(c.getY(I)%1+1)%1,ke=((Le*(m-1)|0)*m+(ie*(m-1)|0))*4,Ue=d[ke]/255,Qe=d[ke+1]/255,Ge=d[ke+2]/255;Y=Math.max(Ue,Qe,Ge);let ee=Y-Math.min(Ue,Qe,Ge);j=Y?ee/Y:0,J=ee?(Y===Ue?((Qe-Ge)/ee+6)%6:Y===Qe?(Ge-Ue)/ee+2:(Ue-Qe)/ee+4)*60:0}let Me=Y>.45&&j>.16&&(J>165&&J<208||J>315&&J<354),ue=Y<.45,[Se,K]=E(F,S),he=Math.hypot(D-Se,B-K)<(F<.61?.036:.046);if(n&&(N===3||N===8)&&!he){let ie=Y>.55&&j<.16||J>165&&J<215&&j>.2;q=B>.02&&D<(F<.5?.1:F<.56?.088:.075)&&!(ie&&D>.05)?1:0}else N===3?q=F>.548&&he&&!ue?1:0:N===8?q=he&&!ue||Me&&F>.632&&(D>.1||B>.045&&D>.06)?1:0:q=N===7&&F>.555&&F<.618&&B>-.085&&D<.165&&(!Me||D<.13)||ue&&!Me&&(N===7?F<.64:B<.125&&D<.1)?0:1}else W=1;x[_[I]]+=q,v[_[I]]++,W&&(y[_[I]]=1)}for(let I=0;I<g;I++)x[I]/=v[I];let R=h.array,M=R.length;for(let I=0;I<4;I++){let N=new Float32Array(g),D=new Float32Array(g);for(let F=0;F<M;F+=3){let B=_[R[F]],q=_[R[F+1]],W=_[R[F+2]],J=x[B]+x[q]+x[W];N[B]+=J,N[q]+=J,N[W]+=J,D[B]+=3,D[q]+=3,D[W]+=3}for(let F=0;F<g;F++)D[F]&&(x[F]=N[F]/D[F])}let b=new Int32Array(g).map((I,N)=>N),T=I=>{for(;b[I]!==I;)I=b[I]=b[b[I]];return I};for(let I=0;I<M;I+=3){let N=_[R[I]],D=_[R[I+1]],F=_[R[I+2]];x[N]<.5||x[D]<.5||x[F]<.5||(b[T(N)]=T(D),b[T(D)]=T(F))}let w=new Int32Array(g);for(let I=0;I<g;I++)x[I]>=.5&&w[T(I)]++;let P=new Uint8Array(g);for(let I=0;I<u;I++){let N=o.getX(I),D=l.getY(I);(D>.44&&D<.76&&(N===3||N===8||N===7||N===0)||s&&N===3&&D>.28&&D<.46&&l.getX(I)>.035&&l.getX(I)<.115)&&(P[_[I]]=1)}for(let I=0;I<g;I++)P[I]&&w[T(I)]<220&&(x[I]=0);for(let I=0;I<u;I++){let N=o.getX(I);s&&(N===4||N===5||N===6)?x[_[I]]=1:(N===2||N===4||N===5||N===6||N===1&&(s||l.getY(I)>.112)||N===0&&Math.abs(l.getX(I))>.24&&l.getY(I)>.112&&l.getY(I)<.2)&&(x[_[I]]=0)}for(let I=0;I<u;I++)f.setX(I,x[_[I]]);f.needsUpdate=!0,t[e].push(Float32Array.from(f.array))}}haarpunkt(e,t,n){let s=this.hp||(this.hp=new Map),r=[e,t,n].map(m=>m.toFixed(3)).join(),a=s.get(r);if(a)return a;let o=this.m[0].geometry,l=o.attributes.ort,c=o.attributes.teil,f=o.attributes.skinIndex,u=o.attributes.skinWeight;if(!this.hl){this.hl=[];for(let m=0;m<c.count;m+=2)c.getX(m)===7&&l.getY(m)>.34&&this.hl.push(m)}let h=9,d=0;for(let m of this.hl){let _=(l.getX(m)-e)**2+(l.getY(m)-t)**2+(l.getZ(m)-n)**2;_<h&&(h=_,d=m)}return a=[[0,1,2,3].map(m=>f.getComponent(d,m)),[0,1,2,3].map(m=>u.getComponent(d,m))],s.set(r,a),a}straehnen(e=0){let t=this.m[0].skeleton.bones.map(n=>n.name);for(let n of[1,-1]){let s=new be(n>0?"#8feaf0":"#ffa9c8"),r=new be(n>0?"#4fc3d0":"#ea7ba4"),a=[],o=[],l=[],c=[],f=[],u=_=>t.indexOf(_),h=(_,p,g,x=.6,v=0)=>{let y=new Yt(_.map(([T,w,P])=>new U(n*T,w,P))),E=26,S=10,R=y.computeFrenetFrames(E),M=a.length/3,b;for(let T=0;T<=E;T++){let w=T/E,P=y.getPointAt(w),I=(p+(g-p)*w)*Math.pow(Math.sin(Math.PI*(.1+.9*(1-Math.pow(w,1.7)))),.55)*(v?Math.pow(Math.max(.02,1-Math.pow(w,3)),.8):1);for(let N=0;N<=S;N++){let D=N/S*It,F=Math.cos(D)*I,B=Math.sin(D)*I*x*(1+.1*Math.sin(D*5));a.push(P.x+R.normals[T].x*F+R.binormals[T].x*B,P.y+R.normals[T].y*F+R.binormals[T].y*B,P.z+R.normals[T].z*F+R.binormals[T].z*B);let q=.5+.5*Math.sin(D*3+w*5),W=s.clone().lerp(r,q*.75);o.push(W.r,W.g,W.b),v?(c.push(u("Chest"),0,0,0),f.push(1,0,0,0)):(N||(b=this.haarpunkt(P.x,P.y,P.z)),c.push(...b[0]),f.push(...b[1]))}}for(let T=0;T<E;T++)for(let w=0;w<S;w++){let P=M+T*(S+1)+w,I=P+S+1;l.push(P,I,P+1,I,I+1,P+1)}};for(let[_,p,g]of[[0,.074,0],[.016,.062,.006],[-.016,.064,.004],[.009,.07,.012],[-.009,.06,-.01],[.004,.066,-.013],[-.004,.054,.018]])h([[.119+_*.25,.566,.134],[.119+_*.55,.545,.143+g*.5+e*.006],[.119+_*1.25,.545-p*.5,.157+g+e*.02],[.119+_*1,.545-p,.166+g*1.1+e*.036]],.0135,.0125,.8,1);for(let _ of[[[.095,.69,.022],[.117,.64,.01],[.147,.585,-.008],[.176,.52,-.032],[.192,.44,-.05]],[[.08,.69,.008],[.099,.635,-.01],[.128,.575,-.032],[.158,.505,-.052],[.175,.42,-.068]],[[.108,.69,.03],[.134,.642,.022],[.163,.592,.004],[.192,.53,-.024],[.208,.45,-.044]],[[.06,.68,0],[.074,.625,-.02],[.098,.56,-.048],[.126,.49,-.07],[.145,.41,-.084]],[[.118,.688,.02],[.146,.64,.006],[.176,.588,-.014],[.203,.525,-.04],[.216,.45,-.056]]])h(_,.021,.012,.5);let d=new it;d.setAttribute("position",new Pe(a,3)),d.setAttribute("color",new Pe(o,3)),d.setIndex(l),this.haut(d,new Xe({vertexColors:!0,roughness:.5,side:$e}),c,f);let m=new zt(.0165,.0068,12,30).rotateX(Math.PI/2-.35);m.translate(n*.119,.553,.137),this.fest(m,new Xe({color:"#2a2036",roughness:.6}),"Chest")}}hals(e){let t=this.m[0].skeleton.bones.map(x=>x.name),n=x=>t.indexOf(x),s=40,r=(x,v,y)=>(y=Math.max(0,Math.min(1,(y-x)/(v-x))),y*y*(3-2*y)),a=[],o=[],l=[],c=[],f=[],u=[[.715,.034,.035,.046],[.69,.0345,.0355,.047],[.665,.0345,.036,.049],[.64,.035,.037,.051],[.62,.0365,.039,.053],[.606,.042,.043,.055],[.594,.052,.049,.058],[.582,.066,.06,.062],[.568,.08,.072,.066],[.552,.088,.08,.072]];u.forEach(([x,v,y,E])=>{for(let S=0;S<=s;S++){let R=S/s*It;a.push(Math.sin(R)*v,x,E+Math.cos(R)*y);let M=r(.655,.7,x),b=r(.625,.59,x),T=1-.3*r(.625,.685,x)-.12*r(.6,.578,x);o.push(T,T*(.96+.04*T),T*(.94+.06*T)),l.push(n("Head"),n("Neck"),n("Chest"),0),c.push(M,(1-M)*(1-b),(1-M)*b,0)}});for(let x=0;x<u.length-1;x++)for(let v=0;v<s;v++){let y=x*(s+1)+v,E=y+s+1;f.push(y,E,y+1,E,E+1,y+1)}let h=new it;h.setAttribute("position",new Pe(a,3)),h.setAttribute("color",new Pe(o,3)),h.setIndex(f),this.haut(h,new Xe({color:"#f8d2c6",vertexColors:!0,roughness:.62}),l,c);let d=[],m=[],_=10,p=96;for(let x=0;x<=p;x++){let v=x/p*It,[y,E,S]=this.ober(v,.581),R=Math.hypot(y,S-.072)||1,M=x*2%4<2?1:.86;for(let b=0;b<=_;b++){let T=b/_*It,w=Math.cos(T)*.0062*M,P=Math.sin(T)*.0095;d.push(y+y/R*w,E+P+.002,S+(S-.072)/R*w)}}for(let x=0;x<p;x++)for(let v=0;v<_;v++){let y=x*(_+1)+v,E=y+_+1;m.push(y,y+1,E,E,y+1,E+1)}let g=new it;g.setAttribute("position",new Pe(d,3)),g.setIndex(m),this.fest(g,new Xe({color:new be(e.jacke).multiplyScalar(.82),roughness:.85,side:$e}),"Chest")}aermel(e){let t=this.m[0].skeleton.bones.map(b=>b.name),n=44,s=(b,T,w)=>(w=Math.max(0,Math.min(1,(w-b)/(T-b))),w*w*(3-2*w)),r=.053,a=[[.06,.53,.034,.046],[.095,.522,.056,.062],[.132,.492,.064,.068],[.165,.43,.064,.068],[.196,.368,.064,.067],[.226,.312,.067,.07],[.25,.254,.071,.074],[.27,.2,.07,.073],[.284,.163,.061,.064],[.291,.146,.047,.05],[.295,.135,.0465,.0495],[.304,.101,.045,.0475],[.306,.092,.036,.038]];e.hoodie&&a.splice(11,2,[.3085,.086,.0445,.047],[.3105,.076,.036,.038]);let o=(b,T,w,P,I)=>.5*(2*T+(w-b)*I+(2*b-5*T+4*w-P)*I*I+(3*T-b-3*w+P)*I*I*I),l=[];for(let b=0;b<a.length-1;b++){let T=b>7?2:7,w=P=>a[Math.max(0,Math.min(a.length-1,P))];for(let P=0;P<T;P++)l.push([0,1,2,3].map(I=>b>7?a[b][I]+(a[b+1][I]-a[b][I])*P/T:o(w(b-1)[I],w(b)[I],w(b+1)[I],w(b+2)[I],P/T)))}l.push(a[a.length-1]);let c=[0];for(let b=1;b<l.length;b++)c.push(c[b-1]+Math.hypot(l[b][0]-l[b-1][0],l[b][1]-l[b-1][1]));let f=c[c.length-1],u=512,h=640,d=Ir.aermel,m=d?d.F:new Float32Array(u*h),_=document.createElement("canvas"),p=document.createElement("canvas");_.width=p.width=u,_.height=p.height=h;let g=_.getContext("2d"),x=p.getContext("2d"),v=h*(1-.056/f),y=(...b)=>d||Oi(m,u,h,...b),E=new be(e.jacke);for(let[b,T,w,P,I,N,D]of[[330,70,420,170,16,14,.9],[180,70,100,170,-16,14,.9],[300,190,420,250,18,13,.9],[210,200,90,255,-18,13,.9],[60,290,180,330,14,13,1.1],[460,290,340,335,-14,13,1.1],[30,330,150,372,14,12,1.1],[490,332,360,378,-14,12,1.1],[300,400,330,500,10,17,.8],[200,400,180,500,-10,17,.8],[420,420,400,520,10,17,.7],[100,420,120,520,-10,17,.7]])y(b,T,w,P,I,N,D*1.2),y(b,T+N*1.5,w,P+N*1.5,I,N*.9,-D);for(let b=0;b<11;b++){let T=b*47+10;y(T,v-8,T+(b%2?10:-8),v-76-b%3*18,4,10,1.1),y(T+20,v-8,T+20+(b%2?8:-10),v-60,4,9,-.9)}if(!d)for(let b=0;b<h;b++)for(let T=0;T<u;T++)b>v&&(m[b*u+T]=.3*Math.sin(T/u*It*38));g.fillStyle="#"+E.getHexString(),g.fillRect(0,0,u,h);for(let[b,T,w]of[["rgba(12,8,24,.55)",13,256],[e.kStreif,7,256],["rgba(150,120,255,.95)",3,272]])g.fillStyle=b,g.fillRect(w-T/2,0,T,v);g.fillStyle="rgba(8,5,18,.32)",g.fillRect(0,v-2,u,4);let{map:S,nor:R}=Bi("aermel",g,x,m,u,h),M=new Xe({map:S,normalMap:R,normalScale:new le(.9,.9),roughness:.82,side:$e});for(let b of[1,-1]){let T=b>0?"L":"R",w=t.indexOf("Chest"),P=t.indexOf("UpperArm"+T),I=t.indexOf("LowerArm"+T),N=t.indexOf("Hand"+T),D=[],F=[],B=[],q=[],W=[];l.forEach(([j,Y,Me,ue],Se)=>{let K=l[Math.max(0,Se-1)],he=l[Math.min(l.length-1,Se+1)],ie=Math.hypot(he[0]-K[0],he[1]-K[1])||1,Le=-(he[1]-K[1])/ie,ke=(he[0]-K[0])/ie,Ue=s(.075,.15,j),Qe=s(.36,.27,Y),Ge=s(.15,.115,Y)*.7;for(let ee=0;ee<=n;ee++){let ce=(ee/n-.5)*It,se=1+(Y<.46&&Y>.16?.022*Math.sin(ce*4+Y*40):0),Te=Math.cos(ce)*Me*se,ve=Math.sin(ce)*ue*se;D.push(b*(j+Le*Te),Y+ke*Te,r+ve),F.push(ee/n,1-c[Se]/f),q.push(w,P,I,N),W.push(1-Ue,Ue*(1-Qe),Ue*Qe*(1-Ge),Ue*Qe*Ge)}});for(let j=0;j<l.length-1;j++)for(let Y=0;Y<n;Y++){let Me=j*(n+1)+Y,ue=Me+n+1;b>0?B.push(Me,ue,Me+1,ue,ue+1,Me+1):B.push(Me,Me+1,ue,ue,Me+1,ue+1)}let J=new it;J.setAttribute("position",new Pe(D,3)),J.setAttribute("uv",new Pe(F,2)),J.setIndex(B),this.haut(J,M,q,W)}}nachtmotiv(e,t,n,s,r){if(s==="ohne")return;e.save(),e.translate(t,n),e.scale(1.12,1.5);let a=e.createLinearGradient(-50,0,50,0);[["#ff8fbe","#b79bff","#6fe6ee"],["#d6337a","#6a45dd","#1596ab"]][r?1:0].forEach((l,c)=>a.addColorStop(c/2,l)),e.strokeStyle=e.fillStyle=a,e.lineWidth=5,e.lineCap=e.lineJoin="round",e.shadowColor="rgba(170,130,255,.75)",e.shadowBlur=r?0:12;let o=(l,c,f)=>{e.beginPath();for(let u=0;u<8;u++){let h=u/8*It-1.57,d=u%2?f*.36:f;e.lineTo(l+Math.cos(h)*d,c+Math.sin(h)*d)}e.closePath(),e.fill()};if(s==="sterne")o(-4,2,40),o(36,-26,15),o(-38,28,12),o(34,30,9);else if(s==="herzen"){e.beginPath(),e.moveTo(0,36),e.bezierCurveTo(-62,-6,-34,-52,0,-22),e.bezierCurveTo(34,-52,62,-6,0,36),e.stroke();for(let l of[1,-1])e.beginPath(),e.arc(l*13,-6,6,.3,Math.PI-.3),e.stroke()}else if(s==="pfoten"){e.beginPath(),e.ellipse(0,14,24,19,0,0,It),e.fill();for(let[l,c]of[[-28,-10],[-10,-26],[10,-26],[28,-10]])e.beginPath(),e.ellipse(l,c,8,10.5,l*.012,0,It),e.fill()}else{e.beginPath(),e.arc(0,0,40,.62,It-1.25),e.bezierCurveTo(-6,-24,-4,20,32.5,23.2),e.closePath(),e.stroke(),e.lineWidth=4,e.beginPath(),e.arc(-21,-4,6,.25,Math.PI-.25),e.stroke(),e.beginPath(),e.arc(-15,13,4.5,.3,Math.PI-.5),e.stroke(),o(28,4,10);let l=(c,f,u)=>{e.lineWidth=u*.28,e.beginPath(),e.moveTo(c-u/2,f-u/2),e.lineTo(c+u/2,f-u/2),e.lineTo(c-u/2,f+u/2),e.lineTo(c+u/2,f+u/2),e.stroke()};l(20,-22,11),l(36,-36,15)}e.restore()}hose(e){let t=this.m[0].skeleton.bones.map(T=>T.name),n=52,s=(T,w,P)=>(P=Math.max(0,Math.min(1,(P-T)/(w-T))),P*P*(3-2*P)),r=-.874,a=.967,o=[[.093,.078,.082,.082,.078],[.06,.083,.088,.085,.08],[.02,.088,.094,.09,.084],[-.02,.09,.096,.091,.086],[-.06,.087,.094,.089,.086],[-.12,.08,.087,.084,.083],[-.18,.073,.081,.077,.081],[-.25,.065,.072,.069,.076],[-.31,.0625,.069,.066,.07],[-.37,.063,.07,.074,.05],[-.43,.066,.072,.082,.035],[-.5,.069,.072,.085,.027],[-.57,.067,.069,.086,.027],[-.64,.063,.066,.082,.029],[-.7,.063,.067,.079,.028],[-.755,.066,.07,.077,.027],[-.792,.061,.065,.0765,.027],[-.804,.0505,.0545,.076,.026],[-.86,.0495,.0535,.075,.025],[-.874,.043,.047,.075,.025]],l=512,c=1024,f=Ir.hose,u=f?f.F:new Float32Array(l*c),h=document.createElement("canvas"),d=document.createElement("canvas");h.width=d.width=l,h.height=d.height=c;let m=h.getContext("2d"),_=d.getContext("2d"),p=c*(.093+.8)/a,g=new be(e.jacke),x=g.r*.3+g.g*.59+g.b*.11,v=g.clone().multiplyScalar(x>.5?.8:.34),y=(...T)=>f||Oi(u,l,c,...T);for(let[T,w,P,I,N,D,F]of[[30,60,150,130,18,14,.8],[470,70,400,150,-16,14,.8],[250,120,150,210,20,15,.7],[20,430,130,470,16,12,.8],[500,440,390,486,-16,12,.8],[40,505,160,520,14,12,.7],[300,470,210,530,16,14,.9],[90,250,84,410,8,18,.6],[440,230,446,420,-8,18,.6],[200,560,190,760,10,18,.6],[350,570,356,780,-10,18,.6],[20,600,26,800,8,18,.5]])y(T,w,P,I,N,D,F*1.2),y(T,w+D*1.5,P,I+D*1.5,N,D*.9,-F);for(let[T,w]of[[846,0],[884,90],[920,30],[948,150]])for(let P=0;P<3;P++){let I=w+P*170;y(I,T,I+150,T+(P%2?16:-10),14,11,1.25),y(I,T+17,I+150,T+17+(P%2?16:-10),14,10,-1.1)}if(!f)for(let T=0;T<c;T++)for(let w=0;w<l;w++)T>p&&(u[T*l+w]=.3*Math.sin(w/l*It*46));let E=Su("#"+v.getHexString(),e.art,x>.5?"#8f7bff":"#8b7ae0",x>.5?"#ff8fbe":"#4fb9c6"),S=E.image;E.dispose();for(let T=0;T<4;T++)for(let w=0;w<8;w++)m.drawImage(S,T*128,w*128,128,128);m.fillStyle="#"+v.getHexString(),m.fillRect(0,p,l,c-p);for(let[T,w,P]of[["rgba(12,8,24,.6)",12,128],["#5fe3ea",5,128],["rgba(150,120,255,.95)",2.5,140]])m.fillStyle=T,m.fillRect(P-w/2,0,w,p);m.fillStyle="rgba(8,5,18,.35)",m.fillRect(0,p-2,l,4);let{map:R,nor:M}=Bi("hose",m,_,u,l,c),b=new Xe({map:R,normalMap:M,normalScale:new le(.9,.9),roughness:.85,side:$e});for(let T of[1,-1]){let w=T>0?"L":"R",P=t.indexOf("Hips"),I=t.indexOf("UpperLeg"+w),N=t.indexOf("LowerLeg"+w),D=[],F=[],B=[],q=[],W=[],J=[];for(let Y=0;Y<o.length-1;Y++){let Me=Y>15?2:5,ue=Se=>o[Math.max(0,Math.min(o.length-1,Se))];for(let Se=0;Se<Me;Se++){let K=Se/Me;J.push(o[Y].map((he,ie)=>Y>15?he+(o[Y+1][ie]-he)*K:.5*(2*he+(o[Y+1][ie]-ue(Y-1)[ie])*K+(2*ue(Y-1)[ie]-5*he+4*o[Y+1][ie]-ue(Y+2)[ie])*K*K+(3*he-ue(Y-1)[ie]-3*o[Y+1][ie]+ue(Y+2)[ie])*K*K*K)))}}J.push(o[o.length-1]);for(let[Y,Me,ue,Se,K]of J)for(let he=0;he<=n;he++){let ie=he/n*It,Le=1+s(-.3,-.45,Y)*s(-.8,-.74,Y)*.018*Math.sin(ie*5+Y*14)+s(-.62,-.72,Y)*s(-.8,-.77,Y)*.035*Math.sin(Y*92+Math.sin(ie*2));D.push(T*(Se+Math.sin(ie)*Me*Le),Y,K+Math.cos(ie)*ue*Le),F.push(he/n,(Y-r)/a);let ke=s(.02,.16,Y),Ue=s(-.25,-.4,Y);q.push(P,I,N,0),W.push(ke,(1-ke)*(1-Ue),(1-ke)*Ue,0)}for(let Y=0;Y<J.length-1;Y++)for(let Me=0;Me<n;Me++){let ue=Y*(n+1)+Me,Se=ue+n+1;T>0?B.push(ue,Se,ue+1,Se,Se+1,ue+1):B.push(ue,ue+1,Se,Se,ue+1,Se+1)}let j=new it;j.setAttribute("position",new Pe(D,3)),j.setAttribute("uv",new Pe(F,2)),j.setIndex(B),this.haut(j,b,q,W)}}hausschuhe(e){let t=this.m[0].skeleton.bones.map(a=>a.name),n=(a,o,l)=>(l=Math.max(0,Math.min(1,(l-a)/(o-a))),l*l*(3-2*l)),s=40,r=(a,o)=>new Xe({color:a,roughness:.95,side:$e,...o});for(let a of[1,-1]){let o=a>0?"L":"R",l=e.kSchuh||(a>0?"#63d9e4":"#ff8fbe"),c=a>0?"#ff8fbe":"#63d9e4",f=b=>a*(.074+.012*b),u=(b,T)=>{let w=[],P=[],I=[],N=[];for(let F of b)for(let B=0;B<=s;B++){let[q,W,J]=F(B/s*It);w.push(q,W,J);let j=n(-.84,-.895,W),Y=n(.1,.16,J)*n(-.86,-.93,W);I.push(t.indexOf("LowerLeg"+o),t.indexOf("Foot"+o),t.indexOf("Toe"+o),0),N.push(1-j,j*(1-Y),j*Y,0)}for(let F=0;F<b.length-1;F++)for(let B=0;B<s;B++){let q=F*(s+1)+B,W=q+s+1;P.push(q,W,q+1,W,W+1,q+1)}let D=new it;D.setAttribute("position",new Pe(w,3)),D.setIndex(P),this.haut(D,T,I,N)};u([[-.82,.035,.038,.0755,.025],[-.84,.036,.04,.0752,.024],[-.86,.037,.043,.0748,.023],[-.92,.038,.046,.074,.022]].map(([b,T,w,P,I])=>N=>[a*P+Math.sin(N)*T,b,I+Math.cos(N)*w]),r("#241d3a"));let d=b=>Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(b-.62)/.38),2.5)))*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(.16-b)/.16),2.2))),m=(b,T,w=0)=>{let P=Math.max(.015,d(b)),I=(.066-.027*n(.2,.48,b)+.007*n(.5,.78,b))*P+w,N=(.043+.014*n(.15,.7,b))*P+w,D=Math.cos(T);return[f(b)+Math.sin(T)*N,-.949+(D<0?Math.max(-.041*Math.pow(P,.55)-w,D*I*1.25):D*I),-.046+.262*b+w*n(.7,1,b)]},_=[];for(let b=0;b<=48;b++){let T=b/48,w=T<.12?.12*(1-Math.cos(T/.12*1.5708)):T>.6?.6+.4*Math.sin((T-.6)/.4*1.5708):T;_.push(P=>m(w,P))}u(_,r(l));{let b=[];for(let T=0;T<=40;T++){let w=T/40,P=w<.12?.12*(1-Math.cos(w/.12*1.5708)):w>.6?.6+.4*Math.sin((w-.6)/.4*1.5708):w;b.push(I=>{let[N,,D]=m(P,I,.0035),F=Math.max(-1,Math.min(1,Math.cos(I)*2.2));return[N,-.981+F*.0125*Math.pow(Math.max(.001,d(P)),.6),D]})}u(b,r("#f6efff"))}let p=new zt(.041,.0165,14,60).rotateX(Math.PI/2),g=p.attributes.position;for(let b=0;b<g.count;b++){let T=Math.atan2(g.getZ(b),g.getX(b)),w=1+.045*Math.sin(T*17+g.getY(b)*260)+.03*Math.sin(T*31);g.setXYZ(b,g.getX(b)*w,g.getY(b)*w,g.getZ(b)*w*1.12)}p.rotateX(.3),p.translate(a*.0745,-.891,.021),this.fest(p,r("#f6efff"),"Foot"+o);let x=(b,T,w)=>new U(...m(b,T,w)),v=r("#1c1530",{roughness:.4}),y=(b,T,w)=>this.fest(new rn(new Yt(b),18,T,8),w,"Toe"+o);for(let b of[1,-1]){let T=x(.66,b*.72,-.004);for(let[w,P,I,N]of[[.017,.034,0,r(l)],[.0105,.022,.0055,r(c)]]){let D=new li(w,P,24);D.translate(0,P/2-.004,0),D.scale(1,1,.55),D.rotateZ(-b*.42),D.translate(T.x,T.y,T.z+I),this.fest(D,N,"Toe"+o)}y([-1,-.5,0,.5,1].map(w=>x(.875+.022*(1-w*w),b*.62+w*.2,.0012)),.0019,v);for(let w of[-.1,.1])y([0,.5,1].map(P=>x(.955+w*.1,b*(.95+.3*P),.0012)),9e-4,v)}let E=new kt(.0052,16,12),S=x(.958,0,.001);E.scale(1.25,.85,.8),E.translate(S.x,S.y,S.z),this.fest(E,r(c),"Toe"+o);let R=(b,T,w,P,I,N)=>{b.translate(f(.78)+T,w,P),this.fest(b,I,N+o)},M=r(c);for(let[b,T,w,P]of[[0,.098,.022,.019],[-.026,.132,.0085,.011],[-.0095,.146,.0085,.011],[.0095,.146,.0085,.011],[.026,.132,.0085,.011]]){let I=new kt(1,20,12);I.scale(w,.003,P),R(I,b-.002*a,-.993,T,M,"Foot")}}}fest(e,t,n){let s=this.m[0].skeleton.bones.map(l=>l.name),r=e.attributes.position.count,a=[],o=[];for(let l=0;l<r;l++)a.push(s.indexOf(n),0,0,0),o.push(1,0,0,0);return this.haut(e,t,a,o)}};ep(Va);var tp=Math.PI*2,np=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Kx=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new qt(n);return s.colorSpace=pt,s.anisotropy=4,s},Qn=i=>new Xe({roughness:.8,...i});var ac=class{constructor(e){this.g=new ut,e.add(this.g);let t=.36,n=1.27,s=Qn({color:"#ffe9c9",roughness:.5}),r=Qn({map:Kx(256,900,a=>{let o=a.createLinearGradient(0,0,0,900);o.addColorStop(0,"#7d5cff"),o.addColorStop(1,"#ff7ab8"),a.fillStyle=o,a.fillRect(0,0,256,900),a.globalAlpha=.55;for(let l=0;l<9;l++)for(let c=0;c<2;c++){let f=70+c*120,u=60+l*100+(c?45:0);a.fillStyle="#fff",a.beginPath();for(let h=0;h<10;h++){let d=h/10*tp-1.57,m=h%2?6:15;a.lineTo(f+Math.cos(d)*m,u+Math.sin(d)*m)}a.fill()}}),side:$e});this.p=[];for(let a=0;a<3;a++){let o=new ut,l=new st(new Pi(t-.03,n-.08),r);l.position.y=n/2+.03,o.add(l);let c=(f,u,h,d)=>{let m=new st(new qn(f,u,.026),s);m.position.set(h,d,0),o.add(m)};c(.026,n+.03,-t/2+.013,n/2),c(.026,n+.03,t/2-.013,n/2),c(t,.03,0,n),c(t,.03,0,.09),o.traverse(f=>{f.castShadow=f.receiveShadow=!0}),this.g.add(o),this.p.push(o)}this.st=[],this.h=n,this.b=t,this.g.visible=!1}sachen(e){for(let[u]of this.st)u.removeFromParent(),u.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&(h.material.map&&h.material.map.dispose(),h.material.dispose())});let t=this.h,n=Tu(e),s=e&&e.f||{};e=n.basis;let r=e==="morgen",a=r?-.55:-.4,o=new In;o.moveTo(-.05,0),o.quadraticCurveTo(0,-.035,.05,0),o.lineTo(.12,-.02),o.bezierCurveTo(.2,-.07,.215,-.2,.205,-.29),o.lineTo(.145,-.29),o.lineTo(.122,-.13),o.lineTo(r?.165:.135,a),o.quadraticCurveTo(0,a-.03,r?-.165:-.135,a),o.lineTo(-.122,-.13),o.lineTo(-.145,-.29),o.lineTo(-.205,-.29),o.bezierCurveTo(-.215,-.2,-.2,-.07,-.12,-.02),o.closePath();let l=new Ii(o,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:14}),c;if(r){let u=Su(n.jacke,n.art);u.repeat.set(8,8),c=Qn({map:u,roughness:.95})}else c=Qn({color:n.jacke||"#eee6fb",roughness:e==="regen"?.4:.8});let f=new st(l,c);if(this.st=[[f,2,[-.02,t+.022,.055],[0,0,.03],1]],!r){let u=new st(new qn(.012,.36,.004).translate(0,-.21,.021),Qn({color:"#7d5cff"}));f.add(u)}if(r){let u=new In;u.moveTo(-.1,.01),u.bezierCurveTo(-.1,.055,.1,.055,.1,.01),u.bezierCurveTo(.1,-.05,.03,-.05,0,-.012),u.bezierCurveTo(-.03,-.05,-.1,-.05,-.1,.01);let h=new ut,d=new st(new Ii(u,{depth:.012,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),Qn({color:s.muetze||"#4a3d80",roughness:.85}));h.add(d);for(let m of[1,-1]){let _=new st(new zt(.018,.0035,8,20,Math.PI),Qn({color:m>0?"#63e3ec":"#ff8fbe"}));_.rotation.z=Math.PI,_.position.set(m*.05,.008,.02),h.add(_)}this.st.push([h,2.45,[-.37,t+.03,.02],[0,0,.25],1])}if(e==="kalt"){let u=new ut,[h,d]=[s.muetze||"#ff5fa6","#ffffff"],m=new st(new kt(.085,24,14,0,tp,0,Math.PI/2),Qn({color:h})),_=new st(new zt(.082,.022,10,32).rotateX(Math.PI/2),Qn({color:d})),p=new st(new kt(.03,16,12).translate(0,.1,0),Qn({color:d}));u.add(m,_,p),this.st.push([u,2.45,[-.37,t+.03,0],[0,0,.32],1])}if(r){let u=new In;u.moveTo(-.035,0),u.lineTo(.035,0),u.lineTo(.035,-.22),u.quadraticCurveTo(.13,-.235,.13,-.275),u.quadraticCurveTo(.12,-.31,.05,-.305),u.quadraticCurveTo(-.035,-.31,-.035,-.25),u.closePath();for(let[h,d,m,_]of[[2.95,.3,-.05,"#ff8fbe"],[3.15,.41,.09,"#63d9e4"]])this.st.push([new st(new Ii(u,{depth:.012,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),Qn({color:n.kSchuh||_,roughness:1})),h,[d,t+.02,.02],[0,-.3,m],.95])}for(let[u]of this.st)u.traverse(h=>{h.castShadow=h.receiveShadow=!0}),this.g.add(u),u.visible=!1}lauf(e){let t=np(.35,1,e),n=np(4.75,5.35,e),s=t*(1-n);this.g.visible=e>.35&&e<5.36;let r=u=>e>u?Math.sin((e-u)*26)*Math.exp(-(e-u)*6):0,a=r(1)*1.2+r(2.45)*.8+r(2.9)*.6+r(3.45)*1.1+r(3.85)*1.1;this.g.position.set(t<1?1.25*(1-t):-1.35*n,0,.4),this.g.rotation.z=a*.022;let o=.3+.9*(1-s),l=0,c=[];for(let u=0;u<3;u++){let h=(u%2?-1:1)*o;c.push(this.b*Math.cos(h))}l=-(c[0]+c[1]+c[2])/2;for(let u=0;u<3;u++){let h=(u%2?-1:1)*o;this.p[u].position.set(l+c[u]/2,0,0),this.p[u].rotation.y=h,l+=c[u]}for(let[u,h,d,m,_]of this.st){let p=(e-h)/.55;if(u.visible=p>0,p<=0)continue;let g=Math.min(1,p),x=g,v=1.18,y=p>1?Math.sin((p-1)*11)*Math.exp(-(p-1)*3.2):0,E=n>0?.6+.4*(1-n):1;u.position.set(d[0]*x*E,v+(d[1]-v)*x+1*g*(1-g)*1.9,-.42+(d[2]+.42)*Math.min(1,x*1.25)),u.rotation.set(m[0]+(1-g)*1.2+y*.12,m[1]+(1-g)*2.5,m[2]+(1-g)*2.2+y*.16),u.scale.setScalar(_*(.45+.55*Math.min(1,g*1.6)))}}};Ct.sleep={name:"Schlaf",len:6,f(i,e){Nn(e,i*.5,1.6),e.head=[15+1.2*te(i*ge/6),4,11],e.neck[0]=6,e.chest[0]+=4,e.blink=1,e.ear=[-9,-9]}};Ct.peek={name:"Reinschauen",len:5,f(i,e){Nn(e,i),e.head=[2,0,2*te(i*ge/2.5)],e.breit=.6,e.auf=.12,e.joy=re(1.7,1.85,i)*(1-re(2.7,2.85,i)),e.ear=[7*te(i*ge/1.25),7*te(i*ge/1.25+1)]}};Ct.dreh={name:"Drehen",len:1.9,f(i,e){let t=i/1.9,n=re(0,.18,t)*(1-re(.82,1,t));e.hip[1]=-.002+.02*Math.abs(te(t*ge*2))*n;for(let s of["L","R"]){let r=s=="L"?1:-1;e["h"+s]=[r*.13*n,.12*n,.05*n],e["e"+s]=[r,-.4,-.7],e["t"+s]=-r*20*n,e["w"+s]=[0,0,r*14*n],e["toe"+s]=14*n}e.head[2]=5*n,e.breit=.6,e.auf=.25,e.joy=n,e.ear=[8*n,8*n]}};Ct.spring={name:"Springen",len:1.5,f(i,e){let t=i/1.5,n=t>.24&&t<.74?te((t-.24)/.5*Math.PI):0,s=Math.exp(-(((t-.13)/.08)**2))+.9*Math.exp(-(((t-.82)/.06)**2));e.hip[1]=-.002-.065*s+.17*n,e.spine[0]=8*s-3*n,e.head[0]=-7*n+4*s;for(let r of["L","R"]){let a=r=="L"?1:-1;e["foot"+r]=[a*.02*n,.17*n,-.07*n],e["toe"+r]=34*n,e["h"+r]=[a*(.02+.08*n),.1+.36*n-.05*s,.08],e["e"+r]=[a,-1,-.2],e["t"+r]=-a*40*n,e["f"+r]=30}e.joy=re(.2,.3,t),e.auf=.7*n+.2,e.breit=.4,e.hat=4*n-2*s,e.ear=[-10*s+13*n,-10*s+13*n]}};var Zt=(i,e,t=1)=>{let n=te(i*ge/5.2),s=te(i*ge/3.7+1),r=te(i*ge/8.3);Nn(e,i,1.35),e.hipR=[0,3.5*r*t,0],e.chest[1]+=-6*r*t,e.head=[1.5*s,8*r,-3*n],e.fL=20+7*s,e.fR=20-7*n,e.hL=[-.045+.014*n,.014+.006*s,.035+.026*s],e.hR=[.045+.014*n,.014-.006*s,.035-.026*s],e.eL=[.75,0,-1],e.eR=[-.75,0,-1],e.tL=-14,e.tR=14,e.breit=.35,e.auf=.05,e.hat=.8*s,e.ear=[3*s,-3*n]},ip=new Set(["idle","listening","speaking","thinking","wave","sleep","peek","zwinker","klatsch","arm","arme","traurig","schlaf","kratz","kratzarm","gaehn","bow","streck"]),Jx=(i,e,t,n,s)=>{let r=te(n*.83)+.6*te(n*1.37+1),a=te(n*.61+2)+.6*te(n*1.13),o=te(n*.97+4)+.5*te(n*1.71+3),l=Math.min(1,Math.abs(t)),c=Math.max(0,-e),f=Math.max(0,e),u=(p,g)=>p.map((x,v)=>x+g[v]*s);i.hip=u(i.hip,[.06*e+.008*r,-.016-.012*l,.01*a]),i.hipR=u(i.hipR,[2+1.6*a,-7*e+2*o,8.5*e+1*r]),i.spine=u(i.spine,[-3.5+2.4*r,4*e+1.6*a,-8.5*e-1.1*r]),i.chest=u(i.chest,[1.5-2.2*a,6*e+2.4*r,-5*e+1.6*o]),i.neck=u(i.neck,[1*o,0,2.4*e]),i.head=u(i.head,[1.2*o,-3*e+2*a,4.5*e+1.3*r]),i.shL+=(-4.5*e+1.4*a)*s,i.shR+=(4.5*e+1.4*o)*s,i.footL=u(i.footL,[.022+.03*c,.016*l*c+.004*c,.052*c-.012*f]),i.footR=u(i.footR,[-.022-.03*f,.016*l*f+.004*f,.052*f-.012*c]),i.toeL+=(9*c+9*l*c)*s,i.toeR+=(9*f+9*l*f)*s,i.ausL+=(7+13*c)*s,i.ausR+=(7+13*f)*s;let h=re(.12,.62,i.hL[1]),d=re(.12,.62,i.hR[1]),m=Math.max(0,i.hL[2]-.04),_=Math.max(0,i.hR[2]-.04);i.shL+=13*h,i.shR+=13*d,i.chest=[i.chest[0]-2*(h+d),i.chest[1]+34*(_-m),i.chest[2]+5*(h-d)],i.spine=[i.spine[0],i.spine[1]+16*(_-m),i.spine[2]+3.5*(h-d)]},oc={hip:[2.6,.85],hipR:[2.3,.8],spine:[1.9,.72],chest:[1.6,.66],neck:[1.7,.68],head:[1.9,.64],shL:[2.4,.7],shR:[2.4,.7],hL:[3.6,.68],hR:[3.4,.68],eL:[2.6,.8],eR:[2.6,.8],wL:[3,.6],wR:[3,.6],fL:[5,.8],fR:[5,.8],riL:[4,.85],riR:[4,.85],tL:[4,.8],tR:[4,.8]},Eu=class{constructor(){this.x=null,this.v={},this.h=1}weg(){this.x=null}lauf(e,t,n){if(this.h+=((n?1:0)-this.h)*Math.min(1,t*(n?9:3)),!this.x){this.x={};for(let a in oc)this.x[a]=Array.isArray(e[a])?[...e[a]]:e[a],this.v[a]=Array.isArray(e[a])?e[a].map(()=>0):0}let s=Math.max(1,Math.ceil(t*120)),r=t/s;for(let a in oc){let o=oc[a][0]*ge*(1+2.2*this.h),l=2*Math.min(1,oc[a][1]+.3*this.h)*o;if(Array.isArray(e[a])){let c=this.x[a],f=this.v[a],u=e[a];for(let h=0;h<c.length;h++)for(let d=0;d<s;d++)f[h]=(f[h]+o*o*(u[h]-c[h])*r)/(1+l*r),c[h]+=f[h]*r;e[a]=u.map((h,d)=>c[d]+(h-c[d])*this.h)}else{for(let c=0;c<s;c++)this.v[a]=(this.v[a]+o*o*(e[a]-this.x[a])*r)/(1+l*r),this.x[a]+=this.v[a]*r;e[a]=this.x[a]+(e[a]-this.x[a])*this.h}}return e}},$t=(i,e,t,n,s,r,a,o)=>{let l=e=="L"?1:-1,c="h"+e;i[c]=fn(i[c],[n[0]-l*.2533,n[1]-.9327,n[2]-.0044],t),i["ri"+e]=[...s,...r,t],i["f"+e]+=(a-i["f"+e])*t,o&&(i["e"+e]=fn(i["e"+e],o,t)),i["t"+e]*=1-t},Os={steht:{s:[5,8],f:(i,e)=>Zt(i,e)},schwingt:{s:[5,7],f(i,e){Zt(i,e,.7);let t=te(i*ge/1.9),n=te(i*ge/1.9-.5);e.hL=[-.03+.075*t,.02+.03*t*t,.04+.13*t],e.hR=[.03+.075*t,.02+.03*t*t,.04-.13*t],e.chest[1]=11*n,e.chest[2]+=2.5*n,e.hipR[1]=-7*n,e.head[1]=-6*n,e.head[2]=-4*n,e.tL=-10-14*t,e.tR=10-14*t,e.joy=0,e.breit=.6,e.auf=.12}},huefte:{s:[5,8],f(i,e){Zt(i,e,.6);let t=te(i*ge/3.7);e.head[2]=4+1.5*t,$t(e,"R",1,[-.178,1.088+.003*t,0],[.5,-.6,.62],[.9,.1,-.35],26,[-1.6,0,-.5]),e.breit=.5}},vorn:{s:[5,8],f(i,e){Zt(i,e,.7);let t=te(i*ge/3.1),n=.955+.005*t;$t(e,"L",1,[.075+.008*t,n,.165],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.6]),$t(e,"R",1,[-.07+.008*t,n+.004,.195],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.6]),e.chest[1]=4*t,e.head[2]+=3*t}},haare:{s:[3.6,3.6],f(i,e){Zt(i,e,.6);let t=re(0,.8,i)*(1-re(2.7,3.5,i)),n=re(1,2.4,i);$t(e,"R",t,[-.155,1.35-.045*n,.135],[.55,.55-.5*n,.35],[.75,-.1,-.6],30+12*n,[-1,-.8,-.2]),e.head=[e.head[0]+3*t,e.head[1]-7*t,e.head[2]-6*t],e.joy=0,e.breit=.35+.35*t}},streckt:{s:[4.2,4.2],f(i,e){Zt(i,e,.5);let t=re(0,1.2,i)*(1-re(2.7,3.9,i)),n=te(i*ge*2)*.004*t;e.hL=fn(e.hL,[-.12+n,.6,.02],t),e.hR=fn(e.hR,[.12+n,.6,.02],t),e.eL=fn(e.eL,[1,.1,-.5],t),e.eR=fn(e.eR,[-1,.1,-.5],t),e.tL=-14-30*t,e.tR=14+30*t,e.chest[0]-=7*t,e.spine[0]-=4*t,e.head[0]-=6*t,e.hip[1]+=.018*t,e.toeL=e.toeR=16*t,e.footL=e.footR=[0,.02*t,0],e.blink=re(.7,1.1,i)*(1-re(2.6,2.9,i)),e.auf=.05+.3*t,e.rund=.5*t,e.ear=[-7*t,-7*t]}}};Object.assign(Os,{kratzkopf:{s:[3.8,3.8],f(i,e){Zt(i,e,.5);let t=re(.1,.9,i)*(1-re(2.8,3.6,i)),n=t*re(.8,1,i)*(1-re(2.6,2.8,i))*te(i*ge*3.6);$t(e,"R",t,[-.185,1.475+.009*n,.045],[.55,.82,-.05],[.85,-.5,-.1],34+16*n,[-1,-.25,-.1]),e.head=[e.head[0]+5*t,e.head[1]+5*t,e.head[2]-9*t+.8*n],e.ear=[2,-9*t+3*n],e.blink=.25*t}},kratzarm:{s:[3.8,3.8],f(i,e){Zt(i,e,.6);let t=re(.1,.9,i)*(1-re(2.8,3.6,i)),n=t*re(.8,1,i)*(1-re(2.6,2.8,i))*te(i*ge*3.2);$t(e,"L",t,[.085,1.03,.265],[-.75,-.25,.5],[-.8,-.1,-.4],20,[1,-.1,-.7]),$t(e,"R",t,[-.035+.014*n,1.105+.008*n,.285],[.93,-.05,.05],[0,-.75,-.6],30+14*n,[-1,-.45,-.2]),e.head=[e.head[0]+9*t,e.head[1]+13*t,e.head[2]+3*t]}},nacken:{s:[4,4],f(i,e){Zt(i,e,.5);let t=re(.1,1,i)*(1-re(3,3.8,i)),n=t*te(i*ge*1.4);$t(e,"L",t,[.185,1.39+.01*n,.03],[-.72,.35,-.6],[-.55,-.1,.8],24+8*n,[1,-.45,-.25]),e.head=[e.head[0]+7*t,e.head[1]-7*t,e.head[2]-8*t+1.5*n],e.shL+=5*t,e.breit=.5}},gaehnt:{s:[4.2,4.2],f(i,e){Zt(i,e,.4);let t=re(.3,1.3,i)*(1-re(2.9,3.7,i)),n=re(.5,1.3,i)*(1-re(2.5,3.1,i));$t(e,"R",t,[-.075,1.36,.175],[.62,.78,.05],[.1,0,-1],14,[-.9,-.9,-.1]),e.head=[e.head[0]-5*n,e.head[1],e.head[2]+4*t],e.chest[0]-=3*n,e.shL+=5*n,e.shR+=5*n,e.auf=n,e.rund=.7*n,e.breit=0,e.blink=re(.6,1.1,i)*(1-re(2.9,3.3,i)),e.ear=[-10*n,-10*n]}},rock:{s:[3.4,3.4],f(i,e){Zt(i,e,.4);let t=re(0,.7,i)*(1-re(2.5,3.3,i)),n=i*1.1%1,s=.03-.07*re(0,.7,n)+.07*re(.75,1,n);for(let r of["L","R"]){let a=r=="L"?1:-1;$t(e,r,t,[a*.165,1+s,.115],[-a*.05,-1,.18],[-a*.55,0,-.8],8,[a,-.1,-.7])}e.head=[e.head[0]+13*t,e.head[1]*(1-t),e.head[2]],e.spine[0]=4*t,e.chest[0]+=3*t}}});Ct.listening={name:"Zuhoeren",len:16,f(i,e){let t=te(i*ge/8),n=te(i*ge/4),s=te(i*ge/3.2+1),r=re(5,6.2,i)*(1-re(12.5,13.7,i));Zt(i*1,e,.75),$t(e,"L",r,[.08,.945+.003*n,.18],[-.85,-.5,.12],[-.1,.1,-1],22,[1,-.1,-.5]),$t(e,"R",r,[-.075,.949+.003*n,.212],[.85,-.5,.08],[.1,.1,-1],24,[-1,-.1,-.5]),e.chest[0]+=2.5,e.head=[2+1.4*s,-3+4*t,7*Math.cos(i*ge/16)+1.4*n],e.breit=.35,e.auf=0,e.ear=[7+4*s,7+4*n]}};Ct.speaking={name:"Reden",len:12,f(i,e){let t=te(i*ge/2.4),n=te(i*ge/3+.6),s=te(i*ge/6),r=te(i*ge/1.5),a=(f,u)=>re(f,f+.8,i)*(1-re(u-.9,u,i)),o=Math.max(a(.2,5.2),a(8.6,11.9)),l=Math.max(a(3.6,8.8),a(9.4,11.9)*.8);Zt(i,e,.6),$t(e,"R",o,[-.2-.03*t,1.115+.035*n,.185],[-.12+.25*t,.22+.15*n,.95],[.45,.85,.1],20+10*t,[-1,-.6,-.6]),$t(e,"L",l,[.2+.03*n,1.105+.035*t,.18],[.12-.25*n,.22+.15*t,.95],[-.45,.85,.1],20+10*n,[1,-.6,-.6]),e.head=[2.5*r+1,6*s+2*n,3.5*t],e.chest[1]=5*s+2*n,e.hipR[1]=-2.5*s;let c=Math.max(0,.55*te(i*ge*2.5)+.35*te(i*ge*4.25+1)+.12);e.auf=c*.85,e.breit=Math.max(0,.45*te(i*ge*1.75)),e.rund=Math.max(0,.4*te(i*ge*1.25+2))}};Ct.bow={name:"Verbeugen",len:3.2,f(i,e){let t=re(.25,1,i)*(1-re(1.9,2.8,i));e.hipR[0]=10*t,e.hip=[0,-.002-.004*t,-.035*t],e.spine[0]=13*t,e.chest[0]=11*t,e.neck[0]=5*t,e.head[0]=9*t,$t(e,"L",t,[.075,.985,.15],[-.85,-.5,.12],[-.1,.1,-1],20,[1,-.2,-.7]),$t(e,"R",t,[-.07,.99,.18],[.85,-.5,.08],[.1,.1,-1],22,[-1,-.2,-.7]),e.blink=re(.7,.95,i)*(1-re(1.9,2.1,i)),e.breit=.35}};Ct.thinking={name:"Denken",len:4,f(i,e){let t=te(i*ge/4),n=te(i*ge/2);Nn(e,i*.75),e.head=[-5+t,11+2*t,-6],e.hL=[-.04,.015,.04],e.eL=[.75,0,-1],e.tL=-14,e.fL=24,$t(e,"R",1,[-.105,1.315+.004*n,.165],[.42,.86,.12],[.35,-.1,-.9],58+8*n,[-1,-.8,-.1]),e.ear=[4*n,-6]}};var fn=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),sp=["steht","steht","schwingt","schwingt","huefte","vorn","haare","streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"].filter(i=>i!=="kratzarm"),rp=["streckt","kratzkopf","kratzarm","nacken","rock","gaehnt"],Gt=(i,e,t,n)=>re(0,e,i)*(1-re(t,n,i)),cs=["L","R"];Object.assign(Ct,{bein:{len:3.6,f(i,e){Zt(i,e,.2);let t=Gt(i,.8,2.7,3.5),n=te(i*ge/.9)*t;e.hip[0]=.045*t,e.hip[1]-=.006*t,e.hipR=[0,0,-4*t],e.spine[2]=4*t,e.footR=[.02*t,(.4+.03*n)*t,(.2+.05*n)*t],e.toeR=26*t;for(let s of cs){let r=s=="L"?1:-1;e["h"+s]=fn(e["h"+s],[r*.17,.26+.02*n*r,.06],t),e["e"+s]=[r,-.5,-.6],e["t"+s]=-r*20}e.head[2]=-5*t,e.breit=.6,e.auf=.2,e.joy=t*re(1,1.1,i)}},hocke:{len:7,raum:i=>({yaw:.72*Gt(i,.8,6.1,6.9)}),f(i,e){Zt(i,e,.15);let t=Gt(i,.9,6,6.9);e.hip[1]=-.002-.47*t,e.hip[2]=-.1*t,e.hipR=[14*t,0,0],e.spine[0]=13*t,e.chest[0]+=9*t,e.neck[0]-=10*t,e.head[0]=-15*t+2*te(i*ge/3),e.head[2]=6*t,e.toeL=e.toeR=20*t,e.footL=e.footR=[0,.022*t,0],e.hL=fn(e.hL,[-.17,.02,.33],t),e.hR=fn(e.hR,[.17,.03,.35],t),e.eL=[1,-.3,-.5],e.eR=[-1,-.3,-.5],e.tL=-30*t,e.tR=30*t,e.fL=e.fR=24,e.breit=.6,e.auf=.1}},handstand:{len:6.2,raum(i){let e=re(.75,1.7,i),t=re(4.55,5.5,i),n=Gt(i-1.6,.4,2.7,3.1);return{rz:Math.PI*(e+t)+n*(.045*te(i*3.4)+.025*te(i*5.3)),yaw:.32*Gt(i,.7,4.7,5.8),hand:Gt(i-1.1,.5,3.45,3.9)}},f(i,e){let t=Math.exp(-(((i-.45)/.24)**2)),n=Gt(i-.35,.75,4.55,5.2),s=Gt(i-1.9,.5,2.2,2.6),r=re(.8,1.35,i)*(1-re(1.55,2.15,i)),a=re(4.3,4.75,i)*(1-re(4.95,5.6,i)),o=te(i*3.4+.6),l=te(i*5.3);e.hip[1]=-.002-.05*t,e.hipR=[0,0,-5*s*o],e.spine=[9*t-5*n,0,4*s*o],e.chest=[-6*n,0,3*s*l],e.head=[-20*n+3*o*s,6*s*l,4*s*o],e.shL=e.shR=12*n;for(let c of cs){let f=c=="L"?1:-1;e["h"+c]=fn([f*.02,.02,.03],[f*-.05,1.03-.012*s*(1+l),.03],n),e["e"+c]=[f,0,-.4],e["t"+c]=0,e["f"+c]=16-14*n,e["toe"+c]=34*n}e.footL=[.3*r+.05*s*o+.34*a,.06*r+.09*a+.01*s,-.03*s],e.footR=[-.34*r-.03*s-.02*s*l-.24*a,.1*r+.05*a+(.17+.05*o)*s,-(.17+.05*l)*s],e.flach=Gt(i-.95,.55,3.7,4.1),e.joy=re(2.6,2.75,i)*(1-re(4.1,4.3,i)),e.breit=.6,e.auf=.35*n}},rad:{len:2,raum:i=>({rz:ge*re(.4,1.6,i)}),f(i,e){let t=Gt(i,.4,1.55,1.95);for(let n of cs){let s=n=="L"?1:-1;e["h"+n]=[s*.12*t,.88*t,.03*t],e["e"+n]=[s,0,-.4],e["foot"+n]=[s*.4*t*t,.13*t*t,-.03*t],e["toe"+n]=30*t}e.flach=t*Gt(i-.6,.2,.6,.8),e.joy=t,e.auf=.6*t,e.breit=.3}},salto:{len:1.9,raum(i){let e=(i-.45)/.85,t=e>0&&e<1?te(e*Math.PI):0;return{yaw:1.25*Gt(i,.42,1.35,1.85),rx:-ge*re(.45,1.3,i),y:.42*t}},f(i,e){let t=Math.exp(-(((i-.28)/.15)**2))+.9*Math.exp(-(((i-1.42)/.13)**2)),n=Gt(i-.45,.18,.55,.85);e.hip[1]=-.002-.1*t,e.spine[0]=12*t+16*n;for(let s of cs){let r=s=="L"?1:-1;e["foot"+s]=[0,.36*n,.1*n],e["toe"+s]=30*n,e["h"+s]=[r*(-.02+.04*t),.1+.25*re(.2,.45,i)*(1-re(1.2,1.6,i)),.16],e["e"+s]=[r,-.6,-.4]}e.joy=re(.5,.6,i),e.auf=.7*n+.2,e.breit=.4}},arme:{len:3.4,f(i,e){Zt(i,e,.4);let t=Gt(i,.6,2.6,3.3),n=te(i*ge/.8)*t;for(let s of cs){let r=s=="L"?1:-1;e["h"+s]=fn(e["h"+s],[r*(.05+.03*n*r),.86,.05],t),e["e"+s]=fn(e["e"+s],[r,0,-.4],t),e["t"+s]=-r*30*t}e.joy=t,e.auf=.6*t,e.breit=.35,e.chest[0]-=4*t,e.ear=[6*n,-6*n]}},arm:{len:3.2,f(i,e){Zt(i,e,.4);let t=Gt(i,.6,2.4,3.1);e.hR=fn(e.hR,[.02,.86,.05],t),e.eR=fn(e.eR,[-1,0,-.4],t),e.tR=14+16*t,e.spine[2]+=4*t,e.head[2]-=5*t,e.breit=.6,e.auf=.2}},klatsch:{len:2.6,f(i,e){Zt(i,e,.5);let t=Gt(i,.4,2.1,2.55),n=.5+.5*Math.cos(i*ge/.36);for(let s of cs){let r=s=="L"?1:-1;$t(e,s,t,[r*(.032+.085*n),1.17+(r>0?.01:0),.215],[-r*.12,.72,.62],[-r,-.1*r,0],6,[r,-.6,-.5])}e.joy=t,e.auf=.5*t,e.breit=.5}},zwinker:{len:2,f(i,e){Zt(i,e,.6);let t=Gt(i,.35,1.35,1.8);e.zwink=Gt(i-.45,.1,.65,.8),e.head[2]=10*t,e.head[1]=-6*t,e.breit=.85,e.auf=.15*t,e.hR=fn(e.hR,[.1,.4,.15],t),e.eR=fn(e.eR,[-1,-.9,-.2],t),e.tR=14+66*t,e.fR=20+20*t}},lauf:{len:4.8,f(i,e){let t=Gt(i,.4,4.2,4.75),n=te(i*ge/.8),s=Math.cos(i*ge/.8);Nn(e,i,1.2),e.hip=[.016*n*t,-.008+.014*Math.abs(s)*t,0],e.hipR=[0,5*n*t,-2*n*t],e.chest[1]=-8*n*t,e.head[1]=3*n*t;for(let r of cs){let a=r=="L"?1:-1,o=Math.max(0,a*n);e["foot"+r]=[0,.13*o*t,a*s*.1*t],e["toe"+r]=26*Math.max(0,a*s)*t,e["h"+r]=[-a*.04,.03+.07*Math.max(0,-a*n)*t,.03-a*s*.15*t],e["e"+r]=[a*.6,0,-1],e["f"+r]=40}e.breit=.6,e.auf=.15}},streck:{len:3.9,f(i,e){Os.streckt.f(i,e)}},traurig:{len:4,f(i,e){let t=Gt(i,.7,3.3,3.95);Nn(e,i,1.3),e.head=[13*t,5*te(i*ge/2.6)*t,7*t],e.neck[0]+=5*t,e.chest[0]+=5*t,e.shL=e.shR=-5*t,e.hL=[-.03,0,.04],e.hR=[.03,0,.04],e.ear=[-17*t,-17*t],e.blink=.45*t,e.rund=.5*t,e.auf=.2*t,e.hat=-1*t}},kratz:{len:3.8,f(i,e){Os.kratzkopf.f(i,e)}},kratzarm:{len:3.8,f(i,e){Os.kratzarm.f(i,e)}},gaehn:{len:4.2,f(i,e){Os.gaehnt.f(i,e)}},schlaf:{len:7,f(i,e){let t=Gt(i,1,6,6.9),n=rs();Ct.sleep.f(i%Ct.sleep.len,n);let s=rs();Zt(i,s,.4),Object.assign(e,Oa(s,n,t))}}});Ct.tanz={len:1e9,f(){}};Ct.sitzt={len:6,f(i,e){Nn(e,i);let t=te(i*ge/3),n=te(i*ge/6);e.hip=[0,-.03,0],e.footL=[.02,.43+.02*t,.34+.05*t],e.footR=[-.02,.43-.02*t,.34-.05*t],e.toeL=10,e.toeR=10,e.chest[0]+=2,e.head=[3+2*n,10*n,5*n],e.hL=[.02,.06,-.02],e.hR=[-.02,.06,-.02],e.eL=[1,0,-.6],e.eR=[-1,0,-.6],e.ear=[5*t,5*t],e.breit=.4}};var lp={wave:1,bow:1,joy:2,dreh:1,spring:1};for(let i of["bein","hocke","handstand","rad","salto","arme","arm","klatsch","zwinker","lauf","streck","traurig","schlaf","kratz","kratzarm","gaehn"])lp[i]=1;var jx=["spring","joy","handstand","rad","salto","arme","streck"],ap={nick:[1.1,(i,e)=>{e[0]+=11*te(i*ge*2)*te(i*Math.PI)+2}],schuettel:[1.3,(i,e)=>{e[1]+=17*te(i*ge*2.5)*te(i*Math.PI)}],schief:[2.2,(i,e)=>{let t=re(0,.2,i)*(1-re(.75,1,i));e[2]+=13*t,e[0]-=2*t}],umher:[3.2,(i,e)=>{e[1]+=24*te(i*ge)*te(i*Math.PI),e[0]-=3*te(i*Math.PI)}],mhm:[.8,(i,e)=>{e[0]+=6*te(i*Math.PI)}]};var $x={listening:"#ff5fa6",thinking:"#9d6bff",speaking:"#38dce8"},lc={ganz:{h:2.12,y:.7},buehne:{h:2.25,y:.79},oben:{h:.8,y:1.37},rechts:{h:.8,y:1.4,von:[1.45,.1,.35],nach:[.93,.24,.58],blick:-10},links:{h:.8,y:1.4,von:[-1.45,.1,-.35],nach:[-.93,.24,-.58],blick:10}};function Qx(i){i.traverse(e=>{if(!e.isSkinnedMesh||!e.geometry.index)return;let t=e.geometry,n=t.attributes.skinIndex,s=t.attributes.skinWeight,r=t.attributes.position,a=e.skeleton.bones.map(v=>{let y=v.name.replace(/\W/g,"").match(/^(?:LowerLeg|Foot|Toe)(L|R)/);return y?y[1]:""}),o=r.count,l=new Int8Array(o),c=new U,f=[0,0],u=0,h=0,d=new Float32Array(o);for(let v=0;v<o;v++)c.fromBufferAttribute(r,v).applyMatrix4(e.bindMatrix),d[v]=c.x;let m=[0,0],_=[0,0];for(let v=0;v<o;v++){f[0]=f[1]=0;for(let E=0;E<4;E++){let S=a[n.getComponent(v,E)];S&&(f[S==="L"?0:1]+=s.getComponent(v,E))}if(f[0]+f[1]<.5)continue;let y=f[0]>f[1]?0:1;m[y]+=d[v],_[y]++,l[v]=y?-1:1}if(!_[0]||!_[1])return;u=(m[0]/_[0]+m[1]/_[1])/2;let p=m[0]/_[0]>u;for(let v=0;v<o;v++){if(!l[v])continue;let y=d[v]>u===p;l[v]=y?1:-1;let E=0,S=[0,0,0,0];for(let R=0;R<4;R++){let M=a[n.getComponent(v,R)];S[R]=M&&M==="L"!==y?0:s.getComponent(v,R),E+=S[R]}if(E>.02)for(let R=0;R<4;R++)s.setComponent(v,R,S[R]/E)}let g=t.index,x=[];for(let v=0;v<g.count;v+=3){let y=g.getX(v),E=g.getX(v+1),S=g.getX(v+2),R=[l[y],l[E],l[S]];R.includes(1)&&R.includes(-1)||x.push(y,E,S)}x.length<g.count&&(t.setIndex(x),s.needsUpdate=!0)})}var op=i=>typeof i=="string"?i:!i.basis&&!i.muster&&!Object.values(i.f||{}).some(Boolean)?"":JSON.stringify([i.basis||"",i.muster||"",Object.entries(i.f||{}).filter(e=>e[1]).sort()]),wu=class{static kid(e){return op(e||"")}constructor(e){this.c=e,this.art="idle",this.grund="idle",this.alt=null,this.t=0,this.k=1,this.rest=0,this.uhr=0,this.last=rs(),this.look=[0,0],this.blick=[0,0],this.naechst=2,this.bl=0,this.wob=0,this.da=0,this.ziel=0,this.pegel=0,this.farbe=new be("#c9a4ff"),this.dreh=0,this.W=this.H=0,this.s="ganz",this.guete=0,this.hand=this.schwung=this.los=0,this.fasst=!1,this.mittel=16,this.nr=0}async laden(e){let t=this.ren=new Yl({canvas:this.c,antialias:!0,alpha:!0,powerPreference:"low-power"});t.setClearColor(0,0),t.shadowMap.enabled=!0,t.shadowMap.type=el;let n=this.scene=new Ms,s=new Er(t);n.environment=s.fromScene(new Ql,.04).texture,n.environmentIntensity=.42;let r=new Qi(16774382,1.05);r.position.set(.9,3.2,3),r.castShadow=!0,r.shadow.mapSize.set(768,768),t.shadowMap.autoUpdate=!1,Object.assign(r.shadow.camera,{left:-1.4,right:1.4,top:1.6,bottom:-1.6,near:.5,far:9}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.target.position.y=.8;let a=new Qi(12558591,1.2);a.position.set(-1.5,2,-3),this.lichter=[r,a].map(p=>[p,p.position.x,p.position.y,p.position.z]),n.add(r,r.target,a,new ga(16777215,13218032,.55));let o=atob(e),l=new Uint8Array(o.length);for(let p=0;p<o.length;p++)l[p]=o.charCodeAt(p);let c=()=>new Promise(p=>setTimeout(p,30));await c();let f=new Jl;f.register(p=>(p.textureLoader=new Rs(p.options.manager),{name:"LUMI_BILDER"}));let u=await f.parseAsync(l.buffer,"");u.scene.traverse(p=>{if(!p.isMesh)return;let g=!!p.morphTargetDictionary,x=p.material;p.castShadow=p.receiveShadow=!g,x.metalness=Math.min(x.metalness,.35),x.side=$e;for(let v of[x.map,x.normalMap])v&&(v.anisotropy=4)});try{Qx(u.scene)}catch(p){console.warn("Schuhe:",p.message)}this.fig=new tc(u.scene),this.root=new ut,this.root.add(u.scene),n.add(this.root),this.anl=new nc(this.fig),this.kl=new Va(this.root,this.fig),this.kl.setze(this.kd||""),this.wunsch&&(this.anl.setze(this.wunsch),this.anl.faerben(this.kd&&this.kd.f));let h=document.createElement("canvas");h.width=h.height=128;let d=h.getContext("2d"),m=d.createRadialGradient(64,64,6,64,64,64);m.addColorStop(0,"rgba(255,255,255,.55)"),m.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=m,d.fillRect(0,0,128,128),this.ringM=new Mn({color:13214975,transparent:!0}),this.ring=new st(new ua(.33,.355,72).rotateX(-Math.PI/2),this.ringM),this.ring.position.y=.003,this.scheinM=new Mn({map:new qt(h),transparent:!0,depthWrite:!1}),this.schein=new st(new Pi(1.1,1.1).rotateX(-Math.PI/2),this.scheinM),this.schein.position.y=.001,n.add(this.ring,this.schein),this.cam=new Xt(24,1,.05,60),this.groesse();let _=new Set;u.scene.traverse(p=>{if(p.isMesh)for(let g of["map","normalMap","metalnessMap","roughnessMap"])p.material[g]&&_.add(p.material[g])});for(let p of _)t.initTexture(p),await c();return t.compileAsync&&await t.compileAsync(n,this.cam),t.shadowMap.needsUpdate=!0,this.zeichnen(.016),await c(),this}sicht(e){e=lc[e]?e:"ganz",e!==this.s&&(this.vorn(!0),this.raum=null,this.dreh=0,this.alt=null,this.nach&&this.nach.weg(),this.k=1,this.fig&&this.fig.reset()),this.s=e,this.W=0}groesse(){let e=this.c.clientWidth,t=this.c.clientHeight;if(!e||!t)return!1;if(e===this.W&&t===this.H)return!0;this.W=e,this.H=t;let n=this.mass();return this.ren.setPixelRatio(Math.min(window.devicePixelRatio||1,[2.6,2.2,1.8][this.guete])),this.ren.setSize(e,t,!1),this.cam.aspect=e/t,this.cz||(this.cam.rotation.set(0,0,0),this.cam.position.set(0,n.y,n.h/2/Math.tan(12*Math.PI/180))),this.cam.updateProjectionMatrix(),!0}takt(e){e>120||(this.mittel+=(e-this.mittel)*.04,this.zahl=(this.zahl||0)+1,this.mittel>29&&this.guete<2&&this.zahl>120?(this.guete++,this.runter=(this.runter||0)+1,this.mittel=16,this.zahl=0,this.W=0):this.mittel<18.5&&this.guete>0&&this.runter<3&&this.zahl>600&&(this.guete--,this.mittel=16,this.zahl=0,this.W=0))}zustand(e){Ct[e]||(e="idle");let t=lp[e];!t&&(this.grund=e,this.art===e&&!this.rest)||(this.alt=this.last,this.k=0,this.art=e,this.t=0,this.ruheBis=0,this.rest=t?t*Ct[e].len:0)}wechsel(e){let[t,n]=Os[e].s;this.ruhe=e,this.ruheAb=this.t,this.ruheBis=this.t+t+Math.random()*(n-t),this.alt=this.last,this.k=0}kopf(e){ap[e]&&(this.kopfart=e,this.kt=0)}fassen(e){this.fasst=e,this.los=0,e&&(this.schwung=0)}drehe(e,t){this.hand+=e,t>0&&(this.schwung+=(e/t-this.schwung)*.4),this.hand||(this.hand=1e-6)}ansicht(){if(!this.cz){let e=this.mass();this.cz={az:0,el:0,h:e.h,x:0,y:e.y,z:0},this.ci={...this.cz},this.cv=0}return this.heim=!1,this.cz}get freieSicht(){return!!this.cz&&!this.heim}umkreisen(e,t,n){let s=this.ansicht();s.az-=e,s.el+=t,this.grenze(s),n>0&&(this.cv+=(-e/n-this.cv)*.4)}grenze(e){let t=re(1.5,1,e.h),n=re(1.2,.5,e.y);e.el=Math.max(-.35-.6*re(.45,.25,e.y),Math.min(1.45-.45*t*n,e.el))}auslauf(e){e||(this.cv=0),this.cl=e}naeher(e,t,n,s,r){let a=this.ansicht(),o=Math.max(.2,Math.min(2.9,a.h/e)),l=-t*a.h+s*(a.h-o),c=n*a.h-r*(a.h-o),f=a.az,u=a.el;a.h=o,a.x+=l*Math.cos(f)-c*te(u)*te(f),a.z+=-l*te(f)-c*te(u)*Math.cos(f),a.y+=c*Math.cos(u);let h=(d,m,_)=>Math.max(m,Math.min(_,d));a.x=h(a.x,-.6,.6),a.z=h(a.z,-.6,.6),a.y=h(a.y,-.05,1.85),this.grenze(a)}stelle(e){let t={kopf:[1.44,.66,0],oben:[1.1,.74,0],beine:[.5,.95,0],schuhe:[.13,.46,.2]}[e];if(!t)return;let n=this.ansicht();Object.assign(n,{x:0,z:0,y:t[0],h:t[1],el:t[2]}),this.cv=0}vorn(e){if(this.hand=this.schwung=0,!this.cz)return;if(this.cv=0,e){this.cz=this.ci=null,this.heim=!1,this.W=0,this.versatz=0,this.cam&&(this.cam.fov=24,this.cam.clearViewOffset()),this.licht(0);return}let t=this.mass(),n=Math.round(this.ci.az/ge)*ge;Object.assign(this.cz,{az:n,el:0,h:t.h,x:0,y:t.y,z:0}),this.heim=!0}licht(e){if(!(!this.lichter||this.la===e)){this.la=e;for(let[t,n,s,r]of this.lichter)t.position.set(n*Math.cos(e)+r*te(e),s,r*Math.cos(e)-n*te(e))}}kamera(e){let t=this.cz,n=this.ci;if(!t)return;this.cl&&!this.heim&&Math.abs(this.cv)>.02&&(t.az+=this.cv*e,this.cv*=Math.exp(-e*3.2));let s=1-Math.exp(-e*(this.heim?7:13)),r=0;for(let l in t){let c=t[l]-n[l];n[l]+=c*s,r=Math.max(r,Math.abs(c))}if(this.heim&&r<.002){this.vorn(!0),this.groesse(),this.cam.rotation.set(0,0,0);return}let a=Math.max(1.95,n.h/2/Math.tan(12*Math.PI/180)),o=Math.cos(n.el);this.cam.fov=360/Math.PI*Math.atan(n.h/2/a),this.versatz=.11*re(1.5,1,n.h),this.cam.setViewOffset(this.W,this.H,this.versatz*this.W,0,this.W,this.H),this.cam.position.set(n.x+a*o*te(n.az),n.y+a*te(n.el),n.z+a*o*Math.cos(n.az)),this.cam.lookAt(n.x,n.y,n.z),this.licht(n.az)}mass(){let e=lc[this.s],t=this.um?this.um.schmuck==="regen"||this.um.alt==="regen":this.anl&&this.anl.n==="regen";if(this.s==="oben"&&t)return{h:1.26,y:1.53};if(!this.weit&&t&&!e.nach)return{...e,h:e.h*1.3,y:e.y+.19};if(this.weit)return{...e,h:e.h*this.weit,y:e.y+(this.weit-1)*.62};if(!this.anl||!this.anl.kopf)return e;let n=this.s==="ganz"||this.s==="buehne";return{...e,h:e.h*(n?1.09:1.25),y:e.y+(n?.05:.062)}}anlass(e){this.wunsch=e||"",this.anl&&(this.anl.setze(this.wunsch),this.anl.faerben(this.kd&&this.kd.f)),this.W=0}kleid(e){e=e||"";let t=op(e);t!==(this.kn||"")&&(this.kn=t,this.kd=e,this.kb=typeof e=="string"?e:e.basis||"",this.fig&&(this.kl.setze(e),this.anl.faerben(e.f)))}umziehen(e,t,n){return this.um?!1:(this.um={t:0,kleid:e,schmuck:t,fertig:n,s:0,alt:this.kb||""},this.W=0,this.wa||(this.wa=new ac(this.scene)),this.wa.sachen(this.kd||""),!0)}umzug(e){let t=this.um;if(!t)return;t.t+=e;let n=(s,r,a)=>{t.s===s&&t.t>=r&&(t.s++,a())};n(0,1,()=>this.zustand("arme")),n(1,2,()=>{this.kleid(t.kleid),this.anlass(t.schmuck)}),n(2,3,()=>this.zustand("idle")),n(3,5.15,()=>this.zustand("joy")),this.wa.lauf(t.t),this.fern=0,t.t>5.5&&(this.um=null,this.W=0,t.fertig&&t.fertig())}schirmbild(){let e=this.anl&&this.anl.hand;if(!e||!e.visible||!e.userData.schraeg)return[];let t=e.children[2];if(!t)return[];t.updateWorldMatrix(!0,!1);let n=t.geometry.attributes.position,s=new U,r=[],a=65;for(let o=0;o<n.count;o+=2){s.fromBufferAttribute(n,o).applyMatrix4(t.matrixWorld);let l=s.z;s.project(this.cam),r.push([(s.x+1)/2,(1-s.y)/2,o>=n.count-a?1:0,l])}return r}prost(){this.anl&&this.anl.anstossen()}wirbel(e){this.fasst||(this.schwung=e*13.82,this.hand=(this.hand||0)+e*1e-4,this.los=0)}tanzWeiter(e){this.art==="tanz"&&this.tz&&this.tz.weiter(e)}streicheln(){this.zustand("joy")}hut(){this.wob=1}teil(e,t){let n=this.mass(),s=n.nach||[0,0,0],r=n.y+(.5-t)*n.h,a=Math.abs((e-.5)*n.h*this.W/this.H-s[0]+(n.nach?Math.sin(s[2])*1.45:0));return a>.36||r<0||r>1.75?"":r>1.52&&a<.16?"hut":r>1.27&&a<.2?"kopf":a<.3?"koerper":""}zeichnen(e){if(!this.groesse())return;this.kamera(e),this.umzug(e),this.uhr+=e,this.t+=this.art==="dance"||this.art==="tanz"?e*(this.tempo||1):e,this.rest&&(this.rest-=e)<=0&&(this.rest=0,this.zustand(this.grund)),this.da+=(this.ziel-this.da)*Math.min(1,e*(this.ziel?5.5:8)),Math.abs(this.ziel-this.da)<.002&&(this.da=this.ziel);let t=this.leben&&this.art==="idle"&&!this.um&&!this.freieSicht;if(t&&this.t>=(this.ruheBis||0)){let p;do p=sp[Math.random()*sp.length|0];while(p===this.ruhe&&p!=="steht"||rp.includes(p)&&(this.uhr-(this.selten||-9)<13||p===this.zuletzt));rp.includes(p)&&(this.selten=this.uhr,this.zuletzt=p),this.wechsel(p)}let n=rs();if(this.art==="tanz"?(this.tz||(this.tz=new rc),this.t<this.tzt&&this.tz.start(),this.tzt=this.t,n=this.tz.pose(this.t),this.tz.neu&&!this.hand&&Math.random()<.3&&this.wirbel(Math.random()<.5?1:-1)):t?Os[this.ruhe].f(this.t-this.ruheAb,n):Ct[this.art].f(this.t%Ct[this.art].len,n),this.k<1&&this.alt&&(this.k=Math.min(1,this.k+e/(t?.9:.45)),n=Oa(this.alt,n,re(0,1,this.k))),this.last=n,n={...n},this.uhr>this.naechst&&(this.bl=1,this.naechst=this.uhr+1.8+Math.random()*3.6),this.bl>0&&(this.bl-=e/.17,n.blink=Math.max(n.blink,Math.sin(Math.max(0,this.bl)*Math.PI))),["speaking","wave","joy","dance","dreh","spring","bow"].includes(this.art)&&this.pegel>.03&&(n.auf=Math.min(1,this.pegel*1.5),n.breit=.3+.3*te(this.uhr*9),n.rund=.2+.2*te(this.uhr*6+1)),this.wob>0){let p=this.wob=Math.max(0,this.wob-e/1.1);n.ear=[14*p*te(this.uhr*28),14*p*te(this.uhr*28+1)],n.head=[n.head[0]+5*p,n.head[1],n.head[2]+4*p*te(this.uhr*18)]}if(this.kopfart){let[p,g]=ap[this.kopfart];this.kt+=e,this.kt>=p?this.kopfart="":(n.head=[...n.head],g(this.kt/p,n.head))}let s=ip.has(this.art),r=this.gZiel===void 0?this.gZiel=1:this.gZiel;s&&this.uhr>(this.gBis||0)&&(this.gZiel=(r>0?-1:1)*(.7+.3*Math.random()),this.gBis=this.uhr+3.5+Math.random()*5),t&&this.ruhe==="huefte"&&(this.gZiel=-1);{let p=this.gv||0,g=this.g||0,x=3.1;this.gv=(p+x*x*(this.gZiel-g)*e)/(1+2*.82*x*e),this.g=g+this.gv*e}this.kk=(this.kk||0)+((s?1:0)-(this.kk||0))*Math.min(1,e*(s?4:7)),this.kk>.01&&Jx(n,this.g,this.gv,this.uhr,this.kk),this.anl.pose(n,this.art,(ip.has(this.art)||["dance","joy","spring"].includes(this.art))&&!["klatsch","arme","kratz","kratzarm","gaehn","schlaf","sleep"].includes(this.art),e,$t,re);let a=this.dreh;if(this.art==="dreh"?this.dreh=ge*re(.1,.92,this.t/Ct.dreh.len):this.dreh&&(this.dreh+=(ge-this.dreh)*Math.min(1,e*6)+e*.2,this.dreh>=ge&&(this.dreh=0)),!this.fasst&&this.hand&&(this.hand+=this.schwung*e,this.schwung*=Math.exp(-e*2.2),this.los+=e,this.los>2.6)){let p=Math.round(this.hand/ge)*ge;this.hand+=(p-this.hand)*Math.min(1,e*3),Math.abs(p-this.hand)<.01&&(this.hand=this.schwung=0)}this.nach||(this.nach=new Eu);{let p=Math.max(-7,Math.min(7,e>0?(this.dreh+this.hand-(this.dv||0))/e:0));this.dv=this.dreh+this.hand;let g=Math.abs(p)<7?p:0;this.dw=(this.dw||0)+((Math.abs(p)>=7?Math.sign(p)*5:g)-(this.dw||0))*Math.min(1,e*10);let x=this.dw,v=Math.min(1,Math.abs(x)/6);if(!Ct[this.art].raum){n.spine=[n.spine[0],n.spine[1]-2.6*x,n.spine[2]],n.chest=[n.chest[0],n.chest[1]-3.4*x,n.chest[2]],n.head=[n.head[0],n.head[1]-2.4*x,n.head[2]];for(let y of cs){let E=y==="L"?1:-1,S=n["h"+y];n["h"+y]=[S[0]+E*.055*v,S[1]+.03*v,S[2]]}}this.nach.lauf(n,Math.min(e,.06),!!Ct[this.art].raum||["joy","spring","klatsch","lauf"].includes(this.art))}let o=["idle","listening","speaking"].includes(this.art);for(let p=0;p<2;p++)this.look[p]+=((this.art==="peek"&&!p?lc[this.s].blick||0:o?this.blick[p]:0)-this.look[p])*Math.min(1,e*4);let l=this.da,c=l<=0?0:1-Math.pow(1-l,3),f=lc[this.s],u=this.root,h=1-c;if(u.visible=l>.01,f.nach){this.fig.welt.identity();let p=g=>f.von[g]+(f.nach[g]-f.von[g])*c;u.scale.setScalar(1),u.position.set(p(0),p(1),0),u.rotation.set(0,-Math.sign(f.nach[0])*.35,p(2))}else{let p=this.s==="ganz"||this.s==="buehne";this.fern=(this.fern||0)+((p&&jx.includes(this.art)?this.s==="buehne"?{handstand:.22,rad:.26,salto:.24}[this.art]||0:{handstand:.26,rad:.26,salto:.3,joy:.07}[this.art]||.17:0)-(this.fern||0))*Math.min(1,e*5),u.scale.setScalar(Math.max(.001,c*(1-this.fern)));let g=this.raum||(this.raum={rz:0,rx:0,yaw:0,y:0}),x=Ct[this.art].raum,v=x?x(this.t):null,y=T=>T-Math.round(T/ge)*ge;for(let T of["rz","rx","yaw","y"])v?g[T]=T==="yaw"||T==="y"?g[T]+((v[T]||0)-g[T])*Math.min(1,e*14):v[T]||0:(T[0]==="r"&&(g[T]=y(g[T])),g[T]-=g[T]*Math.min(1,e*9));this.tief=(this.tief||0)+((this.s==="oben"&&this.art==="joy"?.12:0)-(this.tief||0))*Math.min(1,e*9),u.position.set(0,h*(p?.85:1.35)-this.tief,0),u.rotation.order="YXZ",u.rotation.set(0,h*(p?5.2:1.6)*(this.ziel?-1:1)+this.dreh+this.hand+g.yaw,0);let E=this.dreh+this.hand+g.yaw,S=(T,w,P)=>{if(P.set(0,0,0),g.rz&&(P.x=.92*T*te(g.rz),P.y+=.92*T*(1-Math.cos(g.rz))),g.rx){P.y+=.92*T*(1-Math.cos(g.rx));let I=-.92*T*te(g.rx);P.z=I*Math.cos(E),P.x=I*te(E)}return P.y+=g.y*T,P};g.rz&&(u.rotation.z=g.rz),g.rx&&(u.rotation.x=g.rx);let R=u.scale.x,M=u.position.y;u.position.copy(S(R,0,new U)),u.position.y+=M;let b=this.fig.welt;b.makeRotationFromEuler(new yn(g.rx||0,E,g.rz||0,"YXZ")),b.setPosition(S(1,0,new U)),b.elements[13]+=n.hip&&this.boden||0}let d=this.fig.wind,m=this.uhr;d.set(.22*te(m*.7)+.12*te(m*1.9),0,.15*te(m*1.1+1)),this.fig.apply(n,e,this.look),this.anl.lauf(!!Ct[this.art].raum,e);let _=this.fig.b.Hat;if(_){let p=this.wob*.28*te(this.uhr*24);_.scale.set(1+p,1-p,1+p)}{let p=Ct[this.art].raum&&!f.nach&&Ct[this.art].raum(this.t).hand||0;if(p>0){let g=this.fig.welt,x=this.fig.b,v=E=>new U().copy(E.P).applyMatrix4(g).y,y=Math.min(v(x.HandL)-.045,v(x.HandR)-.045,v(x.FingersL)-.02,v(x.FingersR)-.02);this.boden=((this.boden||0)-y)*p}else this.boden=0;u.position.y+=this.boden*u.scale.x}this.ring.visible=this.schein.visible=this.s==="ganz"||this.s==="buehne",this.farbe.lerp(new be($x[this.art]||"#c9a4ff"),Math.min(1,e*5)),this.ringM.color.copy(this.farbe),this.scheinM.color.copy(this.farbe),this.ringM.opacity=this.scheinM.opacity=c,this.ring.scale.setScalar((1+.05*te(this.uhr*(this.art==="thinking"?9:this.art==="listening"?5:2)))*(.4+.6*c)),this.guete<2&&++this.nr%2===0?this.ren.shadowMap.needsUpdate=!0:this.guete===2&&this.nr++,this.ren.render(this.scene,this.cam)}};window.Lumi3D=wu;})();
