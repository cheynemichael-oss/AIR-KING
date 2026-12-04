(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,ee=35841,L=35842,te=35843,ne=36196,re=37492,ie=37496,ae=37488,R=37489,oe=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,Ae=2301,z=2302,je=2303,Me=2400,Ne=2401,B=2402,Pe=3200,Fe=`srgb`,V=`srgb-linear`,Ie=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=35048,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,H(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function st(e,t,n){return e===t?0:(n-e)/(t-e)}function ct(e,t,n){return(1-n)*e+n*t}function lt(e,t,n,r){return ct(e,t,1-Math.exp(-n*r))}function ut(e,t=1){return t-Math.abs(at(e,t*2)-t)}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function mt(e,t){return e+Math.random()*(t-e)}function ht(e){return e*(.5-Math.random())}function gt(e){e!==void 0&&(et=e);let t=et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _t(e){return e*tt}function vt(e){return e*nt}function yt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function bt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function St(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ct(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Et={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:it,euclideanModulo:at,mapLinear:ot,inverseLerp:st,lerp:ct,damp:lt,pingpong:ut,smoothstep:dt,smootherstep:ft,randInt:pt,randFloat:mt,randFloatSpread:ht,seededRandom:gt,degToRad:_t,radToDeg:vt,isPowerOfTwo:yt,ceilPowerOfTwo:bt,floorPowerOfTwo:xt,setQuaternionFromProperEuler:St,normalize:Tt,denormalize:wt},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ot.copy(this).projectOnVector(e),this.sub(Ot)}reflect(e){return this.sub(Ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ot=new G,kt=new Dt,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(At.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(At.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(At.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},At=new K,jt=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mt=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nt(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ie:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var Pt=Nt();function Ft(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function It(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Lt,Rt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lt===void 0&&(Lt=We(`canvas`)),Lt.width=e.width,Lt.height=e.height;let t=Lt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Lt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ft(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ft(t[e]/255)*255):t[e]=Ft(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},zt=0,Bt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Vt(r[t].image)):e.push(Vt(r[t]))}else e=Vt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Vt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Rt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Ht=0,Ut=new G,Wt=class r extends Qe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=rt(),this.name=``,this.source=new Bt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ut).x}get height(){return this.source.getSize(Ut).y}get depth(){return this.source.getSize(Ut).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=300,Wt.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Wt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},qt=class extends Kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jt=class extends Wt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yt=class extends Wt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zt.setFromMatrixColumn(e,0).length(),i=1/Zt.setFromMatrixColumn(e,1).length(),a=1/Zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($t,e,en)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),tn.crossVectors(n,rn),tn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),tn.crossVectors(n,rn)),tn.normalize(),nn.crossVectors(rn,tn),r[0]=tn.x,r[4]=nn.x,r[8]=rn.x,r[1]=tn.y,r[5]=nn.y,r[9]=rn.y,r[2]=tn.z,r[6]=nn.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zt.set(r[0],r[1],r[2]).length(),o=Zt.set(r[4],r[5],r[6]).length(),s=Zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qt.copy(this);let c=1/a,l=1/o,u=1/s;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=l,Qt.elements[5]*=l,Qt.elements[6]*=l,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zt=new G,Qt=new Xt,$t=new G(0,0,0),en=new G(1,1,1),tn=new G,nn=new G,rn=new G,an=new Xt,on=new Dt,sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return an.makeRotationFromQuaternion(e),this.setFromRotationMatrix(an,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return on.setFromEuler(this),this.setFromQuaternion(on,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER=`XYZ`;var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ln=0,un=new G,dn=new Dt,fn=new Xt,pn=new G,mn=new G,hn=new G,gn=new Dt,_n=new G(1,0,0),vn=new G(0,1,0),yn=new G(0,0,1),bn={type:`added`},xn={type:`removed`},Sn={type:`childadded`,child:null},Cn={type:`childremoved`,child:null},wn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new sn,r=new Dt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new K}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(_n,e)}rotateY(e){return this.rotateOnAxis(vn,e)}rotateZ(e){return this.rotateOnAxis(yn,e)}translateOnAxis(e,t){return un.copy(e).applyQuaternion(this.quaternion),this.position.add(un.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_n,e)}translateY(e){return this.translateOnAxis(vn,e)}translateZ(e){return this.translateOnAxis(yn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pn.copy(e):pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(mn,pn,this.up):fn.lookAt(pn,mn,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),dn.setFromRotationMatrix(fn),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,e,hn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};wn.DEFAULT_UP=new G(0,1,0),wn.DEFAULT_MATRIX_AUTO_UPDATE=!0,wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends wn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},En={type:`move`},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(En)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},On={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},kn={h:0,s:0,l:0},An={h:0,s:0,l:0};function jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=jn(i,r,e+1/3),this.g=jn(i,r,e),this.b=jn(i,r,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=On[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}copyLinearToSRGB(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Pt.workingToColorSpace(Mn.copy(this),e),Math.round(it(Mn.r*255,0,255))*65536+Math.round(it(Mn.g*255,0,255))*256+Math.round(it(Mn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,i=Mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Fe){Pt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(An);let n=ct(kn.h,An.h,t),r=ct(kn.s,An.s,t),i=ct(kn.l,An.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new q;q.NAMES=On;var Nn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Pn=class extends wn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new G,In=new G,Ln=new G,Rn=new G,zn=new G,Bn=new G,Vn=new G,Hn=new G,Un=new G,Wn=new G,Gn=new Gt,Kn=new Gt,qn=new Gt,Jn=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Zn):Zn.fromBufferAttribute(r,t),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Qn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Qn.copy(e.boundingBox)),Qn.applyMatrix4(e.matrixWorld),this.union(Qn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),or.subVectors(this.max,ar),$n.subVectors(e.a,ar),er.subVectors(e.b,ar),tr.subVectors(e.c,ar),nr.subVectors(er,$n),rr.subVectors(tr,er),ir.subVectors($n,tr);let t=[0,-nr.z,nr.y,0,-rr.z,rr.y,0,-ir.z,ir.y,nr.z,0,-nr.x,rr.z,0,-rr.x,ir.z,0,-ir.x,-nr.y,nr.x,0,-rr.y,rr.x,0,-ir.y,ir.x,0];return!lr(t,$n,er,tr,or)||(t=[1,0,0,0,1,0,0,0,1],!lr(t,$n,er,tr,or))?!1:(sr.crossVectors(nr,rr),t=[sr.x,sr.y,sr.z],lr(t,$n,er,tr,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new G,new G,new G,new G,new G,new G,new G,new G],Zn=new G,Qn=new Yn,$n=new G,er=new G,tr=new G,nr=new G,rr=new G,ir=new G,ar=new G,or=new G,sr=new G,cr=new G;function lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cr.fromArray(e,a);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),s=t.dot(cr),c=n.dot(cr),l=r.dot(cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ur=new G,dr=new W,fr=0,pr=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix4(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyNormalMatrix(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.transformDirection(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.round(e*t)}},mr=class extends pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hr=class extends pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},gr=new Yn,_r=new G,vr=new G,yr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_r,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(vr)),this.expandByPoint(_r.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=0,xr=new Xt,Sr=new wn,Cr=new G,wr=new Yn,Tr=new Yn,Er=new G,Dr=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?hr:mr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xr.makeRotationFromQuaternion(e),this.applyMatrix4(xr),this}rotateX(e){return xr.makeRotationX(e),this.applyMatrix4(xr),this}rotateY(e){return xr.makeRotationY(e),this.applyMatrix4(xr),this}rotateZ(e){return xr.makeRotationZ(e),this.applyMatrix4(xr),this}translate(e,t,n){return xr.makeTranslation(e,t,n),this.applyMatrix4(xr),this}scale(e,t,n){return xr.makeScale(e,t,n),this.applyMatrix4(xr),this}lookAt(e){return Sr.lookAt(e),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,wr.min),this.boundingBox.expandByPoint(Er),Er.addVectors(this.boundingBox.max,wr.max),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(wr.min),this.boundingBox.expandByPoint(wr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(wr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(wr.min,Tr.min),wr.expandByPoint(Er),Er.addVectors(wr.max,Tr.max),wr.expandByPoint(Er)):(wr.expandByPoint(Tr.min),wr.expandByPoint(Tr.max))}wr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Er.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Er));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Er.fromBufferAttribute(a,t),o&&(Cr.fromBufferAttribute(e,t),Er.add(Cr)),r=Math.max(r,n.distanceToSquared(Er))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Er.fromBufferAttribute(e,t),Er.normalize(),e.setXYZ(t,Er.x,Er.y,Er.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Or=new G,kr=new G,Ar=new K,jr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Or.subVectors(n,t).cross(kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Or),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ar.getNormalMatrix(e),r=this.coplanarPoint(Or).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mr=0,Nr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Pr=new G,Fr=new G,Ir=new G,Lr=new G,Rr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pr.copy(this.origin).addScaledVector(this.direction,t),Pr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fr.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Fr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ir),o=Lr.dot(this.direction),s=-Lr.dot(Ir),c=Lr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fr).addScaledVector(Ir,d),f}intersectSphere(e,t){if(e.radius<0)return null;Pr.subVectors(e.center,this.origin);let n=Pr.dot(this.direction),r=Pr.dot(Pr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*te,R=ee*ie-L*re,oe=te*L-ne*ee;if(r){if(ae<0||R<0||oe<0)return null}else if((ae<0||R<0||oe<0)&&(ae>0||R>0||oe>0))return null;let se=ae+R+oe;if(se===0)return null;let ce=I*(ae*D+R*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zr=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Br=new Xt,Vr=new Rr,Hr=new yr,Ur=new G,Wr=new G,Gr=new G,Kr=new G,qr=new G,Jr=new G,Yr=new G,Xr=new G,Y=class extends wn{constructor(e=new Dr,t=new zr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Jr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(qr.fromBufferAttribute(s,e),a?Jr.addScaledVector(qr,r):Jr.addScaledVector(qr.sub(t),r))}t.add(Jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Vr.copy(e.ray).recast(e.near),Hr.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Hr,Ur)===null||Vr.origin.distanceToSquared(Ur)>(e.far-e.near)**2)||(Br.copy(i).invert(),Vr.copy(e.ray).applyMatrix4(Br),(n.boundingBox===null||Vr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Qr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Qr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Qr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Qr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Zr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Xr.copy(s),Xr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Xr);return l<n.near||l>n.far?null:{distance:l,point:Xr.clone(),object:e}}function Qr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Wr),e.getVertexPosition(c,Gr),e.getVertexPosition(l,Kr);let u=Zr(e,t,n,r,Wr,Gr,Kr,Yr);if(u){let e=new G;Jn.getBarycoord(Yr,Wr,Gr,Kr,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Jn.getNormal(Wr,Gr,Kr,t.normal),u.face=t,u.barycoord=e}return u}var $r=class extends Wt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ei=class extends pr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ti=new Xt,ni=new Xt,ri=[],ii=new Yn,ai=new Xt,oi=new Y,si=new yr,ci=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ai)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ti),ii.copy(e.boundingBox).applyMatrix4(ti),this.boundingBox.union(ii)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ti),si.copy(e.boundingSphere).applyMatrix4(ti),this.boundingSphere.union(si)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oi.geometry=this.geometry,oi.material=this.material,oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),si.copy(this.boundingSphere),si.applyMatrix4(n),e.ray.intersectsSphere(si)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ti),ni.multiplyMatrices(n,ti),oi.matrixWorld=ni,oi.raycast(e,ri);for(let e=0,n=ri.length;e<n;e++){let n=ri[e];n.instanceId=i,n.object=this,t.push(n)}ri.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},li=new yr,ui=new W(.5,.5),di=new G,fi=class{constructor(e=new jr,t=new jr,n=new jr,r=new jr,i=new jr,a=new jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476+ui.distanceTo(e.center),li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(di.x=r.normal.x>0?e.max.x:e.min.x,di.y=r.normal.y>0?e.max.y:e.min.y,di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pi=new Xt,mi=class e{constructor(){this.coordinateSystem=Ve,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fi),n[e].setFromProjectionMatrix(pi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hi=class extends Nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gi=new G,_i=new G,vi=new Xt,yi=new Rr,bi=new yr,xi=new G,Si=new G,Ci=class extends wn{constructor(e=new Dr,t=new hi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gi.fromBufferAttribute(t,e-1),_i.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gi.distanceTo(_i);e.setAttribute(`lineDistance`,new J(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bi.copy(n.boundingSphere),bi.applyMatrix4(r),bi.radius+=i,e.ray.intersectsSphere(bi)===!1)return;vi.copy(r).invert(),yi.copy(e.ray).applyMatrix4(vi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wi(this,e,yi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wi(this,e,yi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wi(this,e,yi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wi(this,e,yi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gi.fromBufferAttribute(s,i),_i.fromBufferAttribute(s,a),n.distanceSqToSegment(gi,_i,xi,Si)>r)return;xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xi);if(!(c<t.near||c>t.far))return{distance:c,point:Si.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ti=new G,Ei=new G,Di=class extends Ci{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ti.fromBufferAttribute(t,e),Ei.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ti.distanceTo(Ei);e.setAttribute(`lineDistance`,new J(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Oi=class extends Nr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ki=new Xt,Ai=new Rr,ji=new yr,Mi=new G,Ni=class extends wn{constructor(e=new Dr,t=new Oi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(r),ji.radius+=i,e.ray.intersectsSphere(ji)===!1)return;ki.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Mi.fromBufferAttribute(l,n),Pi(Mi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Mi.fromBufferAttribute(l,a),Pi(Mi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Pi(e,t,n,r,i,a,o){let s=Ai.distanceSqToPoint(e);if(s<n){let n=new G;Ai.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class extends Wt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ii=class extends Wt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends Wt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ri=class extends Li{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zi=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class e extends Dr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bi=class e extends Dr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vi=class e extends Dr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class e extends Dr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class e extends Hi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Xt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(it(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(it(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gi=class extends Wi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ki=class extends Gi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function qi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ji=new G,Yi=new G,Xi=new qi,Zi=new qi,Qi=new qi,$i=class extends Wi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Yi.subVectors(r[0],r[1]).add(r[0]),c=Yi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ji.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ji),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Xi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Zi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Xi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Zi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Xi.calc(s),Zi.calc(s),Qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ea(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ta(e,t){let n=1-e;return n*n*t}function na(e,t){return 2*(1-e)*e*t}function ra(e,t){return e*e*t}function ia(e,t,n,r){return ta(e,t)+na(e,n)+ra(e,r)}function aa(e,t){let n=1-e;return n*n*n*t}function oa(e,t){let n=1-e;return 3*n*n*e*t}function sa(e,t){return 3*(1-e)*e*e*t}function ca(e,t){return e*e*e*t}function la(e,t,n,r,i){return aa(e,t)+oa(e,n)+sa(e,r)+ca(e,i)}var ua=class extends Wi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Wi{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y),la(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Wi{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Wi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Wi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y),ia(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ea(o,s.x,c.x,l.x,u.x),ea(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:Ki,CatmullRomCurve3:$i,CubicBezierCurve:ua,CubicBezierCurve3:da,EllipseCurve:Gi,LineCurve:fa,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ha,SplineCurve:ga}),va=class extends Wi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _a[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ya=class extends va{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ma(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ua(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ga([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Gi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ba=class extends ya{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ya().fromJSON(n))}return this}};function xa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ka(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wa(a,o,n,s,c,l,0),o}function Sa(e,t,n,r,i){let a;if(i===$a(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Xa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Xa(i/r|0,e[i],e[i+1],a);return a&&Ha(a,a.next)&&(Za(a),a=a.next),a}function Ca(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ha(n,n.next)||Va(n.prev,n,n.next)===0)){if(Za(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Pa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ea(e,r,i,a):Ta(e))t.push(c.i,e.i,l.i),Za(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Da(Ca(e),t),wa(e,t,n,r,i,a,2)):o===2&&Oa(e,t,n,r,i,a):wa(Ca(e),t,n,r,i,a,1);break}}}function Ta(e){let t=e.prev,n=e,r=e.next;if(Va(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&za(i,s,a,c,o,l,m.x,m.y)&&Va(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ea(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Va(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ia(p,m,t,n,r),v=Ia(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&za(s,u,c,d,l,f,y.x,y.y)&&Va(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&za(s,u,c,d,l,f,b.x,b.y)&&Va(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&za(s,u,c,d,l,f,y.x,y.y)&&Va(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&za(s,u,c,d,l,f,b.x,b.y)&&Va(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Da(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ha(r,i)&&Ua(r,n,n.next,i)&&qa(r,i)&&qa(i,r)&&(t.push(r.i,n.i,i.i),Za(n),Za(n.next),n=e=i),n=n.next}while(n!==e);return Ca(n)}function Oa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ba(o,e)){let s=Ya(o,e);o=Ca(o,o.next),s=Ca(s,s.next),wa(o,t,n,r,i,a,0),wa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ka(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(La(o))}i.sort(Aa);for(let e=0;e<i.length;e++)n=ja(i[e],n);return n}function Aa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ja(e,t){let n=Ma(e,t);if(!n)return t;let r=Ya(n,e);return Ca(r,r.next),Ca(n,n.next)}function Ma(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ha(e,n))return n;do{if(Ha(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ra(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);qa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Na(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Na(e,t){return Va(e.prev,e,t.prev)<0&&Va(t.next,e,e.next)<0}function Pa(e,t,n,r){let i=e;do i.z===0&&(i.z=Ia(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Fa(i)}function Fa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ia(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function La(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ra(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ra(e,t,n,r,i,a,o,s)}function Ba(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ka(e,t)&&(qa(e,t)&&qa(t,e)&&Ja(e,t)&&(Va(e.prev,e,t.prev)||Va(e,t.prev,t))||Ha(e,t)&&Va(e.prev,e,e.next)>0&&Va(t.prev,t,t.next)>0)}function Va(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ha(e,t){return e.x===t.x&&e.y===t.y}function Ua(e,t,n,r){let i=Ga(Va(e,t,n)),a=Ga(Va(e,t,r)),o=Ga(Va(n,r,e)),s=Ga(Va(n,r,t));return!!(i!==a&&o!==s||i===0&&Wa(e,n,t)||a===0&&Wa(e,r,t)||o===0&&Wa(n,e,r)||s===0&&Wa(n,t,r))}function Wa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ga(e){return e>0?1:e<0?-1:0}function Ka(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ua(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function qa(e,t){return Va(e.prev,e,e.next)<0?Va(e,t,e.next)>=0&&Va(e,e.prev,t)>=0:Va(e,t,e.prev)<0||Va(e,e.next,t)<0}function Ja(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ya(e,t){let n=Qa(e.i,e.x,e.y),r=Qa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Xa(e,t,n,r){let i=Qa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Za(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $a(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var eo=class{static triangulate(e,t,n=2){return xa(e,t,n)}},to=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];no(e),ro(n,e);let a=e.length;t.forEach(no);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ro(n,t[e]);let o=eo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function no(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ro(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var io=class e extends Dr{constructor(e=new ba([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ao:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!to.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];to.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=to.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=to.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}L(),te();function L(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ae(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return oo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _a[i.type]().fromJSON(i)),new e(r,t.options)}},ao={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function oo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var so=class e extends Dr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},co=class e extends Dr{constructor(e=new ba([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;to.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];to.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=to.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return lo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function lo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var uo=class e extends Dr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fo=class e extends Dr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function po(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ho(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ho(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mo(e){let t={};for(let n=0;n<e.length;n++){let r=po(e[n]);for(let e in r)t[e]=r[e]}return t}function ho(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function go(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _o(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pt.workingColorSpace}var vo={clone:po,merge:mo},yo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xo=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yo,this.fragmentShader=bo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=go(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Gt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends xo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Z=class extends Nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Co=class extends Z{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ye(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ye(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wo=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Do(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ko=class extends Oo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ao=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},jo=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Oo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fo(n,t,g,y,r);i[p]=No(x,o,_,b,m)}return i}};function No(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Po(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=No(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Po(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Io=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Do(e.settings)&&(n.settings={inTangents:Eo(e.settings.inTangents,Array),outTangents:Eo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Do(this.settings)&&(Lo(this.settings.inTangents,e),Lo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Do(this.settings)&&(Ro(this.settings.inTangents,e),Ro(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Do(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Lo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ro(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Io.prototype.ValueTypeName=``,Io.prototype.TimeBufferType=Float32Array,Io.prototype.ValueBufferType=Float32Array,Io.prototype.DefaultInterpolation=Ae;var zo=class extends Io{constructor(e,t,n){super(e,t,n)}};zo.prototype.ValueTypeName=`bool`,zo.prototype.ValueBufferType=Array,zo.prototype.DefaultInterpolation=ke,zo.prototype.InterpolantFactoryMethodLinear=void 0,zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`color`;var Vo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Vo.prototype.ValueTypeName=`number`;var Ho=class extends Oo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Uo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName=`quaternion`,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Io{constructor(e,t,n){super(e,t,n)}};Wo.prototype.ValueTypeName=`string`,Wo.prototype.ValueBufferType=Array,Wo.prototype.DefaultInterpolation=ke,Wo.prototype.InterpolantFactoryMethodLinear=void 0,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`vector`;var Ko=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jo=new Xt,Yo=new G,Xo=new G,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yo),Xo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new G,$o=new Dt,es=new G,ts=class extends wn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new G,rs=new W,is=new W,as=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,rs,is),t.subVectors(is,rs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=class extends Zo{constructor(){super(new as(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends Ko{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new os}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends ts{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ls=class extends Zo{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new ls}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ds=-90,fs=1,ps=class extends wn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new as(ds,fs,e,t);r.layers=this.layers,this.add(r);let i=new as(ds,fs,e,t);i.layers=this.layers,this.add(i);let a=new as(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new as(ds,fs,e,t);o.layers=this.layers,this.add(o);let s=new as(ds,fs,e,t);s.layers=this.layers,this.add(s);let c=new as(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ms=class extends as{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gs(){this._document.hidden===!1&&this.reset()}var _s=`\\[\\]\\.:\\/`,vs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ys=`[^\\[\\]\\.:\\/]`,bs=`[^`+_s.replace(`\\.`,``)+`]`,xs=`((?:WC+[\\/:])*)`.replace(`WC`,ys),Ss=`(WCOD+)?`.replace(`WCOD`,bs),Cs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ys),ws=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ys),Ts=RegExp(`^`+xs+Ss+Cs+ws+`$`),Es=[`material`,`materials`,`bones`,`map`],Ds=class{constructor(e,t,n){let r=n||Os.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Os=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vs,``)}static parseTrackName(e){let t=Ts.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Es.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Os.Composite=Ds,Os.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Os.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Os.prototype.GetterByBindingType=[Os.prototype._getValue_direct,Os.prototype._getValue_array,Os.prototype._getValue_arrayElement,Os.prototype._getValue_toArray],Os.prototype.SetterByBindingTypeAndVersioning=[[Os.prototype._setValue_direct,Os.prototype._setValue_direct_setNeedsUpdate,Os.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_array,Os.prototype._setValue_array_setNeedsUpdate,Os.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_arrayElement,Os.prototype._setValue_arrayElement_setNeedsUpdate,Os.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_fromArray,Os.prototype._setValue_fromArray_setNeedsUpdate,Os.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ks=new Xt,As=class{constructor(e,t,n=0,r=1/0){this.ray=new Rr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ks.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ks),this}intersectObject(e,t=!0,n=[]){return Ms(e,this,n,t),n.sort(js),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ms(e[r],this,n,t);return n.sort(js),n}};function js(e,t){return e.distance-t.distance}function Ms(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ms(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ns(e,t,n,r){let i=Ps(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case te:return Math.max(e,16)*Math.max(t,8)/4;case I:case L:return Math.max(e,8)*Math.max(t,8)/2;case ne:case re:case ae:case R:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ps(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Fs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Is(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ls={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Rs={basic:{uniforms:mo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Ls.meshbasic_vert,fragmentShader:Ls.meshbasic_frag},lambert:{uniforms:mo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Ls.meshlambert_vert,fragmentShader:Ls.meshlambert_frag},phong:{uniforms:mo([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ls.meshphong_vert,fragmentShader:Ls.meshphong_frag},standard:{uniforms:mo([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ls.meshphysical_vert,fragmentShader:Ls.meshphysical_frag},toon:{uniforms:mo([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new q(0)}}]),vertexShader:Ls.meshtoon_vert,fragmentShader:Ls.meshtoon_frag},matcap:{uniforms:mo([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Ls.meshmatcap_vert,fragmentShader:Ls.meshmatcap_frag},points:{uniforms:mo([Q.points,Q.fog]),vertexShader:Ls.points_vert,fragmentShader:Ls.points_frag},dashed:{uniforms:mo([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ls.linedashed_vert,fragmentShader:Ls.linedashed_frag},depth:{uniforms:mo([Q.common,Q.displacementmap]),vertexShader:Ls.depth_vert,fragmentShader:Ls.depth_frag},normal:{uniforms:mo([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Ls.meshnormal_vert,fragmentShader:Ls.meshnormal_frag},sprite:{uniforms:mo([Q.sprite,Q.fog]),vertexShader:Ls.sprite_vert,fragmentShader:Ls.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ls.background_vert,fragmentShader:Ls.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Ls.backgroundCube_vert,fragmentShader:Ls.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ls.cube_vert,fragmentShader:Ls.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ls.equirect_vert,fragmentShader:Ls.equirect_frag},distance:{uniforms:mo([Q.common,Q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ls.distance_vert,fragmentShader:Ls.distance_frag},shadow:{uniforms:mo([Q.lights,Q.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Ls.shadow_vert,fragmentShader:Ls.shadow_frag}};Rs.physical={uniforms:mo([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Ls.meshphysical_vert,fragmentShader:Ls.meshphysical_frag};var zs={r:0,b:0,g:0},Bs=new Xt,Vs=new K;Vs.set(-1,0,0,0,1,0,0,0,1);function Hs(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new X(1,1,1),new xo({name:`BackgroundCubeMaterial`,uniforms:po(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vs),l.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new so(2,2),new xo({name:`BackgroundMaterial`,uniforms:po(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(zs,_o(e)),n.buffers.color.setClear(zs.r,zs.g,zs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Us(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ws(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Gs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ks(e){let t=this,n=null,r=0,i=!1,a=!1,o=new jr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var qs=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new X(5,5,5),i=new xo({name:`CubemapFromEquirect`,uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ps(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Js=256,Ys=3,Xs=20,Zs=256,Qs=16,$s=3,ec=new G,tc=new q,nc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ps(1,10,null),this._boxMesh=new Y(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ec}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tc));let h=new ps(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Js,xt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Js:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-Ys;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ac(),this._integrationMaterial=oc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Qs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-$s)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Zs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function rc(e,t,n){return new qs(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:V,depthBuffer:n})}function ic(e,t,n){return new xo({name:e,uniforms:t,vertexShader:Ls.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ac(){return ic(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zs}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oc(){return ic(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sc(){return ic(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xs}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cc(){return ic(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lc(){return ic(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new qs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new nc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new nc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function dc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?hr:mr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function pc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function hc(e,t,n){let r=new WeakMap,i=new Gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Jt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function gc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var _c={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vc(e,t,n,r,i,a){let o=new qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Dr;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new cs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Li(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Pt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_c[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yc=new Wt,bc=new Li(1,1),xc=new Ri(1),Sc=new Jt,Cc=new Yt,wc=new Fi,Tc=[],Ec=[],Dc=new Float32Array(16),Oc=new Float32Array(9),kc=new Float32Array(4);function Ac(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tc[i];if(a===void 0&&(a=new Float32Array(i),Tc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function jc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Mc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Nc(e,t){let n=Ec[t];n===void 0&&(n=new Int32Array(t),Ec[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2fv(this.addr,t),Mc(n,t)}}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(jc(n,t))return;e.uniform3fv(this.addr,t),Mc(n,t)}}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4fv(this.addr,t),Mc(n,t)}}function Rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;kc.set(r),e.uniformMatrix2fv(this.addr,!1,kc),Mc(n,r)}}function zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;Oc.set(r),e.uniformMatrix3fv(this.addr,!1,Oc),Mc(n,r)}}function Bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;Dc.set(r),e.uniformMatrix4fv(this.addr,!1,Dc),Mc(n,r)}}function Vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2iv(this.addr,t),Mc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jc(n,t))return;e.uniform3iv(this.addr,t),Mc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4iv(this.addr,t),Mc(n,t)}}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2uiv(this.addr,t),Mc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jc(n,t))return;e.uniform3uiv(this.addr,t),Mc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4uiv(this.addr,t),Mc(n,t)}}function Yc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Yc(bc):yc,n.setTexture2D(t||a,i)}function Zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cc,i)}function Qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Yc(xc):wc,n.setTextureCube(t||a,i)}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sc,i)}function el(e){switch(e){case 5126:return Pc;case 35664:return Fc;case 35665:return Ic;case 35666:return Lc;case 35674:return Rc;case 35675:return zc;case 35676:return Bc;case 5124:case 35670:return Vc;case 35667:case 35671:return Hc;case 35668:case 35672:return Uc;case 35669:case 35673:return Wc;case 5125:return Gc;case 36294:return Kc;case 36295:return qc;case 36296:return Jc;case 35678:case 36198:case 36298:case 36306:case 35682:return Xc;case 35679:case 36299:case 36307:return Zc;case 35680:case 36300:case 36308:case 36293:return Qc;case 36289:case 36303:case 36311:case 36292:return $c}}function tl(e,t){e.uniform1fv(this.addr,t)}function nl(e,t){let n=Ac(t,this.size,2);e.uniform2fv(this.addr,n)}function rl(e,t){let n=Ac(t,this.size,3);e.uniform3fv(this.addr,n)}function il(e,t){let n=Ac(t,this.size,4);e.uniform4fv(this.addr,n)}function al(e,t){let n=Ac(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ol(e,t){let n=Ac(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sl(e,t){let n=Ac(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cl(e,t){e.uniform1iv(this.addr,t)}function ll(e,t){e.uniform2iv(this.addr,t)}function ul(e,t){e.uniform3iv(this.addr,t)}function dl(e,t){e.uniform4iv(this.addr,t)}function fl(e,t){e.uniform1uiv(this.addr,t)}function pl(e,t){e.uniform2uiv(this.addr,t)}function ml(e,t){e.uniform3uiv(this.addr,t)}function hl(e,t){e.uniform4uiv(this.addr,t)}function gl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Yc(bc):yc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _l(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cc,a[e])}function vl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Yc(xc):wc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sc,a[e])}function bl(e){switch(e){case 5126:return tl;case 35664:return nl;case 35665:return rl;case 35666:return il;case 35674:return al;case 35675:return ol;case 35676:return sl;case 5124:case 35670:return cl;case 35667:case 35671:return ll;case 35668:case 35672:return ul;case 35669:case 35673:return dl;case 5125:return fl;case 36294:return pl;case 36295:return ml;case 36296:return hl;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return vl;case 36289:case 36303:case 36311:case 36292:return yl}}var xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=el(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bl(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Tl(e,t){e.seq.push(t),e.map[t.id]=t}function El(e,t,n){let r=e.name,i=r.length;for(wl.lastIndex=0;;){let a=wl.exec(r),o=wl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tl(n,l===void 0?new xl(s,e,t):new Sl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cl(s),Tl(n,e)),n=e}}}var Dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);El(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ol(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var kl=37297,Al=0;function jl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ml=new K;function Nl(e){Pt._getMatrix(Ml,Pt.workingColorSpace,e);let t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(Pt.getTransfer(e)){case Ie:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Pl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+jl(e.getShaderSource(t),r)}return i}function Fl(e,t){let n=Nl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Il={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ll(e,t){let n=Il[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Rl=new G;function zl(){return Pt.getLuminanceCoefficients(Rl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Rl.x.toFixed(4)}, ${Rl.y.toFixed(4)}, ${Rl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Bl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ul).join(`
`)}function Vl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Hl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ul(e){return e!==``}function Wl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kl=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(e){return e.replace(Kl,Jl)}function Jl(e,t){let n=Ls[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ql(n)}var Yl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(e){return e.replace(Yl,Zl)}function Zl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ql(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var $l={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function eu(e){return $l[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var tu={302:`ENVMAP_MODE_REFRACTION`};function nu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:tu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ru={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ru[e.combine]||`ENVMAP_BLENDING_NONE`}function au(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=eu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=nu(n),d=iu(n),f=Bl(n),p=Vl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ul).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ul).join(`
`),g.length>0&&(g+=`
`)):(h=[Ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ul).join(`
`),g=[Ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ls.tonemapping_pars_fragment,n.toneMapping===0?``:Ll(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ls.colorspace_pars_fragment,Fl(`linearToOutputTexel`,n.outputColorSpace),zl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ul).join(`
`)),o=ql(o),o=Wl(o,n),o=Gl(o,n),s=ql(s),s=Wl(s,n),s=Gl(s,n),o=Xl(o),s=Xl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ol(i,i.VERTEX_SHADER,v),x=Ol(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Pl(i,b,`vertex`),n=Pl(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Dl(i,m),w=Hl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,kl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Al++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ou=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=ou++,this.code=e,this.usedTimes=0}};function lu(e){return e===1030||e===37490||e===36285}function uu(e,t,n,r,i,a){let o=new cn,s=new su,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Rs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,Oe=me&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?B.length-1:null,envMapSize:ee?B[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&lu(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Pt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Rs[t];n=vo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new au(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function du(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function fu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||fu),r.length>1&&r.sort(t||pu),i.length>1&&i.sort(t||pu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function hu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new mu,e.set(t,[i])):n>=r.length?(i=new mu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function gu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function _u(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var vu=0;function yu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bu(e){let t=new gu,n=_u(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Xt,o=new Xt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(yu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=vu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function xu(e){let t=new bu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Su(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xu(e),t.set(n,[a])):r>=i.length?(a=new xu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wu=`uniform sampler2D shadow_pass;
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
}`,Tu=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Eu=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Du=new Xt,Ou=new G,ku=new G;function Au(e,t,n){let i=new fi,a=new W,s=new W,c=new Gt,l=new wo,u=new To,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new xo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Cu,fragmentShader:wu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Dr;y.setAttribute(`position`,new pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Y(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new qt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Li(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new qs(a.x),p.map.depthTexture=new Ri(a.x,m)):(p.map=new qt(a.x,a.y),p.map.depthTexture=new Li(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ou.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ou),ku.copy(e.position),ku.add(Tu[t]),e.up.copy(Eu[t]),e.lookAt(ku),e.updateMatrixWorld(),n.makeTranslation(-Ou.x,-Ou.y,-Ou.z),Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new qt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ju(e,t){function n(){let t=!1,n=new Gt,r=null,i=new Gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Gt().fromArray(L),re=new Gt().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),R(e.CULL_FACE),fe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function be(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function xe(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function B(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:V}}function Mu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):We(`canvas`)}function O(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ie:Pt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),I(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),I(e),ae(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ae(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&te(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let R=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=f.get(e);if(e.isVideoTexture&&Te(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let le={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ue={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},de={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function fe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,le[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,le[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,le[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ue[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=oe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ie(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=o+1&&s===c&&me(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ge(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=pe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Pt.getPrimaries(Pt.workingColorSpace),n=t.colorSpace===``?null:Pt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);fe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&he(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ns(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ns(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=De(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=De(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n){if(t.image.length!==6)return;let r=pe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Pt.getPrimaries(Pt.workingColorSpace),o=t.colorSpace===``?null:Pt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);fe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=De(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ce(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ye(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function be(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ce(t.depthTexture,0):se(t.depthTexture,0);let o=i.__webglTexture,s=Ce(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)be(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?be(t.__webglFramebuffer[0],e,0):be(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ye(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Pt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=se,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ce,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ve(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&xe(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,L),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&we(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ce(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ye(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),fe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),fe(o,r),ve(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ve(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&xe(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(we(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Se.length=0,Se.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Se.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function Nu(e,t){function n(n,r=``){let i,a=Pt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Pu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fu=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xo({vertexShader:Pu,fragmentShader:Fu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new so(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Iu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new W,k=null,A=null,j=new as;j.viewport=new Gt;let M=new as;M.viewport=new Gt;let N=[j,M],P=new ms,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getHandSpace()};function ee(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new qt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Li(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new qt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,P,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ie=null;function ae(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new as,o.layers.enable(n),o.viewport=new Gt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new zi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let R=new Fs;R.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Ru=new Xt,zu=new K;zu.set(-1,0,0,0,1,0,0,0,1);function Bu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_o(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ru.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(zu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Vu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Hu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Uu=null;function Wu(){return Uu===null&&(Uu=new $r(Hu,16,16,k,g),Uu.name=`DFG_LUT`,Uu.minFilter=o,Uu.magFilter=o,Uu.wrapS=t,Uu.wrapT=t,Uu.generateMipmaps=!1,Uu.needsUpdate=!0),Uu}var Gu=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=Fe;let ie=0,ae=0,R=null,oe=-1,se=null,ce=new Gt,le=new Gt,ue=null,de=new q(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Gt(0,0,pe,me),ye=new Gt(0,0,pe,me),be=!1,xe=new fi,Se=new mi,Ce=!1,we=!1,Te=new Xt,Ee=new G,De=new Gt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return R===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Ye,Ze,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),U(`WebGLRenderer: `+e.message),e}function it(){Me=new dc(z),Me.init(),tt=new Nu(z,Me),Ne=new Gs(z,Me,e,tt),B=new ju(z,Me),Ne.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),Pe=new mc(z),V=new du,Ie=new Mu(z,Me,B,V,Ne,tt,Pe),Le=new uc(I),Re=new Is(z),nt=new Us(z,Re),ze=new fc(z,Re,Pe,nt),Be=new gc(z,ze,Re,nt,Pe),Qe=new hc(z,Ne,Ie),Je=new Ks(V),He=new uu(I,Le,Me,Ne,nt,Je),Ue=new Bu(I,V),We=new hu,Ke=new Su(Me),Ze=new Hs(I,Le,B,Be,x,s),Ye=new Au(I,Be,Ne),rt=new Vu(z,Pe,Ne,B),$e=new Ws(z,Me,Pe),et=new pc(z,Me,Pe),Pe.programs=He.programs,I.capabilities=Ne,I.extensions=Me,I.properties=V,I.renderLists=We,I.shadowMap=Ye,I.state=B,I.info=Pe}S!==1009&&(F=new vc(S,t.width,t.height,o,r,i));let at=new Lu(I,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){at.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Ze.dispose(),We.dispose(),Ke.dispose(),Ie.dispose(),V.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),nt.dispose(),rt.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),ee=!0}function st(){qe(`WebGLRenderer: Context Restored.`),ee=!1;let e=Pe.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Pe.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),V.remove(e)}function dt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ce===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),M=Ke.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),Ce===!0&&Je.setGlobalState(this.clippingPlanes,t),L!==null&&Ye.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),M=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Fs;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;L!==null&&L.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=F!==null&&(R===null||n)&&F.begin(I,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,R),M=Ke.get(e,P.length),M.init(t),M.state.textureUnits=Ie.getTextureUnits(),P.push(M),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Ve,t.reversedDepth),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),k=We.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,I.sortObjects)}vt(e,t,0,I.sortObjects),k.finish(),L!==null&&L.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(ge,_e),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Ze.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Je.beginShadows();let i=M.state.shadowsArray;if(Ye.render(i,e,t),Ce===!0&&Je.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);ke&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),ke&&Ze.render(e),yt(k,e,t)}R!==null&&ae===0&&(Ie.updateMultisampleRenderTarget(R),Ie.updateRenderTargetMipmap(R)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),nt.resetDefaultState(),oe=-1,se=null,P.pop(),P.length>0?(M=P[P.length-1],Ie.setTextureUnits(M.state.textureUnits),Ce===!0&&Je.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,L!==null&&L.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Be.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Ce===!0&&Je.setGlobalState(I.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new qt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(de),fe=I.getClearAlpha(),fe<1&&I.setClearColor(0xffffff,.5),I.clear(),ke&&Ze.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Ce===!0&&Je.setGlobalState(I.clippingPlanes,r),xt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(de,fe),p!==void 0&&(r.viewport=p),I.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return W(e,s),d}else s.uniforms=He.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),W(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Dl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function W(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?I.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=M.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===oe;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==oe&&(oe=r.id,w=!0),C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Ie),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Ie),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Ie));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Wu()),w){if(E.setValue(z,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Ot(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,he,me,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Dl.upload(z,Et(v),O,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Dl.upload(z,Et(v),O,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),oe=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function K(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=K(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=K(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=R===null?null:V.get(R).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Xe(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ne),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,B.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}},Ku={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},qu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Ju=new cs(-1,1,1,-1,0,1),Yu=new class extends Dr{constructor(){super(),this.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new J([0,2,0,0,2,0],2))}},Xu=class{constructor(e){this._mesh=new Y(Yu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ju)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Zu=class extends qu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vo.clone(e.uniforms),this.material=new xo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Qu=class extends qu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},$u=class extends qu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ed=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zu(Ku),this.copyPass.material.blending=0,this.timer=new hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Qu!==void 0&&(r instanceof Qu?n=!0:r instanceof $u&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},td=class extends qu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},nd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},rd=class e extends qu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new qt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new qt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=nd;this.highPassUniforms=vo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vo.clone(Ku.uniforms),this.blendMaterial=new xo({uniforms:this.copyUniforms,vertexShader:Ku.vertexShader,fragmentShader:Ku.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new zr,this._fsQuad=new Xu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new xo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};rd.BlurDirectionX=new W(1,0),rd.BlurDirectionY=new W(0,1);var id={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ad=class extends qu{constructor(){super(),this.isOutputPass=!0,this.uniforms=vo.clone(id.uniforms),this.material=new So({name:id.name,uniforms:this.uniforms,vertexShader:id.vertexShader,fragmentShader:id.fragmentShader}),this._fsQuad=new Xu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function od(){let e=navigator.userAgent,t=/Android|iPhone|iPad|iPod|Mobile/i.test(e)||navigator.maxTouchPoints>1&&/Mac/.test(e),n=navigator.hardwareConcurrency||4;return t?n>=6?`medium`:`low`:n>=8?`ultra`:`high`}function sd(e){let t=window.devicePixelRatio||1;switch(e){case`low`:return{pixelRatio:Math.min(t,1.25),bloom:!1,msaa:0,shadows:!1,shadowSize:512,terrainStride:2,maxTexture:2048,anisotropy:4,buildingsFar:!1,screenHz:4};case`medium`:return{pixelRatio:Math.min(t,1.75),bloom:!0,msaa:2,shadows:!1,shadowSize:1024,terrainStride:1,maxTexture:2048,anisotropy:8,buildingsFar:!0,screenHz:6};case`high`:return{pixelRatio:Math.min(t,2),bloom:!0,msaa:4,shadows:!0,shadowSize:2048,terrainStride:1,maxTexture:4096,anisotropy:16,buildingsFar:!0,screenHz:10};default:return{pixelRatio:Math.min(t,2.5),bloom:!0,msaa:4,shadows:!0,shadowSize:4096,terrainStride:1,maxTexture:4096,anisotropy:16,buildingsFar:!0,screenHz:12}}}var cd=class{renderer;world=new Pn;cab=new Pn;worldCam;cabCam;composer=null;bloomPass=null;settings;quality;exposure=1;cabVisible=!0;cabPass=null;constructor(e,t){this.quality=t,this.settings=sd(t),this.renderer=new Gu({canvas:e,antialias:!this.settings.bloom&&this.settings.msaa>0,powerPreference:`high-performance`,stencil:!1,alpha:!1}),this.renderer.setPixelRatio(this.settings.pixelRatio),this.renderer.outputColorSpace=Fe,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=this.settings.shadows,this.renderer.shadowMap.type=1,this.renderer.autoClear=!1;let n=window.innerWidth/Math.max(1,window.innerHeight);this.worldCam=new as(60,n,2.5,7e5),this.cabCam=new as(60,n,.03,60),this.world.matrixWorldAutoUpdate=!0,this.setupComposer(),this.resize()}get maxAnisotropy(){return Math.min(this.settings.anisotropy,this.renderer.capabilities.getMaxAnisotropy())}setupComposer(){if(this.composer?.dispose(),this.composer=null,this.bloomPass=null,!this.settings.bloom)return;let e=this.renderer.getDrawingBufferSize(new W),t=new qt(Math.max(1,e.x),Math.max(1,e.y),{type:g,samples:this.settings.msaa}),n=new ed(this.renderer,t),r=new td(this.world,this.worldCam),i=new td(this.cab,this.cabCam);i.clear=!1,i.clearDepth=!0;let a=new rd(new W(e.x,e.y),.45,.5,1.6);n.addPass(r),n.addPass(i),this.cabPass=i,n.addPass(a),n.addPass(new ad),this.composer=n,this.bloomPass=a}setBloom(e,t){this.bloomPass&&(this.bloomPass.strength=e,this.bloomPass.threshold=t)}setFov(e){this.worldCam.fov=e,this.cabCam.fov=e,this.worldCam.updateProjectionMatrix(),this.cabCam.updateProjectionMatrix()}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1);let n=e/Math.max(1,t);for(let e of[this.worldCam,this.cabCam])e.aspect=n,e.updateProjectionMatrix();this.composer&&(this.composer.setPixelRatio(this.settings.pixelRatio),this.composer.setSize(e,t))}render(){if(this.renderer.toneMappingExposure=this.exposure,this.composer){this.cabPass&&(this.cabPass.enabled=this.cabVisible),this.composer.render();return}let e=this.renderer;e.setRenderTarget(null),e.clear(!0,!0,!0),e.render(this.world,this.worldCam),this.cabVisible&&(e.clearDepth(),e.render(this.cab,this.cabCam))}dispose(){this.composer?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}},ld={PHNL:`Honolulu`,PHOG:`Kahului`,PHLI:`Lihue`,PHTO:`Hilo`,PHMK:`Molokai`,KLAX:`Los Angeles`,KSFO:`San Francisco`,KSEA:`Seattle`,KPDX:`Portland`,KDEN:`Denver`,KPHX:`Phoenix`,KLAS:`Las Vegas`,KSLC:`Salt Lake City`,KDFW:`Dallas Fort Worth`,KORD:`Chicago O’Hare`,KJFK:`Kennedy`,KBOS:`Boston`,KSAN:`San Diego`,KSJC:`San Jose`,KOAK:`Oakland`,KSMF:`Sacramento`,KBOI:`Boise`,KGEG:`Spokane`,KMFR:`Medford`,KEUG:`Eugene`,KRDM:`Redmond`,KANC:`Anchorage`,PANC:`Anchorage`,KATL:`Atlanta`,KIAD:`Dulles`,KMSP:`Minneapolis`,KAUS:`Austin`,KONT:`Ontario`,KBUR:`Burbank`,KSNA:`John Wayne`,RJAA:`Tokyo Narita`,RKSI:`Seoul Incheon`,VHHH:`Hong Kong`,RCTP:`Taipei`,WSSS:`Singapore`,YSSY:`Sydney`,NZAA:`Auckland`,EGLL:`London Heathrow`,EDDF:`Frankfurt`,LFPG:`Paris de Gaulle`,CYVR:`Vancouver`,CYYC:`Calgary`,MMSD:`San Jose del Cabo`,MMUN:`Cancun`,KHIO:`Hillsboro`,KTTD:`Troutdale`,KAST:`Astoria`,PHJH:`Kapalua`,KCLT:`Charlotte`,KLGA:`LaGuardia`,KEWR:`Newark`,KDCA:`Washington National`,KPHL:`Philadelphia`,KMCO:`Orlando`,KFLL:`Fort Lauderdale`,KMIA:`Miami`,KTPA:`Tampa`,KBNA:`Nashville`,KMSY:`New Orleans`,KIAH:`Houston Intercontinental`,KDTW:`Detroit`,KMEM:`Memphis`,KIND:`Indianapolis`,KRDU:`Raleigh-Durham`,CYYZ:`Toronto`,CYUL:`Montreal`,EHAM:`Amsterdam`,EIDW:`Dublin`,LSZH:`Zurich`,LIRF:`Rome`,OMDB:`Dubai`,VABB:`Mumbai`,TJSJ:`San Juan`,MDPC:`Punta Cana`,KTTA:`Sanford`,KJNX:`Johnston County`,KIGX:`Chapel Hill`,KHRJ:`Harnett County`},ud={easy:{icao:`PHKO`,iata:`KOA`,difficulty:`easy`,hub:`Small hub`,name:`Ellison Onizuka Kona International`,shortName:`Kona`,city:`Kailua-Kona, Hawaiʻi`,blurb:`One 11,000 ft runway on the lava fields of the Kona coast. Interisland jets, mainland flights and general aviation under the slopes of Hualālai.`,facility:`Kona`,magVar:9,utcOffset:-10,towerHeightM:24,freqs:{atis:`127.4`,cd:`121.9`,gnd:`121.9`,twr:`120.3`,dep:`126.0`,app:`126.0`},depFacility:`Honolulu Center`,appFacility:`Honolulu Center`,arrRunways:[`17`],depRunways:[`17`],wind:{dir:200,kt:8},altimeter:30.02,atis:`K`,sky:`few clouds at 3,500, scattered 6,000`,tempC:28,dewC:19,sids:[{name:`radar vectors`,runways:[`17`,`35`],turnHdg:270,turnAltFt:600,climbFt:5e3,expectFl:220,climbVia:!1,dests:[`PHNL`,`PHOG`,`PHLI`,`PHMK`,`PHJH`]},{name:`radar vectors`,runways:[`17`,`35`],turnHdg:230,turnAltFt:800,climbFt:7e3,expectFl:350,climbVia:!1,dests:[`KLAX`,`KSFO`,`KSEA`,`KPDX`,`KDEN`,`KPHX`,`KLAS`,`KSAN`,`KSJC`,`KOAK`,`CYVR`]}],gates:[{name:`UPP`,bearing:345,distNm:28,altFt:8e3,weight:3,from:[`PHNL`,`PHOG`,`PHLI`,`PHJH`]},{name:`MUE`,bearing:18,distNm:30,altFt:1e4,weight:2,from:[`KLAX`,`KSFO`,`KSEA`,`KPDX`,`KOAK`,`KSJC`,`CYVR`,`KPHX`]},{name:`KOA`,bearing:300,distNm:24,altFt:6e3,weight:1,from:[`PHNL`,`PHMK`]}],arrivals:[{w:5,airline:`IHX`,types:[`B712`,`A21N`],dests:[`PHNL`,`PHOG`,`PHLI`],flightRange:[100,399]},{w:3,airline:`KMN`,types:[`B712`,`A320`],dests:[`PHNL`,`PHOG`],flightRange:[1200,1499]},{w:3,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KLAX`,`KSFO`,`KPHX`,`KOAK`,`KSJC`],flightRange:[600,899]},{w:2,airline:`CDA`,types:[`B738`,`A21N`],dests:[`KSEA`,`KPDX`,`CYVR`],flightRange:[800,899]},{w:1,airline:`BYL`,types:[`A21N`,`B752`],dests:[`KSFO`,`KDEN`],flightRange:[1500,1599]},{w:1,airline:`FWY`,types:[`B763`],dests:[`PHNL`],flightRange:[3100,3199]},{w:2,types:[`C172`,`BE20`],dests:[`PHTO`,`PHOG`,`PHMK`]}],departures:[{w:5,airline:`IHX`,types:[`B712`,`A21N`],dests:[`PHNL`,`PHOG`,`PHLI`],flightRange:[100,399]},{w:3,airline:`KMN`,types:[`B712`,`A320`],dests:[`PHNL`,`PHOG`],flightRange:[1200,1499]},{w:3,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KLAX`,`KSFO`,`KPHX`,`KOAK`,`KSJC`],flightRange:[600,899]},{w:2,airline:`CDA`,types:[`B738`,`A21N`],dests:[`KSEA`,`KPDX`,`CYVR`],flightRange:[800,899]},{w:1,airline:`BYL`,types:[`A21N`,`B752`],dests:[`KSFO`,`KDEN`],flightRange:[1500,1599]},{w:1,airline:`FWY`,types:[`B763`],dests:[`PHNL`],flightRange:[3100,3199]},{w:2,types:[`C172`,`BE20`],dests:[`PHTO`,`PHOG`,`PHMK`]}],rate:24,arrivalShare:.5,crewCount:2,defaultCrewPositions:[]},medium:{icao:`KRDU`,iata:`RDU`,difficulty:`medium`,hub:`Medium hub`,name:`Raleigh-Durham International`,shortName:`Raleigh-Durham`,city:`Raleigh-Durham, North Carolina`,blurb:`Widely spaced parallel runways cut into the pine forests of the Research Triangle. Mainline and regional jets, transatlantic heavies and a steady stream of general aviation.`,facility:`Raleigh-Durham`,magVar:-9,utcOffset:-5,towerHeightM:44,freqs:{atis:`123.8`,cd:`120.1`,gnd:`121.7`,twr:`119.3`,dep:`125.3`,app:`124.8`},depFacility:`Raleigh Departure`,appFacility:`Raleigh Approach`,arrRunways:[`23R`,`23L`],depRunways:[`23L`,`23R`],wind:{dir:220,kt:9},altimeter:30.08,atis:`D`,sky:`few clouds at 4,000, scattered 25,000`,tempC:14,dewC:6,sids:[{name:`radar vectors`,runways:[`23L`,`23R`,`5L`,`5R`],turnHdg:200,turnAltFt:1e3,climbFt:4e3,expectFl:330,climbVia:!1,dests:[`KATL`,`KMCO`,`KFLL`,`KMIA`,`KTPA`,`KCLT`,`KDFW`,`KIAH`,`KMSY`,`KBNA`]},{name:`radar vectors`,runways:[`23L`,`23R`,`5L`,`5R`],turnHdg:260,turnAltFt:1e3,climbFt:4e3,expectFl:350,climbVia:!1,dests:[`KORD`,`KDEN`,`KLAX`,`KSFO`,`KSEA`,`KPHX`,`KLAS`,`KDTW`,`KMSP`,`KSLC`,`CYYZ`]},{name:`radar vectors`,runways:[`23L`,`23R`,`5L`,`5R`],turnHdg:280,turnAltFt:1500,climbFt:4e3,expectFl:340,climbVia:!1,dests:[`KJFK`,`KLGA`,`KEWR`,`KBOS`,`KDCA`,`KIAD`,`KPHL`,`EGLL`,`LFPG`,`EDDF`]}],gates:[{name:`DUWON`,bearing:260,distNm:30,altFt:1e4,weight:3,from:[`KATL`,`KDFW`,`KIAH`,`KBNA`,`KMSY`,`KORD`,`KDEN`,`KLAX`,`KSFO`,`KSEA`,`KPHX`,`KLAS`,`KSLC`,`KMSP`,`KDTW`]},{name:`FSHER`,bearing:185,distNm:30,altFt:9e3,weight:2,from:[`KMCO`,`KFLL`,`KMIA`,`KTPA`,`KCLT`]},{name:`TYI`,bearing:35,distNm:32,altFt:11e3,weight:3,from:[`KJFK`,`KLGA`,`KEWR`,`KBOS`,`KDCA`,`KIAD`,`KPHL`,`CYYZ`,`EGLL`,`LFPG`,`EDDF`]}],arrivals:[{w:6,airline:`PCR`,types:[`A320`,`B738`,`A21N`],dests:[`KATL`,`KDFW`,`KCLT`,`KORD`,`KMSP`,`KDTW`,`KLGA`,`KBOS`],flightRange:[400,2499]},{w:4,airline:`SMX`,types:[`E175`,`DH8D`],dests:[`KCLT`,`KIAD`,`KLGA`,`KJFK`,`KPHL`,`KDCA`,`KBNA`],flightRange:[4e3,4999]},{w:4,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KMCO`,`KFLL`,`KTPA`,`KBNA`,`KDEN`,`KMSY`,`KIAH`],flightRange:[1e3,1999]},{w:2,airline:`BYL`,types:[`A320`,`B738`],dests:[`KEWR`,`KSFO`,`KDEN`,`KLAX`],flightRange:[300,699]},{w:1,airline:`NSX`,types:[`A359`,`B789`],dests:[`EGLL`,`LFPG`,`EDDF`],flightRange:[70,79]},{w:1,airline:`FWY`,types:[`B763`],dests:[`KMEM`,`KIND`],flightRange:[6100,6199]},{w:2,types:[`BE20`,`C172`],dests:[`KTTA`,`KJNX`,`KIGX`,`KHRJ`]}],departures:[{w:6,airline:`PCR`,types:[`A320`,`B738`,`A21N`],dests:[`KATL`,`KDFW`,`KCLT`,`KORD`,`KMSP`,`KDTW`,`KLGA`,`KBOS`],flightRange:[400,2499]},{w:4,airline:`SMX`,types:[`E175`,`DH8D`],dests:[`KCLT`,`KIAD`,`KLGA`,`KJFK`,`KPHL`,`KDCA`,`KBNA`],flightRange:[4e3,4999]},{w:4,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KMCO`,`KFLL`,`KTPA`,`KBNA`,`KDEN`,`KMSY`,`KIAH`],flightRange:[1e3,1999]},{w:2,airline:`BYL`,types:[`A320`,`B738`],dests:[`KEWR`,`KSFO`,`KDEN`,`KLAX`],flightRange:[300,699]},{w:1,airline:`NSX`,types:[`A359`,`B789`],dests:[`EGLL`,`LFPG`,`EDDF`],flightRange:[70,79]},{w:1,airline:`FWY`,types:[`B763`],dests:[`KMEM`,`KIND`],flightRange:[6100,6199]},{w:2,types:[`BE20`,`C172`],dests:[`KTTA`,`KJNX`,`KIGX`,`KHRJ`]}],rate:34,arrivalShare:.5,crewCount:3,defaultCrewPositions:[]},hard:{icao:`KEWR`,iata:`EWR`,difficulty:`hard`,hub:`Large hub`,name:`Newark Liberty International`,shortName:`Newark`,city:`Newark, New Jersey`,blurb:`Closely spaced parallels squeezed between the Turnpike and Newark Bay, Manhattan on the horizon. Land 22L, depart 22R, and cross nearly every arrival over the departure runway between take-off rolls.`,facility:`Newark`,magVar:-13,utcOffset:-5,towerHeightM:78,freqs:{atis:`115.7`,cd:`118.85`,gnd:`121.8`,twr:`118.3`,dep:`119.2`,app:`128.55`},depFacility:`New York Departure`,appFacility:`New York Approach`,arrRunways:[`22L`],depRunways:[`22R`],wind:{dir:260,kt:14,gust:22},altimeter:29.92,atis:`V`,sky:`few clouds at 3,500, broken 9,000`,tempC:6,dewC:-2,sids:[{name:`NEWARK FIVE`,runways:[`22R`,`22L`,`4L`,`4R`,`29`,`11`],turnHdg:190,turnAltFt:600,climbFt:2500,expectFl:280,climbVia:!1,dests:[`KATL`,`KMCO`,`KFLL`,`KMIA`,`KTPA`,`KCLT`,`KRDU`,`KIAH`,`KDFW`,`KMSY`,`TJSJ`,`MMUN`,`MDPC`],transition:`WHITE`},{name:`NEWARK FIVE`,runways:[`22R`,`22L`,`4L`,`4R`,`29`,`11`],turnHdg:240,turnAltFt:600,climbFt:2500,expectFl:330,climbVia:!1,dests:[`KORD`,`KDEN`,`KSFO`,`KLAX`,`KSEA`,`KLAS`,`KPHX`,`KSLC`,`KMSP`,`KDTW`,`KBNA`,`KAUS`,`KSAN`,`RJAA`,`VHHH`],transition:`ELIOT`},{name:`NEWARK FIVE`,runways:[`22R`,`22L`,`4L`,`4R`,`29`,`11`],turnHdg:260,turnAltFt:600,climbFt:2500,expectFl:350,climbVia:!1,dests:[`KBOS`,`CYYZ`,`CYUL`,`EGLL`,`EDDF`,`LFPG`,`EHAM`,`EIDW`,`LSZH`,`LIRF`,`OMDB`,`VABB`],transition:`COATE`}],gates:[{name:`PHLBO`,bearing:225,distNm:30,altFt:11e3,weight:3,from:[`KATL`,`KMCO`,`KFLL`,`KMIA`,`KTPA`,`KCLT`,`KRDU`,`KIAH`,`KDFW`,`KMSY`,`TJSJ`,`MMUN`,`MDPC`]},{name:`FLOSI`,bearing:285,distNm:32,altFt:12e3,weight:4,from:[`KORD`,`KDEN`,`KSFO`,`KLAX`,`KSEA`,`KLAS`,`KPHX`,`KSLC`,`KMSP`,`KDTW`,`KBNA`,`KAUS`,`KSAN`,`CYYZ`,`RJAA`,`VHHH`]},{name:`MERIT`,bearing:45,distNm:30,altFt:11e3,weight:3,from:[`KBOS`,`CYUL`,`EGLL`,`EDDF`,`LFPG`,`EHAM`,`EIDW`,`LSZH`,`LIRF`,`OMDB`,`VABB`]}],arrivals:[{w:8,airline:`MRX`,types:[`A320`,`A21N`,`B738`,`B39M`,`B752`],dests:[`KORD`,`KDEN`,`KSFO`,`KLAX`,`KATL`,`KMCO`,`KFLL`,`KBOS`,`KIAH`,`KLAS`,`KSEA`,`TJSJ`,`MMUN`],flightRange:[200,2499]},{w:3,airline:`MRX`,types:[`B763`,`B77W`,`B789`],dests:[`EGLL`,`EDDF`,`LFPG`,`EHAM`,`EIDW`,`LSZH`,`RJAA`,`VHHH`,`VABB`],flightRange:[10,199]},{w:5,airline:`SMX`,types:[`E175`,`DH8D`],dests:[`KBOS`,`KDCA`,`KRDU`,`KCLT`,`KBNA`,`KDTW`,`CYYZ`,`CYUL`],flightRange:[3e3,4999]},{w:2,airline:`PCR`,types:[`A320`,`B738`],dests:[`KATL`,`KDFW`,`KDTW`,`KMSP`],flightRange:[400,999]},{w:2,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KMCO`,`KFLL`,`KTPA`,`KAUS`,`KBNA`],flightRange:[1e3,1999]},{w:1,airline:`NSX`,types:[`A359`],dests:[`EDDF`,`LSZH`,`EHAM`],flightRange:[400,409]},{w:1,airline:`OSX`,types:[`B77W`,`A359`],dests:[`VHHH`,`RJAA`,`OMDB`],flightRange:[30,39]},{w:2,airline:`FWY`,types:[`B763`,`B744`],dests:[`KMEM`,`KIND`,`PANC`,`KONT`],flightRange:[8100,8199]}],departures:[{w:8,airline:`MRX`,types:[`A320`,`A21N`,`B738`,`B39M`,`B752`],dests:[`KORD`,`KDEN`,`KSFO`,`KLAX`,`KATL`,`KMCO`,`KFLL`,`KBOS`,`KIAH`,`KLAS`,`KSEA`,`TJSJ`,`MMUN`],flightRange:[200,2499]},{w:3,airline:`MRX`,types:[`B763`,`B77W`,`B789`],dests:[`EGLL`,`EDDF`,`LFPG`,`EHAM`,`EIDW`,`LSZH`,`RJAA`,`VHHH`,`VABB`],flightRange:[10,199]},{w:5,airline:`SMX`,types:[`E175`,`DH8D`],dests:[`KBOS`,`KDCA`,`KRDU`,`KCLT`,`KBNA`,`KDTW`,`CYYZ`,`CYUL`],flightRange:[3e3,4999]},{w:2,airline:`PCR`,types:[`A320`,`B738`],dests:[`KATL`,`KDFW`,`KDTW`,`KMSP`],flightRange:[400,999]},{w:2,airline:`SWD`,types:[`B738`,`B39M`],dests:[`KMCO`,`KFLL`,`KTPA`,`KAUS`,`KBNA`],flightRange:[1e3,1999]},{w:1,airline:`NSX`,types:[`A359`],dests:[`EDDF`,`LSZH`,`EHAM`],flightRange:[400,409]},{w:1,airline:`OSX`,types:[`B77W`,`A359`],dests:[`VHHH`,`RJAA`,`OMDB`],flightRange:[30,39]},{w:2,airline:`FWY`,types:[`B763`,`B744`],dests:[`KMEM`,`KIND`,`PANC`,`KONT`],flightRange:[8100,8199]}],rate:50,arrivalShare:.5,crewCount:5,defaultCrewPositions:[`CD`]}},dd=()=>new URL(`./data/`,document.baseURI).toString();async function fd(e){let t=await fetch(e);if(!t.ok)throw Error(`Failed to load ${e} (${t.status})`);let{b64:n}=await t.json(),r=atob(n),i=new Uint8Array(r.length);for(let e=0;e<r.length;e++)i[e]=r.charCodeAt(e);return new Uint16Array(i.buffer)}async function pd(e,t){let n=await fetch(e);if(!n.ok)throw Error(`Failed to load ${e} (${n.status})`);let r=await n.blob();if(`createImageBitmap`in window)try{let e=await createImageBitmap(r);return e.width<=t?e:(e.close(),await createImageBitmap(r,{resizeWidth:t,resizeHeight:t,resizeQuality:`high`}))}catch{}let i=new Image;return i.decoding=`async`,i.src=URL.createObjectURL(r),await i.decode(),i}async function md(e,t,n){let r=`${dd()}${e}/`;n(.02,`Reading airport diagram`);let[i,a]=await Promise.all([fetch(`${r}osm.json`),fetch(`${r}terrain.json`)]);if(!i.ok||!a.ok)throw Error(`Airport data for ${e} is missing`);let o=await i.json(),s=await a.json(),c=[],l=s.patches.length,u=0,d=()=>{u++,n(.05+.85*u/(l*3),`Loading terrain and imagery`)};return await Promise.all(s.patches.map(async e=>{let[n,i,a]=await Promise.all([fd(`${r}height_${e.name}.json`).then(e=>(d(),e)),pd(`${r}ortho_${e.name}.jpg`,t).then(e=>(d(),e)),pd(`${r}water_${e.name}.png`,1024).then(e=>(d(),e))]),o=new Float32Array(n.length),s=e.hMax-e.hMin;for(let t=0;t<n.length;t++)o[t]=e.hMin+n[t]/65535*s;c.push({...e,heights:o,ortho:i,waterMask:a})})),c.sort((e,t)=>e.half-t.half),n(.92,`Building the airfield`),{osm:o,patches:c}}var hd=Math.PI/180,gd=1852,_d=.3048,vd=.514444,yd=_d/60,bd=(e,t,n)=>e<t?t:e>n?n:e,xd=(e,t,n)=>e+(t-e)*n,Sd=(e,t,n)=>{let r=bd((n-e)/(t-e),0,1);return r*r*(3-2*r)};function Cd(e){return e=(e+Math.PI)%(2*Math.PI),e<0&&(e+=2*Math.PI),e-Math.PI}function wd(e){return e%=2*Math.PI,e<0?e+2*Math.PI:e}function Td(e){return[Math.sin(e),-Math.cos(e)]}function Ed(e,t){return wd(Math.atan2(e,-t))}function Dd(e,t,n,r){let i=e-n,a=t-r;return i*i+a*a}function Od(e,t,n,r){return Math.sqrt(Dd(e,t,n,r))}function kd(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-9?((e-n)*o+(t-r)*s)/c:0;l=bd(l,0,1);let u=n+o*l,d=r+s*l;return{d:Math.hypot(e-u,t-d),t:l,cx:u,cz:d}}function Ad(e,t,n,r,i,a,o,s){let c=n-e,l=r-t,u=o-i,d=s-a,f=c*d-l*u;if(Math.abs(f)<1e-9)return null;let p=((i-e)*d-(a-t)*u)/f,m=((i-e)*l-(a-t)*c)/f;return p<0||p>1||m<0||m>1?null:{t:p,u:m,x:e+c*p,z:t+l*p}}function jd(e,t,n){let r=!1,i=n.length;for(let a=0,o=i-2;a<i;o=a,a+=2){let i=n[a],s=n[a+1],c=n[o],l=n[o+1];s>t!=l>t&&e<(c-i)*(t-s)/(l-s)+i&&(r=!r)}return r}var Md=class{s;constructor(e=1){this.s=e>>>0||1}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}weighted(e){let t=0;for(let n of e)t+=n.w;let n=this.next()*t;for(let t of e)if(n-=t.w,n<=0)return t.v;return e[e.length-1].v}};function Nd(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}var Pd=class e{x=[];z=[];cum=[];vl=[];marks=[];constructor(e){if(e)for(let t=0;t+1<e.length;t+=2)this.push(e[t],e[t+1])}get length(){return this.cum.length?this.cum[this.cum.length-1]:0}get count(){return this.x.length}push(e,t,n=1/0){let r=this.x.length;if(r){let i=Math.hypot(e-this.x[r-1],t-this.z[r-1]);if(i<.05){this.vl[r-1]=Math.min(this.vl[r-1],n);return}this.cum.push(this.cum[r-1]+i)}else this.cum.push(0);this.x.push(e),this.z.push(t),this.vl.push(n)}vlimAt(e){return this.x.length<2?1/0:this.vl[this.seg(e)]??1/0}seg(e){let t=this.cum;if(e<=0)return 0;if(e>=t[t.length-1])return Math.max(0,t.length-2);let n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i]<=e?n=i:r=i}return n}at(e,t={x:0,z:0,dx:0,dz:-1}){let n=this.x.length;if(n===0)return t;if(n===1)return t.x=this.x[0],t.z=this.z[0],t;let r=this.seg(e),i=this.cum[r+1]-this.cum[r]||1,a=Math.min(1,Math.max(0,(e-this.cum[r])/i)),o=(this.x[r+1]-this.x[r])/i,s=(this.z[r+1]-this.z[r])/i;return t.x=this.x[r]+(this.x[r+1]-this.x[r])*a,t.z=this.z[r]+(this.z[r+1]-this.z[r])*a,t.dx=o,t.dz=s,t}turnAhead(e,t){let n=this.seg(e),r=0;for(let i=n+1;i<this.x.length-1&&this.cum[i]<e+t;i++){let e=this.x[i]-this.x[i-1],t=this.z[i]-this.z[i-1],n=this.x[i+1]-this.x[i],a=this.z[i+1]-this.z[i],o=Math.hypot(e,t),s=Math.hypot(n,a);if(o<1e-6||s<1e-6)continue;let c=(e*n+t*a)/(o*s);r=Math.max(r,Math.acos(Math.max(-1,Math.min(1,c))))}return r}nextTurn(e,t,n=.35){let r=this.seg(e);for(let i=r+1;i<this.x.length-1&&this.cum[i]<e+t;i++){let t=i,r=0;for(;t<this.x.length-1&&this.cum[t]-this.cum[i]<25;){let e=this.x[t]-this.x[t-1],n=this.z[t]-this.z[t-1],i=this.x[t+1]-this.x[t],a=this.z[t+1]-this.z[t];r+=Math.abs(Math.atan2(e*a-n*i,e*i+n*a)),t++}if(r>=n)return{d:this.cum[i]-e,ang:r}}return null}project(e,t,n=0,r=1/0){let i=1/0,a=0,o=this.seg(n);for(let s=o;s<this.x.length-1&&!(this.cum[s]-n>r);s++){let n=this.x[s],r=this.z[s],o=this.x[s+1]-n,c=this.z[s+1]-r,l=o*o+c*c||1,u=((e-n)*o+(t-r)*c)/l;u=Math.max(0,Math.min(1,u));let d=n+o*u,f=r+c*u,p=Math.hypot(e-d,t-f);p<i&&(i=p,a=this.cum[s]+Math.sqrt(l)*u)}return{s:a,d:i}}slice(t,n){let r=new e,i=this.at(t);r.push(i.x,i.z);for(let e=0;e<this.x.length;e++)this.cum[e]>t&&this.cum[e]<n&&r.push(this.x[e],this.z[e]);let a=this.at(n);return r.push(a.x,a.z),r}append(e){for(let t=0;t<e.x.length;t++)this.push(e.x[t],e.z[t],e.vl[t])}flat(){let e=[];for(let t=0;t<this.x.length;t++)e.push(this.x[t],this.z[t]);return e}};function Fd(e,t,n,r,i,a,o,s=10){for(let c=0;c<=s;c++){let l=c/s,u=1-l;e.push(u*u*t+2*u*l*r+l*l*a,u*u*n+2*u*l*i+l*l*o)}}var Id=class{ref;a;b;width;length;ux;uz;cx;cz;holdDist;nodes=[];constructor(e,t){this.ref=e.ref,this.width=e.width;let[n,r]=e.ends,i=Math.hypot(r.x-n.x,r.z-n.z);this.length=i,this.ux=(r.x-n.x)/i,this.uz=(r.z-n.z)/i,this.cx=(n.x+r.x)/2,this.cz=(n.z+r.z)/2,this.holdDist=t;let a=(e,t,n)=>{let r=(e.displacedFt||0)*.3048;return{id:e.id,rwy:this,x:e.x,z:e.z,hdg:Ed(t,n),ux:t,uz:n,dispM:r,thrX:e.x+t*r,thrZ:e.z+n*r,elevFt:e.elevFt,other:null,exits:[]}};this.a=a(n,this.ux,this.uz),this.b=a(r,-this.ux,-this.uz),this.a.other=this.b,this.b.other=this.a}s(e,t){return(e-this.a.x)*this.ux+(t-this.a.z)*this.uz}d(e,t){return(e-this.a.x)*-this.uz+(t-this.a.z)*this.ux}along(e,t,n){return(t-e.x)*e.ux+(n-e.z)*e.uz}onRunway(e,t,n=0){let r=this.s(e,t),i=this.d(e,t);return r>=-n&&r<=this.length+n&&Math.abs(i)<=this.width/2+n}inZone(e,t,n=0){let r=this.s(e,t),i=this.d(e,t),a=this.holdDist-n;return r>=-a&&r<=this.length+a&&Math.abs(i)<a}end(e){return this.a.id===e?this.a:this.b.id===e?this.b:null}};function Ld(e){let t=e.split(/[;,/]/)[0].trim().replace(/^(gate|stand|parking)\s+/i,``);return t.length>6?t.slice(0,6):t||e}var Rd={taxiway:1,taxilane:1.25,runway:60,stand:400,stopway:200},zd=class{nodes=[];edges=[];runways=[];ends=new Map;stands=[];cfg;osm;constructor(e,t){this.osm=e,this.cfg=t;let n=t.difficulty===`hard`;for(let t of e.runways){let e=new Id(t,t.width>=44?n?85:76:61);this.runways.push(e),this.ends.set(e.a.id,e.a),this.ends.set(e.b.id,e.b)}this.buildGraph(),this.insertHolds(),this.markZones(),this.buildStands(),this.buildExits()}addNode(e,t){let n={id:this.nodes.length,x:e,z:t,edges:[]};return this.nodes.push(n),n}addEdge(e,t,n,r,i){if(e===t)return null;let a=this.nodes[e],o=this.nodes[t],s=Math.hypot(o.x-a.x,o.z-a.z);if(s<.01)return null;let c={id:this.edges.length,a:e,b:t,len:s,kind:n,ref:r,rwy:i,zones:[]};return this.edges.push(c),a.edges.push(c.id),o.edges.push(c.id),c}buildGraph(){let e=this.osm;for(let t=0;t<e.nodes.length;t+=2)this.addNode(e.nodes[t],e.nodes[t+1]);for(let t of e.ways){if(t.k!==`taxiway`&&t.k!==`taxilane`&&t.k!==`runway`&&t.k!==`stopway`)continue;let e;if(t.k===`runway`||t.k===`stopway`){let n=this.nodes[t.n[0]],r=this.nodes[t.n[t.n.length-1]];if(e=this.runways.find(e=>Math.abs(e.d(n.x,n.z))<25&&Math.abs(e.d(r.x,r.z))<25&&e.s(n.x,n.z)>-400&&e.s(n.x,n.z)<e.length+400),!e)continue}for(let n=0;n+1<t.n.length;n++)this.addEdge(t.n[n],t.n[n+1],t.k,t.k===`runway`?e.ref:t.ref,t.k===`runway`?e:void 0)}for(let e of this.edges)e.kind===`runway`&&e.rwy&&(this.nodes[e.a].rwy=e.rwy,this.nodes[e.b].rwy=e.rwy);for(let e of this.runways){if(this.edges.some(t=>t.rwy===e))continue;let t=this.addNode(e.a.x,e.a.z),n=this.addNode(e.b.x,e.b.z);t.rwy=n.rwy=e,this.addEdge(t.id,n.id,`runway`,e.ref,e)}for(let e of this.runways)e.nodes=this.nodes.filter(t=>t.rwy===e&&t.edges.length).sort((t,n)=>e.s(t.x,t.z)-e.s(n.x,n.z)).map(e=>e.id)}splitEdge(e,t,n){let r=this.edges[e],i=this.nodes[r.a],a=this.nodes[r.b];if(Math.hypot(i.x-t,i.z-n)<1)return i;if(Math.hypot(a.x-t,a.z-n)<1)return a;let o=this.addNode(t,n),s=r.b;a.edges.splice(a.edges.indexOf(r.id),1),r.b=o.id,r.len=Math.hypot(o.x-i.x,o.z-i.z),o.edges.push(r.id);let c=this.addEdge(o.id,s,r.kind,r.ref,r.rwy);return c.zones=[...r.zones],o}insertHolds(){for(let e of this.runways){let t=e.holdDist,n=this.edges.length;for(let r=0;r<n;r++){let n=this.edges[r];if(n.kind===`runway`||n.kind===`stopway`)continue;let i=[],a=this.nodes[n.a],o=this.nodes[n.b],s=e.d(a.x,a.z),c=e.d(o.x,o.z),l=e.s(a.x,a.z),u=e.s(o.x,o.z);for(let n of[t,-t])if((s-n)*(c-n)<0){let r=(n-s)/(c-s),a=l+(u-l)*r;a>-t*.6&&a<e.length+t*.6&&i.push({t:r,side:Math.sign(n)})}for(let n of[-t,e.length+t])if((l-n)*(u-n)<0){let e=(n-l)/(u-l),r=s+(c-s)*e;Math.abs(r)<t&&i.push({t:e,side:Math.sign(r)||1})}if(!i.length)continue;i.sort((e,t)=>e.t-t.t);let d=[n.id];for(let t of i){let r=a.x+(o.x-a.x)*t.t,i=a.z+(o.z-a.z)*t.t,s=-1;for(let e of d){let t=this.edges[e],n=this.nodes[t.a],a=this.nodes[t.b];if(kd(r,i,n.x,n.z,a.x,a.z).d<.5){s=e;break}}if(s<0)continue;let c=this.edges.length,l=this.splitEdge(s,r,i);this.edges.length>c&&d.push(this.edges.length-1),l.hold||={rwy:e,side:t.side,s:e.s(r,i),twy:n.ref}}}}}markZones(){for(let e of this.edges){let t=this.nodes[e.a],n=this.nodes[e.b],r=(t.x+n.x)/2,i=(t.z+n.z)/2;e.zones=this.runways.filter(e=>e.inZone(r,i,.5))}}nearestEdgePoint(e,t,n,r=1/0){let i=null;for(let a of this.edges){if(!n(a))continue;let o=this.nodes[a.a],s=this.nodes[a.b],c=kd(e,t,o.x,o.z,s.x,s.z);c.d<r&&(!i||c.d<i.d)&&(i={e:a,x:c.cx,z:c.cz,d:c.d})}return i}rayHitEdge(e,t,n,r,i,a){let o=null,s=e+n*i,c=t+r*i;for(let n of this.edges){if(!a(n))continue;let r=this.nodes[n.a],l=this.nodes[n.b],u=s-e,d=c-t,f=l.x-r.x,p=l.z-r.z,m=u*p-d*f;if(Math.abs(m)<1e-9)continue;let h=((r.x-e)*p-(r.z-t)*f)/m,g=((r.x-e)*d-(r.z-t)*u)/m;if(h<0||h>1||g<0||g>1)continue;let _=h*i;_>8&&(!o||_<o.d)&&(o={e:n,x:e+u*h,z:t+d*h,d:_})}return o}buildStands(){let e=this.osm,t=e=>(e.kind===`taxiway`||e.kind===`taxilane`)&&e.zones.length===0,n=e.buildings.filter(e=>e.k!==`residential`&&e.k!==`roof`),r=(e,t)=>{let r=14,i=0,a=0,o=!1;for(let s of n){let n=s.p;if(!(Math.abs(n[0]-e)>900||Math.abs(n[1]-t)>900))for(let s=0;s<n.length;s+=2){let c=(s+2)%n.length,l=kd(e,t,n[s],n[s+1],n[c],n[c+1]);if(l.d<r){let e=n[c]-n[s],t=n[c+1]-n[s+1],u=Math.hypot(e,t)||1,d=-t/u,f=e/u;Bd(l.cx+d*1.5,l.cz+f*1.5,n)&&(d=-d,f=-f),r=l.d,i=d,a=f,o=!0}}}return o?[i,a]:null},i=e.gates.filter(e=>e.ref);for(let e of i){let n=r(e.x,e.z),i=this.nearestEdgePoint(e.x,e.z,t,400);if(!i)continue;if(!n){let t=Math.hypot(i.x-e.x,i.z-e.z)||1;n=[(i.x-e.x)/t,(i.z-e.z)/t]}let a=this.rayHitEdge(e.x,e.z,n[0],n[1],260,t);if(!a){let r=this.nearestEdgePoint(e.x+n[0]*70,e.z+n[1]*70,t,300);if(!r)continue;a=r}let o=Math.hypot(a.x-e.x,a.z-e.z);if(o<18)continue;let s=this.splitEdge(a.e.id,a.x,a.z),c=e.x+n[0]*4,l=e.z+n[1]*4,u=this.addNode(c,l),d={id:this.stands.length,ref:Ld(e.ref),gx:e.x,gz:e.z,nx:n[0],nz:n[1],node:u.id,junction:s.id,depth:o,maxSpan:80,kind:`gate`,occupant:null,occSpan:0,occLen:0};u.stand=d;let f=this.addEdge(s.id,u.id,`stand`,e.ref);f.stand=d,this.stands.push(d)}for(let e of this.nodes){if(e.edges.length!==1||e.stand||e.hold||e.rwy)continue;let t=this.edges[e.edges[0]];if(t.kind!==`taxilane`||t.zones.length||this.runways.some(t=>Math.abs(t.d(e.x,e.z))<150&&t.s(e.x,e.z)>-300&&t.s(e.x,e.z)<t.length+300))continue;let n=this.nodes[t.a===e.id?t.b:t.a],r=Math.hypot(e.x-n.x,e.z-n.z);if(r<30)continue;let i=(n.x-e.x)/r,a=(n.z-e.z)/r,o={id:this.stands.length,ref:`R${this.stands.length+1}`,gx:e.x,gz:e.z,nx:i,nz:a,node:e.id,junction:n.id,depth:r,maxSpan:40,kind:`ramp`,occupant:null,occSpan:0,occLen:0};e.stand=o,this.stands.push(o)}}buildExits(){for(let e of this.runways)for(let t of[e.a,e.b]){let n=[];for(let r of e.nodes){let i=this.nodes[r];for(let a of i.edges){let o=this.edges[a];if(o.kind===`runway`||o.kind===`stopway`||o.kind===`stand`)continue;let s=this.walkOff(e,r,a,300);if(!s)continue;let c=s.x-i.x,l=s.z-i.z,u=Math.hypot(c,l)||1,d=Math.acos(bd((c*t.ux+l*t.uz)/u,-1,1)),f=e.along(t,i.x,i.z);d>1.75&&f<e.length-120||n.push({node:r,edge:a,dist:f,angle:d,side:Math.sign(e.d(s.x,s.z))||1,twy:o.ref||s.twy})}}n.sort((e,t)=>e.dist-t.dist),t.exits=n}}walkOff(e,t,n,r){let i=t,a=this.edges[n],o=0,s=a.ref;for(let t=0;t<60;t++){let t=this.edgeOther(a,i),n=this.nodes[t];o+=a.len,!s&&a.ref&&(s=a.ref);let c=e.s(n.x,n.z);if(Math.abs(e.d(n.x,n.z))>e.width/2+15||c<-30||c>e.length+30)return{x:n.x,z:n.z,twy:s};if(o>r||n.rwy===e)return null;let l=this.nodes[i],u=Ed(n.x-l.x,n.z-l.z),d=-1,f=1.3;for(let e of n.edges){if(e===a.id)continue;let r=this.edges[e];if(r.kind===`runway`||r.kind===`stand`)continue;let i=this.nodes[this.edgeOther(r,t)],o=Math.abs(Cd(Ed(i.x-n.x,i.z-n.z)-u));o<f&&(f=o,d=e)}if(d<0)return null;i=t,a=this.edges[d]}return null}edgeOther(e,t){return e.a===t?e.b:e.a}route(e){let t=this.edges.length,n=new Float64Array(2*t).fill(1/0),r=new Int32Array(2*t).fill(-1),i=new Uint8Array(2*t),a=[],o=[],s=(e,t)=>{a.push(e),o.push(t);let n=a.length-1;for(;n>0;){let e=n-1>>1;if(o[e]<=o[n])break;[a[e],a[n]]=[a[n],a[e]],[o[e],o[n]]=[o[n],o[e]],n=e}},c=()=>{let e=a[0],t=a.pop(),n=o.pop();if(a.length){a[0]=t,o[0]=n;let e=0;for(;;){let t=2*e+1,n=t+1,r=e;if(t<a.length&&o[t]<o[r]&&(r=t),n<a.length&&o[n]<o[r]&&(r=n),r===e)break;[a[r],a[e]]=[a[e],a[r]],[o[r],o[e]]=[o[e],o[r]],e=r}}return e},l=t=>Math.hypot(t.x-e.tx,t.z-e.tz),u=(t,n)=>{let r=t.len*Rd[t.kind];return t.kind===`runway`&&e.allowRunway&&t.rwy===e.allowRunway&&(r=t.len*1.05),t.kind===`stand`&&e.allowStand&&t.stand===e.allowStand&&(r=t.len),t.kind===`stand`&&t.stand&&e.from===t.stand.node&&(r=t.len),t.zones.length&&(r*=1.3),e.penalty&&(r+=e.penalty(t.id,n)),r},d=this.nodes[e.from];if(!d)return null;for(let t of d.edges){if(e.firstEdge!==void 0&&t!==e.firstEdge)continue;let r=this.edges[t],i=r.a===e.from,a=this.nodes[i?r.b:r.a];if(e.hdg!==void 0&&Math.abs(Cd(Ed(a.x-d.x,a.z-d.z)-e.hdg))>1.75)continue;let o=2*t+ +!i,c=u(r,i);c<n[o]&&(n[o]=c,s(o,c+l(a)))}let f=-1;for(;a.length;){let t=c();if(i[t])continue;i[t]=1;let a=t>>1,o=!(t&1),d=this.edges[a],p=o?d.b:d.a,m=this.nodes[p];if(e.goal(m)){f=t;break}let h=this.nodes[o?d.a:d.b];if(d.len<6&&r[t]>=0){let e=r[t],n=this.edges[e>>1];h=this.nodes[e&1?n.b:n.a]}let g=Ed(m.x-h.x,m.z-h.z);for(let i of m.edges){if(i===a)continue;let o=this.edges[i],c=o.a===p,f=this.nodes[c?o.b:o.a],h=Ed(f.x-m.x,f.z-m.z),_=Math.abs(Cd(h-g));if(_>(o.kind===`stand`||o.len<6?2.6:2))continue;let v=u(o,c);o.kind!==`runway`&&o.kind!==`stand`&&d.kind!==`stand`&&o.ref!==d.ref&&o.ref&&d.ref&&(v+=35),_>1.2&&(v+=25),e.avoidCrossing&&o.zones.length&&!d.zones.length&&!(e.allowRunway&&o.zones.includes(e.allowRunway))&&(v+=600);let y=2*i+ +!c,b=n[t]+v;b<n[y]&&(n[y]=b,r[y]=t,s(y,b+l(f)))}}if(f<0)return null;let p=[];for(let e=f;e>=0;e=r[e])p.push(e);p.reverse();let m=p.map(e=>e>>1),h=[e.from];for(let e of p){let t=this.edges[e>>1];h.push(e&1?t.a:t.b)}let g=0;for(let e of m)g+=this.edges[e].len;return{edges:m,nodes:h,len:g,names:this.routeNames(m),crossings:this.routeCrossings(h,m)}}routeNames(e){let t=[],n=``,r=0,i=()=>{n&&(r>25||!t.length)&&t[t.length-1]!==n&&t.push(n)};for(let t of e){let e=this.edges[t];if(e.kind===`stand`||e.kind===`runway`)continue;let a=e.ref;a!==n&&(i(),n=a,r=0),r+=e.len}return i(),t.filter(Boolean)}routeCrossings(e,t){let n=[];for(let r=0;r<t.length;r++){let i=this.edges[t[r]],a=this.nodes[e[r]];for(let e of i.zones)if(a.hold&&a.hold.rwy===e){let i=r>0?this.edges[t[r-1]]:null;i&&i.zones.includes(e)||n.push({rwy:e,hold:a.id})}}return n}routePath(e,t,n){let r=new Pd;t!==void 0&&n!==void 0&&r.push(t,n);for(let t of e.nodes)r.push(this.nodes[t].x,this.nodes[t].z);return r}departureEntries(e){let t=e.rwy,n=[];for(let r of this.nodes){if(!r.hold||r.hold.rwy!==t||t.along(e,r.x,r.z)>Math.min(500,t.length*.2))continue;let i=this.lineupFrom(r.id,e);i&&n.push({hold:r.id,lineup:i.path,startDist:i.startDist})}return n.sort((e,t)=>e.startDist-t.startDist),n}lineupFrom(e,t){let n=t.rwy,r=new Map,i=[e];r.set(e,-1);let a=-1;for(;i.length;){let e=i.shift(),t=this.nodes[e];if(t.rwy===n){a=e;break}for(let a of t.edges){let t=this.edges[a];if(!t.zones.includes(n)||t.kind===`runway`)continue;let o=this.edgeOther(t,e);r.has(o)||(r.set(o,e),i.push(o))}}if(a<0)return null;let o=[];for(let e=a;e>=0;e=r.get(e))o.push(e);o.reverse();let s=new Pd;for(let e of o)s.push(this.nodes[e].x,this.nodes[e].z);let c=this.nodes[a],l=Math.max(0,n.along(t,c.x,c.z)),u=t.x+t.ux*(l+1),d=t.z+t.uz*(l+1),f=s.count-1,p=s.x[f-1]??s.x[f],m=s.z[f-1]??s.z[f],h=Math.hypot(c.x-p,c.z-m)||1,g=Math.min(28,h*.8),_=c.x-(c.x-p)/h*g,v=c.z-(c.z-m)/h*g,y=new Pd;for(let e=0;e<f;e++)y.push(s.x[e],s.z[e]);return y.push(_,v),Fd(y,_,v,u,d,u+t.ux*g,d+t.uz*g,8),y.push(u+t.ux*(g+25),d+t.uz*(g+25)),{path:y,startDist:l+g+25}}runwayAt(e,t,n=0){for(let r of this.runways)if(r.onRunway(e,t,n))return r;return null}zonesAt(e,t,n=0){return this.runways.filter(r=>r.inZone(e,t,n))}nearestNode(e,t,n){let r=null,i=1/0;for(let a of this.nodes){if(!a.edges.length||n&&!n(a))continue;let o=(a.x-e)**2+(a.z-t)**2;o<i&&(i=o,r=a)}return r}pushbackPath(e,t,n,r,i,a){let o=this.nodes[e.junction],s=n+e.nx*t,c=r+e.nz*t,l=Math.hypot(o.x-s,o.z-c),u=bd(Math.min(l*.9,18+t),8,45),d=new Pd;d.push(s,c);let f=o.x-e.nx*u,p=o.z-e.nz*u;l>u&&d.push(f,p);let m=o.x+i*u,h=o.z+a*u;Fd(d,l>u?f:s,l>u?p:c,o.x,o.z,m,h,12);let g=Math.max(0,t-u)+4;return d.push(o.x+i*(u+g),o.z+a*(u+g)),d}};function Bd(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[i],s=n[i+1],c=n[a],l=n[a+1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}var Vd=e=>e,Hd={C172:Vd({icao:`C172`,name:`Cessna 172 Skyhawk`,spoken:`Cessna`,wake:`SMALL`,cat:`I`,length:8.3,span:11,height:2.7,fuse:1.1,wheelbase:1.7,noseGear:1,engines:{n:1,mount:`nose`,dia:.9,len:1.3,y:[0]},wing:{root:1.6,tip:1.1,sweep:0,dihedral:1.7,pos:.32,high:!0,winglet:`none`},tail:{fin:1.6,finChord:1.3,hspan:3.4},vTaxi:10,vr:55,vapp:65,climbFpm:700,accel:1.6,decel:1.6,props:1.9}),BE20:Vd({icao:`BE20`,name:`King Air 200`,spoken:`King Air`,wake:`SMALL`,cat:`II`,length:13.4,span:16.6,height:4.5,fuse:1.5,wheelbase:4.6,noseGear:1.6,engines:{n:2,mount:`prop`,dia:.8,len:2.6,y:[2.6]},wing:{root:2.2,tip:1,sweep:2,dihedral:6,pos:.4,winglet:`none`},tail:{t:!0,fin:2.4,finChord:2,hspan:5.6},vTaxi:14,vr:95,vapp:105,climbFpm:2e3,accel:2.2,decel:1.8,props:2.5}),DH8D:Vd({icao:`DH8D`,name:`Dash 8 Q400`,spoken:`Dash Eight`,wake:`LARGE`,cat:`III`,length:32.8,span:28.4,height:8.3,fuse:2.7,wheelbase:13.9,noseGear:2.6,engines:{n:2,mount:`prop`,dia:1.3,len:6,y:[4.1]},wing:{root:3.2,tip:1.6,sweep:3,dihedral:2.5,pos:.44,high:!0,winglet:`none`},tail:{t:!0,fin:5.2,finChord:4,hspan:8.6},vTaxi:16,vr:115,vapp:125,climbFpm:2400,accel:2,decel:2,props:4.1}),E175:Vd({icao:`E175`,name:`Embraer 175`,spoken:`Embraer`,wake:`LARGE`,cat:`III`,length:31.7,span:26,height:9.7,fuse:3,wheelbase:14,noseGear:3,engines:{n:2,mount:`wing`,dia:1.6,len:3.2,y:[5.1]},wing:{root:5,tip:1.6,sweep:23,dihedral:5,pos:.42,winglet:`blended`},tail:{t:!0,fin:4.8,finChord:4.2,hspan:10},vTaxi:18,vr:135,vapp:130,climbFpm:2500,accel:1.9,decel:2.1}),B712:Vd({icao:`B712`,name:`Boeing 717-200`,spoken:`Boeing 717`,wake:`LARGE`,cat:`III`,length:37.8,span:28.5,height:8.9,fuse:3.4,wheelbase:17.6,noseGear:2.8,engines:{n:2,mount:`tail`,dia:1.6,len:4.5,y:[2.6]},wing:{root:6,tip:1.5,sweep:24,dihedral:4,pos:.47,winglet:`none`},tail:{t:!0,fin:4.7,finChord:5,hspan:12.2},vTaxi:18,vr:135,vapp:135,climbFpm:2800,accel:2,decel:2.1}),A320:Vd({icao:`A320`,name:`Airbus A320`,spoken:`Airbus`,wake:`LARGE`,cat:`III`,length:37.6,span:35.8,height:11.8,fuse:3.95,wheelbase:12.6,noseGear:5,engines:{n:2,mount:`wing`,dia:2.1,len:4.4,y:[5.75]},wing:{root:6.1,tip:1.6,sweep:25,dihedral:5,pos:.38,winglet:`sharklet`},tail:{fin:5.9,finChord:5.3,hspan:12.45},vTaxi:18,vr:145,vapp:138,climbFpm:2500,accel:1.9,decel:2}),A21N:Vd({icao:`A21N`,name:`Airbus A321neo`,spoken:`Airbus`,wake:`LARGE`,cat:`III`,length:44.5,span:35.8,height:11.8,fuse:3.95,wheelbase:16.9,noseGear:5,engines:{n:2,mount:`wing`,dia:2.4,len:4.8,y:[5.75]},wing:{root:6.3,tip:1.6,sweep:25,dihedral:5,pos:.4,winglet:`sharklet`},tail:{fin:5.9,finChord:5.3,hspan:12.45},vTaxi:18,vr:150,vapp:142,climbFpm:2300,accel:1.8,decel:2}),B738:Vd({icao:`B738`,name:`Boeing 737-800`,spoken:`Boeing 737`,wake:`LARGE`,cat:`III`,length:39.5,span:35.8,height:12.5,fuse:3.76,wheelbase:15.6,noseGear:3.6,engines:{n:2,mount:`wing`,dia:2,len:4.2,y:[4.9]},wing:{root:7,tip:1.3,sweep:25,dihedral:6,pos:.4,winglet:`blended`},tail:{fin:6.3,finChord:5.6,hspan:14.3},vTaxi:18,vr:150,vapp:145,climbFpm:2400,accel:1.9,decel:2}),B39M:Vd({icao:`B39M`,name:`Boeing 737 MAX 9`,spoken:`Boeing 737`,wake:`LARGE`,cat:`III`,length:42.2,span:35.9,height:12.3,fuse:3.76,wheelbase:17.2,noseGear:3.6,engines:{n:2,mount:`wing`,dia:2.2,len:4.5,y:[4.9]},wing:{root:7,tip:1.3,sweep:25,dihedral:6,pos:.41,winglet:`raked`},tail:{fin:6.3,finChord:5.6,hspan:14.3},vTaxi:18,vr:152,vapp:146,climbFpm:2400,accel:1.85,decel:2}),B752:Vd({icao:`B752`,name:`Boeing 757-200`,spoken:`Boeing 757`,wake:`B757`,cat:`III`,length:47.3,span:38,height:13.6,fuse:3.76,wheelbase:18.3,noseGear:4.2,engines:{n:2,mount:`wing`,dia:2.5,len:5,y:[6.6]},wing:{root:8.2,tip:1.7,sweep:25,dihedral:5,pos:.4,winglet:`blended`},tail:{fin:7,finChord:6.5,hspan:15.2},vTaxi:18,vr:145,vapp:135,climbFpm:3e3,accel:2.3,decel:2}),B763:Vd({icao:`B763`,name:`Boeing 767-300`,spoken:`Boeing 767`,wake:`HEAVY`,cat:`III`,length:54.9,span:47.6,height:15.9,fuse:5.03,wheelbase:22.8,noseGear:4.6,engines:{n:2,mount:`wing`,dia:2.9,len:5.6,y:[7.8]},wing:{root:10,tip:2.2,sweep:31,dihedral:6,pos:.4,winglet:`blended`},tail:{fin:8.6,finChord:8,hspan:18.6},vTaxi:18,vr:150,vapp:140,climbFpm:2200,accel:1.8,decel:1.9}),B77W:Vd({icao:`B77W`,name:`Boeing 777-300ER`,spoken:`Triple Seven`,wake:`HEAVY`,cat:`III`,length:73.9,span:64.8,height:18.5,fuse:6.2,wheelbase:31.2,noseGear:5.8,engines:{n:2,mount:`wing`,dia:3.9,len:7.3,y:[9.7]},wing:{root:13,tip:2.7,sweep:31.6,dihedral:6,pos:.4,winglet:`raked`},tail:{fin:9.2,finChord:10,hspan:21.5},vTaxi:17,vr:165,vapp:150,climbFpm:2e3,accel:1.6,decel:1.8}),B789:Vd({icao:`B789`,name:`Boeing 787-9`,spoken:`Dreamliner`,wake:`HEAVY`,cat:`III`,length:62.8,span:60.1,height:17,fuse:5.77,wheelbase:25.6,noseGear:5.5,engines:{n:2,mount:`wing`,dia:3.3,len:6.8,y:[9.3]},wing:{root:11,tip:2,sweep:32,dihedral:7,pos:.4,winglet:`raked`},tail:{fin:9,finChord:9,hspan:19.8},vTaxi:17,vr:160,vapp:145,climbFpm:2200,accel:1.7,decel:1.85}),A359:Vd({icao:`A359`,name:`Airbus A350-900`,spoken:`Airbus`,wake:`HEAVY`,cat:`III`,length:66.8,span:64.75,height:17.05,fuse:5.96,wheelbase:28.6,noseGear:6,engines:{n:2,mount:`wing`,dia:3.6,len:7,y:[9.6]},wing:{root:12.5,tip:2.2,sweep:31.9,dihedral:6,pos:.4,winglet:`blended`},tail:{fin:9.4,finChord:9.6,hspan:19},vTaxi:17,vr:160,vapp:145,climbFpm:2200,accel:1.7,decel:1.85}),B744:Vd({icao:`B744`,name:`Boeing 747-400F`,spoken:`Boeing 747`,wake:`HEAVY`,cat:`III`,length:70.7,span:64.4,height:19.4,fuse:6.5,wheelbase:25.6,noseGear:6.2,engines:{n:4,mount:`wing`,dia:2.7,len:5.5,y:[12,21]},wing:{root:14,tip:3,sweep:37.5,dihedral:7,pos:.38,winglet:`blended`},tail:{fin:10,finChord:11,hspan:22.2},vTaxi:16,vr:170,vapp:155,climbFpm:1800,accel:1.5,decel:1.8}),A388:Vd({icao:`A388`,name:`Airbus A380-800`,spoken:`Airbus Super`,wake:`SUPER`,cat:`III`,length:72.7,span:79.75,height:24.1,fuse:7.1,wheelbase:31.9,noseGear:6.9,engines:{n:4,mount:`wing`,dia:3,len:6.2,y:[15.4,25.6]},wing:{root:17,tip:4,sweep:33.5,dihedral:6,pos:.37,winglet:`blended`},tail:{fin:11,finChord:13,hspan:30.4},vTaxi:15,vr:155,vapp:140,climbFpm:1800,accel:1.5,decel:1.8})};function Ud(e,t){return e===`SUPER`&&t!==`SUPER`?180:e===`HEAVY`&&(t===`LARGE`||t===`SMALL`||t===`B757`)||e===`B757`&&t===`SMALL`?120:0}function Wd(e,t){return e===`SUPER`?t===`SUPER`?4:t===`HEAVY`?6:t===`SMALL`?8:7:e===`HEAVY`?t===`HEAVY`?4:t===`SMALL`?6:5:e===`B757`?t===`SMALL`?5:4:3}var Gd={BYL:{code:`BYL`,name:`Bayline`,tel:`Bayline`,body:`#f4f6f8`,belly:`#0e6f7a`,tail:`#0e7c86`,accent:`#f2b134`,style:`belly`},CDA:{code:`CDA`,name:`Cascadia Airways`,tel:`Cascadia`,body:`#f6f7f9`,belly:`#cfd6de`,tail:`#1f4e3d`,accent:`#8cc63f`,style:`swoosh`},SWD:{code:`SWD`,name:`Sunward`,tel:`Sunward`,body:`#ffffff`,belly:`#ffffff`,tail:`#f26a21`,accent:`#ffc20e`,style:`stripe`},PCR:{code:`PCR`,name:`Pacific Crest`,tel:`Crest`,body:`#f2f4f7`,belly:`#1b2a4a`,tail:`#1b2a4a`,accent:`#c8102e`,style:`belly`},MRX:{code:`MRX`,name:`Meridian Air`,tel:`Meridian`,body:`#fafafa`,belly:`#dcd6ea`,tail:`#5b2a86`,accent:`#e0b0ff`,style:`swoosh`},AUP:{code:`AUP`,name:`Aurora Pacific`,tel:`Aurora`,body:`#f5f7f6`,belly:`#2d6a4f`,tail:`#2d6a4f`,accent:`#95d5b2`,style:`nose`},IHX:{code:`IHX`,name:`Island Hopper`,tel:`Hopper`,body:`#ffffff`,belly:`#ffffff`,tail:`#c1121f`,accent:`#7b2cbf`,style:`tailonly`},KMN:{code:`KMN`,name:`Kaimana Airlines`,tel:`Kaimana`,body:`#ffffff`,belly:`#1565c0`,tail:`#1565c0`,accent:`#00b4d8`,style:`stripe`},SMX:{code:`SMX`,name:`Summit Express`,tel:`Summit`,body:`#f8f9fa`,belly:`#adb5bd`,tail:`#003f88`,accent:`#00a6fb`,style:`stripe`},RDX:{code:`RDX`,name:`Ridgeline`,tel:`Ridgeline`,body:`#ffffff`,belly:`#e9ecef`,tail:`#386641`,accent:`#a7c957`,style:`tailonly`},OSX:{code:`OSX`,name:`Orient Star`,tel:`Orient Star`,body:`#ffffff`,belly:`#ffffff`,tail:`#b5121b`,accent:`#e9c46a`,style:`tailonly`},TSX:{code:`TSX`,name:`Tasman Air`,tel:`Tasman`,body:`#1d1d1f`,belly:`#1d1d1f`,tail:`#1d1d1f`,accent:`#e5e5e5`,style:`tailonly`},NSX:{code:`NSX`,name:`Nordsky`,tel:`Nordsky`,body:`#ffffff`,belly:`#0b3954`,tail:`#0b3954`,accent:`#bfd7ea`,style:`belly`},CLX:{code:`CLX`,name:`Celestial`,tel:`Celestial`,body:`#f9f6ef`,belly:`#c9a227`,tail:`#14213d`,accent:`#c9a227`,style:`swoosh`},FWY:{code:`FWY`,name:`Freightway`,tel:`Freightway`,body:`#e9ecef`,belly:`#6c757d`,tail:`#ff7f11`,accent:`#262626`,style:`stripe`,cargo:!0}},Kd=1,qd=class{id=Kd++;cs;tel;type;airline;isDep;other;stage=`static`;freq=`OFF`;voice;squawk=``;sid=null;rwyEnd=null;stand=null;route=null;req=null;readback=null;clr={ifr:!1,push:!1,taxi:!1,luaw:!1,takeoff:!1,land:!1,handoff:!1,cross:new Set};holdingFor=null;atcHold=!1;tReady=0;tTimer=0;tTakeoff=-1e9;tStage=0;tThreshold=0;exitNode=-1;exitEdge=-1;clearS=0;ghostUntil=0;blockedBy=null;blockedSince=0;goArounds=0;done=!1;autoAt=0;handedOff=!1;vip=!1;emergency=!1;birdStrike=!1;abort=!1;x=0;z=0;nx=0;nz=0;alt=0;hdg=0;spd=0;vs=0;pitch=0;bank=0;onGround=!0;gearDown=!0;path=null;ps=0;stopS=1/0;holds=[];vMax=8;tgtHdg=0;tgtAlt=0;tgtSpd=0;navMode=`hdg`;distThr=0;engines=!1;lights={nav:!0,beacon:!1,strobe:!1,landing:!1,taxi:!1,logo:!1};jitter=.5;constructor(e,t,n,r,i,a,o){this.cs=e,this.tel=t,this.type=n,this.airline=r,this.isDep=i,this.other=a,this.voice=o}get wb(){return this.type.wheelbase}get gs(){return Math.abs(this.spd)}get airborne(){return!this.onGround}placeNose(e,t,n){let[r,i]=Td(n);this.nx=e,this.nz=t,this.x=e-r*this.wb,this.z=t-i*this.wb,this.hdg=n,this.alt=0,this.onGround=!0}followNose(e){if(!this.path)return;this.ps=Math.min(this.ps+e,this.path.length);let t=this.path.at(this.ps);this.nx=t.x,this.nz=t.z;let n=this.nx-this.x,r=this.nz-this.z,i=Math.hypot(n,r)||1;this.x=this.nx-n/i*this.wb,this.z=this.nz-r/i*this.wb,this.hdg=Ed(n,r)}followMainBackward(e){if(!this.path)return;this.ps=Math.min(this.ps+e,this.path.length);let t=this.path.at(this.ps);this.x=t.x,this.z=t.z,this.hdg=Ed(-t.dx,-t.dz);let[n,r]=Td(this.hdg);this.nx=this.x+n*this.wb,this.nz=this.z+r*this.wb}body(e){let t=this.type,[n,r]=Td(this.hdg),i=t.noseGear,a=t.length-t.noseGear-t.wheelbase;return e.ax=this.nx+n*i,e.az=this.nz+r*i,e.bx=this.x-n*a,e.bz=this.z-r*a,e}flyStep(e){let t=Cd(this.tgtHdg-this.hdg),n=Math.PI/180*3*(this.gs>82.31104?1:1.2),r=bd(t,-n*e,n*e);this.hdg=(this.hdg+r+Math.PI*2)%(Math.PI*2);let i=bd(t*2.2,-.44,.44);this.bank+=(i-this.bank)*Math.min(1,e*1.6);let a=this.tgtSpd>this.spd?1.1:.9;this.spd+=bd(this.tgtSpd-this.spd,-a*e,a*e);let o=this.type.climbFpm*yd*1.15,s=1600*yd,c=bd((this.tgtAlt-this.alt)*.12,-s,o);this.vs+=bd(c-this.vs,-2.5*e,2.5*e),this.alt=Math.max(0,this.alt+this.vs*e);let[l,u]=Td(this.hdg);this.x+=l*this.spd*e,this.z+=u*this.spd*e,this.nx=this.x+l*this.wb,this.nz=this.z+u*this.wb;let d=Math.atan2(this.vs,Math.max(30,this.spd));this.pitch+=(d+.05-this.pitch)*Math.min(1,e*1.5)}},Jd=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`niner`],Yd=[`ten`,`eleven`,`twelve`,`thirteen`,`fourteen`,`fifteen`,`sixteen`,`seventeen`,`eighteen`,`nineteen`],Xd=[``,``,`twenty`,`thirty`,`forty`,`fifty`,`sixty`,`seventy`,`eighty`,`ninety`],Zd={A:`alpha`,B:`bravo`,C:`charlie`,D:`delta`,E:`echo`,F:`foxtrot`,G:`golf`,H:`hotel`,I:`india`,J:`juliett`,K:`kilo`,L:`lima`,M:`mike`,N:`november`,O:`oscar`,P:`papa`,Q:`quebec`,R:`romeo`,S:`sierra`,T:`tango`,U:`uniform`,V:`victor`,W:`whiskey`,X:`x-ray`,Y:`yankee`,Z:`zulu`},Qd=e=>Zd[e.toUpperCase()]??e;function $d(e){return String(e).split(``).map(e=>e>=`0`&&e<=`9`?Jd[+e]:e===`.`?`point`:/[A-Za-z]/.test(e)?Qd(e):``).filter(Boolean).join(` `)}function ef(e){if(e<10)return Jd[e]===`niner`?`nine`:Jd[e];if(e<20)return Yd[e-10];let t=Math.floor(e/10),n=e%10;return n?`${Xd[t]}-${Jd[n]===`niner`?`nine`:Jd[n]}`:Xd[t]}function tf(e){if(e<100)return ef(e);if(e<1e3){let t=Math.floor(e/100),n=e%100;return n===0?`${ef(t)} hundred`:n<10?`${Jd[t]} zero ${Jd[n]}`:`${Jd[t]} ${ef(n)}`}let t=Math.floor(e/100),n=e%100;return n===0?`${ef(t)} hundred`:n<10?`${ef(t)} zero ${Jd[n]}`:`${ef(t)} ${ef(n)}`}function nf(e){let t=e.match(/^(\d+)([LCR]?)$/);if(!t)return e;let n=t[2]===`L`?` left`:t[2]===`R`?` right`:t[2]===`C`?` center`:``;return $d(t[1])+n}function rf(e){let t=Math.round(e)%360;return t<=0&&(t+=360),$d(String(t).padStart(3,`0`))}var af=e=>{let t=Math.round(e)%360;return t<=0&&(t+=360),String(t).padStart(3,`0`)};function of(e){if(e>=18e3)return`flight level ${$d(Math.round(e/100))}`;let t=Math.floor(e/1e3),n=Math.round(e%1e3/100),r=[];return t&&r.push(`${t>=10?$d(t):Jd[t]} thousand`),n&&r.push(`${Jd[n]} hundred`),r.join(` `)||`zero`}var sf=e=>e>=18e3?`FL${Math.round(e/100)}`:e.toLocaleString(`en-US`),cf=e=>$d(e.replace(/0+$/,``).replace(/\.$/,`.0`));function lf(e,t,n){if(t<3)return{text:`wind calm`,say:`wind calm`};let r=String(Math.round(e/10)*10||360).padStart(3,`0`);return{text:`wind ${r} at ${t}${n?` gust ${n}`:``}`,say:`wind ${$d(r)} at ${$d(t)}${n?` gust ${$d(n)}`:``}`}}function uf(e){return[`north`,`northeast`,`east`,`southeast`,`south`,`southwest`,`west`,`northwest`][Math.round((e*180/Math.PI/45+8)%8)%8]}function df(e){return e.map(e=>e.split(``).map(e=>/[A-Z]/i.test(e)?Qd(e):Jd[+e]??e).join(` `)).map(ff).join(`, `)}var ff=e=>e&&e[0].toUpperCase()+e.slice(1);function $(...e){let t=[],n=[];for(let r of e)r&&(typeof r==`string`?(t.push(r),n.push(r)):(t.push(r.text),n.push(r.say)));return{text:ff(t.join(`, `).replace(/ ,/g,`,`))+`.`,say:n.join(`, `)}}var pf={sunny:{cloud:.12,rain:0,visSm:10,ceilingFt:25e3},cloudy:{cloud:.86,rain:0,visSm:8,ceilingFt:3400},rainy:{cloud:1,rain:.85,visSm:3,ceilingFt:1100}},mf=[[[0,`sunny`],[.3,`cloudy`],[.55,`rainy`],[.8,`rainy`],[1,`cloudy`]],[[0,`rainy`],[.25,`rainy`],[.5,`cloudy`],[.85,`sunny`],[1,`sunny`]],[[0,`cloudy`],[.3,`rainy`],[.55,`rainy`],[.8,`cloudy`],[1,`sunny`]]],hf=150,gf=class{forecast;state;keys;reported;constructor(e,t,n){if(this.forecast=e,e===`dynamic`){let e=mf[n.int(0,mf.length-1)];this.keys=e.map(([e,n])=>({t:e*t,k:n}))}else this.keys=[{t:0,k:e}];let r=this.keys[0].k;this.state={...pf[r],wet:+(pf[r].rain>0)},this.reported=r}kindAt(e){let t=this.keys[0].k;for(let n of this.keys)n.t<=e&&(t=n.k);return t}update(e,t){let n=0;for(;n+1<this.keys.length&&this.keys[n+1].t<=e;)n++;let r=pf[this.keys[n].k],i=pf[this.keys[Math.max(0,n-1)].k],a=n===0?1:Sd(0,hf,e-this.keys[n].t),o=this.state;o.cloud=xd(i.cloud,r.cloud,a),o.rain=xd(i.rain,r.rain,bd(a*1.3-(r.rain>i.rain?.3:0),0,1)),o.visSm=xd(i.visSm,r.visSm,a),o.ceilingFt=Math.exp(xd(Math.log(i.ceilingFt),Math.log(r.ceilingFt),a)),o.wet=bd(o.wet+(o.rain>.1?t/120:-t/900),0,1)}changed(){let e=this.kindNow();return e===this.reported?null:(this.reported=e,e)}kindNow(){let e=this.state;return e.rain>.3?`rainy`:e.cloud>.55?`cloudy`:`sunny`}metar(){let e=this.state,t=e.visSm>=9.5?`10SM`:`${Math.max(1,Math.round(e.visSm))}SM`,n=e.rain>.6?`RA`:e.rain>.15?`-RA`:``,r=e.visSm<5?`BR`:``,i=e=>String(Math.round(bd(e,100,25e3)/100)).padStart(3,`0`),a;return a=e.cloud<.2?`FEW250`:e.cloud<.45?`SCT${i(e.ceilingFt*1.4)}`:e.cloud<.9?`BKN${i(e.ceilingFt)} OVC${i(e.ceilingFt*2.2)}`:`OVC${i(e.ceilingFt)}`,[t,n,r,a].filter(Boolean).join(` `)}words(){let e=this.state;return e.rain>.6?`rain, visibility ${Math.max(1,Math.round(e.visSm))} miles, overcast ${Math.round(e.ceilingFt/100)*100} feet`:e.rain>.15?`light rain, overcast ${Math.round(e.ceilingFt/100)*100} feet`:e.cloud>.55?`cloudy, ceiling ${Math.round(e.ceilingFt/100)*100} feet`:`clear skies`}},_f={gulls:{word:`gulls`,n:[24,40],strike:.3,size:1.1,color:0xe8ecef},geese:{word:`Canada geese`,n:[12,22],strike:.45,size:1.6,color:4867132},plovers:{word:`plovers`,n:[16,28],strike:.22,size:.7,color:0x9a8a6a},egrets:{word:`cattle egrets`,n:[10,20],strike:.3,size:1.1,color:0xf4f2ea},vultures:{word:`vultures`,n:[5,10],strike:.4,size:1.9,color:2762276},starlings:{word:`starlings`,n:[50,90],strike:.25,size:.45,color:2894382}},vf={PHKO:{kinds:[`egrets`,`plovers`],every:1560,ambient:[`egrets`,`plovers`]},KRDU:{kinds:[`geese`,`vultures`,`starlings`],every:1020,ambient:[`vultures`,`starlings`]},KEWR:{kinds:[`gulls`,`geese`,`gulls`],every:660,ambient:[`gulls`,`gulls`,`geese`]}},yf=1,bf=class{sim;rng;flocks=[];vehicles=[];closures=new Map;next;every;kinds;base=null;constructor(e,t){this.sim=e,this.rng=t;let n=vf[e.cfg.icao]??{kinds:[`gulls`],every:1080,ambient:[`gulls`]};this.kinds=n.kinds,this.every=n.every,this.next=Math.max(150,t.range(.35,1)*n.every);for(let e of n.ambient)this.ambient(e)}hazards(){return this.flocks.filter(e=>e.rwy&&e.reported&&e.state!==`gone`)}closed(e){let t=this.closures.get(e);return t&&this.sim.time<t.until?t:null}closedText(e){let t=this.closed(e);return t?`Runway ${e.ref} closed: ${t.why}`:null}atisNote(){return this.hazards().length?`BIRD ACTIVITY VICINITY OF ARPT`:``}ambient(e){let t=this.sim,n=0,r=0;for(let e=0;e<12;e++){let e=this.rng.range(0,Math.PI*2),i=this.rng.range(1300,3200);if(n=Math.cos(e)*i,r=Math.sin(e)*i,[...t.activeRunways].every(e=>Math.abs(e.d(n,r))>650||Math.abs(e.along(e.a,n,r)-e.length/2)>e.length/2+900))break}let i=_f[e];this.flocks.push({id:yf++,kind:e,x:n,z:r,alt:this.rng.range(40,160),r:this.rng.range(35,70),n:this.rng.int(i.n[0],i.n[1]),state:`air`,rwy:null,where:``,short:``,t0:0,tLeave:1/0,tSettle:0,tScatter:0,vx:0,vz:0,reported:!1,advised:new Set,checked:new Set,struck:!1,dispatched:!1,byPlayer:!1,cx:n,cz:r,phase:this.rng.range(0,Math.PI*2)})}spawnHazard(){let e=this.sim,t=e.arrEnds.length?e.arrEnds:e.depEnds;if(!t.length)return;let n=this.rng.pick(this.kinds),r=_f[n],i,a,o,s,c,l;if(this.rng.chance(.45)){l=this.rng.pick(e.arrEnds.length?e.arrEnds:t);let n=this.rng.range(.35,.9)*gd;i=l.thrX-l.ux*n,a=l.thrZ-l.uz*n,o=e.glideAlt(n)+this.rng.range(-15,10),s=`on short final for runway ${l.id}, about ${n<1111.2?`a half`:`one`} mile out`,c=`${l.id} short final`}else{l=this.rng.pick(this.rng.chance(.5)&&e.depEnds.length?e.depEnds:t);let n=l.rwy,r=this.rng.range(.12,.55)*n.length,u=this.rng.chance(.5)?1:-1,d=n.width/2+this.rng.range(38,75);i=l.x+l.ux*r-l.uz*d*u,a=l.z+l.uz*r+l.ux*d*u,o=0,s=`on the grass ${r<n.length*.33?`near the approach end of runway ${l.id}`:`along runway ${l.id}, midfield`}`,c=`${l.id} ${r<n.length*.33?`approach end`:`midfield`}`}let u={id:yf++,kind:n,x:i,z:a,alt:o,r:this.rng.range(40,65),n:this.rng.int(r.n[0],r.n[1]),state:o>0?`air`:`ground`,rwy:l.rwy,where:s,short:c,t0:e.time,tLeave:e.time+this.rng.range(360,540),tSettle:0,tScatter:0,vx:0,vz:0,reported:!0,advised:new Set,checked:new Set,struck:!1,dispatched:!1,byPlayer:!1,cx:i,cz:a,phase:this.rng.range(0,Math.PI*2)};this.flocks.push(u);let d=e.flights.find(e=>!e.isDep&&e.stage===`final`&&e.rwyEnd?.rwy===l.rwy)??e.flights.find(e=>e.stage===`reqDeparture`&&e.rwyEnd?.rwy===l.rwy),f=`a flock of ${r.word} ${s}`;d&&d.freq===`TWR`?e.pilotSay(d,$(e.station(`TWR`),d.tel,`heads up, there's ${f}`),.6):e.crewSay(`Ops is reporting ${f}.`),e.alert(`warn`,`Birds: ${r.word} ${s}. Warn traffic and send the wildlife patrol.`)}scatter(e){if(e.state===`scatter`||e.state===`gone`)return;e.state=`scatter`,e.tScatter=this.sim.time;let t=0,n=0;if(e.rwy){let r=e.rwy.d(e.x,e.z)>=0?1:-1;t=-e.rwy.uz*r,n=e.rwy.ux*r}else t=Math.cos(e.phase),n=Math.sin(e.phase);e.vx=t*13,e.vz=n*13}dispatch(e,t){let n=this.sim;if(e.dispatched||e.state===`scatter`||e.state===`gone`)return!1;let r=this.opsBase();if(!r)return!1;let i=n.model,a=i.nearestNode(e.x,e.z,e=>!e.stand&&!e.rwy&&!e.edges.some(e=>i.edges[e].zones.length||i.edges[e].rwy))??i.nearestNode(e.x,e.z,e=>!e.stand);if(!a)return!1;let o=i.route({from:r.node,goal:e=>e.id===a.id,tx:a.x,tz:a.z}),s=new Pd,c=[];if(s.push(r.x,r.z),o){let e=n.routeToPath(o,r.x,r.z,30),t=s.length;for(let t=0;t<e.path.count;t++)s.push(e.path.x[t],e.path.z[t]);c=e.holds.map(e=>({s:e.s+t,rwy:e.rwy}))}else s.push(a.x,a.z);let l=e.x-a.x,u=e.z-a.z,d=Math.hypot(l,u);return d>55&&d<260&&e.alt===0&&s.push(e.x-l/d*45,e.z-u/d*45),e.dispatched=!0,e.byPlayer=t,this.vehicles.push({id:yf++,kind:`patrol`,path:s,s:0,x:r.x,z:r.z,hdg:0,spd:0,holds:c,state:`driving`,t:n.time,flock:e,rwy:e.rwy}),t?(n.alert(`info`,`Wildlife patrol on the way to the ${_f[e.kind].word} (${e.short}).`),n.crewSay(`Ops copies, the wildlife truck is rolling.`)):n.crewSay(`I've asked ops to move the ${_f[e.kind].word} on.`),!0}opsBase(){if(this.base)return this.base;let e=this.sim.model,t=e.osm.tower??{x:0,z:0},n=e.nearestNode(t.x,t.z,e=>!e.stand);return n?(this.base={node:n.id,x:n.x,z:n.z},this.base):null}close(e,t,n){let r=this.sim;if(this.closed(e))return;let i=e.length/22+35;this.closures.set(e,{until:r.time+i+25,why:t,exempt:n,sweep:null,tSweep:r.time+25}),r.alert(`warn`,`Runway ${e.ref} closed for a sweep: ${t}. About ${Math.ceil((i+25)/60)} minutes.`),r.crewSay(`Ops is closing ${e.ref} to sweep it.`);let a=!1;for(let t of r.slots)t.end.rwy===e&&t.tThr<r.time+i+90&&(t.tThr=r.time+i+90,a=!0);a&&r.sequence(new Map)}commandFor(e){let t=e.rwyEnd?.rwy;if(!t)return null;let n=e.isDep&&(e.stage===`reqDeparture`||e.stage===`lineup`||e.stage===`luaw`),r=!e.isDep&&(e.stage===`final`||e.stage===`inbound`&&e.navMode===`loc`);if(!n&&!r)return null;let i=this.hazards().find(n=>n.rwy===t&&!n.advised.has(e.id)&&n.state!==`scatter`);return i?{id:`birds`,label:`Bird advisory`,sub:`${_f[i.kind].word} · ${i.short}`,pos:`TWR`}:null}advise(e,t){let n=this.sim,r=e.rwyEnd?.rwy,i=this.hazards().find(t=>t.rwy===r&&!t.advised.has(e.id));return i?(i.advised.add(e.id),n.atcSay(e,`TWR`,$(e.tel,`caution, bird activity, flock of ${_f[i.kind].word} reported ${i.where}`),t),n.pilotSay(e,$(this.rng.chance(.5)?`we'll keep an eye out`:`looking out for them`,e.tel),1.3),t||n.addScore(10,`${e.cs} bird advisory`,e),!0):!1}step(e){let t=this.sim;t.time>=this.next&&t.time<t.shiftEnd-120&&(this.spawnHazard(),this.next=t.time+this.every*this.rng.range(.75,1.3));let n=!t.isPlayer(`TWR`);for(let r of this.flocks)if(r.state!==`gone`){if(r.phase+=e*(r.rwy?.25:.06),!r.rwy)r.x=r.cx+Math.cos(r.phase)*260,r.z=r.cz+Math.sin(r.phase*.8)*180;else if(r.state===`scatter`)r.x+=r.vx*e,r.z+=r.vz*e,r.alt+=3.2*e,r.r+=4*e,t.time-r.tScatter>30&&(r.state=`gone`);else if(r.state===`air`&&r.tSettle&&t.time>r.tSettle&&(r.alt=Math.max(0,r.alt-4*e),r.alt<=0&&(r.state=`ground`,r.tSettle=0)),t.time>r.tLeave)this.scatter(r),t.alert(`info`,`The ${_f[r.kind].word} by ${r.short} have moved off.`);else if(n&&!r.dispatched&&t.time-r.t0>30&&this.dispatch(r,!1),t.time-r.t0<40)for(let e of t.flights)Od(e.x,e.z,r.x,r.z)<r.r+900&&r.checked.add(e.id);else this.checkStrikes(r)}for(let e=this.flocks.length-1;e>=0;e--)this.flocks[e].state===`gone`&&t.time-this.flocks[e].tScatter>5&&this.flocks.splice(e,1);if(n)for(let e of t.flights)e.freq!==`TWR`||e.autoAt>t.time||this.commandFor(e)&&(e.autoAt=t.time+2,this.advise(e,!0));this.stepVehicles(e),this.stepClosures()}checkStrikes(e){let t=this.sim;for(let n of t.flights){if(e.checked.has(n.id)||!(n.stage===`takeoff`&&n.spd>18||n.stage===`rollout`&&n.spd>20||n.stage===`final`||n.stage===`climb`||n.stage===`goAround`)||Od(n.x,n.z,e.x,e.z)>e.r+40+n.type.span/2)continue;let r=n.onGround?0:n.alt;if(Math.abs(r-e.alt)>(e.alt>0?45:30))continue;e.checked.add(n.id);let i=_f[e.kind].strike*(e.advised.has(n.id)?.55:1)*(e.state===`air`?1.15:1);if(this.rng.chance(i)){this.strike(n,e);return}e.state===`ground`&&(e.state=`air`,e.alt=22,e.tSettle=t.time+this.rng.range(60,100))}}strike(e,t){let n=this.sim,r=_f[t.kind],i=t.rwy;e.birdStrike=!0,t.struck=!0,this.scatter(t);let a=t.advised.has(e.id),o=n.station(`TWR`);e.stage===`takeoff`&&e.onGround&&e.spd<e.type.vr*.514444*.85?(e.abort=!0,e.clr.takeoff=!1,n.pilotSay(e,$(o,e.tel,`rejecting, bird strike`),.4),this.close(i,`${e.cs} rejected its takeoff after a bird strike`,e.id)):e.isDep?(e.emergency=!0,n.pilotSay(e,$(o,e.tel,`we hit some ${r.word} on the way up, engine's running rough, we'll want to come back`),.8),this.close(i,`${e.cs} hit birds on departure`,e.id)):(n.pilotSay(e,$(o,e.tel,`we just took a bird strike, continuing to land`),.6),this.close(i,`${e.cs} hit birds on landing`,e.id)),n.isPlayer(`TWR`)?n.incident(`Bird strike`,`${e.cs} hit ${r.word}${a?``:` with no bird advisory`}`,a?80:220,`bird-${e.id}-${t.id}`,e):n.alert(`warn`,`${e.cs} hit ${r.word}`,e)}onGone(e){e.isDep&&e.birdStrike&&e.stage===`gone`&&this.sim.scheduleReturn(e)}stepVehicles(e){let t=this.sim;for(let n of this.vehicles){if(n.state===`done`)continue;if(n.state===`hazing`){if(n.spd=0,t.time-n.t>7){let e=n.flock;e.state!==`scatter`&&e.state!==`gone`&&(this.scatter(e),e.byPlayer&&!e.struck&&t.addScore(50,`Birds dispersed (${e.short})`),t.alert(`good`,`Wildlife patrol has the ${_f[e.kind].word} moving off ${e.short}.`));let r=new Pd;for(let e=n.path.count-1;e>=0;e--)r.push(n.path.x[e],n.path.z[e]);let i=n.path.length;n.holds=n.holds.map(e=>({s:i-e.s,rwy:e.rwy})).sort((e,t)=>e.s-t.s),n.path=r,n.s=0,n.state=`returning`}continue}let r=n.path.length;for(let e of n.holds){if(e.s<n.s-1)continue;let i=t.model.runways.find(t=>t.ref===e.rwy);if(i&&this.runwayBusy(i)&&e.s-n.s<60){r=Math.min(r,e.s-8);break}}let i=n.kind===`sweep`?22:19,a=r-n.s,o=a<1?0:Math.min(i,Math.sqrt(4.4*Math.max(0,a-.5)));n.spd+=bd(o-n.spd,-4*e,2.2*e),n.s=Math.min(r,n.s+Math.max(0,n.spd)*e);let s=n.path.at(n.s);n.x=s.x,n.z=s.z,Math.hypot(s.dx,s.dz)>.1&&(n.hdg=Math.atan2(s.dx,-s.dz)),n.s>=n.path.length-1.5&&(n.kind===`patrol`&&n.state===`driving`?(n.state=`hazing`,n.t=t.time):n.state=`done`)}for(let e=this.vehicles.length-1;e>=0;e--)this.vehicles[e].state===`done`&&this.vehicles.splice(e,1)}runwayBusy(e){let t=this.sim;return t.arrivalWithin(e,4630)?!0:t.flights.some(t=>(t.stage===`takeoff`||t.stage===`rollout`||t.stage===`lineup`||t.stage===`luaw`)&&t.rwyEnd?.rwy===e)}stepClosures(){let e=this.sim;for(let[t,n]of this.closures)if(e.time>=n.until)this.closures.delete(t),e.alert(`good`,`Runway ${t.ref} is open again: sweep complete.`),e.crewSay(`${t.ref} is back open.`);else{if(!n.sweep&&e.time>=n.tSweep&&!e.flights.some(n=>n.onGround&&e.onRunwayBody(n,t)&&n.stage!==`holdCross`&&n.stage!==`reqDeparture`)){let r=new Pd;r.push(t.a.x+t.ux*30,t.a.z+t.uz*30),r.push(t.b.x-t.ux*30,t.b.z-t.uz*30),n.sweep={id:yf++,kind:`sweep`,path:r,s:0,x:r.x[0],z:r.z[0],hdg:0,spd:0,holds:[],state:`driving`,t:e.time,flock:null,rwy:t},this.vehicles.push(n.sweep),n.until=Math.max(n.until,e.time+r.length/20+12)}for(let r of e.flights)r.id===n.exempt||r.isDep||(r.stage===`rollout`&&r.rwyEnd?.rwy===t&&e.time-r.tStage<.2&&e.isPlayer(`TWR`)&&e.incident(`Closed runway`,`${r.cs} landed on closed runway ${t.ref}`,300,`closed-${r.id}`,r),!e.isPlayer(`TWR`)&&r.stage===`final`&&r.rwyEnd?.rwy===t&&r.distThr<4630&&e.issue(r,`goaround`,!0))}}},xf=[{cs:`AF1`,tel:{text:`Air Force One`,say:`Air Force One`},type:`B744`,typeName:`VC-25A (Boeing 747)`,who:`the President`,w:.45,airline:{code:`AF1`,name:`Air Force One`,tel:`Air Force`,body:`#f3f5f7`,belly:`#7fb3d8`,tail:`#f3f5f7`,accent:`#1b3b6f`,style:`belly`}},{cs:`AF2`,tel:{text:`Air Force Two`,say:`Air Force Two`},type:`B752`,typeName:`C-32A (Boeing 757)`,who:`the Vice President`,w:.25,airline:{code:`AF2`,name:`Air Force Two`,tel:`Air Force`,body:`#f3f5f7`,belly:`#7fb3d8`,tail:`#f3f5f7`,accent:`#1b3b6f`,style:`belly`}},{cs:`GAF001`,tel:{text:`German Air Force 001`,say:`German Air Force zero zero one`},type:`A359`,typeName:`Airbus A350`,who:`the German Chancellor`,w:.15,airline:{code:`GAF`,name:`German Air Force`,tel:`German Air Force`,body:`#f4f5f6`,belly:`#c9ced3`,tail:`#f4f5f6`,accent:`#d22f27`,style:`stripe`}},{cs:`JAF001`,tel:{text:`Japanese Air Force 001`,say:`Japanese Air Force zero zero one`},type:`B77W`,typeName:`Boeing 777`,who:`the Prime Minister of Japan`,w:.15,airline:{code:`JAF`,name:`Japanese Air Force`,tel:`Japanese Air Force`,body:`#f6f6f6`,belly:`#f6f6f6`,tail:`#f6f6f6`,accent:`#c8102e`,style:`stripe`}}],Sf=300,Cf=150,wf=140,Tf=class e{sim;def;end;stand;tLand;stage=`scheduled`;incidents=0;static plan(t,n,r){let i=n===`random`?r.next():n/100;if(!(i>0)||!r.chance(i)||!t.arrEnds.length)return null;let a=t.shiftEnd;if(a<420)return null;let o=r.next(),s=xf.find(e=>(o-=e.w)<0)??xf[0],c=[s,...xf.filter(e=>e!==s).sort((e,t)=>Hd[e.type].span-Hd[t.type].span)];for(let n of c){let i=Hd[n.type],o=t.vipStand(i);if(!o)continue;let s=t.arrEnds[0],c=Math.min(a-200,Math.max(360,a*r.range(.35,.62)));return new e(t,n,s,o,c)}return null}constructor(e,t,n,r,i){this.sim=e,this.def=t,this.end=n,this.stand=r,this.tLand=i;let a=Hd[t.type];e.occupy(r,{cs:t.cs,type:a});let o=i+wf;for(let t of[...e.slots].sort((e,t)=>e.tThr-t.tThr))t.tThr>i-Cf&&t.tThr<i+wf&&(t.tThr=o,o+=45);let s={tSpawn:0,tThr:i,end:n,entry:{w:1,airline:void 0,types:[t.type],dests:[`KADW`]},type:a,side:1,callsign:{cs:t.cs,tel:t.tel,airline:t.airline},origin:t.cs.startsWith(`AF`)?`KADW`:t.cs===`GAF001`?`EDDB`:`RJTT`,stand:r,vip:!0};e.slots.push(s),e.sequence(new Map),this.tLand=s.tThr}brief(){return{cs:this.def.cs,tel:this.def.tel.text,typeName:this.def.typeName,who:this.def.who,tLand:this.tLand,tStop:this.tLand-Sf,runway:this.end.id,stand:this.stand.ref}}flight(){return this.sim.flights.find(e=>e.vip)??null}groundStop(){return this.stage===`stopped`}noteIncident(){this.incidents++}step(){let e=this.sim,t=e.time,n=this.flight();n&&(this.tLand=n.tThreshold);let r=this.def.tel.text;switch(this.stage){case`scheduled`:t>=this.tLand-Sf-120&&(this.stage=`warned`,e.crewSay(`Heads up: ${r} is about seven minutes out. Ground stop for departures in two minutes.`),e.alert(`info`,`${r} (${this.def.who}) lands runway ${this.end.id} in about 7 minutes. Departure ground stop in 2 minutes.`));break;case`warned`:t>=this.tLand-Sf&&(this.stage=`stopped`,e.crewSay(`Ground stop is in effect. Nothing rolls until ${r} is clear of the runway.`),e.alert(`warn`,`Ground stop: no departures until ${r} is clear of runway ${this.end.id}.`));break;case`stopped`:n&&(n.stage===`vacated`||n.stage===`reqTaxiIn`||n.stage===`taxiIn`||n.stage===`arrived`)&&(this.stage=`lifted`,e.alert(`good`,`${r} is clear of the runway. Ground stop lifted.`),e.crewSay(`Ground stop's lifted, let's get them moving.`));break;case`lifted`:n&&n.stage===`arrived`&&(this.stage=`parked`,this.incidents||e.addScore(300,`Clean VIP movement: ${r}`,n),e.alert(`good`,`${r} is on the ramp with the motorcade.`,n))}}},Ef={light:{scale:.65,extra:-1,waves:!1},normal:{scale:1,extra:0,waves:!1},busy:{scale:1.35,extra:1,waves:!1},holiday:{scale:1.7,extra:2,waves:!0}},Df=1.05,Of=new Set([`static`,`parked`,`reqClearance`,`cleared`,`reqPush`,`arrived`]),kf={easy:30,medium:25,hard:20},Af=class{model;cfg;opts;rng;time=0;flights=[];events=[];score={points:0,departures:0,arrivals:0,incidents:[],goArounds:0,readbackCatches:0,readbackMisses:0,responses:[]};shiftEnd;arrEnds;depEnds;activeRunways;selected=null;weather;atis;wildlife;vip;slots=[];radioQ=[];busy=new Map;lastDeparture=new Map;incidentKeys=new Set;usedCallsigns=new Set;finalTimeCache=new Map;wind;tmpA={ax:0,az:0,bx:0,bz:0};constructor(e,t,n){this.model=e,this.cfg=t,this.opts=n,this.rng=new Md(n.seed),this.shiftEnd=n.shiftMinutes*60,this.weather=new gf(n.forecast,this.shiftEnd,new Md(n.seed^24301)),this.atis=t.atis,this.wind={...t.wind},this.arrEnds=t.arrRunways.map(t=>e.ends.get(t)).filter(e=>!!e),this.depEnds=t.depRunways.map(t=>e.ends.get(t)).filter(e=>!!e),this.activeRunways=new Set([...this.arrEnds,...this.depEnds].map(e=>e.rwy)),this.buildSchedule(),this.seedScenario(),this.wildlife=new bf(this,new Md(n.seed^45357)),this.vip=Tf.plan(this,n.vipChance,new Md(n.seed^1823))}vipBrief(){return this.vip?.brief()??null}vipStand(e){let t=this.model.stands.filter(t=>this.fits(t,e));if(!t.length)return null;let n=this.model.stands.filter(e=>e.kind===`gate`),r=n.reduce((e,t)=>e+t.gx,0)/Math.max(1,n.length),i=n.reduce((e,t)=>e+t.gz,0)/Math.max(1,n.length),a=t.filter(e=>e.kind===`ramp`);return(a.length?a:t).reduce((e,t)=>Od(t.gx,t.gz,r,i)>Od(e.gx,e.gz,r,i)?t:e)}scheduleReturn(e){let t={w:1,airline:e.airline?.code,types:[e.type.icao],dests:[this.cfg.icao]},n=this.arrEnds.find(e=>!this.wildlife.closed(e.rwy))??this.arrEnds[0];if(!n)return;let r=this.time+60,i=r+this.timeToThreshold(e.type);for(let e of this.slots)e.end===n&&Math.abs(e.tThr-i)<100&&(e.tThr=i+100);this.slots.push({tSpawn:r,tThr:i,end:n,entry:t,type:e.type,side:this.rng.chance(.5)?1:-1,callsign:{cs:e.cs,tel:e.tel,airline:e.airline},origin:this.cfg.icao,emergency:!0}),this.sequence(new Map),this.alert(`warn`,`${e.cs} is declaring an emergency and returning to land runway ${n.id}.`,e)}isPlayer(e){return this.opts.playerPositions.includes(e)}station(e){let t=this.cfg.facility;switch(e){case`CD`:return this.cfg.freqs.cd===this.cfg.freqs.gnd?`${t} Ground`:`${t} Clearance`;case`GND`:return`${t} Ground`;case`TWR`:return`${t} Tower`;case`DEP`:return this.cfg.depFacility;case`APP`:return this.cfg.appFacility;default:return``}}freqOf(e){let t=this.cfg.freqs;return e===`CD`?t.cd:e===`GND`?t.gnd:e===`TWR`?t.twr:e===`DEP`?t.dep:t.app}destName(e){return ld[e]??e}windTx(){let e=this.wind.gust,t=e&&this.rng.chance(.6)?e:void 0,n=Math.max(1,Math.round(this.wind.kt+this.rng.range(-2,2)));return lf(this.wind.dir+Math.round(this.rng.range(-1,1))*10,n,t)}trueHdg(e){return((e+this.cfg.magVar)*hd+Math.PI*4)%(Math.PI*2)}magDeg(e){return((e/hd-this.cfg.magVar)%360+360)%360}rwyActive(e){return this.activeRunways.has(e)}emit(e){this.events.push(e)}alert(e,t,n=null){this.emit({type:`alert`,level:e,text:t,flight:n})}addScore(e,t,n=null){e&&(this.score.points+=e,this.emit({type:`score`,delta:e,reason:t,flight:n}))}incident(e,t,n,r,i){this.incidentKeys.has(r)||(this.incidentKeys.add(r),this.score.incidents.push({t:this.time,kind:e,text:t,points:n}),this.addScore(-n,e,i),this.alert(`bad`,t,i),this.crewSay(`Air King! ${t}`))}words(e){return e.split(/\s+/).length}channel(e){return e===`OFF`?`cab`:this.freqOf(e)}queueRadio(e,t,n,r=!1){let i=.45+this.words(e.say)*.3,a=this.channel(e.pos),o=this.busy.get(a)??0,s=r?this.time+t:Math.max(this.time+t,o+.35);this.busy.set(a,Math.max(o,s+i));let c={at:s,ev:e,dur:i,then:n};return this.radioQ.push(c),c}channelBusy(e){return(this.busy.get(this.channel(e))??0)>this.time}atcSay(e,t,n,r){this.queueRadio({type:`radio`,who:r?`crew`:`atc`,pos:t,station:this.station(t),flight:e,text:n.text,say:n.say,voice:r?100+[`CD`,`GND`,`TWR`].indexOf(t):-1,player:!r},0,void 0,!r)}pilotSay(e,t,n=1.2,r){let i=e.freq===`OFF`?`GND`:e.freq;return this.queueRadio({type:`radio`,who:`pilot`,pos:i,station:this.station(i),flight:e,text:t.text,say:t.say,voice:e.voice,player:!1},n+this.rng.range(0,.8),r)}call(e,t,n,r,i,a=1.2){let o={kind:t,pos:n,t0:1/0,label:r,nag:0,lastNag:1/0,heard:!1};e.req=o,o.call=this.pilotSay(e,i,a,()=>{e.req===o&&(o.heard=!0,o.t0=this.time,o.lastNag=this.time)})}crewSay(e){this.queueRadio({type:`radio`,who:`crew`,pos:`OFF`,station:`Cab`,flight:null,text:e,say:e.replace(/Air King!/,`Air King,`),voice:99,player:!1},.3,void 0,!0)}pickEntry(e){return this.rng.weighted(e.map(e=>({w:e.w,v:e})))}makeCallsign(e){for(let t=0;t<50;t++){if(e.airline){let t=Gd[e.airline],[n,r]=e.flightRange??[100,2999],i=this.rng.int(n,r),a=`${t.code}${i}`;if(this.usedCallsigns.has(a))continue;return this.usedCallsigns.add(a),{cs:a,tel:{text:`${t.tel} ${i}`,say:`${t.tel.toLowerCase()} ${tf(i)}`},airline:t}}let t=`ABCDEFGHJKLMNPRSTUVWXYZ`,n=this.rng.int(100,989),r=t[this.rng.int(0,22)]+t[this.rng.int(0,22)],i=`N${n}${r}`;if(!this.usedCallsigns.has(i))return this.usedCallsigns.add(i),{cs:i,tel:{text:`November ${n}${r}`,say:`november ${$d(String(n))} ${$d(r)}`},airline:null}}return{cs:`N1AK`,tel:{text:`November 1AK`,say:`november one alpha kilo`},airline:null}}heavyTel(e){e.type.wake===`HEAVY`&&!e.tel.text.endsWith(`Heavy`)?e.tel={text:e.tel.text+` Heavy`,say:e.tel.say+` heavy`}:e.type.wake===`SUPER`&&!e.tel.text.endsWith(`Super`)&&(e.tel={text:e.tel.text+` Super`,say:e.tel.say+` super`})}squawk(){for(;;){let e=[this.rng.int(1,6),this.rng.int(0,7),this.rng.int(0,7),this.rng.int(0,7)].join(``);if(![`1200`,`7500`,`7600`,`7700`].includes(e))return e}}sidFor(e,t){let n=this.cfg.sids;return n.find(n=>n.dests.includes(e)&&(!t||n.runways.includes(t.id)))??n.find(t=>t.dests.includes(e))??n[0]}fits(e,t){if(e.occupant||t.span>e.maxSpan+2||e.kind===`gate`&&t.length>e.depth-4||e.kind===`ramp`&&t.length>e.depth+20)return!1;let n=jf(e,t.span,t.length),r=this.leadIn(e);for(let i of this.model.stands){if(i===e||!i.occupant||!i.occSpan||Math.abs(i.gx-e.gx)>220||Math.abs(i.gz-e.gz)>220)continue;let a=jf(i,i.occSpan,i.occLen);if(Nf(n,a)<4.5||Nf([r],a)<t.span/2+3||Nf(n,[this.leadIn(i)])<i.occSpan/2+3)return!1}return!0}leadIn(e){let t=this.model.nodes[e.junction],n=this.model.nodes[e.node];return{ax:t.x,az:t.z,bx:n.x,bz:n.z}}occupy(e,t){e.occupant=t.cs,e.occSpan=t.type.span,e.occLen=t.type.length}vacate(e){e&&(e.occupant=null,e.occSpan=0,e.occLen=0)}freeStand(e,t,n){let r=this.model.stands.filter(t=>this.fits(t,e));if(!r.length)return null;let i=r.filter(e=>t||n?e.kind===`ramp`:e.kind===`gate`),a=i.length?i:r;return a[this.rng.int(0,a.length-1)]}typeFrom(e){return Hd[this.rng.pick(e.types)]??Hd.A320}timeToThreshold(e){let t=e.icao,n=this.finalTimeCache.get(t);if(n!==void 0)return n;let r=8*gd/(210*vd);for(let t=11*gd;t>0;t-=50)r+=50/this.finalSpeed(e,t);return this.finalTimeCache.set(t,r),r}finalSpeed(e,t){let n=e.vapp*vd,r=t/gd;return r>9?Math.max(n,200*vd):r>6?Math.max(n,(170+(r-6)*10)*vd):r>4?Math.max(n,(n/vd+12+(r-4)*((170-n/vd-12)/2))*vd):r>3?n+(r-3)*12*vd:n}buildSchedule(){let e=this.cfg,t=this.shiftEnd,n=Ef[this.opts.traffic],r=this.rng.range(0,Math.PI*2),i=e=>n.waves?1+.5*Math.sin(Math.PI*2*e/960+r):1,a=3600/(e.rate*(1-e.arrivalShare)*n.scale),o=40+this.rng.range(0,a*.5),s=Math.floor(this.model.stands.length*.6),c=0;for(;o<t-150&&c<s;){let t=this.pickEntry(this.usable(e.departures)),n=this.typeFrom(t),r=this.freeStand(n,!t.airline,!!(t.airline&&Gd[t.airline]?.cargo));if(r){let e=this.makeDeparture(t,n,r);e.tReady=o,c++}o+=a/i(o)*this.rng.range(.6,1.4)}let l=3600/(e.rate*e.arrivalShare*n.scale),u=160+this.rng.range(0,l*.4),d=0;for(;u<t+60;){let t=this.pickEntry(this.usable(e.arrivals)),n=this.typeFrom(t),r=this.arrEnds[d++%this.arrEnds.length],a=this.makeCallsign(t),o=this.rng.pick(t.dests);this.slots.push({tSpawn:0,tThr:u,end:r,entry:t,type:n,side:this.rng.chance(.5)?1:-1,callsign:a,origin:o}),u+=l/i(u)*this.rng.range(.7,1.3)}this.sequence(new Map);let f=this.slots.length+4,p=this.model.stands.filter(e=>e.kind===`gate`);for(let e=p.length-1;e>0;e--){let t=this.rng.int(0,e);[p[e],p[t]]=[p[t],p[e]]}for(let t of p){if(t.occupant||!this.rng.chance(.5))continue;if(this.model.stands.filter(e=>!e.occupant).length<=f)break;let n=this.pickEntry(e.departures.filter(e=>e.airline)),r=this.typeFrom(n);if(!this.fits(t,r))continue;let i=this.makeDeparture(n,r,t);i.stage=`static`,i.tReady=1/0}}sequence(e){this.slots.sort((e,t)=>e.tThr-t.tThr);for(let t of this.slots){let n=e.get(t.end);if(n){let e=(Math.max(3,Wd(n.type.wake,t.type.wake))+.6)*gd/(t.type.vapp*vd)+12;t.tThr-n.t<e&&(t.tThr=n.t+e)}e.set(t.end,{t:t.tThr,type:t.type}),t.tSpawn=t.tThr-this.timeToThreshold(t.type)}this.slots.sort((e,t)=>e.tSpawn-t.tSpawn)}finalTime(e,t){let n=0;for(let r=t;r>0;r-=50)n+=Math.min(50,r)/this.finalSpeed(e,r);return n}distForTime(e,t){let n=0,r=0;for(;n<t&&r<25928;)r+=50,n+=50/this.finalSpeed(e,r);return r}usable(e){let t=this.model.stands.some(e=>e.kind===`ramp`),n=e.filter(e=>t||e.airline);return n.length?n:e}makeDeparture(e,t,n){let{cs:r,tel:i,airline:a}=this.makeCallsign(e),o=this.rng.pick(e.dests),s=new qd(r,i,t,a,!0,o,this.rng.int(0,7));if(s.jitter=this.rng.next(),this.heavyTel(s),s.stand=n,this.occupy(n,s),s.squawk=this.squawk(),n.kind===`ramp`){let e=Math.min(n.depth-6,t.length-t.noseGear+3);s.placeNose(n.gx+n.nx*e,n.gz+n.nz*e,Ed(n.nx,n.nz))}else{let e=3.5+t.noseGear;s.placeNose(n.gx+n.nx*e,n.gz+n.nz*e,Ed(-n.nx,-n.nz))}return s.stage=`parked`,s.freq=`OFF`,s.lights.nav=!0,s.rwyEnd=this.chooseDepEnd(s),s.sid=this.sidFor(o,s.rwyEnd),this.flights.push(s),s}chooseDepEnd(e){if(this.depEnds.length===1||!e.stand)return this.depEnds[0];let t=this.depEnds[0],n=1/0;for(let r of this.depEnds){let i=Od(r.x,r.z,e.stand.gx,e.stand.gz)+Od(r.rwy.cx,r.rwy.cz,e.stand.gx,e.stand.gz)*.5;i<n&&(n=i,t=r)}return t}seedScenario(){let e=this.cfg.difficulty,t=Ef[this.opts.traffic].extra,n=new Map,r=this.slots.shift();if(r){r.tThr=this.finalTime(r.type,7.2*gd),this.spawnArrival(r,7.2*gd),n.set(r.end,{t:r.tThr,type:r.type});let i=bd((e===`easy`?0:1)+t,0,3);this.slots.sort((e,t)=>e.tThr-t.tThr);for(let e=0;e<i&&e<this.slots.length;e++)this.slots[e].tThr=r.tThr+20*(e+1);this.sequence(n)}let i=()=>{let e=this.pickEntry(this.usable(this.cfg.departures).filter(e=>e.airline)),t=this.typeFrom(e),n=this.freeStand(t,!1,!1);if(!n)return null;let r=this.makeDeparture(e,t,n);return r.tReady=1/0,r},a=[e=>this.placeAtDepartureHold(e),e=>this.placeAfterPush(e),e=>{e.clr.ifr=!0,e.stage=`cleared`,e.tTimer=12,e.freq=`CD`},e=>e.tReady=25,e=>e.tReady=55],o=bd((e===`easy`?1:e===`medium`?2:3)+t,1,a.length);for(let e=0;e<o;e++){let t=i();if(!t)break;a[e](t)}}upcoming(e=900){return this.slots.filter(t=>t.tThr-this.time<=e&&t.tThr-10<=this.shiftEnd+120).sort((e,t)=>e.tThr-t.tThr)}expectedArrivals(){return this.flights.filter(e=>!e.isDep&&(e.stage===`inbound`||e.stage===`final`||e.stage===`goAround`)).length+this.slots.filter(e=>e.tThr<=this.shiftEnd).length}placeAtDepartureHold(e){let t=e.rwyEnd,n=this.model.departureEntries(t);if(!n.length||!e.stand)return;let r=this.model.nodes[n[0].hold],i=r.x,a=r.z;for(let e of r.edges){let n=this.model.edges[e];if(n.zones.includes(t.rwy))continue;let o=this.model.nodes[this.model.edgeOther(n,r.id)];i=o.x,a=o.z;break}let o=Math.hypot(r.x-i,r.z-a)||1,s=(r.x-i)/o,c=(r.z-a)/o;this.vacate(e.stand),e.stand=null,e.placeNose(r.x-s*3,r.z-c*3,Ed(s,c)),e.clr.ifr=e.clr.push=e.clr.taxi=!0,e.engines=!0,e.lights.beacon=!0,e.freq=`TWR`,e.path=new Pd([r.x-s*3,r.z-c*3,r.x,r.z]),e.ps=0,e.stopS=e.path.length,e.route={edges:[],nodes:[r.id],len:0,names:[],crossings:[]},this.setStage(e,`reqDeparture`),this.call(e,`departure`,`TWR`,`Ready ${t.id}`,$(this.station(`TWR`),e.tel,{text:`holding short runway ${t.id}, ready for departure`,say:`holding short runway ${nf(t.id)}, ready for departure`}),2.5)}placeAfterPush(e){let t=e.stand;if(!t)return;let n=this.planTaxiOut(e,this.model.nodes[t.junction].id,void 0);if(!n)return;let r=this.model.nodes[t.junction],i=this.model.nodes[n.nodes[1]??n.nodes[0]],a=Math.hypot(i.x-r.x,i.z-r.z)||1,o=(i.x-r.x)/a,s=(i.z-r.z)/a;this.vacate(t),e.placeNose(r.x-o*4,r.z-s*4,Ed(o,s)),e.clr.ifr=e.clr.push=!0,e.engines=!0,e.lights.beacon=!0,e.freq=`GND`,this.setStage(e,`reqTaxi`),this.call(e,`taxi`,`GND`,`Ready to taxi`,$(this.station(`GND`),e.tel,`ready to taxi`),6)}spawnArrival(e,t){let n=e.callsign??this.makeCallsign(e.entry),r=e.origin??this.rng.pick(e.entry.dests),i=new qd(n.cs,n.tel,e.type,n.airline,!1,r,this.rng.int(0,7));i.jitter=this.rng.next(),e.vip?i.vip=!0:this.heavyTel(i),e.emergency&&(i.emergency=!0);let a=e.end;i.rwyEnd=a,i.tThreshold=e.tThr,i.squawk=this.squawk(),i.engines=!0,i.lights={nav:!0,beacon:!0,strobe:!0,landing:!0,taxi:!1,logo:!0},i.onGround=!1,i.gearDown=!1;let[o,s]=[a.ux,a.uz];if(t!==void 0)i.x=a.thrX-o*t,i.z=a.thrZ-s*t,i.hdg=a.hdg,i.alt=this.glideAlt(t),i.spd=this.finalSpeed(i.type,t),i.navMode=`loc`,i.gearDown=t<6*gd;else{let t=e.side,n=a.thrX-o*11*gd,r=a.thrZ-s*11*gd,c=-s*t,l=o*t;i.x=n+c*8*gd,i.z=r+l*8*gd,i.hdg=Ed(-c,-l),i.alt=3e3*_d,i.spd=210*vd,i.navMode=`hdg`}i.tgtHdg=i.hdg,i.tgtAlt=i.alt,i.tgtSpd=i.spd,i.freq=`APP`,this.setStage(i,`inbound`);let c=!e.entry.airline,l=!!(e.entry.airline&&Gd[e.entry.airline]?.cargo),u=e.stand??this.freeStand(i.type,c,l);return u&&(i.stand=u,this.occupy(u,i)),this.flights.push(i),i}glideAlt(e){return Math.max(0,(e+300)*Math.tan(3*hd))}request(e,t,n,r){e.req={kind:t,pos:n,t0:this.time,label:r,nag:0,lastNag:this.time,heard:!0}}resolve(e,t){let n=e.req;if(!n)return;if(e.req=null,!n.heard){let e=this.radioQ.indexOf(n.call);e>=0&&this.radioQ.splice(e,1);return}let r=this.time-n.t0;if(!t&&this.isPlayer(n.pos)){this.score.responses.push(r);let t=kf[this.cfg.difficulty];if(r>t){let n=Math.round((r-t)*.6);n>0&&this.addScore(-n,`Delay ${e.cs} ${Math.round(r)}s`,e)}}}setStage(e,t){e.stage=t,e.tStage=this.time}requests(){return this.flights.filter(e=>e.req&&e.req.heard&&this.isPlayer(e.req.pos)).sort((e,t)=>e.req.t0-t.req.t0)}update(e){if(e<=0)return;let t=Math.ceil(e/.1),n=e/t;for(let e=0;e<t;e++)this.step(n)}step(e){for(this.time+=e,this.weather.update(this.time,e),this.weather.changed()&&(this.atis=String.fromCharCode((this.atis.charCodeAt(0)-65+1)%26+65),this.emit({type:`alert`,level:`info`,text:`Weather: ${this.weather.words()}. ATIS ${this.atis} is current.`,flight:null}));this.slots.length&&this.slots[0].tSpawn<=this.time;){let e=this.slots.shift();if(e.tThr-10>this.shiftEnd+120)continue;let t=e.tThr-this.time;t<this.timeToThreshold(e.type)-20?this.spawnArrival(e,bd(this.distForTime(e.type,t),4*gd,14*gd)):this.spawnArrival(e)}for(let e=0;e<this.radioQ.length;e++){let t=this.radioQ[e];t.at<=this.time&&(this.radioQ.splice(e--,1),this.emit(t.ev),t.then?.())}for(let t of this.flights)this.stepFlight(t,e);this.wildlife.step(e),this.vip?.step(),this.checkRunways(),this.checkAirborne(),this.checkDeadlocks(),this.automation(),this.nags(),this.flights=this.flights.filter(e=>e.stage!==`gone`||(this.wildlife.onGone(e),this.selected===e&&(this.selected=null),this.routeCache.delete(e),!1))}get over(){return this.time>=this.shiftEnd}grip(){return 1-.24*this.weather.state.wet}stepFlight(e,t){switch(e.stage){case`static`:return;case`parked`:if(this.time>=e.tReady&&this.time<this.shiftEnd-60){e.freq=`CD`,this.setStage(e,`reqClearance`);let t=e.stand?.kind===`gate`?{text:`gate ${e.stand.ref}`,say:`gate ${this.gateSay(e.stand.ref)}`}:{text:`on the ramp`,say:`on the ramp`};this.call(e,`clearance`,`CD`,`IFR to ${e.other}`,$(this.station(`CD`),e.tel,{text:`IFR to ${this.destName(e.other)}, ${t.text}, with information ${this.atis}`,say:`I F R to ${this.destName(e.other)}, ${t.say}, with information ${Qd(this.atis)}`}),.5)}return;case`cleared`:this.time>=e.tTimer&&(e.freq=`GND`,e.stand?.kind===`ramp`||e.type.wake===`SMALL`?(e.engines=!0,e.lights.beacon=!0,this.setStage(e,`reqTaxi`),this.call(e,`taxi`,`GND`,`Ready to taxi`,$(this.station(`GND`),e.tel,e.stand?`at the ramp, ready to taxi`:`ready to taxi`))):(this.setStage(e,`reqPush`),this.call(e,`push`,`GND`,`Push ${e.stand?.ref??``}`,$(this.station(`GND`),e.tel,{text:`gate ${e.stand?.ref}, ready to push`,say:`gate ${this.gateSay(e.stand?.ref??``)}, ready to push`}))));return;case`pushing`:this.pushStep(e,t);return;case`startup`:this.time>=e.tTimer&&(this.setStage(e,`reqTaxi`),this.call(e,`taxi`,`GND`,`Ready to taxi`,$(this.station(`GND`),e.tel,`ready to taxi`)));return;case`taxiOut`:case`taxiIn`:case`crossing`:this.taxiStep(e,t);return;case`lineup`:this.lineupStep(e,t);return;case`takeoff`:this.takeoffStep(e,t);return;case`climb`:this.climbStep(e,t);return;case`inbound`:case`final`:this.approachStep(e,t);return;case`rollout`:this.rolloutStep(e,t);return;case`goAround`:this.goAroundStep(e,t);return;case`arrived`:this.time-e.tStage>25&&(e.engines=!1,e.lights.beacon=!1,e.lights.taxi=!1,e.lights.logo=!1,e.stage=e.stand?`static`:`gone`);return;default:return}}gateSay(e){return e.replace(/([A-Za-z]*)(\d+)([A-Za-z]*)/,(e,t,n,r)=>`${t?$d(t)+` `:``}${n}${r?` `+$d(r):``}`)}pushStep(e,t){if(!e.path||this.time<e.tTimer)return;let n=e.path.length-e.ps,r=e.type.length-e.type.noseGear-e.type.wheelbase,i=this.trafficGap(e,e.path,e.ps,r,e.type.span*.4+2),a=Math.min(1.35,Math.sqrt(.7*Math.max(0,n)),(this.time-e.tTimer)*.4);i<20&&(a=Math.min(a,Math.max(0,(i-6)*.2))),e.spd=-a,e.followMainBackward(a*t),n<.05&&(e.spd=0,e.path=null,this.setStage(e,`startup`),e.tTimer=this.time+14+this.rng.range(0,12),e.engines=!0)}trafficGap(e,t,n,r,i){if(this.time<e.ghostUntil)return 1/0;let a=Math.min(t.length-n,25+e.spd*e.spd/2.4+30);if(a<=0)return 1/0;let o=1/0,s=null,c=this.tmpA,l=t.at(n);for(let u of this.flights)if(u!==e&&u.onGround&&u.stage!==`gone`&&!(this.time<u.ghostUntil&&u.blockedBy===e)&&!(Math.hypot(u.x-l.x,u.z-l.z)>a+r+u.type.length+10)){u.body(c);for(let l=3;l<=a;l+=4){let a=t.at(n+l);if(kd(a.x+a.dx*r*(e.spd<0?-1:1)*0,a.z+a.dz*r*0,c.ax,c.az,c.bx,c.bz).d<i){let e=l-r;e<o&&(o=e,s=u);break}}}return s&&o<40?e.blockedBy!==s&&(e.blockedBy=s,e.blockedSince=this.time):e.blockedBy=null,o}taxiStep(e,t){if(!e.path||this.time<e.tTimer)return;let n=e.path,r=n.length;for(let t of e.holds)if(!e.clr.cross.has(t.rwy)&&t.s-2>e.ps-1){r=Math.min(r,t.s-2.5);break}e.stage===`crossing`&&e.clearS>0&&(r=Math.min(r,e.clearS)),e.stopS=r;let i=r-e.ps,a=Math.min(e.vMax,n.vlimAt(e.ps)),o=n.nextTurn(e.ps,70,.4);if(o){let e=o.ang>1.3?4.2:o.ang>.8?5.5:7.5;a=Math.min(a,Math.sqrt(e*e+1.6*Math.max(0,o.d-4)))}a=Math.min(a,Math.sqrt(1.8*Math.max(0,i-.2)));let s=this.trafficGap(e,n,e.ps,e.type.noseGear,e.type.span*.38+2.5);s<1/0&&(a=Math.min(a,Math.sqrt(2.4*Math.max(0,s-10)))),e.atcHold&&(a=0);let c=a>e.spd?.65:2.2;e.spd+=bd(a-e.spd,-c*t,c*t),e.spd<.02&&a<=.01&&(e.spd=0),e.followNose(Math.min(e.spd*t,Math.max(0,r-e.ps))),e.lights.taxi=e.spd>.5||e.stage!==`taxiIn`,e.ps>=r-.25&&e.spd<.3&&this.reachedStop(e)}reachedStop(e){let t=e.path,n=e.holds.find(t=>!e.clr.cross.has(t.rwy)&&Math.abs(t.s-2.5-e.ps)<3);if(n&&e.stage!==`crossing`){if(e.stage===`holdCross`)return;let t=this.model.runways.find(e=>e.ref===n.rwy),r=this.model.nodes[n.node].hold?.twy||``,i=this.rwyActive(t)?`TWR`:`GND`;e.holdingFor=n.rwy;let a=e.stage;this.setStage(e,`holdCross`),e.tTimer=+(a===`taxiIn`),e.resume=a;let o=this.nearEndId(t,e.nx,e.nz);e.freq=i,this.call(e,`cross`,i,`Cross ${o}`,$(this.station(i),e.tel,{text:`holding short runway ${o}${r?` at ${r}`:``}`,say:`holding short runway ${nf(o)}${r?` at ${df([r])}`:``}`}))}else if(!(e.ps<t.length-.6&&e.stage!==`crossing`)){if(e.stage===`taxiOut`)e.spd=0,e.freq=`TWR`,this.setStage(e,`reqDeparture`),this.call(e,`departure`,`TWR`,`Ready ${e.rwyEnd.id}`,$(this.station(`TWR`),e.tel,{text:`holding short runway ${e.rwyEnd.id}, ready for departure`,say:`holding short runway ${nf(e.rwyEnd.id)}, ready for departure`}));else if(e.stage===`taxiIn`)e.spd=0,this.setStage(e,`arrived`),e.freq=`OFF`,e.lights.taxi=!1,this.score.arrivals++,this.isPlayer(`GND`)&&this.addScore(60,`${e.cs} on the gate`,e);else if(e.stage===`crossing`){e.spd=0,e.holdingFor=null,e.freq=`GND`,this.setStage(e,`reqTaxiIn`);let t=this.whereTx(e);this.call(e,`taxiIn`,`GND`,`Taxi to ${e.stand?.ref??`ramp`}`,$(this.station(`GND`),e.tel,{text:`clear of the runway, taxi to ${t.text}`,say:`clear of the runway, taxi to ${t.say}`}))}}}crossId(e){let t=e.crossings[0],n=this.model.nodes[t.hold];return this.nearEndId(t.rwy,n.x,n.z)}whereTx(e){return e.stand?.kind===`gate`?{text:`gate ${e.stand.ref}`,say:`gate ${this.gateSay(e.stand.ref)}`}:{text:`the ramp`,say:`the ramp`}}nearEndId(e,t,n){for(let t of[...this.arrEnds,...this.depEnds])if(t.rwy===e)return t.id;return Od(t,n,e.a.x,e.a.z)<Od(t,n,e.b.x,e.b.z)?e.a.id:e.b.id}routeToPath(e,t,n,r=18){let i=this.model,a=new Pd;t!==void 0&&n!==void 0&&a.push(t,n,5*vd);let o=[],s=new Map(e.crossings.map(e=>[e.hold,e.rwy]));for(let t=0;t<e.nodes.length;t++){let n=i.nodes[e.nodes[t]],c=t<e.edges.length?i.edges[e.edges[t]]:null,l=c?c.kind===`stand`?5*vd:c.kind===`taxilane`?11*vd:c.kind===`runway`?30*vd:r*vd:5*vd;a.push(n.x,n.z,l);let u=s.get(n.id);u&&o.push({s:a.length,rwy:u.ref,node:n.id})}return{path:a,holds:o}}planTaxiOut(e,t,n){let r=e.rwyEnd,i=this.model.departureEntries(r);if(!i.length)return null;let a=new Set(i.slice(0,4).map(e=>e.hold));return this.model.route({from:t,goal:e=>a.has(e.id),tx:r.x,tz:r.z,hdg:n,penalty:this.reservationPenalty(e)})}reservationPenalty(e){let t=new Map;for(let n of this.flights){if(n===e||!n.route||!n.onGround||![`taxiOut`,`taxiIn`,`crossing`,`holdCross`,`reqTaxi`,`reqTaxiIn`].includes(n.stage))continue;let r=n.route;for(let e=0;e<r.edges.length;e++){let n=this.model.edges[r.edges[e]].a===r.nodes[e];t.set(r.edges[e]*2+ +!n,1)}}return(e,n)=>t.has(e*2+ +!!n)?350:0}lineupStep(e,t){if(!e.path||this.time<e.tTimer)return;let n=e.path.length-e.ps,r=Math.min((e.clr.takeoff?13:10)*vd,Math.sqrt(1.4*Math.max(0,n))+(e.clr.takeoff?3:0)),i=e.path.nextTurn(e.ps,40,.4);i&&(r=Math.min(r,Math.sqrt(20.25+1.2*Math.max(0,i.d-3))));let a=this.trafficGap(e,e.path,e.ps,e.type.noseGear,e.type.span*.38+2.5);a<1/0&&(r=Math.min(r,Math.sqrt(2.4*Math.max(0,a-10)))),e.spd+=bd(r-e.spd,-2*t,.7*t),e.followNose(e.spd*t),e.lights.strobe=!0,e.lights.landing=e.clr.takeoff,n<.4&&(e.spd=0,e.clr.takeoff?this.beginTakeoff(e):this.setStage(e,`luaw`))}beginTakeoff(e){let t=e.rwyEnd,n=t.rwy,r=new Pd;r.push(e.nx,e.nz);let i=n.along(t,e.nx,e.nz),a=n.length-i+4e3;r.push(e.nx+t.ux*60,e.nz+t.uz*60),r.push(t.x+t.ux*(i+a),t.z+t.uz*(i+a)),e.path=r,e.ps=0,e.lights.landing=!0,e.lights.strobe=!0,e.lights.taxi=!1,this.setStage(e,`takeoff`),e.tTimer=this.time+2.5,e.tTakeoff=this.time,this.lastDeparture.set(n,{wake:e.type.wake,t:this.time,cs:e.cs}),e.holdingFor=null}takeoffStep(e,t){if(!e.path)return;let n=e.type;if(e.abort){e.spd=Math.max(0,e.spd-3.2*t),e.followNose(e.spd*t),e.spd<=.1&&(e.abort=!1,this.afterAbort(e));return}if(this.time<e.tTimer)return;let r=this.rollAccel(n,e.spd);e.spd+=r*t,e.followNose(e.spd*t);let i=n.vr*vd;e.spd>i&&(e.pitch=Math.min(.16,e.pitch+.06*t)),e.spd>i*Df&&(e.onGround=!1,e.navMode=`hdg`,e.tgtHdg=e.rwyEnd.hdg,e.tgtSpd=Math.min(250,n.vr+60)*vd,e.tgtAlt=(e.sid?.climbFt??3e3)*_d,e.vs=2,this.setStage(e,`climb`))}afterAbort(e){let t=e.rwyEnd,n=t.rwy.along(t,e.nx,e.nz),r=t.exits.find(e=>e.dist>n+30)??t.exits[t.exits.length-1];if(!r)return;let i=this.model.nodes[r.node],a=this.model.route({from:r.node,firstEdge:r.edge,goal:e=>!!e.hold&&e.hold.rwy===t.rwy,tx:i.x,tz:i.z}),o=new Pd;if(o.push(e.nx,e.nz,15*vd),o.push(i.x,i.z,12*vd),a){let e=this.routeToPath(a);o.append(e.path)}e.path=o,e.ps=0,e.holds=[],e.clr.takeoff=e.clr.luaw=e.clr.taxi=!1,e.route=null,this.setStage(e,`taxiOut`),e.rwyEnd=t,e.rtoReturn=!0}climbStep(e,t){let n=e.rwyEnd,r=e.sid,i=e.alt/_d;r&&i>r.turnAltFt&&Math.abs(Cd(e.tgtHdg-n.hdg))<.01&&(e.tgtHdg=this.trueHdg(r.turnHdg)),i>400&&(e.gearDown=!1),i>1e3&&e.tgtSpd<118.32212&&(e.tgtSpd=230*vd),e.flyStep(t),e.lights.landing=i<1e4;let a=Math.hypot(e.x,e.z);!e.handedOff&&i>350&&!e.req&&this.request(e,`handoff`,`TWR`,`Airborne → ${this.cfg.freqs.dep}`),!e.handedOff&&a>8334&&(e.handedOff=!0,e.req=null,e.freq=`DEP`,this.isPlayer(`TWR`)&&this.incident(`Late hand-off`,`${e.cs} wasn't switched to departure`,120,`late-${e.id}`,e)),e.handedOff&&this.time-e.tStage>30&&(e.tgtAlt=Math.max(e.tgtAlt,7e3*_d)),a>40744&&(e.stage=`gone`)}approachStep(e,t){let n=e.rwyEnd,r=e.x-n.thrX,i=e.z-n.thrZ,a=-(r*n.ux+i*n.uz),o=r*-n.uz+i*n.ux;if(e.distThr=a,e.navMode===`hdg`){let t=e.spd*e.spd/(9.81*Math.tan(25*hd))*1.05;Math.abs(o)<t+300&&(e.navMode=`loc`),e.tgtAlt=3e3*_d,e.tgtSpd=210*vd}if(e.navMode===`loc`){let t=bd(-o*.0022,-.6,.6);e.tgtHdg=(n.hdg+t+Math.PI*2)%(Math.PI*2);let r=this.glideAlt(Math.max(0,a));e.tgtAlt=Math.min(3e3*_d,r),e.tgtSpd=this.finalSpeed(e.type,Math.max(0,a));let i=this.precedingArrival(e);if(i){let t=Math.max(3,Wd(i.type.wake,e.type.wake))*gd;a-i.distThr<t+.4*1852&&(e.tgtSpd=Math.min(e.tgtSpd,Math.max(e.type.vapp*vd,i.spd-8*vd)))}}if(a<11112&&(e.gearDown=!0),e.flyStep(t),e.navMode===`loc`&&a<16668&&e.alt>this.glideAlt(a)-40){let n=this.glideAlt(Math.max(-400,a));e.alt+=(n-e.alt)*Math.min(1,t*.8),e.vs=-e.spd*Math.tan(3*hd),e.pitch=.04+(e.spd<80?.03:0)}if(e.stage===`inbound`&&a<(8+e.jitter*2.5)*1852&&Math.abs(o)<1111.2){e.freq=`TWR`,this.setStage(e,`final`);let t=Math.max(2,Math.round(a/gd));this.call(e,`landing`,`TWR`,`${n.id} final`,$(this.station(`TWR`),e.tel,{text:`${t} mile final runway ${n.id}`,say:`${$d(t)} mile final runway ${nf(n.id)}`}),.4)}if(e.stage===`final`){if(!e.clr.land&&a<2.3*1852&&e.req&&e.req.nag===0&&(e.req.nag=1,this.pilotSay(e,$(e.tel,{text:`short final ${n.id}, request landing clearance`,say:`short final ${nf(n.id)}, request landing clearance`}),.2)),a<833.4&&!e.decided){if(e.decided=!0,!e.clr.land){this.goAround(e,`no landing clearance`,!0);return}let t=this.runwayConflict(e,a/Math.max(30,e.spd));if(t){this.goAround(e,`${t.cs} on the runway`,!0);return}}a<0&&(e.pitch=.07,(e.alt<=.4||a<-650)&&this.touchdown(e))}}precedingArrival(e){let t=null;for(let n of this.flights)n===e||n.rwyEnd!==e.rwyEnd||n.stage!==`final`&&n.stage!==`inbound`||n.navMode!==`loc`||n.distThr<e.distThr&&(!t||n.distThr>t.distThr)&&(t=n);return t}goAround(e,t,n){this.setStage(e,`goAround`),e.navMode=`hdg`,e.tgtHdg=e.rwyEnd.hdg,e.tgtAlt=2e3*_d,e.tgtSpd=Math.max(e.type.vapp+25,160)*vd,e.vs=3,e.clr.land=!1,e.goArounds++,this.score.goArounds++,e.req=null,n&&(this.pilotSay(e,$(e.tel,`going around`),.1),t===`no landing clearance`?this.isPlayer(`TWR`)&&this.incident(`Go-around`,`${e.cs} went around: no landing clearance`,200,`ga-${e.id}-${e.goArounds}`,e):this.isPlayer(`TWR`)?this.incident(`Loss of separation`,`${e.cs} went around: ${t}`,400,`ga-${e.id}-${e.goArounds}`,e):this.alert(`warn`,`${e.cs} went around: ${t}`,e)),this.request(e,`handoff`,`TWR`,`Go-around → departure`),e.vip&&this.vip&&(this.vip.noteIncident(),this.isPlayer(`TWR`)&&this.incident(`VIP go-around`,`${e.cs} had to go around`,300,`vipga-${e.goArounds}`,e))}goAroundStep(e,t){if(e.flyStep(t),e.alt>120&&(e.gearDown=!1),e.handedOff&&this.time-e.tStage>50){e.stage=`gone`;let t=e.type,n={w:1,airline:e.airline?.code,types:[t.icao],dests:[e.other]},r=this.time+300+this.rng.range(0,120),i=e.vip?e.stand??void 0:void 0;this.slots.push({tSpawn:r,tThr:r+this.timeToThreshold(t),end:e.rwyEnd,entry:n,type:t,side:this.rng.chance(.5)?1:-1,callsign:{cs:e.cs,tel:e.tel,airline:e.airline},origin:e.other,stand:i,vip:e.vip,emergency:e.emergency}),this.slots.sort((e,t)=>e.tSpawn-t.tSpawn),i||this.vacate(e.stand)}}touchdown(e){let t=e.rwyEnd,n=t.rwy;e.onGround=!0,e.alt=0,e.vs=0,e.pitch=0,e.bank=0,e.lights.landing=!0;let r=Math.max(n.along(t,e.x,e.z),t.dispM+250),i=t.x+t.ux*r,a=t.z+t.uz*r;e.x=i,e.z=a,e.placeNose(i+t.ux*e.wb,a+t.uz*e.wb,t.hdg);let o=this.planExit(e,r+e.wb),s=new Pd;s.push(e.nx,e.nz,300);let c=[];if(o){let t=this.model.nodes[o.exit.node];s.push(t.x,t.z,300);let r=this.routeToPath(o.route,void 0,void 0,18),i=s.length;for(let e=1;e<r.path.count;e++)s.push(r.path.x[e],r.path.z[e],r.path.vl[e]);c=r.holds.map(e=>({...e,s:e.s+i})),e.route=o.route,e.exitNode=o.exit.node;let a=e.type.length-e.type.noseGear+6,l=s.length,u=o.route,d=i;for(let e=0;e<u.edges.length;e++){let t=this.model.edges[u.edges[e]],r=this.model.nodes[u.nodes[e+1]];if(d+=t.len,(!t.zones.includes(n)||r.hold&&r.hold.rwy===n)&&r.hold&&r.hold.rwy===n){l=d+a;break}}e.clearS=Math.min(l,s.length)}else s.push(t.other.x,t.other.z,10),e.clearS=s.length;e.path=s,e.ps=0,e.holds=c.filter(e=>e.rwy!==n.ref),e.spd=Math.max(e.spd,e.type.vapp*vd*.95),e.vMax=1e3,this.setStage(e,`rollout`),e.req=null}planExit(e,t){let n=e.rwyEnd,r=e.type,i=r.vapp*vd,a=this.reservationPenalty(e),o=(o,s)=>{let c=null,l=!s&&e.stand?this.model.nodes[e.stand.node]:null;for(let s of n.exits){if(s.dist<t+80)continue;let n=s.angle<.8?26*vd:13*vd,u=(i*i-n*n)/(2*r.decel*.85*this.grip())+150;if(o&&s.dist<t+u)continue;let d=this.model.nodes[s.node],f=l?e=>e.id===l.id:e=>!!e.stand&&this.fits(e.stand,r),p=this.model.route({from:s.node,firstEdge:s.edge,goal:f,tx:l?.x??d.x,tz:l?.z??d.z,allowStand:l?e.stand??void 0:void 0,penalty:a});if(!p)continue;let m=o?(s.dist-t)*.6+p.len+p.crossings.length*250:-s.dist;if((!c||m<c.cost)&&(c={exit:s,route:p,cost:m}),o&&s.dist-t>u+1200)break}return c},s=o(!0,!1)??o(!1,!1);if(!s&&!e.stand&&(s=o(!0,!0)??o(!1,!0)),!s&&e.stand&&(this.vacate(e.stand),e.stand=null,s=o(!0,!0)??o(!1,!0),s)){let t=this.model.nodes[s.route.nodes[s.route.nodes.length-1]].stand??null;t&&(e.stand=t,this.occupy(t,e))}if(!s)for(let r of n.exits){if(r.dist<t+80)continue;let n=this.model.route({from:r.node,firstEdge:r.edge,goal:e=>!e.rwy&&!e.stand&&this.model.zonesAt(e.x,e.z).length===0&&e.edges.length>=2,tx:e.x,tz:e.z,penalty:a});n&&(!s||r.dist>s.exit.dist)&&(s={exit:r,route:n,cost:0})}return s}rolloutStep(e,t){if(!e.path)return;let n=e.path,r=this.exitArc(e),i=e.vMax,a=n.nextTurn(e.ps,400,.3);if(a){let t=a.ang>1.2?12*vd:a.ang>.7?18*vd:26*vd;i=Math.min(i,Math.sqrt(t*t+2*e.type.decel*.8*Math.max(0,a.d-10)))}e.ps>r&&(i=Math.min(i,Math.max(10*vd,n.vlimAt(e.ps))));let o=e.clearS;for(let t of e.holds)if(t.s-2.5>e.ps-1&&!e.clr.cross.has(t.rwy)){let e=this.model.runways.find(e=>e.ref===t.rwy);(t.s-2.5<o||e&&this.rwyActive(e)&&t.s-2.5<o+600)&&(o=t.s-2.5);break}i=Math.min(i,Math.sqrt(2.4*Math.max(0,o-e.ps)));let s=this.trafficGap(e,n,e.ps,e.type.noseGear,e.type.span*.38+2.5);s<1/0&&(i=Math.min(i,Math.sqrt(4*Math.max(0,s-12))));let c=e.spd>15.43332?e.type.decel*this.grip():1.6;if(e.spd+=bd(i-e.spd,-c*t,.6*t),e.followNose(Math.min(e.spd*t,Math.max(0,o-e.ps))),e.spd<20.57776&&(e.lights.landing=!1),e.spd<12.8611&&(e.lights.taxi=!0,e.lights.strobe=!1),e.ps>=o-.4&&e.spd<.5){e.spd=0;let t=e.holds.find(t=>Math.abs(t.s-2.5-e.ps)<3&&!e.clr.cross.has(t.rwy));this.setStage(e,`vacated`),e.tTimer=0;let n=e.rwyEnd.id;if(t){let r=this.model.runways.find(e=>e.ref===t.rwy),i=this.nearEndId(r,e.nx,e.nz);e.holdingFor=t.rwy;let a=this.model.nodes[t.node].hold?.twy??``;this.call(e,`vacated`,`TWR`,`Hold short ${i}`,$(this.station(`TWR`),e.tel,{text:`clear of ${n}, holding short ${i}${a?` at ${a}`:``}`,say:`clear of ${nf(n)}, holding short ${nf(i)}${a?` at ${df([a])}`:``}`}))}else this.request(e,`vacated`,`TWR`,`Clear of ${n}`)}}exitArc(e){if(e.exitNode<0||!e.path)return 0;let t=this.model.nodes[e.exitNode];return e.path.project(t.x,t.z,0,6e3).s}runwayConflict(e,t){let n=e.rwyEnd.rwy;for(let r of this.flights)if(r!==e&&r.stage!==`static`&&r.stage!==`gone`){if(!r.onGround){if(r.stage===`climb`&&r.rwyEnd?.rwy===n&&r.alt<60){let e=n.along(r.rwyEnd,r.x,r.z);if(e>0&&e<1830&&Math.abs(n.d(r.x,r.z))<250)return r}}else if(this.onRunwayBody(r,n)){if(r.stage===`takeoff`&&r.rwyEnd===e.rwyEnd){let i=r.type.accel,a=r.spd+i*t,o=n.along(r.rwyEnd,r.nx,r.nz)+r.spd*t+.5*i*t*t,s=r.type.cat===`I`&&e.type.cat===`I`?915:r.type.cat!==`III`&&e.type.cat!==`III`?1372:1830;if(a>r.type.vr*.514444*1.07&&o>s)continue;return r}if(r.stage===`rollout`){if((r.clearS-r.ps)/Math.max(4,r.spd*.6)<t-4)continue;return r}if(r.stage===`crossing`){if((r.clearS-r.ps)/Math.max(3,r.spd)<t-6)continue;return r}return r}}return null}onRunwayBody(e,t){let n=e.body(this.tmpA);return t.onRunway(n.ax,n.az,6)||t.onRunway(n.bx,n.bz,6)||t.onRunway(e.x,e.z,6)||t.onRunway(e.nx,e.nz,6)}checkRunways(){for(let e of this.flights){let t=e.stage===`final`&&e.distThr<833.4,n=e.stage===`rollout`&&e.spd>15.43332||e.stage===`takeoff`&&e.spd>3;if(!t&&!n)continue;let r=e.rwyEnd,i=r.rwy,a=i.along(r,e.nx,e.nz);for(let o of this.flights){if(o===e||!o.onGround||o.stage===`static`||!this.onRunwayBody(o,i))continue;let s=i.along(r,o.nx,o.nz);if(!(n&&s<a)&&!(o.stage===`takeoff`&&o.rwyEnd===r&&t)&&!(o.stage===`rollout`&&o.rwyEnd===r&&t)&&(o.stage===`lineup`||o.stage===`luaw`||o.stage===`crossing`||o.stage===`taxiOut`||o.stage===`taxiIn`)){let t=`inc-${e.id}-${o.id}`;if(this.incidentKeys.has(t))continue;this.isPlayer(`TWR`)||this.isPlayer(`GND`)?this.incident(`Runway incursion`,`${o.cs} on runway ${r.id} with ${e.cs} ${e.stage===`takeoff`?`rolling`:`landing`}`,600,t,o):this.incidentKeys.add(t),e.stage===`final`?this.goAround(e,`${o.cs} on the runway`,!0):e.stage===`takeoff`&&e.spd<e.type.vr*.514444*.9&&(e.abort=!0,this.pilotSay(e,$(e.tel,`rejecting takeoff`),.2))}}}}checkAirborne(){let e=this.flights.filter(e=>!e.onGround&&e.stage!==`gone`&&Math.hypot(e.x,e.z)<22224);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.abs(r.alt-i.alt);if(a<926&&o<120){let e=`nmac-${Math.min(r.id,i.id)}-${Math.max(r.id,i.id)}`;this.isPlayer(`TWR`)?this.incident(`Loss of separation`,`${r.cs} and ${i.cs}: ${(a/gd).toFixed(1)} NM, ${Math.round(o/_d)} ft`,500,e,r):this.incidentKeys.add(e)}}}checkDeadlocks(){for(let e of this.flights){let t=e.blockedBy;if(t&&e.spd<.3&&this.time-e.blockedSince>35&&Of.has(t.stage)&&this.time>=e.ghostUntil){e.ghostUntil=this.time+40;continue}if(!t||t.blockedBy!==e||e.spd>.3||t.spd>.3||this.time-e.blockedSince<14||this.time-t.blockedSince<14)continue;let n=e.id>t.id?e:t;this.time<n.ghostUntil||(n.ghostUntil=this.time+30,this.isPlayer(`GND`)&&this.incident(`Ground conflict`,`${e.cs} and ${t.cs} nose to nose`,150,`dl-${Math.min(e.id,t.id)}-${Math.max(e.id,t.id)}`,n))}}commands(e){let t=[],n=this.opts.assist,r=e.rwyEnd,i=e=>{n||(e.warn=null),t.push(e)};switch(e.stage){case`reqClearance`:i({id:`clearance`,label:`Issue clearance`,sub:`${this.destName(e.other)} · ${e.sid?.name??``}${e.sid?.transition?` `+e.sid.transition:``} · ${sf(e.sid?.climbFt??5e3)} · ${e.squawk}`,pos:`CD`,primary:!0});break;case`reqPush`:{let t=this.pushTail(e);i({id:`push`,label:`Push approved`,sub:`tail ${t?uf(Ed(t[0],t[1])):``}`,pos:`GND`,primary:!0,warn:this.checkPush(e)}),i({id:`hold`,label:`Hold position`,sub:`expect delay`,pos:`GND`});break}case`reqTaxi`:{let t=this.cachedRoute(e,`out`);i({id:`taxi`,label:`Taxi runway ${r?.id}`,sub:t?`via ${t.names.join(` `)}${t.crossings.length?` · hold short ${this.crossId(t)}`:``}`:`no route`,pos:`GND`,primary:!0,warn:this.checkTaxi(e,t)}),i({id:`hold`,label:`Hold position`,sub:`expect delay`,pos:`GND`});break}case`taxiOut`:case`taxiIn`:e.atcHold?i({id:`resume`,label:`Continue taxi`,pos:`GND`,primary:!0}):i({id:`stop`,label:`Hold position`,pos:`GND`});break;case`holdCross`:{let t=this.model.runways.find(t=>t.ref===e.holdingFor);if(t){let n=this.rwyActive(t)?`TWR`:`GND`;i({id:`cross`,label:`Cross runway ${this.nearEndId(t,e.nx,e.nz)}`,pos:n,primary:!0,warn:this.checkCross(t)})}break}case`reqDeparture`:i({id:`takeoff`,label:`Cleared for takeoff`,sub:`runway ${r?.id}${e.sid?` · hdg ${af(e.sid.turnHdg)}`:``}`,pos:`TWR`,primary:!0,warn:this.checkTakeoff(e)}),i({id:`luaw`,label:`Line up and wait`,sub:`runway ${r?.id}`,pos:`TWR`,warn:this.checkLuaw(e)});break;case`lineup`:case`luaw`:e.clr.takeoff||i({id:`takeoff`,label:`Cleared for takeoff`,sub:`runway ${r?.id}`,pos:`TWR`,primary:!0,warn:this.checkTakeoff(e)});break;case`takeoff`:e.spd<e.type.vr*.514444*.6&&!e.abort&&i({id:`abort`,label:`Cancel takeoff clearance`,pos:`TWR`,danger:!0});break;case`climb`:e.handedOff||i({id:`handoff`,label:`Contact departure`,sub:`${this.cfg.depFacility} ${this.cfg.freqs.dep}`,pos:`TWR`,primary:e.alt>100});break;case`final`:e.clr.land||(i({id:`land`,label:`Cleared to land`,sub:`runway ${r?.id}`,pos:`TWR`,primary:!0,warn:this.checkLand(e)}),e.continued||i({id:`continue`,label:`Continue`,sub:`expect late clearance`,pos:`TWR`})),i({id:`goaround`,label:`Go around`,pos:`TWR`,danger:!0});break;case`vacated`:if(e.holdingFor){let t=this.model.runways.find(t=>t.ref===e.holdingFor);i({id:`crossGround`,label:`Cross ${this.nearEndId(t,e.nx,e.nz)}, contact ground`,sub:this.cfg.freqs.gnd,pos:`TWR`,primary:!0,warn:this.checkCross(t)})}else i({id:`toGround`,label:`Contact ground`,sub:this.cfg.freqs.gnd,pos:`TWR`,primary:!0});break;case`reqTaxiIn`:{let t=this.cachedRoute(e,`in`);i({id:`taxiIn`,label:`Taxi to ${e.stand?.kind===`gate`?`gate `+e.stand.ref:`ramp`}`,sub:t?`via ${t.names.join(` `)}${t.crossings.length?` · hold short ${this.crossId(t)}`:``}`:``,pos:`GND`,primary:!0,warn:this.checkTaxi(e,t)});break}case`goAround`:e.handedOff||i({id:`handoff`,label:`Contact departure`,sub:`${this.cfg.depFacility} ${this.cfg.freqs.dep}`,pos:`TWR`,primary:!0})}let a=this.wildlife.commandFor(e);return a&&i(a),e.readback&&!e.readback.resolved&&this.time-e.readback.t<14&&t.push({id:`correct`,label:`Correct readback`,sub:`“${e.readback.text.slice(0,60)}${e.readback.text.length>60?`…`:``}”`,pos:e.readback.pos}),t}checkPush(e){let t=e.stand;if(!t)return null;let n=this.model.nodes[t.junction];for(let t of this.flights)if(t!==e&&t.onGround&&t.stage!==`static`&&t.stage!==`parked`&&!(t.spd<.5&&t.stage!==`pushing`)&&Od(t.nx,t.nz,n.x,n.z)<140)return`${t.cs} taxiing nearby`;return null}checkTaxi(e,t){if(!t)return null;let n=new Map;for(let e=0;e<t.edges.length;e++){let r=this.model.edges[t.edges[e]];r.rwy||r.stand||n.set(r.id,r.a===t.nodes[e])}for(let t of this.flights){if(t===e||!t.route||!t.onGround||t.atcHold||t.stage!==`taxiOut`&&t.stage!==`taxiIn`)continue;let r=t.route,i=0,a=1/0;for(let e=0;e<r.nodes.length;e++){let n=this.model.nodes[r.nodes[e]],o=(n.x-t.nx)**2+(n.z-t.nz)**2;o<a&&(a=o,i=e)}for(let e=Math.max(0,i-1);e<r.edges.length;e++){let i=n.get(r.edges[e]);if(i===void 0)continue;let a=this.model.edges[r.edges[e]];if(i!==(a.a===r.nodes[e]))return`${t.cs} taxiing opposite way${a.ref?` on ${a.ref}`:``}`}}return null}checkCross(e){for(let t of this.flights)if(t.rwyEnd?.rwy===e){if(t.stage===`takeoff`)return`${t.cs} departing`;if((t.stage===`lineup`||t.stage===`luaw`)&&t.clr.takeoff)return`${t.cs} cleared for takeoff`;if(t.stage===`final`&&t.distThr<2.2*1852)return`${t.cs} on ${(t.distThr/gd).toFixed(1)} mi final`;if(t.stage===`rollout`&&t.spd>12.8611)return`${t.cs} landing`}return null}checkTakeoff(e){let t=e.rwyEnd,n=t.rwy,r=this.wildlife.closedText(n);if(r)return r;if(this.vip?.groundStop()&&!e.vip)return`Ground stop for ${this.vip.def.tel.text}`;for(let r of this.flights)if(r!==e&&r.stage!==`static`){if(r.onGround&&this.onRunwayBody(r,n)){if(r.stage===`takeoff`&&r.rwyEnd===t){if(!r.onGround)continue;return`${r.cs} still on the runway`}if(r.stage===`holdCross`||r.stage===`reqDeparture`)continue;return`${r.cs} on the runway`}if(!r.onGround&&r.stage===`climb`&&r.rwyEnd===t&&r.alt<300){let e=n.along(t,r.x,r.z);if(e>0&&e<1830&&Math.abs(n.d(r.x,r.z))<250)return`${r.cs} not yet 6,000 ft down`}if(r.stage===`final`&&r.rwyEnd?.rwy===n&&r.distThr>-833.4&&Math.max(0,r.distThr-833.4)/Math.max(40,r.spd)<this.departureTime(e)+12)return`${r.cs} on ${(r.distThr/gd).toFixed(1)} mi final`}let i=this.lastDeparture.get(n);if(i){let t=Ud(i.wake,e.type.wake),n=this.time-i.t;if(t&&n<t)return`Wake: ${Math.ceil(t-n)} s behind ${i.cs}`}return null}checkLuaw(e){let t=e.rwyEnd.rwy,n=this.wildlife.closedText(t);if(n)return n;for(let n of this.flights){if(n.stage===`final`&&n.rwyEnd?.rwy===t&&n.distThr<3704)return`${n.cs} on short final`;if(n!==e&&(n.stage===`luaw`||n.stage===`lineup`)&&n.rwyEnd?.rwy===t)return`${n.cs} already on the runway`}return null}checkLand(e){let t=e.rwyEnd.rwy,n=this.wildlife.closed(t);if(n&&n.exempt!==e.id)return`Runway ${t.ref} closed: ${n.why}`;for(let n of this.flights)if(n!==e){if((n.stage===`luaw`||n.stage===`lineup`)&&n.rwyEnd?.rwy===t&&!n.clr.takeoff)return`${n.cs} in position on ${n.rwyEnd.id}`;if(n.stage===`crossing`&&this.onRunwayBody(n,t))return`${n.cs} crossing`}return null}taxiStartNode(e){if(e.stand)return e.stand.junction;let t=this.model.nearestNode(e.nx,e.nz,e=>!e.stand);return t?t.id:0}rollAccel(e,t){return e.accel*1.25*(1-Math.min(.3,t/(e.vr*vd*3)))}departureTime(e){let t=e.type,n=0;if(e.stage===`reqDeparture`||e.stage===`lineup`){let t=e.stage===`lineup`&&e.path?e.path.length-e.ps:this.lineupLength(e);n+=t/5.5+4}e.stage!==`takeoff`&&(n+=2.5);let r=e.stage===`takeoff`?e.spd:0,i=t.vr*vd*Df;for(;r<i&&n<200;)r+=this.rollAccel(t,r)*.5,n+=.5;return n}lineupLength(e){let t=this.model.departureEntries(e.rwyEnd),n=t.find(t=>{let n=this.model.nodes[t.hold];return Od(n.x,n.z,e.nx,e.nz)<25})??t[0];return n?n.lineup.length:120}arrivalTime(e){let t=1/0;for(let n of this.flights){if(n.stage!==`final`&&n.stage!==`inbound`||n.rwyEnd?.rwy!==e||n.navMode!==`loc`)continue;let r=n.distThr-.45*gd;r<-833.4||(t=Math.min(t,Math.max(0,r)/Math.max(40,n.spd)))}return t}pushTail(e){let t=e.stand;if(!t)return null;let n=e.tail;if(n)return n;let r=this.model.nodes[t.junction],i=this.planTaxiOut(e,r.id,void 0),a=t.nx,o=t.nz;if(i&&i.nodes.length>1){let e=this.model.nodes[i.nodes[1]],t=Math.hypot(e.x-r.x,e.z-r.z)||1;a=(e.x-r.x)/t,o=(e.z-r.z)/t}let s=-a,c=-o;for(let e of r.edges){let t=this.model.edges[e];if(t.kind===`stand`)continue;let n=this.model.nodes[this.model.edgeOther(t,r.id)],i=Math.hypot(n.x-r.x,n.z-r.z)||1,l=(n.x-r.x)/i,u=(n.z-r.z)/i;if(l*a+u*o<-.6){s=l,c=u;break}}let l=[s,c];return e.tail=l,l}routeCache=new Map;cachedRoute(e,t){let n=this.routeCache.get(e);if(n&&n.kind===t&&this.time-n.t<4)return n.r;let r=t===`out`?this.planTaxiOut(e,this.taxiStartNode(e),e.hdg):this.planTaxiIn(e);return this.routeCache.set(e,{kind:t,t:this.time,r}),r}planTaxiIn(e){let t=e.stand,n=this.model.nearestNode(e.nx+Math.sin(e.hdg)*10,e.nz-Math.cos(e.hdg)*10,e=>!e.stand&&!e.rwy);if(!n)return null;if(!t)return this.model.route({from:n.id,goal:e=>!!e.stand&&!e.stand.occupant,tx:e.x,tz:e.z,hdg:e.hdg});let r=this.model.nodes[t.node];return this.model.route({from:n.id,goal:e=>e.id===r.id,tx:r.x,tz:r.z,hdg:e.hdg,allowStand:t,penalty:this.reservationPenalty(e)})}issue(e,t,n=!1){let r=this.commands(e).find(e=>e.id===t);if(!r||!n&&!this.isPlayer(r.pos))return!1;let i=r.pos,a=e.tel,o=n?0:this.opts.readbackErrors;switch(t){case`clearance`:{this.resolve(e,n);let t=e.sid,r=this.destName(e.other),s=t.name===`radar vectors`?{text:`radar vectors`,say:`radar vectors`}:{text:`the ${Pf(t.name)} departure${t.transition?`, ${Pf(t.transition)} transition`:``}`,say:`the ${t.name.toLowerCase()} departure${t.transition?`, ${t.transition.toLowerCase()} transition`:``}`},c=t.climbFt,l=t.expectFl*100,u=this.cfg.freqs.dep,d=$(a,{text:`cleared to ${r} airport via ${s.text}, then as filed`,say:`cleared to ${r} airport via ${s.say}, then as filed`},{text:`maintain ${sf(c)}, expect ${sf(l)} 10 minutes after departure`,say:`maintain ${of(c)}, expect ${of(l)} one zero minutes after departure`},{text:`departure frequency ${u}`,say:`departure frequency ${cf(u)}`},{text:`squawk ${e.squawk}`,say:`squawk ${$d(e.squawk)}`});this.atcSay(e,i,d,n);let f=$({text:`cleared to ${r} via ${s.text}, then as filed, maintain ${sf(c)}, departure ${u}, squawk ${e.squawk}`,say:`cleared to ${r} via ${s.say}, then as filed, maintain ${of(c)}, departure ${cf(u)}, squawk ${$d(e.squawk)}`},a),p=e.squawk.slice(0,2)+e.squawk[3]+e.squawk[2],m=c+(this.rng.chance(.5)?1e3:-500),h=[{err:`squawk ${p}`,tx:$({text:`cleared to ${r} via ${s.text}, then as filed, maintain ${sf(c)}, departure ${u}, squawk ${p}`,say:`cleared to ${r} via ${s.say}, then as filed, maintain ${of(c)}, departure ${cf(u)}, squawk ${$d(p)}`},a),fix:$(a,{text:`negative, squawk ${e.squawk}`,say:`negative, squawk ${$d(e.squawk)}`})},{err:`maintain ${sf(m)}`,tx:$({text:`cleared to ${r} via ${s.text}, then as filed, maintain ${sf(m)}, departure ${u}, squawk ${e.squawk}`,say:`cleared to ${r} via ${s.say}, then as filed, maintain ${of(m)}, departure ${cf(u)}, squawk ${$d(e.squawk)}`},a),fix:$(a,{text:`negative, maintain ${sf(c)}`,say:`negative, maintain ${of(c)}`})}];return p===e.squawk&&h.shift(),this.readback(e,i,f,h,o),e.clr.ifr=!0,this.setStage(e,`cleared`),e.tTimer=this.time+20+this.rng.range(0,45),n||this.addScore(20,`${e.cs} cleared`,e),!0}case`push`:{this.resolve(e,n);let t=this.pushTail(e),r=uf(Ed(t[0],t[1]));this.atcSay(e,i,$(a,`push back approved, tail ${r}`),n),this.readback(e,i,$(`push back approved, tail ${r}`,a),[],0);let o=e.stand;return e.path=this.model.pushbackPath(o,e.wb,e.nx,e.nz,t[0],t[1]),e.ps=0,e.path.x[0]=e.x,e.path.z[0]=e.z,e.clr.push=!0,e.lights.beacon=!0,this.setStage(e,`pushing`),e.tTimer=this.time+6,this.vacate(o),n||this.addScore(20,`${e.cs} push`,e),!0}case`taxi`:{let t=this.cachedRoute(e,`out`);if(this.routeCache.delete(e),!t)return!1;this.resolve(e,n);let r=e.rwyEnd;e.route=t;let{path:s,holds:c}=this.routeToPath(t,e.nx,e.nz,18);e.path=s,e.ps=0,e.holds=c,e.vMax=Math.min(26,e.type.vTaxi*1.45)*vd,e.clr.taxi=!0,e.atcHold=!1,e.stand=null;let l=t.crossings.length?this.crossId(t):null,u=this.cfg.freqs.twr,d=$(a,{text:`runway ${r.id}, taxi via ${t.names.join(`, `)}`,say:`runway ${nf(r.id)}, taxi via ${df(t.names)}`},l?{text:`hold short of runway ${l}`,say:`hold short of runway ${nf(l)}`}:null,this.cfg.freqs.gnd===u?null:{text:`monitor tower ${u} at the runway`,say:`monitor tower ${cf(u)} at the runway`});this.atcSay(e,i,d,n);let f=$({text:`runway ${r.id}, via ${t.names.join(`, `)}${l?`, hold short ${l}`:``}`,say:`runway ${nf(r.id)}, via ${df(t.names)}${l?`, hold short ${nf(l)}`:``}`},a),p=[],m=this.otherRunwayId(r.id);return m&&p.push({err:`runway ${m}`,tx:$({text:`runway ${m}, via ${t.names.join(`, `)}${l?`, hold short ${l}`:``}`,say:`runway ${nf(m)}, via ${df(t.names)}${l?`, hold short ${nf(l)}`:``}`},a),fix:$(a,{text:`negative, runway ${r.id}`,say:`negative, runway ${nf(r.id)}`})}),l&&p.push({err:`no hold short`,tx:$({text:`runway ${r.id}, via ${t.names.join(`, `)}`,say:`runway ${nf(r.id)}, via ${df(t.names)}`},a),fix:$(a,{text:`read back hold short of runway ${l}`,say:`read back hold short of runway ${nf(l)}`})}),this.readback(e,i,f,p,o),this.setStage(e,`taxiOut`),e.tTimer=this.time+2.5,e.lights.taxi=!0,n||this.addScore(20,`${e.cs} taxi`,e),!0}case`hold`:return e.req&&(e.req.nag=0,e.req.lastNag=this.time),this.atcSay(e,i,$(a,`hold position, expect a short delay`),n),this.pilotSay(e,$(`holding`,a)),!0;case`stop`:return e.atcHold=!0,this.atcSay(e,i,$(a,`hold position`),n),this.pilotSay(e,$(`holding position`,a)),!0;case`resume`:return e.atcHold=!1,this.atcSay(e,i,$(a,`continue taxi`),n),this.pilotSay(e,$(`continue taxi`,a)),!0;case`cross`:{let t=this.model.runways.find(t=>t.ref===e.holdingFor);if(!t)return!1;this.resolve(e,n);let r=this.nearEndId(t,e.nx,e.nz),s=e.holds.find(e=>e.rwy===t.ref),c=s?this.model.nodes[s.node].hold?.twy??``:``,l=i===`TWR`?{text:`contact ground ${this.cfg.freqs.gnd}`,say:`contact ground ${cf(this.cfg.freqs.gnd)}`}:null;this.atcSay(e,i,$(a,{text:`cross runway ${r}${c?` at ${c}`:``}`,say:`cross runway ${nf(r)}${c?` at ${df([c])}`:``}`},l),n);let u=this.otherRunwayId(r),d=l?{text:`, ground ${this.cfg.freqs.gnd}`,say:`, ground ${cf(this.cfg.freqs.gnd)}`}:{text:``,say:``};this.readback(e,i,$({text:`cross ${r}${c?` at ${c}`:``}${d.text}`,say:`cross ${nf(r)}${c?` at ${df([c])}`:``}${d.say}`},a),u?[{err:`cross ${u}`,tx:$({text:`cross ${u}${d.text}`,say:`cross ${nf(u)}${d.say}`},a),fix:$(a,{text:`negative, cross runway ${r}`,say:`negative, cross runway ${nf(r)}`})}]:[],o,()=>{l&&e.freq===`TWR`&&(e.freq=`GND`)}),e.clr.cross.add(t.ref),e.holdingFor=null;let f=e.resume??(e.isDep?`taxiOut`:`taxiIn`);if(this.setStage(e,f),e.tTimer=this.time+2.5,!n){this.addScore(15,`${e.cs} crossing`,e);let n=this.checkCross(t);n&&this.alert(`warn`,`Crossing ${r} with ${n}`,e)}return!0}case`luaw`:case`takeoff`:{let r=e.rwyEnd;if(t===`takeoff`&&!n){let t=this.checkTakeoff(e);if(t&&/on the runway|not yet/.test(t))return this.resolve(e,n),this.atcSay(e,i,$(a,{text:`runway ${r.id}, cleared for takeoff`,say:`runway ${nf(r.id)}, cleared for takeoff`}),n),this.pilotSay(e,$(a,`unable, traffic on the runway`),1.4),this.incident(`Separation error`,`Takeoff clearance with ${t}`,300,`to-${e.id}-${Math.floor(this.time/30)}`,e),e.stage===`reqDeparture`&&this.request(e,`departure`,`TWR`,`Ready ${r.id}`),!0;if(t&&/Wake/.test(t)&&this.incident(`Wake turbulence`,`${e.cs}: ${t}`,250,`wake-${e.id}`,e),t&&/closed/.test(t))return this.resolve(e,n),this.atcSay(e,i,$(a,{text:`runway ${r.id}, cleared for takeoff`,say:`runway ${nf(r.id)}, cleared for takeoff`}),n),this.pilotSay(e,$(a,`unable, we show ${r.id} closed`),1.4),this.incident(`Closed runway`,`Takeoff clearance on a closed runway (${e.cs})`,250,`toc-${e.id}-${Math.floor(this.time/30)}`,e),e.stage===`reqDeparture`&&this.request(e,`departure`,`TWR`,`Ready ${r.id}`),!0;t&&/Ground stop/.test(t)&&(this.vip?.noteIncident(),this.incident(`Ground stop`,`${e.cs} released during the ground stop for ${this.vip?.def.tel.text??`the VIP`}`,250,`gs-${e.id}`,e))}if(this.resolve(e,n),t===`luaw`){this.atcSay(e,i,$(a,{text:`runway ${r.id}, line up and wait`,say:`runway ${nf(r.id)}, line up and wait`}),n);let t=this.otherRunwayId(r.id);this.readback(e,i,$({text:`line up and wait ${r.id}`,say:`line up and wait ${nf(r.id)}`},a),t?[{err:`runway ${t}`,tx:$({text:`line up and wait ${t}`,say:`line up and wait ${nf(t)}`},a),fix:$(a,{text:`negative, runway ${r.id}, line up and wait`,say:`negative, runway ${nf(r.id)}, line up and wait`})}]:[],o),e.clr.luaw=!0}else{let t=e.sid,s=this.windTx(),c=t?{text:`fly heading ${af(t.turnHdg)}`,say:`fly heading ${rf(t.turnHdg)}`}:null;this.atcSay(e,i,$(a,{text:`runway ${r.id}`,say:`runway ${nf(r.id)}`},c,s,`cleared for takeoff`),n);let l=this.otherRunwayId(r.id);this.readback(e,i,$({text:`cleared for takeoff ${r.id}${c?`, ${c.text}`:``}`,say:`cleared for takeoff ${nf(r.id)}${c?`, ${c.say}`:``}`},a),l?[{err:`runway ${l}`,tx:$({text:`cleared for takeoff ${l}`,say:`cleared for takeoff ${nf(l)}`},a),fix:$(a,{text:`negative, runway ${r.id}, cleared for takeoff`,say:`negative, runway ${nf(r.id)}, cleared for takeoff`})}]:[],o),e.clr.takeoff=!0,n||this.addScore(30,`${e.cs} takeoff`,e)}if(e.stage===`reqDeparture`){let t=this.model.departureEntries(r).find(t=>{let n=this.model.nodes[t.hold];return Od(n.x,n.z,e.nx,e.nz)<25})??this.model.departureEntries(r)[0];if(t){let n=new Pd;n.push(e.nx,e.nz),n.append(t.lineup),e.path=n,e.ps=0}this.setStage(e,`lineup`),e.tTimer=this.time+2.5}else e.stage===`luaw`&&t===`takeoff`&&(e.tTimer=this.time+2,this.beginTakeoff(e));return!0}case`abort`:return e.abort=!0,e.clr.takeoff=!1,this.atcSay(e,i,$(a,`cancel takeoff clearance, I say again, cancel takeoff clearance`),n),this.pilotSay(e,$(`aborting`,a),1),!0;case`handoff`:{this.resolve(e,n);let t=this.cfg.freqs.dep,r=this.cfg.depFacility;e.stage===`goAround`&&!e.handedOff?this.atcSay(e,i,$(a,`fly runway heading, climb and maintain two thousand`,{text:`contact ${r} ${t}`,say:`contact ${r.toLowerCase()} ${cf(t)}`}),n):this.atcSay(e,i,$(a,{text:`contact ${r} ${t}`,say:`contact ${r.toLowerCase()} ${cf(t)}`}),n);let s=t.slice(0,-1)+String((Number(t.slice(-1))+2)%10);return this.readback(e,i,$({text:`${r.split(` `).pop()} ${t}, good day`,say:`${r.toLowerCase()} ${cf(t)}, good day`},a),[{err:s,tx:$({text:`${r.split(` `).pop()} ${s}`,say:`${r.toLowerCase()} ${cf(s)}`},a),fix:$(a,{text:`negative, ${t}`,say:`negative, ${cf(t)}`})}],o*.5),e.handedOff=!0,e.freq=`DEP`,e.stage===`climb`&&(this.score.departures++,n||this.addScore(60,`${e.cs} handed off`,e)),!0}case`land`:{this.resolve(e,n);let t=e.rwyEnd,r=this.windTx();this.atcSay(e,i,$(a,r,{text:`runway ${t.id}, cleared to land`,say:`runway ${nf(t.id)}, cleared to land`}),n);let s=this.otherRunwayId(t.id);return this.readback(e,i,$({text:`cleared to land ${t.id}`,say:`cleared to land ${nf(t.id)}`},a),s?[{err:`runway ${s}`,tx:$({text:`cleared to land ${s}`,say:`cleared to land ${nf(s)}`},a),fix:$(a,{text:`negative, runway ${t.id}, cleared to land`,say:`negative, runway ${nf(t.id)}, cleared to land`})}]:[],o),e.clr.land=!0,n||this.addScore(30,`${e.cs} landing clearance`,e),!0}case`birds`:return this.wildlife.advise(e,n);case`continue`:return e.continued=!0,e.req&&(e.req.nag=0),this.atcSay(e,i,$(a,`${this.station(`TWR`)}, continue`),n),this.pilotSay(e,$(`continue`,a)),!0;case`goaround`:return this.atcSay(e,i,$(a,`go around, fly runway heading, climb and maintain two thousand`),n),this.pilotSay(e,$(`going around, runway heading, two thousand`,a),1.2),this.goAround(e,`instructed`,!1),!0;case`toGround`:case`crossGround`:{this.resolve(e,n);let r=this.cfg.freqs.gnd;if(t===`crossGround`){let t=this.model.runways.find(t=>t.ref===e.holdingFor),o=this.nearEndId(t,e.nx,e.nz);this.atcSay(e,i,$(a,{text:`cross runway ${o}`,say:`cross runway ${nf(o)}`},{text:`contact ground ${r}`,say:`contact ground ${cf(r)}`}),n),this.readback(e,i,$({text:`cross ${o}, ground ${r}`,say:`cross ${nf(o)}, ground ${cf(r)}`},a),[],0),e.clr.cross.add(t.ref),e.holdingFor=null;let s=e.holds.find(e=>e.rwy===t.ref),c=e.type.length-e.type.noseGear+6,l=e.path?e.path.length:0;if(e.path&&s&&e.route)for(let n=s.s+5;n<e.path.length;n+=4){let r=e.path.at(n);if(!t.inZone(r.x,r.z,-1)){l=Math.min(e.path.length,n+c);break}}if(e.clearS=l,this.setStage(e,`crossing`),e.tTimer=this.time+2.5,!n){let n=this.checkCross(t);n&&this.alert(`warn`,`Crossing ${o} with ${n}`,e)}}else{this.atcSay(e,i,$(a,{text:`contact ground ${r}`,say:`contact ground ${cf(r)}`}),n),this.readback(e,i,$({text:`ground ${r}`,say:`ground ${cf(r)}`},a),[],0),e.freq=`GND`,this.setStage(e,`reqTaxiIn`);let t=e.stand&&e.stand.kind===`gate`?`gate ${e.stand.ref}`:`the ramp`,o=e.rwyEnd.id;e.req=null,this.pilotSay(e,$(this.station(`GND`),e.tel,{text:`clear of ${o}, taxi to ${t}`,say:`clear of ${nf(o)}, taxi to ${t.replace(e.stand?.ref??`#`,this.gateSay(e.stand?.ref??``))}`}),4,()=>{e.stage===`reqTaxiIn`&&!e.req&&this.request(e,`taxiIn`,`GND`,`Taxi to ${e.stand?.ref??`ramp`}`)})}return n||this.addScore(20,`${e.cs} to ground`,e),!0}case`taxiIn`:{let t=this.cachedRoute(e,`in`);if(this.routeCache.delete(e),!t)return!1;this.resolve(e,n),e.stand||(e.stand=this.model.nodes[t.nodes[t.nodes.length-1]].stand??null,e.stand&&this.occupy(e.stand,e)),e.route=t;let{path:r,holds:o}=this.routeToPath(t,e.nx,e.nz,18);e.path=r,e.ps=0,e.holds=o,e.vMax=Math.min(26,e.type.vTaxi*1.45)*vd,e.atcHold=!1;let s=t.crossings.length?this.crossId(t):null,c=e.stand?.kind===`gate`?`gate ${e.stand.ref}`:`the ramp`;return this.atcSay(e,i,$(a,{text:`taxi to ${c} via ${t.names.join(`, `)}`,say:`taxi to ${c.replace(e.stand?.ref??`#`,this.gateSay(e.stand?.ref??``))} via ${df(t.names)}`},s?{text:`hold short of runway ${s}`,say:`hold short of runway ${nf(s)}`}:null),n),this.readback(e,i,$({text:`${c} via ${t.names.join(`, `)}${s?`, hold short ${s}`:``}`,say:`${c.replace(e.stand?.ref??`#`,this.gateSay(e.stand?.ref??``))} via ${df(t.names)}${s?`, hold short ${nf(s)}`:``}`},a),[],0),this.setStage(e,`taxiIn`),e.tTimer=this.time+2.5,e.lights.taxi=!0,n||this.addScore(20,`${e.cs} taxi in`,e),!0}case`correct`:{let t=e.readback;return!t||t.resolved?!1:(t.resolved=!0,t.error&&t.fix?(this.atcSay(e,t.pos,t.fix,n),this.pilotSay(e,$(t.fix.text.replace(/^.*?negative, /i,``).replace(/\.$/,``),a),1.3),this.score.readbackCatches++,this.addScore(60,`Caught readback error (${t.error})`,e),this.alert(`good`,`Good catch: ${t.error}`,e)):(this.atcSay(e,t.pos,$(a,`verify readback`),n),this.pilotSay(e,$(`we read back correctly`,a),1.3),this.addScore(-20,`Unnecessary correction`,e)),!0)}}return!1}otherRunwayId(e){let t=e.match(/^(\d+)([LCR])$/);if(!t)return null;let n=t[2]===`L`?`R`:t[2]===`R`?`L`:null;if(!n)return null;let r=t[1]+n;return this.model.ends.has(r)?r:null}readback(e,t,n,r,i,a){let o=r.length>0&&this.isPlayer(t)&&this.rng.chance(i)?r[this.rng.int(0,r.length-1)]:null,s=o?o.tx:n,c=e.freq;e.freq=t,this.pilotSay(e,s,1+this.rng.range(0,1.2),()=>{a?.(),this.isPlayer(t)&&(e.readback={t:this.time,text:s.text,error:o?o.err:null,fix:o?o.fix:null,pos:t,resolved:!1})}),c!==t&&c!==`OFF`&&(e.freq=c)}automation(){for(let e of this.flights){let t=e.readback;t&&!t.resolved&&this.time-t.t>14&&(t.resolved=!0,t.error&&(this.score.readbackMisses++,this.incident(`Missed readback`,`${e.cs} read back “${t.error}” – not corrected`,150,`rb-${e.id}-${Math.floor(t.t)}`,e)));let n=e.req;if(!n||!n.heard||this.isPlayer(n.pos))continue;let r=3.5+e.jitter*4;this.time-n.t0<r||this.time<e.autoAt||(e.autoAt=this.time+1.5,this.autoDecide(e,n))}}autoDecide(e,t){switch(t.kind){case`clearance`:this.issue(e,`clearance`,!0);return;case`push`:this.checkPush(e)||this.issue(e,`push`,!0);return;case`taxi`:this.issue(e,`taxi`,!0);return;case`cross`:{let t=this.model.runways.find(t=>t.ref===e.holdingFor);t&&!this.checkCross(t)&&!this.arrivalWithin(t,3.2*1852)&&this.issue(e,`cross`,!0);return}case`departure`:{let t=e.rwyEnd.rwy;if(this.crossersWaiting(t,12))return;!this.checkTakeoff(e)&&this.arrivalTime(t)>this.departureTime(e)+20&&!this.crossingPending(t)&&this.issue(e,`takeoff`,!0);return}case`landing`:this.issue(e,`land`,!0);return;case`vacated`:if(e.holdingFor){let t=this.model.runways.find(t=>t.ref===e.holdingFor);t&&!this.checkCross(t)&&!this.arrivalWithin(t,5556)&&this.issue(e,`crossGround`,!0)}else this.issue(e,`toGround`,!0);return;case`taxiIn`:this.issue(e,`taxiIn`,!0);return;case`handoff`:(e.alt>220||e.stage===`goAround`)&&this.issue(e,`handoff`,!0);return}}arrivalWithin(e,t){return this.flights.some(n=>(n.stage===`final`||n.stage===`inbound`)&&n.rwyEnd?.rwy===e&&n.navMode===`loc`&&n.distThr<t&&n.distThr>-500)}crossersWaiting(e,t){return this.flights.some(n=>(n.stage===`vacated`||n.stage===`holdCross`)&&n.holdingFor===e.ref&&n.req?.heard&&this.time-n.req.t0>t)}crossingPending(e){return this.flights.some(t=>(t.stage===`crossing`||t.stage===`vacated`)&&this.onRunwayBody(t,e))}nags(){for(let e of this.flights){let t=e.req;t&&t.heard&&this.isPlayer(t.pos)&&t.kind!==`landing`&&t.kind!==`handoff`&&t.kind!==`vacated`&&this.time-t.lastNag>70&&(t.lastNag=this.time,t.nag++,this.pilotSay(e,$(this.station(t.pos),e.tel,{clearance:`still waiting on our clearance`,push:`still ready to push`,taxi:`still ready to taxi`,cross:`still holding short`,departure:`still holding short, ready to go`,taxiIn:`still waiting for taxi`}[t.kind]??`standing by`),.5))}for(let e of this.flights)e.stage===`luaw`&&this.time-e.tStage>90&&!e.luawNag&&(e.luawNag=!0,this.pilotSay(e,$(this.station(`TWR`),e.tel,{text:`still holding in position ${e.rwyEnd.id}`,say:`still holding in position ${nf(e.rwyEnd.id)}`}),.4))}};function jf(e,t,n){let r=e.nx,i=e.nz,a=-i,o=r,s=e.gx+r*3.5,c=e.gz+i*3.5,l=n*.46,u=n*.92,d=t*.17;return[{ax:s,az:c,bx:s+r*n,bz:c+i*n},{ax:s+r*l-a*t/2,az:c+i*l-o*t/2,bx:s+r*l+a*t/2,bz:c+i*l+o*t/2},{ax:s+r*u-a*d,az:c+i*u-o*d,bx:s+r*u+a*d,bz:c+i*u+o*d}]}function Mf(e,t){return Ad(e.ax,e.az,e.bx,e.bz,t.ax,t.az,t.bx,t.bz)?0:Math.min(kd(e.ax,e.az,t.ax,t.az,t.bx,t.bz).d,kd(e.bx,e.bz,t.ax,t.az,t.bx,t.bz).d,kd(t.ax,t.az,e.ax,e.az,e.bx,e.bz).d,kd(t.bx,t.bz,e.ax,e.az,e.bx,e.bz).d)}function Nf(e,t){let n=1/0;for(let r of e)for(let e of t)n=Math.min(n,Mf(r,e));return n}function Pf(e){return e.toLowerCase().split(` `).map(e=>e&&e[0].toUpperCase()+e.slice(1)).join(` `)}var Ff=class e extends Y{constructor(){let t=e.SkyShader,n=new xo({name:t.name,uniforms:vo.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new X(1,1,1),n),this.isSky=!0}};Ff.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new G},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var If=Math.PI/180;function Lf(e,t,n){let r=e.getTime()/864e5+2440587.5-2451545,i=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*If,o=(i+1.915*Math.sin(a)+.02*Math.sin(2*a))*If,s=(23.439-4e-7*r)*If,c=Math.atan2(Math.cos(s)*Math.sin(o),Math.cos(o)),l=Math.asin(Math.sin(s)*Math.sin(o)),u=(((18.697374558+24.06570982441908*r)%24+24)%24*15+n)*If-c,d=t*If;return{el:Math.asin(Math.sin(d)*Math.sin(l)+Math.cos(d)*Math.cos(l)*Math.cos(u)),az:(Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(d)-Math.tan(l)*Math.cos(d))+Math.PI+2*Math.PI)%(2*Math.PI)}}function Rf(e,t,n,r,i=new Date){let a=i.getUTCFullYear(),o=i.getUTCMonth(),s=i.getUTCDate(),c=e=>Date.UTC(a,o,s,0,0,0)+(e-r)*36e5;if(e===`morning`){let e=c(7.5),r=1e9;for(let i=4.5;i<=10;i+=1/60){let a=c(i),o=Math.abs(Lf(new Date(a),t,n).el/If-4.5);o<r&&(r=o,e=a)}return e}if(e===`afternoon`)return c(12.75);if(e===`night`)return c(21);let l=c(17),u=1e9;for(let e=14;e<=20.5;e+=1/60){let r=c(e),{el:i}=Lf(new Date(r),t,n),a=Math.abs(i/If-2.5);a<u&&(u=a,l=r)}return l-36e4}var zf=class{lat;lon;sky;sun=new us(0xffffff,3);hemi=new qo(0xbfd7ff,5984320,1);cabSun=new us(0xffffff,2);cabHemi=new qo(0xbfd7ff,4210752,.6);sunDir=new G(0,1,0);fog;palette;stars;skyScale={value:.3};uniforms={uSunDir:{value:new G(0,1,0)},uSunColor:{value:new q(1,1,1)},uFogColor:{value:new q(.7,.8,.9)},uFogDensity:{value:1/9e4},uSkyColor:{value:new q(.35,.55,.9)},uHorizonColor:{value:new q(.75,.82,.9)},uTime:{value:0},uNight:{value:0},uAmbient:{value:new q(.5,.5,.5)},uWet:{value:0}};wx={cloud:.2,rain:0,visSm:10,wet:0};skyGray={value:0};skyLid={value:new q(.6,.63,.67)};baseFog;constructor(e,t,n,r,i,a=110){this.lat=n,this.lon=r,this.sky=new Ff,this.sky.scale.setScalar(65e4);let o=this.sky.material.uniforms;o.turbidity.value=3.2,o.rayleigh.value=1.4,o.mieCoefficient.value=.0028,o.mieDirectionalG.value=.78,o.cloudCoverage.value=i,o.cloudDensity.value=.55,o.cloudElevation.value=.55,o.cloudScale.value=22e-5,o.cloudSpeed.value=3e-5,o.skyScale=this.skyScale,this.sky.material.onBeforeCompile=e=>{e.uniforms.skyScale=this.skyScale,e.uniforms.skyGray=this.skyGray,e.uniforms.skyLid=this.skyLid,e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float skyScale;
uniform float skyGray;
uniform vec3 skyLid;
void main() {`).replace(`gl_FragColor = vec4( texColor, 1.0 );`,`vec3 skyC = texColor * skyScale;
          // overcast: a flat grey lid, a little lighter towards the horizon
          float lidK = mix( 0.78, 1.0, 1.0 - clamp( direction.y * 2.5, 0.0, 1.0 ) );
          skyC = mix( skyC, skyLid * lidK, skyGray );
          float skyL = max( max( skyC.r, skyC.g ), skyC.b );
          if ( skyL > 1.0 ) skyC *= ( 1.0 + ( skyL - 1.0 ) / ( 1.0 + ( skyL - 1.0 ) * 0.55 ) ) / skyL;
          gl_FragColor = vec4( skyC, 1.0 );`)},e.add(this.sky),this.baseFog=1/(a*850),this.fog=new Nn(0xb8c8d8,this.baseFog),this.uniforms.uFogDensity.value=this.fog.density,e.fog=this.fog,this.sun.position.set(0,1e3,0),e.add(this.sun,this.sun.target,this.hemi),t.add(this.cabSun,this.cabSun.target,this.cabHemi);let s=2500,c=new Float32Array(s*3),l=new Float32Array(s*3);for(let e=0;e<s;e++){let t=Math.random()*2-1,n=Math.random()*Math.PI*2,r=Math.sqrt(1-t*t),i=Math.abs(t);c.set([r*Math.cos(n)*5e5,i*5e5+2e3,r*Math.sin(n)*5e5],e*3);let a=.4+Math.random()*.6;l.set([a,a,a*(.9+Math.random()*.2)],e*3)}let u=new Dr;u.setAttribute(`position`,new pr(c,3)),u.setAttribute(`color`,new pr(l,3)),this.stars=new Ni(u,new Oi({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,e.add(this.stars),this.palette={fog:new q,sun:new q,sunI:3,hemiSky:new q,hemiGround:new q,hemiI:1,exposure:1,night:0}}setWeather(e){this.wx.cloud=e.cloud,this.wx.rain=e.rain,this.wx.visSm=e.visSm,this.wx.wet=e.wet}setTime(e,t){let{el:n,az:r}=Lf(new Date(e),this.lat,this.lon),i=this.sunDir.set(Math.sin(r)*Math.cos(n),Math.sin(n),-Math.cos(r)*Math.cos(n));this.sky.material.uniforms.sunPosition.value.copy(i);let a=n/If,o=this.wx,s=Sd(-2,12,a),c=1-Sd(2,14,a),l=1-Sd(-10,-1,a),u=+(r<Math.PI)*c*(1-l),d=c*(1-u),f=Sd(.45,.95,o.cloud),p=o.rain,m=this.palette;m.night=l;let h=new q(.68,.76,.86),g=new q(.86,.62,.45),_=new q(.84,.75,.72),v=new q(.6,.63,.67),y=new q(.48,.51,.55),b=new q(.025,.035,.06);m.fog.copy(h).lerp(g,d*.75*(1-l)).lerp(_,u*.85),m.fog.lerp(v.multiplyScalar(xd(.75,1,s)),f*.85*(1-l)).lerp(y.multiplyScalar(xd(.7,1,s)),p*.8*(1-l)),m.fog.lerp(b,l);let x=new q(1,.97,.9),S=new q(1,.55,.25),C=new q(1,.72,.5);m.sun.copy(x).lerp(S,d).lerp(C,u),m.sunI=xd(0,3,s)*(1-.84*f)*(1-.1*p),m.hemiSky.setRGB(.6,.72,.95).lerp(new q(.55,.45,.5),d*.6).lerp(new q(.62,.58,.66),u*.5),m.hemiSky.lerp(new q(.66,.69,.74),f*.9).lerp(new q(.06,.08,.16),l),m.hemiGround.setRGB(.42,.38,.32).lerp(new q(.03,.03,.04),l),m.hemiI=(xd(.25,1.15,s)+l*.15)*(1+.45*f*s),m.exposure=xd(1.35,.72,s)*(1+.22*f*s+.08*p),this.sun.color.copy(m.sun),this.sun.intensity=m.sunI,this.sun.position.copy(t).addScaledVector(i,5e3),this.sun.target.position.copy(t),this.hemi.color.copy(m.hemiSky),this.hemi.groundColor.copy(m.hemiGround),this.hemi.intensity=m.hemiI,this.cabSun.color.copy(m.sun),this.cabSun.intensity=m.sunI*.9,this.cabHemi.color.copy(m.hemiSky),this.cabHemi.groundColor.copy(m.hemiGround),this.cabHemi.intensity=m.hemiI*.85+.06,this.fog.color.copy(m.fog);let w=o.visSm>=9.5?110:Math.exp(xd(Math.log(5),Math.log(110),bd((o.visSm-3)/7,0,1)));this.fog.density=Math.max(this.baseFog,1/(w*850))*(1+1.8*u*(1-f));let T=this.uniforms;T.uFogDensity.value=this.fog.density,T.uSunDir.value.copy(i),T.uSunColor.value.copy(m.sun).multiplyScalar(xd(.05,1,s)*(1-.78*f)),T.uFogColor.value.copy(m.fog),T.uNight.value=l,T.uWet.value=o.wet,T.uSkyColor.value.setRGB(.22,.42,.78).lerp(new q(.35,.3,.45),d*.7).lerp(new q(.5,.48,.6),u*.5),T.uSkyColor.value.lerp(new q(.5,.53,.57),f*.9).lerp(new q(.01,.015,.03),l),T.uHorizonColor.value.copy(m.fog),T.uAmbient.value.copy(m.hemiSky).multiplyScalar(m.hemiI*.6);let E=this.sky.material.uniforms;return E.rayleigh.value=xd(2.4,1.2,s)*(1-.4*f)+u*.6,E.turbidity.value=xd(6,3,s)+f*5+u*2.5,E.cloudCoverage.value=bd(.08+o.cloud*.9,0,.99),E.cloudDensity.value=xd(.45,1,f),this.skyGray.value=f*.92*(1-l*.5),this.skyLid.value.copy(m.fog),this.skyScale.value=.3*(1-.3*p)*(1-.15*f),this.stars.material.opacity=bd(l*1.1-.1,0,1)*(1-f),this.stars.position.copy(t),l}update(e){this.uniforms.uTime.value+=e,this.sky.material.uniforms.time.value+=e}},Bf=6371e3;function Vf(e){return e*e/(2*Bf)*.87}var Hf=class{patches;constructor(e){this.patches=e}heightAt(e,t){for(let n of this.patches){if(Math.abs(e)>n.half||Math.abs(t)>n.half)continue;let r=n.grid,i=2*n.half/(r-1),a=(e+n.half)/i,o=(t+n.half)/i,s=Math.min(r-2,Math.max(0,Math.floor(a))),c=Math.min(r-2,Math.max(0,Math.floor(o))),l=a-s,u=o-c,d=n.heights,f=d[c*r+s]*(1-l)+d[c*r+s+1]*l,p=d[(c+1)*r+s]*(1-l)+d[(c+1)*r+s+1]*l;return f*(1-u)+p*u}return 0}},Uf=`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aNormalT;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vN;
  void main() {
    vUv = uv;
    vN = aNormalT;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorld = worldPos.xyz;
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Wf=`
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D uOrtho;
  uniform sampler2D uWaterMask;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uAmbient;
  uniform float uTime;
  uniform float uNight;
  uniform float uWet;
  uniform float uDetail;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vN;

  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x), f.y); }

  vec3 waterNormal(vec2 p, float dist) {
    float t = uTime;
    vec2 g = vec2(0.0);
    // sum of directional sine waves (analytic gradient)
    const int N = 5;
    vec2 dirs[5]; dirs[0]=vec2(0.8,0.6); dirs[1]=vec2(-0.4,0.92); dirs[2]=vec2(0.95,-0.3); dirs[3]=vec2(-0.7,-0.71); dirs[4]=vec2(0.2,-0.98);
    float ks[5]; ks[0]=0.045; ks[1]=0.09; ks[2]=0.17; ks[3]=0.31; ks[4]=0.6;
    for (int i=0;i<N;i++){
      float k = ks[i];
      float a = 0.35 / (1.0 + float(i)*1.6);
      float ph = dot(dirs[i], p) * k + t * sqrt(9.81*k) * 0.8;
      g += dirs[i] * a * k * cos(ph);
    }
    g += (vec2(vnoise(p*0.7+t*0.4), vnoise(p*0.7-t*0.37)) - 0.5) * 0.05;
    float fade = 1.0 - smoothstep(300.0, 6000.0, dist);
    g *= fade * 1.4;
    return normalize(vec3(-g.x, 1.0, -g.y));
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec3 albedo = texture2D(uOrtho, vUv).rgb;
    float wm = texture2D(uWaterMask, vUv).r;
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);

    // detail noise to break up the imagery up close
    float dn = vnoise(vWorld.xz * 0.35) * 0.6 + vnoise(vWorld.xz * 1.7) * 0.4;
    albedo *= mix(1.0, 0.86 + dn * 0.28, uDetail * (1.0 - smoothstep(200.0, 1500.0, dist)));

    // relief shading relative to flat ground (imagery already contains real lighting)
    float flatL = max(uSunDir.y, 0.0) + 0.3;
    float slopeL = max(dot(N, uSunDir), 0.0) + 0.3;
    float shade = clamp(slopeL / flatL, 0.35, 1.7);
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    // the photo already contains midday light: re-light it at roughly unit gain
    vec3 land = albedo * (mix(1.0, shade, 0.65) * uSunColor * 0.92 * dayK + uAmbient * 0.3);

    // night: small warm points of light where the imagery looks built-up,
    // filtered to their average once a cell is smaller than a pixel
    float luma = dot(albedo, vec3(0.299, 0.587, 0.114));
    float sat = max(max(albedo.r, albedo.g), albedo.b) - min(min(albedo.r, albedo.g), albedo.b);
    float urban = smoothstep(0.12, 0.3, luma) * (1.0 - smoothstep(0.06, 0.16, sat)) * (1.0 - wm);
    if (uNight > 0.01 && urban > 0.0) {
      vec2 cp = vWorld.xz / 11.0;
      vec2 cell = floor(cp);
      vec2 o = fract(cp) - 0.5 - (vec2(hash12(cell + 1.7), hash12(cell + 5.3)) - 0.5) * 0.6;
      float on = step(0.8, hash12(cell)) * (0.5 + 0.5 * hash12(cell + 3.1));
      float dotk = exp(-dot(o, o) * 70.0) * on;
      float avg = 0.2 * 0.75 * 0.045;
      float fw = length(fwidth(cp));
      float lightK = mix(dotk, avg, smoothstep(0.25, 0.9, fw));
      float farK = smoothstep(700.0, 2500.0, dist);
      land += vec3(1.0, 0.74, 0.46) * urban * lightK * 9.0 * uNight * farK;
    }

    // rain soaks the grass a shade darker
    land *= 1.0 - 0.16 * uWet;
    // water
    vec3 col = land;
    if (wm > 0.02) {
      vec3 n = waterNormal(vWorld.xz, dist);
      vec3 R = reflect(-V, n);
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
      vec3 skyR = mix(uHorizonColor, uSkyColor, pow(clamp(R.y, 0.0, 1.0), 0.45)) * 0.72;
      vec3 deep = vec3(0.010, 0.040, 0.062) * (uSunColor * 1.2 + uAmbient);
      vec3 shallow = albedo * 0.55;
      vec3 body = mix(deep, shallow, 0.25);
      float spec = pow(max(dot(R, uSunDir), 0.0), 380.0) * 14.0 + pow(max(dot(R, uSunDir), 0.0), 40.0) * 0.12;
      vec3 water = mix(body, skyR, fres) + uSunColor * spec;
      col = mix(land, water, smoothstep(0.02, 0.6, wm));
    }
    // aerial perspective: far country takes on the colour of the sky at the
    // horizon (blue-grey by day, pink at dawn and dusk), so the skyline reads
    // as distance instead of a dark band, and a low sun hazes it more
    float lowSun = 1.0 - clamp(uSunDir.y * 6.0, 0.0, 1.0);
    float aer = smoothstep(1500.0, 28000.0, dist) * (0.3 + 0.2 * lowSun) * (1.0 - uNight * 0.85);
    col = mix(col, uHorizonColor * 0.85, aer);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Gf=class{group=new Tn;field;materials=[];constructor(e,t,n){this.field=new Hf(e),e.forEach((r,i)=>{let a=i>0?e[i-1]:null,o=this.buildGeometry(r,a,n),s=this.texture(r.ortho,n.anisotropy,!0),c=this.texture(r.waterMask,1,!1),l=new xo({uniforms:{...vo.clone(Q.fog),uOrtho:{value:s},uWaterMask:{value:c},uDetail:{value:+(i===0)},uSunDir:t.uniforms.uSunDir,uSunColor:t.uniforms.uSunColor,uSkyColor:t.uniforms.uSkyColor,uHorizonColor:t.uniforms.uHorizonColor,uAmbient:t.uniforms.uAmbient,uTime:t.uniforms.uTime,uNight:t.uniforms.uNight,uWet:t.uniforms.uWet},vertexShader:Uf,fragmentShader:Wf,fog:!0});this.materials.push(l);let u=new Y(o,l);u.renderOrder=i,u.frustumCulled=i>0,u.name=`terrain_${r.name}`,this.group.add(u)})}texture(e,n,r){if(!e){let e=new $r(new Uint8Array([90,100,80,255]),1,1);return e.needsUpdate=!0,e}let i=new Wt(e);return i.flipY=!1,i.colorSpace=r?Fe:``,i.anisotropy=n,i.wrapS=i.wrapT=t,i.generateMipmaps=!0,i.minFilter=c,i.needsUpdate=!0,i}buildGeometry(e,t,n){let r=Math.max(1,n.stride),i=Math.floor((e.grid-1)/r)+1,a=2*e.half/(e.grid-1)*r,o=e.heights,s=e.grid,c=(e,t)=>o[Math.min(s-1,t*r)*s+Math.min(s-1,e*r)],l=n.viewer.x,u=n.viewer.z,d=Math.max(4,a*.15),f=t?t.half:-1,p=[],m=[],h=[],g=[],_=(t,r,i)=>{let a=i-n.fieldElev-Vf(Math.hypot(t-l,r-u));return n.sink&&e.half<=4e3&&(a-=n.sink(t,r)),a};for(let n=0;n<i;n++)for(let r=0;r<i;r++){let o=-e.half+r*a,s=-e.half+n*a,l=c(r,n);t&&Math.abs(o)<=t.half+.001&&Math.abs(s)<=t.half+.001&&(l=Kf(t,o,s)),p.push(o,_(o,s,l),s),m.push((o+e.half)/(2*e.half),(s+e.half)/(2*e.half));let u=c(Math.max(0,r-1),n),d=c(Math.min(i-1,r+1),n),f=c(r,Math.max(0,n-1)),g=c(r,Math.min(i-1,n+1)),v=(u-d)/(2*a),y=(f-g)/(2*a),b=1/Math.hypot(v,1,y);h.push(v*b,b,y*b)}for(let n=0;n<i-1;n++)for(let r=0;r<i-1;r++){if(t){let t=-e.half+r*a,i=-e.half+n*a,o=t+a,s=i+a;if(t>=-f-.001&&o<=f+.001&&i>=-f-.001&&s<=f+.001)continue}let o=n*i+r,s=o+1,c=o+i,l=c+1;r+n&1?g.push(o,c,s,s,c,l):g.push(o,c,l,o,l,s)}let v=e=>{for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1],i=p.length/3;for(let e of[n,r])p.push(p[e*3],p[e*3+1]-d,p[e*3+2]),m.push(m[e*2],m[e*2+1]),h.push(h[e*3],h[e*3+1],h[e*3+2]);g.push(n,i,r,r,i,i+1)}},y=[],b=[],x=[],S=[];for(let e=0;e<i;e++)y.push(e),b.push((i-1)*i+(i-1-e)),x.push((i-1-e)*i),S.push(e*i+i-1);v(y),v(S),v(b),v(x);let C=new Dr;return C.setAttribute(`position`,new J(p,3)),C.setAttribute(`uv`,new J(m,2)),C.setAttribute(`aNormalT`,new J(h,3)),C.setIndex(g),C.computeBoundingSphere(),C}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of this.materials)e.uniforms.uOrtho.value.dispose(),e.uniforms.uWaterMask.value.dispose(),e.dispose()}};function Kf(e,t,n){let r=e.grid,i=2*e.half/(r-1),a=(t+e.half)/i,o=(n+e.half)/i,s=Math.min(r-2,Math.max(0,Math.floor(a))),c=Math.min(r-2,Math.max(0,Math.floor(o))),l=Math.min(1,Math.max(0,a-s)),u=Math.min(1,Math.max(0,o-c)),d=e.heights,f=d[c*r+s]*(1-l)+d[c*r+s+1]*l,p=d[(c+1)*r+s]*(1-l)+d[(c+1)*r+s+1]*l;return f*(1-u)+p*u}var qf=class{field;fieldElev;viewer;constructor(e,t,n){this.field=e,this.fieldElev=t,this.viewer=n}ground(e,t){return this.field.heightAt(e,t)-this.fieldElev}drop(e,t){return Vf(Math.hypot(e-this.viewer.x,t-this.viewer.z))}y(e,t,n=0){return this.ground(e,t)-this.drop(e,t)+n}};function Jf(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Yf(t,n=!0,r=!0){let i=new Ii(t);return i.colorSpace=n?Fe:``,r&&(i.wrapS=i.wrapT=e),i.anisotropy=8,i}function Xf(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Nd(n,r),l=Nd(n+1,r),u=Nd(n,r+1),d=Nd(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function Zf(e,t=1){let[n,r]=Jf(512,512),[i,a]=Jf(512,512);a.fillStyle=`#000`,a.fillRect(0,0,512,512);let o=e===`residential`?6:e===`glass`?16:12,s=512/o,[c,l]={office:[`#b9b4aa`,`#2b3640`],glass:[`#5c7286`,`#22313d`],residential:[`#d8cbb5`,`#3a3833`],industrial:[`#a7a59d`,`#444`],hangar:[`#c9ccce`,`#555`],parking:[`#a9a69e`,`#1b1b1b`]}[e];if(r.fillStyle=c,r.fillRect(0,0,512,512),e===`hangar`||e===`industrial`){for(let e=0;e<512;e+=4)r.fillStyle=`rgba(0,0,0,${.05+(e%8==0?.06:0)})`,r.fillRect(e,0,2,512);if(e===`industrial`)for(let e=0;e<8;e+=4)for(let n=0;n<o;n++)r.fillStyle=l,r.fillRect(n*s+s*.2,e*64+22.4,s*.6,11.52),Nd(n+t*7,e)>.75&&(a.fillStyle=`rgba(255,236,200,0.55)`,a.fillRect(n*s+s*.2,e*64+22.4,s*.6,11.52))}else if(e===`parking`)for(let e=0;e<8;e++)r.fillStyle=`#1e1e1e`,r.fillRect(0,e*64+22.4,512,28.8),r.fillStyle=`rgba(255,255,255,0.05)`,r.fillRect(0,e*64+19.2,512,3),a.fillStyle=`rgba(255,226,170,0.32)`,a.fillRect(0,e*64+23.04,512,26.88);else{for(let n=0;n<8;n++){let i=Nd(n+t*13,t*3);for(let c=0;c<o;c++){let o=c*s+(e===`glass`?1:s*.14),u=n*64+(e===`glass`?1:14.08),d=e===`glass`?s-2:s*.72,f=e===`glass`?62:35.84,p=r.createLinearGradient(o,u,o+d,u+f);p.addColorStop(0,l),p.addColorStop(1,Qf(l,1.35)),r.fillStyle=p,r.fillRect(o,u,d,f);let m=Nd(c+t*31,n+t*17);e===`glass`?(a.fillStyle=`#ffeed6`,a.globalAlpha=m<.8?.3+i*.1:.16,a.fillRect(o,u,d,f),a.globalAlpha=1):m<.15+i*.45&&(a.fillStyle=Nd(c,n+99)>.15?`#ffd8a4`:`#f2f0ea`,a.globalAlpha=.22+Nd(c+5,n)*.3,a.fillRect(o,u,d,f),a.globalAlpha=1)}}e===`glass`&&(r.fillStyle=`rgba(200,220,240,0.12)`,r.fillRect(0,0,512,256))}return{map:Yf(n),emissive:Yf(i)}}function Qf(e,t){let n=parseInt(e.slice(1),16),r=Math.min(255,(n>>16&255)*t),i=Math.min(255,(n>>8&255)*t),a=Math.min(255,(n&255)*t);return`rgb(${r|0},${i|0},${a|0})`}function $f(){let[e,t]=Jf(256,256),n=t.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=Nd(t,e)*18+Xf(t/6,e/6)*10,i=(e*256+t)*4;n.data[i]=46+r,n.data[i+1]=50+r,n.data[i+2]=58+r,n.data[i+3]=255}return t.putImageData(n,0,0),t.strokeStyle=`rgba(0,0,0,0.25)`,t.lineWidth=2,t.strokeRect(0,0,256,256),Yf(e)}function ep(){let[e,t]=Jf(256,256);t.fillStyle=`#2a2d31`,t.fillRect(0,0,256,256),t.fillStyle=`#1d1f22`;for(let e=6;e<256;e+=12)for(let n=6;n<256;n+=12)t.fillRect(n,e,3,3);return t.strokeStyle=`#3a3e44`,t.lineWidth=3,t.strokeRect(1,1,254,254),Yf(e)}function tp(e=`#4a4f57`){let[t,n]=Jf(256,256);n.fillStyle=e,n.fillRect(0,0,256,256);for(let e=0;e<400;e++)n.fillStyle=`rgba(255,255,255,${Nd(e,1)*.04})`,n.fillRect(0,Nd(e,2)*256,256,1);return Yf(t)}var np=`
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm3(vec2 p) { return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.3 + vnoise(p * 4.71 + 3.3) * 0.15; }
`,rp=`
  // fraction of the pixel footprint [x - w/2, x + w/2] inside [a, b]
  float band(float x, float a, float b, float w) {
    float lo = max(x - 0.5 * w, a);
    float hi = min(x + 0.5 * w, b);
    return clamp((hi - lo) / w, 0.0, 1.0);
  }
  // integral of a square wave that is 1 on [0, on) of every period p
  float dashI(float x, float on, float p) { return floor(x / p) * on + min(mod(x, p), on); }
  float dashes(float x, float on, float p, float w) {
    return clamp((dashI(x + 0.5 * w, on, p) - dashI(x - 0.5 * w, on, p)) / w, 0.0, 1.0);
  }
`,ip=`
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform float uNight;
  // rain: 0 dry .. 1 soaked; the sky colour a wet surface mirrors
  uniform float uWet;
  uniform vec3 uSkyRefl;
  vec3 lightFlat(vec3 albedo, vec3 V, float gloss) {
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    // wet pavement is darker, with a sheen of sky and a tighter sun glint
    albedo *= 1.0 - 0.3 * uWet;
    vec3 col = albedo * (uSunColor * 0.92 * dayK + uAmbient * 0.3);
    vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
    float g = gloss + uWet * 0.45;
    if (g > 0.0) {
      float sp = pow(max(dot(R, uSunDir), 0.0), mix(48.0, 260.0, uWet));
      col += uSunColor * sp * g * dayK;
    }
    if (uWet > 0.0) {
      float fres = 0.04 + 0.96 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
      col += uSkyRefl * fres * uWet * 0.42;
    }
    return col;
  }
`,ap=`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 color;
  attribute vec2 aUv;
  attribute float aLit;
  varying vec3 vColor;
  varying vec2 vUv;
  varying float vLit;
  varying vec3 vWorld;
  void main() {
    vColor = color;
    vUv = aUv;
    vLit = aLit;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,op=.05,sp=.7,cp=class e{half;cell;n;data;constructor(e=4e3,t=4){this.half=e,this.cell=t,this.n=Math.ceil(2*e/t),this.data=new Uint8Array(this.n*this.n)}ci(e){return Math.floor((e+this.half)/this.cell)}get(e,t){let n=this.ci(e),r=this.ci(t);return n<0||r<0||n>=this.n||r>=this.n?!1:this.data[r*this.n+n]!==0}fillCapsule(e,t,n,r,i){let a=this.n,o=this.cell,s=this.half,c=Math.max(0,this.ci(Math.min(e,n)-i)),l=Math.min(a-1,this.ci(Math.max(e,n)+i)),u=Math.max(0,this.ci(Math.min(t,r)-i)),d=Math.min(a-1,this.ci(Math.max(t,r)+i)),f=n-e,p=r-t,m=f*f+p*p||1e-9,h=i*i;for(let n=u;n<=d;n++){let r=-s+(n+.5)*o;for(let i=c;i<=l;i++){let c=-s+(i+.5)*o,l=((c-e)*f+(r-t)*p)/m;l=l<0?0:l>1?1:l;let u=c-e-f*l,d=r-t-p*l;u*u+d*d<=h&&(this.data[n*a+i]=1)}}}fillPolygon(e){let t=this.n,n=this.cell,r=this.half,i=1/0,a=-1/0;for(let t of e)for(let e=1;e<t.length;e+=2)i=Math.min(i,t[e]),a=Math.max(a,t[e]);let o=Math.max(0,this.ci(i)),s=Math.min(t-1,this.ci(a)),c=[];for(let i=o;i<=s;i++){let a=-r+(i+.5)*n;c.length=0;for(let t of e){let e=t.length;for(let n=0,r=e-2;n<e;r=n,n+=2){let e=t[n+1],i=t[r+1];e>a!=i>a&&c.push(t[n]+(a-e)/(i-e)*(t[r]-t[n]))}}c.sort((e,t)=>e-t);for(let e=0;e+1<c.length;e+=2){let a=Math.max(0,Math.ceil((c[e]+r)/n-.5)),o=Math.min(t-1,Math.floor((c[e+1]+r)/n-.5));for(let e=a;e<=o;e++)this.data[i*t+e]=1}}}dilate(t){let n=this.n,r=new Uint8Array(n*n),i=new e(this.half,this.cell);for(let e=0;e<n;e++){let i=e*n,a=0;for(let e=0;e<Math.min(n,t);e++)a+=this.data[i+e];for(let e=0;e<n;e++)e+t<n&&(a+=this.data[i+e+t]),e-t-1>=0&&(a-=this.data[i+e-t-1]),r[i+e]=+(a>0)}for(let e=0;e<n;e++){let a=0;for(let i=0;i<Math.min(n,t);i++)a+=r[i*n+e];for(let o=0;o<n;o++)o+t<n&&(a+=r[(o+t)*n+e]),o-t-1>=0&&(a-=r[(o-t-1)*n+e]),i.data[o*n+e]=+(a>0)}return i}},lp=new Float32Array(256).map((e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),up=class{data=null;size=1024;half=4e3;constructor(e){if(e?.ortho)try{let t=this.size,[,n]=Jf(t,t);n.drawImage(e.ortho,0,0,t,t),this.data=n.getImageData(0,0,t,t).data,this.half=e.half}catch{this.data=null}}px(e,t,n){let r=this.data,i=this.size,a=Math.min(i-1,Math.max(0,Math.floor((e+this.half)/(2*this.half)*i))),o=(Math.min(i-1,Math.max(0,Math.floor((t+this.half)/(2*this.half)*i)))*i+a)*4;return n[0]=lp[r[o]],n[1]=lp[r[o+1]],n[2]=lp[r[o+2]],n}sample(e,t,n,r,i){if(!this.data)return i[0]=r[0],i[1]=r[1],i[2]=r[2],i;let a=[],o=[[0,0],[n,0],[-n,0],[0,n],[0,-n]];for(let[n,r]of o)a.push(this.px(e+n,t+r,[0,0,0]));a.sort((e,t)=>e[0]*.3+e[1]*.59+e[2]*.11-(t[0]*.3+t[1]*.59+t[2]*.11));let s=a[2],c=s[0]*.3+s[1]*.59+s[2]*.11,l=Math.min(.4,Math.max(.045,c));for(let e=0;e<3;e++){let t=c>1e-4?s[e]/c*l:l;i[e]=l+(t-l)*.3}return i}};function dp(e,t,n=45){return t>0?t:e===`taxiway`?23:e===`stopway`?n:18}var fp=class{osm;model;mask=new cp;segs=[];fillets=[];aprons=[];apronPoles=[];nodeW=new Map;constructor(e,t){this.osm=e,this.model=t;let n=e.nodes,r=new Map,i=(e,t,i,a)=>{let o=n[2*t]-n[2*e],s=n[2*t+1]-n[2*e+1],c=Math.hypot(o,s);if(c<.5)return;let l=r.get(e);l||r.set(e,l=[]),l.push({dx:o/c,dz:s/c,w:i,ang:Math.atan2(s,o),len:c,paved:a})};e.ways.forEach((e,r)=>{if(e.k===`parking_position`)return;let a=45;if(e.k===`runway`||e.k===`stopway`){let r=e.n[0],i=t.runways.find(e=>Math.abs(e.d(n[2*r],n[2*r+1]))<30);a=i?i.width:45}let o=e.k===`runway`?a:dp(e.k,e.w,a);for(let t=0;t+1<e.n.length;t++){let a=e.n[t],s=e.n[t+1];e.k!==`runway`&&this.segs.push({ax:n[2*a],az:n[2*a+1],bx:n[2*s],bz:n[2*s+1],w:o,kind:e.k,ref:e.ref,way:r}),i(a,s,o,e.k!==`runway`),i(s,a,o,e.k!==`runway`),e.k!==`runway`&&(this.nodeW.set(a,Math.max(this.nodeW.get(a)??0,o)),this.nodeW.set(s,Math.max(this.nodeW.get(s)??0,o)))}});for(let[e,t]of r){if(t.length<2||!t.some(e=>e.paved))continue;t.sort((e,t)=>e.ang-t.ang);let r=n[2*e],i=n[2*e+1];for(let e=0;e<t.length;e++){let n=t[e],a=t[(e+1)%t.length];if(!n.paved&&!a.paved)continue;let o=a.ang-n.ang;if(e===t.length-1&&(o+=Math.PI*2),o<.2||o>2.55)continue;let s=this.fillet(r,i,n,a,o);s&&this.fillets.push(s)}}let a=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2)e[i+1]>n!=e[a+1]>n&&t<(e[a]-e[i])*(n-e[i+1])/(e[a+1]-e[i+1])+e[i]&&(r=!r);return r},o=e=>t.runways.some(t=>{let n=Math.max(4,Math.round(t.length/50)),r=0;for(let i=0;i<=n;i++){let o=t.a.x+(t.b.x-t.a.x)*i/n,s=t.a.z+(t.b.z-t.a.z)*i/n;a(e[0],o,s)&&!e.slice(1).some(e=>a(e,o,s))&&r++}return r/(n+1)>.2});for(let t of e.aprons){let e=[t.o,...t.h];o(e)||this.aprons.push({rings:e})}this.placeApronPoles();let s=this.mask;for(let e of t.runways){let t=e.width>=40?7.5:3,n=e.width/2+t,r=-e.uz*n,i=e.ux*n,a=e.a,o=e.b;s.fillPolygon([[a.x+r,a.z+i,o.x+r,o.z+i,o.x-r,o.z-i,a.x-r,a.z-i]])}for(let e of this.segs)s.fillCapsule(e.ax,e.az,e.bx,e.bz,e.w/2);for(let e of this.fillets){let t=[e.cx,e.cz,...e.pts];s.fillPolygon([t])}for(let e of this.aprons)s.fillPolygon(e.rings)}fillet(e,t,n,r,i){let a=-n.dz,o=n.dx,s=r.dz,c=-r.dx,l=n.w/2,u=r.w/2,d=s*u-a*l,f=c*u-o*l,p=n.dx*-r.dz-n.dz*-r.dx;if(Math.abs(p)<1e-4)return null;let m=(d*-r.dz-f*-r.dx)/p,h=(n.dx*f-n.dz*d)/p;if(m<-2||h<-2||m>80||h>80)return null;let g=e+a*l+n.dx*m,_=t+o*l+n.dz*m,v=Math.min(n.w,r.w,30)*1.9*Math.sqrt(Math.max(0,1-i/2.6));if(v=Math.min(v,Math.max(3,n.len-m),Math.max(3,r.len-h)),v<2)return null;let y=g+n.dx*v,b=_+n.dz*v,x=g+r.dx*v,S=_+r.dz*v,C=[];for(let e=0;e<=8;e++){let t=e/8,n=1-t;C.push(n*n*y+2*n*t*g+t*t*x,n*n*b+2*n*t*_+t*t*S)}return{cx:g,cz:_,nx:e,nz:t,pts:C}}placeApronPoles(){let e=this.osm.tower;for(let t of this.aprons){let n=t.rings[0],r=0;for(let e=0,t=n.length-2;e<n.length;t=e,e+=2)r+=n[t]*n[e+1]-n[e]*n[t+1];if(Math.abs(r)/2<6e3)continue;let i=r>0?1:-1,a=70;for(let t=0;t<n.length;t+=2){let r=(t+2)%n.length,o=n[r]-n[t],s=n[r+1]-n[t+1],c=Math.hypot(o,s);if(c<1)continue;let l=-s/c*i*-1,u=o/c*i*-1,d=a;for(;d<c;){let r=n[t]+o/c*d+l*8,i=n[t+1]+s/c*d+u*8;(!e||Math.hypot(r-e.x,i-e.z)>170)&&this.apronPoles.push({x:r,z:i}),d+=140}a=d-c}}}sinkFn(){let e=this.mask.dilate(12);return(t,n)=>e.get(t,n)?sp:0}paved(e,t){return this.mask.get(e,t)}},pp=`
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${np}
  ${rp}
  ${ip}
  uniform float uJoints;
  uniform vec3 uFlood;
  varying vec3 vColor;
  varying vec2 vUv;
  varying float vLit;
  varying vec3 vWorld;
  void main() {
    #include <logdepthbuf_fragment>
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    vec3 alb = vColor;
    // fine wear and patching
    float n = fbm3(vWorld.xz * 0.09);
    float n2 = vnoise(vWorld.xz * 0.9);
    float near = 1.0 - smoothstep(300.0, 1800.0, dist);
    alb *= 0.9 + 0.2 * n + (n2 - 0.5) * 0.12 * near;
    // concrete slab joints (box filtered so they fade out with distance)
    if (uJoints > 0.5) {
      vec2 fw = max(fwidth(vUv), vec2(1e-3));
      float jx = dashes(vUv.x + 0.06, 0.12, 7.6, fw.x);
      float jz = dashes(vUv.y + 0.06, 0.12, 7.6, fw.y);
      alb *= 1.0 - 0.35 * max(jx, jz);
      // slab-to-slab tone variation
      vec2 cell = floor(vUv / 7.6);
      alb *= 0.94 + 0.12 * hash12(cell);
    }
    vec3 col = lightFlat(alb, V, 0.035);
    // night floodlighting on aprons, faint glow elsewhere
    col += alb * uFlood * (vLit * 2.2 + 0.03) * uNight;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function mp(e,t,n){return new xo({uniforms:{...vo.clone(Q.fog),uSunDir:e.uniforms.uSunDir,uSunColor:e.uniforms.uSunColor,uAmbient:e.uniforms.uAmbient,uNight:e.uniforms.uNight,uWet:e.uniforms.uWet,uSkyRefl:e.uniforms.uHorizonColor,uJoints:{value:+!!t},uFlood:{value:new q(1,.82,.62)}},vertexShader:ap,fragmentShader:pp,fog:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2})}var hp=class{pos=[];col=[];uv=[];lit=[];idx=[];get count(){return this.pos.length/3}vert(e,t,n,r,i,a,o=0){return this.pos.push(e,t,n),this.col.push(r[0],r[1],r[2]),this.uv.push(i,a),this.lit.push(o),this.count-1}geometry(){let e=new Dr;return e.setAttribute(`position`,new J(this.pos,3)),e.setAttribute(`color`,new J(this.col,3)),e.setAttribute(`aUv`,new J(this.uv,2)),e.setAttribute(`aLit`,new J(this.lit,1)),e.setIndex(this.idx),e.computeBoundingSphere(),e}},gp=[.085,.086,.09],_p=[.3,.295,.28];function vp(e,t,n,r){let i=new Tn;i.name=`pavement`;let a=[0,0,0],o=(e,n)=>t.y(e,n,op),s=new hp,c=e.osm.nodes;for(let t of e.segs){let e=t.bx-t.ax,n=t.bz-t.az,i=Math.hypot(e,n);if(i<.3)continue;let c=e/i,l=-(n/i)*(t.w/2),u=c*(t.w/2),d=Math.max(1,Math.ceil(i/16)),f=s.count;for(let c=0;c<=d;c++){let f=c/d,p=t.ax+e*f,m=t.az+n*f,h=r.sample(p,m,9,(t.kind,gp),a);s.vert(p+l,o(p+l,m+u),m+u,h,f*i,t.w/2),s.vert(p-l,o(p-l,m-u),m-u,h,f*i,-t.w/2)}for(let e=0;e<d;e++){let t=f+e*2;s.idx.push(t,t+2,t+1,t+1,t+2,t+3)}}for(let[t,n]of e.nodeW){let e=c[2*t],i=c[2*t+1],l=r.sample(e,i,9,gp,a),u=n/2,d=s.vert(e,o(e,i),i,l,0,0);for(let t=0;t<=14;t++){let n=t/14*Math.PI*2,r=e+Math.cos(n)*u,a=i+Math.sin(n)*u;s.vert(r,o(r,a),a,l,0,0)}for(let e=0;e<14;e++)s.idx.push(d,d+1+e,d+2+e)}for(let t of e.fillets){let e=(t.nx+t.cx)/2,n=(t.nz+t.cz)/2,i=r.sample(e,n,9,gp,a),c=s.vert(t.cx,o(t.cx,t.cz),t.cz,i,0,0),l=t.pts;for(let e=0;e<l.length;e+=2)s.vert(l[e],o(l[e],l[e+1]),l[e+1],i,0,0);let u=l.length/2;for(let e=0;e<u-1;e++)s.idx.push(c,c+1+e,c+2+e)}let l=new Y(s.geometry(),mp(n,!1,1));l.renderOrder=5,l.frustumCulled=!1,l.name=`taxiways`,i.add(l);let u=new hp,d=e.apronPoles,f=(e,t)=>{let n=0;for(let r of d){let i=(r.x-e)**2+(r.z-t)**2;i<4e4&&(n+=Math.exp(-i/11250))}return Math.min(1.2,n)};for(let t of e.aprons){let e=t.rings[0];if(e.length<6)continue;let n=0,i=0;for(let t=0;t<e.length;t+=2){let r=(t+2)%e.length,a=Math.hypot(e[r]-e[t],e[r+1]-e[t+1]);a>n&&(n=a,i=Math.atan2(e[r+1]-e[t+1],e[r]-e[t]))}let s=Math.cos(i),c=Math.sin(i),l=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new W(e[n],e[n+1]));return t.length>1&&t[0].distanceTo(t[t.length-1])<.01&&t.pop(),t},d=l(e),p=t.rings.slice(1).map(l),m;try{m=to.triangulateShape(d,p)}catch{continue}let h=[...d,...p.flat()],g=new Map,_=(e,t)=>{let n=`${Math.round(e*10)},${Math.round(t*10)}`,i=g.get(n);if(i===void 0){let l=r.sample(e,t,22,_p,a);i=u.vert(e,o(e,t),t,l,e*s+t*c,-e*c+t*s,f(e,t)),g.set(n,i)}return i},v=(e,t,n,r,i,a,o)=>{let s=Math.hypot(n-e,r-t),c=Math.hypot(i-n,a-r),l=Math.hypot(e-i,t-a),d=Math.max(s,c,l);if(d>24&&o<14){if(d===s){let s=(e+n)/2,c=(t+r)/2;v(e,t,s,c,i,a,o+1),v(s,c,n,r,i,a,o+1)}else if(d===c){let s=(n+i)/2,c=(r+a)/2;v(e,t,n,r,s,c,o+1),v(e,t,s,c,i,a,o+1)}else{let s=(i+e)/2,c=(a+t)/2;v(e,t,n,r,s,c,o+1),v(s,c,n,r,i,a,o+1)}}else u.idx.push(_(e,t),_(n,r),_(i,a))};for(let e of m){let t=h[e[0]],n=h[e[1]],r=h[e[2]];v(t.x,t.y,n.x,n.y,r.x,r.y,0)}}let p=new Y(u.geometry(),mp(n,!0,.5));return p.renderOrder=4,p.frustumCulled=!1,p.name=`aprons`,i.add(p),{group:i,aprons:p,taxiways:l}}var yp=`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 aUv;      // along (m), side (-1 / +1)
  attribute vec4 aLine;    // hw width, dash on, dash period, colour index
  attribute vec2 aPerp;    // unit normal across the ribbon (mitred)
  uniform float uPxAngle;  // radians per screen pixel
  varying vec2 vUv;
  varying vec4 vLine;
  varying vec3 vWorld;
  varying float vHalf;
  void main() {
    vLine = aLine;
    // keep lines at least ~1.4 px wide however far away they are: the band is
    // widened and faded instead of thinning to nothing
    float d = distance(cameraPosition, (modelMatrix * vec4(position, 1.0)).xyz);
    float px = d * uPxAngle;
    float hw = max(aLine.x, px * 0.7);
    float gh = hw + max(0.5, px * 1.2);
    vHalf = hw;
    vec3 p = position + vec3(aPerp.x, 0.0, aPerp.y) * aUv.y * gh;
    vUv = vec2(aUv.x, aUv.y * gh);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,bp=`
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${rp}
  ${ip}
  varying vec2 vUv;
  varying vec4 vLine;
  varying vec3 vWorld;
  varying float vHalf;
  void main() {
    #include <logdepthbuf_fragment>
    vec2 fw = max(fwidth(vUv), vec2(1e-3));
    float hw = max(vHalf, fw.y * 0.7);
    float cov = band(vUv.y, -hw, hw, fw.y);
    // a widened line is a fainter one, but not by the full ratio: real lines
    // read from the tower because of their contrast
    cov *= pow(clamp(vLine.x / hw, 0.0, 1.0), 0.55);
    if (vLine.y > 0.0) cov *= mix(dashes(vUv.x, vLine.y, vLine.z, fw.x), vLine.y / vLine.z, smoothstep(0.6, 1.4, fw.x / vLine.z));
    if (cov < 0.004) discard;
    vec3 alb = vec3(0.6, 0.6, 0.58);
    float ci = vLine.w;
    if (ci < 0.5) alb = vec3(0.8, 0.56, 0.05);          // taxiway yellow
    else if (ci < 1.5) alb = vec3(0.8, 0.8, 0.77);      // white
    else if (ci < 2.5) alb = vec3(0.42, 0.02, 0.016);   // red
    else alb = vec3(0.012);                              // black
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 col = lightFlat(alb, V, 0.02);
    // retroreflective beads catch the lights at night
    col += alb * 0.07 * uNight;
    gl_FragColor = vec4(col, cov * 0.95);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,xp={yellow:0,white:1,red:2,black:3},Sp=class e{frame;pos=[];uv=[];line=[];perp=[];idx=[];static pxAngle={value:9e-4};constructor(e){this.frame=e}ribbon(e,t,n,r=0,i=0){let a=e.length/2;if(a<2)return;let o=[];for(let t=0;t<a-1;t++){let n=e[2*t],r=e[2*t+1],i=e[2*t+2],a=e[2*t+3],s=Math.hypot(i-n,a-r),c=Math.max(1,Math.ceil(s/12));for(let e=0;e<c;e++)o.push(n+(i-n)*e/c,r+(a-r)*e/c)}o.push(e[2*a-2],e[2*a-1]);let s=o.length/2,c=0,l=this.pos.length/3;for(let e=0;e<s;e++){let a=o[2*e],l=o[2*e+1],u=Math.max(0,e-1),d=Math.min(s-1,e+1),f=o[2*d]-o[2*u],p=o[2*d+1]-o[2*u+1],m=Math.hypot(f,p)||1;f/=m,p/=m;let h=1;if(e>0&&e<s-1){let t=a-o[2*e-2],n=l-o[2*e-1],r=Math.hypot(t,n)||1,i=t/r*f+n/r*p;h=1/Math.max(.5,i)}e>0&&(c+=Math.hypot(a-o[2*e-2],l-o[2*e-1]));let g=this.frame.y(a,l,.060000000000000005);this.pos.push(a,g,l,a,g,l),this.uv.push(c,1,c,-1),this.perp.push(-p*h,f*h,-p*h,f*h),this.line.push(t,r,i,n,t,r,i,n)}for(let e=0;e<s-1;e++){let t=l+e*2;this.idx.push(t,t+2,t+1,t+1,t+2,t+3)}}bar(e,t,n,r,i,a,o=0,s=0){this.ribbon([e,t,n,r],i,a,o,s)}build(t){let n=new Dr;n.setAttribute(`position`,new J(this.pos,3)),n.setAttribute(`aUv`,new J(this.uv,2)),n.setAttribute(`aLine`,new J(this.line,4)),n.setAttribute(`aPerp`,new J(this.perp,2)),n.setIndex(this.idx),n.computeBoundingSphere();let r=new Y(n,new xo({uniforms:{...vo.clone(Q.fog),uSunDir:t.uniforms.uSunDir,uSunColor:t.uniforms.uSunColor,uAmbient:t.uniforms.uAmbient,uNight:t.uniforms.uNight,uWet:t.uniforms.uWet,uSkyRefl:t.uniforms.uHorizonColor,uPxAngle:e.pxAngle},vertexShader:yp,fragmentShader:bp,fog:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));return r.renderOrder=7,r.frustumCulled=!1,r.name=`paint`,r}};function Cp(e,t){let n=e.length/2;if(n<3)return e.slice();let r=[e[0],e[1]];for(let i=1;i<n-1;i++){let n=e[2*i-2],a=e[2*i-1],o=e[2*i],s=e[2*i+1],c=e[2*i+2],l=e[2*i+3],u=Math.hypot(o-n,s-a),d=Math.hypot(c-o,l-s);if(u<.1||d<.1)continue;if(((o-n)*(c-o)+(s-a)*(l-s))/(u*d)>.985){r.push(o,s);continue}let f=Math.min(t,u/2,d/2),p=o-(o-n)/u*f,m=s-(s-a)/u*f,h=o+(c-o)/d*f,g=s+(l-s)/d*f;for(let e=0;e<=6;e++){let t=e/6,n=1-t;r.push(n*n*p+2*n*t*o+t*t*h,n*n*m+2*n*t*s+t*t*g)}}return r.push(e[2*n-2],e[2*n-1]),r}function wp(e,t,n=3){let r=[],i=[],a=e.length/2;for(let o=0;o<a-1;o++){let a=e[2*o],s=e[2*o+1],c=e[2*o+2],l=e[2*o+3],u=Math.hypot(c-a,l-s),d=Math.max(1,Math.ceil(u/n));for(let e=o===0?0:1;e<=d;e++){let n=a+(c-a)*e/d,o=s+(l-s)*e/d;t(n,o)?(i.length>=4&&r.push(i),i=[]):i.push(n,o)}}return i.length>=4&&r.push(i),r}function Tp(e,t){let n=t.hold;if(!n)return null;for(let r of t.edges){let i=e.edges[r];if(i.kind===`runway`||i.kind===`stand`)continue;let a=e.nodes[e.edgeOther(i,t.id)],o=a.x-t.x,s=a.z-t.z,c=Math.hypot(o,s);if(c<.5)continue;o/=c,s/=c;let l=n.rwy,u=Math.abs(l.d(t.x,t.z)),d=Math.abs(l.d(t.x+o*2,t.z+s*2)),f=l.s(t.x,t.z),p=l.s(t.x+o*2,t.z+s*2),m=Math.max(0,-f,f-l.length);return d+Math.max(0,-p,p-l.length)<u+m?[o,s]:[-o,-s]}return null}function Ep(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Dr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Dp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Dp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Dp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new pr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Op={steady:0,rabbit:1,wigwag:2,obstruction:3,beacon:4,strobe:5},kp=`
  attribute vec3 color;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;
  attribute float aDay;
  uniform float uTime;
  uniform float uNight;
  uniform float uPixelScale;
  uniform float uGain;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSharp;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    if (aSize <= 0.0) {
      // switched off: park outside the clip volume
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vSharp = 1.0;
      vColor = vec3(0.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    float dist = max(1.0, -mv.z);
    // apparent size of the lamp's glow in pixels
    float px = aSize * uPixelScale / dist;
    float k = 1.0;
    if (aKind > 0.5 && aKind < 1.5) {
      float t = fract(uTime * 2.0 - aPhase);
      k = (1.0 - smoothstep(0.0, 0.06, t)) * 3.5;
      px *= 1.6;
    } else if (aKind > 1.5 && aKind < 2.5) {
      k = step(0.5, fract(uTime - aPhase)) * 1.6;
    } else if (aKind > 2.5 && aKind < 3.5) {
      k = smoothstep(0.0, 0.1, fract(uTime * 0.55 + aPhase)) * (1.0 - smoothstep(0.45, 0.6, fract(uTime * 0.55 + aPhase)));
    } else if (aKind > 3.5 && aKind < 4.5) {
      float t = fract(uTime * 0.9 + aPhase);
      k = (1.0 - smoothstep(0.0, 0.12, t)) * 2.5;
    } else if (aKind > 4.5) {
      float t = fract(uTime * 0.8 + aPhase);
      k = ((1.0 - smoothstep(0.0, 0.035, t)) + (1.0 - smoothstep(0.0, 0.035, abs(t - 0.12)))) * 4.0;
      px *= 1.8;
    }
    float vis = mix(aDay, 1.0, uNight);
    // The sprite holds a bright core plus its halo. Distant lamps keep a
    // readable 3 px dot with a flatter profile and fade gently instead of
    // shrinking away; close ones stop growing so they never balloon into glare.
    float size = clamp(px * 2.2, 2.5, 15.0);
    vSharp = mix(1.8, 10.0, smoothstep(3.0, 10.0, size));
    // atmospheric extinction (about 55% left at 18 km)
    vAlpha = vis * k * clamp(px / 1.1, 0.3, 1.0) * uGain * exp(-dist / 30000.0);
    vColor = color;
    gl_PointSize = size;
    if (vAlpha < 0.002) gl_PointSize = 0.0;
  }
`,Ap=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSharp;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float core = exp(-r2 * vSharp);
    float halo = exp(-r2 * 3.0) * 0.22 * (1.0 - r2);
    float a = (core * 1.1 + halo * 0.7) * vAlpha;
    gl_FragColor = vec4(vColor * a, 1.0);
  }
`,jp=class{dynamic;points;material;pos=[];col=[];size=[];kind=[];phase=[];day=[];geo=new Dr;uniforms={uTime:{value:0},uNight:{value:0},uPixelScale:{value:800},uGain:{value:1}};constructor(e=!1){this.dynamic=e,this.material=new xo({uniforms:this.uniforms,vertexShader:kp,fragmentShader:Ap,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}),this.points=new Ni(this.geo,this.material),this.points.frustumCulled=!1,this.points.renderOrder=10}get count(){return this.size.length}add(e,t,n,r,i=1.2,a=0,o=0,s=.08){return this.pos.push(e,t,n),Array.isArray(r)?this.col.push(r[0],r[1],r[2]):this.col.push(r.r,r.g,r.b),this.size.push(i),this.kind.push(a),this.phase.push(o),this.day.push(s),this.size.length-1}build(){let e=this.geo,t=this.dynamic?Be:ze;e.setAttribute(`position`,new J(this.pos,3).setUsage(t)),e.setAttribute(`color`,new J(this.col,3).setUsage(t)),e.setAttribute(`aSize`,new J(this.size,1).setUsage(t)),e.setAttribute(`aKind`,new J(this.kind,1)),e.setAttribute(`aPhase`,new J(this.phase,1)),e.setAttribute(`aDay`,new J(this.day,1).setUsage(t)),e.computeBoundingSphere()}setPos(e,t,n,r){this.geo.attributes.position.setXYZ(e,t,n,r)}setColor(e,t,n,r){this.geo.attributes.color.setXYZ(e,t,n,r)}setSize(e,t){this.geo.attributes.aSize.setX(e,t)}setDay(e,t){this.geo.attributes.aDay.setX(e,t)}commit(){let e=this.geo.attributes;e.position.needsUpdate=!0,e.color.needsUpdate=!0,e.aSize.needsUpdate=!0,e.aDay.needsUpdate=!0}update(e,t,n,r){this.uniforms.uTime.value=e,this.uniforms.uNight.value=t,this.uniforms.uPixelScale.value=r/(2*Math.tan(n.fov*Math.PI/180/2))}},Mp=`0123456789LCR`,Np=128,Pp=384,Fp=null;function Ip(){if(Fp)return Fp;let[e,t]=Jf(1664,Pp);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#fff`,t.lineCap=`butt`,t.lineJoin=`miter`;let n=Math.PI,r={0:e=>{e.moveTo(2.6,12),e.arc(10,12,7.4,n,2*n),e.lineTo(17.4,48),e.arc(10,48,7.4,0,n),e.closePath()},1:e=>{e.moveTo(4.5,9.5),e.lineTo(11.5,2.6),e.lineTo(11.5,57.5)},2:e=>{e.moveTo(2.6,12.5),e.arc(10,12,7.4,n,.42),e.lineTo(2.6,57.4),e.lineTo(17.6,57.4)},3:e=>{e.ellipse(10,15,7.4,12.4,0,n+.55,n/2),e.lineTo(6,27.6),e.moveTo(10,28.4),e.ellipse(10,43,7.4,14.4,0,-n/2,n-.5)},4:e=>{e.moveTo(13.6,57.5),e.lineTo(13.6,2.6),e.lineTo(2.6,41),e.lineTo(17.6,41)},5:e=>{e.moveTo(17.4,2.6),e.lineTo(3.8,2.6),e.lineTo(3.2,27.5),e.lineTo(10,26.4),e.ellipse(10,42,7.4,15.4,0,-n/2,n-.45)},6:e=>{e.moveTo(16.4,6.5),e.ellipse(10,15,7.4,12.4,0,-.7,n,!0),e.lineTo(2.6,42),e.ellipse(10,42,7.4,15.4,0,n,3*n)},7:e=>{e.moveTo(2.4,2.6),e.lineTo(17.4,2.6),e.lineTo(7,57.5)},8:e=>{e.ellipse(10,15,6.6,12.4,0,0,2*n),e.moveTo(17.4,43),e.ellipse(10,43,7.4,14.4,0,0,2*n)},9:e=>{e.translate(20,60),e.rotate(n),r[6](e)},L:e=>{e.moveTo(3.6,2.4),e.lineTo(3.6,57.4),e.lineTo(17.6,57.4)},C:e=>{e.ellipse(10,30,7.4,27.4,0,-.5,.5,!0)},R:e=>{e.moveTo(3.6,57.6),e.lineTo(3.6,2.6),e.lineTo(10,2.6),e.ellipse(10,15.3,7.4,12.7,0,-n/2,n/2),e.lineTo(3.6,28),e.moveTo(9.5,28),e.lineTo(17.6,57.6)}};for(let e=0;e<13;e++)t.save(),t.translate(e*Np,0),t.scale(Np/20,Pp/60),t.lineWidth=5.2,t.beginPath(),r[Mp[e]](t),t.stroke(),t.restore();let i=new Ii(e);return i.flipY=!1,i.colorSpace=``,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=c,Fp=i,i}var Lp=`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 aRw;
  varying vec2 vRw;
  varying vec3 vWorld;
  void main() {
    vRw = aRw;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Rp=`
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${np}
  ${rp}
  ${ip}
  uniform sampler2D uGlyphs;
  uniform float uLen;
  uniform float uWid;
  uniform float uShoulder;
  uniform float uStripes;   // threshold stripes per side
  uniform float uConcrete;
  uniform float uSeed;
  // per end: x displaced threshold (m), y marking (0 visual, 1 non-precision, 2 precision),
  // z rubber (0..1), w centreline start (m from this end)
  uniform vec4 uEndA;
  uniform vec4 uEndB;
  // designator glyphs: tens (-1 none), ones, letter (-1 none)
  uniform vec3 uDesA;
  uniform vec3 uDesB;
  varying vec2 vRw;
  varying vec3 vWorld;

  float glyph(float idx, vec2 g, vec2 gdx, vec2 gdy) {
    if (idx < -0.5 || g.x < 0.0 || g.x > 1.0 || g.y < 0.0 || g.y > 1.0) return 0.0;
    vec2 uv = vec2((idx + g.x) / 13.0, g.y);
    return textureGrad(uGlyphs, uv, gdx * vec2(1.0 / 13.0, 1.0), gdy * vec2(1.0 / 13.0, 1.0)).r;
  }

  // Markings belonging to one end. u: metres from this end's pavement end,
  // v: metres right of the centreline as seen by a pilot landing on this end.
  float endMarks(float u, float v, vec4 E, vec3 D, vec2 fw, vec2 gdx, vec2 gdy) {
    float m = 0.0;
    float disp = E.x;
    float mk = E.y;
    float hw = uWid * 0.5;
    float t = u - disp;
    if (u > uLen * 0.5 + 1.0) return 0.0;
    // displaced threshold: bar, arrowheads and centreline arrows
    if (disp > 1.0) {
      m = max(m, band(u, disp - 3.05, disp, fw.x) * band(v, -hw, hw, fw.y));
      if (u < disp - 3.0) {
        // centreline arrows every 61 m: shaft 0.9 m, head 9 m long
        float a = mod(u - 6.0, 61.0);
        float shaft = band(a, 0.0, 27.0, fw.x) * band(v, -0.45, 0.45, fw.y);
        float hl = clamp((a - 27.0) / 9.0, 0.0, 1.0);
        float head = band(a, 27.0, 36.0, fw.x) * band(abs(v), -1.0, (1.0 - hl) * 1.6, fw.y);
        m = max(m, max(shaft, head) * step(6.0, u));
        // arrowheads across the runway just before the bar
        float k = floor(abs(v) / 3.5);
        float cx = 2.625 + 3.5 * k;
        float ah = clamp((u - (disp - 21.0)) / 13.7, 0.0, 1.0);
        float arrow = band(u, disp - 21.0, disp - 7.3, fw.x) * band(abs(abs(v) - cx), -1.0, (1.0 - ah) * 1.5, fw.y);
        m = max(m, arrow * step(k, uStripes - 1.0));
      }
    }
    if (mk > 0.5) {
      // threshold stripes 45.7 m long, 1.75 m wide, 1.75 m apart, 3.5 m gap on the centreline
      float bu = band(u, disp + 6.0, disp + 51.7, fw.x);
      if (bu > 0.0) {
        float av = abs(v);
        float cov = dashes(av - 1.75, 1.75, 3.5, fw.y) * band(av, 1.75, 3.5 * uStripes, fw.y);
        m = max(m, bu * cov);
      }
    }
    // designator: letter (if any) then the number, 18.3 m tall, read from the approach
    float l0 = disp + 64.0;
    float n0 = D.z > -0.5 ? disp + 94.5 : l0;
    if (D.z > -0.5) m = max(m, glyph(D.z, vec2((v + 3.05) / 6.1, (l0 + 18.3 - u) / 18.3), gdx, gdy));
    float gy = (n0 + 18.3 - u) / 18.3;
    if (D.x > -0.5) {
      m = max(m, glyph(D.x, vec2((v + 7.6) / 6.1, gy), gdx, gdy));
      m = max(m, glyph(D.y, vec2((v - 1.5) / 6.1, gy), gdx, gdy));
    } else {
      m = max(m, glyph(D.y, vec2((v + 3.05) / 6.1, gy), gdx, gdy));
    }
    // aiming point 45.7 x 9.1 m at 311 m (inner edges 22 m apart)
    if (mk > 0.5 && uLen > 1280.0) {
      m = max(m, band(t, 311.0, 356.7, fw.x) * band(abs(v), 11.0, 20.1, fw.y));
    }
    // touchdown zone bars (precision)
    if (mk > 1.5 && t < uLen * 0.5 - 30.0) {
      float av = abs(v);
      float b3 = band(av, 11.0, 12.8, fw.y) + band(av, 14.3, 16.1, fw.y) + band(av, 17.6, 19.4, fw.y);
      float b2 = band(av, 11.0, 12.8, fw.y) + band(av, 14.3, 16.1, fw.y);
      float b1 = band(av, 11.0, 12.8, fw.y);
      m = max(m, band(t, 152.4, 175.3, fw.x) * b3);
      m = max(m, band(t, 457.2, 480.1, fw.x) * b2);
      m = max(m, band(t, 609.6, 632.5, fw.x) * b2);
      m = max(m, band(t, 762.0, 784.9, fw.x) * b1);
      m = max(m, band(t, 914.4, 937.3, fw.x) * b1);
    }
    return m;
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec2 fw = max(fwidth(vRw), vec2(1e-3));
    float s = vRw.x;
    float d = vRw.y;
    float hw = uWid * 0.5;
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    float near = 1.0 - smoothstep(250.0, 2000.0, dist);

    // ---- pavement
    vec3 alb = uConcrete > 0.5 ? vec3(0.27, 0.265, 0.25) : vec3(0.078, 0.079, 0.083);
    float n = fbm3(vec2(s * 0.03, d * 0.11) + uSeed);
    alb *= 0.88 + 0.24 * n;
    // resurfacing patches / lanes
    float lane = hash12(vec2(floor(s / 180.0), floor((d + hw) / (uWid / 3.0))) + uSeed);
    alb *= 0.94 + 0.1 * lane;
    if (uConcrete > 0.5) {
      float jx = dashes(s + 0.05, 0.1, 6.1, fw.x);
      float jz = dashes(d + hw + 0.05, 0.1, 7.6, fw.y);
      alb *= 1.0 - 0.3 * max(jx, jz);
    }
    alb *= 1.0 + (vnoise(vWorld.xz * 1.3) - 0.5) * 0.12 * near;
    // shoulders: darker, rougher
    float shoulder = 1.0 - band(d, -hw, hw, fw.y);
    alb = mix(alb, vec3(0.07, 0.072, 0.07) * (0.85 + 0.3 * n), shoulder);

    // rubber deposits in both touchdown zones, with tyre streaks
    float ua = s, ub = uLen - s;
    float rzA = smoothstep(uEndA.x + 120.0, uEndA.x + 260.0, ua) * (1.0 - smoothstep(uEndA.x + 650.0, uEndA.x + 1000.0, ua)) * uEndA.z;
    float rzB = smoothstep(uEndB.x + 120.0, uEndB.x + 260.0, ub) * (1.0 - smoothstep(uEndB.x + 650.0, uEndB.x + 1000.0, ub)) * uEndB.z;
    float lat = 1.0 - smoothstep(4.0, 11.0, abs(d));
    float streak = vnoise(vec2(s * 0.012, d * 1.6) + uSeed * 3.0);
    float rubber = clamp((rzA + rzB) * lat * (0.45 + 0.75 * streak), 0.0, 0.85);
    alb = mix(alb, vec3(0.022, 0.022, 0.024), rubber);

    // ---- paint
    vec2 gdx = vec2(dFdx(d) / 6.1, -dFdx(s) / 18.3);
    vec2 gdy = vec2(dFdy(d) / 6.1, -dFdy(s) / 18.3);
    float paint = 0.0;
    if (s < uLen * 0.5 + 1.0) paint = endMarks(s, d, uEndA, uDesA, fw, gdx, gdy);
    else paint = endMarks(uLen - s, -d, uEndB, uDesB, fw, -gdx, -gdy);
    // centreline: 36.6 m stripes, 24.4 m gaps
    float clw = uEndA.y > 1.5 ? 0.45 : (uEndA.y > 0.5 ? 0.23 : 0.15);
    float c0 = uEndA.w, c1 = uLen - uEndB.w;
    paint = max(paint, dashes(s - c0, 36.6, 61.0, fw.x) * band(s, c0, c1, fw.x) * band(d, -clw, clw, fw.y));
    // side stripes (precision runways)
    if (uEndA.y > 1.5 || uEndB.y > 1.5) {
      paint = max(paint, band(abs(d), hw - 0.95, hw - 0.05, fw.y) * band(s, 0.0, uLen, fw.x));
    }
    // worn, rubber-stained paint
    paint *= (1.0 - rubber * 0.75) * (0.86 + 0.14 * n);
    vec3 white = vec3(0.6, 0.6, 0.58);
    alb = mix(alb, white, paint);

    vec3 col = lightFlat(alb, V, 0.05 + paint * 0.05);
    col += alb * 0.04 * uNight;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function zp(e){let t=/^(\d{1,2})([LCR]?)$/.exec(e.trim());if(!t)return[-1,0,-1];let n=parseInt(t[1],10),r=n>=10?Math.floor(n/10):-1,i=t[2]?Mp.indexOf(t[2]):-1;return[r,n%10,i]}function Bp(e,t){let n=e.width>=40&&e.length>=1800?2:+(e.length>=900),r=zp(t.id),i=t.dispM+(r[2]>=0?112.8:82.3);return{disp:t.dispM,mark:n,des:r,desEnd:i}}function Vp(e,t,n,r){let i=new Tn;i.name=`runways`;let a=Ip();return e.runways.forEach((o,s)=>{let c=Bp(o,o.a),l=Bp(o,o.b),u=o.width>=40?7.5:3,d=o.width/2,f=[-d-u,-d,-d*.5,0,d*.5,d,d+u],p=[],m=[],h=[],g=o.length,_=Math.max(2,Math.ceil(g/20));for(let e=0;e<=_;e++){let n=g*e/_;for(let e of f){let r=o.a.x+o.ux*n-o.uz*e,i=o.a.z+o.uz*n+o.ux*e;p.push(r,t.y(r,i,op+.01),i),m.push(n,e)}}let v=f.length;for(let e=0;e<_;e++)for(let t=0;t<v-1;t++){let n=e*v+t,r=n+1,i=n+v,a=i+1;h.push(n,i,r,r,i,a)}let y=new Dr;y.setAttribute(`position`,new J(p,3)),y.setAttribute(`aRw`,new J(m,2)),y.setIndex(h),y.computeBoundingSphere();let b=o.width>=58?8:o.width>=40?6:o.width>=28?4:o.width>=22?3:2,x=r.busyEnds.includes(o.a.id)?1:.45,S=r.busyEnds.includes(o.b.id)?1:.45,C=/CON|PEM|concrete/i.test(e.osm.runways[s]?.surface??``),w=new Y(y,new xo({uniforms:{...vo.clone(Q.fog),uSunDir:n.uniforms.uSunDir,uSunColor:n.uniforms.uSunColor,uAmbient:n.uniforms.uAmbient,uNight:n.uniforms.uNight,uWet:n.uniforms.uWet,uSkyRefl:n.uniforms.uHorizonColor,uGlyphs:{value:a},uLen:{value:g},uWid:{value:o.width},uShoulder:{value:u},uStripes:{value:b},uConcrete:{value:+!!C},uSeed:{value:s*17.3+3.1},uEndA:{value:new Gt(c.disp,c.mark,x*(o.length>1500?1:.4),c.desEnd+12.2)},uEndB:{value:new Gt(l.disp,l.mark,S*(o.length>1500?1:.4),l.desEnd+12.2)},uDesA:{value:new G(...c.des)},uDesB:{value:new G(...l.des)}},vertexShader:Lp,fragmentShader:Rp,fog:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));w.renderOrder=6,w.frustumCulled=!1,w.name=`runway_${o.ref}`,i.add(w)}),i}var Hp={white:[2.7,2.45,2],whiteBlue:[2.4,2.5,2.8],yellow:[2.7,1.75,.35],green:[.35,2.7,1],taxiGreen:[.25,2.3,.75],red:[2.9,.22,.12],blue:[.3,.55,2.9],amber:[2.7,1.3,.15],flood:[1.35,1.12,.82]};function Up(e,t,n,r,i){let a={papi:[]},o=t.difficulty!==`easy`,s=t.arrRunways.map(t=>e.ends.get(t)).filter(Boolean),c=t.depRunways.map(t=>e.ends.get(t)).filter(Boolean),l=e=>{let t=s.find(t=>t.rwy===e);if(t)return t;let n=c.find(t=>t.rwy===e);if(n)return n;let r=s[0]??c[0];return r?e.a.ux*r.ux+e.a.uz*r.uz>=0?e.a:e.b:e.a},u=(e,t,n)=>[e.x+e.ux*t-e.uz*n,e.z+e.uz*t+e.ux*n],d=(e,t,r,a,o,s=0,c=0,l=.08)=>i.add(e,n.y(e,t,r),t,a,o,s,c,l);for(let t of e.runways){let e=l(t),n=s.some(e=>e.rwy===t)||c.some(e=>e.rwy===t)?1:.55,r=e=>[e[0]*n,e[1]*n,e[2]*n],i=t.length,a=t.width/2,f=s.includes(e),p=Math.max(2,Math.round(i/60));for(let n=0;n<=p;n++){let o=i*n/p,s=Hp.white;i-o<600&&t.width>=30&&(s=Hp.yellow),o<e.dispM-1&&(s=Hp.red);for(let t of[-1,1]){let[n,i]=u(e,o,t*(a+.9));d(n,i,.4,r(s),.9)}}let m=(e,t,n)=>{for(let i=-a+1;i<=a-1+.001;i+=3){let[a,o]=u(n,e,i);d(a,o,.25,r(t),1)}};if(m(e.dispM,Hp.green,e),m(0,Hp.red,e.other),e.other.dispM>1&&m(e.other.dispM,Hp.green,e.other),o&&t.width>=40&&i>2e3)for(let t=7.5;t<i;t+=15){let n=i-t,a=Hp.whiteBlue;n<300?a=Hp.red:n<900&&(a=Math.round((t-7.5)/15)%2==0?Hp.red:Hp.whiteBlue);let[o,s]=u(e,t,.6);d(o,s,op+.08,r(a),.5,0,0,.05)}if(o&&f&&t.width>=40)for(let t=30;t<=900&&e.dispM+t<i/2;t+=30)for(let n of[-1,1])for(let r=0;r<3;r++){let[i,a]=u(e,e.dispM+t,n*(11+r*1.5));d(i,a,op+.08,Hp.whiteBlue,.45,0,0,.05)}}s.forEach((e,t)=>{let r=e.dispM,s=o&&t===0,c=(t,r,i,a,o=0,s=0,c=.1)=>{let[l,f]=u(e,t,r),p=n.ground(l,f),m=Math.max(.6,-p+.6);d(l,f,m,i,a,o,s,c)},l=(e,t,n,i)=>{for(let a=-t;a<=t+.001;a+=n)c(r-e,a,i,1)};if(s){for(let e=1;e<=24;e++){let t=e*30.48;if(l(t,2.1,1.05,Hp.white),e<=9)for(let e of[-1,1])for(let n=0;n<3;n++)c(r-t,e*(11+n*1.5),Hp.red,.9)}for(let e of[-1,1]){for(let t=0;t<4;t++)c(r-152.4,e*(3.2+t*1.5),Hp.white,1);for(let t=0;t<8;t++)c(r-304.8,e*(3.2+t*1.5),Hp.white,1)}for(let e=0;e<15;e++)c(r-(731.5-e*30.48),0,Hp.whiteBlue,1.6,Op.rabbit,e/15*.9,.55)}else{for(let e=1;e<=7;e++)l(e*60.96,2.1,1.05,Hp.white);for(let e of[-1,1])for(let t=0;t<4;t++)c(r-304.8,e*(3.2+t*1.5),Hp.white,1);for(let e=0;e<5;e++)c(r-(731.5-e*60.96),0,Hp.whiteBlue,1.6,Op.rabbit,e/5*.9,.55)}let f=e.rwy.width/2,p=[3.5,3.17,2.83,2.5];for(let t=0;t<4;t++){let[o,s]=u(e,r+305,-(f+15+t*9)),c=n.y(o,s,.9),l=i.add(o,c,s,Hp.red,.8,0,0,.25);a.papi.push({idx:l,x:o,y:c,z:s,angle:p[t]})}});let f=(t,n,r)=>e.runways.some(e=>e.onRunway(t,n,r));for(let t of r.segs){if(t.kind===`stopway`)continue;let n=t.bx-t.ax,i=t.bz-t.az,a=Math.hypot(n,i);if(a<1)continue;let s=n/a,c=i/a;if(o&&t.kind===`taxiway`)for(let n=a%30/2;n<=a;n+=30){let r=t.ax+s*n,i=t.az+c*n;if(f(r,i,2))continue;let a=e.runways.some(e=>e.inZone(r,i,4))&&Math.round(n/30)%2==0?Hp.yellow:Hp.taxiGreen;d(r,i,op+.06,a,.42,0,0,.03)}let l=t.kind===`taxiway`?55:45;for(let e=l/2;e<=a;e+=l)for(let n of[-1,1]){let i=t.ax+s*e-c*n*(t.w/2+1),a=t.az+c*e+s*n*(t.w/2+1),o=t.ax+s*e-c*n*(t.w/2+4),l=t.az+c*e+s*n*(t.w/2+4);r.paved(o,l)||f(i,a,8)||d(i,a,.35,Hp.blue,.6,0,0,.04)}}for(let t of e.nodes){if(!t.hold)continue;let n=Tp(e,t);if(!n)continue;let[i,a]=n,o=(r.nodeW.get(t.id)??23)/2+3,s=-a,c=i;d(t.x+s*o,t.z+c*o,.9,Hp.amber,.7,Op.wigwag,0,.6),d(t.x-s*o,t.z-c*o,.9,Hp.amber,.7,Op.wigwag,.5,.6)}for(let e of r.apronPoles)d(e.x,e.z,26,Hp.flood,1.1,0,0,0);return a}function Wp(e,t,n){for(let r of e.papi){let e=Math.hypot(n.x-r.x,n.z-r.z),i=Math.atan2(n.y-r.y,e)*180/Math.PI>r.angle?Hp.white:Hp.red;t.setColor(r.idx,i[0],i[1],i[2])}}var Gp=class{model;cfg;frame;layout;group=new Tn;lights=new jp;papi;socks=[];wind;constructor(e,t,n,r,i,a){this.model=e,this.cfg=t,this.frame=n,this.layout=r,this.group.name=`airfield`,this.wind={dir:t.wind.dir,kt:t.wind.kt,gust:t.wind.gust??0};let o=vp(r,n,i,new up(a));this.group.add(o.group),this.group.add(Vp(e,n,i,{busyEnds:[...t.arrRunways]})),this.group.add(this.buildPaint(i)),this.papi=Up(e,t,n,r,this.lights),this.group.add(this.buildJetBridges()),this.group.add(this.buildMasts()),this.buildWindsocks(),this.lights.build(),this.group.add(this.lights.points)}buildPaint(e){let t=new Sp(this.frame),{model:n,layout:r}=this,i=n.osm,a=i.nodes,o=(e,t)=>n.runways.some(n=>n.onRunway(e,t,1.5));for(let e of i.ways){if(e.k!==`taxiway`&&e.k!==`taxilane`)continue;let n=[];for(let t of e.n)n.push(a[2*t],a[2*t+1]);let r=Cp(n,14);for(let e of wp(r,o))t.ribbon(e,.15,xp.yellow)}let s=new Map,c=(e,t)=>{let n=a[2*t]-a[2*e],r=a[2*t+1]-a[2*e+1],i=Math.hypot(n,r);if(i<1)return;let o=s.get(e);o||s.set(e,o=[]),o.push({dx:n/i,dz:r/i})};for(let e of i.ways)if(e.k===`taxiway`||e.k===`taxilane`)for(let t=0;t+1<e.n.length;t++)c(e.n[t],e.n[t+1]),c(e.n[t+1],e.n[t]);for(let[e,n]of s){if(n.length<3)continue;let r=a[2*e],i=a[2*e+1];if(!o(r,i))for(let e=0;e<n.length;e++)for(let a=e+1;a<n.length;a++){let s=n[e],c=n[a],l=s.dx*c.dx+s.dz*c.dz;if(l<-.8||l>.55)continue;let u=r+s.dx*16,d=i+s.dz*16,f=r+c.dx*16,p=i+c.dz*16,m=[];for(let e=0;e<=8;e++){let t=e/8,n=1-t;m.push(n*n*u+2*n*t*r+t*t*f,n*n*d+2*n*t*i+t*t*p)}for(let e of wp(m,o))t.ribbon(e,.15,xp.yellow)}}for(let e of n.nodes){if(!e.hold)continue;let i=Tp(n,e);if(!i)continue;let[a,o]=i,s=-o,c=a,l=(r.nodeW.get(e.id)??23)/2+.5;for(let[n,r]of[[-.9,!1],[-.3,!1],[.3,!0],[.9,!0]]){let i=e.x+a*n,u=e.z+o*n;t.bar(i-s*l,u-c*l,i+s*l,u+c*l,.15,xp.yellow,r?.9:0,r?1.8:0)}for(let n of[-1,1]){let r=s*n*.4,i=c*n*.4;t.bar(e.x-a*46+r,e.z-o*46+i,e.x-a*1.5+r,e.z-o*1.5+i,.08,xp.yellow,2.74,3.66)}}for(let e of n.stands){if(e.kind!==`gate`)continue;let r=n.nodes[e.junction],i=9.5,a=e.gx+e.nx*3,o=e.gz+e.nz*3;t.bar(r.x,r.z,a,o,.1,xp.yellow);let s=e.gx+e.nx*i,c=e.gz+e.nz*i;t.bar(s-e.nz*2.2,c+e.nx*2.2,s+e.nz*2.2,c-e.nx*2.2,.15,xp.yellow);let l=0,u=0;for(let e of r.edges){let t=n.edges[e];if(t.kind===`stand`||t.kind===`runway`)continue;let i=n.nodes[n.edgeOther(t,r.id)],a=Math.hypot(i.x-r.x,i.z-r.z);if(a>1){l=(i.x-r.x)/a,u=(i.z-r.z)/a;break}}if(l||u){let n=Math.min(22,e.depth*.45);for(let i of[-1,1]){let a=r.x+l*n*i,o=r.z+u*n*i,s=r.x-e.nx*n,c=r.z-e.nz*n,d=[];for(let e=0;e<=8;e++){let t=e/8,n=1-t;d.push(n*n*a+2*n*t*r.x+t*t*s,n*n*o+2*n*t*r.z+t*t*c)}t.ribbon(d,.1,xp.yellow)}}}return t.build(e)}buildJetBridges(){let e=this.model.osm.jetBridges??[],t=[],n=[],r=new wn;for(let i of e){let e=i.length/2;if(e<2)continue;let a=0;for(let t=0;t<e-1;t++)a+=Math.hypot(i[2*t+2]-i[2*t],i[2*t+3]-i[2*t+1]);if(a<6||a>90)continue;let o=0;for(let n=0;n<e-1;n++){let e=i[2*n],s=i[2*n+1],c=i[2*n+2],l=i[2*n+3],u=Math.hypot(c-e,l-s);if(u<.8)continue;let d=5-1.4*o/a,f=5-1.4*(o+u)/a;o+=u;let p=this.frame.y(e,s,d),m=this.frame.y(c,l,f),h=new X(u+.6,2.9,2.6);h.translate(0,1.45,0),r.position.set((e+c)/2,(p+m)/2,(s+l)/2),r.rotation.set(0,-Math.atan2(l-s,c-e),Math.atan2(m-p,u),`YZX`),r.updateMatrix(),h.applyMatrix4(r.matrix),t.push(h)}let s=i[0],c=i[1],l=new Hi(2.2,2.2,3.2,12);l.translate(s,this.frame.y(s,c,6.6),c),t.push(l);let u=i[2*e-2],d=i[2*e-1],f=i[2*e-4],p=i[2*e-3],m=Math.hypot(u-f,d-p)||1,h=u-(u-f)/m*6,g=d-(d-p)/m*6,_=this.frame.y(h,g,0),v=new X(.7,3.4,.7);v.translate(h,_+1.7,g),n.push(v);let y=new X(2.6,.7,1.2);y.rotateY(-Math.atan2(d-p,u-f)),y.translate(h,_+.35,g),n.push(y)}let i=new Tn;if(i.name=`jetbridges`,t.length){let e=Ep(t.map(e=>e.toNonIndexed())),n=new Z({color:0xb9bcbf,roughness:.55,metalness:.35});i.add(new Y(e,n))}if(n.length){let e=Ep(n.map(e=>e.toNonIndexed()));i.add(new Y(e,new Z({color:5593180,roughness:.8})))}for(let e of[...t,...n])e.dispose();return i}buildMasts(){let e=[];for(let t of this.layout.apronPoles){let n=this.frame.y(t.x,t.z,0),r=new Hi(.22,.38,26,6);r.translate(t.x,n+13,t.z),e.push(r.toNonIndexed());let i=new X(3.6,.6,.8);i.translate(t.x,n+26.1,t.z),e.push(i.toNonIndexed())}let t=new Tn;if(e.length){let n=new Y(Ep(e),new Z({color:9080208,roughness:.6,metalness:.5}));n.name=`apronMasts`,t.add(n)}return t}buildWindsocks(){let e=this.model,t=[...e.osm.windsocks];if(!t.length){let n=new Set([...this.cfg.arrRunways,...this.cfg.depRunways]);for(let r of e.runways)for(let i of[r.a,r.b])if(!(!n.has(i.id)&&e.runways.length>1))for(let n of[-(r.width/2+95),r.width/2+95,-(r.width/2+140)]){let r=i.dispM+280,a=i.x+i.ux*r-i.uz*n,o=i.z+i.uz*r+i.ux*n;if(!(this.layout.paved(a,o)||e.runways.some(e=>e.inZone(a,o,-10)))){t.push([a,o]);break}}}let n=document.createElement(`canvas`);n.width=256,n.height=8;let r=n.getContext(`2d`);for(let e=0;e<5;e++)r.fillStyle=e%2==0?`#ff5a12`:`#f2f2ee`,r.fillRect(e*256/5,0,52.2,8);let i=new Ii(n);i.colorSpace=Fe;let a=new Hi(.25,.45,3.6,14,1,!0),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setXY(e,o.getY(e),o.getX(e));a.rotateZ(-Math.PI/2),a.translate(1.8,0,0);let s=new Z({map:i,side:2,roughness:.9}),c=new Z({color:0xe8e8e4,roughness:.7});for(let[e,n]of t){let t=this.frame.y(e,n,0),r=new Y(new Hi(.06,.09,6.2,6),c);r.position.set(e,t+3.1,n),this.group.add(r);let i=new wn;i.position.set(e,t+6.1,n);let o=new Y(a,s);i.add(o),this.group.add(i),this.socks.push({pivot:i,cone:o}),this.lights.add(e,t+6.6,n,[2.2,2,1.7],.9,0,0,0)}}setWind(e,t,n=0){this.wind={dir:e,kt:t,gust:n}}update(e,t,n,r){this.lights.update(e,t,n,r);let i=this.wind,a=i.gust>i.kt?(i.gust-i.kt)*(.5+.5*Math.sin(e*.7)*Math.sin(e*.23+1)):0,o=i.kt+a,s=Math.min(1,o/15),c=(i.dir+180)*Math.PI/180;for(let t of this.socks){let n=Math.sin(e*3.1+t.pivot.position.x)*.06*s;t.pivot.rotation.set(0,0,0),t.pivot.rotation.y=Math.PI/2-c+n,t.cone.rotation.z=-(1-s)*1.25+Math.sin(e*2.3)*.03,t.cone.scale.set(.75+.25*s,1,1)}}setEye(e){Wp(this.papi,this.lights,e),this.lights.commit()}},Kp=[`office`,`glass`,`residential`,`industrial`,`hangar`,`parking`],qp={office:[36,28],glass:[32,28],residential:[26,22],industrial:[56,28],hangar:[48,48],parking:[64,24]},Jp=()=>({pos:[],nor:[],uv:[],col:[]});function Yp(e){let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2}function Xp(e){if(!e)return null;try{let t=new q;return t.setStyle(e.trim().toLowerCase(),Fe),t}catch{return null}}function Zp(e,t){switch(e.k){case`terminal`:return`glass`;case`hangar`:return`hangar`;case`parking`:return`parking`;case`industrial`:return`industrial`;case`residential`:return`residential`;case`tower`:return`office`;case`roof`:return null;default:return e.h>=40?`glass`:t>2500&&e.h<22?`industrial`:e.h<11&&t<400?`residential`:`office`}}var Qp=class{group=new Tn;lights=new jp;facadeMats=[];count=0;constructor(e,t,n){this.group.name=`buildings`;let r=new Map;for(let e of Kp)r.set(e,Jp());let i=Jp(),a=n.tower,o=new q;for(let s=0;s<e.buildings.length;s++){let c=e.buildings[s],l=c.p;if(l.length<6)continue;let u=0,d=0,f=l.length/2;for(let e=0;e<l.length;e+=2)u+=l[e],d+=l[e+1];u/=f,d/=f;let p=0;for(let e=0;e<l.length;e+=2)p=Math.max(p,Math.hypot(l[e]-u,l[e+1]-d));let m=Math.hypot(u-a.x,d-a.z);if(m<40&&(jd(a.x,a.z,l)||m<15))continue;let h=Math.max(2.5,c.h),g=Math.max(h,p*.6)*n.pixelScale/Math.max(1,m);if(m>2500&&g<2.6||!n.far&&m>6e3&&h<120)continue;let _=Zp(c,Math.abs(Yp(l))),v=1/0;for(let e=0;e<l.length;e+=2)v=Math.min(v,t.ground(l[e],l[e+1]));v=Math.min(v,t.ground(u,d));let y=t.drop(u,d),b=v-y,x=c.mh>0?b+c.mh:b-2,S=b+h,C=Nd(s,7),w=Xp(c.fc),T=w?(()=>{let e=.75/(w.r*.3+w.g*.59+w.b*.11||1);return[.45+.55*Math.min(1.6,w.r*e),.45+.55*Math.min(1.6,w.g*e),.45+.55*Math.min(1.6,w.b*e)]})():[.82+C*.3,.82+C*.28,.8+C*.26],E=[l,...c.hl??[]];if(_){let e=r.get(_),[t,n]=qp[_],i=Math.floor(Nd(s,3)*16)/16,a=Math.floor(Nd(s,5)*8)*.125;for(let r=0;r<E.length;r++){let o=E[r],s=(Yp(o)>0?1:-1)*(r===0?1:-1),c=0,l=o.length/2;for(let r=0;r<l;r++){let u=(r+1)%l,d=o[2*r],f=o[2*r+1],p=o[2*u],m=o[2*u+1],h=Math.hypot(p-d,m-f);if(h<.05)continue;let g=-(m-f)/h*-s,_=(p-d)/h*-s,v=c/t+i,y=(c+h)/t+i,C=(x-b)/n+a,w=(S-b)/n+a,E=[[d,x,f,v,C],[p,x,m,y,C],[p,S,m,y,w],[d,x,f,v,C],[p,S,m,y,w],[d,S,f,v,w]],D=s>0?[0,2,1,3,5,4]:[0,1,2,3,4,5];for(let t of D){let n=E[t];e.pos.push(n[0],n[1],n[2]),e.nor.push(g,0,_),e.uv.push(n[3],n[4]),e.col.push(T[0],T[1],T[2])}c+=h}}}let D=Xp(c.rc),O=Nd(s,11);D?o.copy(D).multiplyScalar(.8):_===`residential`?o.setRGB(.14+O*.12,.12+O*.08,.11+O*.06):_===`glass`||_===`hangar`||c.k===`roof`?o.setRGB(.42+O*.2,.43+O*.2,.44+O*.2):o.setRGB(.24+O*.22,.24+O*.21,.24+O*.2);let k=[];for(let e=0;e<l.length;e+=2)k.push(new W(l[e],l[e+1]));let A=(c.hl??[]).map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new W(e[n],e[n+1]));return t}),j=[];try{j=to.triangulateShape(k,A)}catch{j=[]}let M=[...k,...A.flat()];for(let e of j){let t=M[e[0]],n=M[e[1]],r=M[e[2]],a=(n.x-t.x)*(r.y-t.y)-(n.y-t.y)*(r.x-t.x)<0?[t,n,r]:[t,r,n];for(let e of a)i.pos.push(e.x,S,e.y),i.nor.push(0,1,0),i.uv.push(0,0),i.col.push(o.r,o.g,o.b)}if(c.k===`roof`&&_===null){let e=l.length/2;for(let t=0;t<e;t++){let n=(t+1)%e,r=l[2*t],a=l[2*t+1],s=l[2*n],c=l[2*n+1];for(let[e,t,n]of[[r,S-.8,a],[s,S-.8,c],[s,S,c],[r,S-.8,a],[s,S,c],[r,S,a]])i.pos.push(e,t,n),i.nor.push(0,0,0),i.uv.push(0,0),i.col.push(o.r*.8,o.g*.8,o.b*.8)}}if(h>=45&&m<3e4){let e=h>=100?Op.obstruction:Op.steady,t=Nd(s,19);if(p>25)for(let n=0;n<Math.min(l.length,8);n+=2)this.lights.add(l[n],S+1.5,l[n+1],[2.2,.1,.05],1.6,e,t,0);else this.lights.add(u,S+2,d,[2.2,.1,.05],1.8,e,t,0)}this.count++}let s=e=>{let t=new Dr;return t.setAttribute(`position`,new J(e.pos,3)),t.setAttribute(`normal`,new J(e.nor,3)),t.setAttribute(`uv`,new J(e.uv,2)),t.setAttribute(`color`,new J(e.col,3)),t.computeBoundingSphere(),t};if(Kp.forEach((e,t)=>{let n=r.get(e);if(!n.pos.length)return;let i=Zf(e,t+1),a=new Z({map:i.map,emissiveMap:i.emissive,emissive:new q(1,.9,.75),emissiveIntensity:0,vertexColors:!0,roughness:e===`glass`?.25:.85,metalness:e===`glass`?.55:e===`hangar`?.35:.05});i.map.anisotropy=8,i.emissive.anisotropy=8,this.facadeMats.push(a);let o=new Y(s(n),a);o.name=`buildings_${e}`,o.frustumCulled=!1,this.group.add(o)}),i.pos.length){let e=s(i),t=e.attributes.normal,n=e.attributes.position;for(let e=0;e<t.count;e+=3){if(t.getY(e)!==0)continue;let r=n.getX(e),i=n.getZ(e),a=n.getX(e+1),o=n.getZ(e+1),s=Math.hypot(a-r,o-i)||1;for(let n=0;n<3;n++)t.setXYZ(e+n,(o-i)/s,0,-(a-r)/s)}let r=new Y(e,new Z({vertexColors:!0,roughness:.9,metalness:.05,side:2}));r.name=`roofs`,r.frustumCulled=!1,this.group.add(r)}this.lights.build(),this.group.add(this.lights.points)}update(e,t,n,r){this.lights.update(e,t,n,r);let i=Math.max(0,t-.05)*.38;for(let e of this.facadeMats)e.emissiveIntensity=i}};function $p(e,t,n,r,i){let a=new Tn;a.name=`towerShaft`;let o=r-n,s=new Z({color:0xbdb8ae,roughness:.85}),c=new Y(new Hi(i*.62,i*.8,o-.6,12),s);c.position.set(e,n+(o-.6)/2,t),a.add(c);let l=new Y(new Hi(i*1.02,i*.7,4.5,8),s);l.position.set(e,r-2.9,t),a.add(l);let u=new Y(new X(i*7,9,i*5),new Z({color:0xa9a49b,roughness:.9}));return u.position.set(e+i*2.2,n+4.5,t+i*1.2),a.add(u),a}var em={wing:0,engine:1,inlet:2,gear:3,tire:4,dark:5,stab:6,metal:7},tm=e=>[(e+.5)/8,.875],nm=class{pos=[];uv=[];idx=[];parts=[];v(e,t,n,r,i){return this.pos.push(e,t,n),this.uv.push(r,i),this.pos.length/3-1}tri(e,t,n){this.idx.push(e,t,n)}flush(){if(!this.idx.length)return;let e=new Dr;e.setAttribute(`position`,new J(this.pos,3)),e.setAttribute(`uv`,new J(this.uv,2)),e.setIndex(this.idx),e.computeVertexNormals(),this.parts.push(e),this.pos=[],this.uv=[],this.idx=[]}merge(){this.flush();let e=Ep(this.parts);for(let e of this.parts)e.dispose();return this.parts=[],e.computeBoundingSphere(),e}};function rm(e,t,n,r,i,a=!1){let o=[[0,0],[.04,.55],[.25,1],[.6,.75],[1,.04],[1,-.04],[.6,-.3],[.25,-.5],[.04,-.3]],s=t=>{let n=[];for(let[s,c]of o){let o=c*r*t.c,l=a?t.x+o:t.x,u=a?t.y:t.y+o,d=t.z+s*t.c,[f,p]=i(l,u,d);n.push(e.v(l,u,d,f,p))}return n},c=s(t),l=s(n),u=o.length,d=Math.sign(a?n.y-t.y:n.x-t.x)>0!==a;for(let t=0;t<u;t++){let n=(t+1)%u;d?(e.tri(c[t],c[n],l[t]),e.tri(c[n],l[n],l[t])):(e.tri(c[t],l[t],c[n]),e.tri(c[n],l[t],l[n]))}for(let t=1;t<u-1;t++)d?e.tri(l[0],l[t],l[t+1]):e.tri(l[0],l[t+1],l[t])}function im(e,t,n,r,i,a,o=14){let s=[];for(let[c,l]of i){let i=[];for(let s=0;s<=o;s++){let u=s/o*Math.PI*2;i.push(e.v(t+Math.cos(u)*l,n+Math.sin(u)*l,r+c,a[0],a[1]))}s.push(i)}for(let t=0;t<s.length-1;t++)for(let n=0;n<o;n++){let r=s[t][n],i=s[t][n+1],a=s[t+1][n],o=s[t+1][n+1];e.tri(r,i,a),e.tri(i,o,a)}}function am(e,t,n,r,i,a,o,s=14){let c=e.v(t,n,r,a[0],a[1]),l=[];for(let o=0;o<=s;o++){let c=o/s*Math.PI*2;l.push(e.v(t+Math.cos(c)*i,n+Math.sin(c)*i,r,a[0],a[1]))}for(let t=0;t<s;t++)o<0?e.tri(c,l[t+1],l[t]):e.tri(c,l[t],l[t+1])}function om(e,t,n,r,i,a,o,s){let c=[[t,n,r],[i,n,r],[i,a,r],[t,a,r],[t,n,o],[i,n,o],[i,a,o],[t,a,o]].map(([t,n,r])=>e.v(t,n,r,s[0],s[1]));for(let[t,n,r]of[[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[3,6,2],[3,7,6],[0,4,7],[0,7,3],[1,2,6],[1,6,5]])e.tri(c[t],c[n],c[r])}function sm(e,t,n,r,i,a=8){let o=new G().subVectors(n,t),s=o.length();o.normalize();let c=Math.abs(o.y)<.9?new G(0,1,0):new G(1,0,0),l=new G().crossVectors(o,c).normalize(),u=new G().crossVectors(o,l),d=[],f=[];for(let n=0;n<=a;n++){let c=n/a*Math.PI*2,p=l.clone().multiplyScalar(Math.cos(c)*r).addScaledVector(u,Math.sin(c)*r);d.push(e.v(t.x+p.x,t.y+p.y,t.z+p.z,i[0],i[1])),f.push(e.v(t.x+p.x+o.x*s,t.y+p.y+o.y*s,t.z+p.z+o.z*s,i[0],i[1]))}for(let t=0;t<a;t++)e.tri(d[t],d[t+1],f[t]),e.tri(d[t+1],f[t+1],f[t])}function cm(e,t,n,r,i,a){let o=tm(em.tire),s=[[],[]];for(let c of[0,1]){let l=t+(c-.5)*a;for(let t=0;t<=12;t++){let a=t/12*Math.PI*2;s[c].push(e.v(l,n+Math.sin(a)*i,r+Math.cos(a)*i,o[0],o[1]))}}for(let t=0;t<12;t++)e.tri(s[0][t],s[1][t],s[0][t+1]),e.tri(s[0][t+1],s[1][t],s[1][t+1]);let c=tm(em.gear);for(let i of[0,1]){let o=t+(i-.5)*a,l=e.v(o,n,r,c[0],c[1]);for(let t=0;t<12;t++)i===0?e.tri(l,s[0][t],s[0][t+1]):e.tri(l,s[1][t+1],s[1][t])}}var lm=new Map;function um(e){let t=lm.get(e.icao);if(t)return t;let n=e.length,r=e.fuse/2,i=e.engines.mount===`nose`||e.wake===`SMALL`,a=Math.max(.35,e.height*.115),o=a+r,s=-(e.wheelbase+e.noseGear),c=n+s,l=Math.min(.22,(i?1.4:1.75)*e.fuse/n),u=Math.min(.34,(i?3.2:2.9)*e.fuse/n),d=e=>{if(e<l){let t=1-e/l;return r*Math.sqrt(Math.max(0,1-t*t))}if(e>1-u){let t=(e-(1-u))/u;return r*(1-.9*t**1.35)}return r},f=e=>{if(e<l){let t=1-e/l;return o-r*.28*t*t}return e>1-u?o+(r-d(e))*.82:o},p=new nm,m=[];for(let e=0;e<=12;e++)m.push(l*(e/12)**1.7);for(let e=1;e<=5;e++)m.push(l+(1-u-l)*e/5);for(let e=1;e<=10;e++)m.push(1-u+u*e/10);for(let e of[-1,1]){let t=[];for(let i of m){let a=Math.max(d(i),.002),c=f(i),l=s+i*n,u=[];for(let t=0;t<=12;t++){let n=-Math.PI/2+Math.PI*t/12,s=e*a*Math.cos(n),d=c+a*1.03*Math.sin(n),f=Math.min(1,Math.max(0,(d-(o-r))/(2*r))),m=e<0?i:1-i,h=e<0?.25*(1-f):.25+.25*(1-f);u.push(p.v(s,d,l,m*.998+.001,h))}t.push(u)}for(let n=0;n<t.length-1;n++)for(let r=0;r<12;r++){let i=t[n][r],a=t[n][r+1],o=t[n+1][r],s=t[n+1][r+1];e>0?(p.tri(i,a,o),p.tri(a,s,o)):(p.tri(i,o,a),p.tri(a,o,s))}p.flush()}let h=e.wing,g=!!h.high,_=r*.55,v=g?o+r*.82:o-r*.52,y=s+h.pos*n,b=e.span/2,x=Math.tan(h.sweep*1.08*Math.PI/180),S=Math.tan(h.dihedral*Math.PI/180),C=v+(b-_)*S,w=y+(b-_)*x+(h.root-h.tip)*.25,T=()=>tm(em.wing);for(let t of[-1,1])if(rm(p,{x:t*_,y:v,z:y,c:h.root},{x:t*b,y:C,z:w,c:h.tip},.075,T),h.winglet===`blended`||h.winglet===`sharklet`){let n=Math.max(1.2,e.span*.06);rm(p,{x:t*b,y:C,z:w+h.tip*.05,c:h.tip*.85},{x:t*(b+n*.18),y:C+n,z:w+h.tip*.75,c:h.tip*.3},.06,T,!0)}p.flush(),i||(im(p,0,o-r*.62,y-h.root*.15,[[0,.05],[h.root*.25,r*.62],[h.root*.9,r*.66],[h.root*1.35,.05]],tm(em.stab),12),p.flush());let E=e.tail,D=E.finChord,O=c-D-Math.max(.4,n*.012),k=(O+D*.35-s)/n,A=f(Math.min(1,k))+d(Math.min(1,k))*.92,j=A+E.fin,M=Math.tan((i?30:40)*Math.PI/180),N=O+E.fin*M,P=D*(E.t?.62:.42);rm(p,{x:0,y:A-.3,z:O,c:D},{x:0,y:j,z:N,c:P},.06,(e,t,n)=>[Math.min(.999,Math.max(.001,(n-O)/(N+P-O))),.5+.25*(1-Math.min(1,Math.max(0,(t-A)/E.fin)))*.995+.001],!0),p.flush();let F=E.hspan/2,I=Math.max(1,D*(i?.75:.72)),ee=I*.42,L,te;if(E.t)L=N+P*.05,te=j-.05;else{L=c-I-Math.max(.3,n*.03);let e=(L+I*.4-s)/n;te=f(Math.min(1,e))+r*.05}let ne=Math.tan((i?5:32)*Math.PI/180),re=()=>tm(em.stab);for(let e of[-1,1])rm(p,{x:e*(E.t?.1:d(.96)*.5),y:te,z:L,c:I},{x:e*F,y:te+F*(E.t?0:.08),z:L+F*ne,c:ee},.06,re);p.flush();let ie=e.engines,ae=[],R=tm(em.engine),oe=tm(em.inlet),se=e=>v+(Math.abs(e)-_)*S,ce=e=>y+(Math.abs(e)-_)*x;if(ie.mount===`wing`){let e=ie.dia,t=ie.len;for(let n of ie.y)for(let r of[-1,1]){let i=r*n,a=ce(i),o=a-t*.62,s=se(i)-e*.55-.1;im(p,i,s,o,[[0,e*.44],[.06*t,e*.5],[.45*t,e*.5],[.82*t,e*.4],[t,e*.3],[t*1.02,e*.22],[t*1.18,e*.04]],R),am(p,i,s,o+.15,e*.44,oe,-1),om(p,i-.12,s+e*.35,o+t*.3,i+.12,se(i)+.05,a+1.2,R)}p.flush()}else if(ie.mount===`tail`){let e=ie.dia,t=ie.len;for(let i of[-1,1]){let a=O-t*.55,o=(a+t*.5-s)/n,c=i*(d(Math.min(1,o))+e*.6),l=f(Math.min(1,o))+r*.32;im(p,c,l,a,[[0,e*.45],[.08*t,e*.5],[.7*t,e*.48],[t,e*.34],[t*1.1,e*.06]],R),am(p,c,l,a+.12,e*.44,oe,-1),om(p,Math.min(c,i*r*.5),l-.2,a+t*.3,Math.max(c,i*r*.5),l+.2,a+t*.75,R)}p.flush()}else if(ie.mount===`prop`){let t=ie.dia,n=ie.len;for(let r of ie.y)for(let i of[-1,1]){let a=i*r,o=ce(a)-n*.35,s=g?se(a)-t*.2:se(a)+t*.15;im(p,a,s,o,[[0,.05],[.04*n,t*.3],[.12*n,t*.5],[.6*n,t*.5],[n,t*.2],[n*1.05,.03]],R),ae.push({p:new G(a,s,o-.05),r:(e.props??t*2)/2})}p.flush()}else ie.mount===`nose`&&ae.push({p:new G(0,f(.001),s-.08),r:(e.props??1.9)/2});if(g&&i&&ie.mount===`nose`){for(let e of[-1,1])sm(p,new G(e*r*.9,o-r*.4,y+h.root*.3),new G(e*b*.5,v-.05,y+h.root*.3),.05,tm(em.wing),6);p.flush()}let le=p.merge(),ue=new nm,de=tm(em.gear),fe=i?.22:.2+.0075*n,pe=i?.14:fe*.62,me=i?Math.max(2.3,e.span*.22):Math.max(2.6,e.span*.205),he=e.wake===`HEAVY`||e.wake===`SUPER`;for(let e of[-1,1]){let t=e*me/2,n=g?o-r*.6:v+.1;if(sm(ue,new G(t,fe,0),new G(t,n,.15),i?.05:Math.max(.09,fe*.22),de),i)cm(ue,t,fe,0,fe,pe);else if(he){om(ue,t-.12,fe-.12,-1,t+.12,fe+.12,1,de);for(let e of[-.85,.85])for(let n of[-.42,.42])cm(ue,t+fe*1.4*n,fe,e,fe,pe)}else for(let e of[-.38,.38])cm(ue,t+fe*1.3*e,fe,0,fe,pe)}let ge=fe*(i?.85:.72),_e=-e.wheelbase;if(sm(ue,new G(0,ge,_e),new G(0,f(Math.max(0,(_e-s)/n))-r*.7,_e-.2),i?.04:Math.max(.07,ge*.22),de),i)cm(ue,0,ge,_e,ge,pe*.9);else for(let e of[-.3,.3])cm(ue,e*ge*1.5,ge,_e,ge,pe*.9);let ve=ue.merge(),ye=w+h.tip*.15,be={body:le,gear:ve,props:ae,lights:[{kind:`navL`,p:new G(-b-.05,C+.05,ye)},{kind:`navR`,p:new G(b+.05,C+.05,ye)},{kind:`strobeL`,p:new G(-b-.05,C+.1,ye+.3)},{kind:`strobeR`,p:new G(b+.05,C+.1,ye+.3)},{kind:`tail`,p:new G(0,f(1)+.1,c+.05)},{kind:`strobeTail`,p:new G(0,f(1)+.25,c)},{kind:`beaconTop`,p:new G(0,o+r*1.04+.12,s+n*.45)},{kind:`beaconBottom`,p:new G(0,o-r*1.03-.1,s+n*.55)},{kind:`landL`,p:new G(-(_+r*.8),v,y-.2)},{kind:`landR`,p:new G(_+r*.8,v,y-.2)},{kind:`taxi`,p:new G(0,ge*2.2,_e-.3)}],belly:a,hc:o,R:r,noseZ:s,tailZ:c};return lm.set(e.icao,be),be}var dm=new Map,fm=[{body:`#f4f4f2`,belly:`#f4f4f2`,tail:`#9b1d20`,accent:`#1d3557`},{body:`#fbfbf8`,belly:`#fbfbf8`,tail:`#1d4e89`,accent:`#c9a227`},{body:`#f2f2ee`,belly:`#f2f2ee`,tail:`#2a6f4e`,accent:`#d4a017`}];function pm(e,t,n=0){let r=`${e.icao}/${t?.code??`GA`+n%fm.length}`,i=dm.get(r);if(i)return i;let a=1024,[o,s]=Jf(a,1024),c=t??{...fm[n%fm.length],name:``,style:`stripe`,cargo:!1,code:``,tel:``},l=e.length,u=um(e).R,d=a/l,f=e.wake===`SMALL`,p=!!t?.cargo,m=(e,t)=>e*256+(1-t)*256,h=(n,r)=>{let i=e=>r?(1-e)*a:e*a,o=(e,t,r,a,o)=>{s.fillStyle=o;let c=i(e),l=i(t);s.fillRect(Math.min(c,l),m(n,a),Math.abs(l-c),m(n,r)-m(n,a))};s.fillStyle=c.body,s.fillRect(0,n*256,a,256);let h=1-(e.tail.finChord+l*.02)/l;switch(c.style){case`belly`:o(0,1,0,.4,c.belly),o(.02,.99,.4,.43,c.accent);break;case`stripe`:o(.03,1,.44,.5,c.tail),o(.03,1,.38,.42,c.accent),c.belly!==c.body&&o(0,1,0,.25,c.belly);break;case`swoosh`:o(0,1,0,.22,c.belly),s.fillStyle=c.tail,s.beginPath();for(let e=0;e<=24;e++){let t=.45+.55*e/24,r=.15+(e/24)**1.8*.85,a=i(t),o=m(n,r);e===0?s.moveTo(a,o):s.lineTo(a,o)}s.lineTo(i(1),m(n,0)),s.lineTo(i(.45),m(n,0)),s.closePath(),s.fill(),s.strokeStyle=c.accent,s.lineWidth=10,s.beginPath();for(let e=0;e<=24;e++){let t=.4+.6*e/24,r=.2+(e/24)**1.8*.82,a=i(t),o=m(n,r);e===0?s.moveTo(a,o):s.lineTo(a,o)}s.stroke();break;case`nose`:o(0,.12,0,1,c.tail),o(0,1,0,.3,c.belly);break;case`tailonly`:o(h-.02,1,.45,1,c.tail)}if(!p){let t=(f?1.6:4.2+e.noseGear*.5)/l,r=1-(f?2.8:e.fuse*2.4)/l,a=f?.9:.53,o=Math.max(2,(f?.55:.24)*d),c=(f?.32:.34)/(2*u),p=f?.62:.6;s.fillStyle=`#101722`;let h=e.wing.pos+e.wing.root*.4/l;for(let e=t;e<r;e+=a/l){if(!f&&Math.abs(e-h)<.012)continue;let t=i(e);s.beginPath(),s.roundRect(t-o/2,m(n,p+c/2),o,c*256|0||2,o*.35),s.fill()}s.strokeStyle=`rgba(40,40,40,0.55)`,s.lineWidth=2;let g=(e,t)=>{let r=i(e),a=t*d;s.strokeRect(r-a/2,m(n,.85),a,m(n,.2)-m(n,.85))};f||(g(t-1.6/l,.85),g(r+.9/l,.8),l>45&&g(.42,.95))}s.fillStyle=`#0b0f16`;let g=(f?1.4:1.9)/l,_=(f?2.4:3.6)/l;if(s.beginPath(),s.moveTo(i(g),m(n,.63)),s.lineTo(i(_),m(n,.66)),s.lineTo(i(_),m(n,.78)),s.lineTo(i(g+.25/l),m(n,.74)),s.closePath(),s.fill(),t&&!f){s.save(),s.fillStyle=(c.style===`tailonly`||(c.body,c.tail),c.tail);let e=Math.min(64,Math.max(18,d*1.4));s.font=`bold ${e}px "Helvetica Neue", Arial, sans-serif`,s.textBaseline=`middle`;let r=t.name.toUpperCase(),o=Math.min(s.measureText(r).width,.33999999999999997*a),l=(i(.16)+i(.5))/2;s.fillText(r,l-o/2,m(n,.78),.33999999999999997*a),s.restore()}};switch(h(0,!1),h(1,!0),s.fillStyle=c.tail,s.fillRect(0,512,a,256),s.fillStyle=c.accent,s.save(),s.translate(593.92,640),(t?.code??`GA`).charCodeAt(0)%4){case 0:s.beginPath(),s.arc(0,0,70,0,Math.PI*2),s.fill(),s.fillStyle=c.tail,s.beginPath(),s.arc(18,-10,52,0,Math.PI*2),s.fill();break;case 1:for(let e=0;e<3;e++)s.beginPath(),s.moveTo(-120+e*70,90),s.lineTo(-40+e*70,-90),s.lineTo(-10+e*70,-90),s.lineTo(-90+e*70,90),s.closePath(),s.fill();break;case 2:s.beginPath();for(let e=0;e<10;e++){let t=e/10*Math.PI*2-Math.PI/2,n=e%2==0?80:34;s.lineTo(Math.cos(t)*n,Math.sin(t)*n)}s.closePath(),s.fill();break;default:s.fillRect(-200,-18,400,36),s.fillRect(-200,34,400,14)}s.restore();let g=[`#c3c7cc`,t?t.style===`tailonly`||t.style===`stripe`?`#d9dde2`:c.tail:`#d0d0d0`,`#1b1d20`,`#9ea3a8`,`#151515`,`#0b0f16`,`#c3c7cc`,`#8c939a`];t?.code===`TSX`&&(g[0]=g[6]=`#3a3a3c`),g.forEach((e,t)=>{s.fillStyle=e,s.fillRect(t*a/8,768,a/8,256)});let _=new Ii(o);return _.flipY=!1,_.colorSpace=Fe,_.anisotropy=8,dm.set(r,_),_}var mm=null;function hm(){if(mm)return mm;let[e,t]=Jf(256,256);t.fillStyle=`#fff`,t.fillRect(0,0,256,256),t.filter=`blur(5px)`,t.fillStyle=`#000`,t.beginPath(),t.roundRect(117.76,10.24,20.48,235.52,10.24),t.fill(),t.beginPath(),t.moveTo(128,92.16),t.lineTo(5.12,153.6),t.lineTo(5.12,163.84),t.lineTo(128,143.36),t.lineTo(250.88,163.84),t.lineTo(250.88,153.6),t.closePath(),t.fill(),t.beginPath(),t.moveTo(128,215.04),t.lineTo(84.48,240.64),t.lineTo(171.52,240.64),t.closePath(),t.fill();let n=new Ii(e);return n.colorSpace=Fe,mm=n,n}var gm=11,_m={red:[2.6,.12,.08],green:[.15,2.6,.55],white:[2.4,2.4,2.25],beacon:[3.2,.18,.08],strobe:[4.5,4.5,4.8],landing:[5,4.8,4.3],taxi:[3.6,3.4,3]},vm=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,ym=`
  #include <common>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D uMap;
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    #include <logdepthbuf_fragment>
    float s = texture2D(uMap, vUv).r;
    gl_FragColor = vec4(vec3(mix(1.0, s, uStrength)), 1.0);
  }
`,bm=class{frame;group=new Tn;lights=new jp(!0);views=new Map;freeSlots=[];mats=new Map;discMat=new zr({color:2105376,transparent:!0,opacity:.22,depthWrite:!1,side:2});bladeMat=new Z({color:1710618,roughness:.6});tugGeo;tugMat=new Z({color:0xe8b100,roughness:.7});tugDark=new Z({color:2763306,roughness:.8});tugPool=[];tmpV=new G;camDir=new G;constructor(e,t=240){this.frame=e,this.group.name=`traffic`;for(let e=0;e<t*gm;e++)this.lights.add(0,-1e5,0,[0,0,0],0,0,0,0);this.lights.build();for(let e=t-1;e>=0;e--)this.freeSlots.push(e*gm);this.group.add(this.lights.points);let n=new X(2.6,1.25,5.6);n.translate(0,.95,0);let r=new X(1.5,1,1.6);r.translate(.4,2.05,1.6);let i=new X(.18,.18,4.4);i.translate(0,.55,-4.9),this.tugGeo=[n,r,i]}material(e,t){let n=`${e.type.icao}/${e.airline?.code??`GA`+t%3}`,r=this.mats.get(n);return r||(r=new Z({map:pm(e.type,e.airline,t),roughness:.38,metalness:.12}),this.mats.set(n,r)),r}create(e){let t=this.freeSlots.pop();if(t===void 0)return null;let n=um(e.type),r=new Tn;r.rotation.order=`YXZ`;let i=new Y(n.body,this.material(e,e.id)),a=new Y(n.gear,this.material(e,e.id));r.add(i,a);let o=[];for(let e of n.props){let t=new Tn;t.position.copy(e.p);let n=new Y(new Vi(e.r,20),this.discMat),i=new Y(new X(.12,e.r*2,.05),this.bladeMat);t.add(n,i),r.add(t),o.push({group:t,disc:n,blades:i})}let s=new xo({uniforms:{uMap:{value:hm()},uStrength:{value:0}},vertexShader:vm,fragmentShader:ym,transparent:!0,depthWrite:!1,blending:4,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12}),c=new Y(new so(1,1),s);c.renderOrder=8,c.frustumCulled=!1,this.group.add(r,c);let l={f:e,root:r,body:i,gear:a,props:o,shadow:c,shadowMat:s,slot:t,spots:n.lights,phase:e.id*.618%1,gRef:0,tug:null},u=e.rwyEnd;return u&&(l.gRef=Math.max(-5,this.frame.ground(u.thrX,u.thrZ))),l}destroy(e){this.group.remove(e.root,e.shadow),e.shadowMat.dispose(),e.shadow.geometry.dispose();for(let t of e.props)t.disc.geometry.dispose(),t.blades.geometry.dispose();for(let t=0;t<gm;t++)this.lights.setPos(e.slot+t,0,-1e5,0),this.lights.setDay(e.slot+t,0),this.lights.setSize(e.slot+t,0);this.freeSlots.push(e.slot),e.tug&&this.releaseTug(e)}takeTug(){let e=this.tugPool.pop();if(e)return e.visible=!0,e;let t=new Tn;return t.add(new Y(this.tugGeo[0],this.tugMat),new Y(this.tugGeo[1],this.tugDark),new Y(this.tugGeo[2],this.tugDark)),this.group.add(t),t}releaseTug(e){e.tug&&=(e.tug.visible=!1,this.tugPool.push(e.tug),null)}sync(e,t,n,r,i,a){let o=new Set;r.getWorldDirection(this.camDir);let s=r.position,c=Math.max(0,Math.min(1,a.y*5));for(let r of e){if(r.done||r.stage===`gone`)continue;let e=Math.hypot(r.x-s.x,r.z-s.z);if(e>6e4)continue;let i=this.views.get(r.id);if(!i){let e=this.create(r);if(!e)continue;i=e,this.views.set(r.id,i)}o.add(r.id),this.place(i,t,n,e,s,c,a)}for(let[e,t]of this.views)o.has(e)||(this.destroy(t),this.views.delete(e));this.lights.commit(),this.lights.update(t,n,r,i)}place(e,t,n,r,i,a,o){let s=e.f,c=this.frame,l;if(s.onGround)l=c.y(s.x,s.z,op);else{let t=1-Math.min(1,s.alt/25),n=c.ground(s.x,s.z);l=e.gRef+(n-e.gRef)*t-c.drop(s.x,s.z)+op+s.alt}let u=e.root;u.position.set(s.x,l,s.z),u.rotation.set(s.pitch,-s.hdg,-s.bank);let d=r<14e3;u.visible=d,e.gear.visible=s.gearDown||s.onGround;for(let n of e.props)s.engines?(n.disc.visible=!0,n.blades.visible=r<400,n.group.rotation.z=t*40):(n.disc.visible=!1,n.blades.visible=!0,n.group.rotation.z=s.id*.7);if(s.stage===`pushing`){e.tug||=this.takeTug();let t=Math.sin(s.hdg),n=-Math.cos(s.hdg),r=s.nx+t*7.4,i=s.nz+n*7.4;e.tug.position.set(r,c.y(r,i,op),i),e.tug.rotation.set(0,-s.hdg+Math.PI,0)}else e.tug&&this.releaseTug(e);let f=s.type,p=s.onGround?0:s.alt,m=.55*a*(1-Math.min(1,p/90))*!!d;if(e.shadowMat.uniforms.uStrength.value=m,e.shadow.visible=m>.01,e.shadow.visible){let t=um(f),n=t.hc+p,r=Math.max(.25,o.y),i=Math.max(-3,Math.min(3,-o.x/r))*n,a=Math.max(-3,Math.min(3,-o.z/r))*n,l=(t.noseZ+t.tailZ)/2,u=Math.sin(s.hdg),d=-Math.cos(s.hdg),m=s.x-u*l+i,h=s.z-d*l+a;e.shadow.position.set(m,c.y(m,h,op+.02),h),e.shadow.rotation.set(-Math.PI/2,-s.hdg,0,`YXZ`),e.shadow.scale.set(f.span*1.04,f.length*1.04,1)}u.updateMatrixWorld(!0);let h=u.matrixWorld,g=s.lights,_=Math.sin(s.hdg)*Math.cos(s.pitch),v=Math.sin(s.pitch),y=-Math.cos(s.hdg)*Math.cos(s.pitch);for(let t=0;t<gm;t++){let n=e.spots[t],r=e.slot+t,a=!1,o=_m.white,s=.5,c=Op.steady,l=.2;switch(n.kind){case`navL`:a=g.nav,o=_m.red;break;case`navR`:a=g.nav,o=_m.green;break;case`tail`:a=g.nav,s=.4;break;case`beaconTop`:case`beaconBottom`:a=g.beacon,o=_m.beacon,s=.75,c=Op.beacon,l=.7;break;case`strobeL`:case`strobeR`:case`strobeTail`:a=g.strobe,o=_m.strobe,s=.9,c=Op.strobe,l=.95;break;case`landL`:case`landR`:case`taxi`:{a=n.kind===`taxi`&&g.taxi||g.landing,this.tmpV.copy(n.p).applyMatrix4(h);let e=i.x-this.tmpV.x,t=i.y-this.tmpV.y,r=i.z-this.tmpV.z,c=Math.hypot(e,t,r)||1,u=Math.max(0,(e*_+t*v+r*y)/c),d=u**6*3+u**2*.5+.08;o=n.kind===`taxi`?_m.taxi:_m.landing,s=(n.kind===`taxi`?.5:.7)*d,l=n.kind===`taxi`?.25:.55;break}}a?(this.tmpV.copy(n.p).applyMatrix4(h),this.lights.setPos(r,this.tmpV.x,this.tmpV.y,this.tmpV.z),this.lights.setColor(r,o[0],o[1],o[2]),this.lights.setSize(r,s),this.lights.setDay(r,l),this.setKind(r,c,e.phase+(n.kind===`beaconBottom`?.5:0)+(n.kind===`strobeTail`?.06:0))):(this.lights.setSize(r,0),this.lights.setDay(r,0))}}setKind(e,t,n){let r=this.lights.points.geometry;r.attributes.aKind.setX(e,t),r.attributes.aPhase.setX(e,n),r.attributes.aKind.needsUpdate=!0,r.attributes.aPhase.needsUpdate=!0}anchor(e,t){let n=this.views.get(e.id);return!n||!n.root.visible?!1:(t.copy(n.root.position),t.y+=Math.max(4,e.type.height*1.15),!0)}pick(e,t){let n=null,r=1/0;for(let i of this.views.values()){let a=i.f,o=um(a.type),s=this.tmpV.copy(i.root.position);s.y+=o.hc;let c=s.clone().sub(e.origin),l=c.dot(e.direction);if(l<5)continue;let u=c.addScaledVector(e.direction,-l).length()/l,d=Math.max(a.type.length,a.type.span)*.5/l;if(u<d+18/t){let e=u-d+l*1e-7;e<r&&(r=e,n=a)}}return n}},xm=1.02,Sm=3.3,Cm=3.5,wm=.92,Tm=.82,Em=1.68,Dm=15*Math.PI/180,Om=class{group=new Tn;spec;screens={};ambientScreens=[];posts=[];walkRadius;playerSpot;sunLightTarget=new wn;interiorLights=[];ceilingPanels;glassUniforms={uTint:{value:new q(.012,.02,.018)},uReflect:{value:new q(.06,.065,.07)},uRain:{value:0},uTime:{value:0},uDropLight:{value:new q(.6,.65,.7)}};shadeMeshes=[];shades=[];lightGun;binoculars;coffeeSpot;stairSpot;supervisorSpot;constructor(e){this.spec=e;let t=e.apothem,n=e.sides,r=t/Math.cos(Math.PI/n);this.walkRadius=t-Tm-.75,this.playerSpot=new G(0,0,-(t-Tm-.38));let i=new Z({color:2040616,roughness:.5,metalness:.6}),a=new Z({color:2764339,roughness:.8}),o=new Z({map:$f(),roughness:.95});o.map.repeat.set(6,6);let s=ep();s.repeat.set(8,8);let c=new Z({map:s,roughness:.95,side:2}),l=new Z({map:tp(`#454b54`),roughness:.55,metalness:.1}),u=new Z({color:2830390,roughness:.7}),d=new xo({uniforms:this.glassUniforms,vertexShader:`
        varying vec3 vN;
        varying vec3 vW;
        varying vec3 vL;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          vL = position;
          vN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform vec3 uTint;
        uniform vec3 uReflect;
        uniform float uRain;
        uniform float uTime;
        uniform vec3 uDropLight;
        varying vec3 vN;
        varying vec3 vW;
        varying vec3 vL;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        // beads of water sitting on the pane: x = coverage, y = bright rim
        vec2 beads(vec2 uv, float dens, float amount) {
          vec2 id = floor(uv * dens);
          vec2 f = fract(uv * dens) - 0.5;
          if (h(id + 0.37) > amount) return vec2(0.0);
          vec2 o = (vec2(h(id + 3.1), h(id + 7.7)) - 0.5) * 0.55;
          float r = 0.1 + 0.22 * h(id + 1.3);
          float d = length((f - o) * vec2(1.0, 0.8));
          float m = smoothstep(r, r * 0.55, d);
          return vec2(m, smoothstep(r * 0.35, r, d) * m);
        }
        // drops running down the glass, each leaving a short wet trail
        vec2 runs(vec2 uv, float t, float amount) {
          float col = floor(uv.x * 9.0);
          if (h(vec2(col, 4.2)) > amount * 0.8) return vec2(0.0);
          float sp = 0.18 + 0.25 * h(vec2(col, 1.9));
          float head = 1.0 - fract(t * sp + h(vec2(col, 8.3)));
          float x = fract(uv.x * 9.0) - 0.5 + sin(uv.y * 9.0 + col) * 0.06;
          float y = uv.y / 2.4 - head;
          float drop = smoothstep(0.16, 0.08, length(vec2(x, y * 4.0)));
          float trail = smoothstep(0.05, 0.0, abs(x)) * smoothstep(0.0, 0.02, y) * smoothstep(0.35, 0.0, y) * 0.5;
          return vec2(max(drop, trail), drop * 0.8);
        }
        void main() {
          vec3 V = normalize(cameraPosition - vW);
          float c = abs(dot(normalize(vN), V));
          float fres = 0.03 + 0.97 * pow(1.0 - c, 5.0);
          // faint dust that only shows at grazing angles
          vec2 q = vW.xz * 7.0 + vW.y * 5.0;
          float dust = (h(floor(q)) * 0.5 + h(floor(q * 0.37)) * 0.5) * 0.05 * (1.0 - c);
          float a = 0.1 + fres * 0.45 + dust;
          vec3 col = mix(uTint, uReflect, clamp(fres * 1.6 + dust * 4.0, 0.0, 1.0));
          if (uRain > 0.01) {
            // pane coordinates: arc length round the cab, height up the glass
            vec2 uv = vec2(atan(vL.x, -vL.z) * 5.0, vL.y);
            vec2 w = beads(uv, 52.0, uRain * 0.28);
            vec2 w2 = beads(uv + 0.31, 90.0, uRain * 0.22);
            vec2 rr = runs(uv, uTime, uRain * 0.8);
            float m = clamp(w.x + w2.x * 0.7 + rr.x * 0.8, 0.0, 1.0);
            float rim = clamp(w.y + w2.y * 0.7 + rr.y, 0.0, 1.0);
            // a drop is a tiny lens: the world through it is darker and
            // upside down, with a glint of the sky on its rim
            col = mix(col, uDropLight * 0.3, m * 0.3) + uDropLight * rim * 0.22;
            a = mix(a, 0.42, m * 0.35);
          }
          gl_FragColor = vec4(col, a);
        }`,transparent:!0,depthWrite:!1,side:2});this.ceilingPanels=new Z({color:2105894,emissive:0xfff2dc,emissiveIntensity:0,roughness:.6});let f=(e,t)=>{let r=(e+.5)*2*Math.PI/n;return new W(Math.sin(r)*t,-Math.cos(r)*t)},p=new ba;for(let e=0;e<n;e++){let t=f(e,r+.05);e===0?p.moveTo(t.x,-t.y):p.lineTo(t.x,-t.y)}p.closePath();let m=1.3,h=2.4,g=t-Tm-1.7,_=new ya;_.moveTo(-.65,-(g-h/2)),_.lineTo(m/2,-(g-h/2)),_.lineTo(m/2,-(g+h/2)),_.lineTo(-.65,-(g+h/2)),_.closePath(),p.holes.push(_);let v=new co(p);v.rotateX(-Math.PI/2);let y=v.attributes.position,b=new Float32Array(y.count*2);for(let e=0;e<y.count;e++)b[e*2]=y.getX(e)/2,b[e*2+1]=y.getZ(e)/2;v.setAttribute(`uv`,new pr(b,2));let x=new Y(v,o);x.receiveShadow=!0,this.group.add(x),this.stairSpot=new G(0,0,g-h/2-.4);let S=new Tn,C=new Z({color:3224891,roughness:.8});for(let e=0;e<10;e++){let t=new Y(new X(1.25,.05,.26),C);t.position.set(0,-.18*(e+1),g-h/2+.2+e*.24),S.add(t)}let w=new Y(new X(m,2.4,h),new Z({color:1382170,side:1}));w.position.set(0,-1.2,g),S.add(w);let T=new Z({color:0x9aa2ab,metalness:.8,roughness:.3}),E=[[-.65-.05,g-h/2+.9],[-.65-.05,g+h/2+.05],[.7000000000000001,g+h/2+.05],[.7000000000000001,g-h/2+.9]];for(let e=0;e<E.length-1;e++){let[t,n]=E[e],[r,i]=E[e+1],a=new Y(new Hi(.022,.022,Math.hypot(r-t,i-n),8),T);a.rotation.z=Math.PI/2,a.rotation.y=-Math.atan2(i-n,r-t),a.position.set((t+r)/2,1,(n+i)/2),S.add(a);for(let[e,a]of[[t,n],[r,i]]){let t=new Y(new Hi(.025,.025,1,8),T);t.position.set(e,.5,a),S.add(t)}}this.group.add(S);let D=new ba,O=r+Math.tan(Dm)*2.28/Math.cos(Math.PI/n)+.2;for(let e=0;e<n;e++){let t=f(e,O);e===0?D.moveTo(t.x,-t.y):D.lineTo(t.x,-t.y)}let k=new co(D);k.rotateX(Math.PI/2);let A=k.attributes.position,j=new Float32Array(A.count*2);for(let e=0;e<A.count;e++)j[e*2]=A.getX(e)/2,j[e*2+1]=A.getZ(e)/2;k.setAttribute(`uv`,new pr(j,2));let M=new Y(k,c);M.position.y=Cm,this.group.add(M);for(let e=0;e<n;e++){let r=e*2*Math.PI/n,i=t*.55,a=new Y(new X(.6,.03,.6),this.ceilingPanels);a.position.set(Math.sin(r)*i,3.48,-Math.cos(r)*i),this.group.add(a)}let N=new Y(new X(1.2,.03,1.2),this.ceilingPanels);N.position.set(0,3.48,0),this.group.add(N);let P=new ss(0xffd9a8,0,14,1.6);P.position.set(0,3.1,0),this.group.add(P),this.interiorLights.push(P);let F=[],I=[],ee=Math.tan(Dm)*2.28;for(let e=0;e<n;e++){let t=f(e-1,r),i=f(e,r),o=e*2*Math.PI/n,s=Math.sin(o),c=-Math.cos(o),l=new Dr,u=ee/Math.cos(Math.PI/n),d=f(e-1,r+u),p=f(e,r+u),m=new Float32Array([t.x,xm,t.y,i.x,xm,i.y,p.x,Sm,p.y,t.x,xm,t.y,p.x,Sm,p.y,d.x,Sm,d.y]);l.setAttribute(`position`,new pr(m,3)),l.computeVertexNormals(),I.push(l);let h=new X(.075,Math.hypot(2.28,u),.12),g=Math.atan2(u,2.28);h.rotateX(-g);let _=(e+.5)*2*Math.PI/n;h.rotateY(-_);let v=(i.x+p.x)/2,y=(i.y+p.y)/2;h.translate(v,2.16,y),F.push(h);let b=t.distanceTo(i),x=new X(b,.08,.16);x.rotateY(-o),x.translate((t.x+i.x)/2+s*.02,1,(t.y+i.y)/2+c*.02),F.push(x);let S=d.distanceTo(p),C=new X(S,.22,.14);C.rotateY(-o),C.translate((d.x+p.x)/2,3.4,(d.y+p.y)/2),F.push(C);let w=new X(b+.1,xm,.12);w.rotateY(-o),w.translate((t.x+i.x)/2+s*.06,xm/2,(t.y+i.y)/2+c*.06),F.push(w);let T=new Hi(.05,.05,S*.96,10);T.rotateZ(Math.PI/2),T.rotateY(-o),T.translate((d.x+p.x)/2-s*.12,3.25,(d.y+p.y)/2-c*.12),F.push(T);let E=new Z({color:1316892,transparent:!0,opacity:.66,roughness:.9,side:2,depthWrite:!1}),D=new Y(new so(S*.94,1),E);D.rotation.order=`YXZ`,D.rotation.y=-o,D.rotation.x=-Dm,D.renderOrder=2,this.group.add(D),this.shadeMeshes.push(D);let O=e===0?.1:[.3,.45,.18,.08,.5,.22,.4,.28][e%8],k=new Y(new X(S*.94,.014,.018),a);k.rotation.copy(D.rotation),this.group.add(k),this.shades.push({mesh:D,bar:k,nx:s,nz:c,i:e,drop:O,want:O,idle:O}),this.placeShade(this.shades[this.shades.length-1])}let L=new Y(Ep(F),i);L.castShadow=!0,L.receiveShadow=!0,this.group.add(L);let te=new Y(Ep(I),d);te.renderOrder=3,this.group.add(te);let ne=[],re=[];for(let e=0;e<n;e++){let t=e*2*Math.PI/n,i=Math.sin(t),a=-Math.cos(t),o=f(e-1,r+.55),s=f(e,r+.55),c=o.distanceTo(s)+.4,l=new X(c,.12,1.1);l.rotateY(-t),l.translate((o.x+s.x)/2,-.06,(o.y+s.y)/2),ne.push(l);let u=f(e-1,r+1.05),d=f(e,r+1.05),p=u.distanceTo(d),m=new X(p,.05,.05);m.rotateY(-t),m.translate((u.x+d.x)/2,1.05,(u.y+d.y)/2),re.push(m);let h=new X(p,.03,.03);h.rotateY(-t),h.translate((u.x+d.x)/2,.55,(u.y+d.y)/2),re.push(h);for(let e=0;e<=3;e++){let t=e/3,n=u.x+(d.x-u.x)*t,r=u.y+(d.y-u.y)*t,i=new X(.05,1.05,.05);i.translate(n,.52,r),re.push(i)}let g=new X(c,1.2,.2);g.rotateY(-t),g.translate((o.x+s.x)/2+i*.5,-.7,(o.y+s.y)/2+a*.5),ne.push(g)}let ie=new Z({color:9343897,roughness:.8,metalness:.2});this.group.add(new Y(Ep(ne),ie)),this.group.add(new Y(Ep(re),new Z({color:0xd8dde2,roughness:.5,metalness:.5})));let ae=[],R=[],oe=n/2;for(let e=0;e<n;e++){if(e===oe)continue;let i=e*2*Math.PI/n,a=f(e-1,r-.02),o=f(e,r-.02),s=(t-Tm)/Math.cos(Math.PI/n),c=f(e-1,s),l=f(e,s),u=new io(new ba([new W(a.x,-a.y),new W(o.x,-o.y),new W(l.x,-l.y),new W(c.x,-c.y)]),{depth:.05,bevelEnabled:!1});u.rotateX(-Math.PI/2),u.translate(0,.87,0);let d=u.attributes.position,p=new Float32Array(d.count*2);for(let e=0;e<d.count;e++)p[e*2]=d.getX(e),p[e*2+1]=d.getZ(e);u.setAttribute(`uv`,new pr(p,2)),ae.push(u);let m=new X(c.distanceTo(l),.77,.04);m.rotateY(-i);let h=(c.x+l.x)/2+Math.sin(i)*.06,g=(c.y+l.y)/2-Math.cos(i)*.06;m.translate(h,.535-.05,g),R.push(m);let _=new X(a.distanceTo(o)*.92,.18,.3);_.rotateX(-.5),_.rotateY(-i);let v=(a.x+o.x)/2-Math.sin(i)*.2,y=(a.y+o.y)/2+Math.cos(i)*.2;_.translate(v,.98,y),R.push(_)}let se=new Y(Ep(ae),l);se.receiveShadow=!0,se.castShadow=!0,this.group.add(se);let ce=new Y(Ep(R),u);ce.receiveShadow=!0,ce.castShadow=!0,this.group.add(ce);let le=(e,t,n)=>{let r=new Y(new X(e+.04,t+.04,.035),new Z({color:1118998,roughness:.4,metalness:.3})),[i,a]=Jf(8,8);a.fillStyle=`#000`,a.fillRect(0,0,8,8);let o=new Ii(i),s=new Y(new so(e,t),new zr({map:o,toneMapped:!1}));return s.position.z=.019,s.name=n,r.add(s),r.castShadow=!0,{bezel:r,screen:s}},ue=-(t-.42),de=le(.66,.5,`radar`);de.bezel.position.set(0,1.1300000000000001,ue),de.bezel.rotation.x=-.62,this.group.add(de.bezel),this.screens.radar=de.screen;let fe=le(.54,.38,`strips`);fe.bezel.position.set(-.68,1.08,ue+.12),fe.bezel.rotation.set(-.62,.38,0,`YXZ`),this.group.add(fe.bezel),this.screens.strips=fe.screen;let pe=le(.54,.38,`info`);pe.bezel.position.set(.68,1.08,ue+.12),pe.bezel.rotation.set(-.62,-.38,0,`YXZ`),this.group.add(pe.bezel),this.screens.info=pe.screen;let me=new Y(new X(.44,.02,.15),new Z({color:1711135,roughness:.6}));me.position.set(0,.93,-(t-Tm+.2)),this.group.add(me);let he=this.vcsPanel();he.position.set(.42,.9500000000000001,-(t-Tm+.22)),he.rotation.set(-1.1,-.2,0,`YXZ`),this.group.add(he);let ge=[`Ground`,`Clearance`,`Local 2`,`Cab Coordinator`,`Flight Data`,`Supervisor`];[1,n-1,2,n-2,3,n-3].forEach((e,r)=>{if(e===oe)return;let i=e*2*Math.PI/n,a=Math.sin(i),o=-Math.cos(i);for(let n of[-.45,.45]){let r=le(.48,.34,`amb${e}_${n}`),s=t-.4,c=Math.cos(i),l=Math.sin(i);r.bezel.position.set(a*s+c*n,1.08,o*s+l*n),r.bezel.rotation.set(-.62,-i+Math.PI,0,`YXZ`),r.bezel.rotation.y=-i,r.bezel.lookAt(r.bezel.position.x-a,r.bezel.position.y+.55,r.bezel.position.z-o),this.group.add(r.bezel),this.ambientScreens.push(r.screen)}let s=t-Tm-.42;this.posts.push({name:ge[r]??`Position ${r}`,x:a*s,z:o*s,facing:i,face:e})});let _e=oe*2*Math.PI/n,ve=new Y(new X(1.4,.76,.7),u),ye=_e-.9,be=t-1.6;ve.position.set(Math.sin(ye)*be,.38,-Math.cos(ye)*be),ve.rotation.y=-ye,ve.castShadow=!0,this.group.add(ve),this.supervisorSpot=new G(Math.sin(ye)*(be-.75),0,-Math.cos(ye)*(be-.75));let xe=_e+.95,Se=t-1.3,Ce=this.coffeeStation();Ce.position.set(Math.sin(xe)*Se,0,-Math.cos(xe)*Se),Ce.rotation.y=-xe+Math.PI,this.group.add(Ce),this.coffeeSpot=new G(Math.sin(xe)*(Se-.8),0,-Math.cos(xe)*(Se-.8)),this.lightGun=this.makeLightGun(),this.lightGun.position.set(-1.05,Cm,-(t-1.35)),this.group.add(this.lightGun),this.binoculars=this.makeBinoculars(),this.binoculars.position.set(-.52,.9550000000000001,-(t-Tm+.12)),this.binoculars.rotation.y=1.25,this.group.add(this.binoculars);let we=this.makeMug(9117214);we.position.set(.95,wm,-(t-Tm+.25)),this.group.add(we);let Te=new Y(new X(.23,.012,.31),new Z({color:9071170,roughness:.8}));Te.position.set(-1.05,.926,-(t-Tm+.28)),Te.rotation.y=.2,this.group.add(Te);let Ee=new Y(new so(.2,.27),new Z({color:0xf2f0e8,roughness:.9}));Ee.rotation.x=-Math.PI/2,Ee.position.set(0,.008,.01),Te.add(Ee);for(let e of this.posts){let t=this.makeStool();t.position.set(e.x*.92,0,e.z*.92),this.group.add(t)}this.group.traverse(e=>{let t=e;t.isMesh&&!t.castShadow&&t.material&&!t.material.transparent&&(t.receiveShadow=!0)})}placeShade(e){let t=Math.max(.02,2.28*e.drop),n=Sm-t/2,r=this.spec.apothem,i=e=>r+Math.tan(Dm)*(e-xm)-.13;e.mesh.scale.y=t,e.mesh.position.set(e.nx*i(n),n,e.nz*i(n));let a=Sm-t;e.bar.position.set(e.nx*i(a),a,e.nz*i(a)),e.mesh.visible=e.bar.visible=e.drop>.03}setSun(e,t,n){let r=Math.asin(Et.clamp(e.y,-1,1)),i=Math.hypot(e.x,e.z)||1,a=e.x/i,o=e.z/i,s=this.playerSpot;for(let e of this.shades){let i=e.idle*(1-t)+.06*t,c=a*e.nx+o*e.nz;if(t<.5&&r>.02&&r<1.05&&c>.2){let t=(Sm-(Em+Math.max(.6,this.spec.apothem-(s.x*e.nx+s.z*e.nz))/Math.max(.25,c)*Math.tan(r)-.3))/2.28;t>0&&(i=Math.max(i,Math.min(.72,t)))}e.want=i;let l=n<=0?1:1-Math.exp(-n/3),u=e.drop+(e.want-e.drop)*l;Math.abs(u-e.drop)>1e-4&&(e.drop=u,this.placeShade(e))}}setRain(e,t,n){let r=this.glassUniforms;r.uRain.value+=(e-r.uRain.value)*Math.min(1,t*.2),r.uTime.value+=t,r.uDropLight.value.copy(n)}setNight(e){this.ceilingPanels.emissiveIntensity=.04+e*.12,this.glassUniforms.uReflect.value.setRGB(.06,.065,.07).lerp(new q(.004,.007,.01),e);for(let t of this.interiorLights)t.intensity=.6+e*2.2;for(let t of this.shadeMeshes)t.material.opacity=.66*(1-e*.5)}vcsPanel(){let[e,t]=Jf(256,160);t.fillStyle=`#0c0f12`,t.fillRect(0,0,256,160),[`TWR`,`GND`,`CD`,`DEP`,`APP`,`RAMP`,`ARFF`,`OPS`,`TMU`,`CIC`,`IC`,`LL`].forEach((e,n)=>{let r=8+n%4*62,i=8+Math.floor(n/4)*50;t.fillStyle=n<3?`#1f6f3a`:`#23303c`,t.fillRect(r,i,56,42),t.fillStyle=`#d7e3ec`,t.font=`bold 16px sans-serif`,t.textAlign=`center`,t.fillText(e,r+28,i+27)});let n=new Ii(e);n.colorSpace=Fe;let r=new Y(new so(.26,.16),new zr({map:n,toneMapped:!1,color:0xbbbbbb})),i=new Y(new X(.28,.18,.03),new Z({color:1382170}));return r.position.z=.016,i.add(r),i}coffeeStation(){let e=new Tn,t=new Y(new X(1.1,.9,.55),new Z({color:5917242,roughness:.7}));t.position.y=.45,e.add(t);let n=new Y(new X(.32,.42,.34),new Z({color:1907999,roughness:.4,metalness:.4}));n.position.set(-.25,1.11,0),e.add(n);let r=new Y(new Hi(.07,.08,.16,16),new Co({color:3875858,transparent:!0,opacity:.85,roughness:.1}));r.position.set(-.25,.98,.1),e.add(r);for(let t=0;t<4;t++){let n=this.makeMug([0xffffff,2051705,0xd4a017,3355443][t]);n.position.set(.1+t*.12,.9,.08),e.add(n)}return e}makeMug(e){let t=new Tn,n=new Y(new Hi(.042,.038,.1,16),new Z({color:e,roughness:.35}));n.position.y=.05,t.add(n);let r=new Y(new fo(.025,.007,6,12,Math.PI),new Z({color:e,roughness:.35}));r.position.set(.045,.05,0),r.rotation.z=-Math.PI/2,t.add(r);let i=new Y(new Vi(.037,16),new Z({color:2758154,roughness:.2}));return i.rotation.x=-Math.PI/2,i.position.y=.09,t.add(i),t}makeLightGun(){let e=new Tn,t=new Y(new Hi(.006,.006,1.2,6),new Z({color:1118481}));t.position.y=-.6,e.add(t);let n=new Y(new Hi(.085,.11,.42,20),new Z({color:2830131,metalness:.6,roughness:.4}));n.rotation.x=Math.PI/2,n.position.set(0,-1.28,0),e.add(n);let r=new Y(new Vi(.1,20),new Z({color:0x99aabb,metalness:.9,roughness:.1}));r.position.set(0,-1.28,-.211),r.rotation.y=Math.PI,e.add(r);let i=new Y(new X(.04,.14,.05),new Z({color:1118481}));return i.position.set(0,-1.39,.08),e.add(i),e}makeBinoculars(){let e=new Tn,t=new Z({color:1776928,roughness:.6});for(let n of[-.04,.04]){let r=new Y(new Hi(.03,.035,.17,14),t);r.rotation.z=Math.PI/2,r.rotation.y=Math.PI/2,r.position.set(n,0,0),e.add(r)}let n=new Y(new X(.06,.02,.05),t);return e.add(n),e}makeStool(){let e=new Tn,t=new Z({color:2237480,roughness:.6,metalness:.3}),n=new Y(new Hi(.22,.22,.07,18),new Z({color:1710618,roughness:.9}));n.position.y=.76,e.add(n);let r=new Y(new Hi(.03,.03,.7,8),t);r.position.y=.38,e.add(r);for(let n=0;n<5;n++){let r=new Y(new X(.3,.03,.04),t);r.position.set(Math.cos(n*2*Math.PI/5)*.15,.04,Math.sin(n*2*Math.PI/5)*.15),r.rotation.y=-n*2*Math.PI/5,e.add(r)}let i=new Y(new fo(.18,.012,6,20),t);return i.rotation.x=Math.PI/2,i.position.y=.32,e.add(i),e.traverse(e=>e.castShadow=!0),e}},km=[0xf1c27d,0xe0ac69,0xc68642,9262372,0xffdbac,7029795],Am=[2890512,986895,6966830,0xb08d57,9342606,3877402],jm=[3099516,0xf4f4f4,8030873,4942650,9187129,2042422,0xc9c1a8,6045050],Mm=[2237739,3882822,4866099,1845821],Nm=class{name;role;root=new Tn;hips=new Tn;torso=new Tn;head=new Tn;armL;armR;legL;legR;props={};heading=0;phase=Math.random()*10;speed=0;constructor(e,t,n){this.name=t,this.role=n;let r=new Z({color:e.pick(km),roughness:.7}),i=new Z({color:e.pick(Am),roughness:.9}),a=new Z({color:e.pick(jm),roughness:.85}),o=new Z({color:e.pick(Mm),roughness:.9}),s=new Z({color:1380879,roughness:.6}),c=e.range(.94,1.06),l=e.range(.9,1.15);this.root.add(this.hips),this.hips.position.y=.93*c;let u=new Y(new Bi(.15*l,.08,4,10),o);u.rotation.z=Math.PI/2,u.scale.set(1,1,.75),this.hips.add(u),this.hips.add(this.torso),this.torso.position.y=.05;let d=new Y(new Bi(.17*l,.3,6,12),a);d.position.y=.27,d.scale.set(1.05,1,.7),this.torso.add(d),this.torso.add(this.head),this.head.position.y=.6;let f=new Y(new Hi(.05,.055,.1,8),r);f.position.y=-.04,this.head.add(f);let p=new Y(new uo(.105,16,12),r);p.scale.set(.92,1.1,1),p.position.y=.1,this.head.add(p);let m=new Y(new uo(.112,16,10,0,Math.PI*2,0,Math.PI*e.range(.45,.6)),i);m.position.y=.12,m.rotation.x=-.25,this.head.add(m);let h=new Y(new Ui(.018,.04,6),r);h.rotation.x=-Math.PI/2,h.position.set(0,.09,-.105),this.head.add(h);for(let e of[-.035,.035]){let t=new Y(new uo(.011,6,6),new Z({color:1118481}));t.position.set(e,.125,-.095),this.head.add(t)}let g=new Z({color:1118740,roughness:.5}),_=new Y(new fo(.115,.012,6,18,Math.PI),g);_.position.y=.12,this.head.add(_);let v=new Y(new Hi(.035,.035,.03,12),g);v.rotation.z=Math.PI/2,v.position.set(.108,.1,0),this.head.add(v);let y=new Y(new Hi(.005,.005,.13,6),g);y.rotation.x=Math.PI/2.3,y.position.set(.1,.06,-.06),this.head.add(y);let b=(e,t,n,r,i)=>{let a=new Tn,o=new Y(new Bi(n,e-2*n,4,8),r);o.position.y=-e/2,a.add(o);let c=new Tn;c.position.y=-e,a.add(c);let l=new Y(new Bi(n*.85,t-2*n,4,8),r);if(l.position.y=-t/2,c.add(l),i){let e=new Y(new uo(n*1.1,8,6),i);e.position.y=-t-.02,c.add(e)}else{let e=new Y(new X(.1,.06,.24),s);e.position.set(0,-t-.02,-.05),c.add(e)}return{upper:a,lower:c}};this.armL=b(.3*c,.28*c,.045*l,a,r),this.armR=b(.3*c,.28*c,.045*l,a,r),this.armL.upper.position.set(-.21*l,.47,0),this.armR.upper.position.set(.21*l,.47,0),this.torso.add(this.armL.upper,this.armR.upper),this.legL=b(.46*c,.44*c,.065*l,o),this.legR=b(.46*c,.44*c,.065*l,o),this.legL.upper.position.set(-.095*l,-.02,0),this.legR.upper.position.set(.095*l,-.02,0),this.hips.add(this.legL.upper,this.legR.upper);let x=new Tn;for(let e of[-.035,.035]){let t=new Y(new Hi(.028,.032,.15,10),g);t.rotation.x=Math.PI/2,t.position.x=e,x.add(t)}x.visible=!1,this.head.add(x),x.position.set(0,.12,-.17),this.props.binoculars=x;let S=new Y(new Hi(.04,.036,.1,12),new Z({color:e.pick([0xffffff,2051705,8003359,3092271]),roughness:.4}));S.visible=!1,this.armR.lower.add(S),S.position.set(0,-.32,-.03),this.props.mug=S;let C=new Y(new X(.03,.2,.004),new Z({color:0xf5f3e6}));C.visible=!1,this.armL.lower.add(C),C.position.set(0,-.35,-.04),this.props.strip=C,this.root.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}pose(e,t){let n=e.walk??0,r=this.phase,i=Math.sin(r)*.5*n;this.legL.upper.rotation.x=i,this.legR.upper.rotation.x=-i,this.legL.lower.rotation.x=Math.max(0,-Math.sin(r))*.9*n,this.legR.lower.rotation.x=Math.max(0,Math.sin(r))*.9*n,this.hips.position.y=.93+Math.abs(Math.cos(r))*.03*n,this.torso.rotation.y=Math.sin(r)*.08*n;let a=e.armReach??0,o=e.typing??0,s=e.binoculars??0,c=e.drink??0,l=e.point??0,u=e.talk??0,d=e.radio??0,f=-i*.7,p=i*.7,m=.08,h=-.08,g=-.15,_=-.15;f+=-.55*a,p+=-.55*a,g+=-.9*a,_+=-.9*a,o>0&&(g+=Math.sin(t*13)*.06*o,_+=Math.sin(t*11+1)*.06*o),f+=-1.25*s,p+=-1.25*s,m+=.35*s,h+=-.35*s,g+=-1.6*s,_+=-1.6*s,p+=-.9*c,_+=-1.9*c,h+=-.25*c,p+=-1.35*l,_+=.1*l,u>0&&(f+=(-.4+Math.sin(t*2.3)*.25)*u,g+=(-.9+Math.sin(t*3.1)*.3)*u),f+=-.6*d,g+=-2.1*d,m+=.5*d,this.armL.upper.rotation.set(f,0,m),this.armR.upper.rotation.set(p,0,h),this.armL.lower.rotation.x=g,this.armR.lower.rotation.x=_,this.props.binoculars.visible=s>.6,this.props.mug.visible=c>.05||(e.armReach??0)<-1;let v=e.lean??0;this.torso.rotation.x=-.18*v+.02*Math.sin(t*1.3),this.head.rotation.y=(e.look??0)+Math.sin(t*.37+this.phase)*.08+Math.sin(t*7)*.02*u,this.head.rotation.x=-(e.lookUp??0)+.1*v+Math.sin(t*2.1)*.03*u-.25*c}},Pm=class{name;post;position;cab;rngLocal;person;task;blend={walk:0,armReach:0,typing:0,binoculars:0,drink:0,point:0,talk:0,radio:0,lean:0};path=[];radioUntil=0;lookTarget=0;constructor(e,t,n,r,i,a=new Md(Math.floor(e.next()*1e9))){this.name=t,this.post=n,this.position=r,this.cab=i,this.rngLocal=a,this.person=new Nm(e,t,r),this.person.root.position.set(n.x,0,n.z),this.person.heading=n.facing,this.task={kind:`work`,until:a.range(4,18)}}get root(){return this.person.root}keyRadio(e,t){this.radioUntil=Math.max(this.radioUntil,e+t)}postPoint(){return new G(this.post.x,0,this.post.z)}planPath(e){let t=this.person.root.position.clone(),n=this.cab.walkRadius,r=Math.atan2(t.x,-t.z),i=Cd(Math.atan2(e.x,-e.z)-r),a=[],o=Math.max(2,Math.ceil(Math.abs(i)/.35));for(let e=1;e<o;e++){let t=r+i*e/o;a.push(new G(Math.sin(t)*n,0,-Math.cos(t)*n))}a.push(e.clone()),this.path=a}choose(e){let t=this.rngLocal.next(),n={kind:`walk`,until:e+60,to:this.postPoint(),next:{kind:`work`,until:0}};if(t<.5)this.task={kind:`work`,until:e+this.rngLocal.range(8,25)};else if(t<.68)this.task={kind:`binoculars`,until:e+this.rngLocal.range(4,9),face:this.post.facing+this.rngLocal.range(-.6,.6)};else if(t<.76)this.task={kind:`point`,until:e+this.rngLocal.range(2,4),face:this.post.facing+this.rngLocal.range(-.5,.5)};else if(t<.88){let t=this.cab.coffeeSpot.clone().add(new G(this.rngLocal.range(-.3,.3),0,this.rngLocal.range(-.3,.3)));this.task={kind:`walk`,until:e+60,to:t,next:{kind:`coffee`,until:0,next:n}},this.planPath(t)}else{let t=this.cab.supervisorSpot.clone().add(new G(this.rngLocal.range(-.4,.4),0,this.rngLocal.range(-.4,.4)));this.task={kind:`walk`,until:e+60,to:t,next:{kind:`talk`,until:0,next:n}},this.planPath(t)}}update(e,t){let n=this.person,r=this.task,i={walk:0,armReach:0,typing:0,binoculars:0,drink:0,point:0,talk:0,radio:0,lean:0},a=n.heading,o=0;if(r.kind===`walk`&&r.to){this.path.length||this.planPath(r.to);let o=this.path[0],s=n.root.position,c=o.x-s.x,l=o.z-s.z,u=Math.hypot(c,l);if(u<.08){if(this.path.shift(),!this.path.length){let e=r.next??{kind:`work`,until:0};this.task={...e,until:t+(e.kind===`coffee`?7:e.kind===`talk`?10:this.rngLocal.range(8,20))},e.kind===`walk`&&e.to&&this.planPath(e.to)}}else{let t=Math.min(u,1.05*e);s.x+=c/u*t,s.z+=l/u*t,a=Math.atan2(c,-l),i.walk=1,n.phase+=e*7.2}}else if(r.kind===`work`){a=this.post.facing,i.armReach=1,i.typing=.8,i.lean=.6,o=-.45;let t=this.postPoint();n.root.position.lerp(t,1-Math.exp(-e*2))}else r.kind===`binoculars`?(a=r.face??this.post.facing,i.binoculars=1,o=.05):r.kind===`point`?(a=r.face??this.post.facing,i.point=1,i.talk=.3,o=.1):r.kind===`coffee`?(a=Math.atan2(this.cab.coffeeSpot.x*2-n.root.position.x,-(this.cab.coffeeSpot.z*2-n.root.position.z)),i.drink=Math.sin(t*.9)>.3?1:.3):r.kind===`talk`&&(a=Math.atan2(-n.root.position.x,n.root.position.z),i.talk=1);if(t<this.radioUntil&&(i.radio=1,i.typing=0),r.kind!==`walk`&&t>r.until){if(r.next){let e=r.next;this.task={...e,until:t+60},e.kind===`walk`&&e.to&&this.planPath(e.to)}else this.choose(t)}let s=1-Math.exp(-e*4);for(let e of Object.keys(i))this.blend[e]+=(i[e]-this.blend[e])*s;n.heading+=Cd(a-n.heading)*(1-Math.exp(-e*5)),n.root.rotation.y=-n.heading,n.pose({...this.blend,lookUp:bd(o,-.6,.4)},t)}},Fm=class{group=new Tn;members=[];constructor(e,t,n,r=7){let i=new Md(r),a=[`Rivera`,`Okafor`,`Chen`,`Kowalski`,`Haddad`,`Nakamura`,`Brooks`,`Silva`,`Patel`,`Johansson`];e.posts.slice(0,t).forEach((t,o)=>{let s=new Pm(i,a[(o+r)%a.length],t,n[o]??t.name,e);this.members.push(s),this.group.add(s.root)})}byPosition(e){return this.members.find(t=>t.position===e)??null}update(e,t){for(let n of this.members)n.update(e,t)}},Im=class{el;cb;yaw=0;pitch=-.08;baseFov=62;zoom=1;mode=`free`;eye=new G;position=new G;quaternion=new Dt;fov=62;invert=!1;vYaw=0;vPitch=0;dragging=!1;swiping=!1;pointerId=-1;startX=0;startY=0;lastX=0;lastY=0;lastT=0;moved=0;downT=0;trail=[];fingers=new Map;pinch=null;consolePose={pos:new G,quat:new Dt,fov:58};focusPose=null;turnTo=null;consoleYaw=0;consoleCooldown=0;gyro=null;tiltUp=0;tiltTurn=0;constructor(e,t){this.el=e,this.cb=t,e.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointermove`,this.onMove),window.addEventListener(`pointerup`,this.onUp),window.addEventListener(`pointercancel`,this.onUp),e.addEventListener(`wheel`,this.onWheel,{passive:!0}),e.style.touchAction=`none`}dispose(){this.el.removeEventListener(`pointerdown`,this.onDown),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),window.removeEventListener(`pointercancel`,this.onUp),this.el.removeEventListener(`wheel`,this.onWheel)}setConsolePose(e,t,n){this.consolePose.pos.copy(e);let r=new Xt().lookAt(e,t,new G(0,1,0));this.consolePose.quat.setFromRotationMatrix(r),this.consolePose.fov=n}focusOn(e,t,n,r,i,a=.94,o=0){let s=window.innerWidth/Math.max(1,window.innerHeight),c=Math.tan(23*Math.PI/180),l=i/2/c/a,u=r/2/(c*s)/a,d=Math.max(l,u),f=new G(0,1,0).applyQuaternion(n),p=e.clone().addScaledVector(t,d).addScaledVector(f,-o*2*d*c);this.focusPose={pos:p,quat:n.clone(),fov:46},this.setMode(`focus`)}exitFocus(){this.mode===`focus`&&this.setMode(`console`)}exitConsole(){this.focusPose=null,this.pitch=-.15,this.consoleCooldown=.6,this.setMode(`free`)}enterConsole(){this.yaw=this.consoleYaw,this.pitch=-.75,this.setMode(`console`)}lookAtPoint(e){this.mode!==`free`&&this.exitConsole();let t=e.x-this.eye.x,n=e.z-this.eye.z,r=e.y-this.eye.y,i=Math.atan2(t,-n),a=Math.atan2(r,Math.hypot(t,n));this.turnTo={yaw:i,pitch:bd(a,-1.2,.6)}}setZoom(e){this.zoom=e}setMode(e){e!==this.mode&&(this.mode=e,this.tiltUp=this.tiltTurn=0,this.transition=!0,this.cb.onModeChange(e))}onWheel=e=>{this.mode===`free`&&(this.zoom=bd(this.zoom*(e.deltaY>0?.9:1.1),1,8))};onDown=e=>{if(this.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.fingers.size===2&&this.mode===`free`){let[e,t]=[...this.fingers.values()];this.pinch={d0:Math.max(24,Math.hypot(e.x-t.x,e.y-t.y)),z0:this.zoom},this.dragging=this.swiping=!1,this.vYaw=this.vPitch=0}else this.pointerId!==-1||this.fingers.size>1||(this.pointerId=e.pointerId,this.dragging=!0,this.swiping=!1,this.startX=this.lastX=e.clientX,this.startY=this.lastY=e.clientY,this.lastT=this.downT=performance.now(),this.moved=0,this.trail.length=0,this.vYaw=this.vPitch=0,this.turnTo=null)};onMove=e=>{let t=this.fingers.get(e.pointerId);if(!t)return;if(t.x=e.clientX,t.y=e.clientY,this.pinch){if(this.fingers.size>=2){let[e,t]=[...this.fingers.values()];this.zoom=bd(this.pinch.z0*Math.hypot(e.x-t.x,e.y-t.y)/this.pinch.d0,1,8)}return}if(!this.dragging||e.pointerId!==this.pointerId)return;let n=performance.now();if(this.moved=Math.max(this.moved,Math.hypot(e.clientX-this.startX,e.clientY-this.startY)),!this.swiping&&this.moved<8)return;this.swiping=!0;let r=e.clientX-this.lastX,i=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.lastT=n;let a=this.invert?-1:1;if(this.mode===`focus`){this.moved>40&&this.exitFocus();return}if(this.mode===`console`){(a*(e.clientY-this.startY)>50||Math.abs(e.clientX-this.startX)>120)&&this.exitConsole();return}let o=Math.max(1,window.innerHeight)/2/Math.tan(this.fov*Math.PI/360);for(this.yaw-=a*r/o/Math.max(.6,Math.cos(this.pitch)),this.pitch=bd(this.pitch+a*i/o,-1.35,.75),this.trail.push({t:n,yaw:this.yaw,pitch:this.pitch});this.trail.length>2&&n-this.trail[0].t>120;)this.trail.shift()};onUp=e=>{if(this.fingers.delete(e.pointerId),this.pinch){this.fingers.size<2&&(this.pinch=null,this.pointerId=-1,this.dragging=this.swiping=!1);return}if(e.pointerId!==this.pointerId)return;this.pointerId=-1,this.dragging=!1;let t=performance.now();if(!this.swiping&&t-this.downT<600)this.cb.onTap(e.clientX,e.clientY),this.vYaw=this.vPitch=0;else if(this.swiping&&this.mode===`free`&&t-this.lastT<60&&this.trail.length>1){let e=this.trail[this.trail.length-1],t=this.trail.find(t=>e.t-t.t<=80)??this.trail[0],n=Math.max(16,e.t-t.t)/1e3;this.vYaw=bd(Cd(e.yaw-t.yaw)/n,-5,5),this.vPitch=bd((e.pitch-t.pitch)/n,-3,3)}else this.vYaw=this.vPitch=0;this.swiping=!1};update(e){if(this.applyGyro(e),!this.dragging&&this.mode===`free`){this.yaw+=this.vYaw*e,this.pitch=bd(this.pitch+this.vPitch*e,-1.35,.75);let t=Math.exp(-e*5.5);this.vYaw*=t,this.vPitch*=t}if(this.turnTo&&this.mode===`free`&&!this.dragging){let t=Cd(this.turnTo.yaw-this.yaw),n=this.turnTo.pitch-this.pitch,r=1-Math.exp(-e*4);this.yaw+=t*r,this.pitch+=n*r,Math.abs(t)<.002&&Math.abs(n)<.002&&(this.turnTo=null)}Number.isFinite(this.yaw)||(this.yaw=this.consoleYaw),Number.isFinite(this.pitch)||(this.pitch=0),Number.isFinite(this.vYaw)&&Number.isFinite(this.vPitch)||(this.vYaw=this.vPitch=0),Number.isFinite(this.zoom)||(this.zoom=1),this.consoleCooldown=Math.max(0,this.consoleCooldown-e),this.mode===`free`&&!this.dragging&&!this.pinch&&this.consoleCooldown<=0&&this.pitch<-.68&&Math.abs(Cd(this.yaw-this.consoleYaw))<.95&&(this.setMode(`console`),this.vYaw=this.vPitch=0);let t=new Dt().setFromEuler(new sn(this.pitch,-this.yaw,0,`YXZ`)),n=this.baseFov/this.zoom,r=this.eye,i=t,a=n;if(this.mode===`console`?(r=this.consolePose.pos,i=this.consolePose.quat,a=this.consolePose.fov):this.mode===`focus`&&this.focusPose&&(r=this.focusPose.pos,i=this.focusPose.quat,a=this.focusPose.fov),this.transition){let t=1-Math.exp(-e*6.5);this.position.lerp(r,t),this.quaternion.slerp(i,t),this.fov+=(a-this.fov)*t,this.position.distanceTo(r)<.002&&this.quaternion.angleTo(i)<.002&&Math.abs(a-this.fov)<.05&&(this.transition=!1)}else this.position.copy(r),this.quaternion.copy(i),this.fov+=(a-this.fov)*(1-Math.exp(-e*9)),Math.abs(a-this.fov)<.02&&(this.fov=a)}transition=!0;get binoculars(){return this.mode===`free`&&this.fov<this.baseFov/1.8}applyGyro(e){if(!this.gyro)return;let t=this.gyro.take(e,this.zoom);if(!t.dYaw&&!t.dPitch)return;if(this.mode===`free`){this.yaw+=t.dYaw,this.pitch=bd(this.pitch+t.dPitch,-1.35,.75),this.turnTo&&Math.abs(t.dYaw)+Math.abs(t.dPitch)>.012&&(this.turnTo=null);return}let n=Math.exp(-e*.5);this.tiltUp=this.tiltUp*n+t.dPitch,this.tiltTurn=this.tiltTurn*n+t.dYaw,(this.tiltUp>.35||Math.abs(this.tiltTurn)>.6)&&(this.mode===`focus`?this.exitFocus():this.exitConsole())}get viewYaw(){let e=new G(0,0,-1).applyQuaternion(this.quaternion);return Math.atan2(e.x,-e.z)}},Lm=5200,Rm=new G(150,90,150),zm=`
  attribute vec4 aSeed;   // xyz: place in the box (0..1), w: speed jitter
  attribute float aEnd;   // 0: head of the streak, 1: tail
  uniform vec3 uCam;
  uniform vec3 uBox;
  uniform float uTime;
  uniform float uRain;
  uniform vec2 uWind;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    float speed = 8.5 + aSeed.w * 2.5;
    vec3 vel = vec3(uWind.x, -speed, uWind.y);
    vec3 p = aSeed.xyz * uBox + vel * uTime;
    // wrap into a box centred on the camera
    p = mod(p - uCam + uBox * 0.5, uBox) + uCam - uBox * 0.5;
    p -= vel * 0.075 * aEnd;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    float d = length(p - uCam);
    // only some of the drops in light rain; none right on the glass
    float on = step(aSeed.w, uRain * 1.05);
    vA = on * smoothstep(5.0, 12.0, d) * (1.0 - smoothstep(40.0, 74.0, d)) * (1.0 - aEnd * 0.9);
  }
`,Bm=`
  uniform vec3 uColor;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vA < 0.01) discard;
    gl_FragColor = vec4(uColor, vA * 0.24);
  }
`,Vm=class{mesh;u={uCam:{value:new G},uBox:{value:Rm.clone()},uTime:{value:0},uRain:{value:0},uWind:{value:new W(1.5,.8)},uColor:{value:new q(.75,.78,.82)}};constructor(){let e=new Float32Array(Lm*2*4),t=new Float32Array(Lm*2),n=new Float32Array(Lm*2*3);for(let n=0;n<Lm;n++){let r=[Math.random(),Math.random(),Math.random(),Math.random()];for(let i=0;i<2;i++)e.set(r,(n*2+i)*4),t[n*2+i]=i}let r=new Dr;r.setAttribute(`position`,new pr(n,3)),r.setAttribute(`aSeed`,new pr(e,4)),r.setAttribute(`aEnd`,new pr(t,1));let i=new xo({uniforms:this.u,vertexShader:zm,fragmentShader:Bm,transparent:!0,depthWrite:!1});this.mesh=new Di(r,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1}update(e,t,n,r,i,a){let o=this.u;o.uTime.value+=e,o.uTime.value>3600&&(o.uTime.value-=3600),o.uCam.value.copy(t),o.uRain.value=n;let s=a*.5144*.6;o.uWind.value.set(-Math.sin(i)*s,Math.cos(i)*s),o.uColor.value.copy(r),this.mesh.visible=n>.02}},Hm=`
  attribute vec2 aCorner;
  attribute vec2 aUv;
  attribute float aAspect;
  attribute float aVis;
  uniform float uPxScale;
  varying vec2 vUv;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mv.z);
    float hPx = clamp(uPxScale * LABEL_M / dist, LABEL_MIN, LABEL_MAX);
    float hW = hPx * dist / uPxScale;
    mv.xy += aCorner * vec2(aAspect, 1.0) * hW * 0.5;
    mv.y += hW * 0.5;
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    vUv = aUv;
    vA = aVis;
  }
`,Um=`
  uniform sampler2D uAtlas;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vA < 0.01) discard;
    vec4 t = texture2D(uAtlas, vUv);
    float a = t.a * vA * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(t.rgb, a);
  }
`,Wm=3,Gm=12,Km=24,qm=class{mesh;u={uAtlas:{value:null},uPxScale:{value:800},uOpacity:{value:.78}};pts=[];vis;want;visAttr;lastT=0;nextSort=0;v=new G;constructor(e,t){let n=e.stands.map(e=>({st:e,text:Ld(e.ref)})).filter(e=>e.text),r=Math.max(1,Math.ceil(n.length/16)),i=1<<Math.ceil(Math.log2(r*48)),a=document.createElement(`canvas`);a.width=2048,a.height=i;let o=a.getContext(`2d`);o.font=`bold 30px "Roboto Condensed", "Arial Narrow", Arial, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`;let s=[],c=[],l=[],u=[],d=[];n.forEach((e,n)=>{let r=n%16*128,i=Math.floor(n/16)*48,f=Math.min(118,o.measureText(e.text).width+22),p=r+(128-f)/2;o.fillStyle=`rgba(10,14,20,0.82)`,o.beginPath(),o.roundRect(p,i+5,f,38,7),o.fill(),o.strokeStyle=`rgba(255,205,60,0.85)`,o.lineWidth=2,o.stroke(),o.fillStyle=`#ffd24a`,o.fillText(e.text,r+64,i+24+1);let m=e.st,h=m.kind===`gate`?9:m.depth*.5,g=m.gx+m.nx*h,_=m.gz+m.nz*h,v=t.y(g,_,m.kind===`gate`?8.5:4),y=f/38;this.pts.push({x:g,y:v,z:_,asp:y});let b=p/a.width,x=(p+f)/a.width,S=1-(i+5)/a.height,C=1-(i+48-5)/a.height,w=s.length/3;for(let[e,t,n,r]of[[-1,-1,b,C],[1,-1,x,C],[1,1,x,S],[-1,1,b,S]])s.push(g,v,_),c.push(e,t),l.push(n,r),u.push(y);d.push(w,w+1,w+2,w,w+2,w+3)});let f=new Ii(a);f.colorSpace=Fe,f.anisotropy=4,this.u.uAtlas.value=f;let p=this.pts.length;this.vis=new Float32Array(p),this.want=new Float32Array(p),this.visAttr=new pr(new Float32Array(p*4),1),this.visAttr.setUsage(Be);let m=new Dr;m.setAttribute(`position`,new J(s,3)),m.setAttribute(`aCorner`,new J(c,2)),m.setAttribute(`aUv`,new J(l,2)),m.setAttribute(`aAspect`,new J(u,1)),m.setAttribute(`aVis`,this.visAttr),m.setIndex(d);let h=new xo({uniforms:this.u,vertexShader:Hm,fragmentShader:Um,defines:{LABEL_M:Wm.toFixed(1),LABEL_MIN:Gm.toFixed(1),LABEL_MAX:Km.toFixed(1)},transparent:!0,depthWrite:!1});this.mesh=new Y(m,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.name=`gateLabels`}update(e,t,n,r){this.mesh.visible=e;let i=n/(2*Math.tan(t.fov*Math.PI/360));if(this.u.uPxScale.value=i,this.u.uOpacity.value=.8-r*.15,!e)return;let a=performance.now(),o=Math.min(.1,(a-this.lastT)/1e3);this.lastT=a,a>=this.nextSort&&(this.nextSort=a+180,this.declutter(t,n,i));let s=Math.min(1,o*7),c=this.visAttr.array,l=!1;for(let e=0;e<this.vis.length;e++){let t=this.vis[e]+(this.want[e]-this.vis[e])*s,n=Math.abs(t-this.want[e])<.01?this.want[e]:t;n!==this.vis[e]&&(this.vis[e]=n,c[e*4]=c[e*4+1]=c[e*4+2]=c[e*4+3]=n,l=!0)}l&&(this.visAttr.needsUpdate=!0)}declutter(e,t,n){let r=t*e.aspect,i=this.v,a=[];for(let o=0;o<this.pts.length;o++){let s=this.pts[o];this.want[o]=0,i.set(s.x,s.y,s.z).applyMatrix4(e.matrixWorldInverse);let c=-i.z;if(c<25||c>6e3||(i.applyMatrix4(e.projectionMatrix),i.x<-1.1||i.x>1.1||i.y<-1.1||i.y>1.1))continue;let l=(i.x+1)/2*r,u=(1-i.y)/2*t,d=Math.min(Km,Math.max(Gm,n*Wm/c)),f=d*s.asp;a.push({i:o,d:c,x0:l-f/2-3,x1:l+f/2+3,y0:u-d-2,y1:u+2})}a.sort((e,t)=>e.d-t.d);let o=[];for(let e of a)if(!o.some(t=>e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0)&&(o.push(e),this.want[e.i]=1-Math.min(1,Math.max(0,(e.d-3200)/1800)),o.length>=60))break}},Jm=`
  attribute vec2 aPerp;
  attribute float aS;
  attribute float aSide;
  uniform float uPxAngle;
  uniform float uHalf;
  varying float vS;
  varying float vSide;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 wc = (modelMatrix * vec4(position, 1.0)).xyz;
    float d = distance(cameraPosition, wc);
    // stays a few pixels wide from the far side of the field
    float hw = max(uHalf, d * uPxAngle * 2.3);
    vec3 p = position + vec3(aPerp.x, 0.0, aPerp.y) * aSide * hw;
    vS = aS;
    vSide = aSide;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Ym=`
  uniform vec3 uColor;
  uniform float uStart;
  uniform float uHold;
  uniform float uEnd;
  uniform float uTime;
  uniform float uOpacity;
  varying float vS;
  varying float vSide;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vS < uStart) discard;
    float edge = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
    // pulses running along the route in the direction of travel
    float ph = fract((vS - uTime * 10.0) / 16.0);
    float pulse = smoothstep(0.0, 0.12, ph) * (1.0 - smoothstep(0.4, 0.55, ph));
    float a = (0.5 + 0.38 * pulse) * edge;
    // beyond a hold line it still needs a clearance: fainter
    if (vS > uHold) a *= 0.35;
    a *= smoothstep(uStart, uStart + 12.0, vS) * (1.0 - smoothstep(uEnd - 20.0, uEnd, vS));
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a * uOpacity);
  }
`,Xm=new q(.22,.84,1),Zm=new q(1,.42,.84),Qm=new Set([`taxiOut`,`holdCross`,`rollout`,`vacated`,`crossing`,`reqTaxiIn`,`taxiIn`]),$m=class e{frame;group=new Tn;views=new Map;static pxAngle={value:9e-4};constructor(e){this.frame=e,this.group.name=`taxiRoutes`}update(e,t,n,r){for(let e of this.views.values())e.seen=!1;if(t!==`off`)for(let i of e){if(!i.onGround||!i.path||!Qm.has(i.stage)||t===`selected`&&i!==n||i.path.length-i.ps<15)continue;let e=this.views.get(i);e&&e.path!==i.path&&(this.drop(i,e),e=void 0),e||(e=this.make(i,i.path),this.views.set(i,e)),e.seen=!0;let a=e.u;a.uStart.value=i.ps;let o=i.holds.find(e=>e.s>i.ps-1);a.uHold.value=o?o.s:1e9,a.uEnd.value=i.path.length,a.uTime.value=r,a.uOpacity.value=i===n?1:t===`all`&&n?.55:.85,a.uHalf.value=i===n?1.6:1.1}for(let[e,t]of this.views)t.seen||this.drop(e,t)}make(t,n){let r=[],i=[],a=[],o=[],s=[],c=[],l=[];for(let e=0;e<n.count-1;e++){let t=n.x[e],r=n.z[e],i=n.x[e+1],a=n.z[e+1],o=n.cum[e+1]-n.cum[e],s=Math.max(1,Math.ceil(o/10));for(let u=0;u<s;u++)c.push(t+(i-t)*u/s,r+(a-r)*u/s),l.push(n.cum[e]+o*u/s)}c.push(n.x[n.count-1],n.z[n.count-1]),l.push(n.length);let u=c.length/2;for(let e=0;e<u;e++){let t=c[2*e],n=c[2*e+1],s=Math.max(0,e-1),d=Math.min(u-1,e+1),f=c[2*d]-c[2*s],p=c[2*d+1]-c[2*s+1],m=Math.hypot(f,p)||1;f/=m,p/=m;let h=this.frame.y(t,n,op+.25);for(let s of[1,-1])r.push(t,h,n),i.push(-p,f),a.push(l[e]),o.push(s)}for(let e=0;e<u-1;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let d=new Dr;d.setAttribute(`position`,new J(r,3)),d.setAttribute(`aPerp`,new J(i,2)),d.setAttribute(`aS`,new J(a,1)),d.setAttribute(`aSide`,new J(o,1)),d.setIndex(s);let f={uColor:{value:(t.isDep?Xm:Zm).clone()},uStart:{value:0},uHold:{value:1e9},uEnd:{value:n.length},uTime:{value:0},uOpacity:{value:1},uHalf:{value:1.1},uPxAngle:e.pxAngle},p=new Y(d,new xo({uniforms:f,vertexShader:Jm,fragmentShader:Ym,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12}));return p.frustumCulled=!1,p.renderOrder=8,this.group.add(p),{mesh:p,path:n,u:f,seen:!0}}drop(e,t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.views.delete(e)}},eh=700,th=`
  attribute float aWing;     // 0 body, -1 / +1 wing tip side
  attribute vec3 aFlap;      // phase, rate (Hz), amplitude (rad)
  attribute vec3 aTint;
  uniform float uTime;
  varying vec3 vColor;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 p = position;
    if (aWing != 0.0) {
      // wing beats: rotate the wing about the body's long axis
      float a = sin(uTime * aFlap.y * 6.2832 + aFlap.x) * aFlap.z;
      float s = abs(p.x);
      p.y += s * sin(a);
      p.x = sign(p.x) * s * cos(a);
    }
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vColor = aTint;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,nh=`
  uniform vec3 uLight;
  varying vec3 vColor;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(vColor * uLight, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function rh(){let e=[0,.04,-.32,.06,0,0,0,-.03,.28,0,.04,-.32,0,-.03,.28,-.06,0,0,.04,0,-.08,.5,0,.06,.04,0,.1,-.04,0,-.08,-.04,0,.1,-.5,0,.06],t=[0,0,0,0,0,0,0,1,0,0,-1,0],n=new Dr;return n.setAttribute(`position`,new J(e,3)),n.setAttribute(`aWing`,new J(t,1)),n}var ih=class{frame;mesh;flap;tint;rnd=[];u={uTime:{value:0},uLight:{value:new q(1,1,1)}};m=new Xt;q=new Dt;e=new sn(0,0,0,`YXZ`);v=new G;sc=new G;col=new q;constructor(e){this.frame=e;let t=rh();this.flap=new ei(new Float32Array(eh*3),3),this.tint=new ei(new Float32Array(eh*3),3),t.setAttribute(`aFlap`,this.flap),t.setAttribute(`aTint`,this.tint);let n=new xo({uniforms:{...vo.clone(Q.fog),...this.u},vertexShader:th,fragmentShader:nh,fog:!0,side:2});n.uniforms.uTime=this.u.uTime,n.uniforms.uLight=this.u.uLight,this.mesh=new ci(t,n,eh),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.name=`birds`;for(let e=0;e<eh;e++)this.rnd.push({a:Math.random(),b:Math.random(),c:Math.random()})}update(e,t,n,r,i){this.u.uTime.value=t,this.u.uLight.value.copy(i);let a=0;for(let i of e){if(i.state===`gone`)continue;let e=_f[i.kind];this.col.setHex(e.color);let o=this.frame.y(i.x,i.z,0);for(let s=0;s<i.n&&a<eh;s++,a++){let c=this.rnd[(i.id*37+s)%eh],l,u,d,f,p=0,m=3.2+c.a*1.2,h=.75;if(i.state===`ground`){let e=c.a*Math.PI*2,n=Math.sqrt(c.b)*i.r;l=i.x+Math.cos(e)*n,d=i.z+Math.sin(e)*n,u=this.frame.y(l,d,.12+Math.max(0,Math.sin(t*1.3+c.c*40)-.92)*3),f=c.c*Math.PI*2+Math.sin(t*.2+c.a*9)*.6,h=Math.sin(t*1.3+c.c*40)>.92?.9:.05,m=6}else{let e=c.c<.5?1:-1,n=(.25+c.b*.15)*e,r=c.a*Math.PI*2+t*n,a=i.r*(.35+.65*c.b);l=i.x+Math.cos(r)*a,d=i.z+Math.sin(r)*a*.8,u=o+Math.max(2,i.alt+Math.sin(t*.7+c.c*20)*i.r*.12+(c.c-.5)*8),f=Math.atan2(-Math.sin(r)*e,Math.cos(r)*.8*e)+Math.PI/2,p=-.4*e,i.state===`scatter`&&(f=Math.atan2(i.vx,-i.vz)+(c.a-.5)*.6,m*=1.5,p=0)}let g=Math.hypot(l-n.x,u-n.y,d-n.z),_=Math.max(e.size,g*r*4.5);this.e.set(0,-f,p),this.q.setFromEuler(this.e),this.m.compose(this.v.set(l,u,d),this.q,this.sc.setScalar(_)),this.mesh.setMatrixAt(a,this.m),this.flap.setXYZ(a,c.a*6.28,m,h);let v=.85+c.b*.3;this.tint.setXYZ(a,this.col.r*v,this.col.g*v,this.col.b*v)}}this.mesh.count=a,this.mesh.instanceMatrix.needsUpdate=!0,this.flap.needsUpdate=!0,this.tint.needsUpdate=!0}};function ah(e,t,n,r,i,a,o){let s=new X(e,t,n);s.translate(r,i+t/2,a);let c=new q(o),l=s.attributes.position.count,u=new Float32Array(l*3);for(let e=0;e<l;e++)u.set([c.r,c.g,c.b],e*3);return s.setAttribute(`color`,new pr(u,3)),s}var oh=2500909,sh=1713715,ch=1381653,lh=0xeeeeea,uh={tug:()=>Ep([ah(1.5,.75,2.6,0,.3,0,lh),ah(1.3,.9,1,0,1.05,.45,sh),ah(1.4,.06,1.1,0,1.95,.45,lh),ah(1.6,.5,2,0,0,0,ch)]),cart:()=>Ep([ah(1.4,.25,2.6,0,.35,0,oh),ah(1.4,1.2,2.5,0,.6,0,lh),ah(1.45,.06,2.6,0,1.8,0,9212826),ah(1.5,.35,2,0,0,0,ch)]),belt:()=>Ep([ah(1.7,.7,4,0,.3,.6,lh),ah(1.1,.9,1,-.5,1,1.9,sh),ah(1.8,.45,3.4,0,0,.6,ch)]),fuel:()=>Ep([ah(2.3,1,2.2,0,.5,-2.6,lh),ah(2.2,.9,1.2,0,1.5,-2.9,sh),ah(2.4,1.6,5,0,.6,1,lh),ah(2.42,.18,5,0,1.1,1,0xd0342c),ah(2.5,.6,6.6,0,0,-.4,ch)]),cater:()=>Ep([ah(2.3,1,2.2,0,.5,-2.8,lh),ah(2.2,.9,1.1,0,1.5,-3.1,sh),ah(2.4,.4,5.6,0,.6,.4,oh),ah(2.5,.55,6.8,0,0,-.4,ch)]),gpu:()=>Ep([ah(1.2,1.1,2,0,.35,0,0x9aa1a8),ah(1.25,.35,1.6,0,0,0,ch)]),ops:()=>Ep([ah(1.95,.9,5.2,0,.45,0,0xf2f2ee),ah(1.9,.8,2.2,0,1.35,-.6,sh),ah(1.9,.12,2.3,0,2.15,-.6,0xf2f2ee),ah(1.5,.12,.3,0,2.27,-.6,0xffa000),ah(1.97,.2,5.2,0,.85,0,0xf2b800),ah(2,.5,4,0,0,0,ch)]),suv:()=>Ep([ah(2,1,5.3,0,.45,0,723982),ah(1.95,.75,3.4,0,1.45,.3,1316894),ah(2.05,.5,4,0,0,0,ch)]),limo:()=>Ep([ah(2.15,1.05,5.9,0,.45,0,658189),ah(2.05,.7,3,0,1.5,.4,1316894),ah(2.2,.5,4.6,0,0,0,ch)]),arff:()=>Ep([ah(3,2.2,10.5,0,.6,0,0xc8d62a),ah(2.9,1.2,2.6,0,2.8,-3.4,sh),ah(.6,.5,2,0,2.8,1,0xd0d0d0),ah(3.1,.7,8.4,0,0,0,ch)])};function dh(){return ah(.9,.18,7.6,0,0,-3.8,3356476)}function fh(){return Ep([ah(2.45,2.6,5,0,0,0,lh),ah(2.47,.3,5.02,0,1.6,0,3108275)])}var ph=[0xffffff,0xf3d33a,0xe9eef3,9417945,0xff9a3c];function mh(e){return[Math.sin(e),-Math.cos(e)]}var hh=class{sim;frame;group=new Tn;lights=new jp(!0);meshes=new Map;crews=[];extra=[];lightFree=[];m=new Xt;q=new Dt;e=new sn(0,0,0,`YXZ`);p=new G;one=new G(1,1,1);time=0;motorcade=[];arff=[];constructor(e,t,n){this.sim=e,this.frame=t,this.group.name=`groundVehicles`;let r=new Z({vertexColors:!0,roughness:.62,metalness:.15}),i={tug:0,cart:0,belt:0,fuel:0,cater:0,gpu:0,ops:8,suv:10,limo:3,arff:4};if(n.gse)for(let t of e.model.stands){if(t.kind!==`gate`)continue;let e=this.makeCrew(t);this.crews.push(e);for(let t of e.vehicles)i[t.kind]++}let a=(e,t,n)=>{let i=new ci(t,r,Math.max(1,n));i.count=0,i.frustumCulled=!1,i.castShadow=!1,i.instanceMatrix.setUsage(Be),this.meshes.set(e,i),this.group.add(i)};for(let e of Object.keys(uh))a(e,uh[e](),i[e]);a(`conveyor`,dh(),i.belt),a(`caterBox`,fh(),i.cater);for(let e=0;e<160;e++)this.lights.add(0,-1e5,0,[0,0,0],0,Op.wigwag,Math.random(),0),this.lightFree.push(e);this.lights.build(),this.group.add(this.lights.points),this.planMotorcade()}at(e,t,n,r){let i=e.nx,a=e.nz,o=a,s=-i;return{x:e.gx+i*t+o*n,z:e.gz+a*t+s*n,h:r}}veh(e,t,n,r){return{kind:e,tint:new q(r),pose:{...t},home:t,work:n,route:null,rs:0,state:`home`,tNext:0,lift:0,liftTo:0,liftH:0,follow:null,light:-1}}makeCrew(e){let t=Math.atan2(e.nx,-e.nz),n=t+Math.PI,r=Math.atan2(e.nz,e.nx),i=r+Math.PI,a=ph[e.id*7%ph.length],o=Math.min(e.maxSpan,65),s=o>50?6:4,c=o>50?64:o>30?38:30,l=n=>this.at(e,11,s/2+6+n*3.4,t),u=[],d=this.veh(`tug`,this.at(e,4,s/2+17,r),this.at(e,3.5+c*.22,s/2+9,n),a);u.push(d);for(let t=0;t<3;t++){let n=this.veh(`cart`,this.at(e,4,s/2+17-3.4*(t+1),r),null,0xdfe4ea);n.follow=t===0?d:u[u.length-1],u.push(n)}let f=this.veh(`belt`,l(0),this.at(e,3.5+c*.22,s/2+4.8,i),a);if(f.liftH=s*.55+.6,u.push(f),c>35){let t=this.veh(`belt`,l(1),this.at(e,3.5+c*.68,s/2+4.8,i),a);t.liftH=s*.55+.6,u.push(t)}u.push(this.veh(`fuel`,l(2),this.at(e,3.5+c*.47,s/2+o*.2,n),0xffffff));let p=this.veh(`cater`,l(3),this.at(e,3.5+c*.86,s/2+3.4,i),0xffffff);return p.liftH=s*.62+1.4,u.push(p),u.push(this.veh(`gpu`,this.at(e,1.8,s/2+2.2,t),this.at(e,4.2,3,n),0xffffff)),{st:e,vehicles:u,serving:-1,idleUntil:0}}planMotorcade(){let e=this.sim.vip;if(!e)return;let t=e.stand,n=Math.max(40,Math.min(t.maxSpan,70)),r=Math.atan2(t.nx,-t.nz);[`ops`,`suv`,`suv`,`limo`,`limo`,`suv`,`suv`,`suv`,`arff`].forEach((e,i)=>{let a=this.at(t,8+i*7.5,n/2+9,r),o=this.veh(e,a,null,0xffffff);this.motorcade.push(o)})}update(e,t,n,r,i){this.time+=t;let a=this.time,o=new Map;for(let e of this.sim.flights)e.stand&&e.onGround&&o.set(e.stand,e);for(let e of this.crews)this.stepCrew(e,o.get(e.st)??null,a,t);this.extra.length=0;for(let e of this.sim.wildlife.vehicles){let t=this.opsVeh(e.id);t.pose.x=e.x,t.pose.z=e.z,t.pose.h=e.hdg,this.extra.push(t)}this.stepArff(a),this.draw(n,r,i)}opsCache=new Map;opsVeh(e){let t=this.opsCache.get(e);return t||(t=this.veh(`ops`,{x:0,z:0,h:0},null,0xffffff),this.opsCache.set(e,t),this.opsCache.size>30&&this.opsCache.delete(this.opsCache.keys().next().value)),t}stepArff(e){let t=this.sim.flights.find(e=>e.emergency&&!e.isDep&&(e.stage===`inbound`||e.stage===`final`||e.stage===`rollout`||e.stage===`vacated`));if(!t||!t.rwyEnd){this.arff.length=0;return}if(this.arff.length)return;let n=t.rwyEnd,r=n.rwy;for(let e=0;e<3;e++){let t=600+e*260,i=r.width/2+95+e%2*12,a=n.thrX+n.ux*t-n.uz*i*1,o=n.thrZ+n.uz*t+n.ux*i*1;this.arff.push(this.veh(`arff`,{x:a,z:o,h:n.hdg+(e%2?.3:-.2)},null,0xffffff))}}stepCrew(e,t,n,r){let i=e.st,a=t&&(t.stage===`static`||t.stage===`parked`||t.stage===`reqClearance`||t.stage===`cleared`||t.stage===`arrived`)&&Math.hypot(t.nx-i.gx,t.nz-i.gz)<25,o=t&&(t.stage===`reqPush`||t.stage===`pushing`||t.stage===`startup`);if(a&&e.serving!==t.id&&n>=e.idleUntil){e.serving=t.id;let r=t.stage===`static`||t.stage===`parked`?-Math.random()*200:0;for(let t of e.vehicles){if(!t.work)continue;let e=5+Math.random()*70+r;t.tNext=n+e,e<0&&(t.state=`work`,Object.assign(t.pose,t.work),t.liftTo=1,t.lift=1,t.tNext=n+60+Math.random()*240+e*.5)}}if((!t||o||!a)&&e.serving!==-1){for(let t of e.vehicles)(t.state===`work`||t.state===`out`)&&this.drive(t,t.home,`back`);(!t||o)&&(e.serving=-1),e.idleUntil=n+30}for(let t of e.vehicles)t.follow||(e.serving!==-1&&t.work&&(t.state===`home`&&n>=t.tNext&&t.tNext>0?(this.drive(t,t.work,`out`),t.tNext=0):t.state===`work`&&n>=t.tNext&&(t.liftTo=0,t.lift<.05&&this.drive(t,t.home,`back`))),this.move(t,r,n));for(let t of e.vehicles){if(!t.follow)continue;let e=t.follow.kind===`tug`?3.4:3.2,[n,r]=mh(t.follow.pose.h),i=t.follow.pose.x-n*e,a=t.follow.pose.z-r*e,o=i-t.pose.x,s=a-t.pose.z;if(Math.hypot(o,s)>.01){t.pose.h=Math.atan2(t.follow.pose.x-t.pose.x,-(t.follow.pose.z-t.pose.z));let[n,r]=mh(t.pose.h);t.pose.x=t.follow.pose.x-n*e,t.pose.z=t.follow.pose.z-r*e}}e.serving!==-1&&t&&t.stage===`static`&&e.vehicles.every(e=>e.state===`home`&&e.tNext===0)&&(e.serving=-1,e.idleUntil=n+120+Math.random()*300)}drive(e,t,n){let r=e.pose,i=Math.hypot(t.x-r.x,t.z-r.z),a=Math.min(18,Math.max(3,i*.4)),[o,s]=mh(r.h),[c,l]=mh(t.h),u=r.x,d=r.z,f=r.x+o*a,p=r.z+s*a,m=t.x-c*a,h=t.z-l*a,g=t.x,_=t.z,v=[],y=[],b=[];for(let e=0;e<=24;e++){let t=e/24,n=1-t,r=n*n*n*u+3*n*n*t*f+3*n*t*t*m+t*t*t*g,i=n*n*n*d+3*n*n*t*p+3*n*t*t*h+t*t*t*_;b.push(e?b[e-1]+Math.hypot(r-v[e-1],i-y[e-1]):0),v.push(r),y.push(i)}e.route={x:v,z:y,s:b},e.rs=0,e.state=n,e.liftTo=0}move(e,t,n){e.lift+=Math.sign(e.liftTo-e.lift)*Math.min(Math.abs(e.liftTo-e.lift),t*.25);let r=e.route;if(!r||e.lift>.02&&e.state===`back`)return;let i=r.s[r.s.length-1],a=i-e.rs,o=Math.min(5.5,1+e.rs*.8,.6+a*.7);e.rs=Math.min(i,e.rs+o*t);let s=1;for(;s<r.s.length-1&&r.s[s]<e.rs;)s++;let c=(e.rs-r.s[s-1])/Math.max(1e-6,r.s[s]-r.s[s-1]);e.pose.x=r.x[s-1]+(r.x[s]-r.x[s-1])*c,e.pose.z=r.z[s-1]+(r.z[s]-r.z[s-1])*c;let l=r.x[s]-r.x[s-1],u=r.z[s]-r.z[s-1];l*l+u*u>1e-6&&(e.pose.h=Math.atan2(l,-u)),e.rs>=i-.01&&(e.route=null,e.state===`out`?(e.state=`work`,e.liftTo=+(e.liftH>0),e.tNext=n+90+Math.random()*220,e.work&&(e.pose.h=e.work.h)):(e.state=`home`,e.tNext=0,e.pose.h=e.home.h))}draw(e,t,n){let r=new Map,i=(e,t,n,i,a,o,s)=>{let c=this.meshes.get(e),l=r.get(e)??0;l>=c.instanceMatrix.count||(this.e.set(o,-a,0),this.q.setFromEuler(this.e),this.m.compose(this.p.set(t,n,i),this.q,this.one),c.setMatrixAt(l,this.m),s&&c.setColorAt(l,s),r.set(e,l+1))},a=[],o=(e,t,n,r,i,o)=>{let s=this.lightFree[a.length];s!==void 0&&(a.push(s),this.lights.setPos(s,e,t,n),this.lights.setColor(s,r[0],r[1],r[2]),this.lights.setSize(s,.5),this.lights.setDay(s,i===Op.wigwag?.5:.05))},s=(t,n)=>{for(let r of t){let{x:t,z:a,h:s}=r.pose,c=this.frame.y(t,a,op);i(r.kind,t,c,a,s,0,r.tint);let[l,u]=mh(s);if(r.kind===`belt`){let e=Math.atan2(r.lift*r.liftH,7.6);i(`conveyor`,t-l*3,c+1.15,a-u*3,s,e,null)}else r.kind===`cater`&&i(`caterBox`,t+l*.6,c+1+r.lift*r.liftH,a+u*.6,s,0,null);let d=!!r.route;r.kind===`ops`?o(t,c+2.4,a,[2.2,1.2,.1],Op.wigwag,0):r.kind===`suv`||r.kind===`limo`?(r===this.motorcade[1]||r===this.motorcade[6])&&o(t,c+1.6,a,[.4,.6,2.4],Op.wigwag,.5):r.kind===`arff`?o(t,c+3.6,a,[2.4,.2,.1],Op.wigwag,.25):d&&(e>.3||!n)&&o(t,c+2.1,a,[1.8,.9,.1],Op.wigwag,0)}};for(let e of this.crews)s(e.vehicles,!0);s(this.extra,!1),s(this.motorcade,!1),s(this.arff,!1);for(let[e,t]of this.meshes)t.count=r.get(e)??0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);for(let e=a.length;e<this.lightFree.length;e++){let t=this.lightFree[e];this.lights.setSize(t,0)}this.lights.commit(),this.lights.update(this.time,e,t,n)}},gh=new Float32Array(256).map((e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function _h(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^Math.imul(n+1,0x9e3779b1)|0;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),r^=r>>>16,(r>>>0)/4294967296}var vh=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function yh(e,t){if(!e)return null;try{let[,n]=Jf(t,t);return n.drawImage(e,0,0,t,t),n.getImageData(0,0,t,t).data}catch{return null}}function bh(e,t,n){let r=e.pos.length/3;for(let r=0;r<4;r++){let i=r/4*Math.PI*2+Math.PI/4,a=Math.cos(i),o=Math.sin(i);for(let r of[0,t])e.pos.push(a*n,r,o*n),e.nrm.push(a,0,o),e.part.push(1),e.ao.push(r>0?.55:.4)}for(let t=0;t<4;t++){let n=r+t*2,i=n+1,a=r+(t+1)%4*2,o=a+1;e.idx.push(n,o,a,n,i,o)}}function xh(){let e={pos:[],nrm:[],part:[],ao:[],idx:[]};bh(e,.34,.07);let t=(1+Math.sqrt(5))/2,n=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],i=e.pos.length/3,a=.38;for(let t=0;t<12;t++){let r=Math.hypot(n[t*3],n[t*3+1],n[t*3+2]),i=n[t*3]/r,o=n[t*3+1]/r,s=n[t*3+2]/r,c=.86+_h(t,7,3)*.24,l=o<-.4?o*.75:o;e.pos.push(i*c,.62+l*a*c,s*c);let u=new G(i,o/a,s).normalize();e.nrm.push(u.x,u.y,u.z),e.part.push(0),e.ao.push(.5+.5*(o+1)*.5)}for(let t of r)e.idx.push(i+t);return Ch(e)}function Sh(){let e={pos:[],nrm:[],part:[],ao:[],idx:[]};bh(e,.2,.06);let t=(t,n,r,i)=>{let a=e.pos.length/3,o=n-t;for(let n=0;n<6;n++){let a=n/6*Math.PI*2+t*9,s=r*(.9+_h(n,Math.round(t*100),5)*.2);e.pos.push(Math.cos(a)*s,t,Math.sin(a)*s);let c=new G(Math.cos(a)*o,s,Math.sin(a)*o).normalize();e.nrm.push(c.x,c.y,c.z),e.part.push(0),e.ao.push(i)}e.pos.push(0,n,0),e.nrm.push(0,1,0),e.part.push(0),e.ao.push(1);for(let t=0;t<6;t++)e.idx.push(a+t,a+6,a+(t+1)%6)};return t(.14,.8,1,.5),t(.46,1,.7,.72),Ch(e)}function Ch(e){let t=new Dr;return t.setAttribute(`position`,new J(e.pos,3)),t.setAttribute(`normal`,new J(e.nrm,3)),t.setAttribute(`aPart`,new J(e.part,1)),t.setAttribute(`aAO`,new J(e.ao,1)),t.setIndex(e.idx),t}var wh=`
  attribute float aPart;
  attribute float aAO;
  attribute vec3 aCol;
  varying vec3 vCol;
  varying vec3 vN;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    // normals through the inverse transpose of a yaw + scale instance matrix
    mat3 im = mat3(instanceMatrix);
    vec3 s2 = vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]));
    vN = normalize(im * (normal / s2));
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vCol = mix(aCol, vec3(0.05, 0.038, 0.028), aPart) * aAO;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Th=`
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform vec3 uHorizonColor;
  uniform float uNight;
  uniform float uWet;
  varying vec3 vCol;
  varying vec3 vN;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vN);
    float dist = length(cameraPosition - vWorld);
    // lit like the terrain: the photo colour is canopy seen at midday, so a
    // flat top keeps unit gain and the sides go brighter or darker
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    float flatL = max(uSunDir.y, 0.0) + 0.3;
    float shade = clamp((max(dot(N, uSunDir), 0.0) + 0.3) / flatL, 0.3, 1.8);
    float sky = 0.55 + 0.45 * N.y;
    // leafy break-up close in
    float leaf = mix(1.0, 0.76 + 0.48 * vn(vWorld.xz * 0.8 + vWorld.y * 0.9), 1.0 - smoothstep(500.0, 2000.0, dist));
    vec3 col = vCol * leaf * (shade * uSunColor * 0.92 * dayK + uAmbient * 0.3 * sky);
    col *= 1.0 - 0.15 * uWet;
    float lowSun = 1.0 - clamp(uSunDir.y * 6.0, 0.0, 1.0);
    float aer = smoothstep(1500.0, 28000.0, dist) * (0.3 + 0.2 * lowSun) * (1.0 - uNight * 0.85);
    col = mix(col, uHorizonColor * 0.85, aer);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Eh=class{group=new Tn;count;material;constructor(e,t,n,r,i,a){this.group.name=`trees`,this.material=new xo({uniforms:{...vo.clone(Q.fog),uSunDir:i.uniforms.uSunDir,uSunColor:i.uniforms.uSunColor,uAmbient:i.uniforms.uAmbient,uHorizonColor:i.uniforms.uHorizonColor,uNight:i.uniforms.uNight,uWet:i.uniforms.uWet},vertexShader:wh,fragmentShader:Th,fog:!0});let{broad:o,conifer:s}=e?this.plant(e,t,n,r,a):{broad:[],conifer:[]};this.count=o.length+s.length,o.length&&this.group.add(this.mesh(xh(),o,`trees_broadleaf`)),s.length&&this.group.add(this.mesh(Sh(),s,`trees_conifer`))}plant(e,t,n,r,i){let a=[],o=[],s=1024,c=yh(e.ortho,s);if(!c)return{broad:a,conifer:o};let l=yh(e.waterMask,s),u=e.half,{eye:d,dense:f}=i,p=new cp(u,4);for(let e of t.runways){let[t,n]=e.ends,r=Math.hypot(n.x-t.x,n.z-t.z)||1,i=(n.x-t.x)/r,a=(n.z-t.z)/r;p.fillCapsule(t.x,t.z,n.x,n.z,150);for(let[e,r]of[[n,1],[t,-1]])p.fillCapsule(e.x,e.z,e.x+i*r*600,e.z+a*r*600,190),p.fillCapsule(e.x+i*r*600,e.z+a*r*600,e.x+i*r*1500,e.z+a*r*1500,280)}for(let e of t.roads??[]){let t=[0,15,12,10,8,7][e.c]??7;for(let n=0;n+3<e.p.length;n+=2)p.fillCapsule(e.p[n],e.p[n+1],e.p[n+2],e.p[n+3],t)}for(let e of t.buildings)p.fillPolygon(e.hl?[e.p,...e.hl]:[e.p]);p.fillCapsule(d.x,d.z,d.x,d.z,90);let m=p.dilate(2),h=n.mask.dilate(15),g=n.mask.dilate(2),_=2048,v=new Float32Array(_);{let e=n.mask,t=e.n,r=e.cell;for(let n=0;n<t;n++){let i=-e.half+(n+.5)*r-d.z;for(let a=0;a<t;a++){if(!e.data[n*t+a])continue;let o=-e.half+(a+.5)*r-d.x,s=Math.hypot(o,i)+6,c=Math.floor((Math.atan2(o,-i)/(Math.PI*2)+1)%1*_);s>v[c]&&(v[c]=s)}}}let y=e=>(Math.floor(e/(Math.PI*2)*_)%_+_)%_,b=(e,t)=>{let n=(t*s+e)*4,r=c[n]/255,i=c[n+1]/255,a=c[n+2]/255,o=.299*r+.587*i+.114*a;return o>.15&&o<.47&&i-r>.045&&i-a>.035},x=f?17:21,S=f?.009:.013,C=f?3600:2700,w=u-700,T=u-30,E=Math.floor(2*T/x),D=[0,0,0];for(let e=0;e<E;e++)for(let t=0;t<E;t++){let n=-T+(t+.1+_h(t,e,1)*.8)*x,i=-T+(e+.1+_h(t,e,2)*.8)*x,f=n-d.x,p=i-d.z,E=Math.hypot(f,p);if(E>C||E<120)continue;let O=x+Math.max(0,E-400)*S,k=(x/O)**2*(1-vh(C*.78,C,E))*(1-vh(w,T,Math.max(Math.abs(n),Math.abs(i))));if(_h(t,e,3)>k||m.get(n,i)||h.get(n,i))continue;let A=Math.floor((n+u)/(2*u)*s),j=Math.floor((i+u)/(2*u)*s);if(A<1||j<1||A>=1023||j>=1023||l&&l[(j*s+A)*4]>100||!b(A,j))continue;let M=0;D[0]=D[1]=D[2]=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!b(A+t,j+e))continue;let n=((j+e)*s+A+t)*4;D[0]+=gh[c[n]],D[1]+=gh[c[n+1]],D[2]+=gh[c[n+2]],M++}if(M<5)continue;let N=.42*(1-vh(1400,2600,E)),P=_h(t,e,4)<N,F=P?14+_h(t,e,5)*12:11+_h(t,e,5)*12,I=P?F*(.17+_h(t,e,6)*.07):F*(.27+_h(t,e,6)*.12);I=Math.max(I,O*(P?.36:.56)*(.85+_h(t,e,7)*.3));let ee=r.y(n,i,0),L=Math.atan2(f,-p),te=(I+8)/E,ne=0;for(let e=y(L-te),t=y(L+te),n=0;n<_&&(ne=Math.max(ne,v[e]),e!==t);e=(e+1)%_,n++);if(ne>E){let e=ee+F,t=f/E,n=p/E;for(let i of[0,-.8,.8]){let a=-n*I*i,o=t*I*i;for(let t=E+8;t<ne;t+=10){let n=t/E,i=d.x+(f+a)*n,s=d.z+(p+o)*n;if(Math.abs(i)>T||Math.abs(s)>T)break;if(!g.get(i,s))continue;let c=r.y(i,s,1);e=Math.min(e,d.y+(c-d.y)*(E/t)-1);break}}if(F=e-ee,F<7)continue;I=Math.min(I,F*(P?.3:.5))}let re=1.12+(_h(t,e,8)-.5)*.36,ie=(_h(t,e,9)-.5)*.25,ae=1/M,R={x:n,y:ee-.4,z:i,h:F,r:I,yaw:_h(t,e,10)*Math.PI*2,col:P?[D[0]*ae*re*.8,D[1]*ae*re*.86,D[2]*ae*re*.9]:[D[0]*ae*re*(1+ie),D[1]*ae*re,D[2]*ae*re*(1-ie*.5)],d:E};(P?o:a).push(R)}let O=f?36e3:14e3,k=a.length+o.length,A=(e,t)=>e.d-t.d;return a.sort(A),o.sort(A),k>O&&(a.length=Math.round(a.length*O/k),o.length=Math.round(o.length*O/k)),{broad:a,conifer:o}}mesh(e,t,n){let r=t.length,i=new ci(e,this.material,r),a=new Float32Array(r*3),o=new Xt,s=new Dt,c=new G,l=new G,u=new G(0,1,0);return t.forEach((e,t)=>{s.setFromAxisAngle(u,e.yaw),o.compose(c.set(e.x,e.y,e.z),s,l.set(e.r,e.h,e.r)),i.setMatrixAt(t,o),a[t*3]=e.col[0],a[t*3+1]=e.col[1],a[t*3+2]=e.col[2]}),e.setAttribute(`aCol`,new ei(a,3)),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.name=n,i}dispose(){for(let e of this.group.children)e.geometry.dispose();this.material.dispose()}},Dh=class{cfg;bundle;model;pipe;env;terrain;frame;layout;airfield;buildings;traffic;cab;crew;look;tower;clockMs;consoleYaw;night=0;view={taxiPaths:`all`,gateLabels:!0,selected:null};rain=new Vm;gateLabels;routes;sim=null;birds=null;vehicles=null;trees=null;quality;fxCol=new q;sunLocal=new G;cabQuatInv=new Dt;elapsed=0;constructor(e,t,n,r,i,a){this.cfg=t,this.bundle=n,this.model=r;let o=n.osm;this.pipe=new cd(e,i.quality);let s=this.pipe;s.worldCam.near=6,s.worldCam.updateProjectionMatrix();let c=o.elevFt*.3048,l=o.tower??{x:t.towerFallback?.x??400,z:t.towerFallback?.z??0},u=/broken|overcast/i.test(t.sky)?.62:/scattered/i.test(t.sky)?.42:.24;this.env=new zf(s.world,s.cab,o.origin.lat,o.origin.lon,u),this.layout=new fp(o,r),this.terrain=new Gf(n.patches,this.env,{fieldElev:c,viewer:l,stride:s.settings.terrainStride,anisotropy:s.maxAnisotropy,sink:this.layout.sinkFn()}),s.world.add(this.terrain.group),this.frame=new qf(this.terrain.field,c,{x:l.x,z:l.z});let d=this.frame.y(l.x,l.z,0),f=d+t.towerHeightM;this.tower={x:l.x,z:l.z,floorY:f,groundY:d},this.airfield=new Gp(r,t,this.frame,this.layout,this.env,n.patches[0]),s.world.add(this.airfield.group);let p=window.innerHeight/(2*Math.tan(31*Math.PI/180));this.buildings=new Qp(o,this.frame,{tower:l,far:s.settings.buildingsFar,pixelScale:p*2.2}),s.world.add(this.buildings.group),i.quality!==`low`&&(this.trees=new Eh(n.patches[0],o,this.layout,this.frame,this.env,{eye:{x:l.x,y:f+Em,z:l.z},dense:i.quality===`high`||i.quality===`ultra`}),s.world.add(this.trees.group)),this.traffic=new bm(this.frame),s.world.add(this.traffic.group),this.quality=i.quality,this.gateLabels=new qm(r,this.frame),s.world.add(this.gateLabels.mesh),this.routes=new $m(this.frame),s.world.add(this.routes.group),s.world.add(this.rain.mesh),this.consoleYaw=this.computeConsoleYaw();let m=t.difficulty===`easy`?4.4:t.difficulty===`medium`?5.2:6;if(s.world.add($p(l.x,l.z,d,f,m*.62)),this.cab=new Om({apothem:m,sides:8}),this.cab.group.position.set(l.x,f,l.z),this.cab.group.rotation.y=-this.consoleYaw,this.cabQuatInv.copy(this.cab.group.quaternion).invert(),s.cab.add(this.cab.group),this.crew=new Fm(this.cab,t.crewCount,i.crewPositions),this.cab.group.add(this.crew.group),s.settings.shadows){let e=this.env.cabSun;e.castShadow=!0,e.shadow.mapSize.set(s.settings.shadowSize,s.settings.shadowSize);let t=e.shadow.camera;t.left=t.bottom=-9,t.right=t.top=9,t.near=1,t.far=60,e.shadow.bias=-4e-4,e.shadow.normalBias=.02}this.look=new Im(e,a),this.look.yaw=this.consoleYaw,this.look.consoleYaw=this.consoleYaw,this.cab.group.updateMatrixWorld(!0);let h=this.cab.playerSpot.clone().setY(Em);this.look.eye.copy(h).applyMatrix4(this.cab.group.matrixWorld);let g=this.cab.playerSpot.clone().add(new G(0,Em-.1,.12)).applyMatrix4(this.cab.group.matrixWorld),_=new G(0,wm+.12,-(this.cab.spec.apothem-.5)).applyMatrix4(this.cab.group.matrixWorld);this.look.setConsolePose(g,_,62),this.airfield.setEye(this.look.eye),this.clockMs=Rf(i.timeOfDay,o.origin.lat,o.origin.lon,t.utcOffset),window.addEventListener(`resize`,this.onResize)}onResize=()=>this.pipe.resize();attachSim(e){this.sim=e,this.birds=new ih(this.frame),this.pipe.world.add(this.birds.mesh),this.vehicles=new hh(e,this.frame,{gse:this.quality!==`low`}),this.pipe.world.add(this.vehicles.group),this.env.setWeather(e.weather.state)}computeConsoleYaw(){let e=this.bundle.osm.tower??{x:0,z:0},t=[...this.cfg.arrRunways,...this.cfg.depRunways].map(e=>this.model.ends.get(e)).filter(Boolean),n=0,r=0,i=0;for(let e of t)n+=e.rwy.cx,r+=e.rwy.cz,i++;return i?(n/=i,r/=i,Math.hypot(n-e.x,r-e.z)<300&&t[0]?t[0].hdg:Ed(n-e.x,r-e.z)):0}frameUpdate(e,t,n=e){this.elapsed+=e,this.clockMs+=n*1e3;let r=this.look,i=this.pipe;r.update(e),i.worldCam.position.copy(r.position),i.worldCam.quaternion.copy(r.quaternion),i.cabCam.position.copy(r.position),i.cabCam.quaternion.copy(r.quaternion),Math.abs(i.worldCam.fov-r.fov)>.01&&i.setFov(r.fov),i.cabVisible=!r.binoculars,i.worldCam.updateMatrixWorld();let a=this.sim;a&&this.env.setWeather(a.weather.state);let o=this.env.setTime(this.clockMs,r.position);this.night=o,this.env.cabSun.position.copy(this.cab.group.position).addScaledVector(this.env.sunDir,30),this.env.cabSun.target.position.copy(this.cab.group.position),this.cab.setNight(o),this.cab.setSun(this.sunLocal.copy(this.env.sunDir).applyQuaternion(this.cabQuatInv),o,this.elapsed<.5?0:e),i.exposure=this.env.palette.exposure,i.setBloom(.3+o*.14,o>.5?1.25:2),this.env.update(e);let s=i.renderer.domElement.height,c=2*Math.tan(i.worldCam.fov*Math.PI/360)/Math.max(1,s);if(Sp.pxAngle.value=c,$m.pxAngle.value=c,this.gateLabels.update(this.view.gateLabels,i.worldCam,s,o),this.routes.update(t,this.view.taxiPaths,this.view.selected,this.elapsed),a){let t=a.weather.state;this.fxCol.copy(this.env.palette.fog).multiplyScalar(1.15).addScalar(.05*o);let l=this.cfg.wind;this.rain.update(e,r.position,t.rain,this.fxCol,(l.dir+this.cfg.magVar)*Math.PI/180,l.kt),this.cab.setRain(t.rain,e,this.fxCol);let u=this.env.uniforms;this.fxCol.copy(u.uSunColor.value).multiplyScalar(.55).add(u.uAmbient.value).addScalar(.02),this.birds?.update(a.wildlife.flocks,this.elapsed,r.position,c,this.fxCol),this.vehicles?.update(e,n,o,i.worldCam,s)}this.airfield.update(this.elapsed,o,i.worldCam,s),this.buildings.update(this.elapsed,o,i.worldCam,s),this.traffic.sync(t,this.elapsed,o,i.worldCam,s,this.env.sunDir),this.crew.update(e,this.elapsed),i.render()}dispose(){window.removeEventListener(`resize`,this.onResize),this.look.dispose(),this.terrain.dispose(),this.trees?.dispose(),this.pipe.dispose()}},Oh={CD:`#b98cff`,GND:`#3ddc84`,TWR:`#5ad1ff`,DEP:`#8fa3b8`,APP:`#8fa3b8`,OFF:`#5d6b79`},kh={CD:`Clearance`,GND:`Ground`,TWR:`Local`};function Ah(e){let t=e.rwyEnd?.id??``;switch(e.stage){case`parked`:return`PROPOSED`;case`reqClearance`:return`IFR REQ`;case`cleared`:return`CLEARED`;case`reqPush`:return`PUSH REQ`;case`pushing`:return`PUSHING`;case`startup`:return`START`;case`reqTaxi`:return`TAXI REQ`;case`taxiOut`:return e.atcHold?`HOLDING`:`TAXI ${t}`;case`holdCross`:return`HOLD SHORT ${e.holdingFor??``}`;case`reqDeparture`:return`READY ${t}`;case`lineup`:return`LINE UP`;case`luaw`:return`LUAW ${t}`;case`takeoff`:return`ROLLING`;case`climb`:return e.handedOff?`DEPARTED`:`AIRBORNE`;case`inbound`:return`${(e.distThr/gd).toFixed(0)} NM`;case`final`:return e.clr.land?`CLRD ${t}`:`FINAL ${(e.distThr/gd).toFixed(1)}`;case`rollout`:return`ROLLOUT`;case`vacated`:return e.holdingFor?`HOLD SHORT ${e.holdingFor}`:`CLEAR`;case`crossing`:return`CROSSING`;case`reqTaxiIn`:return`TAXI REQ`;case`taxiIn`:return e.atcHold?`HOLDING`:e.stand?.kind===`gate`?`TO ${e.stand.ref}`:`TO RAMP`;case`arrived`:return`IN`;case`goAround`:return`GO AROUND`;default:return``}}function jh(e,t){return!!(t.req&&t.req.heard&&e.isPlayer(t.req.pos))}function Mh(e){return e<20?`#3ddc84`:e<45?`#ffb020`:`#ff5a5f`}function Nh(e){let t=e.type.wake===`SUPER`?`J`:e.type.wake===`HEAVY`?`H`:e.type.wake===`SMALL`?`S`:e.type.wake===`B757`?`B`:`M`;return`${e.type.icao}/${t}`}function Ph(e,t){let n=new Date(e+t*36e5);return`${String(n.getUTCHours()).padStart(2,`0`)}:${String(n.getUTCMinutes()).padStart(2,`0`)}`}function Fh(e){let t=new Date(e);return`${String(t.getUTCHours()).padStart(2,`0`)}${String(t.getUTCMinutes()).padStart(2,`0`)}Z`}function Ih(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var Lh=`"DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace`,Rh=`system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`,zh=class{W;H;canvas;g;texture;hits=[];constructor(e,t,n){this.W=e,this.H=t,this.canvas=document.createElement(`canvas`),this.canvas.width=e,this.canvas.height=t,this.g=this.canvas.getContext(`2d`),this.texture=new Ii(this.canvas),this.texture.colorSpace=Fe,this.texture.anisotropy=n}hitAt(e,t){let n=e*this.W,r=(1-t)*this.H,i=null,a=1/0;for(let e of this.hits)if(e.r!==void 0){let t=Math.hypot(n-e.x,r-e.y);t<e.r&&t<a&&(i=e,a=t)}else if(n>=e.x&&n<=e.x+e.w&&r>=e.y&&r<=e.y+e.h)return e.hit;return i?.hit??null}text(e,t,n,r,i,a=`left`){let o=this.g;o.font=i,o.fillStyle=r,o.textAlign=a,o.fillText(e,t,n)}button(e,t,n,r,i,a,o=!1){let s=this.g;s.fillStyle=o?`#2a4a63`:`#17222d`,s.strokeStyle=o?`#7fc8ff`:`#3a4b5b`,s.lineWidth=2,s.beginPath(),s.roundRect(t,n,r,i,6),s.fill(),s.stroke(),this.text(e,t+r/2,n+i/2+7,o?`#e9f6ff`:`#b8c7d6`,`600 20px ${Rh}`,`center`),this.hits.push({x:t,y:n,w:r,h:i,hit:{kind:`action`,action:a}})}},Bh=class{period;trailLen;last=-1e9;pos=new Map;constructor(e,t){this.period=e,this.trailLen=t}sample(e,t,n){if(e-this.last<this.period)return;this.last=e;let r=new Set;for(let e of t){if(!n(e))continue;r.add(e.id);let t=this.pos.get(e.id);t?(t.trail.unshift({x:t.x,z:t.z}),t.trail.length>this.trailLen&&(t.trail.length=this.trailLen),t.x=e.x,t.z=e.z,t.alt=e.alt,t.gs=e.gs,t.hdg=e.hdg):this.pos.set(e.id,{x:e.x,z:e.z,alt:e.alt,gs:e.gs,hdg:e.hdg,trail:[]})}for(let e of[...this.pos.keys()])r.has(e)||this.pos.delete(e)}},Vh=class extends zh{world;sim;rangeNm=15;tracks=new Bh(1,6);ox;oz;water=[];constructor(e,t,n){super(1024,776,n),this.world=e,this.sim=t;let r=t.model.runways;this.ox=r.reduce((e,t)=>e+t.cx,0)/Math.max(1,r.length),this.oz=r.reduce((e,t)=>e+t.cz,0)/Math.max(1,r.length);for(let t of[`mid`,`near`]){let n=e.bundle.patches.find(e=>e.name===t);if(n?.waterMask){let e=Uh(n,[10,26,40]);e&&this.water.push({img:e,half:n.half})}}this.world.cfg.difficulty===`hard`&&(this.rangeNm=20)}sx(e){return this.W/2+(e-this.ox)*this.k}sy(e){return this.H/2+14+(e-this.oz)*this.k}get k(){return(this.H/2-24)/(this.rangeNm*gd)}draw(e,t){let n=this.g,{W:r,H:i}=this,a=this.sim,o=this.world.cfg,s=this.k;this.hits=[],this.tracks.sample(a.time,a.flights,e=>Hh(e)),n.fillStyle=`#020403`,n.fillRect(0,0,r,i),n.globalAlpha=.9;for(let e of this.water){let t=2*e.half*s;n.drawImage(e.img,this.sx(-e.half),this.sy(-e.half),t,t)}n.globalAlpha=1;let c=this.sx(this.ox),l=this.sy(this.oz);n.strokeStyle=`rgba(70,95,80,0.55)`,n.lineWidth=1;for(let e=5;e<=this.rangeNm+5;e+=5)n.beginPath(),n.arc(c,l,e*gd*s,0,Math.PI*2),n.stroke();let u=this.rangeNm*gd*s;n.strokeStyle=`rgba(110,140,120,0.6)`;for(let e=0;e<360;e+=10){let t=e*Math.PI/180,r=e%30==0?14:7;n.beginPath(),n.moveTo(c+Math.sin(t)*u,l-Math.cos(t)*u),n.lineTo(c+Math.sin(t)*(u-r),l-Math.cos(t)*(u-r)),n.stroke(),e%30==0&&this.text(String(e).padStart(3,`0`),c+Math.sin(t)*(u-30),l-Math.cos(t)*(u-30)+6,`rgba(120,150,130,0.75)`,`15px ${Lh}`,`center`)}for(let e of a.arrEnds){let t=-e.ux,r=-e.uz;n.strokeStyle=`rgba(150,170,160,0.55)`,n.setLineDash([10,8]),n.beginPath(),n.moveTo(this.sx(e.thrX),this.sy(e.thrZ)),n.lineTo(this.sx(e.thrX+t*12*gd),this.sy(e.thrZ+r*12*gd)),n.stroke(),n.setLineDash([]);for(let i=1;i<=12;i++){let a=e.thrX+t*i*gd,o=e.thrZ+r*i*gd,c=i%5==0?9:4;n.beginPath(),n.moveTo(this.sx(a-r*c/s),this.sy(o+t*c/s)),n.lineTo(this.sx(a+r*c/s),this.sy(o-t*c/s)),n.stroke()}}n.strokeStyle=`#c9d2da`,n.lineCap=`butt`;for(let e of a.model.runways)n.lineWidth=Math.max(3,e.width*s),n.beginPath(),n.moveTo(this.sx(e.a.x),this.sy(e.a.z)),n.lineTo(this.sx(e.b.x),this.sy(e.b.z)),n.stroke();for(let e of o.gates){let t=e.bearing*Math.PI/180,r=Math.min(e.distNm,this.rangeNm-1)*gd,i=this.ox+Math.sin(t)*r,a=this.oz-Math.cos(t)*r,o=this.sx(i),s=this.sy(a);n.strokeStyle=`rgba(160,180,200,0.7)`,n.lineWidth=1.5,n.beginPath(),n.moveTo(o,s-7),n.lineTo(o+6,s+5),n.lineTo(o-6,s+5),n.closePath(),n.stroke(),this.text(e.name,o+9,s+5,`rgba(160,180,200,0.75)`,`14px ${Lh}`)}let d=Math.floor(e*2.5)%2==0,f=Math.floor(e/2)%2==0;for(let e of a.flights){let o=this.tracks.pos.get(e.id);if(!o)continue;let s=this.sx(o.x),c=this.sy(o.z);if(s<-40||s>r+40||c<-40||c>i+40)continue;let l=e===t,u=jh(a,e),p=e.isDep?`#7fe3ff`:`#e8f2e8`;a.isPlayer(`TWR`)&&e.freq===`TWR`||(p=e.isDep?`#5fb7d4`:`#6fdc8c`),e.vip&&(p=`#ffd700`),e.emergency&&(p=d?`#ff5a5f`:`#ff9a9a`),u&&d&&(p=`#ffb020`),l&&(p=`#ffd36b`),o.trail.forEach((e,t)=>{n.fillStyle=`rgba(70,130,210,${.75-t*.11})`,n.beginPath(),n.arc(this.sx(e.x),this.sy(e.z),2.6,0,Math.PI*2),n.fill()}),n.fillStyle=p,n.beginPath(),n.arc(s,c,l?6:4.5,0,Math.PI*2),n.fill(),l&&(n.strokeStyle=p,n.lineWidth=2,n.beginPath(),n.arc(s,c,13,0,Math.PI*2),n.stroke());let m=s>r-190,h=s+(m?-26:26),g=c-26;n.strokeStyle=p,n.lineWidth=1.5,n.beginPath(),n.moveTo(s+(m?-5:5),c-5),n.lineTo(h,g),n.stroke();let _=Math.max(0,Math.round((o.alt/_d+this.world.bundle.osm.elevFt)/100)),v=Math.round(o.gs/vd/10),y=e.cs+(e.type.wake===`HEAVY`||e.type.wake===`SUPER`?` H`:``),b=f?`${String(_).padStart(3,`0`)} ${String(v).padStart(2,`0`)}`:`${e.type.icao} ${e.rwyEnd?.id??``}`,x=m?`right`:`left`,S=h+(m?-4:4);this.text(y,S,g-4,p,`bold 19px ${Lh}`,x),this.text(b,S,g+17,p,`19px ${Lh}`,x),this.hits.push({x:s,y:c,w:0,h:0,r:34,hit:{kind:`flight`,flight:e}}),this.hits.push({x:m?S-120:S,y:g-22,w:120,h:44,hit:{kind:`flight`,flight:e}})}let p=this.world.bundle.osm;this.text(`${Fh(this.world.clockMs)}  ${o.altimeter.toFixed(2)}`,18,32,`#d9e3ea`,`bold 22px ${Lh}`),this.text(`ATIS ${this.sim.atis}   ${String(o.wind.dir).padStart(3,`0`)}/${String(o.wind.kt).padStart(2,`0`)}${o.wind.gust?`G`+o.wind.gust:``}`,18,60,`#9fb2c2`,`20px ${Lh}`);let m=this.sim.wildlife.atisNote();this.text(`${this.sim.weather.metar()}${m?`  ${m}`:``}`,18,86,m?`#ffb020`:`#8aa0b3`,`18px ${Lh}`),this.text(`${p.icao} TDW`,18,i-18,`#5d7184`,`18px ${Lh}`),this.text(`RNG ${this.rangeNm}`,r-168,34,`#d9e3ea`,`bold 22px ${Lh}`,`right`),this.button(`−`,r-150,10,60,40,`rng-`),this.button(`+`,r-80,10,60,40,`rng+`),this.texture.needsUpdate=!0}act(e){let t=[5,10,15,20,30,40],n=t.indexOf(this.rangeNm);e===`rng-`&&(this.rangeNm=t[Math.max(0,n-1)]),e===`rng+`&&(this.rangeNm=t[Math.min(t.length-1,n+1)])}};function Hh(e){return e.stage===`gone`||e.stage===`static`?!1:!e.onGround||e.stage===`takeoff`&&e.gs>20.57776}function Uh(e,t){let n=e.waterMask;if(!n)return null;let r=1024,i=document.createElement(`canvas`);i.width=i.height=r;let a=i.getContext(`2d`);a.drawImage(n,0,0,r,r);let o=a.getImageData(0,0,r,r),s=new Uint8Array(r*r);for(let e=0;e<r*r;e++)s[e]=+(o.data[e*4]>127);let c=2*e.half/r,l=Math.max(24,Math.round(4e5/(c*c))),u=new Uint8Array(r*r),d=new Int32Array(r*r),f=[];for(let e=0;e<r*r;e++){if(!s[e]||u[e])continue;let t=0;for(f.length=0,d[t++]=e,u[e]=1;t;){let e=d[--t];f.push(e);let n=e%r;n>0&&s[e-1]&&!u[e-1]&&(u[e-1]=1,d[t++]=e-1),n<1023&&s[e+1]&&!u[e+1]&&(u[e+1]=1,d[t++]=e+1),e>=r&&s[e-r]&&!u[e-r]&&(u[e-r]=1,d[t++]=e-r),e<r*r-r&&s[e+r]&&!u[e+r]&&(u[e+r]=1,d[t++]=e+r)}if(f.length<l)for(let e of f)s[e]=0}for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=e*r+n,a=s[i],c=n>0&&s[i-1]!==a||n<1023&&s[i+1]!==a||e>0&&s[i-r]!==a||e<1023&&s[i+r]!==a,l=i*4;c?(o.data[l]=70,o.data[l+1]=110,o.data[l+2]=140,o.data[l+3]=200):(o.data[l]=t[0],o.data[l+1]=t[1],o.data[l+2]=t[2],o.data[l+3]=a?120:0)}return a.putImageData(o,0,0),i}var Wh={climb:0,takeoff:1,luaw:2,lineup:3,reqDeparture:4,holdCross:5,taxiOut:6,reqTaxi:7,startup:8,pushing:9,reqPush:10,cleared:11,reqClearance:12,parked:13},Gh={goAround:0,final:1,inbound:2,rollout:3,vacated:4,crossing:5,reqTaxiIn:6,taxiIn:7,arrived:8},Kh=class extends zh{sim;constructor(e,t){super(1024,720,t),this.sim=e}lists(){let e=this.sim,t=e.flights.filter(t=>t.isDep&&t.stage in Wh&&!(t.stage===`climb`&&t.handedOff)&&!(t.stage===`parked`&&t.tReady-e.time>900)),n=e.flights.filter(t=>!t.isDep&&t.stage in Gh&&!(t.stage===`arrived`&&e.time-t.tStage>30)),r=(t,n)=>jh(e,t)?-100+(t.req?.t0??0)/1e6:n[t.stage];return t.sort((e,t)=>r(e,Wh)-r(t,Wh)||e.tReady-t.tReady),n.sort((e,t)=>r(e,Gh)-r(t,Gh)||e.distThr-t.distThr),{deps:t,arrs:n}}draw(e,t){let n=this.g,{W:r,H:i}=this;this.hits=[],n.fillStyle=`#1b2026`,n.fillRect(0,0,r,i);let{deps:a,arrs:o}=this.lists(),s=this.sim.upcoming(),c=(r-36)/2,l=Math.floor(e*2.5)%2==0,u=(e,r,a,o,s=[])=>{n.fillStyle=`#262d35`,n.fillRect(a,8,c,42),this.text(`${e}`,a+12,37,`#dfe7ee`,`bold 22px ${Rh}`),this.text(String(r.length+s.length),a+c-12,37,`#8fa3b8`,`bold 22px ${Rh}`,`right`);let u=Math.floor((i-58-8)/66);r.slice(0,u).forEach((e,n)=>{let r=58+n*66;this.strip(e,a,r,c,60,o,e===t,l)}),s.slice(0,Math.max(0,u-r.length)).forEach((e,t)=>this.pendingStrip(e,a,58+(r.length+t)*66,c,60));let d=r.length+s.length;d>u&&this.text(`+${d-u} more`,a+c/2,i-6,`#8fa3b8`,`16px ${Rh}`,`center`)};u(`DEPARTURES`,a,12,!0),u(`ARRIVALS`,o,24+c,!1,s),this.texture.needsUpdate=!0}pendingStrip(e,t,n,r,i){let a=this.g;a.fillStyle=`#b9ad8a`,a.beginPath(),a.roundRect(t,n,r,i,4),a.fill(),a.fillStyle=Oh.APP??`#5d6b79`,a.fillRect(t,n,9,i);let o=`#2a2f35`;this.text(e.callsign?.cs??``,t+18,n+26,o,`bold 23px ${Lh}`),this.text(Nh(e),t+18,n+50,`#4a525b`,`17px ${Lh}`),this.text(`${e.end.id}  ${e.origin??``}`,t+168,n+26,o,`bold 18px ${Lh}`);let s=Math.max(0,Math.round((e.tThr-this.sim.time)/60)),c=t+r-150-8;a.fillStyle=`rgba(17,22,27,0.1)`,a.beginPath(),a.roundRect(c,n+8,150,i-16,4),a.fill(),this.text(`ETA ${s} MIN`,c+75,n+30,o,`bold 16px ${Rh}`,`center`),this.text(`APP`,c+75,n+48,`#4a525b`,`14px ${Lh}`,`center`)}strip(e,t,n,r,i,a,o,s){let c=this.g,l=this.sim,u=jh(l,e),d=!(e.stage===`parked`||e.stage===`cleared`&&!u);c.fillStyle=a?d?`#d3e3f7`:`#a9b8c9`:d?`#f6e7bd`:`#cdbf97`,c.beginPath(),c.roundRect(t,n,r,i,4),c.fill(),c.fillStyle=Oh[e.freq]??`#5d6b79`,c.fillRect(t,n,9,i);let f=`#11161b`;if(this.text(e.cs,t+18,n+26,f,`bold 23px ${Lh}`),this.text(Nh(e),t+18,n+50,`#39434d`,`17px ${Lh}`),e.vip||e.emergency){let r=e.vip?`VIP`:`EMERG`;c.font=`17px ${Lh}`;let i=t+18+c.measureText(Nh(e)).width+8;c.font=`bold 13px ${Rh}`;let a=c.measureText(r).width+12;c.fillStyle=e.vip?`#b8860b`:`#d23b3b`,c.beginPath(),c.roundRect(i,n+36,a,19,4),c.fill(),this.text(r,i+a/2,n+50,`#fff`,`bold 13px ${Rh}`,`center`)}let p=e.rwyEnd?.id??``,m=e.stand?e.stand.kind===`gate`?e.stand.ref:`RAMP`:``;a?(this.text(`${p}  ${e.sid?qh(e.sid.name):``}`,t+168,n+26,f,`bold 18px ${Lh}`),this.text(`${e.other}  ${m}  ${e.squawk}`,t+168,n+50,`#39434d`,`16px ${Lh}`)):(this.text(`${p}  ${e.other}`,t+168,n+26,f,`bold 18px ${Lh}`),this.text(`${m}  ${e.squawk}`,t+168,n+50,`#39434d`,`16px ${Lh}`));let h=u?e.req.label.toUpperCase():Ah(e),g=t+r-150-8;if(c.fillStyle=u?s?`#ffb020`:`#ffd27a`:e.stage===`goAround`?`#ff5a5f`:`rgba(17,22,27,0.1)`,c.beginPath(),c.roundRect(g,n+8,150,i-16,4),c.fill(),this.text(Jh(h,13),g+75,n+30,f,`bold 16px ${Rh}`,`center`),u){let t=Math.max(0,l.time-e.req.t0);this.text(`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,`0`)}`,g+75,n+48,`#2b2f33`,`14px ${Lh}`,`center`)}else this.text(e.freq===`OFF`?``:e.freq,g+75,n+48,`#3d4852`,`14px ${Lh}`,`center`);o&&(c.strokeStyle=`#f2b134`,c.lineWidth=5,c.beginPath(),c.roundRect(t+1,n+1,r-2,i-2,4),c.stroke()),this.hits.push({x:t,y:n,w:r,h:i,hit:{kind:`flight`,flight:e}})}};function qh(e){return e===`radar vectors`?`RV`:e.replace(/\s+(one|two|three|four|five|six|seven|eight|nine)$/i,e=>` `+{one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9}[e.trim().toLowerCase()]).toUpperCase().slice(0,10)}function Jh(e,t){return e.length>t?e.slice(0,t-1)+`…`:e}var Yh=class extends zh{world;sim;base;tracks=new Bh(.5,0);ca;sa;s=1;ox=0;oy=0;top=52;constructor(e,t,n){super(1024,720,n),this.world=e,this.sim=t;let r=e.consoleYaw;this.ca=Math.cos(r),this.sa=Math.sin(r),this.fit(),this.base=document.createElement(`canvas`),this.base.width=this.W,this.base.height=this.H,this.drawBase()}rx(e,t){return this.ca*e+this.sa*t}ry(e,t){return-this.sa*e+this.ca*t}px(e,t){return[this.ox+this.rx(e,t)*this.s,this.oy+this.ry(e,t)*this.s]}fit(){let e=this.sim.model,t=1/0,n=-1/0,r=1/0,i=-1/0,a=(e,a)=>{let o=this.rx(e,a),s=this.ry(e,a);t=Math.min(t,o),n=Math.max(n,o),r=Math.min(r,s),i=Math.max(i,s)};for(let t of e.runways)a(t.a.x,t.a.z),a(t.b.x,t.b.z);for(let t of e.nodes)a(t.x,t.z);let o=this.world.tower;a(o.x,o.z);let s=this.W-52,c=this.H-this.top-52;this.s=Math.min(s/(n-t),c/(i-r)),this.ox=26+(s-(n-t)*this.s)/2-t*this.s,this.oy=this.top+26+(c-(i-r)*this.s)/2-r*this.s}drawBase(){let e=this.base.getContext(`2d`),{W:t,H:n}=this,r=this.sim.model;e.fillStyle=`#0c1015`,e.fillRect(0,0,t,n);let i=t=>{e.beginPath();for(let n=0;n<t.length;n+=2){let[r,i]=this.px(t[n],t[n+1]);n===0?e.moveTo(r,i):e.lineTo(r,i)}e.closePath()};e.fillStyle=`#1a222b`;for(let t of this.world.layout.aprons)i(t.rings[0]),e.fill();e.fillStyle=`#2c3845`;for(let t of this.world.bundle.osm.buildings)(t.k===`terminal`||t.k===`hangar`)&&(i(t.p),e.fill());e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`#283139`;for(let t of r.edges){if(t.kind===`runway`||t.kind===`stopway`)continue;let n=r.nodes[t.a],i=r.nodes[t.b];e.lineWidth=Math.max(2,(t.kind===`stand`?10:t.kind===`taxilane`?16:22)*this.s);let[a,o]=this.px(n.x,n.z),[s,c]=this.px(i.x,i.z);e.beginPath(),e.moveTo(a,o),e.lineTo(s,c),e.stroke()}for(let t of r.runways){let n=t.width/2,r=-t.uz*n,a=t.ux*n;i([t.a.x+r,t.a.z+a,t.b.x+r,t.b.z+a,t.b.x-r,t.b.z-a,t.a.x-r,t.a.z-a]),e.fillStyle=`#4a545e`,e.fill(),e.strokeStyle=`#78848f`,e.lineWidth=1.5,e.stroke(),e.strokeStyle=`rgba(230,235,240,0.5)`,e.setLineDash([8,8]),e.lineWidth=1;let[o,s]=this.px(t.a.x,t.a.z),[c,l]=this.px(t.b.x,t.b.z);e.beginPath(),e.moveTo(o,s),e.lineTo(c,l),e.stroke(),e.setLineDash([])}e.strokeStyle=`#d6b23a`,e.lineWidth=2;for(let t of r.nodes){if(!t.hold)continue;let n=this.holdDir(t.id);if(!n)continue;let[r,i]=this.px(t.x,t.z),a=-n[1],o=n[0];e.beginPath(),e.moveTo(r+a*6,i+o*6),e.lineTo(r-a*6,i-o*6),e.stroke()}for(let t of r.runways)for(let n of[t.a,t.b]){let[t,r]=this.px(n.x-n.ux*60,n.z-n.uz*60);e.font=`bold 20px ${Lh}`,e.fillStyle=`#e6edf3`,e.textAlign=`center`,e.fillText(n.id,t,r+7)}let[a,o]=this.px(this.world.tower.x,this.world.tower.z);e.fillStyle=`#f2b134`,e.beginPath(),e.arc(a,o,6,0,Math.PI*2),e.fill(),e.font=`bold 15px ${Rh}`,e.fillText(`TWR`,a,o+24)}holdDir(e){let t=this.sim.model,n=t.nodes[e],r=t.edges[n.edges[0]];if(!r)return null;let i=t.nodes[r.a===e?r.b:r.a],[a,o]=this.px(n.x,n.z),[s,c]=this.px(i.x,i.z),l=Math.hypot(s-a,c-o)||1;return[(s-a)/l,(c-o)/l]}draw(e,t){let n=this.g,{W:r}=this,i=this.sim,a=this.world.cfg;this.hits=[],this.tracks.sample(i.time,i.flights,e=>e.stage!==`gone`&&(e.onGround||e.alt<274.32)),n.drawImage(this.base,0,0);let o=Math.floor(e*2.5)%2==0;for(let[e]of i.wildlife.closures){if(!i.wildlife.closed(e))continue;for(let t of[e.a,e.b]){let[e,r]=this.px(t.x+t.ux*120,t.z+t.uz*120);n.strokeStyle=o?`#ff4d4d`:`#b83232`,n.lineWidth=4,n.beginPath(),n.moveTo(e-11,r-11),n.lineTo(e+11,r+11),n.moveTo(e+11,r-11),n.lineTo(e-11,r+11),n.stroke()}let[t,r]=this.px(e.cx,e.cz);this.text(`${e.ref} CLOSED`,t,r-10,`#ff6b6b`,`bold 16px ${Lh}`,`center`)}for(let e of i.wildlife.hazards()){let[t,r]=this.px(e.x,e.z);n.strokeStyle=`#ffb020`,n.lineWidth=2,n.setLineDash([5,4]),n.beginPath(),n.arc(t,r,Math.max(12,e.r*this.s*1.4),0,Math.PI*2),n.stroke(),n.setLineDash([]),this.text(`BIRDS`,t,r+5,`#ffb020`,`bold 14px ${Lh}`,`center`)}for(let e of i.wildlife.vehicles){let[t,r]=this.px(e.x,e.z);n.fillStyle=o?`#ffcc33`:`#d99a00`,n.fillRect(t-5,r-5,10,10),this.text(e.kind===`sweep`?`SWEEP`:`OPS`,t+9,r-7,`#ffcc33`,`bold 13px ${Lh}`)}for(let e of i.flights){if(!e.holdingFor||e.stage===`static`)continue;let[t,r]=this.px(e.nx,e.nz);n.strokeStyle=`#ff4d4d`,n.lineWidth=3;let i=this.scrHdg(e.hdg),a=Math.cos(i),o=Math.sin(i);n.beginPath(),n.moveTo(t+a*9+o*6,r+o*9-a*6),n.lineTo(t-a*9+o*6,r-o*9-a*6),n.stroke()}for(let e of i.flights){let a=this.tracks.pos.get(e.id);if(!a)continue;let[s,c]=this.px(a.x,a.z);if(s<-30||s>r+30||c<this.top-10||c>this.H+30)continue;let l=e===t,u=jh(i,e),d=e.stage===`static`||e.stage===`parked`||e.stage===`arrived`||e.stage===`cleared`&&!u,f=d?`#59636e`:e.isDep?`#7fe3ff`:`#ffe27a`;if(e.vip&&(f=`#ffd700`),e.emergency&&!d&&(f=o?`#ff5a5f`:`#ff9a9a`),u&&o&&(f=`#ffb020`),l&&(f=`#ffd36b`),this.plane(s,c,this.scrHdg(a.hdg),Math.max(d?7:11,e.type.length*this.s),Math.max(d?6:10,e.type.span*this.s),f),l&&(n.strokeStyle=f,n.lineWidth=2,n.beginPath(),n.arc(s,c,16,0,Math.PI*2),n.stroke()),!d||l||u){let t=s>r-170,n=c<this.top+50,i=s+(t?-14:14),a=c+(n?26:-14),o=t?`right`:`left`;this.text(e.cs,i,a,f,`bold 17px ${Lh}`,o),this.text(Jh(u?e.req.label.toUpperCase():Ah(e),14),i,a+18,f===`#59636e`?`#7d8893`:f,`15px ${Lh}`,o)}this.hits.push({x:s,y:c,w:0,h:0,r:30,hit:{kind:`flight`,flight:e}})}n.fillStyle=`#161d25`,n.fillRect(0,0,r,this.top-6);let s=this.world.bundle.osm,c=`ARR ${a.arrRunways.join(` `)}   DEP ${a.depRunways.join(` `)}`;this.text(`${s.icao}  ATIS ${this.sim.atis}   WIND ${String(a.wind.dir).padStart(3,`0`)}/${String(a.wind.kt).padStart(2,`0`)}${a.wind.gust?`G`+a.wind.gust:``}   A${Math.round(a.altimeter*100)}   ${c}`,14,31,`#dfe7ee`,`bold 19px ${Lh}`),this.text(`${Ph(this.world.clockMs,a.utcOffset)}L  ${Fh(this.world.clockMs)}`,r-14,31,`#9fb2c2`,`bold 19px ${Lh}`,`right`),this.texture.needsUpdate=!0}scrHdg(e){return e-this.world.consoleYaw}plane(e,t,n,r,i,a){let o=this.g;o.save(),o.translate(e,t),o.rotate(n),o.fillStyle=a,o.beginPath(),o.moveTo(0,-r/2),o.lineTo(r*.07,-r*.1),o.lineTo(i/2,r*.06),o.lineTo(i/2,r*.14),o.lineTo(r*.07,r*.08),o.lineTo(r*.05,r*.36),o.lineTo(i*.18,r*.47),o.lineTo(i*.18,r*.52),o.lineTo(0,r*.48),o.lineTo(-i*.18,r*.52),o.lineTo(-i*.18,r*.47),o.lineTo(-r*.05,r*.36),o.lineTo(-r*.07,r*.08),o.lineTo(-i/2,r*.14),o.lineTo(-i/2,r*.06),o.lineTo(-r*.07,-r*.1),o.closePath(),o.fill(),o.restore()}},Xh=class{world;sim;radar;strips;surface;acc={radar:0,strips:0,info:0};mats=[];constructor(e,t){this.world=e,this.sim=t;let n=e.pipe.maxAnisotropy;this.radar=new Vh(e,t,n),this.strips=new Kh(t,n),this.surface=new Yh(e,t,n);let r=e.cab,i=(e,t)=>{let n=e.material;n.map?.dispose(),n.map=t,n.needsUpdate=!0,this.mats.push(n)};i(r.screens.radar,this.radar.texture),i(r.screens.strips,this.strips.texture),i(r.screens.info,this.surface.texture),r.ambientScreens.forEach((e,t)=>i(e,t%3==0?this.strips.texture:t%3==1?this.radar.texture:this.surface.texture));let a=performance.now()/1e3;this.radar.draw(a,null),this.strips.draw(a,null),this.surface.draw(a,null)}update(e,t,n,r){let i=performance.now()/1e3,a=t?.12:.6;for(let t of[`radar`,`strips`,`info`])if(this.acc[t]+=e,!(this.acc[t]<a)){this.acc[t]=0,t===`radar`?this.radar.draw(i,r):t===`strips`?this.strips.draw(i,r):this.surface.draw(i,r);break}let o=1-n*.35;for(let e of this.mats)e.color.setScalar(o)}refresh(e){let t=performance.now()/1e3;this.radar.draw(t,e),this.strips.draw(t,e),this.surface.draw(t,e)}meshes(){let e=this.world.cab.screens;return[e.radar,e.strips,e.info]}nameOf(e){let t=this.world.cab.screens;return e===t.radar?`radar`:e===t.strips?`strips`:e===t.info?`info`:null}hit(e,t){let n=(e===`radar`?this.radar:e===`strips`?this.strips:this.surface).hitAt(t.x,t.y);return n?.kind===`action`&&e===`radar`&&(this.radar.act(n.action),this.radar.draw(performance.now()/1e3,this.sim.selected)),n}},Zh={crown:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 5 7l4.5 4.5L12 5l2.5 6.5L19 7l2 11z" fill="currentColor"/><rect x="3" y="19" width="18" height="2.2" rx="1" fill="currentColor"/></svg>`,pause:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>`,voiceOn:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,voiceOff:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,binoculars:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="15" r="4" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17" cy="15" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 11 7 5h3v6M19 11l-2-6h-3v6M10 13h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`,console:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,window:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 6 6h12l3 12z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M12 6v12M4.5 12h15" stroke="currentColor" stroke-width="1.6"/></svg>`,eye:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>`,strips:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="3" y="10" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="3" y="16" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>`,radar:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M12 12 18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="15" r="1.5" fill="currentColor"/></svg>`,surface:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 21 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M6 21V11h6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 4l2 3-3 1z" fill="currentColor"/></svg>`,tag:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.6" fill="currentColor"/></svg>`,close:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,warn:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20z" fill="currentColor"/><path d="M12 9v5M12 16.5v.5" stroke="#111" stroke-width="2.2" stroke-linecap="round"/></svg>`,bird:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9c3-1 6 0 8.5 3C12 9 15 6.5 22 7c-4.5 1.6-7.4 4.6-8.6 9.5h-2.6C9.6 12.6 6.6 10 2 9z" fill="currentColor"/></svg>`,stop:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8z" fill="currentColor"/><path d="M7.5 12h9" stroke="#111" stroke-width="2.6" stroke-linecap="round"/></svg>`,closed:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="20" rx="1" fill="currentColor" opacity=".45"/><path d="m5 7 14 10M19 7 5 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,gyro:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="4" width="7" height="13" rx="1.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M11 14.5h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.5 9.5a8.5 8.5 0 0 0 3 9M19.5 9.5a8.5 8.5 0 0 1-3 9" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="m5.6 19.4 2-.9-.5-2.1M18.4 19.4l-2-.9.5-2.1" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`},Qh=class{sim;cfg;cb;el;q=e=>this.el.querySelector(e);chipsEl;cardEl;transcriptEl;toastsEl;tagsEl;chipEls=new Map;opsEl;opsEls=new Map;moreEl=null;cardSig=``;cardFlight=null;cardStatus=null;cardSubs=new Map;armed=null;tick=0;tagPool=[];v=new G;lastScore=0;opsTick=1;constructor(e,t,n,r){this.sim=t,this.cfg=n,this.cb=r;let i=document.createElement(`div`);i.className=`hud`;let a=[`CD`,`GND`,`TWR`].map(e=>`<i class="pos${t.isPlayer(e)?` mine`:``}" style="--c:${Oh[e]}" title="${kh[e]} ${t.isPlayer(e)?`(you)`:`(crew)`}">${e===`TWR`?`LC`:e}</i>`).join(``);i.innerHTML=`
      <div class="binos"></div>
      <div class="tags"></div>
      <header class="top">
        <div class="brand">
          <span class="crown">${Zh.crown}</span>
          <span class="apt"><b>${Ih(n.iata)}</b><span class="facility">${Ih(n.facility)} Tower</span></span>
          <span class="posbar">${a}</span>
        </div>
        <div class="shift">
          <span class="clock">--:--</span>
          <span class="bar"><i></i></span>
          <span class="left"></span>
        </div>
        <div class="ctrls">
          <span class="score" title="Score">${Zh.crown}<b>0</b></span>
          <button class="btn speed" title="Simulation speed">1×</button>
          <button class="btn voice" title="Radio voices">${Zh.voiceOn}</button>
          <button class="btn pause" title="Pause">${Zh.pause}</button>
        </div>
      </header>
      <div class="chips" aria-live="polite"><div class="ops"></div></div>
      <div class="side">
        <button class="btn big view" title="Look at the console">${Zh.console}<span>Console</span></button>
        <button class="btn big zoom free-only" title="Binoculars">${Zh.binoculars}<span>1×</span></button>
        <button class="btn big labels free-only" title="Aircraft labels">${Zh.tag}<span>Tags</span></button>
        <button class="btn big gyro free-only hidden" title="Gyro look: turn your phone to look around">${Zh.gyro}<span>Gyro</span></button>
        <button class="btn big scr cab-only" data-scr="strips" title="Flight strips">${Zh.strips}<span>Strips</span></button>
        <button class="btn big scr cab-only" data-scr="radar" title="Radar">${Zh.radar}<span>Radar</span></button>
        <button class="btn big scr cab-only" data-scr="info" title="Surface map">${Zh.surface}<span>Surface</span></button>
      </div>
      <div class="bottom">
        <div class="transcript"></div>
        <div class="card hidden"></div>
      </div>
      <div class="toasts"></div>
    `,e.appendChild(i),this.el=i,this.chipsEl=this.q(`.chips`),this.opsEl=this.q(`.ops`),this.cardEl=this.q(`.card`),this.transcriptEl=this.q(`.transcript`),this.toastsEl=this.q(`.toasts`),this.tagsEl=this.q(`.tags`);let o=(e,t)=>this.q(e).addEventListener(`click`,e=>{e.stopPropagation(),r.tap(),t()});o(`.pause`,()=>r.pause()),o(`.voice`,()=>r.toggleVoice()),o(`.speed`,()=>{let e=Number(this.q(`.speed`).dataset.speed??1);r.setSpeed(e>=4?1:e*2)}),o(`.view`,()=>r.toggleConsole()),o(`.zoom`,()=>r.cycleZoom()),o(`.labels`,()=>r.toggleLabels()),o(`.gyro`,()=>r.toggleGyro()),this.el.querySelectorAll(`.scr`).forEach(e=>e.addEventListener(`click`,t=>{t.stopPropagation(),r.tap(),r.openScreen(e.dataset.scr)})),this.chipsEl.addEventListener(`click`,e=>{let t=e.target.closest(`.chip`);if(!t)return;if(e.stopPropagation(),r.tap(),t.dataset.flock){let e=this.sim.wildlife.hazards().find(e=>e.id===Number(t.dataset.flock));if(!e)return;if(!e.dispatched&&this.canDispatch()&&this.sim.wildlife.dispatch(e,!0)){this.opsTick=1;return}r.lookAtSpot(e.x,e.z,e.alt);return}let n=this.sim.flights.find(e=>e.id===Number(t.dataset.id));n&&(this.sim.selected===n?r.look(n):r.select(n))}),this.cardEl.addEventListener(`click`,e=>{let t=e.target,n=this.cardFlight;if(!n)return;e.stopPropagation();let i=t.closest(`button`);if(!i)return;if(i.classList.contains(`close`)){r.tap(),r.select(null);return}if(i.classList.contains(`look`)){r.tap(),r.look(n);return}let a=i.dataset.cmd;if(!a)return;let o=this.sim.commands(n).find(e=>e.id===a);o&&(o.warn&&!(this.armed&&this.armed.id===a&&performance.now()<this.armed.until)?(this.armed={id:a,until:performance.now()+3500},r.tap(),this.cardSig=``):(this.armed=null,r.issue(n,a)&&(this.cardSig=``)))});for(let e of[`.top`,`.chips`,`.side`,`.card`])this.q(e).addEventListener(`pointerdown`,e=>e.stopPropagation())}update(e,t){this.tick+=e;let n=this.sim;if(this.tick>.25){this.tick=0,this.q(`.clock`).textContent=`${Ph(t.clockMs,this.cfg.utcOffset)}`;let e=Math.max(0,n.shiftEnd-n.time);this.q(`.left`).textContent=`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)} left`,this.q(`.bar i`).style.width=`${Math.min(100,n.time/n.shiftEnd*100).toFixed(1)}%`,this.updateChipTimers()}let r=Math.round(n.score.points);r!==this.lastScore&&(this.lastScore=r,this.q(`.score b`).textContent=r.toLocaleString(`en-US`));let i=this.q(`.speed`);i.dataset.speed!==String(t.speed)&&(i.dataset.speed=String(t.speed),i.textContent=`${t.speed}×`,i.classList.toggle(`on`,t.speed>1));let a=this.q(`.voice`);a.dataset.on!==String(t.voice)&&(a.dataset.on=String(t.voice),a.innerHTML=t.voice?Zh.voiceOn:Zh.voiceOff);let o=this.q(`.view`),s=t.mode!==`free`;o.dataset.mode!==String(s)&&(o.dataset.mode=String(s),o.innerHTML=s?`${Zh.window}<span>Windows</span>`:`${Zh.console}<span>Console</span>`);let c=this.q(`.zoom`),l=`${Math.abs(t.zoom-Math.round(t.zoom))<.05?Math.round(t.zoom):t.zoom.toFixed(1)}×`;c.dataset.z!==l&&(c.dataset.z=l,c.innerHTML=`${Zh.binoculars}<span>${l}</span>`,c.classList.toggle(`on`,t.zoom>1.01)),this.q(`.labels`).classList.toggle(`on`,t.labels);let u=this.q(`.gyro`);u.classList.toggle(`hidden`,t.gyro===null),u.classList.toggle(`on`,t.gyro===`on`),u.classList.toggle(`pending`,t.gyro===`pending`),this.el.classList.toggle(`incab`,s),this.el.classList.toggle(`zoomed`,t.binoculars),this.el.classList.toggle(`focus`,t.mode===`focus`),this.opsTick+=e,this.opsTick>.25&&(this.opsTick=0,this.updateOps()),this.updateChips(t.selected),this.updateCard(t.selected),this.updateTags(t)}canDispatch(){return this.sim.isPlayer(`TWR`)||this.sim.isPlayer(`GND`)}updateOps(){let e=this.sim,t=e.time,n=e=>{let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},r=[],i=e.vip;if(i){let e=i.brief(),a=e.tLand-t;if(i.stage===`stopped`)r.push({key:`vip-stop`,cls:`flag stop`,icon:Zh.stop,title:`Ground stop`,sub:`Until ${e.cs} is clear of ${e.runway}`,right:a>0?n(a):`LDG`});else if((i.stage===`scheduled`||i.stage===`warned`)&&a<900){let o=i.stage===`warned`?`Ground stop in ${n(e.tStop-t)}`:`Lands ${e.runway} · ${e.tel}`;r.push({key:`vip`,cls:`flag vip`,icon:Zh.crown,title:`VIP · ${e.cs}`,sub:o,right:n(a)})}}for(let[i]of e.wildlife.closures){let a=e.wildlife.closed(i);a&&r.push({key:`rwy-${i.ref}`,cls:`flag closed`,icon:Zh.closed,title:`RWY ${i.ref} closed`,sub:a.sweep?`Ops sweeping the runway`:a.why,right:n(a.until-t)})}for(let i of e.wildlife.hazards()){let a=_f[i.kind],o=e.wildlife.vehicles.find(e=>e.flock===i),s=i.state===`scatter`?`Moving off`:o?.state===`hazing`?`Patrol moving them on`:i.dispatched?`Patrol on the way`:this.canDispatch()?`Tap to send the patrol`:`Crew is calling ops`,[c,...l]=i.short.split(` `),u=a.word.replace(/^Canada /,``);r.push({key:`bird-${i.id}`,cls:`chip bird${!i.dispatched&&this.canDispatch()&&i.state!==`scatter`?` act`:``}`,icon:Zh.bird,title:`${u[0].toUpperCase()}${u.slice(1)} · ${c}`,sub:`${l.join(` `)[0]?.toUpperCase()??``}${l.join(` `).slice(1)} · ${s[0].toLowerCase()}${s.slice(1)}`,right:n(t-i.t0),flock:i.id})}let a=new Set(r.map(e=>e.key));for(let[e,t]of this.opsEls)a.has(e)||(t.remove(),this.opsEls.delete(e));let o=null;for(let e of r){let t=this.opsEls.get(e.key);t||(t=document.createElement(e.flock===void 0?`div`:`button`),t.innerHTML=`<i class="ico">${e.icon}</i><span class="who"><b></b><small></small></span><span class="t"></span>`,e.flock!==void 0&&(t.dataset.flock=String(e.flock)),this.opsEls.set(e.key,t)),t.className!==e.cls&&(t.className=e.cls);let n=t.querySelector(`b`),r=t.querySelector(`small`),i=t.querySelector(`.t`);n.textContent!==e.title&&(n.textContent=e.title),r.textContent!==e.sub&&(r.textContent=e.sub),i.textContent!==e.right&&(i.textContent=e.right);let a=o?o.nextElementSibling:this.opsEl.firstElementChild;a!==t&&this.opsEl.insertBefore(t,a),o=t}}updateChips(e){let t=this.sim.requests(),n=window.innerHeight,r=window.innerWidth<=480?4:n<430?3:n<560?4:7,i=t.slice(0,Math.max(2,r-Math.min(2,this.opsEl.childElementCount))),a=new Set(i.map(e=>e.id));for(let[e,t]of this.chipEls)a.has(e)||(t.remove(),this.chipEls.delete(e));let o=null;for(let t of i){let n=t.req,r=this.chipEls.get(t.id);r||(r=document.createElement(`button`),r.className=`chip`,r.dataset.id=String(t.id),r.innerHTML=`<i class="pos"></i><span class="who"><b></b><small></small></span><span class="wait"></span>`,this.chipEls.set(t.id,r));let i=`${n.pos}|${n.label}|${n.t0}`;r.dataset.key!==i&&(r.dataset.key=i,r.style.setProperty(`--c`,Oh[n.pos]),r.querySelector(`.pos`).textContent=n.pos===`TWR`?`LC`:n.pos,r.querySelector(`b`).textContent=t.cs,r.querySelector(`small`).textContent=n.label,r.querySelector(`.wait`).dataset.t0=String(n.t0)),r.classList.toggle(`sel`,t===e);let a=o?o.nextElementSibling:this.opsEl.nextElementSibling;a!==r&&this.chipsEl.insertBefore(r,a),o=r}let s=t.length-i.length;s>0?(this.moreEl||(this.moreEl=document.createElement(`div`),this.moreEl.className=`more`),this.moreEl.textContent=`+${s} more calling`,(this.moreEl.parentElement!==this.chipsEl||this.moreEl.nextElementSibling)&&this.chipsEl.appendChild(this.moreEl)):this.moreEl?.parentElement&&this.moreEl.remove(),this.updateChipTimers()}updateChipTimers(){let e=this.sim.time;this.chipsEl.querySelectorAll(`.wait`).forEach(t=>{let n=Math.max(0,e-Number(t.dataset.t0)),r=`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,`0`)}`;t.textContent!==r&&(t.textContent=r),t.style.color=Mh(n)})}updateCard(e){if(!e){this.cardFlight&&(this.cardFlight=null,this.cardEl.classList.add(`hidden`),this.cardSig=``);return}let t=this.sim.commands(e),n=this.armed&&performance.now()<this.armed.until?this.armed.id:``,r=Ah(e),i=t.filter(e=>this.sim.isPlayer(e.pos)),a=!e.onGround&&e.stage!==`climb`?` · ${(e.distThr/gd).toFixed(1)} NM`:``,o=`${e.id}|${e.stage}|${e.freq}|${e.emergency?`E`:``}|${n}|${e.stand?.ref??``}|${e.rwyEnd?.id??``}|${t.map(e=>`${e.id}:${e.pos}:${e.label}:${+!!e.primary}${+!!e.danger}${+!!e.warn}`).join(`,`)}`;if(o!==this.cardSig){this.cardSig=o,this.cardFlight=e,this.cardEl.classList.remove(`hidden`);let r=e.stand?e.stand.kind===`gate`?`Gate ${e.stand.ref}`:`Ramp`:``,a=e.rwyEnd?`RWY ${e.rwyEnd.id}`:``,s=(e.isDep?[Ih(e.other),r,a]:[`from ${Ih(e.other)}`,a,r]).filter(Boolean).join(` · `),c=t.length&&!i.length?t[0].pos:null;this.cardEl.innerHTML=`
        <div class="head">
          <div class="id">
            <b>${Ih(e.cs)}</b>
            ${e.vip?`<span class="badge vip">VIP</span>`:``}${e.emergency?`<span class="badge emer">EMERGENCY</span>`:``}
            <span class="tw">${Nh(e)}</span>
            <span class="freq" style="--c:${Oh[e.freq]??`#5d6b79`}">${e.freq===`TWR`?`LC`:e.freq}</span>
          </div>
          <div class="route">${e.isDep?`Departure`:`Arrival`} · ${s}</div>
          <div class="status"></div>
          <button class="btn look" title="Look at it">${Zh.eye}</button>
          <button class="btn close" title="Deselect">${Zh.close}</button>
        </div>
        <div class="cmds">
          ${i.map(e=>this.cmdButton(e,n===e.id)).join(``)}
          ${c?`<div class="crewnote">${kh[c]??c} is worked by your crew</div>`:``}
          ${t.length?``:`<div class="crewnote">${jh(this.sim,e)?``:`Nothing to issue right now`}</div>`}
        </div>`,this.cardStatus=this.cardEl.querySelector(`.status`),this.cardSubs.clear(),this.cardEl.querySelectorAll(`.cmd`).forEach(e=>this.cardSubs.set(e.dataset.cmd,e.querySelector(`small`)))}let s=`${Ih(r)}${a}${e.airline?` · <span class="tel">“${Ih(e.tel.text)}”</span>`:``}`;this.cardStatus&&this.cardStatus.dataset.v!==s&&(this.cardStatus.dataset.v=s,this.cardStatus.innerHTML=s);for(let e of i){let t=this.cardSubs.get(e.id);if(!t)continue;let r=this.cmdSub(e,n===e.id);t.dataset.v!==r&&(t.dataset.v=r,t.innerHTML=r)}}cmdSub(e,t){return t?`Tap again to confirm`:e.warn?`${Zh.warn}${Ih(e.warn)}`:Ih(e.sub??``)}cmdButton(e,t){return`<button class="${[`cmd`,e.primary?`primary`:``,e.danger?`danger`:``,e.warn?`warn`:``,t?`armed`:``].join(` `)}" data-cmd="${e.id}" style="--c:${Oh[e.pos]}"><b>${Ih(e.label)}</b><small></small></button>`}updateTags(e){let t=e.mode===`free`,n=[];if(t){let t=e.camera,r=window.innerWidth,i=window.innerHeight;for(let a of this.sim.flights){let o=a===e.selected;if(!o&&!e.labels||!o&&(a.stage===`static`||a.stage===`parked`||a.stage===`gone`||a.stage===`arrived`&&!jh(this.sim,a))||!e.anchor(a,this.v))continue;let s=this.v.distanceTo(t.position),c=this.v.project(t);if(c.z>1||c.x<-1.05||c.x>1.05||c.y<-1.05||c.y>1.05)continue;let l=!!jh(this.sim,a);n.push({f:a,x:(c.x+1)/2*r,y:(1-c.y)/2*i,pri:(o?0:l?1e6:2e6)+s,sel:o,wants:l})}}n.sort((e,t)=>e.pri-t.pri);let r=[],i=0;for(let e of n){let t=-1;for(let n of[0,30,60]){let i=e.y-n;if(!r.some(t=>Math.abs(t.x-e.x)<112&&Math.abs(t.y-i)<29)){t=n;break}}if(t<0){if(!e.sel&&!e.wants)continue;t=0}r.push({x:e.x,y:e.y-t});let n=e.f,a=this.tagPool[i]??this.newTag();i++;let o=`${n.cs}|${e.sel}|${e.wants}|${Ah(n)}|${n.emergency}`;if(a.dataset.k!==o&&(a.dataset.k=o,a.className=`tag${e.sel?` sel`:``}${e.wants?` wants`:``}${n.isDep?` dep`:` arr`}${n.vip?` vip`:``}${n.emergency?` emer`:``}`,a.innerHTML=`<b>${Ih(n.cs)}</b><small>${Ih(Ah(n))}</small>`),a.dataset.id=String(n.id),a.style.setProperty(`--lead`,`${t}px`),a.style.transform=`translate(${e.x}px, ${e.y-t}px)`,a.style.display=``,i>=48)break}for(let e=i;e<this.tagPool.length;e++)this.tagPool[e].style.display=`none`}newTag(){let e=document.createElement(`div`);return e.className=`tag`,e.addEventListener(`click`,t=>{t.stopPropagation();let n=this.sim.flights.find(t=>t.id===Number(e.dataset.id));n&&(this.cb.tap(),this.cb.select(n))}),e.addEventListener(`pointerdown`,e=>e.stopPropagation()),this.tagsEl.appendChild(e),this.tagPool.push(e),e}event(e){e.type===`radio`?this.radioLine(e):e.type===`alert`?this.toast(e.level,e.text):e.type===`score`&&Math.abs(e.delta)>=1&&this.scorePop(e.delta,e.reason)}radioLine(e){if(!(e.who!==`crew`&&e.pos!==`OFF`&&e.pos!==`APP`&&e.pos!==`DEP`&&this.sim.isPlayer(e.pos)))return;let t=document.createElement(`div`),n=e.who===`crew`?`Cab`:e.who===`atc`?e.player?`AIR KING`:`${e.pos} (crew)`:e.flight?.cs??`Pilot`;t.className=`line ${e.who}${e.player?` you`:``}`;let r=e.pos===`TWR`?`LC`:e.pos;for(t.innerHTML=`${e.pos===`OFF`?``:`<i class="pos" style="--c:${Oh[e.pos]??`#5d6b79`}">${r}</i>`}<b>${Ih(n)}</b> ${Ih(e.text)}`,this.transcriptEl.appendChild(t);this.transcriptEl.children.length>4;)this.transcriptEl.firstElementChild.remove();setTimeout(()=>t.classList.add(`old`),14e3)}toast(e,t){let n=document.createElement(`div`);for(n.className=`toast ${e}`,n.innerHTML=`${e===`bad`||e===`warn`?Zh.warn:``}<span>${Ih(t)}</span>`,this.toastsEl.appendChild(n);this.toastsEl.children.length>3;)this.toastsEl.firstElementChild.remove();setTimeout(()=>{n.classList.add(`out`),setTimeout(()=>n.remove(),500)},e===`bad`?6e3:4e3)}scorePop(e,t){let n=document.createElement(`div`);n.className=`pop ${e>0?`plus`:`minus`}`,n.textContent=`${e>0?`+`:``}${Math.round(e)} ${t}`,this.q(`.ctrls`).appendChild(n),setTimeout(()=>n.remove(),2200)}dispose(){this.el.remove()}},$h=class{sfx;enabled=!0;speed=1;queue=[];speaking=!1;voices=[];synth=`speechSynthesis`in window?window.speechSynthesis:null;watchdog=0;constructor(e){if(this.sfx=e,this.synth){let e=()=>{let e=this.synth.getVoices(),t=e.filter(e=>/^en[-_]/i.test(e.lang));t.sort((e,t)=>Number(t.localService)-Number(e.localService)),this.voices=t.length?t:e};e(),this.synth.addEventListener?.(`voiceschanged`,e)}}get available(){return!!this.synth}say(e,t,n){this.sfx.squelch(t===`atc`?.7:1),!this.enabled||!this.synth||this.speed>2.01||(this.queue.length>=2&&this.queue.splice(0,this.queue.length-1),this.queue.push({text:e,who:t,voice:n}),this.pump())}hush(){this.queue.length=0,this.synth?.cancel(),this.speaking=!1}update(e){this.speaking&&(this.watchdog+=e,this.watchdog>12&&(this.speaking=!1,this.synth?.cancel(),this.pump()))}pump(){if(this.speaking||!this.queue.length||!this.synth)return;let e=this.queue.shift(),t=new SpeechSynthesisUtterance(e.text),n=this.voices,r=1.12,i=1;e.who===`atc`?(n.length&&(t.voice=n[0]),r=1.08,i=.92):e.who===`crew`?(n.length&&(t.voice=n[Math.min(n.length-1,1)]),r=1.05,i=1.05):(n.length&&(t.voice=n[(e.voice*3+1)%n.length]),r=1.1+e.voice*37%7*.035,i=.82+e.voice*53%9*.05),t.rate=r,t.pitch=i,t.volume=.95,this.speaking=!0,this.watchdog=0;let a=()=>{this.speaking&&(this.speaking=!1,this.sfx.squelchTail(),this.pump())};t.onend=a,t.onerror=a,this.synth.speak(t)}},eg=class{ctx=null;master=null;jetGain=null;whineGain=null;noise=null;muted=!1;unlock(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.createGain();n.gain.value=this.muted?0:.9,n.connect(t.destination),this.master=n;let r=t.sampleRate*2,i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=Math.random()*2-1;this.noise=i;let o=t.createBuffer(1,r,t.sampleRate),s=o.getChannelData(0),c=0;for(let e=0;e<r;e++)c=(c+.02*(Math.random()*2-1))/1.02,s[e]=c*3.5;let l=e=>{let n=t.createBufferSource();return n.buffer=e,n.loop=!0,n.start(),n},u=l(o),d=t.createBiquadFilter();d.type=`lowpass`,d.frequency.value=320;let f=t.createGain();f.gain.value=.05,u.connect(d).connect(f).connect(n);let p=l(o),m=t.createBiquadFilter();m.type=`lowpass`,m.frequency.value=140,this.jetGain=t.createGain(),this.jetGain.gain.value=0,p.connect(m).connect(this.jetGain).connect(n);let h=l(i),g=t.createBiquadFilter();g.type=`bandpass`,g.frequency.value=2400,g.Q.value=9,this.whineGain=t.createGain(),this.whineGain.gain.value=0,h.connect(g).connect(this.whineGain).connect(n)}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}setJets(e){if(!this.ctx||!this.jetGain||!this.whineGain)return;let t=this.ctx.currentTime;this.jetGain.gain.setTargetAtTime(Math.min(1,e)*.5,t,.6),this.whineGain.gain.setTargetAtTime(Math.min(1,e)*.018,t,.6)}squelch(e=1){if(!this.ctx||!this.master||!this.noise)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noise;let i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1800,i.Q.value=.8;let a=t.createGain();a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.06*e,n+.01),a.gain.exponentialRampToValueAtTime(5e-4,n+.12),r.connect(i).connect(a).connect(this.master),r.start(n,Math.random()),r.stop(n+.14)}squelchTail(){if(!this.ctx||!this.master||!this.noise)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=900;let i=e.createGain();i.gain.setValueAtTime(.05,t),i.gain.exponentialRampToValueAtTime(5e-4,t+.22),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()),n.stop(t+.24)}blip(e=`tap`){if(!this.ctx||!this.master)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator(),i=t.createGain();r.type=e===`bad`?`square`:`sine`;let a=e===`tap`?1320:e===`good`?880:e===`warn`?620:300;r.frequency.setValueAtTime(a,n),e===`good`&&r.frequency.setValueAtTime(1320,n+.08),e===`bad`&&r.frequency.setValueAtTime(220,n+.12);let o=e===`tap`?.025:.05;i.gain.setValueAtTime(o,n),i.gain.exponentialRampToValueAtTime(5e-4,n+(e===`tap`?.05:.25)),r.connect(i).connect(this.master),r.start(n),r.stop(n+.3)}dispose(){this.ctx?.close(),this.ctx=null}},tg=[1,3,7],ng=class e{settings;audio;gyro;cfg;sim;world;screens;hud;radio;paused=!1;speed=1;raf=0;last=0;ended=!1;ray=new As;focused=null;jetT=0;onEnd=()=>{};onPause=()=>{};onGyroChange=()=>{};constructor(e,t,n){this.settings=e,this.audio=t,this.gyro=n,this.cfg=ud[e.difficulty],this.radio=new $h(t),this.radio.enabled=e.voice}static async create(t,n,r,i,a,o){let s=new e(r,i,a),c=s.cfg,l=await md(c.icao,r.quality===`low`?2048:4096,o);o(.93,`Building the airfield`),await ig();let u=new zd(l.osm,c);s.sim=new Af(u,c,{playerPositions:r.positions,shiftMinutes:r.shiftMinutes,assist:r.assist,seed:r.seed,traffic:r.traffic,forecast:r.weather,vipChance:r.vipChance,readbackErrors:r.readbackErrors?c.difficulty===`easy`?.06:c.difficulty===`medium`?.09:.12:0}),o(.96,`Opening the tower cab`),await ig();let d=[...[`TWR`,`GND`,`CD`].filter(e=>!r.positions.includes(e)),`CIC`,`FD`,`CIC`];return s.world=new Dh(t,c,l,u,{quality:r.quality,timeOfDay:r.timeOfDay,crewPositions:d},{onTap:(e,t)=>s.onTap(e,t),onModeChange:e=>s.onMode(e)}),s.world.look.gyro=a,s.world.look.invert=r.invertLook,s.world.attachSim(s.sim),s.screens=new Xh(s.world,s.sim),s.hud=new Qh(n,s.sim,c,{select:e=>s.select(e),issue:(e,t)=>s.issue(e,t),look:e=>s.lookAt(e),lookAtSpot:(e,t,n)=>{let r=new G(e,s.world.frame.y(e,t,0)+n+4,t);s.world.look.lookAtPoint(r);let i=r.distanceTo(s.world.look.eye);s.world.look.setZoom(i>3e3?6:i>1200?3:1.5)},toggleConsole:()=>s.toggleConsole(),openScreen:e=>{s.world.look.mode===`free`&&s.world.look.enterConsole(),s.focusScreen(e)},cycleZoom:()=>s.cycleZoom(),setSpeed:e=>s.setSpeed(e),toggleVoice:()=>s.setVoice(!s.radio.enabled),toggleLabels:()=>{s.settings.labels=!s.settings.labels},toggleGyro:()=>s.toggleGyro(),pause:()=>s.pause(),tap:()=>i.blip(`tap`)}),s.world.frameUpdate(.016,s.sim.flights,0),o(1,`Ready`),s}get airport(){return this.world.bundle.osm}briefing(){let e=this.sim.flights;return{clockMs:this.world.clockMs,departures:e.filter(e=>e.isDep&&e.stage!==`static`&&e.stage!==`gone`).length,arrivals:this.sim.expectedArrivals(),inbound:e.filter(e=>!e.isDep&&(e.stage===`inbound`||e.stage===`final`)).length,weather:this.sim.weather.words(),metar:this.sim.weather.metar(),atis:this.sim.atis,traffic:this.settings.traffic,vip:this.sim.vipBrief(),crew:this.world.crew.members.map(e=>({name:e.name,position:e.position}))}}start(e){this.onEnd=e,this.gyro.reset(),this.settings.gyro&&this.gyro.state===`off`&&this.toggleGyro(),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame),this.hud.toast(`good`,`You have the position${this.settings.positions.length<3?`s`:``}: ${this.settings.positions.map(e=>e===`TWR`?`Local`:e===`GND`?`Ground`:`Clearance`).join(`, `)}`)}frames=0;frame=e=>{if(this.raf=requestAnimationFrame(this.frame),++this.frames===4){let e=window;e.__world=this.world,e.__sim=this.sim,e.__ready=!0}let t=Math.min(.1,(e-this.last)/1e3);this.last=e;let n=this.paused?0:t*this.speed;n>0&&this.sim.update(n);for(let e of this.sim.events)this.hud.event(e),e.type===`radio`?(e.who===`crew`||(e.pos===`CD`||e.pos===`GND`||e.pos===`TWR`)&&this.sim.isPlayer(e.pos))&&this.radio.say(e.say,e.who===`atc`?`atc`:e.who===`crew`?`crew`:`pilot`,e.voice):e.type===`alert`&&(e.level===`bad`?this.audio.blip(`bad`):e.level===`warn`&&this.audio.blip(`warn`));this.sim.events.length=0,this.sim.selected&&!this.sim.flights.includes(this.sim.selected)&&this.select(null);let r=this.world.view;r.taxiPaths=this.settings.taxiPaths,r.gateLabels=this.settings.gateLabels,r.selected=this.sim.selected,this.world.frameUpdate(t,this.sim.flights,n);let i=this.world.look,a=i.mode!==`free`||i.pitch<-.35;this.screens.update(t,a,this.world.night,this.sim.selected),this.hud.update(t,{selected:this.sim.selected,mode:i.mode,zoom:i.zoom,speed:this.speed,voice:this.radio.enabled,labels:this.settings.labels,gyro:this.gyro.supported?this.gyro.state:null,clockMs:this.world.clockMs,binoculars:i.binoculars,camera:this.world.pipe.worldCam,anchor:(e,t)=>this.world.traffic.anchor(e,t)}),this.radio.update(t),this.jetT+=t,this.jetT>.5&&(this.jetT=0,this.audio.setJets(this.paused?0:this.jetNoise())),!this.ended&&this.sim.over&&this.finish(!0)};jetNoise(){let e=this.world.tower,t=0;for(let n of this.sim.flights){if(!n.engines&&n.onGround)continue;let r=0;if(n.stage===`takeoff`?r=1:n.stage===`climb`||n.stage===`goAround`?r=n.alt<900?.8:0:n.stage===`rollout`?r=.55:n.stage===`final`?r=n.alt<300?.35:0:n.onGround&&n.gs>.5?r=.12:n.onGround&&(r=.05),!r)continue;let i=Math.hypot(Od(n.x,n.z,e.x,e.z),n.alt),a=n.type.wake===`HEAVY`||n.type.wake===`SUPER`?1.4:n.type.wake===`SMALL`?.35:1;t+=r*a/(1+(i/700)**2)}return bd(t,0,1)}select(e){this.sim.selected!==e&&(this.sim.selected=e,this.screens.refresh(e))}issue(e,t){let n=this.sim.issue(e,t);return n&&this.audio.blip(`good`),this.screens.refresh(this.sim.selected),n}onTap(e,t){this.audio.unlock();let n=this.world.pipe,r=this.world.look,i=new W(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);this.ray.setFromCamera(i,n.cabCam);let a=this.ray.intersectObjects(this.screens.meshes(),!1)[0];if(a?.uv){let e=this.screens.nameOf(a.object);if(r.mode===`free`){r.enterConsole(),this.focusScreen(e);return}let t=this.screens.hit(e,a.uv);t?.kind===`flight`?(this.audio.blip(`tap`),this.select(t.flight)):t?.kind===`action`?this.audio.blip(`tap`):(r.mode===`console`||this.focused!==e)&&this.focusScreen(e);return}if(r.mode===`focus`){r.exitFocus(),this.focused=null;return}if(r.mode===`console`)return;this.ray.setFromCamera(i,n.worldCam);let o=window.innerHeight/(2*Math.tan(n.worldCam.fov*Math.PI/180/2)),s=this.world.traffic.pick(this.ray.ray,o);s&&(this.audio.blip(`tap`),this.select(s))}focusScreen(e){let t=this.world.cab.screens[e];t.updateWorldMatrix(!0,!1);let n=new G().setFromMatrixPosition(t.matrixWorld),r=new Dt;t.getWorldQuaternion(r);let i=new G(0,0,1).applyQuaternion(r),a=t.geometry.parameters,o=window.innerHeight>window.innerWidth;this.world.look.focusOn(n,i,r,a.width,a.height,o?.98:.8,o?.05:.06),this.focused=e}onMode(e){e!==`focus`&&(this.focused=null)}lookAt(e){let t=this.world.look,n=new G;this.world.traffic.anchor(e,n)||n.set(e.x,this.world.frame.y(e.x,e.z,0)+e.alt,e.z),t.lookAtPoint(n);let r=n.distanceTo(t.eye);t.setZoom(r>5e3?7:r>1500?3:1)}toggleConsole(){let e=this.world.look;e.mode===`free`?e.enterConsole():e.exitConsole()}toggleGyro(){let e=this.gyro;e.state!==`pending`&&(e.state===`on`?(e.disable(),this.settings.gyro=!1,this.onGyroChange(!1)):e.enable().then(e=>{let t=e===`on`;this.settings.gyro=t,this.onGyroChange(t),t?this.hud.toast(`good`,`Gyro look on: turn your phone to look around`):this.hud.toast(`warn`,ag(e))}))}cycleZoom(){let e=this.world.look;e.mode!==`free`&&e.exitConsole();let t=tg.findIndex(t=>t>=e.zoom-.01);e.setZoom(tg[(t+1)%tg.length])}setSpeed(e){this.speed=e,this.radio.speed=e,e>2&&this.radio.hush()}setView(e,t){e===`invertLook`?(this.settings.invertLook=!!t,this.world.look.invert=!!t):e===`taxiPaths`?this.settings.taxiPaths=t:this.settings.gateLabels=!!t}setVoice(e){this.radio.enabled=e,this.settings.voice=e,e||this.radio.hush()}pause(){this.paused||(this.paused=!0,this.radio.hush(),this.audio.setJets(0),this.onPause())}resume(){this.paused=!1,this.last=performance.now()}finish(e){if(this.ended)return;this.ended=!0,this.paused=!0,this.radio.hush(),this.audio.setJets(0);let t=this.sim.time/60,n=this.sim.score;this.onEnd({cfg:this.cfg,settings:this.settings,score:n,minutes:t,crowns:rg(n,t,e),completed:e})}dispose(){cancelAnimationFrame(this.raf),this.radio.hush(),this.hud?.dispose(),this.world?.dispose()}};function rg(e,t,n){let r=5;for(let t of e.incidents)r-=t.points>=400?2:t.points>=200?1:.5;let i=e.responses.length?e.responses.reduce((e,t)=>e+t,0)/e.responses.length:0;return i>45?r-=2:i>25&&--r,!n&&t<5&&(r-=2),e.departures+e.arrivals===0&&(r=Math.min(r,1)),bd(Math.floor(r),1,5)}function ig(){return new Promise(e=>requestAnimationFrame(()=>e()))}function ag(e){return og()?`Motion sensors are blocked while the game runs inside another page. Open the game on its own page to use gyro look.`:e===`denied`?`Motion access was not allowed. You can allow it for this site in your browser settings.`:`This device’s motion sensors are not available.`}function og(){try{return window.self!==window.top}catch{return!0}}var sg=Math.PI/180,cg=1500,lg=class{state=`off`;supported;onChange=()=>{};pending=null;listening=!1;heard=!1;waiters=[];lastYaw=NaN;lastPitch=NaN;pendYaw=0;pendPitch=0;out={dYaw:0,dPitch:0};euler=new sn;q=new Dt;q0=new Dt;q1=new Dt(-Math.SQRT1_2,0,0,Math.SQRT1_2);zee=new G(0,0,1);f=new G;constructor(){let e=!1;try{e=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse)`).matches}catch{}this.supported=e&&typeof window<`u`&&`DeviceOrientationEvent`in window}enable(){if(!this.supported)return Promise.resolve(`unavailable`);if(this.state===`on`)return Promise.resolve(`on`);if(this.pending)return this.pending;this.setState(`pending`);let e=DeviceOrientationEvent.requestPermission,t=typeof e==`function`?e.call(DeviceOrientationEvent).then(e=>e===`denied`?`denied`:`listen`,()=>`unavailable`):Promise.resolve(`listen`);return this.pending=t.then(e=>e===`listen`?(this.listen(),this.heardWithin(cg).then(e=>e?`on`:`unavailable`)):e).then(e=>(this.pending=null,e===`on`?(this.reset(),this.setState(`on`)):(this.unlisten(),this.setState(`off`)),e)),this.pending}disable(){this.unlisten(),this.pending=null,this.reset(),this.setState(`off`)}reset(){this.lastYaw=this.lastPitch=NaN,this.pendYaw=this.pendPitch=0}take(e,t=1){let n=this.out;if(this.state!==`on`)return this.pendYaw=this.pendPitch=0,n.dYaw=n.dPitch=0,n;let r=.025+.012*Math.max(0,t-1),i=1-Math.exp(-Math.max(0,e)/r);return n.dYaw=this.pendYaw*i,n.dPitch=this.pendPitch*i,this.pendYaw-=n.dYaw,this.pendPitch-=n.dPitch,n}setState(e){e!==this.state&&(this.state=e,this.onChange(e))}heardWithin(e){return this.heard?Promise.resolve(!0):new Promise(t=>{let n=setTimeout(()=>t(!1),e);this.waiters.push(()=>{clearTimeout(n),t(!0)})})}listen(){this.listening||(this.listening=!0,this.heard=!1,window.addEventListener(`deviceorientation`,this.onOrient),window.addEventListener(`orientationchange`,this.onRebase),document.addEventListener(`visibilitychange`,this.onRebase))}unlisten(){this.listening&&(this.listening=!1,this.heard=!1,window.removeEventListener(`deviceorientation`,this.onOrient),window.removeEventListener(`orientationchange`,this.onRebase),document.removeEventListener(`visibilitychange`,this.onRebase))}onRebase=()=>{this.lastYaw=this.lastPitch=NaN};onOrient=e=>{if(e.alpha==null||e.beta==null||e.gamma==null)return;if(!this.heard){this.heard=!0;for(let e of this.waiters.splice(0))e()}let t=window.orientation,n=(screen.orientation?.angle??t??0)*sg;this.euler.set(e.beta*sg,e.alpha*sg,-e.gamma*sg,`YXZ`),this.q.setFromEuler(this.euler).multiply(this.q1).multiply(this.q0.setFromAxisAngle(this.zee,-n));let r=this.f.set(0,0,-1).applyQuaternion(this.q),i=Math.atan2(r.x,-r.z),a=Math.asin(Math.max(-1,Math.min(1,r.y)));if(this.state===`on`&&!Number.isNaN(this.lastYaw)){let e=Cd(i-this.lastYaw),t=a-this.lastPitch;Math.abs(e)<.5&&Math.abs(t)<.5&&(Math.abs(r.y)<.94&&(this.pendYaw+=e),this.pendPitch+=t)}this.lastYaw=i,this.lastPitch=a}},ug={easy:{label:`EASY`,color:`#3ddc84`},medium:{label:`MEDIUM`,color:`#ffb020`},hard:{label:`HARD`,color:`#ff5a5f`}},dg=`Turn your phone to look around. Swiping still works.`,fg={light:`A quiet day: about two thirds of the usual schedule.`,normal:`The airport’s usual schedule for the time of day.`,busy:`A third more traffic, and more of it already moving when you plug in.`,holiday:`Holiday weekend: the heaviest schedule, arriving in rushes.`},pg={sunny:`Clear skies and good visibility.`,cloudy:`An overcast layer, flat light.`,rainy:`Rain and low cloud. Wet runways mean longer landing rolls.`,dynamic:`The forecast changes during the shift: watch the ATIS.`};function mg(e,t,n,r,i=dg){let a=!1;e.addEventListener(`click`,o=>{let s=o.target.closest(`button`);if(!s||a)return;a=!0;let c=s.dataset.v===`on`,l=t=>e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===`on`===t));l(c),t&&(t.textContent=c?`Checking the motion sensors…`:i),n.set(c).then(e=>{a=!1;let n=c&&!e;l(n),r(n),t&&(t.textContent=e??i)})})}var hg=[`Map data © OpenStreetMap contributors (ODbL), via Overture Maps Foundation`,`Buildings: Overture Maps Foundation (OpenStreetMap, Esri Community Maps, Microsoft, Google Open Buildings)`,`Runways: OurAirports (public domain)`,`Elevation: AWS Terrain Tiles (USGS, NASA SRTM, GMTED, ETOPO1)`,`Imagery: USGS The National Map / USDA NAIP (public domain)`];function gg(e,t=5){return`<span class="crowns">${Array.from({length:t},(t,n)=>Zh.crown.replace(`<svg`,`<svg class="${n<e?`on`:``}" style="animation-delay:${.15+n*.12}s"`)).join(``)}</span>`}function _g(e,t,n){return`<div class="seg" data-name="${e}">${t.map(e=>`<button type="button" data-v="${e.v}" class="${e.v===n?`on`:``}">${e.label}</button>`).join(``)}</div>`}function vg(e){return[...new Set([...e.arrRunways,...e.depRunways])].join(` · `)}function yg(){let e=``,t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<70;t++){let t=n()*100,r=78+n()*18,i=n()<.2?`g`:n()<.08?`r`:``;e+=`<i class="${i}" style="left:${t.toFixed(2)}%;top:${r.toFixed(2)}%;opacity:${(.4+n()*.6).toFixed(2)}"></i>`}return`
    <svg class="skyline" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a27" stop-opacity="0"/><stop offset="1" stop-color="#05080c"/></linearGradient>
      </defs>
      <path d="M0 330 L120 322 L180 300 L230 318 L330 310 L420 285 L470 300 L560 296 L640 312 L760 304 L860 318 L1000 306 L1100 290 L1180 300 L1300 296 L1420 312 L1600 300 L1600 400 L0 400Z" fill="#081019"/>
      <g fill="#060c13">
        <rect x="1080" y="150" width="34" height="170"/>
        <path d="M1050 120 L1144 120 L1136 152 L1058 152Z"/>
        <rect x="1060" y="104" width="74" height="18" fill="#0f2233"/>
        <rect x="1094" y="78" width="6" height="28"/>
      </g>
      <rect x="1062" y="124" width="70" height="20" fill="#f2b134" opacity="0.18"/>
      <circle cx="1097" cy="76" r="3" fill="#ff5a5f"><animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite"/></circle>
      <rect x="0" y="300" width="1600" height="100" fill="url(#sk-g)"/>
    </svg>
    <div class="lights" aria-hidden="true" style="position:fixed;inset:0;pointer-events:none;z-index:-1">${e}</div>`}function bg(e,t,n,r){let i={...e,positions:[...e.positions]},a=document.createElement(`div`);a.className=`screen title-bg`;let o=e=>{let n=ud[e],r=t[n.icao];return`<button type="button" class="acard${i.difficulty===e?` sel`:``}" data-d="${e}" style="--c:${ug[e].color}">
      <span class="lvl">${ug[e].label}</span>
      <div class="code"><b>${n.iata}</b><span>${n.icao}</span></div>
      <h3>${Ih(n.name)}</h3>
      <div class="city">${Ih(n.city)}</div>
      <div class="facts"><span>${n.hub}</span><span>RWY ${vg(n)}</span><span>${n.rate} mvts/hr</span><span>Cab ${n.towerHeightM} m</span></div>
      <p>${Ih(n.blurb)}</p>
      <div class="best">${r?`Best ${gg(r.crowns)} <span style="margin-left:6px">${r.points.toLocaleString(`en-US`)} pts</span>`:`Not yet worked`}</div>
    </button>`};return a.innerHTML=`
    ${yg()}
    <div class="wrap">
      <div class="mark">
        ${Zh.crown}
        <h1>AIR KING</h1>
        <p>The controller they send when a tower needs its best. Work the cab at real airports: clearance, ground and local, the way it is really done.</p>
      </div>
      <div class="section-h"><h2>Assignment</h2></div>
      <div class="cards">${o(`easy`)}${o(`medium`)}${o(`hard`)}</div>
      <div class="section-h" style="margin-top:20px"><h2>Shift</h2></div>
      <div class="options">
        <div class="opt"><label>Traffic</label>${_g(`traffic`,[{v:`light`,label:`Light`},{v:`normal`,label:`Normal`},{v:`busy`,label:`Busy`},{v:`holiday`,label:`Holiday`}],i.traffic)}<small class="traffic-note">${fg[i.traffic]}</small></div>
        <div class="opt"><label>Time of day</label>${_g(`timeOfDay`,[{v:`morning`,label:`Morning`},{v:`afternoon`,label:`Day`},{v:`sunset`,label:`Sunset`},{v:`night`,label:`Night`}],i.timeOfDay)}</div>
        <div class="opt"><label>Weather</label>${_g(`weather`,[{v:`sunny`,label:`Sunny`},{v:`cloudy`,label:`Cloudy`},{v:`rainy`,label:`Rainy`},{v:`dynamic`,label:`Changing`}],i.weather)}<small class="weather-note">${pg[i.weather]}</small></div>
        <div class="opt"><label>VIP arrival · chance</label>${_g(`vipChance`,[{v:`0`,label:`Off`},{v:`25`,label:`25%`},{v:`50`,label:`50%`},{v:`75`,label:`75%`},{v:`100`,label:`100%`},{v:`random`,label:`?`}],String(i.vipChance))}<small>Air Force One or another head of state may land during your shift. “?” keeps the odds a secret.</small></div>
        <div class="opt"><label>Shift length · minutes</label>${_g(`shiftMinutes`,[{v:10,label:`10`},{v:20,label:`20`},{v:30,label:`30`},{v:45,label:`45`}],i.shiftMinutes)}</div>
        <div class="opt"><label>Your positions</label>
          <div class="seg multi" data-name="positions">
            ${[`CD`,`GND`,`TWR`].map(e=>`<button type="button" data-v="${e}" style="--c:${Oh[e]}" class="${i.positions.includes(e)?`on`:``}">${e===`TWR`?`Local`:e===`GND`?`Ground`:`Clearance`}</button>`).join(``)}
          </div>
          <small>Your crew works the positions you leave.</small>
        </div>
        <div class="opt"><label>Safety assist</label>${_g(`assist`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],i.assist?`on`:`off`)}<small>Flags an unsafe clearance before you give it.</small></div>
        <div class="opt"><label>Readback errors</label>${_g(`readbackErrors`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],i.readbackErrors?`on`:`off`)}<small>Pilots sometimes read back wrong. Catch it.</small></div>
        <div class="opt"><label>Radio voices</label>${_g(`voice`,[{v:`on`,label:`On`},{v:`off`,label:`Subtitles`}],i.voice?`on`:`off`)}</div>
      </div>
      <div class="section-h" style="margin-top:20px"><h2>View</h2></div>
      <div class="options">
        <div class="opt"><label>Graphics</label>${_g(`quality`,[{v:`low`,label:`Low`},{v:`medium`,label:`Medium`},{v:`high`,label:`High`},{v:`ultra`,label:`Ultra`}],i.quality)}</div>
        <div class="opt"><label>Swipe to look</label>${_g(`invertLook`,[{v:`off`,label:`Standard`},{v:`on`,label:`Inverted`}],i.invertLook?`on`:`off`)}<small>Standard drags the view with your finger. Inverted turns the way you swipe.</small></div>
        ${r?.supported?`<div class="opt"><label>Gyro look</label>${_g(`gyro`,[{v:`off`,label:`Off`},{v:`on`,label:`On`}],i.gyro?`on`:`off`)}<small class="gyro-note">${dg}</small></div>`:``}
        <div class="opt"><label>Taxi routes</label>${_g(`taxiPaths`,[{v:`off`,label:`Off`},{v:`selected`,label:`Selected`},{v:`all`,label:`All`}],i.taxiPaths)}<small>Paints each taxiing aircraft's cleared route on the pavement, once its wheels are down.</small></div>
        <div class="opt"><label>Gate labels</label>${_g(`gateLabels`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],i.gateLabels?`on`:`off`)}</div>
      </div>
      <div class="go"><button type="button" class="btn-gold start">${Zh.crown}<span>Start shift</span></button></div>
      <div class="credits">${hg.map(Ih).join(` · `)}</div>
    </div>`,a.querySelectorAll(`.acard`).forEach(e=>e.addEventListener(`click`,()=>{i.difficulty=e.dataset.d,a.querySelectorAll(`.acard`).forEach(t=>t.classList.toggle(`sel`,t===e));let t=ud[i.difficulty].defaultCrewPositions;i.positions=[`CD`,`GND`,`TWR`].filter(e=>!t.includes(e)),a.querySelectorAll(`[data-name="positions"] button`).forEach(e=>e.classList.toggle(`on`,i.positions.includes(e.dataset.v)))})),a.querySelectorAll(`.seg`).forEach(e=>{let t=e.dataset.name;t===`gyro`?r&&mg(e,a.querySelector(`.gyro-note`),r,e=>i.gyro=e):e.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let o=r.dataset.v;if(t===`positions`){let e=o,t=i.positions.includes(e);if(t&&i.positions.length===1)return;i.positions=t?i.positions.filter(t=>t!==e):[...i.positions,e],r.classList.toggle(`on`,!t)}else e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===r)),t===`timeOfDay`?i.timeOfDay=o:t===`shiftMinutes`?i.shiftMinutes=Number(o):t===`assist`?i.assist=o===`on`:t===`readbackErrors`?i.readbackErrors=o===`on`:t===`voice`?i.voice=o===`on`:t===`quality`?i.quality=o:t===`traffic`?(i.traffic=o,a.querySelector(`.traffic-note`).textContent=fg[i.traffic]):t===`weather`?(i.weather=o,a.querySelector(`.weather-note`).textContent=pg[i.weather]):t===`vipChance`?i.vipChance=o===`random`?`random`:Number(o):t===`invertLook`?i.invertLook=o===`on`:t===`taxiPaths`?i.taxiPaths=o:t===`gateLabels`&&(i.gateLabels=o===`on`)})}),a.querySelector(`.start`).addEventListener(`click`,()=>n(i)),a}var xg=[`A departure needs <b>three</b> things from you: an IFR clearance, a push or taxi, and a takeoff clearance.`,`Every runway crossing needs an explicit clearance. Aircraft <b>hold short</b> until they get one.`,`Line up and wait lets you have the next departure ready on the runway the moment the last one rolls.`,`Wake turbulence: after a heavy departs, a following departure needs two minutes or the right spacing.`,`Look down at your console for the radar, strips and surface map. Tap a screen to lean in.`,`Listen to readbacks. A wrong squawk or altitude read back and not corrected is on you.`,`Switch departures to Departure promptly once airborne, before they get far from the field.`];function Sg(e){let t=document.createElement(`div`);return t.className=`screen title-bg`,t.innerHTML=`
    ${yg()}
    <div class="loading">
      <div class="mark">${Zh.crown}<h1 style="font-size:clamp(30px,7vw,52px)">AIR KING</h1></div>
      <div class="apt">${Ih(e.name)}</div>
      <div class="sub">${Ih(e.city)} · ${e.icao}</div>
      <div class="prog"><i></i></div>
      <div class="what">Contacting the tower…</div>
      <div class="tip">${xg[Math.floor(Math.random()*xg.length)]}</div>
      <div class="err"></div>
    </div>`,{el:t,set(e,n){t.querySelector(`.prog i`).style.width=`${Math.round(e*100)}%`,t.querySelector(`.what`).textContent=n},error(e){t.querySelector(`.err`).textContent=e,t.querySelector(`.what`).textContent=`Could not open this airport.`}}}function Cg(e,t,n,r){let i=document.createElement(`div`);i.className=`screen dim`;let a={A:`ALFA`,B:`BRAVO`,C:`CHARLIE`,D:`DELTA`,E:`ECHO`,F:`FOXTROT`,G:`GOLF`,H:`HOTEL`,I:`INDIA`,J:`JULIETT`,K:`KILO`,L:`LIMA`,M:`MIKE`,N:`NOVEMBER`,O:`OSCAR`,P:`PAPA`,Q:`QUEBEC`,R:`ROMEO`,S:`SIERRA`,T:`TANGO`,U:`UNIFORM`,V:`VICTOR`,W:`WHISKEY`,X:`XRAY`,Y:`YANKEE`,Z:`ZULU`},o=e.wind,s=a[n.atis]??n.atis,c=/^(\d+)SM/.exec(n.metar)?.[1]??`10`,l=n.metar.replace(/^\S+\s*/,``).replace(/-RA/,`LIGHT RAIN`).replace(/\bRA\b/,`RAIN`).replace(/\bBR\b/,`MIST`).replace(/FEW(\d{3})/,(e,t)=>`FEW CLOUDS AT ${Number(t)*100}`).replace(/SCT(\d{3})/,(e,t)=>`SCATTERED ${Number(t)*100}`).replace(/BKN(\d{3})/,(e,t)=>`CEILING ${Number(t)*100} BROKEN`).replace(/OVC(\d{3})/g,(e,t)=>`${Number(t)*100} OVERCAST`),u=n.vip?` VIP MOVEMENT IN PROGRESS. EXPECT DEPARTURE DELAYS.`:``,d=`<b>${e.facility.toUpperCase()} INFORMATION ${s}</b>. ${Fh(n.clockMs).replace(`Z`,` ZULU`)}. WIND ${String(o.dir).padStart(3,`0`)} AT ${o.kt}${o.gust?` GUST ${o.gust}`:``}. VISIBILITY ${c}. ${l}. TEMPERATURE ${e.tempC}, DEWPOINT ${e.dewC}. ALTIMETER ${e.altimeter.toFixed(2)}. ILS RUNWAY ${e.arrRunways.join(` AND `)} APPROACH IN USE. DEPARTING RUNWAY ${e.depRunways.join(` AND `)}.${u} ADVISE ON INITIAL CONTACT YOU HAVE INFORMATION ${s}.`,f=e=>Fh(n.clockMs+e*1e3),p=n.vip?`<div class="vip-brief">${Zh.crown}<div><b>VIP movement: ${Ih(n.vip.tel)}</b> (${Ih(n.vip.typeName)}) with ${Ih(n.vip.who)} lands runway ${n.vip.runway} at about ${f(n.vip.tLand)}. Departure ground stop from ${f(n.vip.tStop)} until it is clear of the runway. Approach is holding a gap in the arrivals. It parks on a remote stand${/^R\d+$/.test(n.vip.stand)?``:` (${Ih(n.vip.stand)})`}, where the motorcade will be waiting.</div></div>`:``,m={light:`Light`,normal:`Normal`,busy:`Busy`,holiday:`Holiday weekend`}[n.traffic],h=e=>e===`TWR`?`Local`:e===`GND`?`Ground`:e===`CD`?`Clearance`:e;return i.innerHTML=`
    <div class="dialog">
      <div class="kicker">Position relief briefing</div>
      <h2>${Ih(e.facility)} Tower · ${e.icao}</h2>
      <p class="lead">${Ih(e.name)}. Equipment: STARS tower display, ASDE-X surface surveillance and electronic strips are all in service.</p>
      <div class="atis">${d}</div>
      ${p}
      <div class="brief-grid">
        <div><h4>Runways</h4>Arrivals ${e.arrRunways.join(`, `)}<br>Departures ${e.depRunways.join(`, `)}</div>
        <div><h4>You are working</h4>${t.positions.map(e=>`<i class="pos" style="--c:${Oh[e]}">${e===`TWR`?`LC`:e}</i>${h(e)}`).join(`<br>`)}</div>
        <div><h4>Traffic · ${m}</h4>${n.departures} departures on the board<br>${n.arrivals} arrivals expected this shift${n.inbound?`, ${n.inbound} already inbound`:``}</div>
        <div><h4>Weather</h4>${Ih(n.weather[0].toUpperCase()+n.weather.slice(1))}${t.weather===`dynamic`?`<br>Changing during the shift`:``}</div>
        <div><h4>Crew</h4>${n.crew.map(e=>`${Ih(e.name)} · ${Ih(h(e.position))}`).join(`<br>`)||`Just you`}</div>
      </div>
      <ul class="howto">
        <li><span class="n">1</span><span><b>Calls appear on the left.</b> Tap one to select that aircraft.</span></li>
        <li><span class="n">2</span><span><b>Tap a clearance</b> on the aircraft card to transmit it. Amber means it is not safe yet; tap twice to insist.</span></li>
        <li><span class="n">3</span><span><b>Swipe to look around.</b> Look down, or tap <b>Console</b>, for radar, strips and the surface map. Tap a screen to lean in; tap a target or a strip to select it.</span></li>
        <li><span class="n">4</span><span><b>Binoculars</b> bring distant traffic close. Tap an aircraft out of the window to select it.</span></li>
        <li><span class="n">5</span><span><b>Listen to readbacks.</b> If a pilot reads one back wrong, tap <b>Correct readback</b>.</span></li>
        <li><span class="n">6</span><span><b>Birds by a runway</b> show up as an amber chip: tap it to send the wildlife patrol, and give pilots a <b>Bird advisory</b> until they're gone.</span></li>
      </ul>
      <div class="actions"><button type="button" class="btn-gold go-btn">${Zh.crown}<span>I have the position</span></button></div>
    </div>`,i.querySelector(`.go-btn`).addEventListener(`click`,r),i}function wg(e,t){let n=document.createElement(`div`);return n.className=`screen dim`,n.innerHTML=`
    <div class="dialog" style="width:min(460px,100%)">
      <div class="kicker">Paused</div>
      <h2>Break in the cab</h2>
      <div class="pause-list">
        <div class="row"><span>Radio voices</span>${_g(`voice`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],e.voice?`on`:`off`)}</div>
        <div class="row"><span>Aircraft tags</span>${_g(`labels`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],e.labels?`on`:`off`)}</div>
        <div class="row"><span>Swipe to look</span>${_g(`invertLook`,[{v:`off`,label:`Standard`},{v:`on`,label:`Inverted`}],e.invertLook?`on`:`off`)}</div>
        ${t.gyro?.supported?`<div class="row"><span>Gyro look</span>${_g(`gyro`,[{v:`off`,label:`Off`},{v:`on`,label:`On`}],e.gyro?`on`:`off`)}</div><p class="gyro-note"></p>`:``}
        <div class="row"><span>Taxi routes</span>${_g(`taxiPaths`,[{v:`off`,label:`Off`},{v:`selected`,label:`Selected`},{v:`all`,label:`All`}],e.taxiPaths)}</div>
        <div class="row"><span>Gate labels</span>${_g(`gateLabels`,[{v:`on`,label:`On`},{v:`off`,label:`Off`}],e.gateLabels?`on`:`off`)}</div>
      </div>
      <div class="actions">
        <button type="button" class="btn-ghost quit">Quit to menu</button>
        <button type="button" class="btn-ghost end">End shift</button>
        <button type="button" class="btn-gold resume"><span>Resume</span></button>
      </div>
    </div>`,n.querySelectorAll(`.seg`).forEach(e=>{e.dataset.name===`gyro`?t.gyro&&mg(e,n.querySelector(`.gyro-note`),t.gyro,()=>{},``):e.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===r));let i=r.dataset.v===`on`,a=e.dataset.name;a===`voice`?t.voice(i):a===`labels`?t.labels(i):a===`invertLook`||a===`gateLabels`?t.view(a,i):a===`taxiPaths`&&t.view(a,r.dataset.v)})}),n.querySelector(`.resume`).addEventListener(`click`,()=>t.resume()),n.querySelector(`.end`).addEventListener(`click`,()=>t.end()),n.querySelector(`.quit`).addEventListener(`click`,()=>t.quit()),n}var Tg=[``,`The supervisor wants a word. Study the incidents and go again.`,`A rough shift. Safety first: review what went wrong.`,`A solid shift with a couple of things to tighten up.`,`Sharp work. Any facility would be proud of that shift.`,`Flawless. They will talk about this shift in the break room for years.`];function Eg(e,t,n){let r=document.createElement(`div`);r.className=`screen dim results`;let i=e.score,a=i.responses.length?i.responses.reduce((e,t)=>e+t,0)/i.responses.length:0,o=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,s=e.cfg.difficulty===`easy`?`medium`:e.cfg.difficulty===`medium`?`hard`:null;return r.innerHTML=`
    <div class="dialog">
      <div class="kicker">${e.completed?`Shift complete`:`Shift ended`} · ${e.cfg.icao}</div>
      <h2>${Ih(e.cfg.facility)} Tower</h2>
      ${gg(e.crowns)}
      <div class="verdict">${Tg[e.crowns]}${t?` <b style="color:var(--gold-2)">New best!</b>`:``}</div>
      <div class="stats">
        <div><b>${Math.round(i.points).toLocaleString(`en-US`)}</b><span>points</span></div>
        <div><b>${i.departures}</b><span>departures</span></div>
        <div><b>${i.arrivals}</b><span>arrivals</span></div>
        <div><b>${a?a.toFixed(0)+` s`:`—`}</b><span>avg response</span></div>
        <div><b>${i.goArounds}</b><span>go-arounds</span></div>
        <div><b>${i.readbackCatches}/${i.readbackCatches+i.readbackMisses}</b><span>readbacks caught</span></div>
      </div>
      ${i.incidents.length?`<ul class="incidents">${i.incidents.map(e=>`<li><span><b>${Ih(e.kind)}</b> · ${Ih(e.text)}</span><span class="t">${o(e.t)} · −${e.points}</span></li>`).join(``)}</ul>`:`<div class="clean">No incidents. Every clearance was safe.</div>`}
      <div class="actions">
        <button type="button" class="btn-ghost menu">Menu</button>
        <button type="button" class="btn-ghost again">Work it again</button>
        ${s?`<button type="button" class="btn-gold next"><span>Next: ${ud[s].shortName}</span></button>`:``}
      </div>
    </div>`,r.querySelector(`.menu`).addEventListener(`click`,()=>n.menu()),r.querySelector(`.again`).addEventListener(`click`,()=>n.again()),r.querySelector(`.next`)?.addEventListener(`click`,()=>n.next()),r}var Dg={get(e,t){try{let n=localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},Og={difficulty:`easy`,timeOfDay:`afternoon`,shiftMinutes:20,positions:[`CD`,`GND`,`TWR`],assist:!0,readbackErrors:!0,quality:od(),voice:!0,labels:!0,gyro:!1,invertLook:!1,traffic:`normal`,weather:`sunny`,vipChance:25,taxiPaths:`all`,gateLabels:!0};function kg(e){let t=e.taxiPaths;return t===!0?e.taxiPaths=`all`:t===!1?e.taxiPaths=`off`:t!==`off`&&t!==`selected`&&t!==`all`&&(e.taxiPaths=`all`),[`light`,`normal`,`busy`,`holiday`].includes(e.traffic)||(e.traffic=`normal`),[`sunny`,`cloudy`,`rainy`,`dynamic`].includes(e.weather)||(e.weather=`sunny`),[`morning`,`afternoon`,`sunset`,`night`].includes(e.timeOfDay)||(e.timeOfDay=`afternoon`),typeof e.invertLook!=`boolean`&&(e.invertLook=!1),typeof e.gateLabels!=`boolean`&&(e.gateLabels=!0),e.vipChance!==`random`&&!(typeof e.vipChance==`number`&&e.vipChance>=0&&e.vipChance<=100)&&(e.vipChance=25),e}new class{ui=document.getElementById(`ui`);audio=new eg;game=null;overlay=null;settings=kg(Dg.get(`airking.settings`,Og));best=Dg.get(`airking.best`,{});gyro=new lg;gyroSwitch={supported:this.gyro.supported,set:e=>e?this.gyro.enable().then(e=>(this.saveGyro(e===`on`),e===`on`?null:ag(e))):(this.gyro.disable(),this.saveGyro(!1),Promise.resolve(null))};constructor(){let e=new URLSearchParams(location.search),t=e.get(`d`);t&&ud[t]&&(this.settings.difficulty=t);let n=e.get(`t`)===`day`?`afternoon`:e.get(`t`);(n===`morning`||n===`afternoon`||n===`sunset`||n===`night`)&&(this.settings.timeOfDay=n);let r=e.get(`q`);r&&(this.settings.quality=r);let i=e.get(`w`);(i===`sunny`||i===`cloudy`||i===`rainy`||i===`dynamic`)&&(this.settings.weather=i);let a=e.get(`tr`);(a===`light`||a===`normal`||a===`busy`||a===`holiday`)&&(this.settings.traffic=a);let o=e.get(`vip`);o&&(this.settings.vipChance=o===`random`?`random`:Math.max(0,Math.min(100,Number(o)||0))),e.get(`auto`)?this.start(this.settings,Number(e.get(`seed`)??0)||void 0,e.get(`brief`)!==`0`):this.title()}show(e){let t=this.overlay;t&&(t.classList.add(`out`),setTimeout(()=>t.remove(),300)),this.overlay=e,document.body.appendChild(e)}hide(){let e=this.overlay;this.overlay=null,e&&(e.classList.add(`out`),setTimeout(()=>e.remove(),300))}title(){this.show(bg(this.settings,this.best,e=>void this.start(e),this.gyroSwitch))}saveGyro(e){this.settings.gyro=e,this.game&&(this.game.settings.gyro=e),Dg.set(`airking.settings`,this.settings)}async start(e,t=Math.floor(Math.random()*1e6),n=!0){if(this.settings=e,Dg.set(`airking.settings`,e),this.audio.unlock(),`speechSynthesis`in window&&e.voice){let e=new SpeechSynthesisUtterance(` `);e.volume=0,speechSynthesis.speak(e)}let r=ud[e.difficulty],i=Sg(r);this.show(i.el),this.disposeGame();let a=document.getElementById(`view`),o=a.cloneNode(!1);a.replaceWith(o);try{let a=await ng.create(o,this.ui,{...e,seed:t},this.audio,this.gyro,(e,t)=>i.set(e,t));this.game=a,window.__game=a,a.onPause=()=>this.pause(),a.onGyroChange=e=>this.saveGyro(e);let s=()=>{this.audio.unlock(),this.hide(),a.start(e=>this.results(e))};n?this.show(Cg(r,a.settings,a.briefing(),s)):s()}catch(e){console.error(e);let t=String(e?.message??e);i.error(/webgl/i.test(t)?`This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in its settings, or try another browser, then start the shift again.`:t),setTimeout(()=>this.title(),9e3)}}pause(){let e=this.game;e&&(e.settings.gyro=this.gyro.state===`on`,this.show(wg(e.settings,{resume:()=>{this.hide(),e.resume()},end:()=>{this.hide(),e.finish(!1)},quit:()=>{this.disposeGame(),this.title()},voice:t=>{e.setVoice(t),this.settings.voice=t,Dg.set(`airking.settings`,this.settings)},labels:t=>{e.settings.labels=t,this.settings.labels=t,Dg.set(`airking.settings`,this.settings)},view:(t,n)=>{e.setView(t,n),this.settings[t]=n,Dg.set(`airking.settings`,this.settings)},gyro:this.gyroSwitch})))}results(e){let t=e.cfg.icao,n=this.best[t],r=Math.round(e.score.points),i=!n||e.crowns>n.crowns||e.crowns===n.crowns&&r>n.points;i&&e.completed&&(this.best[t]={crowns:e.crowns,points:r},Dg.set(`airking.best`,this.best)),this.show(Eg(e,i&&e.completed,{again:()=>void this.start(this.settings),next:()=>{let t=e.cfg.difficulty===`easy`?`medium`:`hard`,n=ud[t].defaultCrewPositions;this.start({...this.settings,difficulty:t,positions:this.settings.positions.filter(e=>!n.includes(e)).length?this.settings.positions.filter(e=>!n.includes(e)):[`TWR`]})},menu:()=>{this.disposeGame(),this.title()}}))}disposeGame(){this.game&&=(this.game.dispose(),null)}};