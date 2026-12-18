(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="180",eu=0,rl=1,tu=2,Ih=1,Fh=2,zn=3,ci=0,Ht=1,Bt=2,si=0,hr=1,al=2,sl=3,ol=4,nu=5,Ei=100,iu=101,ru=102,au=103,su=104,ou=200,cu=201,lu=202,hu=203,po=204,mo=205,fu=206,uu=207,du=208,pu=209,mu=210,gu=211,bu=212,vu=213,xu=214,go=0,bo=1,vo=2,pr=3,xo=4,_o=5,Mo=6,yo=7,ms=0,So=1,_u=2,oi=0,Mu=1,yu=2,Su=3,Nh=4,wu=5,Eu=6,Tu=7,Oh=300,mr=301,gr=302,is=303,wo=304,gs=306,Xn=1e3,Pi=1001,Eo=1002,$t=1003,Au=1004,va=1005,Qt=1006,Cs=1007,En=1008,Cn=1009,kh=1010,zh=1011,Qr=1012,Mc=1013,Fi=1014,Tn=1015,wr=1016,yc=1017,Sc=1018,$r=1020,Bh=35902,Hh=35899,Gh=1021,Vh=1022,xn=1023,ea=1026,ta=1027,wc=1028,Ec=1029,Wh=1030,Tc=1031,Ac=1033,Ya=33776,Ka=33777,Ja=33778,Za=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Po=36196,Lo=37492,Do=37496,Uo=37808,Io=37809,Fo=37810,No=37811,Oo=37812,ko=37813,zo=37814,Bo=37815,Ho=37816,Go=37817,Vo=37818,Wo=37819,Xo=37820,qo=37821,jo=36492,Yo=36494,Ko=36495,Jo=36283,Zo=36284,Qo=36285,$o=36286,Ru=3200,Cu=3201,bs=0,Pu=1,ii="",mt="srgb",br="srgb-linear",rs="linear",rt="srgb",Hi=7680,cl=519,Lu=512,Du=513,Uu=514,Xh=515,Iu=516,Fu=517,Nu=518,Ou=519,ec=35044,ll="300 es",An=2e3,as=2001;class Er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const Hr=Math.PI/180,na=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Rc(i,e){return(i%e+e)%e}function ku(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function Bu(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function Hu(i,e=1){return e-Math.abs(Rc(i,e*2)-e)}function Gu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xu(i,e){return i+Math.random()*(e-i)}function qu(i){return i*(.5-Math.random())}function ju(i){i!==void 0&&(hl=i);let e=hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yu(i){return i*Hr}function Ku(i){return i*na}function Ju(i){return(i&i-1)===0&&i!==0}function Zu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $u(i,e,t,n,r){const a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+n)/2),h=s((e+n)/2),f=a((e-n)/2),d=s((e-n)/2),m=a((n-e)/2),v=s((n-e)/2);switch(r){case"XYX":i.set(o*h,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Di={DEG2RAD:Hr,RAD2DEG:na,generateUUID:Rn,clamp:qe,euclideanModulo:Rc,mapLinear:ku,inverseLerp:zu,lerp:Gr,damp:Bu,pingpong:Hu,smoothstep:Gu,smootherstep:Vu,randInt:Wu,randFloat:Xu,randFloatSpread:qu,seededRandom:ju,degToRad:Yu,radToDeg:Ku,isPowerOfTwo:Ju,ceilPowerOfTwo:Zu,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:$u,normalize:tt,denormalize:gn};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3];const d=a[s+0],m=a[s+1],v=a[s+2],_=a[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(f!==_||c!==d||l!==m||h!==v){let g=1-o;const u=c*d+l*m+h*v+f*_,x=u>=0?1:-1,p=1-u*u;if(p>Number.EPSILON){const y=Math.sqrt(p),S=Math.atan2(y,u*x);g=Math.sin(g*S)/y,o=Math.sin(o*S)/y}const b=o*x;if(c=c*g+d*b,l=l*g+m*b,h=h*g+v*b,f=f*g+_*b,g===1-o){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=a[s],d=a[s+1],m=a[s+2],v=a[s+3];return e[t]=o*v+h*f+c*m-l*d,e[t+1]=c*v+h*d+l*f-o*m,e[t+2]=l*v+h*m+o*d-c*f,e[t+3]=h*v-o*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),f=o(a/2),d=c(n/2),m=c(r/2),v=c(a/2);switch(s){case"XYZ":this._x=d*h*f+l*m*v,this._y=l*m*f-d*h*v,this._z=l*h*v+d*m*f,this._w=l*h*f-d*m*v;break;case"YXZ":this._x=d*h*f+l*m*v,this._y=l*m*f-d*h*v,this._z=l*h*v-d*m*f,this._w=l*h*f+d*m*v;break;case"ZXY":this._x=d*h*f-l*m*v,this._y=l*m*f+d*h*v,this._z=l*h*v+d*m*f,this._w=l*h*f-d*m*v;break;case"ZYX":this._x=d*h*f-l*m*v,this._y=l*m*f+d*h*v,this._z=l*h*v-d*m*f,this._w=l*h*f+d*m*v;break;case"YZX":this._x=d*h*f+l*m*v,this._y=l*m*f+d*h*v,this._z=l*h*v-d*m*f,this._w=l*h*f-d*m*v;break;case"XZY":this._x=d*h*f-l*m*v,this._y=l*m*f-d*h*v,this._z=l*h*v+d*m*f,this._w=l*h*f+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(a-l)*m,this._z=(s-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(a-l)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(s-r)/m,this._x=(a+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-n*l,this._z=a*h+s*l+n*c-r*o,this._w=s*h-n*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*n),h=2*(o*t-a*r),f=2*(a*n-s*t);return this.x=t+c*l+s*f-o*h,this.y=n+c*h+o*l-a*f,this.z=r+c*f+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-n*c,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ps.copy(this).projectOnVector(e),this.sub(Ps)}reflect(e){return this.sub(Ps.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ps=new O,fl=new _n;class Ve{constructor(e,t,n,r,a,s,o,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,l)}set(e,t,n,r,a,s,o,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],v=n[8],_=r[0],g=r[3],u=r[6],x=r[1],p=r[4],b=r[7],y=r[2],S=r[5],C=r[8];return a[0]=s*_+o*x+c*y,a[3]=s*g+o*p+c*S,a[6]=s*u+o*b+c*C,a[1]=l*_+h*x+f*y,a[4]=l*g+h*p+f*S,a[7]=l*u+h*b+f*C,a[2]=d*_+m*x+v*y,a[5]=d*g+m*p+v*S,a[8]=d*u+m*b+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*a*h+n*o*c+r*a*l-r*s*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*s-o*l,d=o*c-h*a,m=l*a-s*c,v=t*f+n*d+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=f*_,e[1]=(r*l-h*n)*_,e[2]=(o*n-r*s)*_,e[3]=d*_,e[4]=(h*t-r*c)*_,e[5]=(r*a-o*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ls.makeScale(e,t)),this}rotate(e){return this.premultiply(Ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ls=new Ve;function qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){const i=ia("canvas");return i.style.display="block",i}const ul={};function ra(i){i in ul||(ul[i]=!0,console.warn(i))}function td(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const dl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===rt&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?rs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:e,whitePoint:n,transfer:rs,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),i}const Qe=nd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=ia("canvas")),Gi.width=e.width,Gi.height=e.height;const r=Gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Wn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rd=0;class Cc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ds(r[s].image)):a.push(Ds(r[s]))}else a=Ds(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ds(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ad=0;const Us=new O;class Lt extends Er{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=Pi,r=Pi,a=Qt,s=En,o=xn,c=Cn,l=Lt.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Rn(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Oh;Lt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],v=c[9],_=c[2],g=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const p=(l+1)/2,b=(m+1)/2,y=(u+1)/2,S=(h+d)/4,C=(f+_)/4,P=(v+g)/4;return p>b&&p>y?p<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(p),r=S/n,a=C/n):b>y?b<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),n=S/r,a=P/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=C/a,r=P/a),this.set(n,r,a,t),this}let x=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends Er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:n.depth},a=new Lt(r);this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends sd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class jh extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ln):ln.fromBufferAttribute(a,s),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),_a.subVectors(this.max,Cr),Vi.subVectors(e.a,Cr),Wi.subVectors(e.b,Cr),Xi.subVectors(e.c,Cr),Kn.subVectors(Wi,Vi),Jn.subVectors(Xi,Wi),mi.subVectors(Vi,Xi);let t=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!Is(t,Vi,Wi,Xi,_a)||(t=[1,0,0,0,1,0,0,0,1],!Is(t,Vi,Wi,Xi,_a))?!1:(Ma.crossVectors(Kn,Jn),t=[Ma.x,Ma.y,Ma.z],Is(t,Vi,Wi,Xi,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const In=[new O,new O,new O,new O,new O,new O,new O,new O],ln=new O,xa=new Ln,Vi=new O,Wi=new O,Xi=new O,Kn=new O,Jn=new O,mi=new O,Cr=new O,_a=new O,Ma=new O,gi=new O;function Is(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){gi.fromArray(i,a);const o=r.x*Math.abs(gi.x)+r.y*Math.abs(gi.y)+r.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const cd=new Ln,Pr=new O,Fs=new O;class fi{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cd.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Pr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Fs)),this.expandByPoint(Pr.copy(e.center).sub(Fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fn=new O,Ns=new O,ya=new O,Zn=new O,Os=new O,Sa=new O,ks=new O;class Pc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ns.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Ns);const a=e.distanceTo(t)*.5,s=-this.direction.dot(ya),o=Zn.dot(this.direction),c=-Zn.dot(ya),l=Zn.lengthSq(),h=Math.abs(1-s*s);let f,d,m,v;if(h>0)if(f=s*c-o,d=s*o-c,v=a*h,f>=0)if(d>=-v)if(d<=v){const _=1/h;f*=_,d*=_,m=f*(f+s*d+2*o)+d*(s*f+d+2*c)+l}else d=a,f=Math.max(0,-(s*d+o)),m=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(s*d+o)),m=-f*f+d*(d+2*c)+l;else d<=-v?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),m=-f*f+d*(d+2*c)+l):d<=v?(f=0,d=Math.min(Math.max(-a,-c),a),m=d*(d+2*c)+l):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),m=-f*f+d*(d+2*c)+l);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ns).addScaledVector(ya,d),m}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),r=Fn.dot(Fn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,r,a){Os.subVectors(t,e),Sa.subVectors(n,e),ks.crossVectors(Os,Sa);let s=this.direction.dot(ks),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Zn.subVectors(this.origin,e);const c=o*this.direction.dot(Sa.crossVectors(Zn,Sa));if(c<0)return null;const l=o*this.direction.dot(Os.cross(Zn));if(l<0||c+l>s)return null;const h=-o*Zn.dot(ks);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,r,a,s,o,c,l,h,f,d,m,v,_,g){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,l,h,f,d,m,v,_,g)}set(e,t,n,r,a,s,o,c,l,h,f,d,m,v,_,g){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=r,u[1]=a,u[5]=s,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=v,u[11]=_,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),a=1/qi.setFromMatrixColumn(e,1).length(),s=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const d=s*h,m=s*f,v=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+v*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=v+m*l,t[10]=s*c}else if(e.order==="YXZ"){const d=c*h,m=c*f,v=l*h,_=l*f;t[0]=d+_*o,t[4]=v*o-m,t[8]=s*l,t[1]=s*f,t[5]=s*h,t[9]=-o,t[2]=m*o-v,t[6]=_+d*o,t[10]=s*c}else if(e.order==="ZXY"){const d=c*h,m=c*f,v=l*h,_=l*f;t[0]=d-_*o,t[4]=-s*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=s*h,t[9]=_-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const d=s*h,m=s*f,v=o*h,_=o*f;t[0]=c*h,t[4]=v*l-m,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const d=s*c,m=s*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-d*f,t[8]=v*f+m,t[1]=f,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+v,t[10]=d-_*f}else if(e.order==="XZY"){const d=s*c,m=s*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+_,t[5]=s*h,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,hd)}lookAt(e,t,n){const r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(n,Kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(n,Kt)),Qn.normalize(),wa.crossVectors(Kt,Qn),r[0]=Qn.x,r[4]=wa.x,r[8]=Kt.x,r[1]=Qn.y,r[5]=wa.y,r[9]=Kt.y,r[2]=Qn.z,r[6]=wa.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],v=n[2],_=n[6],g=n[10],u=n[14],x=n[3],p=n[7],b=n[11],y=n[15],S=r[0],C=r[4],P=r[8],E=r[12],M=r[1],R=r[5],w=r[9],L=r[13],I=r[2],U=r[6],F=r[10],B=r[14],k=r[3],j=r[7],Z=r[11],ee=r[15];return a[0]=s*S+o*M+c*I+l*k,a[4]=s*C+o*R+c*U+l*j,a[8]=s*P+o*w+c*F+l*Z,a[12]=s*E+o*L+c*B+l*ee,a[1]=h*S+f*M+d*I+m*k,a[5]=h*C+f*R+d*U+m*j,a[9]=h*P+f*w+d*F+m*Z,a[13]=h*E+f*L+d*B+m*ee,a[2]=v*S+_*M+g*I+u*k,a[6]=v*C+_*R+g*U+u*j,a[10]=v*P+_*w+g*F+u*Z,a[14]=v*E+_*L+g*B+u*ee,a[3]=x*S+p*M+b*I+y*k,a[7]=x*C+p*R+b*U+y*j,a[11]=x*P+p*w+b*F+y*Z,a[15]=x*E+p*L+b*B+y*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],m=e[14],v=e[3],_=e[7],g=e[11],u=e[15];return v*(+a*c*f-r*l*f-a*o*d+n*l*d+r*o*m-n*c*m)+_*(+t*c*m-t*l*d+a*s*d-r*s*m+r*l*h-a*c*h)+g*(+t*l*f-t*o*m-a*s*f+n*s*m+a*o*h-n*l*h)+u*(-r*o*h-t*c*f+t*o*d+r*s*f-n*s*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],m=e[11],v=e[12],_=e[13],g=e[14],u=e[15],x=f*g*l-_*d*l+_*c*m-o*g*m-f*c*u+o*d*u,p=v*d*l-h*g*l-v*c*m+s*g*m+h*c*u-s*d*u,b=h*_*l-v*f*l+v*o*m-s*_*m-h*o*u+s*f*u,y=v*f*c-h*_*c-v*o*d+s*_*d+h*o*g-s*f*g,S=t*x+n*p+r*b+a*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/S;return e[0]=x*C,e[1]=(_*d*a-f*g*a-_*r*m+n*g*m+f*r*u-n*d*u)*C,e[2]=(o*g*a-_*c*a+_*r*l-n*g*l-o*r*u+n*c*u)*C,e[3]=(f*c*a-o*d*a-f*r*l+n*d*l+o*r*m-n*c*m)*C,e[4]=p*C,e[5]=(h*g*a-v*d*a+v*r*m-t*g*m-h*r*u+t*d*u)*C,e[6]=(v*c*a-s*g*a-v*r*l+t*g*l+s*r*u-t*c*u)*C,e[7]=(s*d*a-h*c*a+h*r*l-t*d*l-s*r*m+t*c*m)*C,e[8]=b*C,e[9]=(v*f*a-h*_*a-v*n*m+t*_*m+h*n*u-t*f*u)*C,e[10]=(s*_*a-v*o*a+v*n*l-t*_*l-s*n*u+t*o*u)*C,e[11]=(h*o*a-s*f*a-h*n*l+t*f*l+s*n*m-t*o*m)*C,e[12]=y*C,e[13]=(h*_*r-v*f*r+v*n*d-t*_*d-h*n*g+t*f*g)*C,e[14]=(v*o*r-s*_*r-v*n*c+t*_*c+s*n*g-t*o*g)*C,e[15]=(s*f*r-h*o*r+h*n*c-t*f*c-s*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,f=o+o,d=a*l,m=a*h,v=a*f,_=s*h,g=s*f,u=o*f,x=c*l,p=c*h,b=c*f,y=n.x,S=n.y,C=n.z;return r[0]=(1-(_+u))*y,r[1]=(m+b)*y,r[2]=(v-p)*y,r[3]=0,r[4]=(m-b)*S,r[5]=(1-(d+u))*S,r[6]=(g+x)*S,r[7]=0,r[8]=(v+p)*C,r[9]=(g-x)*C,r[10]=(1-(d+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let a=qi.set(r[0],r[1],r[2]).length();const s=qi.set(r[4],r[5],r[6]).length(),o=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],hn.copy(this);const l=1/a,h=1/s,f=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=f,hn.elements[9]*=f,hn.elements[10]*=f,t.setFromRotationMatrix(hn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=An,c=!1){const l=this.elements,h=2*a/(t-e),f=2*a/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r);let v,_;if(c)v=a/(s-a),_=s*a/(s-a);else if(o===An)v=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===as)v=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=An,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),m=-(n+r)/(n-r);let v,_;if(c)v=1/(s-a),_=s/(s-a);else if(o===An)v=-2/(s-a),_=-(s+a)/(s-a);else if(o===as)v=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const qi=new O,hn=new Ye,ld=new O(0,0,0),hd=new O(1,1,1),Qn=new O,wa=new O,Kt=new O,ml=new Ye,gl=new _n;class Ft{constructor(e=0,t=0,n=0,r=Ft.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ft.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fd=0;const bl=new O,ji=new _n,Nn=new Ye,Ea=new O,Lr=new O,ud=new O,dd=new _n,vl=new O(1,0,0),xl=new O(0,1,0),_l=new O(0,0,1),Ml={type:"added"},pd={type:"removed"},Yi={type:"childadded",child:null},zs={type:"childremoved",child:null};class St extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new O,t=new Ft,n=new _n,r=new O(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ve}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(xl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(xl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Lr,Ea,this.up):Nn.lookAt(Ea,Lr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),ji.setFromRotationMatrix(Nn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),zs.child=e,this.dispatchEvent(zs),zs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),f=s(e.shapes),d=s(e.skeletons),m=s(e.animations),v=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function s(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}St.DEFAULT_UP=new O(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new O,On=new O,Bs=new O,kn=new O,Ki=new O,Ji=new O,yl=new O,Hs=new O,Gs=new O,Vs=new O,Ws=new lt,Xs=new lt,qs=new lt;class bn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fn.subVectors(e,t),r.cross(fn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){fn.subVectors(r,t),On.subVectors(n,t),Bs.subVectors(e,t);const s=fn.dot(fn),o=fn.dot(On),c=fn.dot(Bs),l=On.dot(On),h=On.dot(Bs),f=s*l-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,m=(l*c-o*h)*d,v=(s*h-o*c)*d;return a.set(1-m-v,v,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,r,a,s,o,c){return this.getBarycoord(e,t,n,r,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,kn.x),c.addScaledVector(s,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,r,a,s){return Ws.setScalar(0),Xs.setScalar(0),qs.setScalar(0),Ws.fromBufferAttribute(e,t),Xs.fromBufferAttribute(e,n),qs.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ws,a.x),s.addScaledVector(Xs,a.y),s.addScaledVector(qs,a.z),s}static isFrontFacing(e,t,n,r){return fn.subVectors(n,t),On.subVectors(e,t),fn.cross(On).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),fn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;Ki.subVectors(r,n),Ji.subVectors(a,n),Hs.subVectors(e,n);const c=Ki.dot(Hs),l=Ji.dot(Hs);if(c<=0&&l<=0)return t.copy(n);Gs.subVectors(e,r);const h=Ki.dot(Gs),f=Ji.dot(Gs);if(h>=0&&f<=h)return t.copy(r);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(Ki,s);Vs.subVectors(e,a);const m=Ki.dot(Vs),v=Ji.dot(Vs);if(v>=0&&m<=v)return t.copy(a);const _=m*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ji,o);const g=h*v-m*f;if(g<=0&&f-h>=0&&m-v>=0)return yl.subVectors(a,r),o=(f-h)/(f-h+(m-v)),t.copy(r).addScaledVector(yl,o);const u=1/(g+_+d);return s=_*u,o=d*u,t.copy(n).addScaledVector(Ki,s).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function js(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Rc(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=js(s,a,e+1/3),this.g=js(s,a,e),this.b=js(s,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Qe.workingToColorSpace(It.copy(this),e),Math.round(qe(It.r*255,0,255))*65536+Math.round(qe(It.g*255,0,255))*256+Math.round(qe(It.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(It.copy(this),t);const n=It.r,r=It.g,a=It.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let c,l;const h=(o+s)/2;if(o===s)c=0,l=0;else{const f=s-o;switch(l=h<=.5?f/(s+o):f/(2-s-o),s){case n:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-n)/f+2;break;case a:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=mt){Qe.workingToColorSpace(It.copy(this),e);const t=It.r,n=It.g,r=It.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Ta);const n=Gr($n.h,Ta.h,t),r=Gr($n.s,Ta.s,t),a=Gr($n.l,Ta.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new De;De.NAMES=Kh;let md=0;class Yn extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=hr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xt extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new O,Aa=new he;let gd=0;class wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array),a=tt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}}class Jh extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zh extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bd=0;const nn=new Ye,Ys=new St,Zi=new O,Jt=new Ln,Dr=new Ln,Ct=new O;class vt extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?Zh:Jh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ve().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Ys.lookAt(e),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Jt.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Jt.min,Dr.min),Jt.expandByPoint(Ct),Ct.addVectors(Jt.max,Dr.max),Jt.expandByPoint(Ct)):(Jt.expandByPoint(Dr.min),Jt.expandByPoint(Dr.max))}Jt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Ct.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Ct));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),Ct.add(Zi)),r=Math.max(r,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new O,c[P]=new O;const l=new O,h=new O,f=new O,d=new he,m=new he,v=new he,_=new O,g=new O;function u(P,E,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),d.fromBufferAttribute(a,P),m.fromBufferAttribute(a,E),v.fromBufferAttribute(a,M),h.sub(l),f.sub(l),m.sub(d),v.sub(d);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(R),o[P].add(_),o[E].add(_),o[M].add(_),c[P].add(g),c[E].add(g),c[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,E=x.length;P<E;++P){const M=x[P],R=M.start,w=M.count;for(let L=R,I=R+w;L<I;L+=3)u(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const p=new O,b=new O,y=new O,S=new O;function C(P){y.fromBufferAttribute(r,P),S.copy(y);const E=o[P];p.copy(E),p.sub(y.multiplyScalar(y.dot(E))).normalize(),b.crossVectors(S,E);const R=b.dot(c[P])<0?-1:1;s.setXYZW(P,p.x,p.y,p.z,R)}for(let P=0,E=x.length;P<E;++P){const M=x[P],R=M.start,w=M.count;for(let L=R,I=R+w;L<I;L+=3)C(e.getX(L+0)),C(e.getX(L+1)),C(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const r=new O,a=new O,s=new O,o=new O,c=new O,l=new O,h=new O,f=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){const v=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),h.subVectors(s,a),f.subVectors(r,a),h.cross(f),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),f.subVectors(r,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h);let m=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let u=0;u<h;u++)d[v++]=l[m++]}return new wt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,f=l.length;h<f;h++){const d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],f=a[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,h=s.length;l<h;l++){const f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sl=new Ye,bi=new Pc,Ra=new fi,wl=new O,Ca=new O,Pa=new O,La=new O,Ks=new O,Da=new O,El=new O,Ua=new O;class Je extends St{constructor(e=new vt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Da.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],f=a[c];h!==0&&(Ks.fromBufferAttribute(f,e),s?Da.addScaledVector(Ks,h):Da.addScaledVector(Ks.sub(t),h))}t.add(Da)}return t}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(a),bi.copy(e.ray).recast(e.near),!(Ra.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ra,wl)===null||bi.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Sl.copy(a).invert(),bi.copy(e.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,_=d.length;v<_;v++){const g=d[v],u=s[g.materialIndex],x=Math.max(g.start,m.start),p=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=x,y=p;b<y;b+=3){const S=o.getX(b),C=o.getX(b+1),P=o.getX(b+2);r=Ia(this,u,e,n,l,h,f,S,C,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=v,u=_;g<u;g+=3){const x=o.getX(g),p=o.getX(g+1),b=o.getX(g+2);r=Ia(this,s,e,n,l,h,f,x,p,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let v=0,_=d.length;v<_;v++){const g=d[v],u=s[g.materialIndex],x=Math.max(g.start,m.start),p=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=x,y=p;b<y;b+=3){const S=b,C=b+1,P=b+2;r=Ia(this,u,e,n,l,h,f,S,C,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=v,u=_;g<u;g+=3){const x=g,p=g+1,b=g+2;r=Ia(this,s,e,n,l,h,f,x,p,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function vd(i,e,t,n,r,a,s,o){let c;if(e.side===Ht?c=n.intersectTriangle(s,a,r,!0,o):c=n.intersectTriangle(r,a,s,e.side===ci,o),c===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ua);return l<t.near||l>t.far?null:{distance:l,point:Ua.clone(),object:i}}function Ia(i,e,t,n,r,a,s,o,c,l){i.getVertexPosition(o,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,La);const h=vd(i,e,t,n,Ca,Pa,La,El);if(h){const f=new O;bn.getBarycoord(El,Ca,Pa,La,f),r&&(h.uv=bn.getInterpolatedAttribute(r,o,c,l,f,new he)),a&&(h.uv1=bn.getInterpolatedAttribute(a,o,c,l,f,new he)),s&&(h.normal=bn.getInterpolatedAttribute(s,o,c,l,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new O,materialIndex:0};bn.getNormal(Ca,Pa,La,d.normal),h.face=d,h.barycoord=f}return h}class Pn extends vt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],h=[],f=[];let d=0,m=0;v("z","y","x",-1,-1,n,t,e,s,a,0),v("z","y","x",1,-1,n,t,-e,s,a,1),v("x","z","y",1,1,e,n,t,r,s,2),v("x","z","y",1,-1,e,n,-t,r,s,3),v("x","y","z",1,-1,e,t,n,r,a,4),v("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function v(_,g,u,x,p,b,y,S,C,P,E){const M=b/C,R=y/P,w=b/2,L=y/2,I=S/2,U=C+1,F=P+1;let B=0,k=0;const j=new O;for(let Z=0;Z<F;Z++){const ee=Z*R-L;for(let le=0;le<U;le++){const me=le*M-w;j[_]=me*x,j[g]=ee*p,j[u]=I,l.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[u]=S>0?1:-1,h.push(j.x,j.y,j.z),f.push(le/C),f.push(1-Z/P),B+=1}}for(let Z=0;Z<P;Z++)for(let ee=0;ee<C;ee++){const le=d+ee+U*Z,me=d+ee+U*(Z+1),Ue=d+(ee+1)+U*(Z+1),Re=d+(ee+1)+U*Z;c.push(le,me,Re),c.push(me,Ue,Re),k+=6}o.addGroup(m,k,E),m+=k,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zt(i){const e={};for(let t=0;t<i.length;t++){const n=vr(i[t]);for(const r in n)e[r]=n[r]}return e}function xd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const $h={clone:vr,merge:zt};var _d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qt extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ef extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new O,Tl=new he,Al=new he;class Vt extends ef{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,Al),t.subVectors(Al,Tl)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*n/l,r*=s.width/c,n*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,$i=1;class yd extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vt(Qi,$i,e,t);r.layers=this.layers,this.add(r);const a=new Vt(Qi,$i,e,t);a.layers=this.layers,this.add(a);const s=new Vt(Qi,$i,e,t);s.layers=this.layers,this.add(s);const o=new Vt(Qi,$i,e,t);o.layers=this.layers,this.add(o);const c=new Vt(Qi,$i,e,t);c.layers=this.layers,this.add(c);const l=new Vt(Qi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class tf extends Lt{constructor(e=[],t=mr,n,r,a,s,o,c,l,h){super(e,t,n,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sd extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),a=new qt({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:si});a.uniforms.tEquirect.value=t;const s=new Je(r,a),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Qt),new yd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}class Nr extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wd={type:"move"};class Js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),u=this._getHandJoint(l,_);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&d>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Lc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Lc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ha extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ed{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new O;class Ti{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),r=tt(r,this.array),a=tt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ti(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vs extends Lt{constructor(e=null,t=1,n=1,r,a,s,o,c,l=$t,h=$t,f,d){super(null,s,o,c,l,h,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new Ye,Cl=new Ye,Fa=[],Pl=new Ln,Td=new Ye,Ur=new Je,Ir=new fi;class tc extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Td)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Pl.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Ir.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,er),Cl.multiplyMatrices(n,er),Ur.matrixWorld=Cl,Ur.raycast(e,Fa);for(let s=0,o=Fa.length;s<o;s++){const c=Fa[s];c.instanceId=a,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,wc,Tn));const a=this.morphTexture.source.data.data;let s=0;for(let l=0;l<n.length;l++)s+=n[l];const o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zs=new O,Ad=new O,Rd=new Ve;class ni{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Zs.subVectors(n,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rd.getNormalMatrix(e),r=this.coplanarPoint(Zs).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new fi,Cd=new he(.5,.5),Na=new O;class Dc{constructor(e=new ni,t=new ni,n=new ni,r=new ni,a=new ni,s=new ni){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],f=a[5],d=a[6],m=a[7],v=a[8],_=a[9],g=a[10],u=a[11],x=a[12],p=a[13],b=a[14],y=a[15];if(r[0].setComponents(l-s,m-h,u-v,y-x).normalize(),r[1].setComponents(l+s,m+h,u+v,y+x).normalize(),r[2].setComponents(l+o,m+f,u+_,y+p).normalize(),r[3].setComponents(l-o,m-f,u-_,y-p).normalize(),n)r[4].setComponents(c,d,g,b).normalize(),r[5].setComponents(l-c,m-d,u-g,y-b).normalize();else if(r[4].setComponents(l-c,m-d,u-g,y-b).normalize(),t===An)r[5].setComponents(l+c,m+d,u+g,y+b).normalize();else if(t===as)r[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const t=Cd.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nf extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ss=new O,os=new O,Ll=new Ye,Fr=new Pc,Oa=new fi,Qs=new O,Dl=new O;class rf extends St{constructor(e=new vt,t=new nf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ss.fromBufferAttribute(t,r-1),os.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ss.distanceTo(os);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=a,e.ray.intersectsSphere(Oa)===!1)return;Ll.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(Ll);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const m=Math.max(0,s.start),v=Math.min(h.count,s.start+s.count);for(let _=m,g=v-1;_<g;_+=l){const u=h.getX(_),x=h.getX(_+1),p=ka(this,e,Fr,c,u,x,_);p&&t.push(p)}if(this.isLineLoop){const _=h.getX(v-1),g=h.getX(m),u=ka(this,e,Fr,c,_,g,v-1);u&&t.push(u)}}else{const m=Math.max(0,s.start),v=Math.min(d.count,s.start+s.count);for(let _=m,g=v-1;_<g;_+=l){const u=ka(this,e,Fr,c,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){const _=ka(this,e,Fr,c,v-1,m,v-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ka(i,e,t,n,r,a,s){const o=i.geometry.attributes.position;if(ss.fromBufferAttribute(o,r),os.fromBufferAttribute(o,a),t.distanceSqToSegment(ss,os,Qs,Dl)>n)return;Qs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Qs);if(!(l<e.near||l>e.far))return{distance:l,point:Dl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ul=new O,Il=new O;class Pd extends rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Ul.fromBufferAttribute(t,r),Il.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ul.distanceTo(Il);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ld extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fl=new Ye,nc=new Pc,za=new fi,Ba=new O;class af extends St{constructor(e=new vt,t=new Ld){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=a,e.ray.intersectsSphere(za)===!1)return;Fl.copy(r).invert(),nc.copy(e.ray).applyMatrix4(Fl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,s.start),m=Math.min(l.count,s.start+s.count);for(let v=d,_=m;v<_;v++){const g=l.getX(v);Ba.fromBufferAttribute(f,g),Nl(Ba,g,c,r,e,t,this)}}else{const d=Math.max(0,s.start),m=Math.min(f.count,s.start+s.count);for(let v=d,_=m;v<_;v++)Ba.fromBufferAttribute(f,v),Nl(Ba,v,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Nl(i,e,t,n,r,a,s){const o=nc.distanceSqToPoint(i);if(o<t){const c=new O;nc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class ui extends Lt{constructor(e,t,n,r,a,s,o,c,l){super(e,t,n,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sf extends Lt{constructor(e,t,n=Fi,r,a,s,o=$t,c=$t,l,h=ea,f=1){if(h!==ea&&h!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,a,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class of extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hi extends vt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),a=Math.floor(a);const h=[],f=[],d=[],m=[];let v=0;const _=[],g=n/2;let u=0;x(),s===!1&&(e>0&&p(!0),t>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(m,2));function x(){const b=new O,y=new O;let S=0;const C=(t-e)/n;for(let P=0;P<=a;P++){const E=[],M=P/a,R=M*(t-e)+e;for(let w=0;w<=r;w++){const L=w/r,I=L*c+o,U=Math.sin(I),F=Math.cos(I);y.x=R*U,y.y=-M*n+g,y.z=R*F,f.push(y.x,y.y,y.z),b.set(U,C,F).normalize(),d.push(b.x,b.y,b.z),m.push(L,1-M),E.push(v++)}_.push(E)}for(let P=0;P<r;P++)for(let E=0;E<a;E++){const M=_[E][P],R=_[E+1][P],w=_[E+1][P+1],L=_[E][P+1];(e>0||E!==0)&&(h.push(M,R,L),S+=3),(t>0||E!==a-1)&&(h.push(R,w,L),S+=3)}l.addGroup(u,S,0),u+=S}function p(b){const y=v,S=new he,C=new O;let P=0;const E=b===!0?e:t,M=b===!0?1:-1;for(let w=1;w<=r;w++)f.push(0,g*M,0),d.push(0,M,0),m.push(.5,.5),v++;const R=v;for(let w=0;w<=r;w++){const I=w/r*c+o,U=Math.cos(I),F=Math.sin(I);C.x=E*F,C.y=g*M,C.z=E*U,f.push(C.x,C.y,C.z),d.push(0,M,0),S.x=U*.5+.5,S.y=F*.5*M+.5,m.push(S.x,S.y),v++}for(let w=0;w<r;w++){const L=y+w,I=R+w;b===!0?h.push(I,I+1,L):h.push(I+1,I,L),P+=3}l.addGroup(u,P,b===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const a=[],s=[];o(r),l(n),h(),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(a.slice(),3)),this.setAttribute("uv",new $e(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const p=new O,b=new O,y=new O;for(let S=0;S<t.length;S+=3)m(t[S+0],p),m(t[S+1],b),m(t[S+2],y),c(p,b,y,x)}function c(x,p,b,y){const S=y+1,C=[];for(let P=0;P<=S;P++){C[P]=[];const E=x.clone().lerp(b,P/S),M=p.clone().lerp(b,P/S),R=S-P;for(let w=0;w<=R;w++)w===0&&P===S?C[P][w]=E:C[P][w]=E.clone().lerp(M,w/R)}for(let P=0;P<S;P++)for(let E=0;E<2*(S-P)-1;E++){const M=Math.floor(E/2);E%2===0?(d(C[P][M+1]),d(C[P+1][M]),d(C[P][M])):(d(C[P][M+1]),d(C[P+1][M+1]),d(C[P+1][M]))}}function l(x){const p=new O;for(let b=0;b<a.length;b+=3)p.x=a[b+0],p.y=a[b+1],p.z=a[b+2],p.normalize().multiplyScalar(x),a[b+0]=p.x,a[b+1]=p.y,a[b+2]=p.z}function h(){const x=new O;for(let p=0;p<a.length;p+=3){x.x=a[p+0],x.y=a[p+1],x.z=a[p+2];const b=g(x)/2/Math.PI+.5,y=u(x)/Math.PI+.5;s.push(b,1-y)}v(),f()}function f(){for(let x=0;x<s.length;x+=6){const p=s[x+0],b=s[x+2],y=s[x+4],S=Math.max(p,b,y),C=Math.min(p,b,y);S>.9&&C<.1&&(p<.2&&(s[x+0]+=1),b<.2&&(s[x+2]+=1),y<.2&&(s[x+4]+=1))}}function d(x){a.push(x.x,x.y,x.z)}function m(x,p){const b=x*3;p.x=e[b+0],p.y=e[b+1],p.z=e[b+2]}function v(){const x=new O,p=new O,b=new O,y=new O,S=new he,C=new he,P=new he;for(let E=0,M=0;E<a.length;E+=9,M+=6){x.set(a[E+0],a[E+1],a[E+2]),p.set(a[E+3],a[E+4],a[E+5]),b.set(a[E+6],a[E+7],a[E+8]),S.set(s[M+0],s[M+1]),C.set(s[M+2],s[M+3]),P.set(s[M+4],s[M+5]),y.copy(x).add(p).add(b).divideScalar(3);const R=g(y);_(S,M+0,x,R),_(C,M+2,p,R),_(P,M+4,b,R)}}function _(x,p,b,y){y<0&&x.x===1&&(s[p]=x.x-1),b.x===0&&b.z===0&&(s[p]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.details)}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===s)return r/(a-1);const h=n[r],d=n[r+1]-h,m=(s-h)/d;return(r+m)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new he:new O);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,r=[],a=[],s=[],o=new O,c=new Ye;for(let m=0;m<=e;m++){const v=m/e;r[m]=this.getTangentAt(v,new O)}a[0]=new O,s[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(qe(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(o,v))}s[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(qe(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let v=1;v<=e;v++)a[v].applyMatrix4(c.makeRotationAxis(r[v],m*v)),s[v].crossVectors(r[v],a[v])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ic extends Dn{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){const n=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dd extends Ic{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fc(){let i=0,e=0,t=0,n=0;function r(a,s,o,c){i=a,e=o,t=-3*a+3*s-2*o-c,n=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,f){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,m=(o-s)/h-(c-s)/(h+f)+(c-o)/f;d*=h,m*=h,r(s,o,d,m)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const Ha=new O,$s=new Fc,eo=new Fc,to=new Fc;class Nc extends Dn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%a]:(Ha.subVectors(r[0],r[1]).add(r[0]),l=Ha);const f=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(Ha.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),$s.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,v,_,g),eo.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,v,_,g),to.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,v,_,g)}else this.curveType==="catmullrom"&&($s.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),eo.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),to.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set($s.calc(c),eo.calc(c),to.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ol(i,e,t,n,r){const a=(n-e)*.5,s=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+a+s)*c+(-3*t+3*n-2*a-s)*o+a*i+t}function Ud(i,e){const t=1-i;return t*t*e}function Id(i,e){return 2*(1-i)*i*e}function Fd(i,e){return i*i*e}function Vr(i,e,t,n){return Ud(i,e)+Id(i,t)+Fd(i,n)}function Nd(i,e){const t=1-i;return t*t*t*e}function Od(i,e){const t=1-i;return 3*t*t*i*e}function kd(i,e){return 3*(1-i)*i*i*e}function zd(i,e){return i*i*i*e}function Wr(i,e,t,n,r){return Nd(i,e)+Od(i,t)+kd(i,n)+zd(i,r)}class cf extends Dn{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Wr(e,r.x,a.x,s.x,o.x),Wr(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bd extends Dn{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Wr(e,r.x,a.x,s.x,o.x),Wr(e,r.y,a.y,s.y,o.y),Wr(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lf extends Dn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends Dn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hf extends Dn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Vr(e,r.x,a.x,s.x),Vr(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends Dn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Vr(e,r.x,a.x,s.x),Vr(e,r.y,a.y,s.y),Vr(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uf extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return n.set(Ol(o,c.x,l.x,h.x,f.x),Ol(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}}var ic=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:Nc,CubicBezierCurve:cf,CubicBezierCurve3:Bd,EllipseCurve:Ic,LineCurve:lf,LineCurve3:Hd,QuadraticBezierCurve:hf,QuadraticBezierCurve3:ff,SplineCurve:uf});class Gd extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const s=r[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ic[r.type]().fromJSON(r))}return this}}class rc extends Gd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new lf(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const a=new hf(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){const o=new cf(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new uf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,a,s,o,c),this}absellipse(e,t,n,r,a,s,o,c){const l=new Ic(e,t,n,r,a,s,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fa extends rc{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new rc().fromJSON(r))}return this}}function Vd(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let a=df(i,0,r,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(n&&(a=Yd(i,e,a,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<r;d+=t){const m=i[d],v=i[d+1];m<o&&(o=m),v<c&&(c=v),m>h&&(h=m),v>f&&(f=v)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return aa(a,s,t,o,c,l,0),s}function df(i,e,t,n,r){let a;if(r===ap(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=kl(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=kl(s/n|0,i[s],i[s+1],a);return a&&xr(a,a.next)&&(oa(a),a=a.next),a}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xr(t,t.next)||gt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function aa(i,e,t,n,r,a,s){if(!i)return;!s&&a&&$d(i,n,r,a);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(a?Xd(i,n,r,a):Wd(i)){e.push(c.i,i.i,l.i),oa(i),i=l.next,o=l.next;continue}if(i=l,i===o){s?s===1?(i=qd(Ni(i),e),aa(i,e,t,n,r,a,2)):s===2&&jd(i,e,t,n,r,a):aa(Ni(i),e,t,n,r,a,1);break}}}function Wd(i){const e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;const r=e.x,a=t.x,s=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,a,s),f=Math.min(o,c,l),d=Math.max(r,a,s),m=Math.max(o,c,l);let v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=f&&v.y<=m&&Or(r,o,a,c,s,l,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Xd(i,e,t,n){const r=i.prev,a=i,s=i.next;if(gt(r,a,s)>=0)return!1;const o=r.x,c=a.x,l=s.x,h=r.y,f=a.y,d=s.y,m=Math.min(o,c,l),v=Math.min(h,f,d),_=Math.max(o,c,l),g=Math.max(h,f,d),u=ac(m,v,e,t,n),x=ac(_,g,e,t,n);let p=i.prevZ,b=i.nextZ;for(;p&&p.z>=u&&b&&b.z<=x;){if(p.x>=m&&p.x<=_&&p.y>=v&&p.y<=g&&p!==r&&p!==s&&Or(o,h,c,f,l,d,p.x,p.y)&&gt(p.prev,p,p.next)>=0||(p=p.prevZ,b.x>=m&&b.x<=_&&b.y>=v&&b.y<=g&&b!==r&&b!==s&&Or(o,h,c,f,l,d,b.x,b.y)&&gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;p&&p.z>=u;){if(p.x>=m&&p.x<=_&&p.y>=v&&p.y<=g&&p!==r&&p!==s&&Or(o,h,c,f,l,d,p.x,p.y)&&gt(p.prev,p,p.next)>=0)return!1;p=p.prevZ}for(;b&&b.z<=x;){if(b.x>=m&&b.x<=_&&b.y>=v&&b.y<=g&&b!==r&&b!==s&&Or(o,h,c,f,l,d,b.x,b.y)&&gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qd(i,e){let t=i;do{const n=t.prev,r=t.next.next;!xr(n,r)&&mf(n,t,t.next,r)&&sa(n,r)&&sa(r,n)&&(e.push(n.i,t.i,r.i),oa(t),oa(t.next),t=i=r),t=t.next}while(t!==i);return Ni(t)}function jd(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&np(s,o)){let c=gf(s,o);s=Ni(s,s.next),c=Ni(c,c.next),aa(s,e,t,n,r,a,0),aa(c,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function Yd(i,e,t,n){const r=[];for(let a=0,s=e.length;a<s;a++){const o=e[a]*n,c=a<s-1?e[a+1]*n:i.length,l=df(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(tp(l))}r.sort(Kd);for(let a=0;a<r.length;a++)t=Jd(r[a],t);return t}function Kd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Jd(i,e){const t=Zd(i,e);if(!t)return e;const n=gf(t,i);return Ni(n,n.next),Ni(t,t.next)}function Zd(i,e){let t=e;const n=i.x,r=i.y;let a=-1/0,s;if(xr(i,t))return t;do{if(xr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>a&&(a=f,s=t.x<t.next.x?t:t.next,f===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0;t=s;do{if(n>=t.x&&t.x>=c&&n!==t.x&&pf(r<l?n:a,r,c,l,r<l?a:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);sa(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&Qd(s,t)))&&(s=t,h=f)}t=t.next}while(t!==o);return s}function Qd(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function $d(i,e,t,n){let r=i;do r.z===0&&(r.z=ac(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ep(r)}function ep(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,c--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pf(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Or(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&pf(i,e,t,n,r,a,s,o)}function np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ip(i,e)&&(sa(i,e)&&sa(e,i)&&rp(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||xr(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xr(i,e){return i.x===e.x&&i.y===e.y}function mf(i,e,t,n){const r=Va(gt(i,e,t)),a=Va(gt(i,e,n)),s=Va(gt(t,n,i)),o=Va(gt(t,n,e));return!!(r!==a&&s!==o||r===0&&Ga(i,t,e)||a===0&&Ga(i,n,e)||s===0&&Ga(t,i,n)||o===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Va(i){return i>0?1:i<0?-1:0}function ip(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sa(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function rp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gf(i,e){const t=sc(i.i,i.x,i.y),n=sc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function kl(i,e,t,n){const r=sc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ap(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}class sp{static triangulate(e,t,n=2){return Vd(e,t,n)}}class Xr{static area(e){const t=e.length;let n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return Xr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],a=[];zl(e),Bl(n,e);let s=e.length;t.forEach(zl);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Bl(n,t[c]);const o=sp.triangulate(n,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function zl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Oc extends Uc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oc(e.radius,e.detail)}}class Et extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,f=e/o,d=t/c,m=[],v=[],_=[],g=[];for(let u=0;u<h;u++){const x=u*d-s;for(let p=0;p<l;p++){const b=p*f-a;v.push(b,-x,0),_.push(0,0,1),g.push(p/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<o;x++){const p=x+l*u,b=x+l*(u+1),y=x+1+l*(u+1),S=x+1+l*u;m.push(p,b,S),m.push(b,y,S)}this.setIndex(m),this.setAttribute("position",new $e(v,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tr extends vt{constructor(e=new fa([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],a=[],s=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(s,2));function l(h){const f=r.length/3,d=h.extractPoints(t);let m=d.shape;const v=d.holes;Xr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,u=v.length;g<u;g++){const x=v[g];Xr.isClockWise(x)===!0&&(v[g]=x.reverse())}const _=Xr.triangulateShape(m,v);for(let g=0,u=v.length;g<u;g++){const x=v[g];m=m.concat(x)}for(let g=0,u=m.length;g<u;g++){const x=m[g];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let g=0,u=_.length;g<u;g++){const x=_[g],p=x[0]+f,b=x[1]+f,y=x[2]+f;n.push(p,b,y),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return op(t,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const s=t[e.shapes[r]];n.push(s)}return new Tr(n,e.curveSegments)}}function op(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class kc extends vt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(s+o,Math.PI);let l=0;const h=[],f=new O,d=new O,m=[],v=[],_=[],g=[];for(let u=0;u<=n;u++){const x=[],p=u/n;let b=0;u===0&&s===0?b=.5/t:u===n&&c===Math.PI&&(b=-.5/t);for(let y=0;y<=t;y++){const S=y/t;f.x=-e*Math.cos(r+S*a)*Math.sin(s+p*o),f.y=e*Math.cos(s+p*o),f.z=e*Math.sin(r+S*a)*Math.sin(s+p*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(S+b,1-p),x.push(l++)}h.push(x)}for(let u=0;u<n;u++)for(let x=0;x<t;x++){const p=h[u][x+1],b=h[u][x],y=h[u+1][x],S=h[u+1][x+1];(u!==0||s>0)&&m.push(p,b,S),(u!==n-1||c<Math.PI)&&m.push(b,y,S)}this.setIndex(m),this.setAttribute("position",new $e(v,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zc extends vt{constructor(e=new ff(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};const s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new O,c=new O,l=new he;let h=new O;const f=[],d=[],m=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(m,2));function _(){for(let p=0;p<t;p++)g(p);g(a===!1?t:0),x(),u()}function g(p){h=e.getPointAt(p/t,h);const b=s.normals[p],y=s.binormals[p];for(let S=0;S<=r;S++){const C=S/r*Math.PI*2,P=Math.sin(C),E=-Math.cos(C);c.x=E*b.x+P*y.x,c.y=E*b.y+P*y.y,c.z=E*b.z+P*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function u(){for(let p=1;p<=t;p++)for(let b=1;b<=r;b++){const y=(r+1)*(p-1)+(b-1),S=(r+1)*p+(b-1),C=(r+1)*p+b,P=(r+1)*(p-1)+b;v.push(y,S,P),v.push(S,C,P)}}function x(){for(let p=0;p<=t;p++)for(let b=0;b<=r;b++)l.x=p/t,l.y=b/r,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new zc(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bc extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wa extends Yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qr extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cp extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lp extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const no={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hp{constructor(e,t,n){const r=this;let a=!1,s=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fp=new hp;class Hc{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";const tr=new WeakMap;class up extends Hc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=no.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=tr.get(s);f===void 0&&(f=[],tr.set(s,f)),f.push({onLoad:t,onError:r})}return s}const o=ia("img");function c(){h(),t&&t(this);const f=tr.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onLoad&&m.onLoad(this)}tr.delete(this),a.manager.itemEnd(e)}function l(f){h(),r&&r(f),no.remove(`image:${e}`);const d=tr.get(this)||[];for(let m=0;m<d.length;m++){const v=d[m];v.onError&&v.onError(f)}tr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class Gc extends Hc{constructor(e){super(e)}load(e,t,n,r){const a=new Lt,s=new up(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}}class bf extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ua extends bf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const io=new Ye,Hl=new O,Gl=new O;class dp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dc,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hl),Gl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gl),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vf extends ef{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pp extends dp{constructor(){super(new vf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class da extends bf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new pp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mp extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Vl(i,e,t,n){const r=gp(n);switch(t){case Gh:return i*e;case wc:return i*e/r.components*r.byteLength;case Ec:return i*e/r.components*r.byteLength;case Wh:return i*e*2/r.components*r.byteLength;case Tc:return i*e*2/r.components*r.byteLength;case Vh:return i*e*3/r.components*r.byteLength;case xn:return i*e*4/r.components*r.byteLength;case Ac:return i*e*4/r.components*r.byteLength;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Co:return Math.max(i,16)*Math.max(e,8)/4;case To:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Yo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(i){switch(i){case Cn:case kh:return{byteLength:1,components:1};case Qr:case zh:case wr:return{byteLength:2,components:1};case yc:case Sc:return{byteLength:2,components:4};case Fi:case Mc:case Tn:return{byteLength:4,components:1};case Bh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xf(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function bp(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<f.length;m++){const v=f[d],_=f[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){const _=f[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hp=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,n0=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,F0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,k0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z0=`#define PHONG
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
}`,B0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,H0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,V0=`#define TOON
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
}`,W0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Y0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:yp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Np,color_fragment:Op,color_pars_fragment:kp,color_pars_vertex:zp,color_vertex:Bp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:jp,colorspace_fragment:Yp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Qp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:hm,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:sm,lights_lambert_fragment:om,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:fm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:bm,lights_fragment_maps:vm,lights_fragment_end:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Im,normal_fragment_begin:Fm,normal_fragment_maps:Nm,normal_pars_fragment:Om,normal_pars_vertex:km,normal_vertex:zm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:jm,project_vertex:Ym,dithering_fragment:Km,dithering_pars_fragment:Jm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:e0,shadowmap_vertex:t0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:s0,specularmap_fragment:o0,specularmap_pars_fragment:c0,tonemapping_fragment:l0,tonemapping_pars_fragment:h0,transmission_fragment:f0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:b0,background_frag:v0,backgroundCube_vert:x0,backgroundCube_frag:_0,cube_vert:M0,cube_frag:y0,depth_vert:S0,depth_frag:w0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:I0,meshmatcap_vert:F0,meshmatcap_frag:N0,meshnormal_vert:O0,meshnormal_frag:k0,meshphong_vert:z0,meshphong_frag:B0,meshphysical_vert:H0,meshphysical_frag:G0,meshtoon_vert:V0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:j0,shadow_frag:Y0,sprite_vert:K0,sprite_frag:J0},ce={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wn={basic:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new De(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:zt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:zt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new De(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:zt([ce.points,ce.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:zt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:zt([ce.common,ce.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:zt([ce.sprite,ce.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:zt([ce.common,ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:zt([ce.lights,ce.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};wn.physical={uniforms:zt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Xa={r:0,b:0,g:0},xi=new Ft,Z0=new Ye;function Q0(i,e,t,n,r,a,s){const o=new De(0);let c=a===!0?0:1,l,h,f=null,d=0,m=null;function v(p){let b=p.isScene===!0?p.background:null;return b&&b.isTexture&&(b=(p.backgroundBlurriness>0?t:e).get(b)),b}function _(p){let b=!1;const y=v(p);y===null?u(o,c):y&&y.isColor&&(u(y,1),b=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(p,b){const y=v(b);y&&(y.isCubeTexture||y.mapping===gs)?(h===void 0&&(h=new Je(new Pn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:vr(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xi.copy(b.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(xi)),h.material.toneMapped=Qe.getTransfer(y.colorSpace)!==rt,(f!==y||d!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Je(new Et(2,2),new qt({name:"BackgroundMaterial",uniforms:vr(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function u(p,b){p.getRGB(Xa,Qh(i)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,b,s)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,b=1){o.set(p),c=b,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,u(o,c)},render:_,addToRenderList:g,dispose:x}}function $0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let a=r,s=!1;function o(M,R,w,L,I){let U=!1;const F=f(L,w,R);a!==F&&(a=F,l(a.object)),U=m(M,L,w,I),U&&v(M,L,w,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,b(M,R,w,L),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,R,w){const L=w.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let U=I[R.id];U===void 0&&(U={},I[R.id]=U);let F=U[L];return F===void 0&&(F=d(c()),U[L]=F),F}function d(M){const R=[],w=[],L=[];for(let I=0;I<t;I++)R[I]=0,w[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:w,attributeDivisors:L,object:M,attributes:{},index:null}}function m(M,R,w,L){const I=a.attributes,U=R.attributes;let F=0;const B=w.getAttributes();for(const k in B)if(B[k].location>=0){const Z=I[k];let ee=U[k];if(ee===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),Z===void 0||Z.attribute!==ee||ee&&Z.data!==ee.data)return!0;F++}return a.attributesNum!==F||a.index!==L}function v(M,R,w,L){const I={},U=R.attributes;let F=0;const B=w.getAttributes();for(const k in B)if(B[k].location>=0){let Z=U[k];Z===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const ee={};ee.attribute=Z,Z&&Z.data&&(ee.data=Z.data),I[k]=ee,F++}a.attributes=I,a.attributesNum=F,a.index=L}function _(){const M=a.newAttributes;for(let R=0,w=M.length;R<w;R++)M[R]=0}function g(M){u(M,0)}function u(M,R){const w=a.newAttributes,L=a.enabledAttributes,I=a.attributeDivisors;w[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),I[M]!==R&&(i.vertexAttribDivisor(M,R),I[M]=R)}function x(){const M=a.newAttributes,R=a.enabledAttributes;for(let w=0,L=R.length;w<L;w++)R[w]!==M[w]&&(i.disableVertexAttribArray(w),R[w]=0)}function p(M,R,w,L,I,U,F){F===!0?i.vertexAttribIPointer(M,R,w,I,U):i.vertexAttribPointer(M,R,w,L,I,U)}function b(M,R,w,L){_();const I=L.attributes,U=w.getAttributes(),F=R.defaultAttributeValues;for(const B in U){const k=U[B];if(k.location>=0){let j=I[B];if(j===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){const Z=j.normalized,ee=j.itemSize,le=e.get(j);if(le===void 0)continue;const me=le.buffer,Ue=le.type,Re=le.bytesPerElement,q=Ue===i.INT||Ue===i.UNSIGNED_INT||j.gpuType===Mc;if(j.isInterleavedBufferAttribute){const Y=j.data,te=Y.stride,ge=j.offset;if(Y.isInstancedInterleavedBuffer){for(let ue=0;ue<k.locationSize;ue++)u(k.location+ue,Y.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<k.locationSize;ue++)g(k.location+ue);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ue=0;ue<k.locationSize;ue++)p(k.location+ue,ee/k.locationSize,Ue,Z,te*Re,(ge+ee/k.locationSize*ue)*Re,q)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)u(k.location+Y,j.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<k.locationSize;Y++)g(k.location+Y);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Y=0;Y<k.locationSize;Y++)p(k.location+Y,ee/k.locationSize,Ue,Z,ee*Re,ee/k.locationSize*Y*Re,q)}}else if(F!==void 0){const Z=F[B];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}x()}function y(){P();for(const M in n){const R=n[M];for(const w in R){const L=R[w];for(const I in L)h(L[I].object),delete L[I];delete R[w]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const w in R){const L=R[w];for(const I in L)h(L[I].object),delete L[I];delete R[w]}delete n[M.id]}function C(M){for(const R in n){const w=n[R];if(w[M.id]===void 0)continue;const L=w[M.id];for(const I in L)h(L[I].object),delete L[I];delete w[M.id]}}function P(){E(),s=!0,a!==r&&(a=r,l(a.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function eg(i,e,t){let n;function r(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function s(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];t.update(m,n,1)}function c(l,h,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)s(l[v],h[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let v=0;for(let _=0;_<f;_++)v+=h[_]*d[_];t.update(v,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function tg(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(C){return!(C!==xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:x,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:y,maxSamples:S}}function ng(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new ni,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||r;return r=d,n=f.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){const v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!r||v===null||v.length===0||a&&!g)a?h(null):l();else{const x=a?0:n,p=x*4;let b=u.clippingState||null;c.value=b,b=h(v,d,p,m);for(let y=0;y!==p;++y)b[y]=t[y];u.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,v){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,v!==!0||g===null){const u=m+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<u)&&(g=new Float32Array(u));for(let p=0,b=m;p!==_;++p,b+=4)s.copy(f[p]).applyMatrix4(x,o),s.normal.toArray(g,b),g[b+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function ig(i){let e=new WeakMap;function t(s,o){return o===is?s.mapping=mr:o===wo&&(s.mapping=gr),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===is||o===wo)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new Sd(c.height);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const sr=4,Wl=[.125,.215,.35,.446,.526,.582],Ai=20,ro=new vf,Xl=new De;let ao=null,so=0,oo=0,co=!1;const yi=(1+Math.sqrt(5))/2,nr=1/yi,ql=[new O(-yi,nr,0),new O(yi,nr,0),new O(-nr,0,yi),new O(nr,0,yi),new O(0,yi,-nr),new O(0,yi,nr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],rg=new O;class jl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=rg}=a;ao=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ao,so,oo),this._renderer.xr.enabled=co,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ao=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:wr,format:xn,colorSpace:br,depthBuffer:!1},r=Yl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(a)),this._blurMaterial=sg(a,e,t)}return r}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,n,r,a){const c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Xl),f.toneMapping=oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new Xt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Je(new Pn,_);let u=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,u=!0):(_.color.copy(Xl),u=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(c.up.set(0,l[p],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[p],a.y,a.z)):b===1?(c.up.set(0,0,l[p]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[p],a.z)):(c.up.set(0,l[p],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[p]));const y=this._cubeSize;qa(r,b*y,p>2?y:0,y,y),f.setRenderTarget(r),u&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===mr||e.mapping===gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new Je(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,ro)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ql[(r-a-1)%ql.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Je(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),_=a/v,g=isFinite(a)?1+Math.floor(h*_):Ai;g>Ai&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);const u=[];let x=0;for(let C=0;C<Ai;++C){const P=C/_,E=Math.exp(-P*P/2);u.push(E),C===0?x+=E:C<g&&(x+=2*E)}for(let C=0;C<u.length;C++)u[C]=u[C]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:p}=this;d.dTheta.value=v,d.mipInt.value=p-n;const b=this._sizeLods[r],y=3*b*(r>p-sr?r-p+sr:0),S=4*(this._cubeSize-b);qa(t,y,S,3*b,2*b),c.setRenderTarget(t),c.render(f,ro)}}function ag(i){const e=[],t=[],n=[];let r=i;const a=i-sr+1+Wl.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let c=1/o;s>i-sr?c=Wl[s-i+sr-1]:s===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,_=3,g=2,u=1,x=new Float32Array(_*v*m),p=new Float32Array(g*v*m),b=new Float32Array(u*v*m);for(let S=0;S<m;S++){const C=S%3*2/3-1,P=S>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];x.set(E,_*v*S),p.set(d,g*v*S);const M=[S,S,S,S,S,S];b.set(M,u*v*S)}const y=new vt;y.setAttribute("position",new wt(x,_)),y.setAttribute("uv",new wt(p,g)),y.setAttribute("faceIndex",new wt(b,u)),e.push(y),r>sr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yl(i,e,t){const n=new li(i,e,t);return n.texture.mapping=gs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function sg(i,e,t){const n=new Float32Array(Ai),r=new O(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Kl(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Jl(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function og(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===is||c===wo,h=c===mr||c===gr;if(l||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new jl(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return l&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new jl(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function r(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function cg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ra("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function lg(i,e,t,n){const r={},a=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete r[d.id];const m=a.get(d);m&&(e.remove(m),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],i.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,v=f.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let p=0,b=x.length;p<b;p+=3){const y=x[p+0],S=x[p+1],C=x[p+2];d.push(y,S,S,C,C,y)}}else if(v!==void 0){const x=v.array;_=v.version;for(let p=0,b=x.length/3-1;p<b;p+=3){const y=p+0,S=p+1,C=p+2;d.push(y,S,S,C,C,y)}}else return;const g=new(qh(d)?Zh:Jh)(d,1);g.version=_;const u=a.get(f);u&&e.remove(u),a.set(f,g)}function h(f){const d=a.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function hg(i,e,t){let n;function r(d){n=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,m){i.drawElements(n,m,a,d*s),t.update(m,n,1)}function l(d,m,v){v!==0&&(i.drawElementsInstanced(n,m,a,d*s,v),t.update(m,n,v))}function h(d,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,d,0,v);let g=0;for(let u=0;u<v;u++)g+=m[u];t.update(g,n,1)}function f(d,m,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)l(d[u]/s,m[u],_[u]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,a,d,0,_,0,v);let u=0;for(let x=0;x<v;x++)u+=m[x]*_[x];t.update(u,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function fg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ug(i,e,t){const n=new WeakMap,r=new lt;function a(s,o,c){const l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],p=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*S*4*f),P=new jh(C,y,S,f);P.type=Tn,P.needsUpdate=!0;const E=b*4;for(let R=0;R<f;R++){const w=u[R],L=x[R],I=p[R],U=y*S*4*R;for(let F=0;F<w.count;F++){const B=F*E;v===!0&&(r.fromBufferAttribute(w,F),C[U+B+0]=r.x,C[U+B+1]=r.y,C[U+B+2]=r.z,C[U+B+3]=0),_===!0&&(r.fromBufferAttribute(L,F),C[U+B+4]=r.x,C[U+B+5]=r.y,C[U+B+6]=r.z,C[U+B+7]=0),g===!0&&(r.fromBufferAttribute(I,F),C[U+B+8]=r.x,C[U+B+9]=r.y,C[U+B+10]=r.z,C[U+B+11]=I.itemSize===4?r.w:1)}}d={count:f,texture:P,size:new he(y,S)},n.set(o,d),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const _=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function dg(i,e,t,n){let r=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function s(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:s}}const _f=new Lt,Zl=new sf(1,1),Mf=new jh,yf=new od,Sf=new tf,Ql=[],$l=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Ql[r];if(a===void 0&&(a=new Float32Array(r),Ql[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xs(i,e){let t=$l[e];t===void 0&&(t=new Int32Array(e),$l[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),At(t,n)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),At(t,n)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),At(t,n)}}function Mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Cg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=Xh,a=Zl):a=_f,t.setTexture2D(e||a,r)}function Pg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yf,r)}function Lg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Sf,r)}function Dg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mf,r)}function Ug(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return bg;case 35674:return vg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return Mg;case 35667:case 35671:return yg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Fg(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function kg(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hg(i,e){i.uniform1iv(this.addr,e)}function Gg(i,e){i.uniform2iv(this.addr,e)}function Vg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function jg(i,e){i.uniform3uiv(this.addr,e)}function Yg(i,e){i.uniform4uiv(this.addr,e)}function Kg(i,e,t){const n=this.cache,r=e.length,a=xs(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||_f,a[s])}function Jg(i,e,t){const n=this.cache,r=e.length,a=xs(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||yf,a[s])}function Zg(i,e,t){const n=this.cache,r=e.length,a=xs(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Sf,a[s])}function Qg(i,e,t){const n=this.cache,r=e.length,a=xs(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Mf,a[s])}function $g(i){switch(i){case 5126:return Ig;case 35664:return Fg;case 35665:return Ng;case 35666:return Og;case 35674:return kg;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return jg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Qg}}class e1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class t1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}}class n1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function i1(i,e,t){const n=i.name,r=n.length;for(lo.lastIndex=0;;){const a=lo.exec(n),s=lo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){ih(t,l===void 0?new e1(o,i,e):new t1(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new n1(o),ih(t,f)),t=f}}}class Qa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);i1(a,s,this)}}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const r1=37297;let a1=0;function s1(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const ah=new Ve;function o1(i){Qe._getMatrix(ah,Qe.workingColorSpace,i);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case rs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+s1(i.getShaderSource(e),o)}else return a}function c1(i,e){const t=o1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(i,e){let t;switch(e){case Mu:t="Linear";break;case yu:t="Reinhard";break;case Su:t="Cineon";break;case Nh:t="ACESFilmic";break;case Eu:t="AgX";break;case Tu:t="Neutral";break;case wu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ja=new O;function h1(){Qe.getLuminanceCoefficients(ja);const i=ja.x.toFixed(4),e=ja.y.toFixed(4),t=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function u1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function kr(i){return i!==""}function oh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(p1,g1)}const m1=new Map;function g1(i,e){let t=Xe[e];if(t===void 0){const n=m1.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(b1,v1)}function v1(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function x1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function _1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:e="ENVMAP_MODE_REFRACTION";break}return e}function y1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ms:e="ENVMAP_BLENDING_MULTIPLY";break;case So:e="ENVMAP_BLENDING_MIX";break;case _u:e="ENVMAP_BLENDING_ADD";break}return e}function S1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w1(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=x1(t),l=_1(t),h=M1(t),f=y1(t),d=S1(t),m=f1(t),v=u1(a),_=r.createProgram();let g,u,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(kr).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(kr).join(`
`),u.length>0&&(u+=`
`)):(g=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),u=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==oi?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),s=oc(s),s=oh(s,t),s=ch(s,t),o=oc(o),o=oh(o,t),o=ch(o,t),s=lh(s),o=lh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const p=x+g+s,b=x+u+o,y=rh(r,r.VERTEX_SHADER,p),S=rh(r,r.FRAGMENT_SHADER,b);r.attachShader(_,y),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(R){if(i.debug.checkShaderErrors){const w=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(S)||"",U=w.trim(),F=L.trim(),B=I.trim();let k=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,y,S);else{const Z=sh(r,y,"vertex"),ee=sh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+ee)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||B==="")&&(j=!1);j&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:F,prefix:g},fragmentShader:{log:B,prefix:u}})}r.deleteShader(y),r.deleteShader(S),P=new Qa(r,_),E=d1(r,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,r1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=S,this}let E1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new A1(e),t.set(e,n)),n}}class A1{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}}function R1(i,e,t,n,r,a,s){const o=new Yh,c=new T1,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,R,w,L){const I=w.fog,U=L.geometry,F=E.isMeshStandardMaterial?w.environment:null,B=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),k=B&&B.mapping===gs?B.image.height:null,j=v[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ee=Z!==void 0?Z.length:0;let le=0;U.morphAttributes.position!==void 0&&(le=1),U.morphAttributes.normal!==void 0&&(le=2),U.morphAttributes.color!==void 0&&(le=3);let me,Ue,Re,q;if(j){const et=wn[j];me=et.vertexShader,Ue=et.fragmentShader}else me=E.vertexShader,Ue=E.fragmentShader,c.update(E),Re=c.getVertexShaderID(E),q=c.getFragmentShaderID(E);const Y=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,Pe=!!E.map,Ke=!!E.matcap,N=!!B,ft=!!E.aoMap,He=!!E.lightMap,Oe=!!E.bumpMap,ye=!!E.normalMap,ut=!!E.displacementMap,Se=!!E.emissiveMap,We=!!E.metalnessMap,Rt=!!E.roughnessMap,xt=E.anisotropy>0,D=E.clearcoat>0,T=E.dispersion>0,V=E.iridescence>0,J=E.sheen>0,$=E.transmission>0,K=xt&&!!E.anisotropyMap,Ae=D&&!!E.clearcoatMap,se=D&&!!E.clearcoatNormalMap,we=D&&!!E.clearcoatRoughnessMap,Ee=V&&!!E.iridescenceMap,re=V&&!!E.iridescenceThicknessMap,pe=J&&!!E.sheenColorMap,Ne=J&&!!E.sheenRoughnessMap,Te=!!E.specularMap,fe=!!E.specularColorMap,Ge=!!E.specularIntensityMap,z=$&&!!E.transmissionMap,ae=$&&!!E.thicknessMap,oe=!!E.gradientMap,ve=!!E.alphaMap,ne=E.alphaTest>0,Q=!!E.alphaHash,Me=!!E.extensions;let Be=oi;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Be=i.toneMapping);const ot={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:me,fragmentShader:Ue,defines:E.defines,customVertexShaderID:Re,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:br,alphaToCoverage:!!E.alphaToCoverage,map:Pe,matcap:Ke,envMap:N,envMapMode:N&&B.mapping,envMapCubeUVHeight:k,aoMap:ft,lightMap:He,bumpMap:Oe,normalMap:ye,displacementMap:d&&ut,emissiveMap:Se,normalMapObjectSpace:ye&&E.normalMapType===Pu,normalMapTangentSpace:ye&&E.normalMapType===bs,metalnessMap:We,roughnessMap:Rt,anisotropy:xt,anisotropyMap:K,clearcoat:D,clearcoatMap:Ae,clearcoatNormalMap:se,clearcoatRoughnessMap:we,dispersion:T,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:re,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Ne,specularMap:Te,specularColorMap:fe,specularIntensityMap:Ge,transmission:$,transmissionMap:z,thicknessMap:ae,gradientMap:oe,opaque:E.transparent===!1&&E.blending===hr&&E.alphaToCoverage===!1,alphaMap:ve,alphaTest:ne,alphaHash:Q,combine:E.combine,mapUv:Pe&&_(E.map.channel),aoMapUv:ft&&_(E.aoMap.channel),lightMapUv:He&&_(E.lightMap.channel),bumpMapUv:Oe&&_(E.bumpMap.channel),normalMapUv:ye&&_(E.normalMap.channel),displacementMapUv:ut&&_(E.displacementMap.channel),emissiveMapUv:Se&&_(E.emissiveMap.channel),metalnessMapUv:We&&_(E.metalnessMap.channel),roughnessMapUv:Rt&&_(E.roughnessMap.channel),anisotropyMapUv:K&&_(E.anisotropyMap.channel),clearcoatMapUv:Ae&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(E.sheenRoughnessMap.channel),specularMapUv:Te&&_(E.specularMap.channel),specularColorMapUv:fe&&_(E.specularColorMap.channel),specularIntensityMapUv:Ge&&_(E.specularIntensityMap.channel),transmissionMapUv:z&&_(E.transmissionMap.channel),thicknessMapUv:ae&&_(E.thicknessMap.channel),alphaMapUv:ve&&_(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ye||xt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Pe||ve),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:Pe&&E.map.isVideoTexture===!0&&Qe.getTransfer(E.map.colorSpace)===rt,decodeVideoTextureEmissive:Se&&E.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(E.emissiveMap.colorSpace)===rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Bt,flipSided:E.side===Ht,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Me&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&E.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function u(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(x(M,E),p(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function x(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function p(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){const M=v[E.type];let R;if(M){const w=wn[M];R=$h.clone(w.uniforms)}else R=E.uniforms;return R}function y(E,M){let R;for(let w=0,L=h.length;w<L;w++){const I=h[w];if(I.cacheKey===M){R=I,++R.usedTimes;break}}return R===void 0&&(R=new w1(i,M,E,a),h.push(R)),R}function S(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:b,acquireProgram:y,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:P}}function C1(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,c){i.get(s)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function P1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uh(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(f,d,m,v,_,g){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=_,u.group=g),e++,u}function o(f,d,m,v,_,g){const u=s(f,d,m,v,_,g);m.transmission>0?n.push(u):m.transparent===!0?r.push(u):t.push(u)}function c(f,d,m,v,_,g){const u=s(f,d,m,v,_,g);m.transmission>0?n.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||P1),n.length>1&&n.sort(d||fh),r.length>1&&r.sort(d||fh)}function h(){for(let f=e,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:o,unshift:c,finish:h,sort:l}}function L1(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new uh,i.set(n,[s])):r>=a.length?(s=new uh,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new De};break;case"SpotLight":t={position:new O,direction:new O,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function U1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let I1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N1(i){const e=new D1,t=U1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const r=new O,a=new Ye,s=new Ye;function o(l){let h=0,f=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,v=0,_=0,g=0,u=0,x=0,p=0,b=0,y=0,S=0,C=0;l.sort(F1);for(let E=0,M=l.length;E<M;E++){const R=l[E],w=R.color,L=R.intensity,I=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=w.r*L,f+=w.g*L,d+=w.b*L;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],L);C++}else if(R.isDirectionalLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,k=t.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=R.shadow.matrix,x++}n.directional[m]=F,m++}else if(R.isSpotLight){const F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(w).multiplyScalar(L),F.distance=I,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;const B=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,B.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[_]=B.matrix,R.castShadow){const k=t.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=U,b++}_++}else if(R.isRectAreaLight){const F=e.get(R);F.color.copy(w).multiplyScalar(L),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=F,g++}else if(R.isPointLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const B=R.shadow,k=t.get(R);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=R.shadow.matrix,p++}n.point[v]=F,v++}else if(R.isHemisphereLight){const F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(L),F.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[u]=F,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==u||P.numDirectionalShadows!==x||P.numPointShadows!==p||P.numSpotShadows!==b||P.numSpotMaps!==y||P.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=p,n.pointShadowMap.length=p,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=p,n.spotLightMatrix.length=b+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,P.directionalLength=m,P.pointLength=v,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=u,P.numDirectionalShadows=x,P.numPointShadows=p,P.numSpotShadows=b,P.numSpotMaps=y,P.numLightProbes=C,n.version=I1++)}function c(l,h){let f=0,d=0,m=0,v=0,_=0;const g=h.matrixWorldInverse;for(let u=0,x=l.length;u<x;u++){const p=l[u];if(p.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(p.matrixWorld),r.setFromMatrixPosition(p.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(p.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(p.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(p.matrixWorld),r.setFromMatrixPosition(p.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),m++}else if(p.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(p.matrixWorld),b.position.applyMatrix4(g),s.identity(),a.copy(p.matrixWorld),a.premultiply(g),s.extractRotation(a),b.halfWidth.set(p.width*.5,0,0),b.halfHeight.set(0,p.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),v++}else if(p.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(p.matrixWorld),b.position.applyMatrix4(g),d++}else if(p.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(p.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function dh(i){const e=new N1(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:s}}function O1(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new dh(i),e.set(r,[o])):a>=s.length?(o=new dh(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function B1(i,e,t){let n=new Dc;const r=new he,a=new he,s=new lt,o=new cp({depthPacking:Cu}),c=new lp,l={},h=t.maxTextureSize,f={[ci]:Ht,[Ht]:ci,[Bt]:Bt},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:k1,fragmentShader:z1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const v=new vt;v.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let u=this.type;this.render=function(S,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),w=i.state;w.setBlending(si),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const L=u!==zn&&this.type===zn,I=u===zn&&this.type!==zn;for(let U=0,F=S.length;U<F;U++){const B=S[U],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const j=k.getFrameExtents();if(r.multiply(j),a.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,k.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,k.mapSize.y=a.y)),k.map===null||L===!0||I===!0){const ee=this.type!==zn?{minFilter:$t,magFilter:$t}:{};k.map!==null&&k.map.dispose(),k.map=new li(r.x,r.y,ee),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let ee=0;ee<Z;ee++){const le=k.getViewport(ee);s.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),w.viewport(s),k.updateMatrices(B,ee),n=k.getFrustum(),b(C,P,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===zn&&x(k,P),k.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,R)};function x(S,C){const P=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new li(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,P,m,_,null)}function p(S,C,P,E){let M=null;const R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const w=M.uuid,L=C.uuid;let I=l[w];I===void 0&&(I={},l[w]=I);let U=I[L];U===void 0&&(U=M.clone(),I[L]=U,C.addEventListener("dispose",y)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,E===zn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const w=i.properties.get(M);w.light=P}return M}function b(S,C,P,E,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===zn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const L=e.update(S),I=S.material;if(Array.isArray(I)){const U=L.groups;for(let F=0,B=U.length;F<B;F++){const k=U[F],j=I[k.materialIndex];if(j&&j.visible){const Z=p(S,j,E,M);S.onBeforeShadow(i,S,C,P,L,Z,k),i.renderBufferDirect(P,null,L,Z,S,k),S.onAfterShadow(i,S,C,P,L,Z,k)}}}else if(I.visible){const U=p(S,I,E,M);S.onBeforeShadow(i,S,C,P,L,U,null),i.renderBufferDirect(P,null,L,U,S,null),S.onAfterShadow(i,S,C,P,L,U,null)}}const w=S.children;for(let L=0,I=w.length;L<I;L++)b(w[L],C,P,E,M)}function y(S){S.target.removeEventListener("dispose",y);for(const P in l){const E=l[P],M=S.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const H1={[go]:bo,[vo]:Mo,[xo]:yo,[pr]:_o,[bo]:go,[Mo]:vo,[yo]:xo,[_o]:pr};function G1(i,e){function t(){let z=!1;const ae=new lt;let oe=null;const ve=new lt(0,0,0,0);return{setMask:function(ne){oe!==ne&&!z&&(i.colorMask(ne,ne,ne,ne),oe=ne)},setLocked:function(ne){z=ne},setClear:function(ne,Q,Me,Be,ot){ot===!0&&(ne*=Be,Q*=Be,Me*=Be),ae.set(ne,Q,Me,Be),ve.equals(ae)===!1&&(i.clearColor(ne,Q,Me,Be),ve.copy(ae))},reset:function(){z=!1,oe=null,ve.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,oe=null,ve=null,ne=null;return{setReversed:function(Q){if(ae!==Q){const Me=e.get("EXT_clip_control");Q?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;const Be=ne;ne=null,this.setClear(Be)}},getReversed:function(){return ae},setTest:function(Q){Q?Y(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Q){oe!==Q&&!z&&(i.depthMask(Q),oe=Q)},setFunc:function(Q){if(ae&&(Q=H1[Q]),ve!==Q){switch(Q){case go:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Q}},setLocked:function(Q){z=Q},setClear:function(Q){ne!==Q&&(ae&&(Q=1-Q),i.clearDepth(Q),ne=Q)},reset:function(){z=!1,oe=null,ve=null,ne=null,ae=!1}}}function r(){let z=!1,ae=null,oe=null,ve=null,ne=null,Q=null,Me=null,Be=null,ot=null;return{setTest:function(et){z||(et?Y(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(et){ae!==et&&!z&&(i.stencilMask(et),ae=et)},setFunc:function(et,Un,yn){(oe!==et||ve!==Un||ne!==yn)&&(i.stencilFunc(et,Un,yn),oe=et,ve=Un,ne=yn)},setOp:function(et,Un,yn){(Q!==et||Me!==Un||Be!==yn)&&(i.stencilOp(et,Un,yn),Q=et,Me=Un,Be=yn)},setLocked:function(et){z=et},setClear:function(et){ot!==et&&(i.clearStencil(et),ot=et)},reset:function(){z=!1,ae=null,oe=null,ve=null,ne=null,Q=null,Me=null,Be=null,ot=null}}}const a=new t,s=new n,o=new r,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,m=[],v=null,_=!1,g=null,u=null,x=null,p=null,b=null,y=null,S=null,C=new De(0,0,0),P=0,E=!1,M=null,R=null,w=null,L=null,I=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=B>=2);let j=null,Z={};const ee=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),me=new lt().fromArray(ee),Ue=new lt().fromArray(le);function Re(z,ae,oe,ve){const ne=new Uint8Array(4),Q=i.createTexture();i.bindTexture(z,Q),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<oe;Me++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(ae+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return Q}const q={};q[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),s.setFunc(pr),Oe(!1),ye(rl),Y(i.CULL_FACE),ft(si);function Y(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function te(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ge(z,ae){return f[z]!==ae?(i.bindFramebuffer(z,ae),f[z]=ae,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ue(z,ae){let oe=m,ve=!1;if(z){oe=d.get(ae),oe===void 0&&(oe=[],d.set(ae,oe));const ne=z.textures;if(oe.length!==ne.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Me=ne.length;Q<Me;Q++)oe[Q]=i.COLOR_ATTACHMENT0+Q;oe.length=ne.length,ve=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(oe)}function Pe(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Ke={[Ei]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};Ke[au]=i.MIN,Ke[su]=i.MAX;const N={[ou]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[fu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(z,ae,oe,ve,ne,Q,Me,Be,ot,et){if(z===si){_===!0&&(te(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),z!==nu){if(z!==g||et!==E){if((u!==Ei||b!==Ei)&&(i.blendEquation(i.FUNC_ADD),u=Ei,b=Ei),et)switch(z){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,p=null,y=null,S=null,C.set(0,0,0),P=0,g=z,E=et}return}ne=ne||ae,Q=Q||oe,Me=Me||ve,(ae!==u||ne!==b)&&(i.blendEquationSeparate(Ke[ae],Ke[ne]),u=ae,b=ne),(oe!==x||ve!==p||Q!==y||Me!==S)&&(i.blendFuncSeparate(N[oe],N[ve],N[Q],N[Me]),x=oe,p=ve,y=Q,S=Me),(Be.equals(C)===!1||ot!==P)&&(i.blendColor(Be.r,Be.g,Be.b,ot),C.copy(Be),P=ot),g=z,E=!1}function He(z,ae){z.side===Bt?te(i.CULL_FACE):Y(i.CULL_FACE);let oe=z.side===Ht;ae&&(oe=!oe),Oe(oe),z.blending===hr&&z.transparent===!1?ft(si):ft(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),a.setMask(z.colorWrite);const ve=z.stencilWrite;o.setTest(ve),ve&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function ye(z){z!==eu?(Y(i.CULL_FACE),z!==R&&(z===rl?i.cullFace(i.BACK):z===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),R=z}function ut(z){z!==w&&(F&&i.lineWidth(z),w=z)}function Se(z,ae,oe){z?(Y(i.POLYGON_OFFSET_FILL),(L!==ae||I!==oe)&&(i.polygonOffset(ae,oe),L=ae,I=oe)):te(i.POLYGON_OFFSET_FILL)}function We(z){z?Y(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Rt(z){z===void 0&&(z=i.TEXTURE0+U-1),j!==z&&(i.activeTexture(z),j=z)}function xt(z,ae,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+U-1:oe=j);let ve=Z[oe];ve===void 0&&(ve={type:void 0,texture:void 0},Z[oe]=ve),(ve.type!==z||ve.texture!==ae)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(z,ae||q[z]),ve.type=z,ve.texture=ae)}function D(){const z=Z[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(z){me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),me.copy(z))}function Ne(z){Ue.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ue.copy(z))}function Te(z,ae){let oe=l.get(ae);oe===void 0&&(oe=new WeakMap,l.set(ae,oe));let ve=oe.get(z);ve===void 0&&(ve=i.getUniformBlockIndex(ae,z.name),oe.set(z,ve))}function fe(z,ae){const ve=l.get(ae).get(z);c.get(ae)!==ve&&(i.uniformBlockBinding(ae,ve,z.__bindingPointIndex),c.set(ae,ve))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,Z={},f={},d=new WeakMap,m=[],v=null,_=!1,g=null,u=null,x=null,p=null,b=null,y=null,S=null,C=new De(0,0,0),P=0,E=!1,M=null,R=null,w=null,L=null,I=null,me.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Y,disable:te,bindFramebuffer:ge,drawBuffers:ue,useProgram:Pe,setBlending:ft,setMaterial:He,setFlipSided:Oe,setCullFace:ye,setLineWidth:ut,setPolygonOffset:Se,setScissorTest:We,activeTexture:Rt,bindTexture:xt,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Ee,texImage3D:re,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:se,texStorage3D:we,texSubImage2D:J,texSubImage3D:$,compressedTexSubImage2D:K,compressedTexSubImage3D:Ae,scissor:pe,viewport:Ne,reset:Ge}}function V1(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,T){return m?new OffscreenCanvas(D,T):ia("canvas")}function _(D,T,V){let J=1;const $=xt(D);if(($.width>V||$.height>V)&&(J=V/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(J*$.width),Ae=Math.floor(J*$.height);f===void 0&&(f=v(K,Ae));const se=T?v(K,Ae):f;return se.width=K,se.height=Ae,se.getContext("2d").drawImage(D,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Ae+")."),se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function g(D){return D.generateMipmaps}function u(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function p(D,T,V,J,$=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),T===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){const Ae=$?rs:Qe.getTransfer(J);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Ae===rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(D,T){let V;return D?T===null||T===Fi||T===$r?V=i.DEPTH24_STENCIL8:T===Tn?V=i.DEPTH32F_STENCIL8:T===Qr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===$r?V=i.DEPTH_COMPONENT24:T===Tn?V=i.DEPTH_COMPONENT32F:T===Qr&&(V=i.DEPTH_COMPONENT16),V}function y(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==$t&&D.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){const T=D.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function C(D){const T=D.target;T.removeEventListener("dispose",C),M(T)}function P(D){const T=n.get(D);if(T.__webglInit===void 0)return;const V=D.source,J=d.get(V);if(J){const $=J[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(D),Object.keys(J).length===0&&d.delete(V)}n.remove(D)}function E(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const V=D.source,J=d.get(V);delete J[T.__cacheKey],s.memory.textures--}function M(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let $=0;$<T.__webglFramebuffer[J].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[J][$]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=D.textures;for(let J=0,$=V.length;J<$;J++){const K=n.get(V[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),s.memory.textures--),n.remove(V[J])}n.remove(D)}let R=0;function w(){R=0}function L(){const D=R;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),R+=1,D}function I(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function U(D,T){const V=n.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,D,T);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function F(D,T){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){q(V,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function B(D,T){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){q(V,D,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function k(D,T){const V=n.get(D);if(D.version>0&&V.__version!==D.version){Y(V,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const j={[Xn]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Z={[$t]:i.NEAREST,[Au]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Cs]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},ee={[Lu]:i.NEVER,[Ou]:i.ALWAYS,[Du]:i.LESS,[Xh]:i.LEQUAL,[Uu]:i.EQUAL,[Nu]:i.GEQUAL,[Iu]:i.GREATER,[Fu]:i.NOTEQUAL};function le(D,T){if(T.type===Tn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qt||T.magFilter===Cs||T.magFilter===va||T.magFilter===En||T.minFilter===Qt||T.minFilter===Cs||T.minFilter===va||T.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,j[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==va&&T.minFilter!==En||T.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function me(D,T){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));const J=T.source;let $=d.get(J);$===void 0&&($={},d.set(J,$));const K=I(T);if(K!==D.__cacheKey){$[K]===void 0&&($[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,V=!0),$[K].usedTimes++;const Ae=$[D.__cacheKey];Ae!==void 0&&($[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(T)),D.__cacheKey=K,D.__webglTexture=$[K].texture}return V}function Ue(D,T,V){return Math.floor(Math.floor(D/V)/T)}function Re(D,T,V,J){const K=D.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,J,T.data);else{K.sort((re,pe)=>re.start-pe.start);let Ae=0;for(let re=1;re<K.length;re++){const pe=K[Ae],Ne=K[re],Te=pe.start+pe.count,fe=Ue(Ne.start,T.width,4),Ge=Ue(pe.start,T.width,4);Ne.start<=Te+1&&fe===Ge&&Ue(Ne.start+Ne.count-1,T.width,4)===fe?pe.count=Math.max(pe.count,Ne.start+Ne.count-pe.start):(++Ae,K[Ae]=Ne)}K.length=Ae+1;const se=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let re=0,pe=K.length;re<pe;re++){const Ne=K[re],Te=Math.floor(Ne.start/4),fe=Math.ceil(Ne.count/4),Ge=Te%T.width,z=Math.floor(Te/T.width),ae=fe,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ge,z,ae,oe,V,J,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function q(D,T,V){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);const $=me(D,T),K=T.source;t.bindTexture(J,D.__webglTexture,i.TEXTURE0+V);const Ae=n.get(K);if(K.version!==Ae.__version||$===!0){t.activeTexture(i.TEXTURE0+V);const se=Qe.getPrimaries(Qe.workingColorSpace),we=T.colorSpace===ii?null:Qe.getPrimaries(T.colorSpace),Ee=T.colorSpace===ii||se===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let re=_(T.image,!1,r.maxTextureSize);re=Rt(T,re);const pe=a.convert(T.format,T.colorSpace),Ne=a.convert(T.type);let Te=p(T.internalFormat,pe,Ne,T.colorSpace,T.isVideoTexture);le(J,T);let fe;const Ge=T.mipmaps,z=T.isVideoTexture!==!0,ae=Ae.__version===void 0||$===!0,oe=K.dataReady,ve=y(T,re);if(T.isDepthTexture)Te=b(T.format===ta,T.type),ae&&(z?t.texStorage2D(i.TEXTURE_2D,1,Te,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Te,re.width,re.height,0,pe,Ne,null));else if(T.isDataTexture)if(Ge.length>0){z&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Te,Ge[0].width,Ge[0].height);for(let ne=0,Q=Ge.length;ne<Q;ne++)fe=Ge[ne],z?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,pe,Ne,fe.data):t.texImage2D(i.TEXTURE_2D,ne,Te,fe.width,fe.height,0,pe,Ne,fe.data);T.generateMipmaps=!1}else z?(ae&&t.texStorage2D(i.TEXTURE_2D,ve,Te,re.width,re.height),oe&&Re(T,re,pe,Ne)):t.texImage2D(i.TEXTURE_2D,0,Te,re.width,re.height,0,pe,Ne,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Te,Ge[0].width,Ge[0].height,re.depth);for(let ne=0,Q=Ge.length;ne<Q;ne++)if(fe=Ge[ne],T.format!==xn)if(pe!==null)if(z){if(oe)if(T.layerUpdates.size>0){const Me=Vl(fe.width,fe.height,T.format,T.type);for(const Be of T.layerUpdates){const ot=fe.data.subarray(Be*Me/fe.data.BYTES_PER_ELEMENT,(Be+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Be,fe.width,fe.height,1,pe,ot)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,re.depth,pe,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,re.depth,pe,Ne,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,re.depth,0,pe,Ne,fe.data)}else{z&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Te,Ge[0].width,Ge[0].height);for(let ne=0,Q=Ge.length;ne<Q;ne++)fe=Ge[ne],T.format!==xn?pe!==null?z?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,pe,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Te,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,pe,Ne,fe.data):t.texImage2D(i.TEXTURE_2D,ne,Te,fe.width,fe.height,0,pe,Ne,fe.data)}else if(T.isDataArrayTexture)if(z){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Te,re.width,re.height,re.depth),oe)if(T.layerUpdates.size>0){const ne=Vl(re.width,re.height,T.format,T.type);for(const Q of T.layerUpdates){const Me=re.data.subarray(Q*ne/re.data.BYTES_PER_ELEMENT,(Q+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,pe,Ne,Me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Ne,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,re.width,re.height,re.depth,0,pe,Ne,re.data);else if(T.isData3DTexture)z?(ae&&t.texStorage3D(i.TEXTURE_3D,ve,Te,re.width,re.height,re.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Ne,re.data)):t.texImage3D(i.TEXTURE_3D,0,Te,re.width,re.height,re.depth,0,pe,Ne,re.data);else if(T.isFramebufferTexture){if(ae)if(z)t.texStorage2D(i.TEXTURE_2D,ve,Te,re.width,re.height);else{let ne=re.width,Q=re.height;for(let Me=0;Me<ve;Me++)t.texImage2D(i.TEXTURE_2D,Me,Te,ne,Q,0,pe,Ne,null),ne>>=1,Q>>=1}}else if(Ge.length>0){if(z&&ae){const ne=xt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ve,Te,ne.width,ne.height)}for(let ne=0,Q=Ge.length;ne<Q;ne++)fe=Ge[ne],z?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe,Ne,fe):t.texImage2D(i.TEXTURE_2D,ne,Te,pe,Ne,fe);T.generateMipmaps=!1}else if(z){if(ae){const ne=xt(re);t.texStorage2D(i.TEXTURE_2D,ve,Te,ne.width,ne.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ne,re)}else t.texImage2D(i.TEXTURE_2D,0,Te,pe,Ne,re);g(T)&&u(J),Ae.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Y(D,T,V){if(T.image.length!==6)return;const J=me(D,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);const K=n.get($);if($.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+V);const Ae=Qe.getPrimaries(Qe.workingColorSpace),se=T.colorSpace===ii?null:Qe.getPrimaries(T.colorSpace),we=T.colorSpace===ii||Ae===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let Q=0;Q<6;Q++)!Ee&&!re?pe[Q]=_(T.image[Q],!0,r.maxCubemapSize):pe[Q]=re?T.image[Q].image:T.image[Q],pe[Q]=Rt(T,pe[Q]);const Ne=pe[0],Te=a.convert(T.format,T.colorSpace),fe=a.convert(T.type),Ge=p(T.internalFormat,Te,fe,T.colorSpace),z=T.isVideoTexture!==!0,ae=K.__version===void 0||J===!0,oe=$.dataReady;let ve=y(T,Ne);le(i.TEXTURE_CUBE_MAP,T);let ne;if(Ee){z&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ge,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){ne=pe[Q].mipmaps;for(let Me=0;Me<ne.length;Me++){const Be=ne[Me];T.format!==xn?Te!==null?z?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,Be.width,Be.height,Te,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ge,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,Be.width,Be.height,Te,fe,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ge,Be.width,Be.height,0,Te,fe,Be.data)}}}else{if(ne=T.mipmaps,z&&ae){ne.length>0&&ve++;const Q=xt(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ge,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){z?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pe[Q].width,pe[Q].height,Te,fe,pe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,pe[Q].width,pe[Q].height,0,Te,fe,pe[Q].data);for(let Me=0;Me<ne.length;Me++){const ot=ne[Me].image[Q].image;z?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,ot.width,ot.height,Te,fe,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ge,ot.width,ot.height,0,Te,fe,ot.data)}}else{z?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te,fe,pe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,Te,fe,pe[Q]);for(let Me=0;Me<ne.length;Me++){const Be=ne[Me];z?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Te,fe,Be.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ge,Te,fe,Be.image[Q])}}}g(T)&&u(i.TEXTURE_CUBE_MAP),K.__version=$.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function te(D,T,V,J,$,K){const Ae=a.convert(V.format,V.colorSpace),se=a.convert(V.type),we=p(V.internalFormat,Ae,se,V.colorSpace),Ee=n.get(T),re=n.get(V);if(re.__renderTarget=T,!Ee.__hasExternalTextures){const pe=Math.max(1,T.width>>K),Ne=Math.max(1,T.height>>K);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,K,we,pe,Ne,T.depth,0,Ae,se,null):t.texImage2D($,K,we,pe,Ne,0,Ae,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,$,re.__webglTexture,0,ut(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,$,re.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(D,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const J=T.depthTexture,$=J&&J.isDepthTexture?J.type:null,K=b(T.stencilBuffer,$),Ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=ut(T);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,D)}else{const J=T.textures;for(let $=0;$<J.length;$++){const K=J[$],Ae=a.convert(K.format,K.colorSpace),se=a.convert(K.type),we=p(K.internalFormat,Ae,se,K.colorSpace),Ee=ut(T);V&&Se(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,T.width,T.height):Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const $=J.__webglTexture,K=ut(T);if(T.depthTexture.format===ea)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(T.depthTexture.format===ta)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Pe(D){const T=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=J}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=D.texture.mipmaps;J&&J.length>0?ue(T.__webglFramebuffer[0],D):ue(T.__webglFramebuffer,D)}else if(V){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),ge(T.__webglDepthbuffer[J],D,!1);else{const $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}}else{const J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ge(T.__webglDepthbuffer,D,!1);else{const $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(D,T,V){const J=n.get(D);T!==void 0&&te(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pe(D)}function N(D){const T=D.texture,V=n.get(D),J=n.get(T);D.addEventListener("dispose",C);const $=D.textures,K=D.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,s.memory.textures++),K){V.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[se]=[];for(let we=0;we<T.mipmaps.length;we++)V.__webglFramebuffer[se][we]=i.createFramebuffer()}else V.__webglFramebuffer[se]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)V.__webglFramebuffer[se]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let se=0,we=$.length;se<we;se++){const Ee=n.get($[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),s.memory.textures++)}if(D.samples>0&&Se(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){const we=$[se];V.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[se]);const Ee=a.convert(we.format,we.colorSpace),re=a.convert(we.type),pe=p(we.internalFormat,Ee,re,we.colorSpace,D.isXRRenderTarget===!0),Ne=ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,V.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)te(V.__webglFramebuffer[se][we],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,we);else te(V.__webglFramebuffer[se],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(T)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let se=0,we=$.length;se<we;se++){const Ee=$[se],re=n.get(Ee);let pe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),le(pe,Ee),te(V.__webglFramebuffer,D,Ee,i.COLOR_ATTACHMENT0+se,pe,0),g(Ee)&&u(pe)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,J.__webglTexture),le(se,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)te(V.__webglFramebuffer[we],D,T,i.COLOR_ATTACHMENT0,se,we);else te(V.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,se,0);g(T)&&u(se),t.unbindTexture()}D.depthBuffer&&Pe(D)}function ft(D){const T=D.textures;for(let V=0,J=T.length;V<J;V++){const $=T[V];if(g($)){const K=x(D),Ae=n.get($).__webglTexture;t.bindTexture(K,Ae),u(K),t.unbindTexture()}}}const He=[],Oe=[];function ye(D){if(D.samples>0){if(Se(D)===!1){const T=D.textures,V=D.width,J=D.height;let $=i.COLOR_BUFFER_BIT;const K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(D),se=T.length>1;if(se)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const we=D.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const re=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,$,i.NEAREST),c===!0&&(He.length=0,Oe.length=0,He.push(i.COLOR_ATTACHMENT0+Ee),D.depthBuffer&&D.resolveDepthBuffer===!1&&(He.push(K),Oe.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const re=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ut(D){return Math.min(r.maxSamples,D.samples)}function Se(D){const T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(D){const T=s.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Rt(D,T){const V=D.colorSpace,J=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==br&&V!==ii&&(Qe.getTransfer(V)===rt?(J!==xn||$!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function xt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=w,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=Ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Se}function W1(i,e){function t(n,r=ii){let a;const s=Qe.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===wr)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===xn)return i.RGBA;if(n===ea)return i.DEPTH_COMPONENT;if(n===ta)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===Ya||n===Ka||n===Ja||n===Za)if(s===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Ro||n===Co)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===To)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Po||n===Lo)return s===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Do)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uo||n===Io||n===Fo||n===No||n===Oo||n===ko||n===zo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Uo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return s===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Yo||n===Ko)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===jo)return s===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===Zo||n===Qo||n===$o)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Jo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`;class j1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qt({vertexShader:X1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y1 extends Er{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",g=new j1,u={},x=t.getContextAttributes();let p=null,b=null;const y=[],S=[],C=new he;let P=null;const E=new Vt;E.viewport=new lt;const M=new Vt;M.viewport=new lt;const R=[E,M],w=new mp;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=y[q];return Y===void 0&&(Y=new Js,y[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=y[q];return Y===void 0&&(Y=new Js,y[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=y[q];return Y===void 0&&(Y=new Js,y[q]=Y),Y.getHandSpace()};function U(q){const Y=S.indexOf(q.inputSource);if(Y===-1)return;const te=y[Y];te!==void 0&&(te.update(q.inputSource,q.frame,l||s),te.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){const Y=S[q];Y!==null&&(S[q]=null,y[q].disconnect(Y))}L=null,I=null,g.reset();for(const q in u)delete u[q];e.setRenderTarget(p),m=null,d=null,f=null,r=null,b=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",F),r.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ge=null,ue=null;x.depth&&(ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?ta:ea,ge=x.stencil?$r:Fi);const Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new li(d.textureWidth,d.textureHeight,{format:xn,type:Cn,depthTexture:new sf(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new li(m.framebufferWidth,m.framebufferHeight,{format:xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Re.setContext(r),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(q){for(let Y=0;Y<q.removed.length;Y++){const te=q.removed[Y],ge=S.indexOf(te);ge>=0&&(S[ge]=null,y[ge].disconnect(te))}for(let Y=0;Y<q.added.length;Y++){const te=q.added[Y];let ge=S.indexOf(te);if(ge===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=S.length){S.push(te),ge=Pe;break}else if(S[Pe]===null){S[Pe]=te,ge=Pe;break}if(ge===-1)break}const ue=y[ge];ue&&ue.connect(te)}}const k=new O,j=new O;function Z(q,Y,te){k.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(te.matrixWorld);const ge=k.distanceTo(j),ue=Y.projectionMatrix.elements,Pe=te.projectionMatrix.elements,Ke=ue[14]/(ue[10]-1),N=ue[14]/(ue[10]+1),ft=(ue[9]+1)/ue[5],He=(ue[9]-1)/ue[5],Oe=(ue[8]-1)/ue[0],ye=(Pe[8]+1)/Pe[0],ut=Ke*Oe,Se=Ke*ye,We=ge/(-Oe+ye),Rt=We*-Oe;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Rt),q.translateZ(We),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ue[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const xt=Ke+We,D=N+We,T=ut-Rt,V=Se+(ge-Rt),J=ft*N/D*xt,$=He*N/D*xt;q.projectionMatrix.makePerspective(T,V,J,$,xt,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Y=q.near,te=q.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(te=g.depthFar)),w.near=M.near=E.near=Y,w.far=M.far=E.far=te,(L!==w.near||I!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,I=w.far),w.layers.mask=q.layers.mask|6,E.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;const ge=q.parent,ue=w.cameras;ee(w,ge);for(let Pe=0;Pe<ue.length;Pe++)ee(ue[Pe],ge);ue.length===2?Z(w,E,M):w.projectionMatrix.copy(E.projectionMatrix),le(q,w,ge)};function le(q,Y,te){te===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(te.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(q){return u[q]};let me=null;function Ue(q,Y){if(h=Y.getViewerPose(l||s),v=Y,h!==null){const te=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ge=!1;te.length!==w.cameras.length&&(w.cameras.length=0,ge=!0);for(let N=0;N<te.length;N++){const ft=te[N];let He=null;if(m!==null)He=m.getViewport(ft);else{const ye=f.getViewSubImage(d,ft);He=ye.viewport,N===0&&(e.setRenderTargetTextures(b,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(b))}let Oe=R[N];Oe===void 0&&(Oe=new Vt,Oe.layers.enable(N),Oe.viewport=new lt,R[N]=Oe),Oe.matrix.fromArray(ft.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ft.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(He.x,He.y,He.width,He.height),N===0&&(w.matrix.copy(Oe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ge===!0&&w.cameras.push(Oe)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const N=f.getDepthInformation(te[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<te.length;N++){const ft=te[N].camera;if(ft){let He=u[ft];He||(He=new of,u[ft]=He);const Oe=f.getCameraImage(ft);He.sourceTexture=Oe}}}}for(let te=0;te<y.length;te++){const ge=S[te],ue=y[te];ge!==null&&ue!==void 0&&ue.update(ge,Y,l||s)}me&&me(q,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}const Re=new xf;Re.setAnimationLoop(Ue),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}}const _i=new Ft,K1=new Ye;function J1(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Qh(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,x,p,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),f(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,b)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),_(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,x,p):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Ht&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Ht&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const x=e.get(u),p=x.envMap,b=x.envMapRotation;p&&(g.envMap.value=p,_i.copy(b),_i.x*=-1,_i.y*=-1,_i.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(K1.makeRotationFromEuler(_i)),g.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,x,p){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*x,g.scale.value=p*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,x){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function _(g,u){const x=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Z1(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,p){const b=p.program;n.uniformBlockBinding(x,b)}function l(x,p){let b=r[x.id];b===void 0&&(v(x),b=h(x),r[x.id]=b,x.addEventListener("dispose",g));const y=p.program;n.updateUBOMapping(x,y);const S=e.render.frame;a[x.id]!==S&&(d(x),a[x.id]=S)}function h(x){const p=f();x.__bindingPointIndex=p;const b=i.createBuffer(),y=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,p,b),b}function f(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const p=r[x.id],b=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,p);for(let S=0,C=b.length;S<C;S++){const P=Array.isArray(b[S])?b[S]:[b[S]];for(let E=0,M=P.length;E<M;E++){const R=P[E];if(m(R,S,E,y)===!0){const w=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let U=0;U<L.length;U++){const F=L[U],B=_(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,w+I,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,p,b,y){const S=x.value,C=p+"_"+b;if(y[C]===void 0)return typeof S=="number"||typeof S=="boolean"?y[C]=S:y[C]=S.clone(),!0;{const P=y[C];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return y[C]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function v(x){const p=x.uniforms;let b=0;const y=16;for(let C=0,P=p.length;C<P;C++){const E=Array.isArray(p[C])?p[C]:[p[C]];for(let M=0,R=E.length;M<R;M++){const w=E[M],L=Array.isArray(w.value)?w.value:[w.value];for(let I=0,U=L.length;I<U;I++){const F=L[I],B=_(F),k=b%y,j=k%B.boundary,Z=k+j;b+=j,Z!==0&&y-Z<B.storage&&(b+=y-Z),w.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=b,b+=B.storage}}}const S=b%y;return S>0&&(b+=y-S),x.__size=b,x.__cache={},this}function _(x){const p={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(p.boundary=4,p.storage=4):x.isVector2?(p.boundary=8,p.storage=8):x.isVector3||x.isColor?(p.boundary=16,p.storage=12):x.isVector4?(p.boundary=16,p.storage=16):x.isMatrix3?(p.boundary=48,p.storage=48):x.isMatrix4?(p.boundary=64,p.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),p}function g(x){const p=x.target;p.removeEventListener("dispose",g);const b=s.indexOf(p.__bindingPointIndex);s.splice(b,1),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}function u(){for(const x in r)i.deleteBuffer(r[x]);s=[],r={},a={}}return{bind:c,update:l,dispose:u}}class Q1{constructor(e={}){const{canvas:t=ed(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,u=null;const x=[],p=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let y=!1;this._outputColorSpace=mt;let S=0,C=0,P=null,E=-1,M=null;const R=new lt,w=new lt;let L=null;const I=new De(0);let U=0,F=t.width,B=t.height,k=1,j=null,Z=null;const ee=new lt(0,0,F,B),le=new lt(0,0,F,B);let me=!1;const Ue=new Dc;let Re=!1,q=!1;const Y=new Ye,te=new O,ge=new lt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Ke(){return P===null?k:1}let N=n;function ft(A,H){return t.getContext(A,H)}try{const A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_c}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ne,!1),N===null){const H="webgl2";if(N=ft(H,A),N===null)throw ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let He,Oe,ye,ut,Se,We,Rt,xt,D,T,V,J,$,K,Ae,se,we,Ee,re,pe,Ne,Te,fe,Ge;function z(){He=new cg(N),He.init(),Te=new W1(N,He),Oe=new tg(N,He,e,Te),ye=new G1(N,He),Oe.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),ut=new fg(N),Se=new C1,We=new V1(N,He,ye,Se,Oe,Te,ut),Rt=new ig(b),xt=new og(b),D=new bp(N),fe=new $0(N,D),T=new lg(N,D,ut,fe),V=new dg(N,T,D,ut),re=new ug(N,Oe,We),se=new ng(Se),J=new R1(b,Rt,xt,He,Oe,fe,se),$=new J1(b,Se),K=new L1,Ae=new O1(He),Ee=new Q0(b,Rt,xt,ye,V,m,c),we=new B1(b,V,Oe),Ge=new Z1(N,ut,Oe,ye),pe=new eg(N,He,ut),Ne=new hg(N,He,ut),ut.programs=J.programs,b.capabilities=Oe,b.extensions=He,b.properties=Se,b.renderLists=K,b.shadowMap=we,b.state=ye,b.info=ut}z();const ae=new Y1(b,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(F,B,!1))},this.getSize=function(A){return A.set(F,B)},this.setSize=function(A,H,W=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,B=H,t.width=Math.floor(A*k),t.height=Math.floor(H*k),W===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(F*k,B*k).floor()},this.setDrawingBufferSize=function(A,H,W){F=A,B=H,k=W,t.width=Math.floor(A*W),t.height=Math.floor(H*W),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,H,W,X){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,H,W,X),ye.viewport(R.copy(ee).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,H,W,X){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,H,W,X),ye.scissor(w.copy(le).multiplyScalar(k).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(A){ye.setScissorTest(me=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,W=!0){let X=0;if(A){let G=!1;if(P!==null){const ie=P.texture.format;G=ie===Ac||ie===Tc||ie===Ec}if(G){const ie=P.texture.type,de=ie===Cn||ie===Fi||ie===Qr||ie===$r||ie===yc||ie===Sc,_e=Ee.getClearColor(),be=Ee.getClearAlpha(),Ie=_e.r,ke=_e.g,Ce=_e.b;de?(v[0]=Ie,v[1]=ke,v[2]=Ce,v[3]=be,N.clearBufferuiv(N.COLOR,0,v)):(_[0]=Ie,_[1]=ke,_[2]=Ce,_[3]=be,N.clearBufferiv(N.COLOR,0,_))}else X|=N.COLOR_BUFFER_BIT}H&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ee.dispose(),K.dispose(),Ae.dispose(),Se.dispose(),Rt.dispose(),xt.dispose(),V.dispose(),fe.dispose(),Ge.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",yn),ae.removeEventListener("sessionend",Qc),di.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const A=ut.autoReset,H=we.enabled,W=we.autoUpdate,X=we.needsUpdate,G=we.type;z(),ut.autoReset=A,we.enabled=H,we.autoUpdate=W,we.needsUpdate=X,we.type=G}function ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){const H=A.target;H.removeEventListener("dispose",Q),Me(H)}function Me(A){Be(A),Se.remove(A)}function Be(A){const H=Se.get(A).programs;H!==void 0&&(H.forEach(function(W){J.releaseProgram(W)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,W,X,G,ie){H===null&&(H=ue);const de=G.isMesh&&G.matrixWorld.determinant()<0,_e=Yf(A,H,W,X,G);ye.setMaterial(X,de);let be=W.index,Ie=1;if(X.wireframe===!0){if(be=T.getWireframeAttribute(W),be===void 0)return;Ie=2}const ke=W.drawRange,Ce=W.attributes.position;let je=ke.start*Ie,it=(ke.start+ke.count)*Ie;ie!==null&&(je=Math.max(je,ie.start*Ie),it=Math.min(it,(ie.start+ie.count)*Ie)),be!==null?(je=Math.max(je,0),it=Math.min(it,be.count)):Ce!=null&&(je=Math.max(je,0),it=Math.min(it,Ce.count));const bt=it-je;if(bt<0||bt===1/0)return;fe.setup(G,X,_e,W,be);let ct,at=pe;if(be!==null&&(ct=D.get(be),at=Ne,at.setIndex(ct)),G.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*Ke()),at.setMode(N.LINES)):at.setMode(N.TRIANGLES);else if(G.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),ye.setLineWidth(Le*Ke()),G.isLineSegments?at.setMode(N.LINES):G.isLineLoop?at.setMode(N.LINE_LOOP):at.setMode(N.LINE_STRIP)}else G.isPoints?at.setMode(N.POINTS):G.isSprite&&at.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))at.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Le=G._multiDrawStarts,dt=G._multiDrawCounts,Ze=G._multiDrawCount,jt=be?D.get(be).bytesPerElement:1,Bi=Se.get(X).currentProgram.getUniforms();for(let Yt=0;Yt<Ze;Yt++)Bi.setValue(N,"_gl_DrawID",Yt),at.render(Le[Yt]/jt,dt[Yt])}else if(G.isInstancedMesh)at.renderInstances(je,bt,G.count);else if(W.isInstancedBufferGeometry){const Le=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,dt=Math.min(W.instanceCount,Le);at.renderInstances(je,bt,dt)}else at.render(je,bt)};function ot(A,H,W){A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=Ht,A.needsUpdate=!0,ba(A,H,W),A.side=ci,A.needsUpdate=!0,ba(A,H,W),A.side=Bt):ba(A,H,W)}this.compile=function(A,H,W=null){W===null&&(W=A),u=Ae.get(W),u.init(H),p.push(u),W.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();const X=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ie=G.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){const _e=ie[de];ot(_e,W,G),X.add(_e)}else ot(ie,W,G),X.add(ie)}),u=p.pop(),X},this.compileAsync=function(A,H,W=null){const X=this.compile(A,H,W);return new Promise(G=>{function ie(){if(X.forEach(function(de){Se.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){G(A);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let et=null;function Un(A){et&&et(A)}function yn(){di.stop()}function Qc(){di.start()}const di=new xf;di.setAnimationLoop(Un),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(A){et=A,ae.setAnimationLoop(A),A===null?di.stop():di.start()},ae.addEventListener("sessionstart",yn),ae.addEventListener("sessionend",Qc),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(H),H=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,H,P),u=Ae.get(A,p.length),u.init(H),p.push(u),Y.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ue.setFromProjectionMatrix(Y,An,H.reversedDepth),q=this.localClippingEnabled,Re=se.init(this.clippingPlanes,q),g=K.get(A,x.length),g.init(),x.push(g),ae.enabled===!0&&ae.isPresenting===!0){const ie=b.xr.getDepthSensingMesh();ie!==null&&As(ie,H,-1/0,b.sortObjects)}As(A,H,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(j,Z),Pe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Pe&&Ee.addToRenderList(g,A),this.info.render.frame++,Re===!0&&se.beginShadows();const W=u.state.shadowsArray;we.render(W,A,H),Re===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,G=g.transmissive;if(u.setupLights(),H.isArrayCamera){const ie=H.cameras;if(G.length>0)for(let de=0,_e=ie.length;de<_e;de++){const be=ie[de];el(X,G,A,be)}Pe&&Ee.render(A);for(let de=0,_e=ie.length;de<_e;de++){const be=ie[de];$c(g,A,be,be.viewport)}}else G.length>0&&el(X,G,A,H),Pe&&Ee.render(A),$c(g,A,H);P!==null&&C===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(b,A,H),fe.resetDefaultState(),E=-1,M=null,p.pop(),p.length>0?(u=p[p.length-1],Re===!0&&se.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function As(A,H,W,X){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ue.intersectsSprite(A)){X&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Y);const de=V.update(A),_e=A.material;_e.visible&&g.push(A,de,_e,W,ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ue.intersectsObject(A))){const de=V.update(A),_e=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ge.copy(de.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(Y)),Array.isArray(_e)){const be=de.groups;for(let Ie=0,ke=be.length;Ie<ke;Ie++){const Ce=be[Ie],je=_e[Ce.materialIndex];je&&je.visible&&g.push(A,de,je,W,ge.z,Ce)}}else _e.visible&&g.push(A,de,_e,W,ge.z,null)}}const ie=A.children;for(let de=0,_e=ie.length;de<_e;de++)As(ie[de],H,W,X)}function $c(A,H,W,X){const G=A.opaque,ie=A.transmissive,de=A.transparent;u.setupLightsView(W),Re===!0&&se.setGlobalState(b.clippingPlanes,W),X&&ye.viewport(R.copy(X)),G.length>0&&ga(G,H,W),ie.length>0&&ga(ie,H,W),de.length>0&&ga(de,H,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function el(A,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new li(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?wr:Cn,minFilter:En,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ie=u.state.transmissionRenderTarget[X.id],de=X.viewport||R;ie.setSize(de.z*b.transmissionResolutionScale,de.w*b.transmissionResolutionScale);const _e=b.getRenderTarget(),be=b.getActiveCubeFace(),Ie=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(I),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Pe&&Ee.render(W);const ke=b.toneMapping;b.toneMapping=oi;const Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),Re===!0&&se.setGlobalState(b.clippingPlanes,X),ga(A,W,X),We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let it=0,bt=H.length;it<bt;it++){const ct=H[it],at=ct.object,Le=ct.geometry,dt=ct.material,Ze=ct.group;if(dt.side===Bt&&at.layers.test(X.layers)){const jt=dt.side;dt.side=Ht,dt.needsUpdate=!0,tl(at,W,X,Le,dt,Ze),dt.side=jt,dt.needsUpdate=!0,je=!0}}je===!0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie))}b.setRenderTarget(_e,be,Ie),b.setClearColor(I,U),Ce!==void 0&&(X.viewport=Ce),b.toneMapping=ke}function ga(A,H,W){const X=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ie=A.length;G<ie;G++){const de=A[G],_e=de.object,be=de.geometry,Ie=de.group;let ke=de.material;ke.allowOverride===!0&&X!==null&&(ke=X),_e.layers.test(W.layers)&&tl(_e,H,W,be,ke,Ie)}}function tl(A,H,W,X,G,ie){A.onBeforeRender(b,H,W,X,G,ie),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(b,H,W,X,A,ie),G.transparent===!0&&G.side===Bt&&G.forceSinglePass===!1?(G.side=Ht,G.needsUpdate=!0,b.renderBufferDirect(W,H,X,G,A,ie),G.side=ci,G.needsUpdate=!0,b.renderBufferDirect(W,H,X,G,A,ie),G.side=Bt):b.renderBufferDirect(W,H,X,G,A,ie),A.onAfterRender(b,H,W,X,G,ie)}function ba(A,H,W){H.isScene!==!0&&(H=ue);const X=Se.get(A),G=u.state.lights,ie=u.state.shadowsArray,de=G.state.version,_e=J.getParameters(A,G.state,ie,H,W),be=J.getProgramCacheKey(_e);let Ie=X.programs;X.environment=A.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(A.isMeshStandardMaterial?xt:Rt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",Q),Ie=new Map,X.programs=Ie);let ke=Ie.get(be);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===de)return il(A,_e),ke}else _e.uniforms=J.getUniforms(A),A.onBeforeCompile(_e,b),ke=J.acquireProgram(_e,be),Ie.set(be,ke),X.uniforms=_e.uniforms;const Ce=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=se.uniform),il(A,_e),X.needsLights=Jf(A),X.lightsStateVersion=de,X.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.lightProbe.value=G.state.probe,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.directionalShadowMap.value=G.state.directionalShadowMap,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotShadowMap.value=G.state.spotShadowMap,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMap.value=G.state.pointShadowMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function nl(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Qa.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function il(A,H){const W=Se.get(A);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Yf(A,H,W,X,G){H.isScene!==!0&&(H=ue),We.resetTextureUnits();const ie=H.fog,de=X.isMeshStandardMaterial?H.environment:null,_e=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:br,be=(X.isMeshStandardMaterial?xt:Rt).get(X.envMap||de),Ie=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,it=!!W.morphAttributes.color;let bt=oi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(bt=b.toneMapping);const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=ct!==void 0?ct.length:0,Le=Se.get(X),dt=u.state.lights;if(Re===!0&&(q===!0||A!==M)){const Nt=A===M&&X.id===E;se.setState(X,A,Nt)}let Ze=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==dt.state.version||Le.outputColorSpace!==_e||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==be||X.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==se.numPlanes||Le.numIntersection!==se.numIntersection)||Le.vertexAlphas!==Ie||Le.vertexTangents!==ke||Le.morphTargets!==Ce||Le.morphNormals!==je||Le.morphColors!==it||Le.toneMapping!==bt||Le.morphTargetsCount!==at)&&(Ze=!0):(Ze=!0,Le.__version=X.version);let jt=Le.currentProgram;Ze===!0&&(jt=ba(X,H,G));let Bi=!1,Yt=!1,Rr=!1;const pt=jt.getUniforms(),en=Le.uniforms;if(ye.useProgram(jt.program)&&(Bi=!0,Yt=!0,Rr=!0),X.id!==E&&(E=X.id,Yt=!0),Bi||M!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",A.projectionMatrix),pt.setValue(N,"viewMatrix",A.matrixWorldInverse);const Gt=pt.map.cameraPosition;Gt!==void 0&&Gt.setValue(N,te.setFromMatrixPosition(A.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Yt=!0,Rr=!0)}if(G.isSkinnedMesh){pt.setOptional(N,G,"bindMatrix"),pt.setOptional(N,G,"bindMatrixInverse");const Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(N,"boneTexture",Nt.boneTexture,We))}G.isBatchedMesh&&(pt.setOptional(N,G,"batchingTexture"),pt.setValue(N,"batchingTexture",G._matricesTexture,We),pt.setOptional(N,G,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",G._indirectTexture,We),pt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",G._colorsTexture,We));const tn=W.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&re.update(G,W,jt),(Yt||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,pt.setValue(N,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(en.envMap.value=be,en.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(en.envMapIntensity.value=H.environmentIntensity),Yt&&(pt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&Kf(en,Rr),ie&&X.fog===!0&&$.refreshFogUniforms(en,ie),$.refreshMaterialUniforms(en,X,k,B,u.state.transmissionRenderTarget[A.id]),Qa.upload(N,nl(Le),en,We)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qa.upload(N,nl(Le),en,We),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(N,"center",G.center),pt.setValue(N,"modelViewMatrix",G.modelViewMatrix),pt.setValue(N,"normalMatrix",G.normalMatrix),pt.setValue(N,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Nt=X.uniformsGroups;for(let Gt=0,Rs=Nt.length;Gt<Rs;Gt++){const pi=Nt[Gt];Ge.update(pi,jt),Ge.bind(pi,jt)}}return jt}function Kf(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Jf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,H,W){const X=Se.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=H,Se.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const W=Se.get(A);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};const Zf=N.createFramebuffer();this.setRenderTarget=function(A,H=0,W=0){P=A,S=H,C=W;let X=!0,G=null,ie=!1,de=!1;if(A){const be=Se.get(A);if(be.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(be.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(be.__hasExternalTextures)We.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ce=A.depthTexture;if(be.__boundDepthTexture!==Ce){if(Ce!==null&&Se.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(de=!0);const ke=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?G=ke[H][W]:G=ke[H],ie=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?G=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[W]:G=ke,R.copy(A.viewport),w.copy(A.scissor),L=A.scissorTest}else R.copy(ee).multiplyScalar(k).floor(),w.copy(le).multiplyScalar(k).floor(),L=me;if(W!==0&&(G=Zf),ye.bindFramebuffer(N.FRAMEBUFFER,G)&&X&&ye.drawBuffers(A,G),ye.viewport(R),ye.scissor(w),ye.setScissorTest(L),ie){const be=Se.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,W)}else if(de){const be=H;for(let Ie=0;Ie<A.textures.length;Ie++){const ke=Se.get(A.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,ke.__webglTexture,W,be)}}else if(A!==null&&W!==0){const be=Se.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(A,H,W,X,G,ie,de,_e=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){ye.bindFramebuffer(N.FRAMEBUFFER,be);try{const Ie=A.textures[_e],ke=Ie.format,Ce=Ie.type;if(!Oe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-X&&W>=0&&W<=A.height-G&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(H,W,X,G,Te.convert(ke),Te.convert(Ce),ie))}finally{const Ie=P!==null?Se.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,H,W,X,G,ie,de,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be)if(H>=0&&H<=A.width-X&&W>=0&&W<=A.height-G){ye.bindFramebuffer(N.FRAMEBUFFER,be);const Ie=A.textures[_e],ke=Ie.format,Ce=Ie.type;if(!Oe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(H,W,X,G,Te.convert(ke),Te.convert(Ce),0);const it=P!==null?Se.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,it);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await td(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(je),N.deleteSync(bt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,W=0){const X=Math.pow(2,-W),G=Math.floor(A.image.width*X),ie=Math.floor(A.image.height*X),de=H!==null?H.x:0,_e=H!==null?H.y:0;We.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,de,_e,G,ie),ye.unbindTexture()};const Qf=N.createFramebuffer(),$f=N.createFramebuffer();this.copyTextureToTexture=function(A,H,W=null,X=null,G=0,ie=null){ie===null&&(G!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=G,G=0):ie=0);let de,_e,be,Ie,ke,Ce,je,it,bt;const ct=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(W!==null)de=W.max.x-W.min.x,_e=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,ke=W.min.y,Ce=W.isBox3?W.min.z:0;else{const tn=Math.pow(2,-G);de=Math.floor(ct.width*tn),_e=Math.floor(ct.height*tn),A.isDataArrayTexture?be=ct.depth:A.isData3DTexture?be=Math.floor(ct.depth*tn):be=1,Ie=0,ke=0,Ce=0}X!==null?(je=X.x,it=X.y,bt=X.z):(je=0,it=0,bt=0);const at=Te.convert(H.format),Le=Te.convert(H.type);let dt;H.isData3DTexture?(We.setTexture3D(H,0),dt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(We.setTexture2DArray(H,0),dt=N.TEXTURE_2D_ARRAY):(We.setTexture2D(H,0),dt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const Ze=N.getParameter(N.UNPACK_ROW_LENGTH),jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Bi=N.getParameter(N.UNPACK_SKIP_PIXELS),Yt=N.getParameter(N.UNPACK_SKIP_ROWS),Rr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ce);const pt=A.isDataArrayTexture||A.isData3DTexture,en=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const tn=Se.get(A),Nt=Se.get(H),Gt=Se.get(tn.__renderTarget),Rs=Se.get(Nt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let pi=0;pi<be;pi++)pt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,G,Ce+pi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(H).__webglTexture,ie,bt+pi)),N.blitFramebuffer(Ie,ke,de,_e,je,it,de,_e,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Se.has(A)){const tn=Se.get(A),Nt=Se.get(H);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Qf),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,$f);for(let Gt=0;Gt<be;Gt++)pt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tn.__webglTexture,G,Ce+Gt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,tn.__webglTexture,G),en?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,ie,bt+Gt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,ie),G!==0?N.blitFramebuffer(Ie,ke,de,_e,je,it,de,_e,N.COLOR_BUFFER_BIT,N.NEAREST):en?N.copyTexSubImage3D(dt,ie,je,it,bt+Gt,Ie,ke,de,_e):N.copyTexSubImage2D(dt,ie,je,it,Ie,ke,de,_e);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else en?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(dt,ie,je,it,bt,de,_e,be,at,Le,ct.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(dt,ie,je,it,bt,de,_e,be,at,ct.data):N.texSubImage3D(dt,ie,je,it,bt,de,_e,be,at,Le,ct):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,je,it,de,_e,at,Le,ct.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,je,it,ct.width,ct.height,at,ct.data):N.texSubImage2D(N.TEXTURE_2D,ie,je,it,de,_e,at,Le,ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ze),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rr),ie===0&&H.generateMipmaps&&N.generateMipmap(dt),ye.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){S=0,C=0,P=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const xe=-6.48,ir=O;function _r(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const r=new ui(n);return r.colorSpace=mt,r.anisotropy=8,r}function $1(i,e){const t=_r(1024,1024,n=>{const r=e==="yard";if(n.fillStyle="#53504b",n.fillRect(0,0,1024,1024),e==="soffit"){for(let s=0;s<64;s++)for(let o=0;o<32;o++)n.fillStyle="#857e73",n.fillRect(o*32,s*16,30,13),n.fillStyle="#a59e92",n.fillRect(o*32,s*16,30,2),n.fillStyle="#4d4840",n.fillRect(o*32+2,s*16+3,26,8);for(let s=128;s<1024;s+=256)for(let o=128;o<1024;o+=256)n.fillStyle="#d2cab9",n.fillRect(s-26,o-26,52,52),n.fillStyle="#66615a",n.fillRect(s-22,o-22,44,44),n.fillStyle="#fff7d8",n.fillRect(s-12,o-12,24,24);return}for(let s=0;s<16;s++)for(let o=-1;o<8;o++){const c=o*128+(r&&s%2?64:0),l=s*64,h=(r?181:210)+i()*(r?25:12)-(r&&i()<.15?32:0);n.fillStyle="#dfdbd6",n.fillRect(c,l,127,63),n.fillStyle="rgb("+h+","+(h-4)+","+(h-9)+")",n.fillRect(c+1.2,l+1.2,125.8,61.8);for(let f=0;f<16;f++)n.fillStyle="rgba(72,61,50,.012)",n.fillRect(c+i()*118,l,i()*9,62)}if(r)for(let s=0;s<1024;s+=512){n.fillStyle="#a19d95",n.fillRect(s,0,30,1024);for(let o=0;o<=30;o+=15)n.fillStyle="#605d56",n.fillRect(s+o,0,o===15?3:1,1024)}const a=n.getImageData(0,0,1024,1024);for(let s=0;s<a.data.length;s+=4){const o=(i()-.5)*(r?39:25);for(let c=0;c<3;c++)a.data[s+c]+=o}n.putImageData(a,0,0)});return t.wrapS=t.wrapT=Xn,t}function eb(i,e){let t=1911;const n=()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296,r=new Map,a=new Pn,s=new hi(1,1,1,8),o=new Oc(1);function c(w,L,I,U,F,B){r.has(w)||r.set(w,new Map);const k=r.get(w);k.has(L)||k.set(L,[]),k.get(L).push({matrix:new Ye().compose(new ir(...U),B,new ir(...F)),color:new De(I)})}function l(){for(const[w,L]of r)for(const[I,U]of L){const F=new tc(I,w,U.length);U.forEach(({matrix:B,color:k},j)=>{F.setMatrixAt(j,B),F.setColorAt(j,k)}),F.receiveShadow=!0,F.castShadow=!w.transparent&&w!==x,i.add(F)}r.clear()}function h(w){const L=new Wa({map:$1(n,w),specular:w==="yard"?2631460:1118480,shininess:13});return L.customProgramCacheKey=()=>w,L.onBeforeCompile=I=>{I.vertexShader=`varying vec3 vPlace;
`+I.vertexShader.replace("#include <project_vertex>",`
        vec4 tilePos=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          tilePos=instanceMatrix*tilePos;
        #endif
        vPlace=(modelMatrix*tilePos).xyz;
        vec3 n=abs(inverseTransformDirection(transformedNormal,viewMatrix));
        vec2 st=n.y>.69?vPlace.xz:n.z>n.x?vPlace.xy:vPlace.zy;
        vMapUv=st/${w==="yard"?"9.6":w==="soffit"?"12.8":"10.4"};
        #include <project_vertex>`),I.fragmentShader=`varying vec3 vPlace;
`+I.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float d = min(-vPlace.z, 66.+vPlace.z);
        float roof = smoothstep(-5.,20.,d)*(1.-smoothstep(22.,35.,abs(vPlace.x)));
        diffuseColor.rgb*=mix(vec3(1.), vec3(.56,.62,.69),roof);
        ${w==="yard"?`
        float edge = min(28.7+vPlace.x, length(vPlace.xz-vec2(62.,-32.))-45.);
        float ao=smoothstep(-.4,1.8,edge);
        diffuseColor.rgb*=mix(1.,.67+.33*ao,smoothstep(0.,4.,-vPlace.z));
        `:`
        diffuseColor.rgb*=.78+.22*smoothstep(0.,1.6,abs(vPlace.y));
        `}
        `)},L}const f=h("stone"),d=h("yard"),m=h("soffit"),v=new qr,_=new Wa({specular:6709596,shininess:42}),g=new Wa({envMap:e,combine:So,reflectivity:.14,specular:12771812,shininess:80});g.customProgramCacheKey=()=>"curtainwall",g.onBeforeCompile=w=>{w.vertexShader=`varying vec3 facade;
`+w.vertexShader.replace("#include <project_vertex>",`
      vec4 pane=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        pane=instanceMatrix*pane;
      #endif
      facade=(modelMatrix*pane).xyz;
      #include <project_vertex>`),w.fragmentShader=`varying vec3 facade;
`+w.fragmentShader.replace("#include <envmap_fragment>",`
      #include <envmap_fragment>
      vec3 toEye=normalize(cameraPosition-facade);
      float edge=1.-abs(dot(toEye,inverseTransformDirection(normal,viewMatrix)));
      float shade=smoothstep(-4.,18.,-facade.z)*(1.-smoothstep(22.,32.,abs(facade.x)));
      float low=1.-smoothstep(1.,3.,facade.y);
      outgoingLight*=mix(vec3(.68,1.,1.),vec3(.37,.59,.69),shade*(.46+.54*low));
      outgoingLight+=vec3(.051,.078,.086)*edge;
      outgoingLight*=1.-shade*smoothstep(9.,23.,facade.y)*.67;
    `)};const u=new Wa({transparent:!0,opacity:.36,color:10016470,envMap:e,combine:So,reflectivity:.4,depthWrite:!1}),x=new Xt;function p(w,L,I,U,F,B,k,j,Z=0,ee=0){c(w,a,L,[I,U,F],[B,k,j],new _n().setFromEuler(new Ft(0,Z,ee,"YXZ")))}function b(w,L,I,U,F,B,k,j){c(w,o,L,[I,U,F],[B,k,j],new _n().setFromAxisAngle(new ir(0,1,0),n()*6.28))}function y(w,L,I,U,F,B=!1){const k=new ir(...F).sub(new ir(...U));c(w,B?a:s,L,[(U[0]+F[0])/2,(U[1]+F[1])/2,(U[2]+F[2])/2],[B?2*I:I,k.length(),B?2*I:I],new _n().setFromUnitVectors(new ir(0,1,0),k.normalize()))}function S(w,L,I,U,F,B,k=0,j=!1){const Z={map:w,transparent:!0,alphaTest:.15,depthWrite:!1},ee=new Je(new Et(F,B),j?new Xt(Z):new qr(Z));ee.position.set(L,I,U),ee.rotation.y=k,ee.receiveShadow=!0,i.add(ee)}function C(w,L,I,U,F,B,k,j=0,Z="#282825"){S(_r(1024,192,ee=>{ee.fillStyle=Z,ee.textAlign="center",ee.font='700 90px "SUIT","Malgun Gothic",sans-serif',ee.fillText(w,512,96,980),ee.font="500 42px Arial",ee.fillText(L,512,162,980)}),I,U,F,B,k,j)}const P=_r(128,128,w=>{const L=w.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(20,15,10,.68)"),L.addColorStop(.47,"rgba(20,15,10,.34)"),L.addColorStop(1,"rgba(20,15,10,0)"),w.fillStyle=L,w.fillRect(0,0,128,128)}),E=new Xt({map:P,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),M=new Et;function R(w,L,I,U,F,B=0){c(E,M,16777215,[w,L+.015,I],[U,F,1],new _n().setFromEuler(new Ft(-Math.PI/2,B,0,"YXZ")))}return{scene:i,rnd:n,build:l,box:p,dot:b,line:y,decal:S,sign:C,ao:R,stone:f,yard:d,soffit:m,plain:v,metal:_,glass:g,clear:u,glow:x,instance:c}}const rn=Math.PI;function tb(i){const{box:e,stone:t,metal:n,glass:r,clear:a,plain:s,glow:o,soffit:c,line:l,sign:h,rnd:f,ao:d,decal:m}=i,v=9605774,_=3619386,g=16382454;e(t,g,0,25.3,-33,96,6.2,66),e(c,16776699,0,22.19,-33,58,.08,65);for(const p of[-.85,-65])e(n,11974061,0,21.93,p,58,.65,.7);e(t,g,-44,11.1,-33,30,22.2,66),e(t,g,37.5,11.1,-2,17,22.2,4);for(const[p,b]of[[-58,-29],[29,46],[61,96]])for(let y=.62;y<10;y+=1.25)for(let S=p+.38;S<b;S+=.78){const C=.08+f()*.12;e(s,[13158076,13684165,12960441,14210508][Math.floor(f()*4)],S,y,C*.5,.766,1.24,C)}e(t,g,-97,10.6,-38,78,27,72),e(t,g,-146,8,-46,20,24,56),e(t,g,-92,3.75,11,90,7.5,27);for(let p=0;p<54;p++)for(let b=0;b<10;b++)e(r,[3560529,3692631,4680038,3232593][Math.floor(f()*4)],-135.25+p*1.44,b*2.47+1.23,-1.6,1.407,2.434,.42);for(let p=0;p<11;p++)e(n,_,-97,2.47*p,-1.34,78,.08,.17);for(let p=0;p<7;p++)e(n,3358011,-97,24.78,-2-p*.7,78,.08,.16);e(t,g,130,14.2,-34,168,28.4,68),e(t,g,231,11,-32,34,23,48),e(t,g,96,12,-49,109,25,40),e(t,g,83,12,-30,69,25,34),e(t,g,96,12,-13,45,24,26),e(s,5065544,48,11.3,.045,12,14,.09),e(r,3228998,48,15.6,.11,11.7,5.2,.08),e(t,11645356,48,8.8,.115,11.8,8,.09);for(const p of[42.2,53.8])e(n,_,p,11,.36,.18,14,.42);for(const p of[94,185,193,201]){e(r,2512468,p,14,.74,4,20,1.6);for(let b=0;b<=12;b++)e(n,v,p,4+b*1.67,1.64,4,.09,.24);for(const b of[-2,2])e(t,g,p+b,14,1,.48,20,2)}e(n,_,136,4,.2,39,8,1);for(let p=0;p<60;p++)e(n,10327432,117+p*.64,4,.84,.16,8,.24);l(r,3490887,20,[45,27,-32],[45,34.98,-32]),l(s,4079681,22,[45,34.98,-32],[45,36.6,-32]);for(let p=0;p<50;p++){const b=p*2*rn/50,y=45+20*Math.cos(b),S=-32+20*Math.sin(b);l(n,v,.11,[y,28,S],[y,35,S])}const u=(p,b,y=0)=>[62-(45-b*.095+y)*Math.cos(p),b,-32+(45-b*.095+y)*Math.sin(p)],x=.044;for(let p=-17;p<18;p++){const b=p*x;for(let y=0;y<8;y++){const S=1.4+2.8*y,[C,,P]=u(b,S),E=y<2?2377547:y===2?5407626:y>5?2769738:4352883;e(r,E,C,S,P,1.994-S*.0042,2.81,.17,b-rn/2);for(const[M,R]of[[S-1.4,.23],[S+1.4,.23]]){const[w,,L]=u(b,M,R);e(n,7765627,w,M,L,2-M*.0042,.074,.13,b-rn/2)}}l(n,7567479,.086,u(b-x/2,0,.23),u(b-x/2,22.4,.23),!0);for(const y of[7.63,21.64]){const[S,,C]=u(b,y,.48);e(n,7172723,S,y,C,2.052-y*.0042,.24,.37,b-rn/2),l(n,v,.067,u(b,y),u(b,y,.78))}}e(t,15065302,16.8,3.86,-24.8,4,2.5,23),e(s,4011049,19.59,1.35,-24.8,.44,2.7,22),e(s,8549476,17.4,.03,-24.8,4.6,.07,22),e(s,7826260,17.5,2.58,-24.8,4.5,.04,22);for(let p=0;p<9;p++){const b=-33.44+2.15*p;e(o,16768942,17.4,2.54,b,2.1,.04,.058),e(n,10261890,19.28,1.3,b,.18,2.6,.1),e(o,6772288,19.27,1.62,b+.67,.041,1.11,1),e(s,10915430,19.01,1.4,b,.05,.85,.41)}e(t,g,17,2.53,-35.42,4.46,5.06,2.04),e(t,g,18,2.53,-14.28,6.45,5.06,2);for(let p=0;p<16;p++){const b=-33.8+p*1.2,y=[3,7,8,11].includes(p);e(y?r:a,y?1143394:7382943,15.72,1.31,b,.095,2.63,1.18);for(const S of[.09,.92,2.16,2.56])e(n,v,15.64,S,b,.12,.065,1.18);e(n,v,15.63,1.31,b-.58,.12,2.6,.07),e(n,12697268,15.49,1.11,b-.43,.05,.68,.055),y&&h("입구","ENTRANCE",15.6,1.5,b,.84,.41,-rn/2,"white")}h("상 설 전 시 관       특 별 전 시 실 2","PERMANENT EXHIBITIONS         SPECIAL EXHIBITION GALLERY 2",14.77,3.72,-24.8,11.6,1.21,-rn/2),d(15.3,0,-25,4,25);for(const p of[-33,-17]){e(n,_,14.34,.93,p,.43,1.86,.8),e(s,15130834,14.11,1,p,.04,1.58,.66),h("입구","ENTRANCE",14.08,1.52,p,.56,.27,-rn/2),h("상설전시관","Permanent exhibitions",14.08,1.09,p,.56,.15,-rn/2);for(let b=0;b<5;b++)e(s,6380108,14.073,.91-b*.047,p,.03,.015,.43-.018*b);d(14.3,0,p,1.68,2)}for(let p=0;p<28;p++)for(let b=0;b<9;b++)e(r,b>5?1125683:1916228,-28.8,1.24+b*2.48,-1.23-p*2.3,.2,2.44,2.27);for(let p=0;p<=28;p++)e(n,5462877,-28.63,11.1,-.18-p*2.3,.11,22,.085);for(let p=0;p<=9;p++)e(n,8159872,-28.6,p*2.48,-32.4,.08,.082,64.3);e(t,12236462,-25.2,16.53,-36,7.4,9.5,46),e(r,1585202,-21.4,16.56,-36,.35,9.55,46);for(let p=0;p<25;p++)e(n,7964033,-21.1,16.63,-13.04-p*1.91,.112,9.58,.11);e(t,13223098,-25.3,4.7,-43,6.9,1.45,36),e(a,16777215,-21.82,5.97,-43,.07,1.06,36),e(n,v,-21.8,6.51,-43,.065,.06,36),e(t,g,-28.12,3.68,-15,1.24,1.97,23),h("특별전시실 1     어린이박물관","SPECIAL EXHIBITIONS       CHILDREN’S MUSEUM",-27.47,3.65,-15,12.5,1.08,rn/2);for(let p=0;p<34;p++)e(n,4802887,-20.8,p*.16+.04,-30-p*.35,2.36,.19,.36);for(const p of[-22.04,-19.56])e(n,v,p,2.53,-35.84,13.18,1.45,.18,rn/2,.429),l(s,2697506,.064,[p,.98,-29.78],[p,6.48,-41.86]);e(s,3420977,-20.96,3.14,-49.55,9.8,6.28,1.5),m(_r(1024,512,p=>{const b=p.createLinearGradient(0,0,1024,512);b.addColorStop(0,"#162f34"),b.addColorStop(1,"#7aa09b"),p.fillStyle=b,p.fillRect(0,0,1024,512);for(let y=0;y<76;y++)p.strokeStyle="rgba(226,203,153,.68)",p.beginPath(),p.ellipse(770,252,121+y*1.85,145+y*2.8,.62+y*.008,0,rn*2),p.stroke();p.fillStyle="#e8e5dc",p.font="26px SUIT, sans-serif",p.fillText("국립중앙박물관",62,78),p.font="bold 72px serif",p.fillText("사유의 방",62,248),p.font="italic 34px Georgia",p.fillText("A Room of Quiet Contemplation",64,316),p.font="26px sans-serif",p.fillText("상설전시관   2F   →",64,451)}),-20.96,3.33,-48.77,9.35,4.68,0,!0);for(let p=0;p<28;p++)e(t,14539990,0,.075+p*.15,-35.2-p*.4,31,.15,.41),e(s,9472387,0,.124+p*.15,-34.991-p*.4,31,.027,.02);e(t,g,0,2.1,-55.6,31,4.2,18.8);for(const p of[-1,1]){const b=p*15.9;e(t,g,b,2.2,-40.6,12.6,1.18,.78,rn/2,.36),e(t,g,b,2.52,-55.6,.78,5.04,18.8);const y=p*13.2;l(n,v,.042,[y,.85,-34.76],[y,5.17,-46.31]);for(let S=0;S<8;S++)l(n,v,.03,[y,.6*S,-35-S*1.6],[y,.94+.6*S,-35-S*1.6])}e(a,g,0,4.79,-64.99,31,1.18,.07),e(n,v,0,5.41,-64.98,31,.074,.09);for(let p=-7;p<=7;p++)e(n,v,p*2,4.8,-64.9,.055,1.2,.055);for(let p=-33;p<-15;p+=2.4)e(o,16769454,15.22,2.599,p,.09,.028,.35)}class _s extends Je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;const n=this,r=t.color!==void 0?new De(t.color):new De(8355711),a=t.textureWidth||512,s=t.textureHeight||512,o=t.clipBias||0,c=t.shader||_s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new ni,f=new O,d=new O,m=new O,v=new Ye,_=new O(0,0,-1),g=new lt,u=new O,x=new O,p=new lt,b=new Ye,y=this.camera,S=new li(a,s,{samples:l,type:wr}),C=new qt({name:c.name!==void 0?c.name:"unspecified",uniforms:$h.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=b,this.material=C,this.onBeforeRender=function(P,E,M){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(M.matrixWorld),v.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(v),u.subVectors(d,m),u.dot(f)>0===!0&&this.forceUpdate===!1)return;u.reflect(f).negate(),u.add(d),v.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(v),_.add(m),x.subVectors(d,_),x.reflect(f).negate(),x.add(d),y.position.copy(u),y.up.set(0,1,0),y.up.applyMatrix4(v),y.up.reflect(f),y.lookAt(x),y.far=M.far,y.updateMatrixWorld(),y.projectionMatrix.copy(M.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(y.projectionMatrix),b.multiply(y.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(y.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const w=y.projectionMatrix;p.x=(Math.sign(g.x)+w.elements[8])/w.elements[0],p.y=(Math.sign(g.y)+w.elements[9])/w.elements[5],p.z=-1,p.w=(1+w.elements[10])/w.elements[14],g.multiplyScalar(2/g.dot(p)),w.elements[2]=g.x,w.elements[6]=g.y,w.elements[10]=g.z+1-o,w.elements[14]=g.w,n.visible=!1;const L=P.getRenderTarget(),I=P.xr.enabled,U=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(S),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(E,y),P.xr.enabled=I,P.shadowMap.autoUpdate=U,P.setRenderTarget(L);const F=M.viewport;F!==void 0&&P.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}_s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const nb=[[-75,110],[-72,99],[-62,87],[-45,79],[-24,75],[-12,75],[5,77],[20,81],[33,95],[41,91],[46,109],[54,123],[55,135],[42,152],[26,158],[5,160],[-4,159],[-24,154],[-40,148],[-51,142],[-60,136],[-69,126]],ib=new Nc(nb.map(([i,e])=>new O(i,0,e)),!0),ri=ib.getPoints(216);function rb(i,e){let t=!1;for(let n=1;n<ri.length;n++){const r=ri[n-1],a=ri[n];r.z>e!=a.z>e&&i<(a.x-r.x)*(e-r.z)/(a.z-r.z)+r.x&&(t=!t)}return t}function ab(i){const e=new fa(ri.map(c=>new he(c.x,-c.z))),t={name:"Mirror Pond",uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null},time:{value:0}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 screen;
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        screen=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float time;
      varying vec4 screen;
      varying vec3 world;
      float hash(vec2 p){
        vec3 n=fract(p.xyx*vec3(.1031,.1030,.0973));
        n+=dot(n,n.yzx+33.33);
        return fract((n.x+n.y)*n.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main(){
        vec3 v=normalize(cameraPosition-world);
        vec2 p=world.xz*vec2(1.9,5.7);
        float a=noise(p+time*vec2(.16,.63))-.5;
        float b=noise(p*2.3-time*vec2(.4,.74))-.5;
        float c=noise(p*.42+vec2(time*.13,0.))-.5;
        float wave=a+b*.47+c*.7;
        vec2 uv=screen.xy/screen.w+vec2(b,.2+wave*2.1)*vec2(.003,.006);
        vec3 refl=texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
        float f=.24+.64*pow(1.-clamp(v.y+.11*wave,0.,1.),2.);
        vec3 tint=vec3(.029,.1,.079)*(.84+wave*.21);
        vec3 col=mix(tint,refl*vec3(.68,.82,.76),f);
        col+=vec3(.06,.065,.05)*smoothstep(.55,.95,wave);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},n=new _s(new Tr(e),{shader:t,textureWidth:1024,textureHeight:576,multisample:0,clipBias:1e-4});n.rotation.x=-Math.PI/2,n.position.y=xe-.32,i.scene.add(n);const r=n.onBeforeRender.bind(n),a=new Ye,s=new Ye;let o=!0;return n.onBeforeRender=(...c)=>{const l=c[2];!o&&a.equals(l.matrixWorld)&&s.equals(l.projectionMatrix)||(a.copy(l.matrixWorld),s.copy(l.projectionMatrix),r(...c),o=!1)},{pond:n,update:(c,l)=>{n.visible=l.position.z>7,n.material.uniforms.time.value=c}}}function sb(i){const{scene:e,box:t,metal:n,stone:r,plain:a,yard:s,glass:o,ao:c,sign:l,line:h}=i,f=new fa([[-270,-335],[320,-335],[320,190],[-270,190]].map(([u,x])=>new he(u,x)));f.holes.push(new rc(ri.map(u=>new he(u.x,-u.z))));const d=new Je(new Tr(f),s);d.rotation.x=-Math.PI/2,d.position.y=xe,d.receiveShadow=!0,e.add(d);for(let u=1;u<ri.length;u++){const x=ri[u-1],p=ri[u],b=x.clone().lerp(p,.5),y=Math.atan2(x.z-p.z,p.x-x.x),S=x.distanceTo(p);t(r,12302254,b.x,xe-.32,b.z,S+.024,.7,.26,y),t(a,11052444,b.x,xe+.06,b.z,S+.024,.071,.36,y),u%8===0&&u>131&&(t(n,4408903,b.x,xe+.14,b.z,.65,.1,.28,y),t(a,15326928,b.x,xe+.199,b.z,.5,.024,.045,y))}t(r,11381410,55,xe+1,76,46,3,17,-.2),t(o,1979705,53.4,xe+3,81,46,3.4,10,-.2),t(r,14209739,55,xe+5,75,54,1.2,21,-.2);for(let u=-6;u<=6;u++){const x=u*3.4;t(n,5920848,52.34+x,xe+3,86+x*.203,.12,2.95,.13)}t(r,13421758,48,xe-.2,88,31,1,10,-.2),l("거울못 식당","MIRROR POND RESTAURANT",42,xe+4.94,83.37,10,1,-.2);const m=[];function v(u,x,p){const b=Math.cos(p),y=Math.sin(p);for(let S=-2;S<=2;S++)t(a,7881516,u+y*S*.105,xe+.436,x+b*S*.105,3.4,.072,.093,p);for(const S of[-1.44,1.44])t(r,14144713,u+S*b,xe+.2,x-S*y,.24,.4,.56,p);c(u,xe,x,5,1.6,p);for(let S=-1;S<=1;S++)m.push({x:u+S*b*1.17,z:x-S*y*1.17,r:.76})}for(const[u,x,p]of[[-54,153,-.38],[-69,144,-.7],[-80,132,-1.26],[-84,114,-1.47],[-41,161,-.21],[-20,166,-.25],[-96,94,-1.51]])v(u,x,p);function _(u,x,p){t(r,14736338,u,xe+.1,x,.79,.2,.79),t(n,9209987,u,xe+p*.5,x,.53,p,.53),t(a,14212311,u,xe+p+.83,x,.52,1.66,.52);for(const b of[-.248,.248])for(const y of[-.248,.248])t(n,6381657,u+b,xe+p+.83,x+y,.04,1.68,.04);for(const b of[.04,1.66])t(n,5790040,u,xe+p+b,x,.56,.07,.56);c(u,xe,x,2.7,2.7),m.push({x:u,z:x,r:.7})}for(let u=0;u<9;u++)_(-100+6*u,96+u*10.1,3.6+u%3*.6);t(n,3620414,-71,xe+.78,139,1.69,1.56,.19,.83),l("거울못","MIRROR POND",-70.91,xe+1.22,139.08,1.53,.39,.83,"#eee9db"),l("↖   열린마당","OPEN PLAZA",-70.91,xe+.59,139.08,1.36,.3,.83,"#e2ce94"),c(-71,xe,139,3,2),m.push({x:-71,z:139,r:1});const g=[[-2,162],[3,150],[-5,141],[-14,132]];for(const[u,x,p]of[[-10,136,8],[-2,142,8],[6,148,9],[15,148,7],[23,147,7],[28,147,5]]){h(a,5922883,p,[u,xe-.55,x],[u,xe+.24,x]);for(let b=0;b<15;b++){const y=b*Math.PI*2/15,S=.35+.56*i.rnd(),C=u+p*Math.cos(y),P=x+p*Math.sin(y),E=1+i.rnd();C<8&&(Math.abs(P-C-146)<5||Math.abs(C-3)<4&&P>146)||i.dot(a,6841685,C,xe-.14,P,E,S,1.2)}}for(let u=1;u<g.length;u++){const[x,p]=g[u-1],[b,y]=g[u],S=Math.atan2(p-y,b-x),C=Math.hypot(b-x,y-p);if(t(r,15131612,(x+b)/2,xe+.159,(p+y)/2,C+1.5,.3,2.7,S),u===1)for(const P of[-1,1]){const E=Math.sin(S)*P*1.3,M=Math.cos(S)*P*1.3;h(n,6444103,.045,[x+E,xe+1.24,p+M],[b+E,xe+1.24,y+M]);for(let R=0;R<=7;R++)h(n,6444103,.05,[x+E+(b-x)*R/7,xe+.3,p+M+(y-p)*R/7],[x+E+(b-x)*R/7,xe+1.24,p+M+(y-p)*R/7])}}return{...ab(i),blocks:m,path:g}}function ob(i){const{line:e,box:t,plain:n,metal:r,sign:a,ao:s}=i,o=-15,c=131,l=xe,h=Math.PI,f=(v,_,g)=>[o+Math.cos((v+.5)*h/4)*_,l+g,c+Math.sin((v+.5)*h/4)*_],d=(v,_,g,u)=>{for(let x=0;x<8;x++){const[p,b,y]=f(x-.5,_*.924,v);t(n,g,p,b,y,_*.77,u,.2,h/2-x*h/4)}};e(n,9864563,4,[o,l+.28,c],[o,l+.44,c]),e(n,9855294,3.86,[o,l+.44,c],[o,l+.55,c]),d(.45,4.04,12561805,.18),d(.57,3.85,7356964,.12);for(let v=0;v<8;v++){e(n,8023643,.32,f(v,3.68,-.6),f(v,3.68,.34)),e(n,9518376,.178,f(v,3.36,.54),f(v,3.36,3.75)),e(n,11839634,.285,f(v,3.36,.53),f(v,3.36,.78));for(let g=0;g<4;g++)e(n,g%2?9518376:1923144,.18+g*.066,f(v,3.36,3.12+g*.156),f(v,3.36,3.26+g*.156));if(v!==1){e(n,9518376,.091,f(v,3.73,1.23),f(v-1,3.73,1.23)),e(n,9518376,.045,f(v,3.73,.75),f(v-1,3.73,.75));for(let g=0;g<=10;g++){const u=f(v-1,3.73,1),x=f(v,3.73,1),p=u[0]+(x[0]-u[0])*g*.1,b=u[2]+(x[2]-u[2])*g*.1;e(n,9518376,.033,[p,l+.56,b],[p,l+1.21,b])}}for(let g=0;g<=28;g++){const u=g/28,x=(b,y)=>{const S=f(v-1,b,y),C=f(v,b,y);return[S[0]+(C[0]-S[0])*u,l+y+Math.pow(Math.abs(u-.5)*2,2)*.068*b,S[2]+(C[2]-S[2])*u]},p=g===0||g===28?9357752:g%2?4163454:2648936;for(let b=0;b<6;b++){const y=S=>x(S*.872,4.12+2.52*Math.pow(1-S/6,1.86));e(r,p,g===0?.12:.084,y(b),y(b+1))}e(n,g%2?6509365:8472629,.074,x(2.86,3.56),x(5.17,3.96))}}d(3.37,3.62,7418144,.23),d(3.57,3.89,2449491,.22),d(3.76,4.22,10833459,.16),d(3.94,4.49,2381899,.2);const m=new hi(.08,5.03,2.59,8,1,!1,h/8);i.instance(n,m,2647389,[o,l+5.26,c],[1,1,1],new _n),e(r,4086609,.089,f(0,0,6.5),f(0,0,7.29));for(let v=0;v<3;v++)i.dot(r,4351579,o,l+6.75+v*.19,c,.26-.065*v,.12,.26-.065*v);t(n,2898742,o,l+3.18,c+3.67,1.35,.47,.1),a("靑 瓷 亭","",o,l+3.08,c+3.74,1.24,.47,0,"#f2d29c"),s(o,l+.55,c,7.5,7.5)}const cb=Math.PI,kt=(i,e,t)=>[-10-e*Math.sin(i),t,125-e*Math.cos(i)],cc=[.43,.735,1.03],lc=.0057,ar=(i,e=!1)=>cc.reduce((t,n)=>{const r=Math.min(15,Math.max(0,(i-n)/lc));return t-.144*(e?r:Math.floor(r+.001))},0);function lb(i){const{scene:e,stone:t,plain:n,metal:r,yard:a,line:s,box:o,ao:c,sign:l}=i,h=Array.from({length:48},(x,p)=>p*1.24/47).filter(x=>!cc.some(p=>x>p&&x<p+lc*15));for(const x of cc)for(let p=0;p<=15;p++)h.push(x+lc*p);h.sort((x,p)=>x-p);const f=[],d=[];let m=0;for(let x=1;x<h.length;x++){const p=h[x-1],b=h[x],y=(p+b)/2,S=ar(y),C=f.length/3;if(f.push(...kt(p,76,S),...kt(b,76,S),...kt(b,96,S),...kt(p,96,S)),d.push(C,C+2,C+1,C,C+3,C+2),S<m-.03){const[P,,E]=kt(p,86,S);o(n,10460308,P,S+.072,E,.038,.15,20.06,p),o(r,7895415,P,S+.134,E,.045,.019,20.06,p)}m=S;for(const P of[76,96]){if(P===96&&y<.39)continue;const[E,,M]=kt(y,P,0),R=(b-p)*P+.023;o(t,13157558,E,(S+xe)/2,M,R,S-xe+.18,.5,y),s(t,15263459,.18,kt(p,P,ar(p,!0)+.31),kt(b,P,ar(b,!0)+.31),!0);for(const w of[.78,.98])s(r,9671568,.034,kt(p,P,ar(p,!0)+w),kt(b,P,ar(b,!0)+w));x%3===0&&s(r,9606291,.035,kt(p,P,S+.25),kt(p,P,S+.98))}if(x%7===2&&b>.39&&b<1.18){const[P,,E]=kt(y,96,S+.38);o(r,5066576,P,S+2.97,E,.32,5.32,.32,y),o(n,14802902,P,S+6.31,E,.34,1.46,.34,y);for(const[M,R]of[[5.57,.18],[7.04,.08]])o(r,5000262,P,S+M,E,.44,R,.45,y)}}const v=new vt;v.setAttribute("position",new $e(f,3)),v.setIndex(d),v.computeVertexNormals();const _=new Je(v,a);_.receiveShadow=!0,e.add(_),o(a,16777215,-63,-.366,-20,106,.73,98),o(a,16777215,111,-.366,-18,242,.73,134),o(t,12367272,111,xe/2-.4,-18,242,-xe-.1,134);const g=[new he(-115,-28),new he(-10,-28),new he(-10,-29)];for(const x of h.filter(p=>p<=.43)){const[p,,b]=kt(x,95.96,0);g.push(new he(p,-b))}g.push(new he(-115,-37.72));const u=new Je(new Tr(new fa(g)),a);u.rotation.x=-cb/2,u.position.y=-.005,u.receiveShadow=!0,e.add(u),o(t,12959669,-79.5,xe*.5,37.4,71,-xe,.52),o(t,13815750,105,.43,48.71,230,.86,.57);for(let x=29;x<183;x+=10)o(t,15460835,x,.39,38,9.6,.78,3.25),o(n,5395521,x,.81,38,9.38,.06,3.12),c(x,0,38,15,5);for(let x=0;x<3;x++){const p=6+10.2*x;o(t,16777215,-39,.52,p,4.3,1.04,9.6),o(n,5325626,-39,1.05,p,4,.12,9.39);for(let b=0;b<68;b++){const y=-40.62+3.26*i.rnd(),S=p-4+i.rnd()*8;i.dot(n,3822873,y,1.15,S,.4,.31,.46),i.dot(n,i.rnd()>.4?15159330:15442737,y,1.48,S,.24,.16,.26)}c(-39,0,p,7,13)}for(let x=-12;x<15;x+=.6)for(let p=-1;p<=1;p++)o(n,13080366,x,.009,-25+p*.085,.582,.017,.054);for(let x=-25.2;x<=28;x+=.6)for(let p=-1;p<=1;p++)o(n,13081652,-12.38+p*.085,.012,x,.054,.022,.576);for(const[x,p,b]of[[-26,17,.21],[-30,38,-.76]]){o(r,2567473,x,1.71,p,1.84,3.42,.26,b),o(r,10259304,x,.1,p,2,.2,.43,b);const y=x+Math.sin(b)*.14,S=p+Math.cos(b)*.14;l("국립중앙박물관","NATIONAL MUSEUM OF KOREA",y,3.04,S,1.72,.37,b,"#fff8eb"),l("상설전시관    ↗","PERMANENT EXHIBITIONS",y,2.23,S,1.59,.41,b,"#f3d790"),l("←  특별전시실 1","SPECIAL EXHIBITIONS",y,1.52,S,1.59,.39,b,"white"),l("←  어린이박물관","CHILDREN’S MUSEUM",y,.84,S,1.59,.39,b,"white"),c(x,0,p,3.65,1.54,b)}}function hb(i,e){return(t,n)=>{if(n<-64.36||n>184||t<-113||t>175)return null;if(n<.45)return n<-34.7?Math.abs(t)>15.06||Math.abs(Math.abs(t)-13.2)<.34&&n>-46.6?null:Math.min(4.2,Math.max(0,(-35-n)*.375)):t<-27.03||t>28.42||Math.hypot(t-62,n+32)<45.74||n<-13&&t>15.06||n<-29&&t<-19.13||t>13.8&&[17,33].some(s=>Math.abs(n+s)<.8)?null:0;const r=Math.hypot(t+10,125-n),a=Math.atan2(-10-t,125-n);if(n>=28&&t<-10&&a>=0&&a<=1.24&&r>76.57&&r<95.42)return ar(a,!0);if(n<48.1&&(t>-10||a<=.43&&r>=76.57))return t<-42.32&&n<29.22||t<-39&&n>29.2||t>83&&n<3.1||t<-36.35&&n<31.1||Math.abs(t+26)<1.35&&Math.abs(n-17)<.92||Math.abs(t+30)<1.26&&Math.abs(n-38)<1.17||t>36&&t<56&&n<1.2||t>23&&Math.abs(n-38)<2.15?null:0;if(t>85||t<-106||n<52||t<-10&&a<1.24&&r>=75.35)return null;if(t>24&&n<100){const s=(t-55)*.98+(n-76)*.199,o=(n-76)*.98-(t-55)*.199;if(Math.abs(s)<24&&o>-10&&o<17.5)return null}if(n>=126&&t>-20&&t<6){if(Math.hypot(t+15,n-131)<2.96)return xe+.55;for(let o=1;o<e.length;o++){const[c,l]=e[o-1],[h,f]=e[o],d=h-c,m=f-l,v=Di.clamp(((t-c)*d+(n-l)*m)/(d*d+m*m),0,1);if(Math.hypot(t-c-v*d,n-l-v*m)<1.02)return xe+.31}}return rb(t,n)||i.some(s=>Math.hypot(s.x-t,s.z-n)<s.r)?null:xe}}function fb(i,e){const{line:t,plain:n,metal:r,box:a,instance:s,ao:o,rnd:c}=i,l=_r(512,512,w=>{w.fillStyle="#667533",w.fillRect(0,0,512,512);for(let L=0;L<33e3;L++){const I=c();w.fillStyle=I<.35?"#797937":I<.72?"#545d24":"#84874e",w.fillRect(512*c(),512*c(),c()*7,1+c()*3)}});l.wrapS=l.wrapT=Xn,l.repeat.set(.08,.08);const h=new qr({map:l});function f(w){const L=new fa(w.map(([U,F])=>new he(U,-F))),I=new Je(new Tr(L),h);I.rotation.x=-Math.PI/2,I.position.y=xe+.035,I.receiveShadow=!0,i.scene.add(I)}f([[-255,-295],[300,-295],[300,-96],[-255,-96]]),f([[-247,77],[-110,70],[-100,119],[-77,161],[-36,183],[17,187],[71,162],[66,116],[58,91],[69,73],[32,59],[13,68],[-43,71],[-63,80],[-77,92],[-82,91],[-60,42],[267,41],[270,320],[-250,310]]);const d=_r(384,384,w=>{for(let L=0;L<96;L++){const I=c()*Math.PI*2,U=Math.sqrt(c())*160,F=192+Math.cos(I)*U,B=192+Math.sin(I)*U;for(let k=0;k<24;k++){const j=c()*Math.PI*2,Z=Math.sqrt(c())*36,ee=F+Math.cos(j)*Z,le=B+Math.sin(j)*Z;if(Math.hypot(ee-192,le-192)>188)continue;const me=147+77*(384-le)/384+70*c()-29;w.fillStyle="rgb("+me+","+me+","+me+")",w.beginPath(),w.ellipse(ee,le,4+c()*6,2+c()*2,j,0,Math.PI*2),w.fill()}}});d.anisotropy=1;const m=new qr({map:d,side:Bt,alphaTest:.42,shadowSide:Bt,emissive:790535}),v=new Et,_=[5665587,8819259,7439159,6323500,10657852,8292401,6452792],g=[12668969,11419169,13399842,14194728,12024612,12805399];function u(w,L,I,U,F,B,k){const j=c()*x;for(let Z=0;Z<k;Z++){const ee=new _n().setFromEuler(new Ft((c()-.5)*1.36,j+Z*x/k,(c()-.5)*.65,"YXZ"));s(m,v,B,[w,L,I],[U,F,1],ee)}}const x=Math.PI;function p(w,L,I,U=xe,F=_,B=!1,k=!1){const j=F[Math.floor(c()*F.length)],Z=I*(c()-.5)*.115,ee=I*(c()-.5)*.12,le=Ue=>[w+Z*Ue,U+I*Ue,L+ee*Ue],me=k?5652529:4798251;if(!B){t(n,me,I*.02,le(0),le(.74));for(let Ue=0;Ue<4;Ue++)u(w+(c()-.5)*I*.34,U+(.55+Ue*.108)*I,L+(c()-.5)*I*.32,I*.69,I*.56,j,2);return}t(n,me,I*.021,le(0),le(.37)),t(n,me,I*.014,le(.35),le(.69)),t(n,me,I*.009,le(.65),le(.88));for(let Ue=0;Ue<10;Ue++){const Re=Ue*2.387+c()*.7,q=(k?.4:.29)+Ue*.05,Y=(.19+.14*c())*I*(1-.052*Ue),te=[w+Math.cos(Re)*Y*.53,U+I*(q+.113),L+Math.sin(Re)*Y*.53],ge=[w+Math.cos(Re)*Y,U+I*(q+(k?.17:.25)),L+Math.sin(Re)*Y];t(n,me,I*.008,le(q),te),t(n,me,I*.005,te,ge),u(...ge,Y*.79+I*.18,I*(k?.155:.31),j,3);for(const ue of[-1,1]){const Pe=[ge[0]+Math.sin(Re)*Y*.49*ue,ge[1]+.04*I,ge[2]-Math.cos(Re)*Y*.49*ue];t(n,me,I*.0033,te,Pe),u(...Pe,I*.27,I*(k?.125:.26),j,2)}}o(w,U,L,I*.67,I*.55),o(w,U,L,1.7,1.9),e.push({x:w,z:L,r:.54})}for(let w=0;w<26;w++){const L=.07+w*.039,I=70+c()*2;p(-10-I*Math.sin(L),125-I*Math.cos(L),4+6*L+c()*2.5,xe,[3955506,4480558,5595954],!0,!0)}for(let w=0;w<18;w++)p(-63+w*4.72,67+Math.cos(w*.44)*3,2.6+c()*3.4,xe,w%4?_:g,!0);for(let w=0;w<200;w++){const L=c()*1.12,I=61+14*c(),U=-10-I*Math.sin(L),F=125-I*Math.cos(L);(F<74||U<-65)&&u(U,xe+.66+c()*.32,F,2+c()*2,1+c()*1.6,w%16?6649141:12412199,3)}for(let w=0;w<60;w++){const L=-42+c()*62;u(L,xe+.52,68+c()*4,3.6,1.5,w%4?5661729:9800503,3)}for(let w=0;w<11;w++)p(29+w*12,38,4.8+c()*2.5,.84,_,!0);for(const[w,L,I]of[[-59,157,8],[-73,146,8.7],[-82,134,8],[-87,119,8],[-87,108,8],[-36,163,9],[-17,168,10],[-27,167,8],[-62,169,7]]){a(n,6446150,w,xe+.04,L,2.8,.08,2.8);for(const U of[-1,1])a(n,9736836,w+1.4*U,xe+.09,L,.12,.17,2.94),a(n,9736836,w,xe+.09,L+1.4*U,2.93,.17,.12);p(w,L,I,xe,c()<.38?g:_,!0)}for(const[w,L,I]of[[-5.6,134.2,6.8],[9,146,7.6],[17,146,6.4],[27,145,6.5]])p(w,L,I,xe+.21,[3493672,4942122],!0,!0);for(let w=0;w<43;w++)u(8+c()*19,xe+.85,142+w*.22,3,1.9,w%4?5006116:9271593,2);for(let w=0;w<65;w++){const L=c(),I=(w%2?1:-1)*(2.48+c()*2.1),U=-10.9+12*L+I*.76,F=135.5+12*L-I*.76;u(U,xe+.78,F,1.52,.96,w%7?6190887:10705709,3)}for(let w=0;w<220;w++){const L=c()*x*2,I=113+c()*60,U=Math.cos(L)*I,F=113+Math.sin(L)*I*.73;F<59||U>-100&&U<59&&F<181||p(U,F,8+13*c(),xe,c()<.17?g:_)}for(let w=0;w<140;w++){const L=-170+2.5*w;p(L,-130-c()*48,Math.abs(L)<39?6+c()*5:8+10*c(),xe,_)}for(let w=0;w<130;w++)p(-233+3.7*w,243+c()*36,11+c()*17,xe,_);for(let w=0;w<24;w++){const L=-327+28*w,I=324+c()*62,U=34+c()*38;a(n,12500407,L,U/2-7,I,19,U,22);for(let F=0;F<4;F++)a(n,7567733,L+(F-1.5)*4.4,U/2-7,I-11.16,2.7,U-1,.25);for(let F=0;F<U/3;F++)a(n,11776943,L,F*3-7,I-11.4,19.5,1.1,.27);a(n,9606029,L+4,U-5,I,7,4,16)}const b=(w,L)=>14+24*Math.exp(-((w-10)**2/9600))+4*Math.sin(w*.047)+3*Math.sin(L*.049)+1.44*c(),y=new Et(640,170,160,29);y.rotateX(-x/2),y.translate(0,0,-495);const S=y.getAttribute("position");for(let w=0;w<S.count;w++){const L=S.getX(w),I=S.getZ(w);S.setY(w,b(L,I)-.0076*(I+496)**2)}y.computeVertexNormals();const C=new Je(y,new qr({color:2440762}));i.scene.add(C);for(let w=0;w<430;w++){const L=c()*340-170,I=-481-c()*27;u(L,b(L,I),I,4+c()*5,2+c()*4,w%3?3691842:2443065,1)}for(let w=0;w<70;w++){const L=-140+4*w,I=-225-48*c(),U=6+6*c();a(n,w%3?8617847:5858408,L,U*.5-5,I,6+c()*7,U+10,11);for(let F=0;F<4;F++)a(n,3161156,L,U-1.5-1.75*F,I+5.54,5,.75,.14)}for(let w=0;w<320;w++){const L=-160+c()*320,I=-158-c()*56;u(L,2+c()*3,I,8+c()*7,9+c()*7,w%3?2835493:5661488,2)}const P=13,E=-484,M=b(P,E)+.35,R=(w,L,I,U)=>t(r,L,w,[P,M+I,E],[P,M+I+U,E]);R(.88,8091512,0,16.5),R(.56,5854542,16.5,8);for(let w=0;w<5;w++)R(w===0||w===4?2.19:1.94,w%2?1450539:7829116,15.3+w*.6,.6);for(let w=0;w<11;w++)R(w<5?.38:.26,w%2?8731189:8815484,21+w*.99,1.02)}const ph="https://www.museum.go.kr/ENG/contents/E0106040000.do",ub="https://www.museum.go.kr/MUSEUM/contents/M0804010000.do",Ui=xe+1.58,hc={eye:[-59,Ui,139.5],look:[-37.5,Ui+.64,117]},wf={eye:[-5,1.58,42.6],look:[.5,9.1,-10]},db=[{id:"mirror",title:["거울못","Mirror Pond","镜池"],date:["용산 · 야외정원","Yongsan · Museum garden","龙山 · 室外庭园"],info:["긴 지름 약 120m","About 120 m across at its widest","长径约120米"],source:ph,view:hc,radius:32,detail:{eye:[-53,Ui,146.8],look:[-33,-6.6,107]},description:["수면에 비친 지붕을 따라 시선을 옮겨 보세요. 건물은 긴 직선인데 그 발치의 못은 둥글게 휘어 있습니다. 박물관을 설계한 정림건축은 북쪽의 남산과 남쪽의 물을 한 쌍으로 생각했습니다. 왼쪽으로 물가를 돌아 계단에 오르면 그 산이 모습을 드러냅니다.","Trace the reflected roofline across the water. Its long, straight edge meets a shore that curves away beneath your feet. The architects at Junglim paired the pond to the south with Mount Namsan to the north. Follow the shore to the left and climb the steps to find the mountain.","请顺着水中倒映的屋顶慢慢看。楼体舒展成一条长直线，脚下的池岸却画出一道弧。设计团队正林建筑让南面的水与北面的南山相呼应。沿左侧池岸走上台阶，就能看到南山。"]},{id:"pavilion",title:["청자정","Celadon Pavilion","青瓷亭"],date:["2009년","2009","2009年"],info:["거울못 · 청자 기와","Mirror Pond · Celadon roof tiles","镜池 · 青瓷瓦"],source:ph,view:{eye:[-5,Ui+.31,141],look:[-15,xe+3.44,131]},radius:16,detail:{eye:[-9.5,Ui+.31,136.5],look:[-15,xe+4.89,131]},description:["먼저 지붕 끝을 보세요. 청록색이 가장 짙게 겹쳐 보이는 곳이 기와의 골입니다. 이 정자는 우리나라 근대 박물관 개관 100주년을 기념해 2009년에 세웠습니다. 지붕에는 12세기 고려 청자 기와를 재현해 올렸습니다.","Look along the eaves. The blue-green glaze appears deepest where the tiles overlap. The pavilion was built in 2009 to mark a century since Korea opened its first modern museum. Its roof tiles recreate twelfth-century Goryeo celadon.","请抬头看屋檐，瓦片重叠处的青绿色最深。青瓷亭建于2009年，纪念韩国第一座近代博物馆开馆一百周年。屋顶的瓦片仿照十二世纪的高丽青瓷瓦烧制。"]},{id:"plaza",title:["열린마당","Open Plaza","开放广场"],date:["용산 · 정림건축","Yongsan · Junglim Architecture","龙山 · 正林建筑"],info:["본관 길이 404m","Main building length 404 m","主楼长404米"],source:ub,view:wf,radius:56,detail:{eye:[-2,1.58,-16],look:[1,6.66,-55]},description:["이 커다란 사각형 너머에 남산이 들어옵니다. 전통 가옥에서 방과 방을 이어 주고 바깥바람이 통하는 대청마루를 떠올려 보세요. 여기서도 한 지붕 아래 두 건물이 만나고 앞뒤는 열려 있습니다. 정면 계단을 오르면 산이 가까워지고, 오른쪽 곡면 유리 아래로 들어가면 상설전시관입니다.","Look through this enormous rectangle to Mount Namsan. In a traditional Korean house, the daecheongmaru is an airy wooden hall between rooms. Here a single roof joins the two wings while the front and back remain open to the breeze. Climb the steps for the mountain view, or turn right beneath the curved glass for the permanent galleries.","透过眼前巨大的方框，可以望见南山。韩国传统住宅的大厅铺着木地板，房间之间有风穿过。这里的两翼也共用一座屋顶，前后敞开。登上正面的台阶可以远眺南山，右侧弧形玻璃幕墙下就是常设展馆入口。"]}];async function pb(i){const e=await new Gc().loadAsync(await i.url("outside-sky.jpg"));e.mapping=is,e.colorSpace=mt;const t=new ha;t.background=e,t.backgroundRotation.y=1.7,t.backgroundIntensity=1.05;const n=new Je(new kc(780,42,26),new qt({side:Ht,depthWrite:!1,uniforms:{clouds:{value:e}},vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      uniform sampler2D clouds;
      varying vec3 direction;
      void main(){
        vec3 ray=normalize(direction);
        vec2 uv=vec2(fract(atan(ray.z,ray.x)*.15915494+.74),asin(ray.y)*.31830989+.5);
        vec3 c=texture2D(clouds,uv).rgb;
        float clear=smoothstep(-.035,.25,ray.y);
        vec3 blue=mix(vec3(.57,.69,.8),vec3(.135,.32,.64),clear);
        vec3 daylight=mix(blue,c*vec3(.92,1.,1.08),.9*smoothstep(.5,.95,c.r));
        gl_FragColor=vec4(daylight,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n.frustumCulled=!1,n.renderOrder=10,t.add(n),t.fog=new Lc(12832986,.00186);const r=new ua(14543103,16180438,1.34),a=new da(16773848,4.02);a.target.position.set(-17,0,54),a.position.set(-134,140,184),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-151,right:151,top:136,bottom:-136,near:25,far:420}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-23e-5,a.shadow.normalBias=.036,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,t.add(r,a,a.target);const s=eb(t,e);tb(s),lb(s);const{pond:o,update:c,blocks:l,path:h}=sb(s);ob(s),fb(s,l),s.build();const f=hb(l,h),d=v=>{const[_,,g]=kt(v,86,0);return[_,(f(_,g)??0)+1.58,g]},m=[{eye:[-74,Ui,132],look:[-60,-4.92,111]},{eye:[-91,Ui,100],look:d(.99)},{eye:d(.863),look:d(.48)},{eye:d(.36),look:[-4,8.46,-5]},wf,{eye:[-2,1.58,-9],look:[.2,5.9,-55]},{eye:[-3,1.58,-24],look:[15.1,3,-24.8]}];return{scene:t,spawn:innerWidth<innerHeight?{eye:hc.eye,look:[-48.5,-3.77,116]}:hc,works:db,route:m,floor:f,exposure:1,portals:[{to:"hall",at:[14.48,1.58,-24.8],radius:5.6}],update(v,_,g){c(v,g)},dispose(){o.dispose(),a.shadow.dispose(),e.dispose()}}}function mb(){const e=new Uint8Array(262144);let t=756728;for(let r=0;r<e.length;r+=4)t=Math.imul(t,1664525)+1013904223|0,e[r]=t>>>24,e[r+1]=t>>>16,e[r+2]=t>>>8,e[r+3]=255;const n=new vs(e,256,256);return n.wrapS=n.wrapT=Xn,n.generateMipmaps=!0,n.minFilter=En,n.magFilter=Qt,n.needsUpdate=!0,n}const gb=`
uniform sampler2D grit;
varying vec3 p;
float grain(vec2 q) {
  float f=texture2D(grit,q*0.041).r-0.5;
  f+=0.70*(texture2D(grit,q*0.12).g-0.5);
  f+=0.65*(texture2D(grit,q*0.37).r-0.5);
  f+=texture2D(grit,q).b-0.5;
  return f;
}
float nearBox(vec2 d, vec2 r, float falloff) {
  return exp(-falloff * length(max(abs(d)-r,vec2(0.))));
}
`;function bb(i,e){const t=new Xt({vertexColors:e!=="floor",side:Bt,transparent:e==="floor"||e==="glass",depthWrite:e!=="glass",forceSinglePass:!0});return t.customProgramCacheKey=()=>`hall-${e}`,t.onBeforeCompile=n=>{n.uniforms.grit={value:i},n.vertexShader=`varying vec3 p;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
p=position;`);const r=e==="stone"?`
      vec2 uv=p.xy+p.z*vec2(0.614,0.179);
      float f=grain(uv*1.55);
      float patina=smoothstep(0.11,0.26,texture2D(grit,uv*0.007).g+0.12*f);
      vec2 fromAxis=abs(p.xz+vec2(0.,20.));
      float extent=max(fromAxis.x,fromAxis.y);
      float h=p.y-.835;
      float course=h<2.085?fract((h-.3)/.595):h<3.445?(h-2.085)/1.36:h<4.765?(h-3.445)/1.32:h<6.405?(h-4.765)/1.64:fract((h-6.405)/1.01357);
      float under=exp(-abs(course-.616)*8.);
      float pool=1.-.63*under-.26*exp(-abs(course-.03)*18.);
      float recess=h<2.085?1.65:h<3.445?1.42:h<4.765?1.23:h<6.405?1.094:.5-.023*floor((h-6.405)/1.01357);
      float openEdge=smoothstep(.95,1.14,extent/recess);
      float faceLight=mix(.44,1.41,smoothstep(-.42,.74,p.x+.39*(p.z+20.)+.19*f));
      pool=mix(pool*.71,1.37,openEdge)*(.77+.37*faceLight);
      diffuseColor.rgb*=vec3(.52,.56,.635)*pool*max(.29,1.+.42*f)*mix(vec3(.235,.234,.225),vec3(1.),patina);
      diffuseColor.rgb+=vec3(.008,.01,.015)*smoothstep(2.,14.,h);
    `:e==="shell"?`
      vec2 uv=vec2(p.x+p.z,p.y*2.);
      vec2 tile=fract(uv*0.68);
      vec2 span=max(fwidth(uv*0.68),vec2(0.001));
      vec2 joints=1.-smoothstep(vec2(0.),span+0.0025,min(tile,1.-tile));
      float f=grain(uv);
      diffuseColor.rgb*=1.+0.047*f+0.058*(texture2D(grit,(floor(uv*0.68)+0.5)/256.).g-0.5);
      diffuseColor.rgb*=1.-dot(joints*min(vec2(1.),.006/span),vec2(.225));
      float wall=abs(p.x);
      float base=mod(p.y,7.2);
      float occlusion=exp(-base*2.45)+.62*exp(-abs(5.42-base)*2.35);
      float underpass=nearBox(vec2(p.z-14.3,wall-8.),vec2(1.44,1.),.91)+nearBox(vec2(p.z+27.2,wall-8.),vec2(1.83,1.),.91)+nearBox(vec2(p.z-28.5,wall-8.),vec2(1.41,1.),.91);
      float beam=pow(max(cos((p.z+.352*p.y+.08*p.x)*1.047),0.),.8);
      float daylight=.96-.54*smoothstep(4.3,10.4,wall);
      daylight+=.35*smoothstep(5.,20.,p.y)+.26*smoothstep(22.,32.,abs(p.z));
      daylight*=1.-.48*underpass*(1.-smoothstep(3.75,6.,base));
      daylight*=.88+.14*beam;
      vec3 ray=normalize(p-cameraPosition);
      float sheen=.08*pow(1.-abs(ray.x),3.)+.042*pow(max(cos(ray.z*11.+ray.y*7.),0.),5.);
      diffuseColor.rgb*=daylight*(1.-.42*occlusion);
      float atEnd=smoothstep(10.,24.,-p.z+1.45*p.y);
      diffuseColor.rgb+=vec3(.10,.15,.21)*smoothstep(14.,21.,p.y);
      diffuseColor.rgb+=vec3(.69,.91,.94)*sheen*atEnd;
      diffuseColor.rgb+=vec3(.12,.064,.022)*smoothstep(8.2,9.2,wall)*exp(-abs(3.65-base));
    `:e==="floor"?`
      vec2 uv=p.xz;
      float f=grain(uv);
      vec2 tile=fract(uv);
      vec2 span=max(fwidth(uv),vec2(.0005));
      vec2 joints=1.-smoothstep(vec2(0.),span+.0025,min(tile,1.-tile));
      vec2 tower=uv+vec2(0.,20.);
      float rug=1.-smoothstep(5.09,5.12,max(abs(tower.x),abs(tower.y)));
      float shadow=nearBox(tower,vec2(3.34),2.5);
      float corner=nearBox(uv-vec2(5.64,11.),vec2(1.67,7.2),1.8)
                   +nearBox(uv-vec2(-6.68,-8.64),vec2(1.34,7.37),1.8);
      float bright=1.0+.58*smoothstep(23.,31.,abs(uv.y))-.53*smoothstep(2.,9.2,abs(uv.x));
      bright*=1.-.35*nearBox(uv-vec2(0.,14.),vec2(11.,1.45),.61);
      bright*=1.-.24*nearBox(uv-vec2(0.,28.5),vec2(11.,1.45),.61);
      bright*=1.-.65*corner;
      bright*=1.-.64*nearBox(uv-vec2(7.45,19.35),vec2(.29,.19),4.);
      bright*=1.-.55*nearBox(uv-vec2(-8.08,-.46),vec2(.29,.19),4.);
      bright*=1.-.60*nearBox(abs(uv)-vec2(8.14,20.),vec2(.28,1.81),3.);
      bright*=1.-.46*nearBox(abs(uv)-vec2(7.91,27.4),vec2(.42,1.81),4.);
      float dapple=pow(max(cos((uv.y+.123*uv.x)*1.047),0.),.75);
      bright*=.852+.166*dapple;
      float jointsMix=dot(joints*min(vec2(1.),.006/span),vec2(.29));
      vec3 color=vec3(.77,.625,.485)*(bright+.051*f+.086*(texture2D(grit,(floor(uv)+.5)/256.).g-.5))*(1.-jointsMix);
      color=mix(color,vec3(.235,.19,.175)*(1.+.11*f),rug);
      diffuseColor.rgb=color*(1.-.81*shadow);
      vec3 ray=normalize(cameraPosition-p);
      float fresnel=pow(1.-abs(ray.y),3.);
      diffuseColor.a=clamp(mix(.94,.754,fresnel)+.029*f+.14*rug,.70,1.);
    `:e==="fitting"?`
      float y=mod(p.y,7.2);
      vec2 wall=vec2(abs(p.x),p.z);
      if(wall.x>9.0&&wall.x<11.2&&p.y<5.38){
        float light=exp(-1.37*abs(y-3.13))+.58*exp(-1.84*abs(y-4.5));
        diffuseColor.rgb*=.15+.56*light;
        diffuseColor.rgb+=vec3(.077,.033,.011)*light;
      }
      if(p.y<3.0&&wall.x<3.6&&abs(p.z+20.)<3.6){
        diffuseColor.rgb*=vec3(.81,.84,.91)*(.43+.49*smoothstep(.05,.72,p.y)+.12*grain(vec2(p.x+p.z,p.y)*2.));
      }
      diffuseColor.rgb*=1.-.37*smoothstep(3.6,6.9,wall.x)*smoothstep(1.,2.5,p.y)*(1.-smoothstep(4.5,7.2,p.y));
      if(abs(p.z)<32.5&&p.y<19.5)diffuseColor.rgb*=vec3(.79,.768,.737);
    `:e==="glass"?`
      vec3 ray=normalize(cameraPosition-p);
      float a=smoothstep(.92,.995,cos(ray.x*11.+ray.z*3.+ray.y*8.));
      diffuseColor.rgb+=vec3(.58,.72,.89)*a;
      diffuseColor.a=.135+.145*a;
    `:"";n.fragmentShader=gb+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r)},t}const mh=new Map;class jr{xyz=[];rgb=[];index=[];turn=0;x=0;z=0;face(e,t,n,r,a,s=1){const{turn:o,x:c,z:l,xyz:h,rgb:f,index:d}=this,m=h.length/3;let v=mh.get(a);v||mh.set(a,v=new De(a));for(const[_,g,u]of[e,t,n,r])o===0?h.push(c+_,g,l+u):o===1?h.push(c+u,g,l-_):o===2?h.push(c-_,g,l-u):h.push(c-u,g,l+_),f.push(s*v.r,s*v.g,s*v.b);d.push(m,m+1,m+2),(r[0]!==n[0]||r[1]!==n[1]||r[2]!==n[2])&&(r[0]!==e[0]||r[1]!==e[1]||r[2]!==e[2])&&d.push(m,m+2,m+3)}block(e,t,n,r,a,s,o,c=1,l=0){const h=e-r/2,f=e+r/2,d=n-s/2,m=n+s/2,v=t-a/2-l/2,_=v+a,g=[h,v,d],u=[f,v,d],x=[f,v+l,m],p=[h,v+l,m],b=[h,_,d],y=[f,_,d],S=[f,_+l,m],C=[h,_+l,m];this.face(g,u,x,p,o,c*.52),this.face(b,y,S,C,o,c*1.56),this.face(g,p,C,b,o,c*.87),this.face(u,x,S,y,o,c*1.02),this.face(p,x,S,C,o,c),this.face(g,u,y,b,o,c*.89)}frustum(e,t,n,r,a,s,o,c=10,l=1){const h=(f,d,m)=>[e+Math.cos(f)*m,d,n+Math.sin(f)*m];for(let f=0;f<c;f++){const d=f*2*Math.PI/c,m=(f+1)*2*Math.PI/c,v=h(d,t+s,a),_=h(m,t+s,a);this.face(h(d,t,r),h(m,t,r),_,v,o,l*(.85+.26*Math.cos(d-.45))),a&&this.face(v,_,[e,t+s,n],[e,t+s,n],o,1.4*l)}}build(e,t,n,r=!0){const a=new vt;a.setAttribute("position",new $e(this.xyz,3)),a.setAttribute("color",new $e(this.rgb,3)),a.setIndex(this.index);const s=new Je(a,bb(t,n));if(s.name="Path to History · "+n,n==="glass"&&(s.renderOrder=3),e.add(s),r){const o=s.clone();o.scale.y=-1,e.add(o)}return this.xyz=[],this.rgb=[],this.index=[],s}}function vb(i,e){const t=new jr;t.face([-15,0,-36],[15,0,-36],[15,0,36],[-15,0,36],16777215),t.build(i,e,"floor",!1).renderOrder=1}const $a={id:"pagoda",title:["개성 경천사 터 십층석탑","Ten-story Stone Pagoda from Gyeongcheonsa Temple Site","开城敬天寺址十层石塔"],date:["고려 · 1348년","Goryeo · 1348","高丽 · 1348年"],info:["회색 대리석 · 높이 13.5m · 국보 · 본관6753","Grey marble · H. 13.5 m · National Treasure · Bongwan 6753","灰色大理石 · 高13.5米 · 国宝 · 本馆6753"],description:["한쪽 모서리가 보일 때까지 탑을 돌아보세요. 기단과 탑신 세 층은 네 방향으로 튀어나와 있지만, 네 번째 지붕부터는 반듯한 네모가 이어집니다. 목조 건물처럼 보이는 기왓골과 처마 받침도 대리석을 깎아 냈습니다. 첫 층 지붕 아래 새긴 글은 이 탑이 1348년에 세워졌음을 알려 줍니다. 개성의 경천사에 있던 탑은 일본으로 불법 반출됐다가 돌아와, 오랜 보존 처리를 거쳐 2005년 이곳에 다시 섰습니다.","Walk around the pagoda until you can see a corner. The base and the first three stories project in four directions. From the fourth story up, the plan becomes square. Look beneath the eaves. Even the brackets and the rows of roof tiles were carved from marble. An inscription below the first roof gives the date 1348. Illegally taken from Gaeseong to Japan and later returned to Korea, the pagoda was reassembled here in 2005 after years of conservation.","绕到塔的一角，看看各层的轮廓。基座和下三层向四面突出，从第四层起，平面就变成了正方形。屋瓦和檐下的斗拱看似木构，其实也由大理石雕成。第一层檐下的铭文记载了建塔的时间，公元1348年。这座塔原在开城敬天寺，曾被非法运往日本。回到韩国后，石塔历经多年修复，于2005年在这里重新立起。"],source:"https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4334&schM=view&searchId=search",image:"hall-pagoda.jpg",extra:["hall-roofs.jpg","hall-detail.jpg"],credit:"국립중앙박물관 · 개성 경천사 터 십층석탑 (본관6753) · 공공누리 제1유형 · National Museum of Korea · KOGL Type 1",view:{eye:[0,1.58,-4.2],look:[0,6.05,-20]},radius:16.2,detail:{eye:[3.94,1.58,-15.84],look:[.56,3.58,-18.62]}},st=10921120,Mi=9670535,rr=7828849;function xb(i,e){const t=new jr;t.z=-20;function n(c,l,h){const f=l?[[-.779,.779],[-.315,.779],[-.315,1],[.315,1],[.315,.779],[.779,.779]]:[[-1,1],[1,1]],d=([m,v],[_,g])=>[m*c*g,_,v*c*g];for(let m=1;m<h.length;m++){const v=h[m-1],_=h[m],g=v[1]-_[1],u=g>.001?1.58:g<-.001?.52:1;for(let x=1;x<f.length;x++){const p=f[x-1],b=f[x];t.face(d(p,v),d(b,v),d(b,_),d(p,_),st,u*(p[0]===b[0]?.72:x===3?1:.86))}}}function r(c,l,h,f,d,m,v,_=1){for(let g=0;g<8;g++){const u=(x,p)=>[c+f*p*Math.cos(x*Math.PI/4),l+d*p*Math.sin(x*Math.PI/4),h+m*(1-p)];t.face(u(g,1),u(g+1,1),[c,l,h+m],[c,l,h+m],v,_*(.9+.45*Math.sin(g*.78)))}}function a(c,l,h,f,d,m=0){const v=h/d;for(let _=0;_<d;_++){const g=m+v*(_+.5-d*.5),u=f*(_===d>>1?1:.89),x=v*.43,p=Math.min(x*.46,.11*u),b=u>.585;if(r(g,l+u*.63,c,x*.92,u*.39,.025,rr,.71),r(g,l+u*.44,c+.009,x*.81,.285*u,.065,st,.94),r(g,l+u*.77,c+.017,p,.139*u,.076,st,1.18),r(g,l+u*.9,c+.017,p*.81,u*.061,.051,rr),r(g,l+u*.19,c+.018,x,u*.16,.066,st),b){r(g,l+u*.755,c+.057,p*.71,u*.098,.042,st,1.19),r(g,l+u*.743,c+.092,p*.14,u*.043,.016,st,1.25);for(const y of[-1,1])r(g+y*p*.36,l+u*.775,c+.082,p*.173,.008,.004,rr,.51),r(g+y*p*.98,l+u*.728,c+.021,p*.18,u*.053,.027,st);for(let y=0;y<3;y++){const S=(C,P)=>[g+C*x*.63,l+u*(.431-.034*y+C*C*.093)+P,c+.081-.021*C*C];for(let C=0;C<6;C++){const P=C/3-1,E=P+.3333;t.face(S(P,0),S(P,.012),S(E,.012),S(E,0),st,1.4)}}for(let y=-2;y<=2;y++)r(g+y*x*.32,l+.049,c+.051,x*.16,u*.053,.023,st,1.11)}for(const y of[-1,1])r(g+y*x*.49,l+u*.26,c+.038,x*.53,u*.12,.052,st),r(g+y*x*.5,l+u*.44,c+.05,x*.19,u*.13,.026,st,1.13),b&&r(g+y*x*.22,l+u*.353,c+.087,x*.28,u*.036,.023,st,1.13)}}function s(c,l,h,f,d,m){const v=Math.ceil(f*18),_=f*.5;function g(x,p,b=0){return[c+_*x*(1-.24*p),l+.036+.079*Math.pow(Math.abs(x),4)+.115*p-b,h+d-p*d]}for(let x=0;x<v;x++){const p=2*x/v-1,b=2*(x+1)/v-1,y=(p+b)/2,S=g(p,0),C=g(y,0,-.017),P=g(b,0);t.face(S,C,g(y,1,-.014),g(p,1),st,.81),t.face(C,P,g(b,1),g(y,1,-.014),st,1.48),t.face(S,C,g(y,0,.071),g(p,0,.045),Mi,.93),t.face(C,P,g(b,0,.045),g(y,0,.071),st,1.12),t.face(g(p,0,.047),g(b,0,.047),g(b,1,.18),g(p,1,.18),rr,.51)}if(m){const x=[c,l+.325,h+.018],p=[c-.32*f,l+.119,h+.045],b=[c+.32*f,l+.119,h+.045];t.face(p,x,b,b,Mi,.93);for(const y of[-1,1]){const S=[c+y*.35*f,l+.098,h+.064];t.face(x,S,[S[0],S[1]+.044,S[2]],[c,l+.369,h+.018],st,1.65)}}const u=Math.max(2,Math.floor(f*3.35));for(let x=0;x<u;x++){const p=c+(x+.5-u*.5)*f*.8/u;t.block(p,l-.115,h+d*.37,.065,.13,d*.8,Mi,.79),t.block(p,l-.106,h+d*.59,.157,.052,d*.41,st,.76),t.block(p,l-.045,h+d*.68,.075,.056,d*.42,st,.99)}}for(t.turn=0;t.turn<4;t.turn++){n(1.79,!0,[[.835,0],[.835,1],[.835+.091,1],[.835+.18,.964],[.835+.245,.949],[.835+.253,.932],[.835+.3,.93]]);for(let h=0;h<3;h++){const f=1.135+.595*h,d=1.65-.035*h;n(d,!0,[[f,.996],[f+.052,1.007],[f+.093,.974],[f+.118,.931],[f+.379,.931],[f+.393,.957],[f+.442,1.009],[f+.48,1.019],[f+.516,1.011],[f+.577,1],[f+.595,.98]]);for(const m of[-1,1]){const v=.727*d;t.frustum(m*d*.285,f+.109,.936*d,.053,.049,.29,st,7),t.frustum(m*d*.689,f+.109,v,.046,.045,.29,Mi,7);for(let _=0;_<5;_++){const g=(.373+_*.066)*d*m,u=f+.239+Math.sin(_*3+h)*.041;r(g,u,v,.076,.087,.039,Mi,.84),r(g,u+.042,v+.022,.029,.039,.032,st,1.074),r(g,u-.04,v+.033,.067,.024,.018,st,1.11)}}for(let m=-3;m<=3;m++)r(m*.136,f+.558,d,.07,.037,.017,st,1.2),r(m*.136,f+.402,d*.977,.073,.029,.026,Mi,.95)}let l=.835+2.085;for(let h=0;h<10;h++){const f=h<3,d=f?[1.36,1.32,1.64][h]:(13.5-2.085-4.32)/7,m=f?[1.432,1.23,1.094][h]:.521-(h-3)*.023,v=l+d-(h===9?.369:h===2?.64:.201),_=v-.158,g=f?.18:.137;n(m,f,[[l,1.034],[l+.081,1.066],[l+g,1.066],[l+g+.023,.98],[_-.05,.98],[_,1.073],[v-.034,1.055]]);const u=f?.315*m:m,x=l+g+.03,p=_-x-.025,b=.988*m;t.face([-u,x,b],[u,x,b],[u,_,b],[-u,_,b],rr,.88),a(b+.002,x,u*1.74,p,h===0||f?3:h===3?5:3);for(const S of[-1,1])if(t.frustum(S*u*.9,x,b,.051,.045,p,st,8),t.block(S*u*1.028,l+g-.02,m*1.044,.076,.186,.082,st,1.19),f){const C=m*.776;t.frustum(S*m*.742,x,C,.055,.046,p,st,8),t.frustum(S*m*.371,x,C,.042,.038,p,Mi,8),a(C,x,.311*m,p,1,S*m*.537),s(S*m*.604,v-.045,m*.74,.61*m,.213,!1),h===2&&s(S*m*.604,v+.304,m*.74,.61*m,.205,!0)}t.block(0,l+g,b+.059,u*2.11,.035,.036,st,1.19),s(0,v,m*.97,f?.937*m:2*m+.44,f?.198:.247,h===1||h===9),h===2&&s(0,v+.303,m*.988,.948*m,.19,!0);const y=h===2?.296:.11;n(m,f,[[v-.048,1.033],[v+.049,1.03],[v+y,.875],[v+y+.01,.03]]),h!==9?n(m,f,[[v+.052,.88],[l+d+.001,h===2?.43:.905],[l+d+.002,.025]]):t.turn||t.frustum(0,v+.05,0,.366,.045,.316,st,4),t.block(0,v-.099,b,u*2,.103,.077,rr,.82),l+=d}}const o=t.build(i,e,"stone",!1);for(o.name=$a.id,o.userData.spinYaw=.63,o.userData.spinPitch=-.149,t.turn=0;t.turn<4;t.turn++){n(1.76,!0,[[.835,1],[.835+2.085,.89]]);let l=.835+2.085;for(let h=0;h<10;h++){const f=h<3?[1.432,1.23,1.094][h]:.521-(h-3)*.023,d=h<3?[1.36,1.32,1.64][h]:(13.5-2.085-4.32)/7;n(f,h<3,[[l,1.051],[l+d*.69,1],[l+d*.73,1+.226/f],[l+d*.93,.91],[l+d,0]]),l+=d}}t.build(i,e,"stone",!1).scale.y=-1}const mn=14140332,Ms=15193795,on=10001821,or=12158031,Bn=3093045,Wc=-6.68,Xc=5.62,_b=3.18,Mb=32,yb=18.5,Sb=-1.27,wb=["경천사 십층석탑","Ten-story Stone Pagoda of Gyeongcheonsa Temple","敬天寺十层石塔"];function Si(i,e,t,n,r,a="",s=0){const o=document.createElement("canvas"),c=o.getContext("2d");o.width=1024,o.height=306,c.fillStyle="#242931",c.fillRect(0,0,1024,306),c.fillStyle="#c0a473",c.fillRect(0,0,1024,6);const l=a?224:47;function h(m,v,_,g,u){c.font=u+" "+g+'px "Malgun Gothic", "Noto Sans CJK KR", Arial, sans-serif',c.fillText(m,v,_,1024-v-24)}a&&(c.fillStyle="#eccb92",h(a,40,182,114,600),c.fillStyle="#7f7f7a",c.fillRect(190,44,2,218)),c.fillStyle="#fdf5eb",h(r[0],l,119,84,600),c.fillStyle="#efe4d1",h(r[1],l+4,193,49,500),c.fillStyle="#dbbe95",h(r[2],l+4,260,44,500);const f=new ui(o);f.colorSpace=mt,f.anisotropy=4;const d=new Je(new Et(t,t*306/1024),new Xt({map:f,toneMapped:!1}));d.position.set(...e),d.rotation.order="YXZ",d.rotation.set(s,n,0),i.add(d)}function gh(i,e,t,n,r,a){const s=a?36:42,o=a?12:13,c=a?0:1.06,l=o+c,h=r-l/2,f=a?_b:2.68;for(let g=0;g<s;g++){const u=r-(g+.5)*o/s-(g>=s/2?c:0),x=(g+1)*7.2/s;i.block(n,x-.108,u,f,.214,o/s,a?7631731:12103069),i.block(n,x+.001,u+o/s*.45,f,.008,.018,a?14204262:6908520)}c&&i.block(n,3.5,h,f,.2,c,mn);for(const g of a?[-1,0,1]:[-1,1]){const u=n+g*f*.497;for(let x=0;x<2;x++){const p=r-(x+.5)*o/2-x*c,b=(x+.5)*3.6;g&&(t.block(u,b-.106,p,.104,.19,o/2,mn,1.06,-3.6),t.face([u+g*.052,0,p+o/4],[u+g*.052,0,p-o/4],[u+g*.052,b+1.744,p-o/4],[u+g*.052,b-1.856,p+o/4],mn)),i.block(u,b+.103,p,.143,.182,o/2,on,1,-3.6),e.face([u,b-1.63,p+o/4],[u,b+1.97,p-o/4],[u,b+2.79,p-o/4],[u,b-.81,p+o/4],7974327),i.block(u,b+1.027,p,.081,.079,o/2,a?Bn:or,1,-3.6)}if(c&&(i.block(u,4.63,h,.081,.079,c,or),t.block(u,1.8,h,.1,3.6,c,mn),e.face([u,3.6,h-.53],[u,3.6,h+.53],[u,4.6,h+.53],[u,4.6,h-.53],6586751)),!a)for(let x=0;x<=10;x++){const p=r-x*o/10-(x>=5?c:0);i.block(u,x*.72+.55,p,.044,1,.045,on)}i.block(u,.52,r+.035,.087,.99,.084,on),i.block(u,1.03,r+.196,.092,.077,.413,a?Bn:or),i.block(u,.848,r+.393,.092,.382,.079,a?Bn:or),i.block(u,7.7,r-l,.045,1,.045,on)}t.block(n,3.6,r-l-.835,f+.1,7.2,1.67,mn);const d=Math.sign(n),m=n-d*f*.5,v=9-Math.abs(m),_=m+d*v*.5;if(t.block(_,6.457,r-l-.86,v,1.456,1.783,mn),cs(i,e,_,7.2,r-l-1.749,v),i.turn=e.turn=1,cs(i,e,-r+l+.848,7.2,m,1.697),i.turn=e.turn=0,a)for(const g of[-1,1]){const u=n+g*f*.25;i.block(u,.012,r+.47,f*.46,.023,.92,on);for(let x=0;x<5;x++)i.block(u,.027,r+.51+x*.061,f*.45,.005,.027,Bn)}}function qc(i,e,t,n,r){i.frustum(e,t,n,.18*r,.26*r,.56*r,10522491,12),i.frustum(e,t+.52*r,n,.267*r,.268*r,.055*r,12891295,12),i.frustum(e,t+.565*r,n,.257*r,.257*r,.02*r,3288871,10);const a=t+1.39*r;i.frustum(e,t+.56*r,n,.042*r,.028*r,.84*r,5326644,6);for(let s=0;s<32;s++){let o=function(f,d){return[e+Math.cos(c)*f*l+Math.sin(c)*d,a+h*f+.26*r*Math.sin(f*3.94),n+Math.sin(c)*f*l-Math.cos(c)*d]};const c=s*2.39996,l=(.39+.32*Math.cos(s*.43)+.22)*r,h=(.23+.62*(1-s/32))*r;for(let f=0;f<4;f++){const d=f/4,m=d+.25,v=.089*r,_=v*Math.sin(d*Math.PI),g=v*Math.sin(m*Math.PI);i.face(o(d,_),o(d,-_),o(m,-g),o(m,g),s%3?4349745:2836787,.67+.35*Math.sin(c)+.14*f)}}}function cs(i,e,t,n,r,a){const s=Math.ceil(a/1.25);for(let o=0;o<=s;o++){const c=t+a*(o/s-.5);i.block(c,n+.44,r,.024,1.17,.04,on);for(const l of[.16,.94])i.block(c,n+l,r,.068,.045,.082,on)}e.face([t-a/2,n,r],[t+a/2,n,r],[t+a/2,n+.994,r],[t-a/2,n+.994,r],8761275),i.block(t,n+.953,r,a,.021,.023,on),i.block(t,n+1.047,r,a,.063,.08,or)}function Eb(i,e,t,n){for(let r=-4;r<=4;r++)for(const a of[-n*.29,n*.29])i.frustum(r*1.88,e-.019,t+a,.113,.111,.017,Bn,10),i.frustum(r*1.88,e-.024,t+a,.088,.087,.003,16772288,10,3.8)}function Tb(i,e,t,n){const r=n*9.41;i.block(r+n*1.78,10.61,0,.34,21.22,65,mn,.54);for(let a=0;a<3;a++){const s=a*7.2,o=a===0?[-32,-27,-16,-11,-7,-2,4,9,17,22,28,32]:a===1?[-32,-25,-17,-5,3,7,11,18,25,32]:[-32,-28,-18,-13,-12,-8,-7,-3,-2,2,3,7,8,12,13,17,18,23,26,32];i.block(r,s+6.31,0,1.01,1.78,64,mn);for(let c=0;c<o.length-1;c++){const l=(o[c]+o[c+1])/2,h=o[c+1]-o[c];if(!(c%2===1)){i.block(r,s+2.71,l,1.01,5.42,h,mn);continue}for(const d of[-1,1])i.block(r+n*1.01,s+2.71,l+d*(h/2-.105),2.22,5.42,.21,Ms,.7);if(e.block(r+n*.86,s+5.4,l,2.34,.052,h,14141625),a&&e.block(r+n*1.03,s-.076,l,2.4,.152,h,on),a)e.turn=t.turn=1,cs(e,t,-l,s,r-n*.51,h),e.turn=t.turn=0,h>5&&qc(e,r+.21*n,s,l+1.62,1.03);else{e.block(r+n*1.31,2.14,l,.26,4.37,h-.42,3944747),e.block(r+n*.53,4.55,l,.152,.036,h-.51,16769196,2.4);for(const d of[-1,1])e.block(r+n*.704,2.12,l+d*(h/2-.44),.61,4.31,.29,8938832,.78);c%4===1&&(e.block(r+n*.535,1.84,l,.207,3.68,h*.44,5718578),e.block(r+n*.37,1.73,l,.17,2.62,h*.36,4075044),e.block(r+n*.32,3.14,l,.19,.036,h*.36,16768439,2.8))}}}}function Ab(i,e,t){for(const n of[-27.2,14.3,28.5]){const r=n<0?3.74:2.82;for(const a of[7.2,14.4]){const s=a-1.76;i.block(0,a-.88,n,18.14,1.76,r,Ms),e.block(0,s-.01,n,17.99,.02,r-.034,14998215,.89);for(const o of[-1,1])cs(e,t,0,a,n+o*r*.5,17.92);Eb(e,s-.022,n,r);for(let o=-1;o<=1;o++)qc(e,o*5.2+1.05,a,n,.88)}for(const a of[-1,1])n===14.3&&a===1||(i.block(a*7.91,10.8,n,.73,21.6,r,mn),e.block(a*7.91,.074,n,.761,.148,r+.027,12037016))}}function Rb(i,e){e.block(0,21.84,0,20,.234,65,14742783,4.4);for(let t=-5;t<=5;t++)e.block(t*1.43,21.56,0,.051,.156,64,12175566,1.32);for(let t=-16;t<=16;t++)e.block(0,21.48,t*2,18.4,.064,.042,13029330,1.3);for(let t=-5;t<=5;t++){const n=t*6;e.block(0,20.32,n,18.4,.243,.251,13621722,1.35),e.block(0,20.18,n,18.4,.052,.332,13028816,1.12);for(const r of[-1,1]){e.turn=1,e.block(-n,20.99,r*3.67,.119,.114,7.34,12899807,1.42,-r*1.115),e.turn=0;for(let a=0;a<4;a++){const s=a/4;e.block(r*7.34*s,20.88-s*.55,n,.061,1.05*(1-s),.074,on,1.6)}}}for(const t of[-1,1]){i.block(t*8.73,20.5,0,1.52,1.91,65,Ms);for(let n=-20;n<=20;n++)e.block(t*8.46,19.54,n*1.5,.133,.024,.128,16777184,3)}}function Cb(i){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#f3fbff"),n.addColorStop(.7,"#fcfcf7"),n.addColorStop(1,"#f1eee2"),t.fillStyle=n,t.fillRect(0,0,1024,512);let r=1272;function a(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}for(let l=0;l<34;l++){const h=1024*a(),f=141+210*a();t.lineWidth=4+a()*6,t.strokeStyle="#9e92875a",t.beginPath(),t.moveTo(h,505),t.lineTo(h+(a()-.5)*55,f),t.stroke();for(let d=0;d<10;d++){const m=h+(a()-.5)*166,v=f+(a()-.5)*126;t.fillStyle=["#8eaf9b4d","#8cb4a84d","#b7c3844d","#ddbb764d"][Math.floor(a()*4)];for(let _=0;_<39;_++)t.beginPath(),t.arc(m+(a()+a()-1)*53,v+(a()+a()-1)*45,3+a()*13,0,Math.PI*2),t.fill()}}const s=new ui(e);s.colorSpace=mt;const o=new Xt({map:s,side:Bt,color:new De(1.15,1.26,1.32)}),c=new Et(17,8.5);for(const l of[-1,1]){const h=new Je(c,o);h.position.set(0,4.25,l*36),i.add(h);const f=h.clone();f.position.y*=-1,f.scale.y=-1,i.add(f)}}function Pb(i,e){for(const t of[-1,1]){const n=t*Mb;e.block(0,10.6,n+t*5.52,26,21.5,.2,14415615,4.04);for(const r of[-1,1])i.block(r*7.51,10.7,n,3.59,21.4,.632,mn),i.block(r*5.91,5.7,n+t*2.69,.46,11.55,5.38,Ms,1.91);for(let r=-3;r<=3;r++)e.block(r*1.914,10.72,n,.092,21.44,.165,8756126);for(let r=0;r<17;r++)e.block(0,r*1.32,n,11.89,.045,.107,8491152);for(const r of[-1,1])e.block(r*1.74,1.32,n-t*.12,.093,2.64,.127,on),e.block(r*.15,1.14,n-t*.23,.039,.918,.055,or),qc(e,r*4.26,0,n-t*1.19,1.39);e.block(0,2.87,n-t*.092,5.17,.392,.288,4478291);for(const r of[-1.74,1.74])e.block(r,1.387,n-t*.27,.078,2.73,.078,6451054)}}function Lb(i,e,t){e.block(0,.045,-20,6.92,.09,6.92,2303529),e.block(0,.408,-20,6.76,.664,6.76,4671305);for(let n=0;n<4;n++){e.z=t.z=-20,e.turn=t.turn=n;for(let r=-2;r<=2;r++)e.block(r*1.348,.427,3.391,1.343,.619,.023,6710632);n||e.block(0,.751,0,6.854,.061,6.854,6448491),t.face([-3.31,.78,3.31],[3.31,.78,3.31],[3.31,1.098,3.31],[-3.31,1.098,3.31],9352632),e.block(0,1.098,3.31,6.62,.013,.013,8431018);for(const r of[-1,0,1])e.block(r*3.301,.823,3.307,.042,.18,.052,on),e.block(r*3.301,.993,3.307,.012,.193,.016,10005678)}e.z=t.z=e.turn=t.turn=0,e.block(0,.809,-20,4.77,.052,4.77,12959929),e.block(0,.975,-16.537,1.58,.051,.373,Bn,1,-.289),Si(i,[0,1.011,-16.506],1.53,0,wb,"",-.91);for(const[n,r]of[[8.14,-20],[-8.14,-20],[8.14,-4.1],[-8.14,8.21],[-8.14,18.63]]){e.block(n,.201,r,.516,.39,3.6,9402980),e.block(n,.416,r,.631,.099,3.69,13744019);for(let a=-4;a<=4;a++)e.block(n,.468,r+a*.406,.613,.009,.398,12953985)}}function Db(i,e){const t=[{x:Xc,z:19.35,title:["사유의 방","A Room of Quiet Contemplation","思惟展厅"],num:"2F"},{x:Wc,z:-.46,title:["청자실","Celadon Gallery","青瓷室"],num:"3F"}];for(const{x:n,z:r,title:a,num:s}of t){const o=n+Math.sign(n)*(n<0?1.4:1.832);e.block(o,.082,r,.469,.156,.41,Bn),e.block(o,.844,r,.125,1.55,.105,Bn),e.block(o,1.901,r,1.948,.583,.089,Bn),Si(i,[o,1.901,r+.049],1.947,0,a,s),Si(i,[o,1.901,r-.049],1.947,Math.PI,a,s)}Si(i,[0,3.216,31.55],2.591,Math.PI,["열린마당","Open Plaza","开放广场"],"1F"),Si(i,[-8.887,2.302,24.41],2.78,Math.PI/2,["중·근세관","Medieval and Early Modern History","中世・近世馆"],"1F"),Si(i,[8.887,2.302,-13.586],2.73,-Math.PI/2,["선사·고대관","Prehistory and Ancient History","史前・古代馆"],"1F"),Si(i,[0,6.345,15.719],3.736,0,["역사의 길","Path to History","历史之路"],"1F")}function Ub(i,e){return Math.abs(i)>8.46||Math.abs(e)>31.45||Math.abs(i)<3.739&&Math.abs(e+20)<3.83||Math.abs(i)>7.22&&(Math.abs(e+27.2)<2.17||Math.abs(e-28.5)<1.73||i<0&&Math.abs(e-14.3)<1.76)||Math.abs(i)>7.53&&[[-20,1],[-20,-1],[-4.1,1],[8.21,-1],[18.63,-1]].some(([t,n])=>i*n>0&&Math.abs(e-t)<2.17)||Math.abs(i-Xc)<1.973&&e<19.28&&e>4.39||Math.abs(i-Wc)<1.721&&e<-.63&&e>-17.28||Math.abs(i-7.45)<.57&&Math.abs(e-19.35)<.52||Math.abs(i+8.08)<.55&&Math.abs(e+.46)<.52||Math.abs(Math.abs(i)-4.26)<.672&&Math.abs(e)>30.12?null:0}function Ib(){const i=new ha;i.background=new De(15332084),i.add(new ua(16775662,16767930,1.97));const e=new da(16777204,1.93);e.position.set(-4.3,7.4,4.37),i.add(e);const t=mb(),n=new jr,r=new jr,a=new jr;vb(i,t),xb(i,t);for(const s of[-1,1])Tb(n,r,a,s);return Rb(n,r),Ab(n,r,a),Pb(n,r),Cb(i),gh(r,a,n,Xc,yb,!0),gh(r,a,n,Wc,Sb,!1),Lb(i,r,a),Db(i,r),n.build(i,t,"shell"),r.build(i,t,"fitting"),a.build(i,t,"glass",!1),{scene:i,floor:Ub,works:[$a],spawn:{eye:[0,1.58,26],look:[0,3.4,-16]},portals:[{to:"outside",at:[0,1.58,30],radius:2.4},{to:"thought",at:[5,1.58,20],radius:3.45},{to:"celadon",at:[-5,1.58,0],radius:3.45}],route:[{eye:[3.56,1.58,22.78],look:[6.6,2.54,19.2]},{eye:[1.72,1.58,8.06],look:[0,6.1,-20]},$a.view,$a.detail,{eye:[-4.26,1.58,-25.76],look:[0,3.42,-20]},{eye:[-3.41,1.58,2.53],look:[-7.2,2.44,-.95]}],dispose:()=>t.dispose()}}var Mr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(u){a=u.instance,a.exports.__wasm_call_ctors()});function o(u){for(var x=new Uint8Array(u.length),p=0;p<u.length;++p){var b=u.charCodeAt(p);x[p]=b>96?b-97:b>64?b-39:b+4}for(var y=0,p=0;p<u.length;++p)x[y++]=x[p]<60?n[x[p]]:(x[p]-60)*64+x[++p];return x.buffer.slice(0,y)}function c(u,x,p,b,y,S,C){var P=u.exports.sbrk,E=b+3&-4,M=P(E*y),R=P(S.length),w=new Uint8Array(u.exports.memory.buffer);w.set(S,R);var L=x(M,b,y,R,S.length);if(L==0&&C&&C(M,E,y),p.set(w.subarray(M,M+b*y)),P(M-P(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function m(u){var x={object:new Worker(u),pending:0,requests:{}};return x.object.onmessage=function(p){var b=p.data;x.pending-=b.count,x.requests[b.id][b.action](b.value),delete x.requests[b.id]},x}function v(u){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),p=new Blob([x],{type:"text/javascript"}),b=URL.createObjectURL(p),y=f.length;y<u;++y)f[y]=m(b);for(var y=u;y<f.length;++y)f[y].object.postMessage({});f.length=u,URL.revokeObjectURL(b)}function _(u,x,p,b,y){for(var S=f[0],C=1;C<f.length;++C)f[C].pending<S.pending&&(S=f[C]);return new Promise(function(P,E){var M=new Uint8Array(p),R=++d;S.pending+=u,S.requests[R]={resolve:P,reject:E},S.object.postMessage({id:R,count:u,size:x,source:M,mode:b,filter:y},[M.buffer])})}function g(u){var x=u.data;if(!x.id)return self.close();self.ready.then(function(p){try{var b=new Uint8Array(x.count*x.size);c(p,p.exports[x.mode],b,x.count,x.size,x.source,p.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:b},[b.buffer])}catch(y){self.postMessage({id:x.id,count:x.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(u){v(u)},decodeVertexBuffer:function(u,x,p,b,y){c(a,a.exports.meshopt_decodeVertexBuffer,u,x,p,b,a.exports[l[y]])},decodeIndexBuffer:function(u,x,p,b){c(a,a.exports.meshopt_decodeIndexBuffer,u,x,p,b)},decodeIndexSequence:function(u,x,p,b){c(a,a.exports.meshopt_decodeIndexSequence,u,x,p,b)},decodeGltfBuffer:function(u,x,p,b,y,S){c(a,a.exports[h[y]],u,x,p,b,a.exports[l[S]])},decodeGltfBufferAsync:function(u,x,p,b,y){return f.length>0?_(u,x,p,h[b],l[y]):s.then(function(){var S=new Uint8Array(u*x);return c(a,a.exports[h[b]],S,u,x,p,a.exports[l[y]]),S})}}})();const Fb=[{role:"Model",frontal:[220,174,166],lateral:[212,171,155],contrast:[.757,.456],scale:1.446},{role:"Haejin",frontal:[217,174,165],lateral:[222,181,165],contrast:[1,.519],scale:1.383},{role:"Editor",frontal:[207,156,139],lateral:[193,145,122],contrast:[1,.608],scale:1.402},{role:"Fitting",frontal:[214,165,155],lateral:[210,168,152],contrast:[.909,.516],scale:1.522},{role:"Designer",frontal:[210,165,152],lateral:[204,161,144],contrast:[.914,.624],scale:1.605},{role:"Traveler",frontal:[209,161,152],lateral:[207,167,155],contrast:[.866,.636],scale:1.522},{role:"OfficerSeo",frontal:[224,172,159],lateral:[210,163,143],contrast:[.853,.701],scale:1.684},{role:"walker1",frontal:[219,165,148],lateral:[213,162,138],contrast:[.97,.772],scale:1.567},{role:"walker3",frontal:[216,166,159],lateral:[204,163,146],contrast:[.809,.624],scale:1.515},{role:"walker5",frontal:[209,160,143],lateral:[206,160,140],contrast:[.999,.848],scale:1.422},{role:"Okseon",frontal:[204,147,122],lateral:[203,146,116],contrast:[1.727,1.34],scale:1.503},{role:"Mija",frontal:[193,131,105],lateral:[207,147,113],contrast:[1.755,.97],scale:1.512},{role:"walker7",frontal:[211,159,139],lateral:[207,158,130],contrast:[1.166,.643],scale:1.722},{role:"WardStaff",frontal:[208,157,140],lateral:[212,167,144],contrast:[1.027,.569],scale:1.57},{role:"Doyun",frontal:[200,142,118],lateral:[189,138,111],contrast:[1.442,.411],scale:1.561},{role:"Chunsik",frontal:[180,122,103],lateral:[188,133,106],contrast:[2.114,.651],scale:1.604},{role:"Clerk",frontal:[213,161,140],lateral:[204,153,126],contrast:[1.516,.345],scale:1.651},{role:"OfficerHan",frontal:[204,149,126],lateral:[194,143,115],contrast:[2.029,.416],scale:1.561},{role:"walker2",frontal:[189,134,109],lateral:[170,119,92],contrast:[1.808,.42],scale:1.608},{role:"walker4",frontal:[211,159,143],lateral:[197,147,125],contrast:[1.218,.333],scale:1.467},{role:"walker6",beard:[9,6,5],frontal:[181,126,109],lateral:[195,142,118],contrast:[2.429,.935],scale:1.73},{role:"walker8",frontal:[204,156,139],lateral:[187,143,120],contrast:[1.663,.397],scale:1.601},{role:"Buyer",frontal:[209,159,135],lateral:[198,149,121],contrast:[1.1,.334],scale:1.581},{role:"Cutter",frontal:[192,139,113],lateral:[186,136,109],contrast:[1.452,.392],scale:1.43},{role:"Jihye",frontal:[208,164,149],lateral:[214,175,156],contrast:[.793,.681],scale:1.279},{role:"Yeseul",frontal:[215,178,165],lateral:[205,167,148],contrast:[.563,.854],scale:1.346},{role:"Woojin",frontal:[204,160,145],lateral:[196,156,136],contrast:[.665,.291],scale:1.35},{role:"Minho",frontal:[194,151,132],lateral:[182,140,118],contrast:[1.024,.276],scale:1.6},{role:"Sook",frontal:[203,150,129],lateral:[203,153,124],contrast:[1.948,1.743],scale:1.504},{role:"Jae",frontal:[183,127,103],lateral:[182,128,99],contrast:[2.291,.864],scale:1.71},{role:"Stylist",frontal:[209,169,158],lateral:[200,159,141],contrast:[.792,.65],scale:1.353},{role:"Docent",frontal:[216,168,159],lateral:[203,162,144],contrast:[1.1,.938],scale:1.353}],Ef=Fb.concat([{role:"Hejun",frontal:[194,139,115],lateral:[187,133,106],contrast:[1.87,.94],scale:1.53},{role:"BannerMan",frontal:[199,148,131],lateral:[192,141,117],contrast:[2.1,1.58],scale:1.61}]),fc=i=>{const e=i/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Nb=new Float32Array(Ef.flatMap(i=>[...i.frontal.map(fc),i.scale]));new Float32Array(Ef.flatMap(i=>{const[e,t]=i.contrast,n=Math.max(.19,Math.min(1.22,t/e));return[...i.frontal.map((r,a)=>fc(r)/fc(i.lateral[a]-(i.beard?.[a]??0))),n]}));const Ob=`
uniform sampler2D fibres;
vec2 threadUV(vec2 uv,vec2 cell){
 return (cell+.012+.976*(1.-abs(fract(uv*.5)*2.-1.)))*.5;
}
float fibre(vec2 uv,vec2 cell){
 return texture2D(fibres,threadUV(uv,cell)).g;
}
float dryGrain(vec3 p){
 return fract(52.982*fract(dot(floor(p*2100.),vec3(.06711056,.00583715,.02685))));
}
`,bh=`
varying vec3 bindPos,restNormal;
varying float outerwear;
varying vec2 stitch,skull;
varying vec4 mood;
varying float beardAge,keeperCut;
`,kb=`
 bool facialHair=abs(finish.x-39.)<.1&&finish.y>1.67;
 if(abs(finish.x-36.)<.1||facialHair){
   float lip=transformed.y-(finish.y>=22.||facialHair?1.589:1.587);
   float mid=smoothstep(1.522,1.567,transformed.y)*(1.-smoothstep(.019,.035,abs(transformed.x)))*(1.-smoothstep(-.1,-.068,transformed.z));
   float opening=speech.x*mid;
   transformed.y-=.0068*opening*(1.-smoothstep(-.004,.003,lip))*
      smoothstep(1.528,1.56,transformed.y);
   transformed.y-=speech.y*.004*smoothstep(.007,.025,abs(transformed.x))*mid*
      (1.-smoothstep(.003,.021,abs(lip)));
   transformed.z-=opening*.0013*(1.-smoothstep(.002,.013,abs(lip)));
   float brow=(1.-smoothstep(.007,.024,abs(transformed.y-1.675)))*
      (1.-smoothstep(.046,.069,abs(transformed.x)))*(1.-smoothstep(-.095,-.063,transformed.z));
   transformed.y-=speech.y*.005*brow*(1.-smoothstep(.003,.055,abs(transformed.x))-.24);
 }
`,zb=`
uniform sampler2D complexions;
uniform sampler2D keepers;
// Resolve the adjacent two rows in their own 2x2 sheet. Original UV
// addresses stay intact, including the ear relief and far-character rigs.
vec4 portraitTex(vec2 uv){
 return uv.y>1.?texture2D(keepers,(uv-vec2(0.,1.))*4.):texture2D(complexions,uv);
}
vec4 portraitTex(vec2 uv,float level){
 return uv.y>1.?textureLod(keepers,(uv-vec2(0.,1.))*4.,level+.29):textureLod(complexions,uv,level);
}
uniform vec4 faceAxes[34];
uniform vec4 frontalTones[34];
// Three rest-space projections keep pores round on both cheeks,
// the lower jaw and the neck. Normals are taken before animation.
float complexionGrain(vec2 place,vec2 base,vec4 landmark){
 vec2 cell=1.-abs(fract(place)*2.-1.);
 vec2 detailUV=(base+(landmark.xz+vec2(landmark.y*(.941+cell.x*.471),
     (landmark.w-landmark.z)*(.381+cell.y*.235)))/512.)/8.;
 vec3 pore=portraitTex(detailUV).rgb;
 vec3 soft=portraitTex(detailUV,2.208).rgb;
 return clamp(dot((pore-soft)/max(soft,vec3(.038)),vec3(.27,.53,.20)),-.105,.094);
}
vec3 faceColour(float id,vec2 uv,float strength,float pigment){
 // One immutable pair of skin views per character. A proxy in the distance
 // uses the same tile as its near counterpart, with a coarser eye/lip fit.
 float n=clamp(id-22.,0.,33.);
 vec4 landmark=faceAxes[int(n+.5)];
 if(id>=56.){
   n=clamp(id-56.,0.,33.);
   vec4 source=faceAxes[18];
   landmark=faceAxes[int(n+.5)];
   vec2 fit=vec2(landmark.y/source.y,(landmark.w-landmark.z)/(source.w-source.z));
   uv=clamp((landmark.xz+(uv*512.-source.xz)*fit)/512.,vec2(.027),vec2(.973));
 }
 float ey=landmark.z,my=landmark.w;
 vec2 c=landmark.xz;
 vec2 q=uv*512.-c;
 q.x*=81./landmark.y;
 float ax=abs(q.x);
 float e=abs(ax-81.);
 float height=q.y+.105*(ax-81.);
 float lid=max(.01,1.-pow(e/42.,2.));
 float span=15.3*lid+.8;
 float lw=(1.-smoothstep(32.,46.,e))*(1.-smoothstep(span,span+9.,abs(height)));
 float b=mood.z;
 // Small eye drift is confined inside the palpebral opening.
 vec2 eyeUV=uv;
 eyeUV.x+=lw*mood.w*.005;

 float line=q.y+ey-my+.0006*q.x*q.x;
 float edge=1.-smoothstep(13.,67.,ax);
 float gap=mood.x*edge*6.4;
 eyeUV.y-=smoothstep(-1.,1.,line)*gap*.0019*(1.-smoothstep(4.,23.,abs(line)));
 vec2 base=vec2(mod(floor(n*.5),4.)*2.,floor(n/8.)*2.+mod(n,2.));
 vec2 panelSize=vec2(8.,8.);
 vec3 scan=portraitTex((base+eyeUV)/panelSize).rgb;
 // Sweep skin down over the iris. Reuse colour from below this character's
 // brow and follow the curve of the lower lid towards the outer corner.
 if(b>.005&&e<56.&&abs(height)<37.){
   float seam=mix(-16.5*lid-1.,-1.72+10.85*lid,b);
   float cover=(1.-smoothstep(35.,51.,e))*(1.-smoothstep(14.,30.,abs(height)));
   vec2 pairFold=(base+uv+vec2(0.,(-height-23.+.15*height)/512.))/panelSize;
   vec3 skin=portraitTex(pairFold,.68).rgb;
   float shutter=1.-smoothstep(seam-1.,seam+3.,height);
   float lash=(1.-smoothstep(.36,2.95,abs(height-seam)))*(.483+.478*lid);
   float crease=1.-smoothstep(.08,2.23,abs(height-seam+6.3*lid));
   float shield=max(shutter,smoothstep(.682,.97,b));
   vec3 lidColour=skin*vec3(1.041,.961,.911)*(1.082-.162*crease-.118*smoothstep(.0,11.,height));
   scan=mix(scan,lidColour,shield*cover*smoothstep(.012,.34,b));
   scan*=1.-lash*cover*smoothstep(.052,.51,b);
 }
 float open=smoothstep(0.,1.,gap)*(1.-smoothstep(gap,gap+1.45,abs(line-1.3)));
 float teeth=smoothstep(2.51,5.64,gap)*(1.-smoothstep(.02,1.89,line))*(1.-smoothstep(25.,58.,ax));
 float glint=.84+.074*smoothstep(.0,.109,abs(fract(q.x/12.7)-.5));
 vec3 tongue=mix(vec3(.046,.009,.008),vec3(.123,.029,.026),smoothstep(1.35,6.23,line));
 vec3 cavity=mix(tongue,vec3(.518,.422,.349)*glint,teeth*.842);
 scan=mix(scan,cavity,open);
 // Kept for the raw portrait inspection shader. Optimized out during play.
 vec2 sideUV=(base+vec2(1.,0.)+skull)/panelSize;
 vec3 profile=portraitTex(sideUV).rgb;
 if(((n>=14.&&n<24.)||n==26.||n==27.||n==29.||n>=32.)&&pigment>.28){
   // The clean upper forehead is not present in a side photograph of
   // short hair. Project the unobstructed area above this actor's brows.
   float up=smoothstep(1.658,1.696,bindPos.y);
   vec2 forehead=vec2(landmark.x/512.-bindPos.x*1.49,(landmark.z-66.)/512.-(bindPos.y-1.699)*1.37);
   vec3 upper=portraitTex((base+forehead)/panelSize,1.79).rgb;
   profile=mix(profile,upper,up);
 }
 float continuity=smoothstep(.01,.997,pow(max(strength,.0001),.64));
 // Reproject a small clean patch at the same physical frequency on
 // the jaw, neck, ears and limbs. Mirror in rest space to keep it
 // continuous when a head turns, with no visible repeat along the throat.
 vec4 primary=frontalTones[int(n+.5)];
 // The counter portrait was lit from the left. Its bright cheek median
 // overexposes the rest of the face beside the eyes and nose. Match open
 // skin to the mid-face, including the throat, ears and hands and the far LOD.
 bool keeper=n==32.;
 if(keeper)primary.rgb*=vec3(.801,.793,.789);
 vec3 slab=bindPos*vec3(32.7,32.4,32.7);
 slab+=.029*sin(bindPos.yzx*187.+bindPos.zxy*136.);
 slab+=.018*cos(bindPos.zxy*303.+bindPos.xyz*176.);
 vec3 axis=restNormal*restNormal;
 axis*=axis;
 vec3 detail=vec3(complexionGrain(slab.zy+vec2(.128,.743),base,landmark),
                  complexionGrain(slab.xz+vec2(.442,.571),base,landmark),
                  complexionGrain(slab.xy+vec2(.711,.261),base,landmark));
 float textureDetail=dot(detail,axis)*inversesqrt(max(.005,dot(axis,axis)));
 // The same physical skin grain also crosses the UV blend. Distance
 // filtering prevents a moving camera from turning fine pores into noise.
 float footprint=max(length(dFdx(bindPos)),length(dFdy(bindPos)));
 float close=1.-smoothstep(.00063,.00163,footprint);
 float grain=textureDetail*close;
 // Below the jaw the paired views no longer add high frequencies.
 // Preserve the measured pore contrast through the transition.
 float lowerDetail=1.+.253*smoothstep(.052,.106,pigment)*(1.-smoothstep(1.536,1.581,bindPos.y));
 float sharedDetail=grain*min(1.309,primary.w)*.85*lowerDetail;
 // Calibrate the diffuse pigment first. Cloth shadows, jaw occlusion
 // and the lighting normal are applied separately below.
 if(pigment<.27)return primary.rgb*(1.+sharedDetail);
 vec3 colour=vec3(1.025,.986,.992);
 // The portrait supplies landmarks and soft contours. Each face has one
 // pigment and one continuous pore field across front and side, even at a distance.
 float planeWeight=smoothstep(1.548,1.584,bindPos.y);
 vec3 luma=vec3(.23,.59,.18);
 vec3 nominal=primary.rgb;
 vec3 albedo=scan*colour;
 vec2 centre=(base+eyeUV)/panelSize;
 vec3 broad=portraitTex(centre,2.763).rgb*colour;
 float centerPore=clamp(dot(albedo-broad,luma)/max(.075,dot(broad,luma)),-.254,.156);
 bool mature=n==10.||n==11.||n==12.||n==15.||n==20.||n==28.||n==29.||n==32.||n==33.;
 float pores=clamp(sharedDetail,-.062,.062);
 float level=bindPos.y-1.593-(bindPos.z+.079)*.245;
 vec2 cheekPlane=vec2((abs(bindPos.x)-.047)/.021,level/.031);
 float hollow=exp(-dot(cheekPlane,cheekPlane))*(1.-smoothstep(-.066,-.015,bindPos.z));
 // Use only the low frequencies of each portrait to shape the midface.
 vec3 blurred=portraitTex(centre,4.94).rgb*colour;
 float form=clamp(dot(broad-blurred,luma)/max(.098,dot(blurred,luma)),-.21,.12);
 float mask=continuity*(1.-smoothstep(-.104,-.067,bindPos.z));
 vec3 corrected=nominal*(1.+.84*pores-(mature?.075:.041)*hollow+(mature?.38:.235)*mask*form);
 // Pinnae are part of the head grid. Along their anterior attachment
 // UV0 is faded all the way out. Only the folds pick up relief from
 // the local grayscale profile in the second row of silk01. Every ear
 // inherits the wearer's cheek pigment and grain, including behind it.
 if(bindPos.z>-.040&&abs(bindPos.x)>.054&&bindPos.y>1.595&&bindPos.y<1.687){
   float cartilage=clamp(strength*1.14,0.,1.);
   vec3 baseEar=mix(corrected,primary.rgb*(1.+sharedDetail),.76);
   vec3 pinna=portraitTex((vec2(1.)+uv)/panelSize).rgb;
   float fold=clamp(dot(pinna,vec3(.23,.59,.18))/.442,.32,1.27);
   return mix(baseEar,baseEar*vec3(1.063,.958,.911)*mix(1.,fold,.772),cartilage);
 }
 // Keep the identity, lips, brows, sclera, lashes and nostrils.
 // The masks are in metres on the bind surface, including when
 // blinking or speaking. They fade out before the cheekbone.
 float u=abs(bindPos.x),y=bindPos.y;
 float orbit=length(vec2((u-.0313)/.027,(y-1.659)/.0143));
 float orbital=1.-smoothstep(.67,1.55,orbit);
 float brow=length(vec2((u-.031)/.031,(y-1.677)/.012));
 float feature=max(orbital,1.-smoothstep(.624,1.427,brow));
 float tip=length(vec2(u/.018,(y-1.615)/.0155));
 float nose=max(1.-smoothstep(.695,1.343,tip),
                (1.-smoothstep(.003,.015,u))*(1.-smoothstep(.011,.03,abs(y-1.638))));
 float lip=length(vec2(u/.027,(y-1.589)/.012));
 feature=max(feature,max(nose,1.-smoothstep(.775,1.50,lip)));
 float bridge=(1.-smoothstep(-.108,-.071,bindPos.z))*smoothstep(.04,.89,continuity);
 // The cheek flush is anchored between the nose and the ear.
 // Do not introduce a colour change at the UV crossover.
 vec2 cheek=vec2((u-.044)/.022,(y-1.63)/.016);
 float flush=exp(-dot(cheek,cheek))*(1.-smoothstep(-.092,-.05,bindPos.z));
 corrected*=1.+vec3(.026,-.009,-.004)*flush;
 {
   // Keep the nasolabial fold and creases below the eye from the same
   // scan, without multiplying the forehead and cheek by its illumination.
   // The difference of mips is signed; flat skin has no offset.
   float foldU=.014+.015*(1.-smoothstep(1.574,1.616,y));
   float lines=1.-smoothstep(.003,.011,abs(u-foldU));
   lines*=smoothstep(1.57,1.589,y)*(1.-smoothstep(1.613,1.624,y));
   float underEye=length(vec2((u-.036)/.026,(y-1.642)/.008));
   float etch=max(lines,1.-smoothstep(.41,1.56,underEye));
   float ridges=dot(broad-portraitTex(centre,4.24).rgb*colour,luma)/max(.08,dot(nominal,luma));
   float detail=clamp(.47*ridges+.26*centerPore*close,-.105,.069);
   corrected*=1.+etch*detail*smoothstep(.12,.8,continuity)*mix(.40,mature?.85:.44,smoothstep(.012,.026,u));
 }
 {
    // Soft transition over bare skin. Preserve eye whites, eyebrow,
    // nostrils and lips, including their motion. No view-dependent mask.
    float bare=smoothstep(.38,.994,feature);
    float focus=max(1.-smoothstep(.6,1.06,orbit),1.-smoothstep(.56,1.04,lip));
    float anchor=max(focus,1.-smoothstep(.48,1.22,brow));
    float protect=max(focus,.68*anchor);
    float surround=smoothstep(.016,.098,dot(albedo,luma));
    // Retain the midtones in the nose shadow and around the eye sockets.
    // Only the reflected softbox, not the entire bridge, was too bright.
    if(keeper)albedo*=mix(vec3(.979,.996,.991),vec3(1.),protect);
    float mids=surround*max(nose,orbital)*(1.-protect);
    albedo+=nominal*(keeper?.061:.018)*mids;
    // Separate chroma from value. The studio catchlight is a cooler colour
    // than the cheek. Bring the bare bridge into the same light without
    // tinting the eye, brow or the moving lip.
    vec3 neutral=nominal*(dot(albedo,luma)/max(.06,dot(nominal,luma)));
    albedo=mix(albedo,neutral,.576*mids);
    // The source strip has a catchlight across the brow ridge. Taper it
    // into the forehead at both ends instead of tracing the eyebrow mask.
    float ridge=smoothstep(1.67,1.694,y)*(1.-smoothstep(1.694,1.711,y));
    albedo*=1.-(keeper?.238:.066)*ridge;
    float tipGlow=smoothstep(.254,.482,dot(albedo,luma))*nose;
    albedo*=1.-(keeper?.259:.13)*tipGlow;
    // Fade the studio-lit forehead and bridge into the common material,
    // leaving the dark nostrils, brows, lips and eyes intact.
    float openSkin=smoothstep(.081,.251,dot(albedo,luma))*(1.-focus);
    albedo=mix(albedo,corrected,.55*openSkin);
    feature=mix(feature,bare,.31);
    float furrow=length(vec2((u-.033+.40*(y-1.59))/.0054,(y-1.593)/.024));
    if(keeper)corrected*=1.-.081*exp(-furrow*furrow)*bridge;
 }
 vec3 surface=mix(corrected,albedo,feature*bridge);
 float pixelSpan=length(fwidth(bindPos));
 if(beardAge>.001&&y<1.644&&y>1.514&&bindPos.z<-.008){
   // A day's growth follows the jaw and sides of the mouth, including when
   // the head turns. Use bind coordinates so no hair drifts over the UV seam.
   float lower=smoothstep(1.518,1.549,y);
   float jaw=lower*(1.-smoothstep(1.568+.343*u,1.586+.46*u,y));
   float lip=(1.-smoothstep(.021,.034,u))*smoothstep(1.593,1.599,y)*
             (1.-smoothstep(1.606-.224*u,1.612-.16*u,y));
   float clearMouth=(1.-smoothstep(.017,.028,u))*(1.-smoothstep(.005,.012,abs(y-1.588)));
   float forward=1.-smoothstep(-.058,-.011,bindPos.z);
   float mask=max(lip,jaw)*forward*(1.-clearMouth)*smoothstep(.15,.55,pigment);
   vec3 basis=vec3(bindPos.x,y+bindPos.x*.12,bindPos.z);
   float grain=dryGrain(basis*vec3(.73,.407,.623));
   float density=mix(.162+.527*smoothstep(.7,.949,grain),.249,smoothstep(.00046,.00184,pixelSpan));
   surface*=1.-vec3(1.15,1.06,.94)*clamp(beardAge,0.,1.)*mask*density;
 }
 if(n==32.&&y<1.612&&bindPos.z<-.082){
   // Hejun's short moustache. Match the combed arcs in whiskers.py.
   // This filtered skin underlay remains once the filaments are subpixel.
   float v=clamp(u/.026,0.,1.);
   float r=1.6064+.0012*sin(3.14159*v)-.0104*v*v-.0019*(1.-smoothstep(.0,.19,v));
   float bottom=1.5963-.00075*sin(3.14159*v)-.0062*v*v*v;
   float shadow=(1.-smoothstep(r-.002,r+.0023,y))*smoothstep(bottom-.0021,bottom+.0017,y);
   shadow*=(1.-smoothstep(.023,.028,u))*(.58+.42*smoothstep(.0003,.0041,u));
   float chin=(1.-smoothstep(.011,.024,u))*smoothstep(1.549,1.56,y)*(1.-smoothstep(1.565,1.577,y));
   surface*=1.-vec3(.663,.622,.577)*(.89*shadow+.26*chin);
 }
 return mix(nominal*(1.+sharedDetail),surface,planeWeight*smoothstep(.24,.78,pigment));
}
`,Bb=`
 float materialId=floor(vFinish.x+.5);
 float fold=0.;
 float thread=0.;
 float warmth=0.;
 float underJaw=0.;
 bool hair=materialId==29.||(materialId>=37.&&materialId<=39.);
 bool keeperHair=keeperCut>.5&&hair&&!(materialId==39.&&vFinish.y>1.67);
 if(materialId==36.){
    float id=floor(vFinish.y+.5);
    float occ=.51+.49*vColor.g;
    vec3 baseSkin=faceColour(id,stitch,pow(max(vColor.r,0.),.76),vColor.b);
    {
       bool limb=vColor.b<.06;
       float mandible=smoothstep(.211,.79,vColor.b/max(.015,vColor.g));
       float neckShade=.994-.161*smoothstep(1.492,1.564,bindPos.y);
       float shade=limb?.934:mix(neckShade,.952+.048*smoothstep(1.55,1.59,bindPos.y),mandible);
       // Gentle falloff below the jaw and at the hairline is anchored to
       // anatomy rather than the camera. Leave the eyes completely clear.
       float rimY=1.55+.057*smoothstep(-.113,.008,bindPos.z);
       float below=1.-smoothstep(rimY-.009,rimY+.011,bindPos.y);
       float hollow=smoothstep(rimY-.054,rimY-.006,bindPos.y);
       float downward=smoothstep(.14,.84,-normalize(restNormal).y);
       shade*=1.-(.094+.168*hollow+.233*downward)*below*smoothstep(1.489,1.538,bindPos.y);
       shade*=1.-.113*downward*smoothstep(1.536,1.567,bindPos.y)*(1.-smoothstep(1.58,1.612,bindPos.y));
       // A soft shadow between the sternomastoids, under the chin and
       // just beneath the hairline. The attached contact shade remains
       // stable while the camera passes the cheek in late afternoon.
       if(!limb&&mandible<1.){
         float sinew=(abs(bindPos.x)-.023-(bindPos.y-1.524)*.132)*83.;
         float anterior=1.-smoothstep(-.061,-.01,bindPos.z);
         shade*=1.-.103*(1.-smoothstep(1.478,1.518,bindPos.y));
         shade*=1.+anterior*(.062*exp(-sinew*sinew)-.038)*(1.-mandible);
       }
       shade*=1.-(1.-smoothstep(-.129,-.046,bindPos.z))*.25*smoothstep(1.686,1.732,bindPos.y);
       // A shallow hollow below the zygoma and lower lip. Use the
       // side of the physical cheek, with a soft transition to the neck.
       float lower=bindPos.y-1.604-(bindPos.z+.075)*.253;
       float hollowDepth=lower/.0165;
       float lateral=(abs(bindPos.x)-.055)/.022;
       float muscle=exp(-hollowDepth*hollowDepth-lateral*lateral);
       float mental=(bindPos.y-1.5765)/.0049;
       shade*=1.-.078*muscle*(1.-smoothstep(-.066,-.028,bindPos.z));
       shade*=1.-.083*exp(-mental*mental)*exp(-bindPos.x*bindPos.x*2356.)*(1.-smoothstep(-.111,-.084,bindPos.z));
       // Avoid stacking painted occlusion, the jaw normal and the shadow
       // map at the collar. Keep a narrow contact at the rim of the jaw.
       if(!limb&&(id==36.||id==54.)){
         float throat=smoothstep(1.426,1.484,bindPos.y)*(1.-smoothstep(rimY-.003,rimY+.019,bindPos.y));
         float softness=id==36.?.427:.311;
         underJaw=throat*softness*(1.-.40*downward);
         shade=mix(shade,1.,underJaw);
         occ=mix(occ,1.,underJaw*.54);
       }
       diffuseColor.rgb=baseSkin*occ*shade;
    }
    // Short tapered roots immediately in front of the pinna. The
    // shadow is continuous from the fine ends to the hair geometry.
    // Filter the strand pattern in distance instead of stippling it.
    float role=id-22.;
    bool shortCut=(role>=14.&&role<24.)||role==26.||role==27.||role==29.||role==32.||role==33.;
    if(bindPos.y>1.594&&abs(bindPos.x)>.052&&bindPos.z<-.016&&bindPos.z>-.086){
      float s=bindPos.z,h=bindPos.y-1.611;
      float upward=smoothstep(.0,.057,h);
      float axis=s+.044-.004*upward+.0013*sin(105.*h+role);
      float strand=fibre(vec2(axis*14.2+h*.613,h*4.85),vec2(1.,1.));
      float width=.0023+.019*upward;
      float taper=(1.-smoothstep(width*.43,width+.003,abs(axis)))*smoothstep(.0,.022,h+.003*strand);
      taper*=smoothstep(.053,.064,abs(bindPos.x))*(1.-smoothstep(-.031,-.024,s));
      taper*=1.-smoothstep(.072,.107,h);
      float rootTone=shortCut?clamp(.748+strand*.72,.73,.96):.21*upward;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.012,.012),rootTone*taper*(.354+.646*upward));
    }
    if(shortCut&&bindPos.y>1.596&&bindPos.z>-.058&&bindPos.z<.039&&abs(bindPos.x)>.055){
      // The fade lives on the scalp and stops at the embedded helix.
      float delta=abs(bindPos.z+.011);
      float hairline=1.662-.047*smoothstep(.008,.032,delta);
      float seed=bindPos.z*24.+.782*bindPos.y;
      float nap=fibre(vec2(seed,bindPos.y*9.3),vec2(1.,1.));
      float fade=smoothstep(hairline-.010,hairline+.015,bindPos.y+.016*(nap-.25));
      fade*=smoothstep(-.051,-.039,bindPos.z)*(1.-smoothstep(.022,.037,bindPos.z));
      fade*=smoothstep(.057,.068,abs(bindPos.x))*(1.-smoothstep(.00003,.018,vColor.r));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.017,.012,.013)*(.57+nap),.866*fade);
    }
    float nape=smoothstep(1.602,1.655,bindPos.y)*smoothstep(.032,.065,bindPos.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.029,.02,.016)*(.726+dryGrain(bindPos)*.65),nape*.966);
    warmth=.93;
 }else if(materialId==28.){
    warmth=.78;
    float collar=1.-smoothstep(1.46,1.56,bindPos.y);
    diffuseColor.rgb*=mix(.72,1.02,collar);
    if(bindPos.y>1.458&&abs(bindPos.x)<.08){
      float side=smoothstep(-.072,.043,bindPos.z);
      float notch=sin(min(1.,abs(bindPos.x)*19.+(bindPos.y-1.513)*3.)*6.);
      diffuseColor.rgb*=vec3(1.,.919,.904)*(.872+.021*notch+side*.068);
    }
 }else if(materialId>=37.&&materialId<=39.){
    // The inner surface wraps the scalp twice. Each overlapping strip
    // spans a narrow swatch and carries its own root-to-tip direction.
    vec2 root=vec2(stitch.x,1.-stitch.y);
    float veil=1.;
    if(materialId==37.){
      vec4 coverage=comb(vFinish.y,stitch);
      if(coverage.a<.298)discard;
      root.x=.142*root.x+.238*vFinish.y;
      veil=clamp(.71+2.71*coverage.g,.736,1.281);
    }else if(materialId==39.){
      root.x=fract(vFinish.y)+.006*root.x;
    }else{
      root.x+=.011*sin(root.y*9.+root.x*19.)+.003*sin(root.y*4.66+root.x*28.);
    }
    vec3 strands=texture2D(grooming,root).rgb;
    thread=clamp(sqrt(dot(strands,vec3(.29,.55,.16)))*4.6,.27,2.15);
    float tip=.878+.223*smoothstep(.018,.72,root.y);
    bool facialHair=materialId==39.&&vFinish.y>1.67;
    float highlight=.015+.192*exp(-pow(abs(root.y-.336)*8.16,2.0));
    tip*=1.+highlight*clamp(thread,0.,1.53);
    diffuseColor.rgb=(diffuseColor.rgb+.0011)*tip*veil*(.242+.775*thread);
    diffuseColor.rgb*=vec3(.98,.994,1.025);
    if(facialHair){thread=min(thread,.72);diffuseColor.rgb*=.69;}
 }else if(materialId==29.){
    float strand=fibre(vec2(stitch.x*1.8+bindPos.x*1.72,stitch.y*.91),vec2(1.,1.));
    float sweep=atan(bindPos.z+.025,bindPos.x+.00001)*9.41+sin(bindPos.y*24.)*.16;
    float strands=fibre(vec2(sweep,bindPos.y*6.8),vec2(1.,1.));
    diffuseColor.rgb=(diffuseColor.rgb+.0027)*clamp(.621+strand*4.31+strands*4.67,.62,2.13);
    thread=strand*.5+strands*.51;
 }else if(materialId==12.||materialId==30.){
    vec2 panel=vec2(bindPos.x+bindPos.z*.72,bindPos.y+bindPos.z*.26);
    bool hide=materialId==30.;
    float grain=fibre(panel*(hide?8.9:4.8),hide?vec2(0.,1.):vec2(1.,0.));
    thread=clamp((grain-(hide?.083:.19))*(hide?2.3:.97),-.34,.39);
    float cm=bindPos.y*81.+sin(bindPos.x*28.+bindPos.z*22.)*1.74+sin(bindPos.y*28.+bindPos.x*6.);
    float crease=pow(.5+.5*cos(cm),5.);
    float pull=1.-smoothstep(.026,.131,min(abs(bindPos.y-.536),abs(bindPos.y-1.111)));
    fold=hide?0.:crease*(.22+.78*pull)*(.5+.5*cos(panel.x*13.));
    float fuzz=dryGrain(bindPos);
    float stitchLine=hide?0.:smoothstep(1.06,1.11,bindPos.y)*smoothstep(.209,.271,abs(bindPos.x));
    float pocket=1.-smoothstep(.001,.015,abs(abs(bindPos.x)-.127));
    fold+=stitchLine*.114;
    if(hide)fold+=smoothstep(.255,.307,bindPos.z)*pocket*.275;
    float seamShade=1.;
    if(hide&&bindPos.z>.26){
      float trim=1.-smoothstep(.001,.011,abs(bindPos.y-1.21));
      float seam=1.-smoothstep(.002,.02,abs(abs(bindPos.x)-.118));
      seamShade=(.89+.11*smoothstep(1.18,1.38,bindPos.y))*(1.-.22*max(trim,seam));
    }
    // Project the garment onto the rest pose so the folds move with the bones.
    if(outerwear>.5&&materialId==12.&&vFinish.y>.5){
      float chest=clamp(bindPos.x/.399,-.5,.5);
      float side=smoothstep(.192,.244,abs(bindPos.x));
      float height=clamp((1.50-bindPos.y)/.54,.0,1.);
      float sleeve=clamp((1.46-bindPos.y)/.675,.0,1.);
      float cover=1.-smoothstep(-.025,.052,bindPos.z);
      float across=mix(.348+.184*chest,.498+chest*.512,cover);
      float edge=.5+sign(bindPos.x)*(.258+.117*sleeve+.028*sin(bindPos.z*29.));
      vec2 axis=mix(vec2(across,.187+.732*height),vec2(edge,.249+.652*sleeve),side);
      vec4 swatch=texture2D(collection,vec2(outerwear-1.+axis.x,axis.y)*.25);
      diffuseColor.rgb=mix(diffuseColor.rgb,swatch.rgb*1.09,swatch.a*.90);
      fold*=.48;
    }
    diffuseColor.rgb*=(1.+thread*1.191-fold*.432+.111*(fuzz-.5))*seamShade;
 }
`,vh=`
uniform sampler2D fringe,grooming;
vec4 comb(float id,vec2 uv){
  return texture2D(fringe,vec2((id+.017+.966*uv.x)*.25,.025+.955*(1.-uv.y)));
}
`;function Hb(i,e,t=!1){if(i.uniforms.fringe={value:e.fringe},t){i.vertexShader=`varying vec2 hairUV;
`+i.vertexShader.replace("vFinish=finish;","vFinish=finish;hairUV=uv;"),i.fragmentShader=vh+`varying vec2 vFinish, hairUV;
`+i.fragmentShader.replace("#include <alphatest_fragment>","if(abs(vFinish.x-37.)<.1&&comb(vFinish.y,hairUV).a<.298)discard;");return}i.uniforms.grooming={value:e.grooming},i.uniforms.collection={value:e.collection},i.uniforms.fibres={value:e.fibres},i.uniforms.keepers={value:e.keepers},i.uniforms.complexions={value:e.complexions},i.uniforms.frontalTones={value:Nb},i.uniforms.faceAxes={value:new Float32Array(e.facefit.flat())},i.vertexShader=`attribute vec2 profileCoord;
`+bh+i.vertexShader.replace("vFinish=finish;",`vFinish=finish;
     // Preserve the near keeper's own UV fit. Distant walkers use the remapped fit.
     if(abs(finish.x-36.)<.1&&speech.w>.5&&abs(finish.y-54.)>.1)vFinish.y=55.+speech.w;
     keeperCut=abs(speech.w-33.)<.1?1.:0.;
     beardAge=max(0.,-speech.w);
     skull=profileCoord;
     bindPos=position;restNormal=normal;stitch=uv;
     outerwear=0.;
     #ifdef USE_INSTANCING_COLOR
       if(distance(instanceColor,vec3(.313989,.056128,.090842))<.001)outerwear=1.;
       if(distance(instanceColor,vec3(.038204,.198069,.508881))<.001)outerwear=2.;
       if(distance(instanceColor,vec3(.791298,.708376,.545724))<.001)outerwear=3.;
     #endif
     float blink=1.-smoothstep(.009,.086,abs(mod(sceneTime+row*1.91,4.39)-.105));
     mood=vec4(speech.xy,max(speech.z,blink),sin(sceneTime*1.8+row*.59));`),i.fragmentShader=`uniform sampler2D collection;
`+bh+vh+Ob+zb+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Bb).replace("#include <metalnessmap_fragment>",`
       if(materialId==36.)roughnessFactor=.596;
       if(hair)roughnessFactor=clamp(.868-.085*thread,.719,.88);
       if(materialId==30.)roughnessFactor=.57-.089*thread;
       if(materialId==12.)roughnessFactor=.809-.14*thread;
       #include <metalnessmap_fragment>`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
       if(materialId==36.){
         // Reduce the bright edge where the underside of the jaw turns
         // away from the sky. The lips and eyes keep their highlights.
         float turn=smoothstep(1.546,1.606,bindPos.y);
         material.specularColor*=mix(.45,1.,turn);
         material.specularF90=mix(.19,.726,turn);
       }
       if(hair){
         // Dry hair at the market lamps. Preserve the colour variation
         // without turning a cutout edge into a white pinprick.
         material.specularColor*=.153+.093*thread;
         material.specularF90=.087;
         if(keeperHair){
           material.specularColor*=.34;
           material.specularF90=.017;
         }
       }`).replace("#include <opaque_fragment>",`
       float lightEdge=clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.);
       // Soft grazing response at the cheek and ear, cloth nap and hair.
       outgoingLight+=diffuseColor.rgb*warmth*vec3(.088,.045,.033)*(1.+.66*lightEdge);
       if(hair){
         float rim=lightEdge*lightEdge*.54;
         float subsurface=.066+.054*thread+(.058+.124*thread)*rim;
         outgoingLight+=diffuseColor.rgb*subsurface;
         if(keeperHair){
           // Retain the direction of each lock, roll silver strands into soft black.
           float value=dot(outgoingLight,vec3(.25,.60,.15));
           outgoingLight=vec3(1.14,.99,.94)*(1.12*value/(1.+value*13.));
         }
       }
       if(materialId==36.){
         // Roll off direct light on skin before ACES, leaving albedo contrast
         // in eyes, brows and cheeks. Use irradiance, so darker complexions
         // receive the same exposure as light skin under the same lamp.
         vec3 luma=vec3(.2126,.7152,.0722);
         float irradiance=dot(outgoingLight,luma)/max(.033,dot(diffuseColor.rgb,luma));
         // Floor bounce falls with the local diffuse light at dusk.
         outgoingLight+=diffuseColor.rgb*vec3(.81,.94,1.)*underJaw*min(.15,irradiance*.297);
         float over=max(irradiance-.86,0.);
         outgoingLight*=1./(1.+.398*over*over/(over+.124));
       }
       if(materialId==12.)outgoingLight+=diffuseColor.rgb*.111*lightEdge;
       #include <opaque_fragment>`)}function Gb(i){const[e,t,n,r]=new Uint32Array(i,0,4),a=new Float32Array(e*14),s=new Uint8Array(a.buffer),o=new Uint16Array(t);Mr.decodeVertexBuffer(s,e,56,new Uint8Array(i,16,n)),Mr.decodeIndexBuffer(new Uint8Array(o.buffer),t,2,new Uint8Array(i,16+n,r));const{joints:c,axis:l}=JSON.parse(new TextDecoder().decode(new Uint8Array(i,16+n+r))),h=new vt,f=new Ed(a,14),d=new Float32Array(e*3),m=new Float32Array(e*3),v=new De;for(let _=0;_<e;_++){const g=_*56;for(let u=0;u<3;u++)m[_*3+u]=(s[g+12+u]-128)/127;v.setRGB(s[g+16]/255,s[g+17]/255,s[g+18]/255,mt),a[_*14+7]===12&&a[_*14+8]>.5&&v.multiply(new De(2440783)),v.toArray(d,3*_)}return h.setIndex(new wt(o,1)),h.setAttribute("position",new Ti(f,3,0)),h.setAttribute("normal",new wt(m,3)),h.setAttribute("color",new wt(d,3)),h.setAttribute("uv",new Ti(f,2,5)),h.setAttribute("finish",new Ti(f,2,7)),h.setAttribute("profileCoord",new Ti(f,2,9)),h.setAttribute("pair",new Ti(f,3,11)),{g:h,joints:c,axis:l}}function Vb(){const i=document.createElement("canvas");i.width=256,i.height=338;const e=i.getContext("2d");e.fillStyle="#fcf4e1",e.fillRect(0,0,256,338),e.fillStyle="#165263",e.fillRect(0,0,256,99),e.fillStyle="#c39751",e.fillRect(0,94,256,5);for(let n=0;n<4;n++){const r=62-7*n,a=75-n*15;e.fillStyle=n===3?"#d6b478":"#fdf3dc",e.beginPath(),e.moveTo(128-r,a),e.lineTo(128,a-14),e.lineTo(128+r,a),e.lineTo(128+r*.69,a+5),e.lineTo(128-r*.69,a+5),e.fill()}e.textAlign="center",e.fillStyle="#102834",e.font='bold 48px "Malgun Gothic",sans-serif',e.fillText("전시 해설",128,174),e.font="bold 38px Arial",e.fillText("DOCENT",128,222),e.fillStyle="#977541",e.font="33px sans-serif",e.fillText("展览讲解",128,278),e.fillStyle="#165263",e.fillRect(0,316,256,22);const t=new ui(i);return t.colorSpace=mt,t.anisotropy=4,t}function Wb(i,e,t,n){const r=new Bc({vertexColors:!0,roughness:.77,side:Bt}),a=Vb();return r.addEventListener("dispose",()=>a.dispose()),r.customProgramCacheKey=()=>"museum-docent-v1",r.onBeforeCompile=s=>{s.uniforms.guidePass={value:a},s.uniforms.speech={value:t},s.uniforms.sceneTime=n,s.uniforms.poses={value:e},s.vertexShader=`
      uniform mat4 poses[47];
      uniform vec4 speech;
      uniform float sceneTime;
      const float row=0.;
      attribute vec3 pair;
      attribute vec2 finish;
      varying vec2 vFinish;
    `+s.vertexShader.replace("void main() {",`void main(){
        mat4 pose=poses[int(pair.x+.5)]*(1.-pair.z)+poses[int(pair.y+.5)]*pair.z;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        if(finish.x>=37.&&finish.x<=39.){
          vec3 scalp=normalize(position-vec3(.0,1.674,-.021));
          objectNormal=normalize(mix(objectNormal,scalp*sign(dot(scalp,objectNormal)),finish.x==38.?.35:.83));
        }
        objectNormal=mat3(pose)*objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish=finish;
        ${kb}
        transformed=(pose*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec2 vFinish;
`+s.fragmentShader,Hb(s,i),s.fragmentShader=`uniform sampler2D guidePass;
`+s.fragmentShader.replace("texture2D(complexions,uv)","texture2D(complexions,fract(uv*vec2(4.,8.)))").replace("textureLod(complexions,uv,level)","textureLod(complexions,fract(uv*vec2(4.,8.)),level)").replace("#include <roughnessmap_fragment>",`
        vec2 badgeUV=vec2(.5-bindPos.x/.067,(bindPos.y-1.152)/.09);
        if(bindPos.z<-.167 && all(greaterThanEqual(badgeUV,vec2(0.))) && all(lessThanEqual(badgeUV,vec2(1.)))){
          diffuseColor.rgb=texture2D(guidePass,badgeUV).rgb;
        }
        if(materialId==12. && vFinish.y>.5 && abs(bindPos.x)>.216 && abs(bindPos.y-1.176)<.006){
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.407,.181),.74);
        }
        #include <roughnessmap_fragment>`)},r}function Xb(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");for(const n of[64,46,82]){const r=n===64?64:22,a=e.createRadialGradient(n,64,0,n,64,r);a.addColorStop(0,"#2c1e12da"),a.addColorStop(1,"#2c191100"),e.fillStyle=a,e.fillRect(0,0,128,128)}const t=new Je(new Et(.86,.61),new Xt({map:new ui(i),transparent:!0,depthWrite:!1,opacity:.66}));return t.position.y=.007,t.rotation.x=-Math.PI/2,t.renderOrder=2,t}async function qb(i){const e=new Gc;async function t(R){const w=await e.loadAsync(await i.url("docent-"+R+".webp"));return w.colorSpace=mt,w.flipY=!1,w.anisotropy=4,w.wrapS=w.wrapT=Xn,w}const[n,r,a,s,o]=await Promise.all([i.bytes("docent.bin"),t("face"),t("fringe"),t("hair"),t("weave"),Mr.ready]),{joints:c,g:l,axis:h}=Gb(n),f=c.map(()=>new Ye),d=new lt,m={value:0},v={facefit:Array.from({length:34},()=>h),complexions:r,fringe:a,grooming:s,fibres:o,keepers:r,collection:o},_=Wb(v,f,d,m);_.addEventListener("dispose",()=>{for(const R of[r,a,s,o])R.dispose()});const g=new Nr,u=new Je(l,_);u.name="Museum guide",l.boundingSphere=new fi(new O(0,.91,0),1.13),g.scale.setScalar(.954),g.add(u,Xb());const x=new O,p=new Ft;function b(R,w=0,L=0,I=0,U=0){const F=f[R],{point:B,parent:k}=c[R];F.makeRotationFromEuler(p.set(w,L,I,"YXZ")),x.fromArray(B).applyMatrix4(F),F.setPosition(B[0]-x.x,B[1]-x.y+U,B[2]-x.z),k>=0&&F.premultiply(f[k])}let y=-1,S=0,C=0;const P=Math.sin,E=Math.cos;function M(R,w,L){const I=y<0?.033:Math.min(.12,Math.max(0,R-y));m.value=R,C=w?C+I:0,S=Di.damp(S,w?1:0,6.8,I);const U=L.position.x-g.position.x,F=L.position.z-g.position.z,B=Math.atan2(-U,-F);y<0&&(g.rotation.y=B),y=R;const k=B-g.rotation.y,j=Math.atan2(P(k),E(k));g.rotation.y+=j*(1-Math.exp(-3.5*I));const Z=Di.clamp(j,-.61,.61),ee=Math.hypot(U,F),le=S*.052*P(5.16*R)-.086*Math.exp(-(((C-.44)*6)**2)),me=P(R*1.96),Ue=Di.smoothstep(7-ee,0,5),Re=Math.max(0,.34+.28*P(21*R)+.22*P(30.1*R)+.145*P(8.91*R));d.set(S*Re,-.38-.39*Ue-.07*me,0,0),b(0,0,0,.006*P(.76*R)),b(1,.014*me,-.06*S,.011*P(.97*R),.002*me),b(2,.013*me,.078*S+.04*P(.86*R),-.013*P(.92*R),.002*me),b(3,.015+.45*le,.36*Z),b(4,.018+.55*le+.023*P(.93*R),.64*Z-.039*P(.86*R),.028*E(R*1.19));for(let q=0;q<2;q++){const Y=5+q*6,te=q*2-1,ge=S*(q===0?.79+.165*E(C*2):.2+.19*P(C*3.2));b(Y,.008+.01*te,.016*te,.008*te),b(Y+1,-.022),b(Y+2,.012,-.055*te),b(Y+3,-.109+.43*ge+.02*me,-te*(.088+.52*ge),te*(-.07+.384*ge)),b(Y+4,.236+1.087*ge+.029*P(R*2.5),-.092*te,te*.151*ge),b(Y+5,-.082+.06*me,-te*.94*ge,te*.118*ge);const ue=.196-.143*ge;for(let Ke=0;Ke<4;Ke++){const N=17+15*q+Ke*3;b(N,(Ke-1.39)*.031,0,-te*1.33*ue),b(N+1,0,0,-te*1.59*ue),b(N+2,0,0,-te*.95*ue)}const Pe=29+15*q;b(Pe,-.16,.03*te,-.14*te),b(Pe+1,-.123,.031*te,.09*te),b(Pe+2,-.083,0,.063*te)}}return{model:g,update:M}}function jb(i,e){const[t,n,r,a]=new Uint32Array(i,0,4),s=new Uint16Array(t*6),o=new Uint32Array(n);Mr.decodeVertexBuffer(new Uint8Array(s.buffer),t,12,new Uint8Array(i,16,r)),Mr.decodeIndexBuffer(new Uint8Array(o.buffer),n,4,new Uint8Array(i,16+r));const c=new Float32Array(t*3),l=new Uint16Array(t*2),h=new Map,f=[];for(let v=0;v<t;v++){const _=v*6;for(let x=0;x<3;x++)c[v*3+x]=(s[_+x]-32768)*(e/a);l[v*2]=s[_+3],l[v*2+1]=s[_+4];const g=(s[_]*65536+s[_+1])*65536+s[_+2],u=h.get(g);u===void 0?h.set(g,v):f.push(v*3,u*3)}const d=new vt;d.setIndex(new wt(o,1)),d.setAttribute("position",new wt(c,3)),d.setAttribute("uv",new wt(l,2,!0)),d.computeVertexNormals();const m=d.attributes.normal.array;for(let v=0;v<f.length;v+=2)for(let _=0;_<3;_++)m[f[v+1]+_]+=m[f[v]+_];for(let v=0;v<f.length;v+=2)for(let _=0;_<3;_++)m[f[v]+_]=m[f[v+1]+_];return d.normalizeNormals(),d}async function uc(i,e,t,n=!1){const r=new Gc,a=async h=>r.loadAsync(await i.url(e+h+".webp")),[s,o,c]=await Promise.all([i.bytes(e+".bin"),a("-map"),n?a("-norm"):null,Mr.ready]);o.colorSpace=mt,o.anisotropy=4,c&&(c.anisotropy=4);const l=new Je(jb(s,t),new Bc({map:o,normalMap:c}));return l.name=e,l}const Sn=5.8,Pt=17.65,Li=-6.35,an=3.45,wi=3.1,dc=3.55,pc=2.22,Yb=Math.tan(Math.PI/180),Yr=i=>-Yb*Math.max(-2,Math.min(Pt,i)),ho=i=>3.68+i*.044;function Kb(i,e){const t=Math.abs(i);return t>Sn-.32||e<Li+.32||e>20.45||e<Li+an&&Math.hypot(Math.max(0,t-Sn+an),e-Li-an)>an-.32||t<wi+.33&&Math.abs(e-Pt)<.46||(i/(dc+.23))**2+(e/(pc+.23))**2<1?null:Yr(e)}function Jb(){const i=new Uint8Array(262144);let e=2789;for(let n=0;n<i.length;n++)e=Math.imul(1664525,e)+1013904223|0,i[n]=e>>>24;const t=new vs(i,256,256);return t.magFilter=Qt,t.minFilter=En,t.wrapS=t.wrapT=Xn,t.generateMipmaps=!0,t.needsUpdate=!0,t}const Zb=`
uniform sampler2D grain;
varying vec3 p;
varying vec2 coord;
uniform float time;
float n(vec2 v){return texture2D(grain,v*.00390625).x-.5;}
float noise(vec2 v){return n(v)+n(v*2.13)*.53+n(v*4.3)*.25+n(v*8.8)*.14;}
float hash(float f){return fract(sin(mod(f,73.3)*39.54)*1389.27);}
vec3 wood(vec2 xy){
  float board=floor(xy.x*6.);
  xy.y+=hash(board)*9.;
  vec2 grid=xy*vec2(6.,.47);
  float seed=board*11.7+floor(grid.y);
  vec2 q=xy+seed*24.1;
  float curl=noise(q*vec2(31.,2.4));
  float fibre=n(vec2(q.x*490.+curl*4.,q.y*13.));
  float grade=hash(seed*39.1)-.5;
  float value=1.+grade*.49+curl*.22+fibre*.19;
  vec2 cut=abs(fract(grid+.5)-.5);
  float gap=min(cut.x/6.,cut.y/.47);
  value*=.67+.33*smoothstep(0.,.0018+fwidth(gap)*.12,gap);
  return vec3(.195,.121,.088)*value;
}
`,Qb=`
  vec2 q=coord;
  float d=max(0.,3.68+p.z*.044-p.y);
  float grainA=noise(q*vec2(2.8,4.2));
  float grainB=noise(q*vec2(10.,16.)+grainA*.18);
  float trowel=noise(vec2(q.x*43.,q.y*98.+grainB*6.));
  float textureVal=1.+grainA*.106+grainB*.078+trowel*.074+n(q*430.)*.072;
  float fade=1.-.48*smoothstep(7.,19.,p.z);
  float light=exp(-d*1.38);
  vec3 base=vec3(.124,.062,.049)+light*vec3(.94,.61,.48)+exp(-d*6.)*vec3(.21,.29,.32);
  base*=.75+.25*smoothstep(0.,.9,p.y+p.z*.017455);
  col=base*textureVal*fade;
  if(p.y+p.z*.017455<.073)col=vec3(.044,.028,.023)*textureVal;
`,$b=`
  vec2 q=p.xz;
  vec3 w=wood(q);
  float d=(length(q/vec2(2.92,1.62))-1.)*1.84;
  vec2 viewDir=normalize(cameraPosition.xz-q+.0001);
  vec2 edgeNorm=normalize(q/vec2(8.52,2.62)+.0001);
  float facing=pow(max(0.,dot(viewDir,edgeNorm)),3.);
  float light=exp(-max(d,0.)*1.95)*smoothstep(-.095,.06,d);
  float broad=exp(-abs(q.y)*.12);
  float contact=smoothstep(.01,.36,5.8-abs(p.x));
  float glint=n(q*vec2(68.,4.))*.56+.86;
  col=w*(.47+.61*broad)*(.64+.36*contact);
  col+=light*(vec3(.40,.44,.51)+vec3(.59,.62,.72)*facing*glint)*sqrt(w*vec3(5.,7.,9.));
  col+=vec3(.11,.055,.036)*glint*smoothstep(3.2,5.7,abs(q.x));
  if(p.z>17.62){
    float edge=exp((p.z-20.8)*5.);
    float glow=exp((17.65-p.z)*2.2)*(1.-smoothstep(.6,3.2,abs(p.x)));
    col=col*.54+vec3(.85,.73,.57)*edge+vec3(.13,.26,.36)*glow*glint;
  }
`,ev=`
  vec3 w=vec3(.137,.073,.049)*(1.+noise(p.xz*vec2(110.,43.))*.056);
  float d=length(vec2(abs(p.x)-1.31,p.z));
  float edge=length(p.xz/vec2(3.25,1.95));
  col=w*(.85+edge*.55)*(.34+.66*smoothstep(.27,.66,d));
  col+=vec3(.033,.026,.023)*pow(edge,6.);
`,tv=`
  float m=noise(coord*vec2(5.,7.));
  float side=abs(p.x);
  float a=.31+exp(-abs(p.x)*.42)*.68;
  col=vec3(.084,.19,.254)*a*(.81+.35*m+n(coord*80.)*.15);
  col+=vec3(.86,.78,.60)*exp(-max(p.y+.31,0.)*14.);
`,nv=`
  vec2 q=coord*vec2(1.2,1.);
  q.x+=time*.055;
  float g=noise(q*.85);
  float t=noise(q*2.+vec2(g,-g));
  float s=noise(q*3.5+vec2(t,-g*.6));
  float v=smoothstep(-.65,1.25,g+t*.46+s*.26+.33*cos(q.x*2.+q.y*3.));
  col=mix(vec3(.014,.068,.16),vec3(.20,.50,.77),v);
  col+=vec3(.81,.73,.57)*pow(v,2.4);
`;function iv(i){const e=Jb(),t={value:0},n=U=>new qt({uniforms:{grain:{value:e},time:t},side:Bt,toneMapped:!1,vertexShader:`varying vec3 p; varying vec2 coord;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Zb+"void main(){vec3 col;"+U+"gl_FragColor=vec4(col,1.);}"}),r=U=>new Xt({color:U,toneMapped:!1});function a(U,F,B=0,k=0,j=0){const Z=new Je(U,F);return Z.position.set(B,k,j),i.add(Z),Z}const s=(U,F,B,k,j,Z,ee)=>a(new Pn(k,j,Z),ee,U,F,B),o=r(591624),c=r(2365976),l=n(Qb);i.background=new De(591624);const h=[[-Sn,Pt]];for(const U of[-1,1])for(let F=0;F<=36;F++){const B=(U===-1?F:36-F)*Math.PI/72;h.push([U*(Sn-an+an*Math.cos(B)),Li+an-an*Math.sin(B)])}h.push([Sn,Pt]);function f(U,F,B=0){const k=[],j=[],Z=[];let ee=0;for(let me=0;me<U.length;me++){const[Ue,Re]=U[me];if(me){const[te,ge]=U[me-1];ee+=Math.hypot(Ue-te,Re-ge),Z.push(me*2-2,me*2-1,me*2,me*2-1,me*2,me*2+1)}const q=Yr(Re)-.04,Y=ho(Re)+.18;k.push(Ue,q,Re,Ue*(1+B),Y,Re+B*Math.min(0,Re)),j.push(ee,q,ee,Y)}const le=new vt;le.setAttribute("position",new $e(k,3)),le.setAttribute("uv",new $e(j,2)),le.setIndex(Z),a(le,F)}f(h,l,.035);const d=n(tv);f([[-Sn,Pt],[-Sn,20.8],[Sn,20.8],[Sn,Pt]],d),f([[-wi,Pt-.16],[wi,Pt-.16]],l),f([[-wi,Pt-.16],[-wi,Pt+.16],[wi,Pt+.16],[wi,Pt-.16]],d),f([[-2.88,Pt+.17],[2.88,Pt+.17]],n(nv)),s(0,3.11,Pt+.18,5.79,2,.05,o),s(0,-.24,Pt+.18,5.79,.165,.05,o),s(4.3,1.1,20.775,2.13,2.78,.028,r(1513244)),s(4.3,1.08,20.751,1.83,2.73,.02,r(5391672));const m=new tc(new Pn(.034,2.76,.052),r(1644569),35);for(let U=0;U<35;U++)m.setMatrixAt(U,new Ye().makeTranslation(3.398+U*.053,1.09,20.72));i.add(m),s(4.3,1.08,20.714,.013,2.73,.014,r(15058578));const v=document.createElement("canvas");v.width=768,v.height=128;const _=v.getContext("2d");_.fillStyle="#12161a",_.fillRect(0,0,768,128),_.fillStyle="#dfc39c",_.textAlign="center",_.textBaseline="middle",_.font='500 44px "SUIT","Malgun Gothic",sans-serif',_.fillText("나가는 곳     Exit     出口",384,64);const g=new ui(v);g.colorSpace=mt,a(new Et(1.48,.247),new Xt({map:g,toneMapped:!1}),4.3,2.65,20.72).rotation.y=Math.PI;const u=a(new Et(13,30),r(854283),0,ho(7)+.01,7);u.rotation.x=Math.PI/2-Math.atan(.044);const x=n($b);for(const[U,F]of[[-6.6,-2],[-2,Pt],[Pt,21]]){const B=Yr(U),k=Yr(F),j=a(new Et(12,Math.hypot(F-U,k-B)),x,0,(B+k)/2,(F+U)/2);j.rotation.x=-Math.PI/2+Math.atan2(B-k,F-U)}function p(U,F,B,k,j,Z=0){a(new hi(1,1,k,144),j,Z,B,0).scale.set(U,1,F)}p(2.92,1.62,.121,.34,n(`
    float h=p.y/.29;
    col=vec3(.11,.099,.10)+vec3(.24,.231,.225)*pow(max(0.,h),1.8);
    col*=.95+noise(p.xz*16.)*.09;
  `)),p(2.98,1.68,.297,.017,r(14999248)),p(3.19,1.9,.344,.073,c),p(3.25,1.95,.385,.04,r(2364692)),p(3.25,1.95,.414,.021,n(ev));const b=n(`
    float glint=pow(abs(normalize(cameraPosition-p).x),4.);
    float v=.04+.025*p.y+glint*.03+noise(p.xz*80.)*.008;
    col=vec3(v,v*.71,v*.66);
    if(p.y>1.242)col+=vec3(.065,.033,.026);
  `);for(const U of[-1.31,1.31])p(.298,.298,.826,.818,b,U),p(.3,.3,1.24,.011,b,U),p(.295,.295,1.248,.006,c,U);const y=new Bc({color:4662555,roughness:.35,metalness:.66}),S=new Nc(Array.from({length:60},(U,F)=>{const B=Math.PI*F/30;return new O(dc*Math.cos(B),.366,pc*Math.sin(B))}),!0);a(new zc(S,200,.012,8,!0),y);const C=new tc(new hi(.008,.011,.44,8),y,18);for(let U=0;U<18;U++){const F=(U+.5)*Math.PI/9;C.setMatrixAt(U,new Ye().makeTranslation(dc*Math.cos(F),.15,pc*Math.sin(F)))}i.add(C);const P=[],E=[],M=[];let R=3312;const w=()=>((R=Math.imul(1664525,R)+1013904223|0)>>>0)/4294967296;for(let U=-46;U<=46;U++)for(let F=-52;F<=181;F++){const B=U*.115,k=F*.113,j=Math.hypot(Math.abs(B)-1.31,k);if(Math.abs(B)>5.38||k<Li+.43||j<1.12||k<Li+an&&Math.hypot(Math.max(0,Math.abs(B)-Sn+an),k-Li-an)>an-.46)continue;const Z=ho(k),ee=Z-.125+Math.min(k,14)*.003-w()*.014;P.push(B,Z,k,B,ee,k),E.push(B,ee,k),M.push((.45+.55*w())*(.65+.35*Math.min(1,Math.abs(B)/4)))}const L=new vt;L.setAttribute("position",new $e(P,3)),i.add(new Pd(L,new nf({color:3286313,opacity:.104,transparent:!0,toneMapped:!1})));for(const U of[-1.31,1.31]){p(1.115,1.115,3.53,.07,r(460041),U);for(let F=0;F<20;F++){const B=F*Math.PI/10;E.push(U+.94*Math.cos(B),3.488,.94*Math.sin(B)),M.push(3)}}const I=new vt;return I.setAttribute("position",new $e(E,3)),I.setAttribute("gloss",new $e(M,1)),i.add(new af(I,new qt({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute float gloss;
      varying vec3 tint;
      void main(){
        vec3 d=normalize(cameraPosition-position);
        vec4 v=modelViewMatrix*vec4(position,1.);
        bool lamp=gloss>1.;
        float f=.32+.68*pow(.5+.5*cos(dot(d.xz,position.xz)*1.4),3.);
        tint=lamp?vec3(.93,.937,1.):gloss*f*vec3(.94,.55,.36);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((lamp?18.:10.)/max(.1,-v.z),lamp?2.4:1.46,lamp?11.:5.);
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.-smoothstep(.18,.53,length(gl_PointCoord-.5)));}
    `}))),{animate:U=>{t.value=U},dispose:()=>e.dispose()}}const Ri=(i,e,t)=>({eye:[i,Yr(e)+1.58,e],look:t}),xh=i=>"https://www.museum.go.kr/MUSEUM/contents/M0505000000.do?relicId="+i+"&schM=view&searchId=search",_h="국립중앙박물관 · National Museum of Korea · 공공누리 제1유형 / KOGL 1 · 3D + Photo";function rv(){return[{id:"pensive78",title:["금동반가사유상 · 본관 2789","Pensive Bodhisattva · Bongwan 2789","金铜半跏思惟像 · 本馆 2789"],date:["삼국시대 6세기 후반 · 국보","Three Kingdoms, late 6th century · National Treasure","三国时期，6世纪后半叶 · 国宝"],info:["금동 · 높이 81.5cm · 무게 37.6kg","Gilt bronze · H. 81.5 cm · 37.6 kg","金铜 · 高 81.5 厘米 · 重 37.6 千克"],description:["오른발은 왼쪽 무릎에, 오른손은 뺨에 살짝 닿았습니다. 한 다리를 내린 ‘반가’와 깊은 생각을 뜻하는 ‘사유’가 만나 이 자세의 이름이 됐습니다. 어깨에서 옆으로 날리는 옷자락을 따라 뒤로 돌아가 보세요. 등에서는 가느다란 선이 둥글게 모이고 허리 아래로는 주름이 길게 내려옵니다. 왼쪽 상은 오른쪽 상보다 9.3cm 작지만 무게는 3분의 1 남짓이에요. 두 상 모두 진흙으로 만든 심에 밀랍을 입혀 조각한 뒤, 거푸집 안에서 밀랍을 녹여 낸 자리에 청동을 부어 만들었습니다.","The right foot rests on the left knee, the right hand near the cheek. One leg hangs down in the half-lotus pose, while the hand suggests deep thought. Follow the flared ends of the mantle over the shoulders and around the back. Fine curves meet above the waist and long folds descend below it. This figure is only 9.3 cm shorter than its companion but weighs about a third as much. Both were cast by melting wax out of a mould and pouring bronze into the space around a clay core.","右脚搭在左膝上，右手轻触脸颊。一腿垂下是“半跏”，凝神深思是“思惟”，造像由此得名。请沿着左侧造像肩头扬起的衣角绕到背后，看看细线如何合成圆弧，衣褶又如何从腰间垂下。这尊像只比旁边的一尊矮9.3厘米，重量却只有约三分之一。两尊像都用失蜡法铸造，工匠在泥芯上用蜡塑形，制成外范后熔去蜡，再向空隙中注入铜液。"],source:xh(4358),credit:_h,image:"thought-78.webp",extra:["thought-78-90031.webp","thought-78-90018.webp","thought-78-90006.webp"],view:Ri(-1.31,2.52,[-1.31,1.67,.015]),detail:{eye:[-1.415,1.9,.497],look:[-1.32,1.944,.045]}},{id:"pensive83",title:["금동반가사유상 · 덕수 3312","Pensive Bodhisattva · Deoksu 3312","金铜半跏思惟像 · 德寿 3312"],date:["삼국시대 7세기 전반 · 국보","Three Kingdoms, early 7th century · National Treasure","三国时期，7世纪前半叶 · 国宝"],info:["금동 · 높이 90.8cm · 무게 112.2kg","Gilt bronze · H. 90.8 cm · 112.2 kg","金铜 · 高 90.8 厘米 · 重 112.2 千克"],description:["오른쪽 상의 머리 위로 둥근 산 세 개가 이어집니다. 관의 윤곽을 따라 눈길을 내리면 맨가슴에 걸린 두 줄의 목걸이가 보입니다. 상체가 이렇게 간결한 데 비해 무릎 아래 옷자락은 물결처럼 깊이 접힙니다. 옆으로 돌아서 뺨에 살짝 닿은 손끝과 힘을 주어 구부린 발가락을 번갈아 보세요. 이 상을 1912년 이왕가박물관이 사들인 기록은 있지만 어디서 발견했는지는 알 수 없습니다. 장신구와 옷주름의 모양 등으로 보아 신라에서 만들었을 가능성이 있습니다.","Three rounded peaks outline the crown. Trace the curves down to the two rings of the necklace on the bare chest. Below the knees the fabric breaks into deep, rolling folds. From the side, compare the light touch of the fingertips with the tension in the curled toes. The Yi Royal Family Museum bought this figure in 1912, but its findspot remains unknown. The jewellery and drapery suggest it may have been made in Silla.","右侧造像的宝冠像三座相连的圆山。沿着轮廓往下看，裸露的胸前挂着两圈项链。上身如此简洁，膝下的衣褶却如波浪般层层起伏。请从侧面比较轻触脸颊的指尖和用力弯曲的脚趾。记录显示，李王家博物馆于1912年购得此像，但发现地点仍不明确。从饰物和衣褶的样式来看，它可能出自新罗。"],source:xh(1256),credit:_h,image:"thought-83.webp",extra:["thought-83-90002.webp","thought-83-90031.webp","thought-83-90018.webp"],view:Ri(1.31,2.52,[1.31,1.7,.015]),detail:{eye:[1.17,1.96,.545],look:[1.32,2.034,.02]}}]}async function av(i){const e=new ha,t=rv(),n=await Promise.all([uc(i,"thought-78",.815,!0),uc(i,"thought-83",.908,!0)]),r=iv(e),a=(c,l,h,f,d)=>{const m=new da(f,d);m.position.set(c,l,h),e.add(m)};e.add(new ua(15265279,15261135,2.12)),a(-.82,1,.83,16774374,4.02),a(.9,.42,.49,14871807,2.88),a(.51,.83,-.75,16767405,4.55),a(-.9,.3,-.7,12900607,3.25),a(.3,-.48,.86,13886975,2.24),n.forEach((c,l)=>{c.name=t[l].id,c.position.set(l===0?-1.31:1.31,1.251,0),c.material.metalness=.49,c.material.roughness=.39,c.material.emissiveMap=c.material.map,c.material.emissive.set(10859232),c.material.normalScale.setScalar(.72),e.add(c)});const s=typeof window>"u"?1.6:window.innerWidth/Math.max(1,window.innerHeight),o=s<1?Math.min(8.7,Math.max(3.85,2.52/s)):3.85;return{scene:e,works:t,spawn:Ri(-4.22,17.16,[0,1.4,.05]),floor:Kb,portals:[{to:"hall",at:[4.2,1.28,18.94],radius:1.78}],route:[Ri(0,o,[0,1.42,0]),Ri(0,11.1,[0,1.42,0]),Ri(-3.95,1.1,[-.72,1.53,0]),Ri(0,-3.29,[0,1.48,0])],update:c=>r.animate(c),dispose:r.dispose}}function sv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,c=new vt;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0;const f=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let v=0;v<m.count;++v)f.push(m.getX(v)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(const h in a){const f=Mh(a[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in s){const f=s[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){const m=[];for(let _=0;_<s[h].length;++_)m.push(s[h][_][d]);const v=Mh(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Mh(i){let e,t,n,r=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const s=new e(a),o=new wt(s,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/t;for(let d=0,m=h.count;d<m;d++)for(let v=0;v<t;v++){const _=h.getComponent(d,v);o.setComponent(d+f,v,_)}}else s.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}const Tf=[{no:1126,h:.3,ref:"덕수 2182",title:["청자 상감 구름·학무늬 매병","Maebyeong with Clouds and Cranes","青瓷镶嵌云鹤纹梅瓶"],text:["입이 아주 작은데 어깨는 금세 풍성해지죠. 허리 쪽으로 좁아지던 선은 굽 앞에서 살짝 바깥으로 돌아섭니다. 이 곡선을 따라 학을 찾아보세요. 그릇 표면을 파고 다른 색의 흙을 메우는 상감 기법으로 구름과 학을 새겼습니다.","Start at the tiny mouth. Watch the shoulder swell, the waist taper and the foot turn out again. Follow the cranes across that curve. The potter carved the designs and filled the grooves with contrasting slips before glazing, a technique called sanggam.","从小小的瓶口往下看，丰肩、收腰，到了底足又微微外撇。沿着这条曲线找一找仙鹤。工匠在胎体上刻出云鹤，再填入不同颜色的泥浆，这就是镶嵌技法。"]},{no:1296,h:.09,ref:"덕수 3783",title:["청자 투각 연꽃·넝쿨무늬 붓꽂이","Openwork Brush Holder with Lotus Scrolls","青瓷透雕莲花唐草纹笔筒"],text:["책상 위에서 붓을 보관하던 도구입니다. 두 끝의 용머리를 확대해 보세요. 수염과 송곳니, 비늘까지 도드라지게 새겼습니다. 넓은 면에서는 흙을 뚫어 넝쿨 사이의 빈 곳까지 무늬가 되게 했지요.","This was made for a writing desk. Zoom in on the dragon heads at either end. Even the whiskers, fangs and scales stand out in relief. On the long sides, light comes through the carved openings between the vines.","这件文房用具用来放毛笔。请放大两端的龙头，胡须、尖牙和鳞片都是浮雕。长边的花藤之间被镂空，透过空隙的光也成了纹样的一部分。"]},{no:4220,h:.08,ref:"덕수 510",title:["청자 석류 모양 연적","Pomegranate Water Dropper with a Monkey","青瓷石榴形水滴"],text:["먹을 갈 때 물을 조금씩 떨어뜨리는 연적입니다. 석류를 안고 있는 원숭이를 찾으셨나요? 물은 원숭이의 벌어진 입으로 나옵니다. 뒤로 돌려 보면 하얀 흙을 메워 넣은 작은 점들이 잘 익은 석류알처럼 모여 있습니다.","A water dropper supplied a few drops at a time to an inkstone. Look for a monkey hugging a pomegranate. The spout is its open mouth. Turn the piece around to find white inlaid dots grouped like ripe seeds.","研墨时用水滴一点点加水。找到抱着石榴的猴子了吗？水会从猴子张开的嘴里流出来。转到背面，密密的白色镶嵌小点好像成熟的石榴籽。"]},{no:6952,h:.0743,ref:"덕수 648",title:["청자 오리 모양 연적","Duck-shaped Water Dropper","青瓷鸭形水滴"],text:["오리의 몸이 작은 물통이 되었습니다. 연적은 먹을 가는 벼루 옆에 두고 쓰는 물건이에요. 옆에서 부리까지 이어진 윤곽을 보고, 위에서 다시 들여다보세요. 날개와 몸통이 만나는 자리에 유약이 어떻게 고였는지 보입니다.","The body of this little duck is a reservoir. A scholar would keep it beside an inkstone. Trace the silhouette from the back to the bill, then look down from above. Notice how the glaze pools where wing meets body.","小鸭的身体是盛水的小容器。古人把这样的水滴放在砚台旁。先从侧面看背部到鸭嘴的轮廓，再从上方观察，留意翅膀与身体相接处积聚的釉色。"]}],Af=[{no:967,h:.297,ref:"덕수 253",title:["분청사기 상감 물고기무늬 매병","Buncheong Maebyeong with Fish","粉青沙器镶嵌鱼纹梅瓶"],text:["몸통의 둥근 테 안에 파도가 보입니다. 그 안에서 물고기가 몇 마리씩 헤엄치는지 세어 보세요. 한 쌍씩 새긴 물고기 둘레에는 도장을 눌러 반복한 작은 무늬가 있습니다. 고려 상감청자에서 조선 분청사기로 바뀌어 가는 모습을 보여주는 그릇입니다.","Count the fish swimming over the waves within each roundel. They appear in pairs. Around the inlaid fish, small stamped patterns repeat. This early Joseon vase shows how buncheong emerged from the tradition of Goryeo inlaid celadon.","圆框里有波浪，数一数每个圆框里有几条鱼。鱼成双出现，周围还有反复压印的小纹样。这件朝鲜王朝初期的梅瓶展示了高丽镶嵌青瓷向粉青沙器的过渡。"]},{no:1160,h:.485,ref:"덕수 2411",title:["분청사기 상감 인화 구름 용무늬 항아리","Buncheong Jar with Dragons and Clouds","粉青沙器镶嵌印花云龙纹罐"],text:["목에서부터 아래로 무늬의 띠를 하나씩 따라가 보세요. 큰 무늬는 파서 메우고 작은 무늬는 도장을 찍어 넣었습니다. 바닥에는 구멍이 남아 있습니다. 큰 그릇의 벽을 먼저 만들고 별도로 만든 접시로 바닥을 막던 제작법을 떠올리게 하는 단서입니다.","Follow the bands of ornament down from the neck. Large inlaid motifs alternate with stamped details. Look underneath in the 3D viewer. The opening may be a clue to a method of building the walls first and closing the bottom with a separate dish.","从罐颈往下看一层层纹饰。大的图案用镶嵌法，小的用印花法。用三维视图看看底部的开口，它可能与先做器壁、再另用盘子封底的制作方法有关。"]},{no:1475,h:.094,ref:"덕수 6231",title:["분청사기 박지 철채 모란무늬 자라병","Buncheong Flask with Peonies","粉青沙器剔花铁彩牡丹纹扁瓶"],text:["납작하게 엎드린 자라를 닮아 자라병이라 불러요. 끈을 매고 길을 떠날 때 물이나 술을 담았을 것으로 봅니다. 흰 흙을 입힌 뒤 모란만 남기고 바탕을 긁어냈습니다. 그 자리에 철분이 든 안료를 칠해 꽃이 한층 선명해졌죠.","The flat body gives this form its Korean name, turtle flask. It may have carried water or wine on journeys. The potter coated the surface with white slip and scraped away the ground around the peony. Iron pigment darkens the exposed field.","扁平的器身像一只伏着的鳖，可能曾系绳携带，用来装水或酒。工匠在胎体上施白泥，刮掉牡丹花以外的部分，再用铁彩涂黑底色，衬托出花朵。"]},{no:2224,h:.314,ref:"신수 12074",title:["백자 철화 끈무늬 병","White Porcelain Bottle with a Cord","白瓷铁画绳纹瓶"],text:["목에 감긴 끈을 눈으로 따라가 볼까요? 한 가닥이 아래로 내려가 끝에서 둥글게 말립니다. 실제로 매단 끈처럼 보이지만 철분이 든 안료로 그은 선입니다. 그릇을 천천히 돌려 여백이 넓어질 때의 인상을 비교해 보세요.","Follow the cord around the neck until it falls and curls at the end. What looks like a tied string is a brushstroke in iron pigment. Rotate the bottle slowly and notice how the design changes as more white space comes into view.","沿着瓶颈上的绳子看下去，一根细绳垂下来，末端卷成了圈。看似真实的绳子其实是铁料画出的线条。慢慢转动瓶子，看看留白增多时画面有什么变化。"]},{no:1484,h:.4,ref:"덕수 6294",title:["백자 철화 매화 대나무무늬 항아리","White Porcelain Jar with Plum and Bamboo","白瓷铁画梅竹纹罐"],text:["한 면의 대나무와 반대편의 매화를 돌려 가며 감상해 보세요. 대나무 잎은 윤곽부터 그리지 않고 붓에 머금은 안료의 농담으로 표현했습니다. 매화 쪽에서는 휘어진 굵은 등걸과 곧은 잔가지가 서로 어우러집니다. 16세기 조선의 철화백자입니다.","Turn from the bamboo to the plum tree on the reverse. The painter formed the bamboo leaves with changes in the density of the pigment, without first outlining them. On the other side, fine upright shoots contrast with a curved trunk. This iron-painted jar dates to the 16th century.","请转动这件十六世纪的铁画白瓷罐。竹叶没有先勾轮廓，而是直接用笔墨的浓淡画成。另一面的梅树枝干弯曲，与向上伸展的细枝相映成趣。"]},{no:941,h:.41,ref:"접수 702",title:["백자 달항아리","White Porcelain Moon Jar","白瓷月亮罐"],text:["달처럼 보이는 이 항아리가 얼마나 둥근지 양쪽 윤곽을 번갈아 보세요. 가마에서 구워지는 사이 한쪽이 살짝 내려앉았습니다. 높이는 41센티미터, 몸통의 지름은 40센티미터입니다. 돌아가며 보면 투명한 유약 아래 우윳빛 흰색이 조금씩 달라 보입니다.","How round is this moon? Compare the two sides. One side sank slightly during firing. The jar is 41 centimetres tall and 40 across. As you move, watch the milky white body change under its transparent glaze.","这轮月亮有多圆？请比较左右两边的轮廓，烧制时有一侧略微下沉。罐高四十一厘米，腹径四十厘米。换一个角度，透明釉下的乳白色也会有微妙的变化。"]}],ov=i=>{const e=+(i.h*100).toFixed(1),t=i.no===6952?"≈ ":"",n=Tf.includes(i)?["고려 · 청자","Goryeo · Celadon","高丽 · 青瓷"]:Af.indexOf(i)<3?["조선 · 분청사기","Joseon · Buncheong","朝鲜王朝 · 粉青沙器"]:["조선 · 백자","Joseon · White porcelain","朝鲜王朝 · 白瓷"],r=i.ref.replace("덕수","Duksu").replace("신수","Sinsu").replace("접수","Jeopsu");return{id:"pot"+i.no,title:i.title,date:n,description:i.text,image:"pot"+i.no+".webp",info:["높이 "+t+e+" cm　·　"+i.ref,"H. "+t+e+" cm　·　"+r,"高 "+t+e+" 厘米　·　"+r],source:"https://www.museum.go.kr/MUSEUM/contents/M0505000000.do?relicId="+i.no+"&schM=view&searchId=search",credit:"국립중앙박물관 · National Museum of Korea · "+i.ref+" · 공공누리 1유형 / KOGL 1 · 3D + Photo"}},jc={1126:{x:0,z:-1.6,y:1.145,dir:0,width:1.09,depth:1.05,high:!0},1296:{x:-2.34,z:-1.45,y:1.17,dir:1,width:1.04,depth:.84},4220:{x:-2.34,z:.76,y:1.17,dir:1,width:1.04,depth:.84},6952:{x:2.34,z:.76,y:1.17,dir:-1,width:1.04,depth:.84,angle:Math.PI},941:{x:0,z:-3.6,y:.82,dir:0,width:1.3,depth:.7},967:{x:-2.34,z:2.78,y:1.03,dir:1,width:1.34,depth:1.08},1160:{x:-2.34,z:.82,y:1.03,dir:1,width:1.34,depth:1.08},1475:{x:-2.34,z:-1.14,y:1.03,dir:1,width:1.34,depth:1.08,angle:Math.PI},2224:{x:2.34,z:2.32,y:1.03,dir:-1,width:1.34,depth:1.08},1484:{x:2.34,z:-.18,y:1.03,dir:-1,width:1.34,depth:1.08}},zr=(i,e,t)=>({eye:[i,1.58,e],look:t});function cv(){const i=new Uint8Array(262144);let e=941;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223|0,i[n]=e>>>24;const t=new vs(i,256,256);return t.wrapS=t.wrapT=Xn,t.magFilter=Qt,t.minFilter=En,t.generateMipmaps=!0,t.needsUpdate=!0,t}const Rf=`
  varying vec3 p;
  varying vec3 N;
  varying vec2 q;
  void main(){
    vec4 world=modelMatrix*vec4(position,1.);
    p=world.xyz; N=normalize(mat3(modelMatrix)*normal); q=uv;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`,lv=`
  uniform sampler2D noiseTex;
  uniform float seconds;
  uniform bool ivory;
  varying vec3 p;
  varying vec3 N;
  varying vec2 q;
  float sq(float x){return x*x;}
  float n(vec2 uv){return texture2D(noiseTex,uv/256.).r-.5;}
  float cloth(vec2 uv){return .6*n(uv*.68)+.28*n(uv*2.28)+.12*n(uv*12.9);}
  float cloud(vec2 v){return exp(-dot(v,v));}
  float strip(float s,float w){
    float fw=max(fwidth(s)*.6,.0001);
    return 1.-smoothstep(w-fw,w+fw,abs(fract(s+.5)-.5));
  }
`,hv=`
  vec2 v=p.xz;
  vec2 tile=v/(ivory?.72:.62);
  float mottled=cloth(v*12.)*.15+n(v*750.)*.06;
  float seam=max(strip(tile.x,.0011),strip(tile.y,.0011));
  vec2 a=vec2(abs(v.x)-2.34,v.y);
  float path=cloud(vec2(v.x*.5,(v.y+2.)*.18));
  float shaft=cloud(vec2(v.x*.84,(v.y+2.8)*.38));
  float foot=1.;
  float glow=0.;
  if(ivory){
    vec2 d=vec2(a.x,(a.y-.80)*.42);
    foot-=.86*cloud(d*vec2(1.84,1.12));
    glow=cloud(d*vec2(.71,.67));
  }else{
    vec2 d1=vec2(a.x,a.y-.76);
    vec2 d2=vec2(v.x+2.34,v.y+1.45);
    vec2 d3=vec2(v.x,v.y+1.60);
    foot-=.86*(cloud(d1*2.2)+cloud(d2*2.2)+cloud(d3*1.94));
    glow=cloud(d1*.86)+cloud(d2*.86)+cloud(d3*.75);
  }
  vec3 tint=ivory?vec3(.19,.159,.145):vec3(.094,.117,.120);
  vec3 res=tint*(.68+.30*path+glow*.74+(.93*shaft));
  vec3 vdir=normalize(cameraPosition-p);
  if(ivory){
    float pool=exp(-sq(v.x*1.24-vdir.x*1.35))*exp(-sq((v.y+2.37)*.62));
    res+=vec3(.115,.096,.082)*shaft+vec3(.23,.21,.18)*pool;
  }
  float soft=ivory?.38:.57;
  float reflection=exp(-sq(a.x/soft-vdir.x))*exp(-sq(a.y-.65));
  res+=reflection*(ivory?vec3(.081,.070,.046):vec3(.035,.046,.047));
  res*=.65+.35*smoothstep(0.,.65,4.5-abs(v.x));
  col=res*foot*(1.+mottled-.27*seam);
`,fv=`
  vec2 st=vec2(abs(N.x)>.4?p.z:p.x,p.y);
  vec2 panel=st/vec2(.90,1.73);
  float mottled=cloth(st*6.5)*.105+n(st*580.)*.054;
  float edge=max(strip(panel.x,.00115),strip(panel.y,.00062));
  float lamp=exp(-sq((p.y-1.9)*.74))*(.35+.65*sq(cos(st.x*1.45)));
  vec3 tint=ivory?vec3(.153,.124,.101):vec3(.080,.097,.106);
  col=tint*(.67+.68*lamp+.16*p.y)*(1.+mottled-.31*edge);
  if(p.y<.064)col*=.26;
`,uv=`
  vec2 st=vec2(abs(N.x)>.4?p.z:p.x,p.y);
  float wave=.5+.5*cos(st.x*3.6+.1*st.y);
  float weave=strip(st.x*108.,.15)+strip(st.y*92.,.15);
  float fold=st.x*24.+.025*sin(st.y*4.);
  float ridge=.16+.55*strip(fold,.10)+.14*strip(fold+.28,.038);
  float height=.37+.79*exp(-sq((p.y-1.68)*.98));
  float sheen=exp(-sq((st.x+.57)*.47));
  vec3 tint=ivory?vec3(.46,.425,.406):vec3(.086,.126,.131);
  col=tint*height*(.41+.31*wave+.72*ridge+.081*weave+cloth(st*4.)*.11);
  col+=sheen*height*height*(1.-.44*ridge)*(ivory?vec3(.34,.33,.304):vec3(.035,.074,.08));
`,dv=`
  float slat=strip(p.x*14.,.176);
  float value=.75-.66*slat+.05*n(p.xz*30.);
  col=(ivory?vec3(.209,.173,.152):vec3(.096,.106,.111))*value;
`,pv=`
  float h=p.y;
  float inside=abs(p.x);
  float fleck=cloth(p.xz*34.+p.xy*42.)*.083+n(p.xy*310.)*.079;
  float z=max(0.,N.y);
  float dd=length(q-.5);
  float f=.33+.15*h+.40*z+.31*z*exp(-dd*dd*11.)+.26*exp(-sq((h-.91)*5.));
  vec3 tint=ivory?vec3(.66,.60,.54):vec3(.214,.213,.234);
  col=tint*(f+fleck)*(.86+.14*smoothstep(.13,.58,h));
`,mv=`
  float falloff=smoothstep(.08,1.61,p.y);
  float brushed=n(vec2(p.x*51.+p.z*49.,p.y*930.))*.067;
  float edge=abs(dot(N,normalize(cameraPosition-p)));
  vec3 tint=vec3(.076,.081,.085);
  col=tint*(.34+falloff+.50*(1.-edge)+brushed+cloth(p.xy*13.+p.yz*9.)*.11);
`,gv=`
  vec3 v=normalize(cameraPosition-p);
  float fresnel=pow(1.-abs(dot(normalize(N),v)),3.);
  vec3 r=reflect(-v,normalize(N));
  float reflection=abs(r.y-.45)+.18*abs(sin(r.x*12.));
  float glow=exp(-reflection*9.);
  float line=exp(-abs(r.x-.31)*41.)*exp(-abs(r.y)*5.);
  col=vec3(.68,.849,.866);
  float stripLight=exp(-abs(r.y-.53)*70.)*pow(.5+.5*cos(r.x*14.),6.);
  alpha=.013+.15*fresnel+.185*glow+.066*line+.22*stripLight;
`,bv=`
  float d=abs(p.x);
  float side=pow(d/1.85,4.);
  float center=cloud(vec2(p.x*1.70,(p.z+3.63)*1.36));
  float base=.851-.157*side+.192*center-.14*exp(-sq((p.y-.754)*9.))*side;
  float edge=max(strip((p.z+2.92)*1.37,.0008)*abs(N.x),strip((p.x+.1)*1.39,.0008)*abs(N.z));
  col=vec3(1.,.941,.884)*(base-.061*edge+.014*cloth(p.xy*22.));
  if(N.y<-.5)col*=.88;
`,vv=`
  vec2 uv=(q-.5)*vec2(1.63,1.87);
  float t=seconds*.29;
  float x=.29+.047*sin(t*.24);
  float y=.52+.017*sin(t*.16);
  float r=length(uv-vec2(x,y));
  vec3 light=vec3(.175,.251,.45);
  col=vec3(.732,.678,.62)*(.975+.071*exp(-sq(uv.x))+.035*cloth(uv*3.));
  col+=light*(.53*exp(-sq(r/.27))+.42*exp(-sq(r/.191)));
  col=mix(col,vec3(.966,.974,1.)+cloth(uv*32.)*.032,1.-smoothstep(.161,.173,r));
  if(uv.y<-.064){
    float depth=-uv.y-.064;
    float h=uv.y*.95;
    float a=n(vec2(uv.x*3.+t,h*129.-t*7.));
    float b=n(vec2(uv.x*6.-t,h*74.+t*2.));
    float wave=.28*a+.114*b+.029*sin(h*23.+t);
    float streak=exp(-sq((uv.x-x+wave)/(.20-.12*depth)));
    float sig=smoothstep(.0,.06,depth)*(1.-smoothstep(.45,.91,depth));
    col+=light*min(1.,sig*streak*(.78+.44*a+.54*b));
    col+=vec3(.11,.13,.163)*sig*exp(-sq((uv.x-x)*1.64));
  }
`;function yh(i,e,t=!1){const n=document.createElement("canvas");n.width=1024,n.height=Math.round(1024*e[1]/e[0]);const r=n.getContext("2d");r.fillStyle=t?"#ebe7db":"#181d1e",r.fillRect(0,0,n.width,n.height);const a=56;let s=a;for(let c=0;c<i.length;c++){const l=c===0?55:c===1?40:32;r.fillStyle=t?c?"#35332f":"#11100d":c?"#acc7c5":"#e7f2ee",r.font=(c===0?"600 ":"400 ")+l+'px SUIT,"Malgun Gothic",sans-serif',r.textBaseline="top",r.fillText(i[c],a,s,n.width-2*a),s+=l*1.56}const o=new ui(n);return o.colorSpace=mt,o.anisotropy=4,new Je(new Et(...e),new Xt({map:o,toneMapped:!1}))}function xv(i){const e=document.createElement("canvas");e.width=1152,e.height=1296;const t=e.getContext("2d"),n=i?"#e0c9ae":"#bbd2c6",r=t.createLinearGradient(772,0,1080,0);r.addColorStop(0,i?"#c4b6a5":"#799c93"),r.addColorStop(.46,i?"#eee7dc":"#a2bdb0"),r.addColorStop(1,i?"#67635d":"#335a57"),t.save(),t.beginPath(),t.arc(751,744,367,-Math.PI/2,Math.PI/2),t.closePath(),t.fillStyle="#121618",t.fill(),t.clip(),t.fillStyle=r,t.beginPath(),t.moveTo(718,435),t.lineTo(884,435),i?(t.bezierCurveTo(924,462,841,458,848,511),t.bezierCurveTo(842,757,978,745,1042,1112)):(t.bezierCurveTo(923,462,842,473,856,500),t.bezierCurveTo(1138,526,1069,700,1011,851),t.bezierCurveTo(984,917,933,1021,969,1112)),t.lineTo(718,1112),t.closePath(),t.fill(),t.fillStyle=i?"#fcf7ee":"#c0dacc",t.beginPath(),t.ellipse(736,439,154,11,0,0,Math.PI*2),t.fill(),t.restore(),t.save(),t.beginPath(),t.arc(242,754,184,0,Math.PI*2),t.fillStyle=i?"#ada89d":"#547a73",t.fill(),t.clip();for(let l=0;l<135;l++){const h=602+2.15*l;t.strokeStyle=i?"#48423b":"#d5eadc",t.globalAlpha=.72*Math.pow(.5+.5*Math.sin(l*.163),1.6),t.lineWidth=1.5+Math.sin(l*7.44),t.beginPath(),t.moveTo(40,h),t.quadraticCurveTo(180,h+l*.32,460,h-61),t.stroke()}t.restore();const a=i?"분청사기·백자":"청자",s=i?"粉靑沙器 · 白磁":"靑瓷";t.fillStyle=n,t.textAlign="center",t.shadowBlur=3,t.shadowColor="#000",t.shadowOffsetX=3,t.shadowOffsetY=6,t.font='bold 67px "Batang","Malgun Gothic",serif';const o=i?252:457;Array.from(a).forEach((l,h)=>t.fillText(l,650,o+h*83)),t.fillRect(587,o-107,126,3),t.fillRect(587,o+a.length*83-37,126,2),t.font="34px serif",Array.from(s).forEach((l,h)=>t.fillText(l,556,o+84+h*38)),t.translate(494,o+61),t.rotate(Math.PI/2),t.textAlign="left",t.font="35px Georgia,serif",t.fillText(i?"Buncheong Ware and White Porcelain":"Celadon",0,0,610);const c=new ui(e);return c.colorSpace=mt,c.anisotropy=4,new Je(new Et(2.02,2.2725),new Xt({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}))}function Cf(i,e,t,n=!1){const r=new qt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{strength:{value:t},solid:{value:n}},vertexShader:Rf,fragmentShader:`varying vec2 q;uniform float strength;uniform bool solid;
      void main(){
        vec2 v=2.*abs(q-.5);
        float d=solid?max(v.x,v.y):length(v);
        gl_FragColor=vec4(.037,.026,.016,strength*(1.-smoothstep(.38,1.,d)));
      }`}),a=new Je(new Et(i,e),r);return a.rotation.x=-Math.PI/2,a}function _v(i,e){const t={value:0},n=cv();function r(M,R=!1){return new qt({uniforms:{noiseTex:{value:n},seconds:t,ivory:{value:e}},transparent:R,depthWrite:!R,toneMapped:!1,vertexShader:Rf,fragmentShader:lv+"void main(){vec3 col;float alpha=1.;"+M+"gl_FragColor=vec4(col,alpha);}"})}const a=M=>new Xt({color:M,toneMapped:!1}),s=a(e?8741448:3757399),o=a(1052432),c=a(461065),l=r(bv),h=r(pv),f=r(uv),d=r(gv,!0),m=r(mv),v=r(fv),_=a(e?4813941:2110517),g=a(16777194),u=new Map;function x(M,R){u.has(M)||u.set(M,[]),u.get(M).push(R)}function p(M,R,w,L,I,U,F){const B=new Pn(I,U,F);B.translate(R,w,L),x(M,B)}function b(M,R){const w=new hi(.071,.071,.11,20);w.translate(M,3.402,R),x(c,w);const L=new hi(.037,.037,.014,20);L.translate(M,3.345,R),x(g,L)}function y(M,R,w,L,I,U){const F=new Je(new Pn(w,U,L),d);F.position.set(M,I+U/2,R),i.add(F);for(const B of[-1,1]){p(_,M,I+U,R+B*L/2,w,.005,.005),p(_,M+B*w/2,I+U,R,.005,.005,L);for(const k of[-1,1])p(_,M+B*w/2,I+U/2,R+k*L/2,.004,U,.004)}}function S(M,R,w,L){const I=w===-Math.PI/2,U=(B,k,j,Z,ee,le)=>I?p(B,M-Z,j,R+k,.042,le,ee):p(B,M-k,j,R-Z,ee,le,.042);U(c,0,1.34,.019,1.74,2.68),U(o,0,1.24,.047,1.5,2.48),U(s,0,1.23,.074,.012,2.46),U(s,0,.014,.075,1.44,.028);const F=yh(L,[1.14,.286]);F.rotation.y=w,F.position.set(M-(I?.076:0),2.48,R-(I?0:.076)),i.add(F)}p(r(hv),0,-.08,.55,9.16,.16,10.2),p(r(dv),0,3.56,.55,9.16,.16,10.2);for(const M of[-1,1]){p(v,M*4.55,1.74,.56,.1,3.49,10.1),p(o,M*1.82,3.457,.48,.048,.047,9.84);for(const R of[-2.9,-.86,1.2,3.24,5])b(M*1.82,R);p(o,M*4.47,.045,.56,.06,.09,10.08)}p(v,0,1.74,5.56,9.02,3.49,.12),S(0,5.5,Math.PI,e?["303     청자실","Celadon      青瓷"]:["역사의 길","Path to History      历史之路"]),e||S(4.5,-2.49,-Math.PI/2,["304     분청사기·백자실","Buncheong and White Porcelain      粉青沙器·白瓷"]);const C=xv(e);if(C.rotation.y=Math.PI,C.position.set(2.23,1.64,5.484),i.add(C),e){for(const L of[-1,1])p(v,3.14*L,1.73,-3.145,2.77,3.5,.19),p(l,1.772*L,1.89,-4.72,.074,2.43,3.52),p(o,1.765*L,1.86,-2.938,.013,2.4,.021),p(f,4.48*L,1.61,.41,.022,2.91,5.54);p(v,0,3.29,-3.05,3.65,.39,.18),p(l,0,3.14,-4.72,3.58,.1,3.54),p(l,0,1.89,-6.495,3.51,2.41,.09),p(l,0,.69,-4.65,3.57,.13,3.45),p(o,0,.342,-3.88,3.76,.65,1.67),p(h,0,.648,-2.85,3.82,.158,.54),p(a(14471622),0,.787,-3.6,1.3,.066,.7);const M=Cf(1.73,.94,.41,!0);M.position.set(0,.757,-3.58),i.add(M);const R=new Je(new Et(1.63,1.87),r(vv));R.position.set(0,1.94,-6.37),i.add(R);const w=new Je(new Et(3.5,2.35),d);w.position.set(0,1.906,-2.945),i.add(w)}else{p(f,0,1.76,-4.33,9.1,3.62,.18);for(const M of[-1,1])p(o,M*1.21,1.72,-4.22,.028,3.46,.026),p(o,M*3.58,1.72,-4.22,.028,3.46,.026);p(f,-4.479,1.7,-.31,.018,2.98,5.78),p(f,4.479,1.7,1.6,.018,2.98,4.07),b(0,-1.19),b(0,-1.9)}function P(M){const{x:R,z:w,y:L,width:I,depth:U,dir:F,high:B}=jc[M.no],k=M.no===941;if(!k){const ue=F?U:I,Pe=F?I:U,Ke=L-(e?.058:.099);p(o,R,.096,w,ue-.14,.189,Pe-.14),p(e?h:m,R,Ke/2+.065,w,ue,Ke-.13,Pe),p(h,R,Ke+.012,w,ue+.015,.024,Pe+.015),p(o,R,Ke+.026,w,ue*.68,.008,Pe*.64),p(h,R,(Ke+L+.029)/2,w,ue*.68,L-Ke-.029,Pe*.64),y(R,w,ue,Pe,Ke+.024,B?1.61:e?.719:.6),B&&(p(o,R,Ke+1.668,w,ue+.01,.08,Pe+.01),p(g,R,Ke+1.622,w,.09,.011,.09))}const j=ov(M),Z=yh([M.title[0],M.title[1],j.date[0]+"   ·   "+M.ref],[k?.54:.347,k?.155:.099],e),ee=k?.88:U*.405,le=F*Math.PI/2;Z.rotation.order="YXZ",Z.rotation.y=le,Z.rotation.x=-Math.PI*.461,Z.position.set(R+Math.sin(le)*ee-(k?.75:0),k?.746:L-(e?.024:.064),w+Math.cos(le)*ee),i.add(Z);const me=[R,L+M.h*.51,w],Ue=k?2.06:B?1.42:1.06,Re=zr(R+Math.sin(le)*Ue,w+Math.cos(le)*Ue,me);k&&(Re.look=[0,1.28,w]);const Y=M.no===1475||M.no===1296||M.no===6952?M.no===1475?.475:M.no===1296?.268:.224:M.h*(M.no===4220?2.45:2.12),te=M.no===1475?1.22:M.no===4220?.52:M.no===6952?.31:.19,ge=k?{eye:[0,1.39,-1.68],look:[0,1.32,-3.6]}:{eye:[R+Math.sin(le)*Y*Math.cos(te),me[1]+Y*Math.sin(te),w+Math.cos(le)*Y*Math.cos(te)],look:me};return{...j,view:Re,detail:ge,radius:k?3.2:B?2.65:2}}return{display:P,finish:()=>{for(const[M,R]of u){const w=sv(R,!1);i.add(new Je(w,M));for(const L of R)L.dispose()}},time:t,dispose:()=>n.dispose()}}function Mv(i,e){return(t,n)=>{if(Math.abs(t)>4.22||n>5.16||n<(i?-2.3:-3.94))return null;for(const r of e){const{x:a,z:s,width:o,depth:c,dir:l}=jc[r.no];if(Math.abs(t-a)<.232+(l?c:o)*.5&&Math.abs(n-s)<.232+(l?o:c)*.5)return null}return 0}}async function Pf(i,e){const t=e?Af:Tf,n=await Promise.all(t.map(h=>uc(i,"pot"+h.no,h.h,!1))),r=new ha;r.background=new De(e?1512208:725009);const a=_v(r,e),s=t.map(a.display);a.finish();for(let h=0;h<n.length;h++){const f=n[h],d=t[h],m=jc[d.no];f.name=s[h].id,f.position.set(m.x,m.y,m.z),f.rotation.y=m.dir*Math.PI/2+(m.angle??0),f.userData.spinYaw=m.dir*Math.PI/2,f.userData.spinPitch=d.no===1475?1.28:d.no===4220?.47:d.no===6952?.2:.125,f.material.roughness=e?.252:.213,f.material.metalness=.03,f.material.emissiveMap=f.material.map,f.material.emissive.setScalar(d.no===941?.14:d.no===967?.38:d.no===1160?.2:e?.056:.16),(d.no===941||d.no===6952||d.no===4220)&&(d.no===941&&f.material.color.setRGB(1.32,1.23,1.267),f.material.onBeforeCompile=_=>{_.vertexShader=`varying float cavity;
`+_.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          cavity=smoothstep(-.003,.023,-dot(position.xz,normal.xz));
        `),_.fragmentShader=`varying float cavity;
`+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`
          vec2 e=max(fwidth(vMapUv)*1.48,vec2(.0028));
          vec3 rgb=texture2D(map,vMapUv).rgb;
          vec3 neighbour=max(
            max(texture2D(map,vMapUv+vec2(e.x,0.)).rgb,texture2D(map,vMapUv-vec2(e.x,0.)).rgb),
            max(texture2D(map,vMapUv+vec2(0.,e.y)).rgb,texture2D(map,vMapUv-vec2(0.,e.y)).rgb)
          );
          rgb=mix(neighbour,rgb,smoothstep(.62,.89,(rgb.g+.01)/(neighbour.g+.01)));
          diffuseColor.rgb*=rgb*(1.-.63*cavity);
        `).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=rgb;")});const v=new Ln().setFromObject(f).getSize(new O);for(let _=0;_<2;_++){const g=_?1.3:.78,u=Cf(v.x*g,v.z*g,_?.29:.63);u.position.set(m.x,m.y+9e-4,m.z-v.z*(_?.061:.011)),r.add(u)}r.add(f)}const o=(h,f,d,m,v)=>{const _=new da(m,v);_.position.set(h,f,d),r.add(_)};r.add(new ua(16777209,e?14867174:10405848,e?1.37:1.86)),o(-.45,1,.32,16774631,e?1.71:2.33),o(.72,.92,.61,15727359,e?.7:1.44),o(.1,.72,-1,15136509,e?.94:1.72),o(-.19,-.09,1,16775408,e?.64:.7);const c=e?[{to:"celadon",at:[0,1.58,5.07],radius:1.48}]:[{to:"hall",at:[0,1.58,5.07],radius:1.54},{to:"white",at:[4.07,1.58,-2.49],radius:1.86}],l=s[e?s.length-1:0];return{scene:r,works:s,portals:c,floor:Mv(e,t),spawn:zr(0,4.34,e?[0,1.23,-3.6]:[0,1.22,-1.6]),route:[l.view,zr(.22,2.04,[-2.34,1.19,-.2]),zr(-.26,2.33,[2.34,1.19,.04]),zr(0,2.91,[0,1.29,-3.22])],update:h=>{a.time.value=h},dispose:a.dispose}}const yv=i=>Pf(i,!1),Sv=i=>Pf(i,!0);var Zt=Uint8Array,cr=Uint16Array,wv=Int32Array,Lf=new Zt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Df=new Zt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ev=new Zt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Uf=function(i,e){for(var t=new cr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new wv(t[30]),n=1;n<30;++n)for(var a=t[n];a<t[n+1];++a)r[a]=a-t[n]<<5|n;return{b:t,r}},If=Uf(Lf,2),Ff=If.b,Tv=If.r;Ff[28]=258,Tv[258]=28;var Av=Uf(Df,0),Rv=Av.b,mc=new cr(32768);for(var ht=0;ht<32768;++ht){var ti=(ht&43690)>>1|(ht&21845)<<1;ti=(ti&52428)>>2|(ti&13107)<<2,ti=(ti&61680)>>4|(ti&3855)<<4,mc[ht]=((ti&65280)>>8|(ti&255)<<8)>>1}var Kr=(function(i,e,t){for(var n=i.length,r=0,a=new cr(e);r<n;++r)i[r]&&++a[i[r]-1];var s=new cr(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new cr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],h=e-i[r],f=s[i[r]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)o[mc[f]>>c]=l}else for(o=new cr(n),r=0;r<n;++r)i[r]&&(o[r]=mc[s[i[r]-1]++]>>15-i[r]);return o}),pa=new Zt(288);for(var ht=0;ht<144;++ht)pa[ht]=8;for(var ht=144;ht<256;++ht)pa[ht]=9;for(var ht=256;ht<280;++ht)pa[ht]=7;for(var ht=280;ht<288;++ht)pa[ht]=8;var Nf=new Zt(32);for(var ht=0;ht<32;++ht)Nf[ht]=5;var Cv=Kr(pa,9,1),Pv=Kr(Nf,5,1),fo=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},un=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},uo=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Lv=function(i){return(i+7)/8|0},Dv=function(i,e,t){return(t==null||t>i.length)&&(t=i.length),new Zt(i.subarray(e,t))},Uv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],dn=function(i,e,t){var n=new Error(e||Uv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,dn),!t)throw n;return n},Iv=function(i,e,t,n){var r=i.length,a=0,s=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,f=e.p||0,d=e.b||0,m=e.l,v=e.d,_=e.m,g=e.n;if(!r||h&&!m)return o?new Zt(0):t.subarray(0,e.b||0);o&&(t=new Zt(r*3));var u=function(Pe){var Ke=t.length;if(Pe>Ke){var N=new Zt(Math.max(Ke*2,Pe));N.set(t),t=N}};do{if(!m){h=un(i,f,1);var x=un(i,f+1,3);if(f+=3,x)if(x==1)m=Cv,v=Pv,_=9,g=5;else if(x==2){var S=un(i,f,31)+257,C=un(i,f+10,15)+4,P=S+un(i,f+5,31)+1;f+=14;for(var E=new Zt(P),M=new Zt(19),R=0;R<C;++R)M[Ev[R]]=un(i,f+R*3,7);f+=C*3;for(var w=fo(M),L=(1<<w)-1,I=Kr(M,w,1),R=0;R<P;){var U=I[un(i,f,L)];f+=U&15;var p=U>>4;if(p<16)E[R++]=p;else{var F=0,B=0;for(p==16?(B=3+un(i,f,3),f+=2,F=E[R-1]):p==17?(B=3+un(i,f,7),f+=3):p==18&&(B=11+un(i,f,127),f+=7);B--;)E[R++]=F}}var k=E.subarray(0,S),j=E.subarray(S);_=fo(k),g=fo(j),m=Kr(k,_,1),v=Kr(j,g,1)}else dn(1);else{var p=Lv(f)+4,b=i[p-4]|i[p-3]<<8,y=p+b;if(y>r){dn(0);break}l&&u(d+b),t.set(i.subarray(p,Math.min(y,p+t.length-d)),d),e.b=d+=b,e.p=f=y*8,e.f=h;continue}if(f>s){dn(0);break}}l&&u(d+131072);for(var Z=(1<<_)-1,ee=(1<<g)-1,le=f;;le=f){var F=m[uo(i,f)&Z],me=F>>4;if(f+=F&15,f>s){dn(0);break}if(F||dn(2),me<256)t[d++]=me;else if(me==256){le=f,m=null;break}else{var Ue=me-254;if(me>264){var R=me-257,Re=Lf[R];Ue=un(i,f,(1<<Re)-1)+Ff[R],f+=Re}var q=v[uo(i,f)&ee],Y=q>>4;q||dn(3),f+=q&15;var j=Rv[Y];if(Y>3){var Re=Df[Y];j+=uo(i,f)&(1<<Re)-1,f+=Re}if(f>s){dn(0);break}l&&u(d+131072);var te=d+Ue;if(d<j){var ge=a-j,ue=Math.min(j,te);for(ge+d<0&&dn(3);d<ue;++d)t[d]=n[ge+d]}for(;d<te;++d)t[d]=t[d-j]}}e.l=m,e.p=le,e.b=d,e.f=h,m&&(h=1,e.m=_,e.d=v,e.n=g)}while(!h&&(l||d<t.length));return d!=t.length&&o?Dv(t,0,d):t.subarray(0,d)},Fv=new Zt(0),Nv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&dn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Ov=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Sh(i,e){var t=Nv(i),n=i.length-t-8,r=Ov(i);return(n<0||r>n*1032)&&dn(6,"invalid gzip data"),Iv(i.subarray(t,-8),{i:2},new Zt(r),e)}var kv=typeof TextDecoder<"u"&&new TextDecoder,zv=0;try{kv.decode(Fv,{stream:!0}),zv=1}catch{}const Of=location.protocol==="about:"&&parent!==window,es=new Map;async function wh(i){if(Of){const r=parent.document.getElementById("asset:M01/"+i)?.textContent;if(!r)throw Error(i);return Sh(Uint8Array.from(atob(r),a=>a.charCodeAt(0))).buffer}const e=i.endsWith(".bin"),t=await fetch("../M01/"+i+(e?".lcgz":""));if(!t.ok)throw Error(i+" · "+t.status);const n=await t.arrayBuffer();return e?Sh(new Uint8Array(n)).buffer:n}const ls={bytes:wh,url(i){return Of?(es.has(i)||es.set(i,wh(i).then(e=>URL.createObjectURL(new Blob([e],{type:i.endsWith("jpg")?"image/jpeg":i.endsWith("png")?"image/png":"image/webp"})))),es.get(i)):Promise.resolve("../M01/"+i)}};class Bv{constructor(e){this.notify=e}token=0;timer=0;talking=!1;stop(){this.token++,clearTimeout(this.timer),this.talking&&window.speechSynthesis?.cancel(),this.talking=!1,this.notify("off")}speak(e,t){this.stop();const n=this.token,r=window.speechSynthesis,a=()=>{n===this.token&&(this.stop(),this.notify("text"))};if(!r)return a();const s=e.match(/(?:[^.!?。！？]|\.(?=\d))+[.!?。！？]*/g)??[e],o=()=>{if(n!==this.token)return;const c=s.shift();if(!c)return this.stop();const l=new SpeechSynthesisUtterance(c.trim());l.lang={ko:"ko-KR",zh:"zh-CN",en:"en-US"}[t];const h=r.getVoices().filter(d=>d.lang.startsWith(t));if(r.getVoices().length&&!h.length)return a();const f=h.find(d=>d.localService&&d.lang===l.lang)??h.find(d=>d.lang===l.lang)??h.find(d=>d.localService);f&&(l.voice=f),l.rate=.97,l.onstart=()=>{n===this.token&&(clearTimeout(this.timer),this.notify("speech"))},l.onend=()=>{n===this.token&&(clearTimeout(this.timer),this.timer=window.setTimeout(o,125))},l.onerror=a,this.timer=window.setTimeout(a,7e3),this.talking=!0,this.notify("speech"),r.speak(l)};o()}}let yt,ts,ns;function Hv(){if(!window.AudioContext)return;if(yt){yt.state==="suspended"&&yt.resume();return}yt=new AudioContext,ts=yt.createBuffer(1,yt.sampleRate*3,yt.sampleRate);const i=ts.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;const e=yt.createBufferSource(),t=yt.createBiquadFilter();t.frequency.value=420,ns=yt.createGain(),ns.gain.value=0,e.buffer=ts,e.loop=!0,e.connect(t).connect(ns).connect(yt.destination),e.start()}function hs(i,e=!1){if(!yt||(ns.gain.setTargetAtTime(i?.014:0,yt.currentTime,.24),!e))return;const t=yt.currentTime;for(const[n,r]of[[0,.075],[.055,.026],[.123,i?0:.009]]){const a=yt.createBufferSource(),s=yt.createBiquadFilter(),o=yt.createGain();s.frequency.value=i?630:375,a.buffer=ts,a.connect(s).connect(o).connect(yt.destination),o.gain.setValueAtTime(r,t+n),o.gain.exponentialRampToValueAtTime(1e-4,t+n+.13),a.start(t+n,Math.random()*2),a.stop(t+n+.15)}}window.addEventListener("pagehide",()=>{for(const i of es.values())i.then(e=>URL.revokeObjectURL(e));yt?.close()});function Gv(i){i.dispose?.();const e=new Set;i.scene.traverse(t=>{if(t instanceof Je||t instanceof rf||t instanceof af){e.add(t.geometry);for(const n of Array.isArray(t.material)?t.material:[t.material]){e.add(n);for(const r of Object.values(n))r instanceof Lt&&e.add(r)}}});for(const t of e)t.dispose()}class Vv{camera=new Vt(55,1,.035,950);renderer;zone="outside";room;host;keys=new Set;stick=[0,0];travel=0;yaw=0;pitch=0;fov=55;close;returning;vec=new O;constructor(e){const t=this.renderer=new Q1({canvas:e,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Nh,t.shadowMap.type=Fh,this.camera.rotation.order="YXZ",this.resize()}resize(){const e=innerWidth,t=innerHeight,n=this.renderer;n.setPixelRatio(Math.min(devicePixelRatio,1.8,Math.sqrt(27e5/(e*t)))),n.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,e,t)}async load(e){const t=await{outside:pb,hall:Ib,thought:av,celadon:yv,white:Sv}[e](ls);let n;e==="hall"&&(n=await qb(ls),n.model.position.set(-1.65,0,22),t.scene.add(n.model)),this.room&&Gv(this.room),this.close=this.returning=void 0,this.zone=e,this.room=t,this.host=n,this.renderer.shadowMap.enabled=e==="outside",this.renderer.toneMappingExposure=t.exposure??1,this.place(t.spawn),hs(e==="outside")}clear(){this.keys.clear(),this.stick=[0,0]}place(e,t){this.clear();const n=this.camera;n.position.set(...e.eye),n.lookAt(...e.look),this.pitch=n.rotation.x,this.yaw=n.rotation.y,this.fov=t??(innerWidth<innerHeight?72:this.zone==="thought"?47:56),this.rotate(0,0)}rotate(e,t){if(this.close){this.close.yaw-=e*.009,this.close.pitch=Di.clamp(this.close.pitch+t*.009,-1.54,1.54);return}const n=this.fov*45e-6;this.yaw-=e*n,this.pitch=Di.clamp(this.pitch-t*n,-1.48,1.48),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}zoom(e){const t=this.close?.cam??this.camera;t.fov=Di.clamp(t.fov*Math.exp(e),10,78),this.close||(this.fov=t.fov),t.updateProjectionMatrix()}focus(e){if(this.close=void 0,!e){this.returning&&this.place(this.returning),this.returning=void 0;return}const t=this.room;this.returning=e.view,this.place(e.detail??e.view,innerWidth<innerHeight?63:44);const n=t.scene.getObjectByName(e.id);if(!n)return;const r=new ha,a=new Vt(38,1,.003,150);r.background=new De(1317143);const s=n.clone();n.updateWorldMatrix(!0,!1),n.matrixWorld.decompose(s.position,s.quaternion,s.scale);const o=new Ln().setFromObject(s,!0),c=o.getSize(new O);s.position.sub(o.getCenter(new O)),r.add(s,new ua(16775406,12834021,1.85));const l=(h,f,d,m,v)=>{const _=new da(m,v);_.position.set(h,f,d),r.add(_)};l(-.72,1,.85,16772314,3.8),l(.5,.58,-.65,16771020,4.1),l(.75,.4,.45,14675711,1.9),l(-.2,-1,.32,14806015,1.6),this.close={scene:r,cam:a,r:c.y,width:Math.hypot(c.x,c.z)*.8,yaw:n.userData.spinYaw??0,pitch:n.userData.spinPitch??.125}}get spin(){return!!this.close}distance(e){const t=this.camera.position;return Math.hypot(t.x-e[0],t.z-e[2])}project(e){const t=this.vec.set(...e).project(this.camera);return{x:(t.x+1)*.5*innerWidth,y:(1-t.y)*.5*innerHeight,visible:t.z<1&&t.z>0&&Math.abs(t.x)<.98&&Math.abs(t.y)<.92}}walk(e){const t=this.room,n=this.camera.position,r=g=>+this.keys.has(g),a=r("KeyD")-r("KeyA")+this.stick[0],s=r("KeyS")-r("KeyW")+this.stick[1];if(this.rotate((r("ArrowRight")-r("ArrowLeft"))*e*650,(r("ArrowDown")-r("ArrowUp"))*e*470),!a&&!s){const g=t.floor(n.x,n.z);g!==null&&Math.abs(g+1.58-n.y)<.55&&(n.y+=(g+1.58-n.y)*Math.min(1,e*13));return}const o=Math.cos(this.yaw),c=Math.sin(this.yaw),l=e*(this.zone==="outside"?3.8:1.85)*(r("ShiftLeft")||r("ShiftRight")?2.25:1)/Math.max(1,Math.hypot(a,s)),h=Math.ceil(l/.065),f=(o*a+c*s)*l/h,d=(o*s-c*a)*l/h,m=n.x,v=n.z,_=(g,u)=>{if(this.host&&Math.hypot(g+1.65,u-22)<.69)return;const x=t.floor(g,u);x!==null&&Math.abs(x+1.58-n.y)<.58&&(n.x=g,n.z=u,n.y+=(x+1.58-n.y)*.45)};for(let g=0;g<h;g++)_(n.x+f,n.z),_(n.x,n.z+d);this.travel+=Math.hypot(m-n.x,v-n.z),this.travel>(this.zone==="outside"?1.7:.82)&&(this.travel=0,hs(this.zone==="outside",!0))}draw(e,t,n,r,a){if(!this.room)return;const s=this.renderer,o=this.camera,c=innerWidth-r,l=innerHeight-a;if(s.setViewport(0,a,c,l),this.close){const{cam:f,scene:d,pitch:m,yaw:v,r:_}=this.close;f.aspect=c/l,f.updateProjectionMatrix(),f.position.setFromSphericalCoords(Math.max(_,this.close.width/Math.min(1,f.aspect))*2.05,Math.PI*.5-m,v),f.lookAt(0,0,0),s.render(d,f);return}const h=c/l;(o.fov!==this.fov||o.aspect!==h)&&(o.fov=this.fov,o.aspect=h,o.updateProjectionMatrix()),o.updateMatrixWorld(),this.host?.update(e,n,o),this.room.update?.(e,t,o,s),s.render(this.room.scene,o)}}const Eh=i=>i.toLocaleString("ko-KR")+"원",Dt=(i,e)=>'<button data-album="'+i+'">'+e+"</button>",Th='<figure><div><img class="then" alt="두 반가사유상"><img class="friends" alt="뺨에 손을 댄 두 친구"></div><figcaption>우리가 세상을 다 가진 줄 알았던 날</figcaption></figure>',qn=parent!==window&&(location.protocol==="about:"||new URLSearchParams(location.search).has("city")),lr=i=>parent.postMessage({channel:"museum/visit",action:i},window.origin==="null"?"*":window.origin);class Wv{constructor(e,t,n){this.view=e,this.move=t,this.message=n,qn&&(window.addEventListener("message",r=>{if(r.source!==parent||r.origin!==window.origin||r.data?.channel!=="museum/host")return;this.pending=!1;const a=!this.info;if(this.info=r.data,r.data.error){this.message(r.data.error);return}if(this.step=r.data.step,this.step==="free"){a&&this.move("outside");return}this.step==="arrived"?(this.compact(),this.move(a?"thought":"outside")):(a&&this.step!=="start"&&this.move("thought",0),this.display())}),this.el.onclick=r=>{const a=r.target.closest("button")?.dataset.album;if(!(!a||this.pending)){if(a==="exit"){lr("exit");return}if(a==="close"){this.compact();return}if(a==="call"){this.calling=!0,this.display();return}if(a==="photo"){this.display();return}if(a==="find"){this.compact(),e.zone!=="thought"?this.move("thought"):this.move("thought",1);return}if(a==="stand"){this.compact(),this.move("thought",0);return}if(a==="badge"){this.review=!0,this.display();return}if(a==="compare"){if(!this.aligned||e.zone!=="thought")return;e.place(e.room.route[0],innerWidth>innerHeight?37:75)}this.pending=!0,lr(a)}},lr("ready"))}step="free";el=document.querySelector("#story");pending=!1;aligned=!1;info;review=!1;calling=!1;open=!1;escape(){this.step==="start"?lr("exit"):this.compact()}tick(){if(this.step!=="arrived"||this.open)return;const e=this.view.zone==="thought"&&this.view.room,t=e?e.route[0]:null,n=t&&this.view.project(t.look),r=!!(t&&n&&this.view.distance(t.eye)<1.55&&n.visible&&Math.abs(n.x-innerWidth/2)<innerWidth*.19&&Math.abs(n.y-innerHeight/2)<innerHeight*.23);r!==this.aligned&&(this.aligned=r,this.compact())}compact(){this.calling=!1,this.open=!1,this.el.className="",this.el.innerHTML=this.step==="done"||this.step==="free"?"":Dt("photo","06　아버지의 사진")+(this.aligned&&this.step==="arrived"?Dt("compare","사진 대조하기"):"")}display(){this.open=!0,this.view.clear(),this.el.className="album";const e=this.step,{fare:t,balance:n}=this.info,r=e==="start";let a="";r||e==="arrived"?a=Th+"<section><small>06　 /　아버지의 낡은 전화</small><h1>아버지의 사진</h1><p>엄마가 늘 그러셨다. 아빠는 사진만 찍으면 굳는다고. 옆에 이 남자는 누굴까. 아빠가 저렇게 웃는 건 처음 본다.</p><p>두 사람 뒤에 똑같이 뺨에 손을 댄 불상이 있다. 사진 정보에 남은 주소는 서울 용산구 서빙고로 137.</p>"+(r?"<small>국립중앙박물관　·　잔액 "+Eh(n)+"</small><nav>"+Dt("cab","사이버캡　16분 · "+(t?Eh(t):"이용권"))+Dt("walk","걸어가기　55분 · 무료")+"</nav><small>이동 시간은 게임에 반영되며 도착 장면으로 넘어갑니다.</small>":"<nav>"+Dt("close","직접 찾아보기")+(this.aligned?Dt("compare","사진 대조하기"):this.view.zone==="thought"?Dt("stand","두 불상 앞 촬영 위치로"):Dt("find","사유의 방 입구로"))+"</nav>")+"</section>":e==="matched"&&!this.review?a=Th+"<section><small>사유의 방　 /　전시 해설사와 대화</small><h1>모자까지 똑같네.</h1><p>“왼쪽을 보세요. 관이 화려하죠? 오른쪽은 산봉우리처럼 세 번 솟은 관이에요. 두 분이 각자 뒤에 있는 분의 자세를 따라 하셨네요.”</p><p>사진을 옆으로 넘기던 해설사가 멈칫했다.</p><p>“이것도 같은 날 찍으셨나 봐요. 옷깃에 달린 명찰, 좀 키워 보실래요?”</p><nav>"+Dt("badge","다음 사진 확대")+Dt("close","전시실 둘러보기")+"</nav></section>":e==="badge"&&this.calling?a='<div class="connection"><img class="hello" alt="반갑게 인사하는 스운우"><small>스운우　 00:03</small></div><section class="call"><small>남대문시장　 /　영상 통화</small><h1>“어, 도원이구나!”</h1><p>“아저씨, 저 아버지 전화에서 옛날 사진을 찾았거든요. 옆에 아빠 친구도 같이 찍혔는데…….”</p><p>“그래? 어디 얼굴 좀 보자. 내가 아는 사람일지도 모르잖아.”</p><nav>'+Dt("ask","백도현 씨를 아세요?")+"</nav></section>":e==="matched"||e==="badge"?a='<div class="event"><img class="friends" alt="행사 기념사진 속 두 친구"><div><i>GAME DEV　 /　GUEST</i><b>카지노 게임 개발 발표회</b><strong>김 태 식　　백 도 현</strong><small>개발 팀　　　　　 공동 발표</small></div></div><section><small>개인 사진　 /　행사장</small><h1>아빠의 친구</h1><p>“우리 도원이 돌잔치 때, 사회 봐 준 놈. 평생 같이 일할 내 친구.”</p><p>아버지가 써 둔 글이다. 사진을 보내기 전에 스운우 아저씨에게 물어보자. 시장에 오래 계셨으니 혹시 아실지도 모른다.</p><nav>'+(e==="matched"?Dt("read","명패 기록하기"):Dt("call","스운우에게 영상 통화"))+Dt("close","잠시 넣어 두기")+"</nav></section>":a='<div class="connection"><img class="quiet" alt="대답을 멈춘 스운우"><small>스운우　 00:17　 통화 종료</small></div><section class="call"><small>남대문시장　/　스운우　·　영상 통화 기록</small><h1>“도원아.”</h1> <p>화면 너머 아저씨의 웃음이 싹 가셨다. 매대 위에 스카프를 내려놓더니 한참 동안 아무 말도 하지 않으셨다.</p><h2>“찾지 마. 그 사람은 만나서 좋을 게 없어.”</h2><p>통화가 끊겼다. 아직 사진을 전송하지도 않았는데.</p><small>제6장 완료　 /　아버지의 사진</small><nav>'+Dt("close","계속 관람")+Dt("exit","관람 마치기")+"</nav></section>",this.el.innerHTML="<article>"+a+Dt(r?"exit":"close","×")+"<aside>LUCKY CITY　 /　게임 속 가상 인물과 사건</aside></article>";for(const[s,o]of[["then","album.jpg"],["friends","memory.png"],["hello","hello.jpg"],["quiet","quiet.jpg"]]){const c=this.el.querySelector("img."+s);c&&ls.url(o).then(l=>c.src=l)}}}const Mt=i=>document.querySelector(i),Yc=Mt("#view"),Xv=Mt("header"),qv=Mt("footer"),jn=Mt("#panel"),Ah=Mt("#markers"),cn=Mt("#map"),ai=Mt("#loading"),kf=Mt("#stick"),gc=new URLSearchParams(location.search);let Hn=gc.get("lang")==="zh"?"zh":gc.get("lang")==="en"?"en":"ko";const ze=(i,e,t)=>Hn==="ko"?i:Hn==="en"?e:t,vn=i=>ze(...i),zf={outside:["거울못과 열린마당","Mirror Pond","镜池与开放广场"],hall:["역사의 길","Path to History","历史之路"],thought:["사유의 방","Room of Quiet Contemplation","思惟展厅"],celadon:["청자실","Celadon","青瓷室"],white:["분청사기·백자실","Buncheong & White Porcelain","粉青沙器与白瓷室"]},Ii=Object.keys(zf),bc=["G","1F","2F","3F","3F"],zi=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+i+'"/></svg>',ca=zi("M3 15V11A9 9 0 0 1 21 11V15 M3 13h4v7H5a2 2 0 0 1-2-2z M21 13h-4v7h2a2 2 0 0 0 2-2z"),ys=zi("M5 5L19 19M19 5L5 19"),Oi=zi("M8 5L15 12L8 19"),Rh=zi("M16 5L9 12L16 19"),jv=zi("M12 22Q4 14 4 10a8 8 0 0 1 16 0Q20 15 12 22M9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0"),Ch=zi("M3 6H21M3 12H21M3 18H21"),nt=(i,e,t="",n="")=>'<button type="button" data-a="'+i+'" class="'+n+'" '+(t?'aria-label="'+t+'" title="'+t+'"':"")+">"+e+"</button>",fs=i=>String(i).padStart(2,"0"),Ss=()=>ze("닫기","Close","关闭"),Kc=()=>ze("해설 듣기","Listen","听讲解"),Gn=i=>vn(zf[i]),Bf=()=>"<small>YONGSAN　/　SEOUL</small>"+ze("전시실을 여는 중","Opening gallery","展厅加载中")+"<i></i>";let Ph=0;function ws(i){const e=Mt("#alert");e.textContent=i,clearTimeout(Ph),Ph=window.setTimeout(()=>e.textContent="",4100)}let Fe;try{Fe=new Vv(Yc)}catch(i){throw ai.innerHTML="<p>WebGL 2를 지원하는 브라우저에서 열어 주세요.<br>Please enable hardware acceleration and WebGL 2.</p>"+(qn?nt("exit","돌아가기"):""),ai.onclick=()=>{qn&&lr("exit")},i}let ur=!1,Wt,Br=-1,us="",Vn=!1,sn=-1,dr=1,Jr=0,Zr=0,ki=!1,ds=[];const Mn=new Bv(i=>{const e=jn.querySelector("[data-a=listen]");e&&(e.innerHTML=ca+(i==="speech"?ze("멈추기","Stop","停止"):Kc())),jn.dataset.voice=i,i==="text"&&ws(ze("이 언어의 음성을 재생할 수 없어 글로 안내합니다.","Voice unavailable. Read the transcript in the panel.","此语言暂无可用语音，请阅读解说词。"))});window.speechSynthesis?.getVoices();const la=new Wv(Fe,Es,ws);function Hf(){document.documentElement.lang=Hn==="zh"?"zh-Hans":Hn;const i=Fe.zone,e=Fe.room;Xv.innerHTML=nt("menu",Ch+"<strong>"+ze("국립중앙박물관","National Museum of Korea","韩国国立中央博物馆")+"</strong>",ze("관람 안내","Visitor guide","参观指南"),"brand")+"<nav>"+Ii.map((a,s)=>nt("room:"+a,"<small>"+bc[s]+"</small>"+Gn(a),"",i===a?"active":"")).join("")+'</nav><div><select aria-label="Language"><option value="ko">한국어</option><option value="en">EN</option><option value="zh">中文</option></select>'+nt("hide",zi("M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"),ze("화면만 보기","Hide interface","隐藏界面"),"clean")+(qn?nt("exit",ys,ze("관람 마치기","Leave museum","结束参观"),"leave"):"")+"</div>";const t=Mt("header select");t.value=Hn,t.onchange=()=>{Hn=t.value,t.blur(),Hf(),cn.innerHTML&&Jc()};const n=ze("작품 목록","Exhibits","展品目录");qv.innerHTML='<div class="legend"><small>'+bc[Ii.indexOf(i)]+"　 /　"+ze("용산","YONGSAN","龙山")+"</small><h1>"+Gn(i)+"</h1><p>"+ze("WASD 이동　·　드래그 시선　·　휠 확대","WASD walk　·　Drag to look　·　Scroll to zoom","WASD 移动　·　拖动视角　·　滚轮缩放")+'</p></div><div id="near"></div><div class="tools">'+nt("scenic",jv+"<span>"+ze("다음 시점","Next view","下一视角")+"</span>",ze("다음 시점","Next view","下一视角"))+nt("list",Ch+"<span>"+n+"</span>",n)+nt("tour",ca+ze("도슨트","Tour","导览"),"","accent")+'</div><div class="credits">'+nt("about",ze("관람 안내 · 출처","Guide & credits","简介与来源"))+(i==="outside"?'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>':"")+"</div>",Ah.replaceChildren(),ds=[];const r=(a,s,o,c,l,h)=>{const f=document.createElement("button");f.dataset.a=s,f.className=h,f.title=o,f.setAttribute("aria-label",o),f.innerHTML=l,Ah.append(f);const d=h==="dot"&&e.scene.getObjectByName(e.works[+s.slice(5)].id),m=d?[a[0],new Ln().setFromObject(d).max.y,a[2]]:void 0;ds.push({el:f,at:a,top:m,action:s,r:c})};e.works.forEach((a,s)=>r(a.view.look,"work:"+s,vn(a.title),a.radius??4,fs(s+1),"dot"));for(const a of e.portals)r(a.at,"room:"+a.to,Gn(a.to),a.radius??3,Gn(a.to)+Oi,"portal");Fe.host&&r([-1.65,1.9,22],"host",ze("전시 해설사","Docent","讲解员"),5,ca,"host"),us="",Gf()}function Gf(){if(!Fe.room||!ds.length)return;let i="",e=1/0;const t=innerWidth,n=innerHeight;for(const a of ds){const s=Fe.project(a.at),o=Fe.distance(a.at),c=a.action.startsWith("work"),l=a.top&&Fe.project(a.top),h=l?l.y-30:s.y-(c?22:0),f=l?.x??s.x,d=c?22:Math.min(t*.2,90),m=s.visible&&(!l||l.visible)&&h>77&&h<n-103&&f>d&&f<t-d&&o<Math.max(a.r*1.8,c?8:12);a.el.hidden=!m,m&&(a.el.style.transform="translate(-50%,-50%) translate("+Math.round(f)+"px,"+Math.round(h)+"px)");const v=Math.hypot((s.x-t*.5)/t,(s.y-n*.5)/n)+o/a.r*.16;s.visible&&o<=a.r&&v<e&&(i=a.action,e=v)}if(i===us)return;us=i;const r=i.startsWith("work:")?vn(Fe.room.works[+i.slice(5)].title):i==="host"?ze("해설사와 대화","Meet the docent","与讲解员对话"):i.startsWith("room:")?Gn(i.slice(5)):"";Mt("#near").innerHTML=r?nt(i,"<kbd>E</kbd>"+r+Oi):""}function ma(){const i=!!jn.innerHTML;document.body.classList.toggle("reading",i),document.body.classList.toggle("overlay",!!cn.innerHTML),document.body.classList.toggle("hiddenUI",ki),Fe.clear(),i||Yc.focus({preventScroll:!0})}async function Es(i,e){if(!ur){ur=!0,Ts();try{Fe.zone!==i||!Fe.room?(ai.hidden=!1,ai.innerHTML=Bf(),await Fe.load(i)):Fe.place(Fe.room.spawn),Br=e??-1,e!==void 0&&Fe.room.route?.[e]&&Fe.place(Fe.room.route[e],i==="thought"&&e===0&&innerWidth>innerHeight?37:void 0),i==="hall"&&e===void 0&&innerWidth<innerHeight&&Fe.place({eye:[-1,1.58,26],look:[-3,3.4,-16]}),Fe.draw(performance.now()/1e3,0,!1,0,0),Hf(),ai.hidden=!0}catch(t){console.error(t),ai.innerHTML="<p>"+ze("전시실을 열지 못했습니다.","Unable to load gallery.","展厅加载失败。")+"</p>"+nt("room:"+i,ze("다시 시도","Retry","重试"))+nt("room:outside",Gn("outside"))+(qn?nt("exit",Ss()):"")}finally{ur=!1}}}function Ts(){Mn.stop(),cn.replaceChildren(),jn.replaceChildren(),(Wt||Vn)&&Fe.focus(),Vn=!1,Wt=void 0,sn=-1,ma()}function Jc(i=!1){const e=Fe.zone,t=ze("관람 안내","Visitor guide","参观指南");cn.innerHTML="<section><div><small>LUCKY CITY　 /　SEOUL</small>"+nt("close",ys,Ss())+"</div><h2>"+t+"</h2><p>"+ze("실제 전시를 바탕으로 선별한 비공식 가상 전시입니다. 층간 이동과 일부 배치는 감상을 위해 재구성했습니다.","An independent virtual visit with selected works. Room links and some displays are adapted for exploration.","以真实展览为基础的非官方精选虚拟展。楼层移动和部分展陈经过调整。")+"</p>"+Ii.map((n,r)=>nt("room:"+n,"<small>"+bc[r]+"</small>"+Gn(n)+Oi,"",e===n?"current":"")).join("")+'<h3 id="listTitle">'+Gn(e)+"</h3>"+Fe.room.works.map((n,r)=>nt("work:"+r,fs(r+1)+"　"+vn(n.title)+Oi)).join("")+"<h3>"+ze("자유롭게 관람하기","Explore freely","自由参观")+"</h3><p>"+ze("WASD로 걷고 Shift로 빠르게 이동합니다. 드래그하거나 방향키로 시선을 돌리고, 숫자를 누르거나 작품 앞에서 E를 누르세요. 휴대폰은 왼쪽 원으로 걷습니다. H로 화면 표시를 숨기고, 다시 누르거나 화면을 탭해 복원합니다.","Walk with WASD, hold Shift to move faster. Drag or use arrow keys to look. Select a number or press E near a work. Use the circle on touch screens to walk. H hides controls. Tap to restore.","WASD 移动，Shift 加速，拖动画面或使用方向键转动视角。点击编号或靠近展品按 E。手机使用左侧摇杆行走。按 H 隐藏界面，轻触恢复。")+"</p><p>"+ze("해설은 박물관 자료를 토대로 새로 썼습니다. 음성은 기기에 설치된 언어에 따라 달라집니다.","Original commentary based on museum records. Narration depends on voices available on your device.","根据馆方资料编写解说词，语音取决于设备可用的语言。")+'</p><aside>국립중앙박물관 · National Museum of Korea<br>사진 및 3D 데이터 · KOGL 1 · Adapted for 3D<br>© OpenStreetMap contributors · ODbL<br>Sky · Poly Haven · CC0</aside><p><a href="https://www.museum.go.kr/MUSEUM/contents/M0201010000.do" target="_blank" rel="noopener">'+ze("공식 전시 안내","Museum website","馆方网站")+' ↗</a>　<a href="https://www.kogl.or.kr/info/licenseType1.do" target="_blank" rel="noopener">KOGL 1 ↗</a></p></section>',ma(),i&&Mt("#listTitle").scrollIntoView({block:"start"})}function Lh(){Vn=!0;const i=ze("역사의 길에 오신 걸 환영합니다. 저기 천장 가까이 솟은 석탑이 보이시죠? 먼저 탑 아래로 가서 돌에 새겨진 기와를 찾아볼까요? 사유의 방을 거쳐 삼층 도자기 전시실까지 함께 걸어요.","Welcome to the Path to History. See the stone pagoda reaching toward the ceiling? Let us find the roof tiles carved in stone, then visit the two pensive figures and the ceramics galleries.","欢迎来到历史之路。看见那座几乎触到天顶的石塔了吗？先去找找用石头刻出的屋瓦，再到思惟展厅和三楼陶瓷展厅看看吧。");Fe.place({eye:[-.73,1.58,23.11],look:[-1.65,1.36,22]}),jn.innerHTML="<section>"+nt("close",ys,Ss(),"x")+"<small>1F　/　DOCENT</small><h2>"+ze("함께 걸을까요?","Shall we walk?","一起走走吧")+"</h2><p>"+i+"</p>"+nt("listen",ca+Kc())+nt("tour",ze("석탑으로 가기","Visit the pagoda","前往石塔")+Oi,"","accent")+"</section>",ma(),Mn.speak(i,Hn)}function ps(i,e=!1){Ts();const t=Fe.room,n=Wt=t.works[i];Fe.focus(n);const r=(n.extra?.length??0)+1,a=ze("공식 자료","Museum record","官方资料");jn.innerHTML='<div class="media"><div class="art"></div><div class="viewtools">'+(n.image?nt("photo",ze("사진 보기","Photos","查看照片")):"")+nt("minus","−",ze("축소","Zoom out","缩小"))+nt("plus","+",ze("확대","Zoom in","放大"))+'</div><span id="rotate">'+(Fe.spin?ze("드래그로 회전","Drag to rotate","拖动旋转"):ze("드래그로 둘러보기","Drag to look","拖动查看"))+"</span>"+(r>1?'<div class="pages" hidden>'+nt("before",Rh,"Previous photo")+"<span></span>"+nt("after",Oi,"Next photo")+"</div>":"")+"</div><section>"+nt("close",ys,Ss(),"x")+"<small>"+Gn(Fe.zone)+"　 /　"+fs(i+1)+" — "+fs(t.works.length)+"</small><h2>"+vn(n.title)+"</h2><b>"+vn(n.date)+"</b>"+(n.info?"<aside>"+vn(n.info)+"</aside>":"")+nt("listen",ca+Kc(),"","listen")+"<p>"+vn(n.description)+'</p><a target="_blank" rel="noopener" href="'+n.source+'">'+a+" ↗</a><aside>"+(n.credit??"National Museum of Korea")+(n.id==="pagoda"?"<br>"+ze("석탑 모형은 사진에 근거한 재구성입니다.","Pagoda model reconstructed from photographs.","石塔模型根据照片重建。"):"")+"</aside></section><nav>"+nt("prev",Rh+ze("이전","Previous","上一个"))+nt("close",ze("자유 관람","Walk","自由参观"))+nt("next",ze("다음","Next","下一个")+Oi)+"</nav>",ma(),e&&Mn.speak(vn(n.description),Hn)}async function Yv(i){const e=Wt,t=Fe.room.works.indexOf(e)+i,n=Fe.room.works.length,r=Mn.talking||Ci;if(t>=0&&t<n){ps(t,r);return}const a=Ii.indexOf(Fe.zone)+i;if(a===Ii.length||a<0){Ci=!1,Ts(),ws(ze("관람을 마쳤습니다. 자유롭게 둘러보세요.","End of tour. Explore at your own pace.","导览结束，请自由参观。"));return}await Es(Ii[a]),ai.hidden&&ps(i>0?0:Fe.room.works.length-1,r)}async function Dh(i){const e=Wt,t=[e.image,...e.extra??[]];sn=i<0?-1:i%t.length,dr=1,Jr=Zr=0;const n=Mt(".art");if(n.replaceChildren(),Mt("#rotate").hidden=sn>=0,Mt("[data-a=photo]").textContent=sn<0?ze("사진 보기","Photos","查看照片"):ze("전시로","3D view","三维视图"),t.length>1&&(Mt(".pages").hidden=sn<0,Mt(".pages span").textContent=sn+1+" / "+t.length),sn<0)return;const r=new Image;r.draggable=!1,r.alt=vn(e.title),r.src=await ls.url(t[sn]),r.onerror=()=>ws(ze("사진을 불러오지 못했습니다.","Photo unavailable.","无法加载照片。")),n.append(r)}function Vf(){const i=jn.querySelector(".art img");if(!i)return;const e=i.width*(dr-1)/2,t=i.height*(dr-1)/2;Jr=Math.min(e,Math.max(-e,Jr)),Zr=Math.min(t,Math.max(-t,Zr)),i.style.transform="translate("+Jr+"px,"+Zr+"px) scale("+dr+")"}function Wf(i){sn<0?Fe.zoom(i):(dr=Math.max(1,Math.min(6,dr*Math.exp(-i))),Vf())}let Ci=!1;function pn(i){if(i==="exit"&&qn){Mn.stop(),lr("exit");return}if(ur||!i)return;const[e,t]=i.split(":");if(e==="room"&&(Ci=!1,Es(t)),e==="close"&&(Ci=!1,Ts()),(e==="menu"||e==="about"||e==="list")&&Jc(e==="list"),e==="work"&&(Ci=!1,ps(+t)),e==="host"&&Lh(),e==="tour"&&(Ci=!0,ps(0,!0)),(e==="next"||e==="prev")&&Yv(e==="next"?1:-1),e==="photo"&&Dh(sn===-1?0:-1),(e==="before"||e==="after")&&Dh(sn+(e==="before"?Wt?.extra?.length??0:1)),(e==="minus"||e==="plus")&&Wf(e==="minus"?.27:-.27),e==="listen"&&(Mn.talking?(Ci=!1,Mn.stop()):Wt?Mn.speak(vn(Wt.description),Hn):Vn&&Lh()),e==="hide"&&(ki=!ki,ma()),e==="scenic"){const n=Fe.room.route;if(!n)return;Br=(Br+1)%n.length,Fe.place(n[Br],Fe.zone==="thought"&&Br===0&&innerWidth>innerHeight?37:void 0)}}document.addEventListener("click",i=>{const e=i.target.closest("[data-a]");e&&(i.preventDefault(),pn(e.dataset.a)),i.target===cn&&pn("close")});window.addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||i.target instanceof HTMLSelectElement)return;const e=i.code;if(e==="F2"&&qn){pn("exit");return}if(!(i.repeat||ur)){if(la.open){e==="Escape"&&la.escape();return}if(e==="Escape"){ki?pn("hide"):Wt||cn.innerHTML||Vn?pn("close"):qn?pn("exit"):Jc();return}if(Fe.room){if(e==="KeyH"&&!Wt&&!Vn&&!cn.innerHTML&&pn("hide"),e==="KeyE"&&!Wt&&!Vn&&!cn.innerHTML){pn(us);return}e==="KeyM"&&!Wt&&!Vn&&!ki&&pn(cn.innerHTML?"close":"menu"),Wt&&(e==="ArrowLeft"||e==="ArrowRight")&&pn(e==="ArrowLeft"?"prev":"next"),Fe.keys.add(e)}}});window.addEventListener("keyup",i=>Fe.keys.delete(i.code));window.addEventListener("resize",()=>Fe.resize());let yr=-1,Sr=-1,vc=0,xc=0,Zc=0;const Xf=()=>{yr=Sr=-1,Fe.clear(),Mt("#stick i").style.transform=""};window.addEventListener("blur",Xf);window.addEventListener("pointerdown",i=>{if(Hv(),hs(Fe.zone==="outside"),i.target.closest("#stick")){Sr=i.pointerId,kf.setPointerCapture(Sr),qf(i);return}(i.target===Yc||i.target instanceof Element&&i.target.closest(".art"))&&(yr=i.pointerId,vc=i.clientX,xc=i.clientY,Zc=0,i.target.setPointerCapture(yr))});function qf(i){const e=kf.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,r=1/Math.max(32,Math.hypot(t,n));Fe.stick=[t*r,n*r],Mt("#stick i").style.transform="translate("+t*r*29+"px,"+n*r*29+"px)"}window.addEventListener("pointermove",i=>{if(i.pointerId===Sr&&qf(i),i.pointerId!==yr)return;const e=i.clientX-vc,t=i.clientY-xc;vc=i.clientX,xc=i.clientY,Zc+=Math.hypot(e,t),sn>=0?(Jr+=e,Zr+=t,Vf()):Fe.rotate(e,t)});for(const i of["pointerup","pointercancel"])window.addEventListener(i,e=>{e.pointerId===Sr&&(Sr=-1,Fe.stick=[0,0],Mt("#stick i").style.transform=""),e.pointerId===yr&&(ki&&Zc<6&&pn("hide"),yr=-1)});window.addEventListener("wheel",i=>{!la.open&&!cn.innerHTML&&!i.target.closest("#panel section")&&Wf(Math.sign(i.deltaY)*.14)});document.addEventListener("visibilitychange",()=>{document.hidden&&(Xf(),Mn.stop(),hs(!1))});window.addEventListener("pagehide",()=>Mn.stop());let Uh=0;function jf(i){const e=Math.min(.066,(i-Uh)/1e3);if(Uh=i,!ur&&Fe.room&&!document.hidden){const t=!!Wt||Vn,n=innerWidth<=720&&innerHeight>innerWidth;!t&&!cn.innerHTML&&!la.open&&Fe.walk(e),Fe.draw(i/1e3,e,Mn.talking,t&&!n?jn.offsetWidth:0,t&&n?jn.offsetHeight:0),!t&&!cn.innerHTML&&!ki&&(Gf(),la.tick())}requestAnimationFrame(jf)}qn?ai.innerHTML=Bf():Es(Ii.find(i=>i===gc.get("room"))??"outside");requestAnimationFrame(jf);
