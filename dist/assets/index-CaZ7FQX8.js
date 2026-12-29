(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,ee=35902,k=35899,A=1021,j=1022,M=1023,te=1026,N=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,P=33776,se=33777,F=33778,ce=33779,I=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,et=37816,tt=37817,nt=37818,rt=37819,it=37820,at=37821,ot=36492,st=36494,ct=36495,L=36283,lt=36284,ut=36285,dt=36286,R=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=2e3;function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,z(...e))}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}o=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=H,e.prototype.isVector2=!0;var mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=U,t.prototype.isVector3=!0;var hn=new U,gn=new mn,W=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=W,n.prototype.isMatrix3=!0;var _n=new W,vn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=Et(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new U,rr=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=un(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var ir=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=ir,r.prototype.isVector4=!0;var ar=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*te,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*te,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*te,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*te,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=lr,i.prototype.isMatrix4=!0;var ur=new U,dr=new lr,fr=new U(0,0,0),pr=new U(1,1,1),mr=new U,hr=new U,gr=new U,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new U,Cr=new mn,wr=new lr,Tr=new U,Er=new U,ei=new U,ti=new mn,ni=new U(1,0,0),ri=new U(0,1,0),ii=new U(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yr,r=new mn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new W}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new U(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=hi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(V(yi.r*255,0,255))*65536+Math.round(V(yi.g*255,0,255))*256+Math.round(V(yi.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=yt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=dn(gi.h,_i.h,t),r=dn(gi.s,_i.s,t),i=dn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new G;G.NAMES=hi;var bi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new U,new U,new U,new U,new U,new U,new U,new U],da=new U,fa=new la,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new U,Ea=new H,eo=0,to=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new U,so=new U,co=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new lr,fo=new di,po=new U,mo=new la,ho=new la,go=new U,_o=new U,vo=new U,yo=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=new U,xo=new U,So=new W,Co=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=new U,es=new U,ts=new U,ns=new U,rs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Eo.copy(this.origin).addScaledVector(this.direction,t),Eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){es.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=ns.dot(this.direction),s=-ns.dot(ts),c=ns.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(es).addScaledVector(ts,d),f}intersectSphere(e,t){if(e.radius<0)return null;Eo.subVectors(e.center,this.origin);let n=Eo.dot(this.direction),r=Eo.dot(Eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*k,oe=ee-N*k,P=A-te*M,se=j-N*M,F=P*oe-se*ae,ce=re*se-ie*P,I=ae*ie-oe*re;if(r){if(F<0||ce<0||I<0)return null}else if((F<0||ce<0||I<0)&&(F>0||ce>0||I>0))return null;let le=F+ce+I;if(le===0)return null;let ue=ne*(F*D+ce*k+I*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=new lr,os=new rs,ss=new co,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new H,gs=new H,_s=new H,vs=new ir,ys=new ir,bs=new U,xs=new U,Ss=class extends di{constructor(e=new yo,t=new is){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ys.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(vs.fromBufferAttribute(a[e],t),o?ys.addScaledVector(vs,r):ys.addScaledVector(vs.sub(n),r))}n.add(ys)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(i),os.copy(e.ray).recast(e.near),ss.containsPoint(os.origin)===!1&&(os.intersectSphere(ss,cs)===null||os.origin.distanceToSquared(cs)>(e.far-e.near)**2)||(as.copy(i).invert(),os.copy(e.ray).applyMatrix4(as),(n.boundingBox===null||os.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ls),e.getVertexAttribute(`position`,c,us),e.getVertexAttribute(`position`,l,ds);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xs.copy(s),xs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xs);return c<n.near||c>n.far?null:{distance:c,point:xs.clone(),object:e}}(e,t,n,r,ls,us,ds,bs);if(u){let t=new U;ca.getBarycoord(bs,ls,us,ds,t),i&&(e.getVertexAttribute(`uv`,s,hs),e.getVertexAttribute(`uv`,c,gs),e.getVertexAttribute(`uv`,l,_s),u.uv=new H().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),a&&(e.getVertexAttribute(`uv1`,s,hs),e.getVertexAttribute(`uv1`,c,gs),e.getVertexAttribute(`uv1`,l,_s),u.uv1=new H().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z)),o&&(e.getVertexAttribute(`normal`,s,fs),e.getVertexAttribute(`normal`,c,ps),e.getVertexAttribute(`normal`,l,ms),u.normal=new U().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ca.getNormal(ls,us,ds,n.normal),u.face=n,u.barycoord=t}return u}var ws=class extends rr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ts=new co,Es=new H(.5,.5),ec=new U,tc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476+Es.distanceTo(e.center),Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new lr,rc=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tc),n[e].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ic=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oc=class extends rr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sc=class extends oc{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cc=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lc=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new io(o,3)),this.setAttribute(`normal`,new io(s,3)),this.setAttribute(`uv`,new io(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},uc=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class e extends uc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fc=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new io(i,3)),this.setAttribute(`normal`,new io(i.slice(),3)),this.setAttribute(`uv`,new io(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mc=class extends pc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends mc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _c=new U,vc=new U,yc=new gc,bc=new gc,xc=new gc,Sc=class extends pc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vc.subVectors(n[0],n[1]).add(n[0]),s=vc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_c.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_c),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yc.calc(o),bc.calc(o),xc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Ec=class extends pc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tc(e,n.x,r.x,i.x,a.x),Tc(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends pc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tc(e,n.x,r.x,i.x,a.x),Tc(e,n.y,r.y,i.y,a.y),Tc(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends pc{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends pc{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends pc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(wc(e,n.x,r.x,i.x),wc(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends pc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(wc(e,n.x,r.x,i.x),wc(e,n.y,r.y,i.y),wc(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:Sc,CubicBezierCurve:Ec,CubicBezierCurve3:el,EllipseCurve:mc,LineCurve:tl,LineCurve3:nl,QuadraticBezierCurve:rl,QuadraticBezierCurve3:il,SplineCurve:class extends pc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cc(a,o.x,s.x,c.x,l.x),Cc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),ol=class e extends fc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sl=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cl=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ll=class e extends yo{constructor(e=new il(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ul(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fl(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dl(e){let t={};for(let n=0;n<e.length;n++){let r=ul(e[n]);for(let e in r)t[e]=r[e]}return t}function fl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var ml={clone:ul,merge:dl},hl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_l=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hl,this.fragmentShader=gl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ul(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends _l{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yl=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends yl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xl=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},El=class extends Tl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nu=class extends Tl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=au(n,t,g,y,r);i[p]=ru(x,o,_,b,m)}return i}};function ru(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function iu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function au(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ru(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=iu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ou=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wl(e.settings)&&(n.settings={inTangents:Cl(e.settings.inTangents,Array),outTangents:Cl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wl(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wl(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function su(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ou.prototype.ValueTypeName=``,ou.prototype.TimeBufferType=Float32Array,ou.prototype.ValueBufferType=Float32Array,ou.prototype.DefaultInterpolation=ft;var lu=class extends ou{constructor(e,t,n){super(e,t,n)}};lu.prototype.ValueTypeName=`bool`,lu.prototype.ValueBufferType=Array,lu.prototype.DefaultInterpolation=R,lu.prototype.InterpolantFactoryMethodLinear=void 0,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`color`;var du=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};du.prototype.ValueTypeName=`number`;var fu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};pu.prototype.ValueTypeName=`quaternion`,pu.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends ou{constructor(e,t,n){super(e,t,n)}};mu.prototype.ValueTypeName=`string`,mu.prototype.ValueBufferType=Array,mu.prototype.DefaultInterpolation=R,mu.prototype.InterpolantFactoryMethodLinear=void 0,mu.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};hu.prototype.ValueTypeName=`vector`;var gu=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_u=class extends gu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vu=new lr,yu=new U,bu=new U,xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Su=new U,Cu=new mn,wu=new U,Tu=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Su,Cu,wu),wu.x===1&&wu.y===1&&wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,Cu,wu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Su,Cu,wu),wu.x===1&&wu.y===1&&wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,Cu,wu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Eu=new U,ed=new H,td=new H,nd=class extends Tu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Eu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Eu.x,Eu.y).multiplyScalar(-e/Eu.z),Eu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Eu.x,Eu.y).multiplyScalar(-e/Eu.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rd=class extends xu{constructor(){super(new nd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ln*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},id=class extends gu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new rd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ad=class extends xu{constructor(){super(new nd(90,1,.5,500)),this.isPointLightShadow=!0}},od=class extends gu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sd=class extends Tu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends xu{constructor(){super(new sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ld=class extends gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ud=-90,dd=1,fd=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nd(ud,dd,e,t);r.layers=this.layers,this.add(r);let i=new nd(ud,dd,e,t);i.layers=this.layers,this.add(i);let a=new nd(ud,dd,e,t);a.layers=this.layers,this.add(a);let o=new nd(ud,dd,e,t);o.layers=this.layers,this.add(o);let s=new nd(ud,dd,e,t);s.layers=this.layers,this.add(s);let c=new nd(ud,dd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pd=class extends nd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},md=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hd.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hd(){this._document.hidden===!1&&this.reset()}var gd=RegExp(`[\\[\\]\\.:\\/]`,`g`),_d=`[^\\[\\]\\.:\\/]`,vd=`((?:WC+[\\/:])*)`.replace(`WC`,_d),yd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_d),bd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_d),xd=RegExp(`^`+vd+`([^\\[\\]:\\/]+)?`+yd+bd+`$`),Sd=[`material`,`materials`,`bones`,`map`],Cd=[`__proto__`,`constructor`,`prototype`],wd=class{constructor(e,t,n){let r=n||Td.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Td=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gd,``)}static parseTrackName(e){let t=xd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Cd.includes(r)||Cd.includes(n.objectIndex)||Cd.includes(i)||Cd.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Ed(e,t,n,r){let i=function(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case ee:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case A:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case M:case oe:return e*t*4/i.components*i.byteLength;case P:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case I:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case L:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Td.Composite=wd,Td.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Td.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Td.prototype.GetterByBindingType=[Td.prototype._getValue_direct,Td.prototype._getValue_array,Td.prototype._getValue_arrayElement,Td.prototype._getValue_toArray],Td.prototype.SetterByBindingTypeAndVersioning=[[Td.prototype._setValue_direct,Td.prototype._setValue_direct_setNeedsUpdate,Td.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_array,Td.prototype._setValue_array_setNeedsUpdate,Td.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_arrayElement,Td.prototype._setValue_arrayElement_setNeedsUpdate,Td.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_fromArray,Td.prototype._setValue_fromArray_setNeedsUpdate,Td.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ef(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var nf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},rf=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ic(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new K(5,5,5),i=new _l({name:`CubemapFromEquirect`,uniforms:ul(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ss(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new fd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},af=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fd(1,10,null),this._boxMesh=new Ss(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function of(e,t,n){return new rf(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:bt,depthBuffer:n})}function sf(e,t,n){return new _l({name:e,uniforms:t,vertexShader:nf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cf(e){return sf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function lf(e){return sf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uf=256,df=256,ff=512,pf=class{constructor(e){this._cubeMapGenerator=new af(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),uf),o=Math.min(2*a,df),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=of(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),df),ff);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=of(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},mf={basic:{uniforms:dl([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:nf.meshbasic_vert,fragmentShader:nf.meshbasic_frag},lambert:{uniforms:dl([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:nf.meshlambert_vert,fragmentShader:nf.meshlambert_frag},phong:{uniforms:dl([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nf.meshphong_vert,fragmentShader:nf.meshphong_frag},standard:{uniforms:dl([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nf.meshphysical_vert,fragmentShader:nf.meshphysical_frag},toon:{uniforms:dl([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:nf.meshtoon_vert,fragmentShader:nf.meshtoon_frag},matcap:{uniforms:dl([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:nf.meshmatcap_vert,fragmentShader:nf.meshmatcap_frag},points:{uniforms:dl([q.points,q.fog]),vertexShader:nf.points_vert,fragmentShader:nf.points_frag},dashed:{uniforms:dl([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nf.linedashed_vert,fragmentShader:nf.linedashed_frag},depth:{uniforms:dl([q.common,q.displacementmap]),vertexShader:nf.depth_vert,fragmentShader:nf.depth_frag},normal:{uniforms:dl([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:nf.meshnormal_vert,fragmentShader:nf.meshnormal_frag},sprite:{uniforms:dl([q.sprite,q.fog]),vertexShader:nf.sprite_vert,fragmentShader:nf.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nf.background_vert,fragmentShader:nf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:nf.backgroundCube_vert,fragmentShader:nf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nf.cube_vert,fragmentShader:nf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nf.equirect_vert,fragmentShader:nf.equirect_frag},distance:{uniforms:dl([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nf.distance_vert,fragmentShader:nf.distance_frag},shadow:{uniforms:dl([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:nf.shadow_vert,fragmentShader:nf.shadow_frag}};mf.physical={uniforms:dl([mf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:nf.meshphysical_vert,fragmentShader:nf.meshphysical_frag};var hf={r:0,b:0,g:0},gf=new lr,_f=new W;_f.set(-1,0,0,0,1,0,0,0,1);function vf(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(hf,pl(e)),n.buffers.color.setClear(hf.r,hf.g,hf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ss(new K(1,1,1),new _l({name:`BackgroundCubeMaterial`,uniforms:ul(mf.backgroundCube.uniforms),vertexShader:mf.backgroundCube.vertexShader,fragmentShader:mf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_f),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ss(new sl(2,2),new _l({name:`BackgroundMaterial`,uniforms:ul(mf.background.uniforms),vertexShader:mf.background.vertexShader,fragmentShader:mf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function bf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cf=256,wf=3,Tf=20,Ef=256,ep=16,tp=3,np=new U,rp=new G,ip=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new af(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=np}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rp));let h=new fd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=of(e,!1,!1),n=Math.log2(e)-wf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=of(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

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
	`),this._integrationMaterial=sf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ep);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ef*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ap(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new rf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function op(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function up(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pp(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ss(u,d),p=new sd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new or(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new oc(t,n),a===!0&&(l.format=N,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mp=new rr,hp=new oc(1,1),gp=new sc(1),_p=new sr,vp=new cr,yp=new ic,bp=[],xp=[],Sp=new Float32Array(16),Cp=new Float32Array(9),wp=new Float32Array(4);function Tp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bp[i];if(a===void 0&&(a=new Float32Array(i),bp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ep(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function em(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tm(e,t){let n=xp[t];n===void 0&&(n=new Int32Array(t),xp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2fv(this.addr,t),em(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ep(n,t))return;e.uniform3fv(this.addr,t),em(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4fv(this.addr,t),em(n,t)}}function om(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;wp.set(r),e.uniformMatrix2fv(this.addr,!1,wp),em(n,r)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Cp.set(r),e.uniformMatrix3fv(this.addr,!1,Cp),em(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Sp.set(r),e.uniformMatrix4fv(this.addr,!1,Sp),em(n,r)}}function lm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2iv(this.addr,t),em(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3iv(this.addr,t),em(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4iv(this.addr,t),em(n,t)}}function pm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2uiv(this.addr,t),em(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3uiv(this.addr,t),em(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4uiv(this.addr,t),em(n,t)}}function _m(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp,n.setTexture2D(t||a,i)}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vp,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp,n.setTextureCube(t||a,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_p,i)}function Sm(e,t){e.uniform1fv(this.addr,t)}function Cm(e,t){let n=Tp(t,this.size,2);e.uniform2fv(this.addr,n)}function wm(e,t){let n=Tp(t,this.size,3);e.uniform3fv(this.addr,n)}function Tm(e,t){let n=Tp(t,this.size,4);e.uniform4fv(this.addr,n)}function Em(e,t){let n=Tp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function eh(e,t){let n=Tp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function th(e,t){let n=Tp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nh(e,t){e.uniform1iv(this.addr,t)}function rh(e,t){e.uniform2iv(this.addr,t)}function ih(e,t){e.uniform3iv(this.addr,t)}function ah(e,t){e.uniform4iv(this.addr,t)}function oh(e,t){e.uniform1uiv(this.addr,t)}function sh(e,t){e.uniform2uiv(this.addr,t)}function ch(e,t){e.uniform3uiv(this.addr,t)}function lh(e,t){e.uniform4uiv(this.addr,t)}function uh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vp,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_p,a[e])}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return nm;case 35664:return rm;case 35665:return im;case 35666:return am;case 35674:return om;case 35675:return sm;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return hm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Sm;case 35664:return Cm;case 35665:return wm;case 35666:return Tm;case 35674:return Em;case 35675:return eh;case 35676:return th;case 5124:case 35670:return nh;case 35667:case 35671:return rh;case 35668:case 35672:return ih;case 35669:case 35673:return ah;case 5125:return oh;case 36294:return sh;case 36295:return ch;case 36296:return lh;case 35678:case 36198:case 36298:case 36306:case 35682:return uh;case 35679:case 36299:case 36307:return dh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function vh(e,t){e.seq.push(t),e.map[t.id]=t}function yh(e,t,n){let r=e.name,i=r.length;for(_h.lastIndex=0;;){let a=_h.exec(r),o=_h.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vh(n,l===void 0?new mh(s,e,t):new hh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gh(s),vh(n,e)),n=e}}}var bh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sh=37297,Ch=0,wh=new W;function Th(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eg=new U;function tg(e){return e!==``}function ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(e){return e.replace(ig,og)}function og(e,t){let n=nf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ag(n)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(e){return e.replace(sg,lg)}function lg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ug(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var dg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fg={302:`ENVMAP_MODE_REFRACTION`},pg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(g+=`
`)):(h=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tg).join(`
`),g=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:nf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Eh[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,nf.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(wh,bn.workingColorSpace,e);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(eg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eg.x.toFixed(4)}, ${eg.y.toFixed(4)}, ${eg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tg).join(`
`)),o=ag(o),o=ng(o,n),o=rg(o,n),s=ag(s),s=ng(s,n),s=rg(s,n),o=cg(o),s=cg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xh(i,i.VERTEX_SHADER,v),x=xh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Th(i,b,`vertex`),n=Th(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ch++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hg=0,gg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _g(e),t.set(e,n)),n}},_g=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function vg(e,t,n,r,i,a){let o=new br,s=new gg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,I=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ut.length-1:null,envMapSize:ie?ut[0].width:null,aoMap:ae,lightMap:oe,bumpMap:P,normalMap:se,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:I,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mf[t];n=ml.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new mg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function bg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||bg),r.length>1&&r.sort(t||xg),i.length>1&&i.sort(t||xg)}}}function Cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sg,e.set(t,[i])):n>=r.length?(i=new Sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var Tg=0;function Eg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e_(e){let t=new wg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Eg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Tg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t_(e){let t=new e_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t_(e),t.set(n,[a])):r>=i.length?(a=new t_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],o_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],s_=new lr,c_=new U,l_=new U;function u_(e,t,n){let r=new tc,i=new H,a=new H,o=new ir,s=new xl,c=new Sl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new _l({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:r_,fragmentShader:i_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new yo;g.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ss(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new or(i.x,i.y,{format:ie,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new oc(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new rf(i.x),d.map.depthTexture=new sc(i.x,C)):(d.map=new or(i.x,i.y),d.map.depthTexture=new oc(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c_.setFromMatrixPosition(l.matrixWorld),e.position.copy(c_),l_.copy(e.position),l_.add(a_[t]),e.up.copy(o_[t]),e.lookAt(l_),e.updateMatrixWorld(),n.makeTranslation(-c_.x,-c_.y,-c_.z),s_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(i.x,i.y,{format:ie,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d_(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ir().fromArray(N),ie=new ir().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),P(e.CULL_FACE),I(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function I(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?se(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:I,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?I(0):I(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?P(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Et(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(t){t.removeEventListener(`dispose`,ie),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=bn.getPrimaries(bn.workingColorSpace),r=o.colorSpace===``?null:bn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=A(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=j(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let I={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},le={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=o.colorSpace===``?null:bn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Se(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=A(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=M(o,r);if(o.isDepthTexture)m=j(o.format===N,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=Ed(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=Ed(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function p_(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,g_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _l({vertexShader:m_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ss(new sl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},__=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g_,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new H,T=null,E=null,D=new nd;D.viewport=new ir;let ee=new nd;ee.viewport=new ir;let k=[D,ee],A=new pd,j=null,ne=null;function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}j=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new mi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new mi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new mi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?N:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new or(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new oc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new or(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=ee.near=D.near=t,A.far=ee.far=D.far=n,(j!==A.near||ne!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,ee.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let P=null,se=new ef;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new nd,o.layers.enable(n),o.viewport=new ir,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},v_=new lr,y_=new W;y_.set(-1,0,0,0,1,0,0,0,1);function b_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function x_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C_=null,w_=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=v}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let g=p,y=new Set([oe,ae,re]),b=new Set([v,C,x,O,E,D]),S=new Uint32Array(4),w=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ne=!1,P=null,se=null,F=null,ce=null;this._outputColorSpace=yt;let I=0,le=0,ue=null,de=-1,fe=null,pe=new ir,me=new ir,he=null,ge=new G(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ir(0,0,ve,ye),we=new ir(0,0,ve,ye),Te=!1,Ee=new tc,et=new rc,tt=!1,nt=!1,rt=new lr,it=new U,at=new ir,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,en,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),B(`WebGLRenderer: `+e.message),e}function un(){ut=new op(L),ut.init(),sn=new p_(L,ut),dt=new xf(L,ut,e,sn),R=new d_(L,ut),dt.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),se=L.createFramebuffer(),F=L.createFramebuffer(),ce=L.createFramebuffer(),ft=new lp(L),pt=new yg,mt=new f_(L,ut,R,pt,dt,sn,ft),ht=new ap(N),gt=new tf(L),cn=new yf(L,gt),_t=new sp(L,gt,ft,cn),vt=new dp(L,_t,gt,cn,ft),rn=new up(L,dt,mt),wt=new Sf(pt),bt=new vg(N,ht,ut,dt,cn,wt),xt=new b_(N,pt),St=new Cg,Ct=new n_(ut),nn=new vf(N,ht,R,vt,m,s),en=new u_(N,vt,dt),ln=new x_(L,ft,dt,R),an=new bf(L,ut,ft),on=new cp(L,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=pt,N.renderLists=St,N.shadowMap=en,N.state=R,N.info=ft}g!==1009&&(te=new pp(g,t.width,t.height,o,r,i));let V=new __(N,L);function dn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ne=!0}function fn(){tn(`WebGLRenderer: Context Restored.`),ne=!1;let e=ft.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ft.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function pn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function H(e){let t=e.target;t.removeEventListener(`dispose`,H),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}function mn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),tt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){V.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=y.has(t)}if(e){let e=ue.texture.type,t=b.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferuiv(L.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,L.clearBufferiv(L.COLOR,0,w))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),te!==null&&te.dispose(),nn.dispose(),St.dispose(),Ct.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),bt.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,gn),V.removeEventListener(`sessionend`,W),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=pt.get(r),x=A.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(A.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):Tn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let E=!1,D=!1,O=!1,k=w.getUniforms(),j=b.uniforms;if(R.useProgram(w.program)&&(O=D=E=!0),r.id!==de&&(de=r.id,D=!0),E||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(L,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&k.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&k.setValue(L,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&k.setValue(L,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){k.setOptional(L,i,`bindMatrix`),k.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(k.setOptional(L,i,`batchingTexture`),k.setValue(L,`batchingTexture`,i._matricesTexture,mt),k.setOptional(L,i,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),k.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&rn.update(i,n,w),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(C_===null&&(C_=new ws(S_,16,16,ie,T),C_.name=`DFG_LUT`,C_.minFilter=h,C_.magFilter=h,C_.wrapS=u,C_.wrapT=u,C_.generateMipmaps=!1,C_.needsUpdate=!0),C_)),D){if(k.setValue(L,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,be,ye,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bh.upload(L,En(b),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bh.upload(L,En(b),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,i.center),k.setValue(L,`modelViewMatrix`,i.modelViewMatrix),k.setValue(L,`normalMatrix`,i.normalMatrix),k.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let d=n.drawRange,f=n.attributes.position,p=d.start*l,m=(d.start+d.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let g=m-p;if(g<0||g===1/0)return;cn.setup(i,r,s,n,c);let _,v=an;if(c!==null&&(_=gt.get(c),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),A=Ct.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),nt=this.localClippingEnabled,(tt=wt.init(this.clippingPlanes,nt))===!0&&wt.setGlobalState(this.clippingPlanes,t),P!==null&&en.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){_n.stop()}function W(){_n.start()}let _n=new ef;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),tt===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&nn.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),tt===!0&&wt.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,H),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=bt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,V.setAnimationLoop(e),e===null?_n.stop():_n.start()},V.addEventListener(`sessionstart`,gn),V.addEventListener(`sessionend`,W),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;P!==null&&P.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=te!==null&&(ue===null||n)&&te.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),A=Ct.get(e,M.length),A.init(t),A.state.textureUnits=mt.getTextureUnits(),M.push(A),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,Tt,t.reversedDepth),nt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,nt),k=St.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(A.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1)&&nn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&wt.beginShadows();let i=A.state.shadowsArray;if(en.render(i,e,t),tt===!0&&wt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(k,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),st&&nn.render(e),yn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&te.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(A=M[M.length-1],mt.setTextureUnits(A.state.textureUnits),tt===!0&&wt.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,I=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=se),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=pt.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,F),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){I=0,le=0,ue=null,R.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},T_={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},E_=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},e1=new sd(-1,1,1,-1,0,1),t1=new class extends yo{constructor(){super(),this.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new io([0,2,0,0,2,0],2))}},n1=class{constructor(e){this._mesh=new Ss(t1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},r1=class extends E_{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _l?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ml.clone(e.uniforms),this.material=new _l({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new n1(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},i1=class extends E_{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},a1=class extends E_{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},o1=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new r1(T_),this.copyPass.material.blending=0,this.timer=new md}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}i1!==void 0&&(r instanceof i1?n=!0:r instanceof a1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},s1=class extends E_{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},c1={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},l1=class e extends E_{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(i,a,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new or(i,a,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new or(i,a,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=c1;this.highPassUniforms=ml.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _l({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ml.clone(T_.uniforms),this.blendMaterial=new _l({uniforms:this.copyUniforms,vertexShader:T_.vertexShader,fragmentShader:T_.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new is,this._fsQuad=new n1(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _l({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new _l({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};l1.BlurDirectionX=new H(1,0),l1.BlurDirectionY=new H(0,1);var u1={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},d1=class extends E_{constructor(){super(),this.isOutputPass=!0,this.uniforms=ml.clone(u1.uniforms),this.material=new vl({name:u1.name,uniforms:this.uniforms,vertexShader:u1.vertexShader,fragmentShader:u1.fragmentShader}),this._fsQuad=new n1(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},f1=class{constructor(e){this.canvas=e,this.renderer=new w_({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1,alpha:!1}),this.renderer.outputColorSpace=yt,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.setClearColor(66e4,1),this.scene=new xi,this.camera=new nd(60,1,.12,2600),this.camera.position.set(0,3,10),this.quality=`high`,this.composer=null,this.bloomPass=null,this.fps=60,this._frameTimes=[],this.resize()}applyPixelRatio(){let e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight,r;r=this.quality===`low`?Math.min(e,1)*.72:this.quality===`medium`?Math.min(e,1.2):Math.min(e,1.6);let i=this.quality===`high`?34e5:this.quality===`medium`?22e5:11e5;t*n*r*r>i&&(r=Math.sqrt(i/(t*n))),this.renderer.setPixelRatio(Math.max(.5,r)),this.renderer.setSize(t,n,!1)}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.applyPixelRatio(),this.composer&&(this.composer.setSize(e,t),this.bloomPass&&this.bloomPass.setSize(e,t))}setQuality(e){this.quality=e;let t=e===`high`;if(this.renderer.shadowMap.enabled=e!==`low`,this.renderer.shadowMap.needsUpdate=!0,this.applyPixelRatio(),t){if(!this.composer){let e=window.innerWidth,t=window.innerHeight;this.composer=new o1(this.renderer),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),this.renderPass=new s1(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new l1(new H(e,t),.32,.55,.86),this.composer.addPass(this.bloomPass),this.composer.addPass(new d1)}this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(window.innerWidth,window.innerHeight)}else this.composer=null,this.bloomPass=null}render(e){this._frameTimes.length>40&&this._frameTimes.shift(),e>0&&this._frameTimes.push(e);let t=this._frameTimes.reduce((e,t)=>e+t,0)/Math.max(1,this._frameTimes.length);this.fps=t>0?1/t:60,this.composer?this.composer.render(e):this.renderer.render(this.scene,this.camera)}},p1=(e,t,n)=>Math.max(t,Math.min(n,e)),m1=(e,t,n)=>e+(t-e)*n,h1=(e,t,n,r)=>m1(e,t,1-Math.exp(-n*r)),g1=(e,t,n)=>{let r=p1((n-e)/(t-e),0,1);return r*r*(3-2*r)};function _1(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function v1(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function y1(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function b1(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function x1(e,t,n,r,i,a,o,s=200){let c=[o.minX,o.minY??0,o.minZ],l=[o.maxX,o.maxY??50,o.maxZ],u=[e,t,n],d=[r,i,a],f=0,p=s;for(let e=0;e<3;e++)if(Math.abs(d[e])<1e-8){if(u[e]<c[e]||u[e]>l[e])return 1/0}else{let t=(c[e]-u[e])/d[e],n=(l[e]-u[e])/d[e];if(t>n){let e=t;t=n,n=e}if(f=Math.max(f,t),p=Math.min(p,n),f>p)return 1/0}return f>1e-5?f:p>1e-5?0:1/0}function S1(e,t,n,r,i,a,o,s=200){let c=s;for(let s=0;s<o.length;s++){let l=x1(e,t,n,r,i,a,o[s],c);l<c&&(c=l)}return c}var C1=e=>new G(e),w1={dayTop:C1(`#1d5aa6`),dayHor:C1(`#a9cdec`),setTop:C1(`#2a3c78`),setHor:C1(`#ff9550`),nightTop:C1(`#030711`),nightHor:C1(`#0d1a33`),daySun:C1(`#fff3da`),setSun:C1(`#ff9a4a`),moon:C1(`#9db8ff`),dayHemiSky:C1(`#c2dcff`),setHemiSky:C1(`#ffc18c`),nightHemiSky:C1(`#2e4374`),dayHemiGnd:C1(`#746a58`),setHemiGnd:C1(`#5a4040`),nightHemiGnd:C1(`#0c1018`),dayFog:C1(`#b6d4ea`),setFog:C1(`#e79a6a`),nightFog:C1(`#0b1528`)},T1=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 mv = viewMatrix * vec4(position + cameraPosition, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w;
}`,E1=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 groundColor;
uniform vec3 sunColor;
uniform vec3 moonColor;
uniform vec3 sunDir;
uniform vec3 moonDir;
uniform float starAlpha;
uniform float sunGlow;
varying vec3 vDir;
float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  float t = pow(h, 0.52);
  vec3 col = mix(horizonColor, topColor, t);
  col = mix(col, groundColor, smoothstep(0.0, -0.1, d.y));
  vec3 sd3 = normalize(sunDir);
  float sd = max(dot(d, sd3), 0.0);
  float sunUp = smoothstep(-0.14, 0.02, sd3.y);
  col += sunColor * (pow(sd, 6.0) * 0.2 + pow(sd, 48.0) * 0.42 + pow(sd, 900.0) * 4.0) * sunGlow * sunUp;
  // horizon haze band
  float band = exp(-abs(d.y) * 16.0);
  col += sunColor * band * (0.12 + 0.28 * pow(max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(sd3.x, 0.0, sd3.z))), 0.0), 3.0)) * sunGlow * sunUp;
  vec3 md = normalize(moonDir);
  float mdot = max(dot(d, md), 0.0);
  float moonVis = starAlpha;
  col += moonColor * (smoothstep(0.99925, 0.99955, mdot) * 2.4 + pow(mdot, 180.0) * 0.22 + pow(mdot, 12.0) * 0.05) * moonVis;
  // stars
  vec3 sp = floor(d * 300.0);
  float sh = hash3(sp);
  float star = step(0.9968, sh) * (0.45 + 0.55 * hash3(sp + 7.3));
  star *= smoothstep(0.02, 0.28, d.y) * starAlpha;
  col += vec3(0.82, 0.9, 1.0) * star;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,e0=class{constructor(e){this.scene=e,this.uniforms={topColor:{value:new G},horizonColor:{value:new G},groundColor:{value:new G},sunColor:{value:new G},moonColor:{value:w1.moon.clone()},sunDir:{value:new U(0,1,0)},moonDir:{value:new U(0,-1,0)},starAlpha:{value:0},sunGlow:{value:1}};let t=new cl(1500,32,20),n=new _l({vertexShader:T1,fragmentShader:E1,uniforms:this.uniforms,side:1,depthWrite:!1,depthTest:!0,fog:!1});this.dome=new Ss(t,n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,this.dome.name=`sky-dome`,e.add(this.dome),this.hemi=new _u(0xbfd9ff,7300437,1),e.add(this.hemi),this.sun=new ld(0xfff2d8,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=190,this.sun.shadow.bias=-25e-5,this.sun.shadow.normalBias=.045,e.add(this.sun),e.add(this.sun.target),this.shadowExtent=34,this._setShadowExtent(34),this.fill=new ld(7311312,0),e.add(this.fill),e.add(this.fill.target),this.fog=new bi(0xa9cdec,130,960),e.fog=this.fog,this.env={hour:12,sunY:1,dayFactor:1,nightFactor:0,sunsetFactor:0,sunDir:new U(0,1,.2),moonDir:new U(0,-1,-.2),exposure:1},this._c1=new G,this._c2=new G,this._dir=new U(0,1,.2),this._white=new G(0xffffff),this.setQuality(`high`)}_setShadowExtent(e){let t=this.sun.shadow.camera;t.left=-e,t.right=e,t.top=e,t.bottom=-e,t.updateProjectionMatrix()}setQuality(e){this.quality=e,e===`low`?(this.sun.castShadow=!1,this.sun.shadow.mapSize.set(512,512)):(e===`medium`?(this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.shadowExtent=26,this._setShadowExtent(26)):(this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.shadowExtent=34,this._setShadowExtent(34)),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}static sunElevation(e){return Math.sin((e-6)/12*Math.PI)}update(e,t,n,r=0){let i=(e-6)/12*Math.PI,a=Math.sin(i),o=this.env.sunDir.set(-Math.cos(i)*.92,a*.95,.3+.16*Math.sin(i)).normalize(),s=this.env.moonDir.set(.28,.62,.36).normalize(),c=(e+12)%24/24*Math.PI;s.set(Math.cos(c)*.55,.58+.2*Math.sin(c),.38).normalize();let l=g1(-.06,.22,a),u=g1(.1,-.16,a),d=p1(1-Math.abs(a)/.36,0,1)*+(a>-.3);this.env.hour=e,this.env.sunY=a,this.env.dayFactor=l,this.env.nightFactor=u,this.env.sunsetFactor=d;let f=this.uniforms;this._mix3(w1.nightTop,w1.dayTop,w1.setTop,l,d,f.topColor.value),this._mix3(w1.nightHor,w1.dayHor,w1.setHor,l,d,f.horizonColor.value),this._mix3(w1.nightFog,w1.dayFog,w1.setFog,l,d,this.fog.color),this._c1.copy(w1.nightHor).lerp(w1.nightTop,.6),f.groundColor.value.copy(this._c1),this._mix3(w1.moon,w1.daySun,w1.setSun,l,d,f.sunColor.value),f.sunDir.value.copy(o),f.moonDir.value.copy(s),f.starAlpha.value=u**1.4,f.sunGlow.value=.25+.75*l+.9*d,this._mix3(w1.nightHemiSky,w1.dayHemiSky,w1.setHemiSky,l,d,this.hemi.color),this._mix3(w1.nightHemiGnd,w1.dayHemiGnd,w1.setHemiGnd,l,d,this.hemi.groundColor),this.hemi.intensity=m1(.62,1.15,l)+.22*u;let p=l*m1(3.1,2.25,d*.8),m=+u;if(a>0?(this.sun.color.copy(f.sunColor.value).lerp(this._white,.25*l*(1-d)),this.sun.intensity=p,this._dir.copy(o)):(this.sun.color.copy(w1.moon),this.sun.intensity=m,this._dir.copy(s)),this.fill.color.set(7311312),this.fill.intensity=.12+.28*u,this.fill.position.set(-this._dir.x*40,30,-this._dir.z*40),t&&(this.fill.target.position.set(t.x,0,t.z),this.fill.target.updateMatrixWorld()),t){let e=this.quality===`high`?2:4,n=Math.round(t.x/e)*e,r=Math.round(t.z/e)*e;this.sun.position.set(n+this._dir.x*75,Math.max(12,this._dir.y*75),r+this._dir.z*75),this.sun.target.position.set(n,t.y||0,r),this.sun.target.updateMatrixWorld()}return n&&this.dome.position.copy(n.position),this.env.exposure=m1(1,1.12,u)+.03*d,this.fog.near=m1(130,90,u),this.fog.far=m1(980,760,u),this.env}_mix3(e,t,n,r,i,a){return a.copy(e).lerp(t,r),a.lerp(n,i*.88*Math.max(r,.35)),a}},t0={forward:[`KeyW`,`ArrowUp`],back:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],run:[`ShiftLeft`,`ShiftRight`],jump:[`Space`],handbrake:[`Space`],confirm:[`Space`,`Enter`],interact:[`KeyE`],vehicle:[`KeyF`],menu:[`Escape`],phone:[`Tab`],horn:[`KeyH`],radio:[`KeyR`]},n0=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`]),r0=class{constructor(){this.keys=new Set,this.justPressed=new Set,this.virtualDown={},this.virtualPressed=new Set,this.runToggle=!1,this.moveVec={x:0,y:0},this.lookDX=0,this.lookDY=0,this.zoomDelta=0,this.dragging=!1,this.canLock=()=>!1,this.sensitivity=1,this.invertY=!1,this.touchMode=!1,this.lookPointer=null,this.joyPointer=null,this._bound=!1}detectTouch(){let e=new URLSearchParams(location.search);return e.get(`touch`)===`1`||e.get(`touch`)!==`0`&&!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches)&&navigator.maxTouchPoints>0}attach(){if(this._bound)return;this._bound=!0,this.touchMode=this.detectTouch(),window.addEventListener(`keydown`,e=>{let t=e.target&&e.target.tagName||``;t!==`INPUT`&&t!==`SELECT`&&t!==`TEXTAREA`&&(n0.has(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.justPressed.add(e.code),this.keys.add(e.code))}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keys.clear()});let e=document.getElementById(`game`);e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`mousedown`,t=>{if(t.button===0&&(this.dragging=!0,this.canLock()&&document.pointerLockElement!==e))try{let t=e.requestPointerLock?.();t&&t.catch&&t.catch(()=>{})}catch{}}),window.addEventListener(`mouseup`,()=>{this.dragging=!1}),window.addEventListener(`mousemove`,t=>{if(this.touchMode)return;let n=document.pointerLockElement===e;if(!n&&!this.dragging)return;let r=t.movementX||0,i=t.movementY||0,a=n?1:1.15;this.lookDX+=r*a,this.lookDY+=i*a}),e.addEventListener(`wheel`,e=>{this.zoomDelta+=Math.sign(e.deltaY),e.preventDefault()},{passive:!1}),this._setupJoystick(),this._setupLookZone(),this._setupButton(`tb-jump`,`jump`),this._setupButton(`tb-interact`,`interact`),this._setupButton(`tb-exit`,`vehicle`);let t=document.getElementById(`tb-run`);t&&t.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.runToggle=!this.runToggle,t.classList.toggle(`on`,this.runToggle)})}_setupJoystick(){let e=document.getElementById(`joystick`),t=document.getElementById(`joy-knob`),n=document.getElementById(`joy-base`);if(!e||!t||!n)return;let r=()=>{this.joyPointer=null,this.moveVec.x=0,this.moveVec.y=0,t.style.transform=`translate(0px, 0px)`,e.classList.remove(`active`)};e.addEventListener(`pointerdown`,r=>{if(this.joyPointer===null){r.preventDefault(),this.joyPointer=r.pointerId;try{e.setPointerCapture?.(r.pointerId)}catch{}e.classList.add(`active`),this._moveJoystick(r,n,t,44)}}),e.addEventListener(`pointermove`,e=>{e.pointerId===this.joyPointer&&(e.preventDefault(),this._moveJoystick(e,n,t,44))});let i=e=>{e.pointerId===this.joyPointer&&r()};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`lostpointercapture`,i)}_moveJoystick(e,t,n,r){let i=t.getBoundingClientRect(),a=i.left+i.width/2,o=i.top+i.height/2,s=e.clientX-a,c=e.clientY-o,l=Math.hypot(s,c),u=i.width*.36;l>u&&(s=s/l*u,c=c/l*u),n.style.transform=`translate(${s}px, ${c}px)`;let d=s/u,f=c/u,p=Math.hypot(d,f);if(p<.14){this.moveVec.x=0,this.moveVec.y=0;return}let m=Math.min(1,(p-.14+.04)/.86);this.moveVec.x=d/p*m,this.moveVec.y=-f/p*m}_setupLookZone(){let e=document.getElementById(`look-zone`);if(!e)return;e.addEventListener(`pointerdown`,t=>{if(this.lookPointer===null){t.preventDefault(),this.lookPointer=t.pointerId;try{e.setPointerCapture?.(t.pointerId)}catch{}this._lookLast={x:t.clientX,y:t.clientY}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.lookPointer||!this._lookLast)return;e.preventDefault();let t=e.clientX-this._lookLast.x,n=e.clientY-this._lookLast.y;this._lookLast={x:e.clientX,y:e.clientY},this.lookDX+=t*1.25,this.lookDY+=n*1.25});let t=e=>{e.pointerId===this.lookPointer&&(this.lookPointer=null,this._lookLast=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`lostpointercapture`,t)}_setupButton(e,t){let n=document.getElementById(e);if(!n)return;let r=e=>{e.preventDefault(),e.stopPropagation(),this.pressVirtual(t),n.classList.add(`on`)},i=e=>{e.preventDefault(),this.releaseVirtual(t),n.classList.remove(`on`)};n.addEventListener(`pointerdown`,r),n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i),n.addEventListener(`pointerleave`,e=>{e.buttons&&i(e)})}pressVirtual(e){this.virtualDown[e]=!0,this.virtualPressed.add(e)}releaseVirtual(e){this.virtualDown[e]=!1}down(e){if(this.virtualDown[e]||e===`run`&&this.runToggle)return!0;let t=t0[e];if(!t)return!1;for(let e of t)if(this.keys.has(e))return!0;return!1}wasPressed(e){if(this.virtualPressed.has(e))return!0;let t=t0[e];if(!t)return!1;for(let e of t)if(this.justPressed.has(e))return!0;return!1}consumeLook(){let e=this.lookDX,t=this.lookDY;return this.lookDX=0,this.lookDY=0,{dx:e,dy:t}}consumeZoom(){let e=this.zoomDelta;return this.zoomDelta=0,e}endFrame(){this.justPressed.clear(),this.virtualPressed.clear()}moveAxes(){let e=0,t=0;(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e+=1),(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e,(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(t+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--t,this.touchMode&&(e+=this.moveVec.x,t+=this.moveVec.y);let n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,y:t,mag:Math.min(1,n)}}clearTransient(){this.justPressed.clear(),this.virtualPressed.clear(),this.lookDX=0,this.lookDY=0,this.zoomDelta=0,this.dragging=!1}setRunToggle(e){this.runToggle=!!e,document.getElementById(`tb-run`)?.classList.toggle(`on`,this.runToggle)}},i0=class{constructor(){this.ctx=null,this.master=null,this.volume=.7,this.radioVolume=.7,this.muted=!1,this.noiseBuf=null,this._lastStep=0,this.engine=null}unlock(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{});else try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(this.ctx.destination);let t=Math.floor(this.ctx.sampleRate*.6),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;this.noiseBuf=n}catch{this.ctx=null}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.muted?0:this.volume)}setMuted(e){this.muted=!!e,this.master&&(this.master.gain.value=this.muted?0:this.volume)}setRadioVolume(e){this.radioVolume=Math.max(0,Math.min(1,e))}_tone(e,t,n=`sine`,r=.12,i=null,a=0){if(this.ctx&&!this.muted)try{let o=this.ctx.currentTime+a,s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=n,s.frequency.setValueAtTime(e,o),i&&s.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),o+Math.min(.02,t*.25)),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c),c.connect(this.master),s.start(o),s.stop(o+t+.03)}catch{}}_noise(e,t=.15,n=900,r=.8,i=`bandpass`,a=0){if(this.ctx&&!this.muted&&this.noiseBuf)try{let o=this.ctx.currentTime+a,s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;let c=this.ctx.createBiquadFilter();c.type=i,c.frequency.value=n,c.Q.value=r;let l=this.ctx.createGain();l.gain.setValueAtTime(t,o),l.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(c),c.connect(l),l.connect(this.master),s.start(o),s.stop(o+e+.03)}catch{}}ui(){this._tone(620,.08,`triangle`,.07,880)}uiBack(){this._tone(520,.09,`triangle`,.06,380)}footstep(e,t=`world`,n){let r=performance.now();if(r-this._lastStep<130)return;this._lastStep=r;let i=t!==`world`;this._noise(e?.09:.075,i?.09:.075,i?320:480+Math.random()*240,1.1),i&&this._tone(72+Math.random()*12,.08,`sine`,.05)}jump(){this._tone(230,.16,`sine`,.08,380),this._noise(.08,.04,900)}land(){this._noise(.14,.14,180,.6,`lowpass`),this._tone(64,.12,`sine`,.09)}door(){this._noise(.24,.09,260,.7,`lowpass`),this._tone(110,.2,`triangle`,.06,70)}pickup(){this._tone(660,.1,`triangle`,.09,990),this._tone(990,.14,`triangle`,.07,1320,.07)}cash(){this._tone(880,.1,`triangle`,.08,1320),this._tone(1320,.12,`triangle`,.07,1760,.07),this._tone(1760,.22,`triangle`,.06,1760,.14)}mission(){this._tone(392,.22,`triangle`,.09,392),this._tone(523,.22,`triangle`,.09,523,.14),this._tone(659,.26,`triangle`,.09,659,.28),this._tone(784,.5,`triangle`,.1,784,.42)}fail(){this._tone(330,.3,`sawtooth`,.06,160)}crash(){this._noise(.25,.2,220,.7,`lowpass`),this._tone(90,.2,`square`,.06,50)}horn(){this._tone(390,.32,`square`,.05),this._tone(494,.32,`square`,.035)}splash(){this._noise(.5,.15,700,.4,`lowpass`)}radio(){this._tone(1240,.06,`square`,.035),this._noise(.12,.03,1800,1)}startEngine(){if(this.ctx&&!this.engine)try{let e=this.ctx.createOscillator(),t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),r=this.ctx.createGain();e.type=`sawtooth`,t.type=`triangle`,e.frequency.value=52,t.frequency.value=26,n.type=`lowpass`,n.frequency.value=320,n.Q.value=2.2,r.gain.value=1e-4,e.connect(n),t.connect(n),n.connect(r),r.connect(this.master),e.start(),t.start(),this.engine={o1:e,o2:t,f:n,g:r}}catch{this.engine=null}}setEngine(e,t){if(this.engine&&this.ctx)try{let n=this.ctx.currentTime,r=46+e*115+(t?12:0);this.engine.o1.frequency.setTargetAtTime(r,n,.08),this.engine.o2.frequency.setTargetAtTime(r*.5,n,.08),this.engine.f.frequency.setTargetAtTime(260+e*900+(t?220:0),n,.1);let i=(.035+.05*e+(t?.025:0))*this.radioVolume;this.engine.g.gain.setTargetAtTime(Math.max(1e-4,i),n,.1)}catch{}}stopEngine(){if(this.engine){try{let{o1:e,o2:t,g:n}=this.engine,r=this.ctx.currentTime;n.gain.setTargetAtTime(1e-4,r,.08),e.stop(r+.5),t.stop(r+.5)}catch{}this.engine=null}}},a0=4,o0=new Map;function s0(e,{repeat:t=!0,srgb:n=!0,aniso:r=!0}={}){let i=new ac(e);return i.wrapS=i.wrapT=t?l:u,n&&(i.colorSpace=yt),r&&(i.anisotropy=a0),i.needsUpdate=!0,i}function c0(e,t,n,r,i=1,a=!0){let o=e.getImageData(0,0,t,n),s=o.data,c=v1(i);for(let e=0;e<s.length;e+=4)if(a){let t=(c()-.5)*r;s[e]=Math.max(0,Math.min(255,s[e]+t)),s[e+1]=Math.max(0,Math.min(255,s[e+1]+t)),s[e+2]=Math.max(0,Math.min(255,s[e+2]+t))}else s[e]=Math.max(0,Math.min(255,s[e]+(c()-.5)*r)),s[e+1]=Math.max(0,Math.min(255,s[e+1]+(c()-.5)*r)),s[e+2]=Math.max(0,Math.min(255,s[e+2]+(c()-.5)*r));e.putImageData(o,0,0)}function l0(e,t,n,r,i,a,o=1){let s=v1(a);for(let a=0;a<r;a++){e.fillStyle=i[Math.floor(s()*i.length)];let r=o*(.5+s());e.fillRect(s()*t,s()*n,r,r)}}function u0(e,t,n,r,i,a=`rgba(15,15,15,0.45)`,o=1.2){let s=v1(i);e.strokeStyle=a,e.lineWidth=o,e.beginPath(),e.moveTo(t,n);let c=s()*Math.PI*2,l=Math.max(3,Math.floor(r/8));for(let r=0;r<l;r++)c+=(s()-.5)*.9,t+=Math.cos(c)*8,n+=Math.sin(c)*8,e.lineTo(t,n),s()<.18&&(e.moveTo(t,n),e.lineTo(t+(s()-.5)*22,n+(s()-.5)*22),e.moveTo(t,n));e.stroke()}function d0(e,t,n,r,i){e.fillStyle=i[0],e.fillRect(0,0,t,n),c0(e,t,n,20,r);let a=n/8,o=t/8,s=v1(r+1);for(let t=0;t<8;t++){let n=t%2*o*.5;for(let r=-1;r<9;r++)e.fillStyle=i[1+Math.floor(s()*(i.length-1))],e.beginPath(),e.roundRect(r*o+n+1,t*a+1,o-2,a+4,[2,2,12,12]),e.fill(),e.fillStyle=`rgba(0,0,0,0.18)`,e.fillRect(r*o+n+1,t*a+a-3,o-2,4),e.fillStyle=`rgba(255,255,255,0.10)`,e.fillRect(r*o+n+4,t*a+4,o-10,3)}l0(e,t,n,500,[`rgba(30,30,20,0.2)`,`rgba(230,220,190,0.16)`],r+4,1.5)}function f0(e,t,n,r,i=[116,76,44]){e.fillStyle=`rgb(${i[0]},${i[1]},${i[2]})`,e.fillRect(0,0,t,n);let a=v1(r),o=n/8;for(let n=0;n<8;n++){let r=(a()-.5)*24;e.fillStyle=`rgb(${i[0]+r},${i[1]+r*.8},${i[2]+r*.6})`,e.fillRect(0,n*o+1,t,o-2);for(let r=0;r<26;r++){let r=n*o+a()*o;e.strokeStyle=`rgba(${35+a()*30},${22+a()*20},${10+a()*10},${.12+a()*.18})`,e.lineWidth=1,e.beginPath(),e.moveTo(0,r),e.bezierCurveTo(t*.3,r+(a()-.5)*6,t*.6,r+(a()-.5)*6,t,r+(a()-.5)*4),e.stroke()}e.fillStyle=`rgba(20,12,6,0.55)`,e.fillRect(0,n*o,t,2),e.fillStyle=`rgba(25,15,8,0.55)`,e.fillRect(a()*t,n*o+o*.5-2,3,3)}}function p0(e,t,n,r,i=`#d9d4c8`,a=`#8d887e`,o=8){e.fillStyle=a,e.fillRect(0,0,t,n);let s=t/o;for(let t=0;t<o;t++)for(let n=0;n<o;n++){let a=v1(r+t*23+n*11)();e.fillStyle=i,e.globalAlpha=.86+a*.14,e.fillRect(t*s+2,n*s+2,s-4,s-4)}e.globalAlpha=1,c0(e,t,n,8,r+1)}function m0(e,t,n=512,r=512,i={}){if(o0.has(e))return o0.get(e);let a=b1(n,r);t(a.getContext(`2d`),n,r);let o=s0(a,i);return o0.set(e,o),o}function h0(e,t,n=512,r=512,i={}){let a=`bump:`+e;if(o0.has(a))return o0.get(a);let o=b1(n,r);t(o.getContext(`2d`),n,r);let s=s0(o,{...i,srgb:!1,repeat:i.repeat??!0});return o0.set(a,s),s}var J={asphalt:()=>m0(`asphalt`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#2b2e33`,e.fillRect(0,0,t,n),c0(e,t,n,34,r),l0(e,t,n,3400,[`#3b3f46`,`#23262a`,`#474b52`,`#1f2225`],108,1.2);let i=v1(104);for(let r=0;r<3;r++)e.fillStyle=`rgba(20,22,25,0.22)`,e.fillRect(i()*t,i()*n,60+i()*100,30+i()*50),e.strokeStyle=`rgba(80,84,90,0.15)`,e.lineWidth=2,e.strokeRect(i()*t,i()*n,50+i()*90,25+i()*40);for(let a=0;a<5;a++)u0(e,i()*t,i()*n,45+i()*50,r+a,`rgba(10,11,12,0.55)`,1.1);for(let r=0;r<3;r++){let r=e.createRadialGradient(i()*t,i()*n,2,i()*t,i()*n,50);r.addColorStop(0,`rgba(10,10,12,0.3)`),r.addColorStop(1,`rgba(10,10,12,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}}(e,t,n,101)),asphaltBump:()=>h0(`asphalt`,(e,t,n)=>{e.fillStyle=`#777`,e.fillRect(0,0,t,n),c0(e,t,n,110,303);let r=v1(55);for(let i=0;i<8e3;i++)e.fillStyle=r()>.5?`#bbb`:`#333`,e.fillRect(r()*t,r()*n,2,2)}),sidewalk:()=>m0(`sidewalk`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#98958e`,e.fillRect(0,0,t,n),c0(e,t,n,22,r);let i=t/4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let a=148+Math.floor(v1(r+t*17+n*31)()*18);e.fillStyle=`rgb(${a},${a-3},${a-8})`,e.fillRect(t*i+2,n*i+2,i-4,i-4)}l0(e,t,n,1500,[`rgba(50,48,45,0.25)`,`rgba(220,216,206,0.22)`,`rgba(90,86,80,0.2)`],203,1.3);let a=v1(206);for(let r=0;r<4;r++){let r=e.createRadialGradient(a()*t,a()*n,3,a()*t,a()*n,70);r.addColorStop(0,`rgba(55,50,42,0.22)`),r.addColorStop(1,`rgba(55,50,42,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}u0(e,70,20,150,212,`rgba(40,38,34,0.38)`,1.2),e.strokeStyle=`rgba(55,52,48,0.55)`,e.lineWidth=4;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*i,0),e.lineTo(r*i,n),e.stroke(),e.beginPath(),e.moveTo(0,r*i),e.lineTo(t,r*i),e.stroke()}(e,t,n,201)),sidewalkBump:()=>h0(`sidewalk`,(e,t,n)=>{e.fillStyle=`#909090`,e.fillRect(0,0,t,n),e.strokeStyle=`#333`,e.lineWidth=5;let r=t/4;for(let i=0;i<=4;i++)e.beginPath(),e.moveTo(i*r,0),e.lineTo(i*r,n),e.stroke(),e.beginPath(),e.moveTo(0,i*r),e.lineTo(t,i*r),e.stroke()}),concrete:()=>m0(`concrete`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#a5a198`,e.fillRect(0,0,t,n),c0(e,t,n,24,r);let i=v1(302);for(let r=0;r<8;r++){let r=i()*t,a=e.createLinearGradient(r,0,r+30,0);a.addColorStop(0,`rgba(50,48,44,0)`),a.addColorStop(.5,`rgba(50,48,44,0.14)`),a.addColorStop(1,`rgba(50,48,44,0)`),e.fillStyle=a,e.fillRect(r,i()*n*.4,30+i()*30,60+i()*200)}u0(e,i()*t,30,110,305)}(e,t,n,301)),concreteBump:()=>h0(`concrete`,(e,t,n)=>{e.fillStyle=`#888`,e.fillRect(0,0,t,n),c0(e,t,n,80,302)}),brick:()=>m0(`brick`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#b5aa99`,e.fillRect(0,0,t,n),c0(e,t,n,22,r);let i=n/12,a=t/4,o=v1(403);for(let t=0;t<12;t++){let n=t%2*a*.5;for(let r=-1;r<5;r++){let s=104+Math.floor(o()*44),c=s-22+Math.floor(o()*18),l=s-44+Math.floor(o()*20);e.fillStyle=`rgb(${s},${c},${Math.max(40,l)})`,e.fillRect(r*a+n+3,t*i+3,a-6,i-6),e.fillStyle=`rgba(255,220,190,0.08)`,e.fillRect(r*a+n+3,t*i+3,a-6,2),e.fillStyle=`rgba(20,10,8,0.16)`,e.fillRect(r*a+n+3,t*i+i-5,a-6,2)}}l0(e,t,n,1e3,[`rgba(20,15,12,0.25)`,`rgba(230,210,185,0.15)`],409,1.2);for(let r=0;r<5;r++){let r=o()*t,i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`rgba(30,25,20,0.22)`),i.addColorStop(1,`rgba(30,25,20,0)`),e.fillStyle=i,e.fillRect(r,0,8+o()*24,n*(.3+o()*.4))}}(e,t,n,401)),brickBump:()=>h0(`brick`,(e,t,n)=>{e.fillStyle=`#333`,e.fillRect(0,0,t,n);let r=n/12,i=t/4;for(let t=0;t<12;t++){let n=t%2*i*.5;for(let a=-1;a<5;a++)e.fillStyle=`#d0d0d0`,e.fillRect(a*i+n+4,t*r+4,i-8,r-8)}}),plaster:()=>m0(`plaster`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#e4dfd4`,e.fillRect(0,0,t,n),c0(e,t,n,16,r);let i=v1(504);for(let r=0;r<7;r++){let r=i()*t,a=i()*n,o=40+i()*90,s=e.createRadialGradient(r,a,2,r,a,o);s.addColorStop(0,`rgba(85,78,65,0.14)`),s.addColorStop(1,`rgba(85,78,65,0)`),e.fillStyle=s,e.fillRect(r-o,a-o,o*2,o*2)}for(let r=0;r<3;r++){let r=i()*t,a=e.createLinearGradient(0,0,0,n*.6);a.addColorStop(0,`rgba(70,62,48,0.22)`),a.addColorStop(1,`rgba(70,62,48,0)`),e.fillStyle=a,e.fillRect(r,0,10+i()*22,n*.6)}for(let a=0;a<3;a++)u0(e,i()*t,i()*n,60+i()*50,r+a*5,`rgba(60,55,48,0.35)`,1)}(e,t,n,501)),plasterBump:()=>h0(`plaster`,(e,t,n)=>{e.fillStyle=`#888`,e.fillRect(0,0,t,n),c0(e,t,n,46,502)}),roofTerracotta:()=>m0(`roofTerra`,(e,t,n)=>d0(e,t,n,601,[`#6e301f`,`#a84c31`,`#b65b3a`,`#94422b`,`#c06945`,`#7e3624`])),roofSlate:()=>m0(`roofSlate`,(e,t,n)=>d0(e,t,n,602,[`#2f3942`,`#485866`,`#3d4b58`,`#556675`,`#313d48`,`#62717e`])),roofTin:()=>m0(`roofTin`,(e,t,n)=>d0(e,t,n,603,[`#5a4a3a`,`#7f6b56`,`#8d6a4b`,`#6f5c49`,`#8b7d6d`,`#523f32`])),wood:()=>m0(`wood`,(e,t,n)=>f0(e,t,n,701)),woodDark:()=>m0(`woodDark`,(e,t,n)=>f0(e,t,n,702,[74,48,29])),woodLight:()=>m0(`woodLight`,(e,t,n)=>f0(e,t,n,703,[166,122,78])),grass:()=>m0(`grass`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#4e6b35`,e.fillRect(0,0,t,n);let i=v1(r),a=[`#5c7b3b`,`#3e592a`,`#6e8b44`,`#45622e`,`#7d9650`,`#354d25`];for(let r=0;r<9e3;r++){e.strokeStyle=a[Math.floor(i()*a.length)],e.globalAlpha=.45+i()*.4,e.lineWidth=1+i();let r=i()*t,o=i()*n,s=2+i()*5;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(i()-.5)*3,o-s),e.stroke()}e.globalAlpha=1;for(let r=0;r<5;r++){let r=i()*t,a=i()*n,o=30+i()*50,s=e.createRadialGradient(r,a,2,r,a,o);s.addColorStop(0,`rgba(128,113,62,0.42)`),s.addColorStop(1,`rgba(128,113,62,0)`),e.fillStyle=s,e.fillRect(r-o,a-o,o*2,o*2)}}(e,t,n,801)),grassBump:()=>h0(`grass`,(e,t,n)=>{e.fillStyle=`#777`,e.fillRect(0,0,t,n),c0(e,t,n,120,802)}),sand:()=>m0(`sand`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#c2a67a`,e.fillRect(0,0,t,n),c0(e,t,n,26,r);let i=v1(853);for(let r=0;r<30;r++){e.strokeStyle=`rgba(110,86,54,0.16)`,e.lineWidth=2,e.beginPath();let r=i()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+10,t*.6,r-10,t,r+4),e.stroke()}l0(e,t,n,2200,[`rgba(240,224,190,0.35)`,`rgba(100,78,50,0.25)`],854,1.2)}(e,t,n,851)),sandBump:()=>h0(`sand`,(e,t,n)=>{e.fillStyle=`#888`,e.fillRect(0,0,t,n),c0(e,t,n,70,852)}),paving:()=>m0(`paving`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#827f78`,e.fillRect(0,0,t,n),c0(e,t,n,14,r);let i=t/4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let a=128+Math.floor(v1(r+t*13+n*7)()*28);e.fillStyle=`rgb(${a},${a-2},${a-8})`,e.fillRect(t*i+2,n*i+2,i-4,i-4)}l0(e,t,n,1e3,[`rgba(40,38,34,0.2)`,`rgba(220,210,190,0.14)`],906,1.4)}(e,t,n,901)),metalPanel:()=>m0(`metalPanel`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#7f858a`,e.fillRect(0,0,t,n),c0(e,t,n,14,r);let i=t/16;for(let t=0;t<16;t++){let r=e.createLinearGradient(t*i,0,(t+1)*i,0);r.addColorStop(0,`rgba(30,32,35,0.5)`),r.addColorStop(.35,`rgba(220,224,228,0.28)`),r.addColorStop(.65,`rgba(120,125,130,0.1)`),r.addColorStop(1,`rgba(30,32,35,0.5)`),e.fillStyle=r,e.fillRect(t*i,0,i,n)}let a=v1(960);for(let r=0;r<10;r++){let r=a()*t,i=a()*n,o=e.createRadialGradient(r,i,2,r,i,30+a()*40);o.addColorStop(0,`rgba(96,52,28,0.4)`),o.addColorStop(1,`rgba(96,52,28,0)`),e.fillStyle=o,e.fillRect(r-70,i-70,140,140)}}(e,t,n,951)),interiorTile:()=>m0(`intTile`,(e,t,n)=>p0(e,t,n,1001,`#cfc6b3`,`#7b7365`,6)),bathTile:()=>m0(`bathTile`,(e,t,n)=>p0(e,t,n,1002,`#c3d4d8`,`#7f9aa0`,8)),kitchenTile:()=>m0(`kitchenTile`,(e,t,n)=>p0(e,t,n,1003,`#e3e0d7`,`#9d9990`,8)),roofFlat:()=>m0(`roofFlat`,(e,t,n)=>{e.fillStyle=`#5a5b5c`,e.fillRect(0,0,t,n),c0(e,t,n,42,1100);let r=v1(77);for(let i=0;i<6;i++)e.fillStyle=`rgba(20,20,22,0.25)`,e.fillRect(r()*t,r()*n,80+r()*80,40+r()*60)}),rug:()=>m0(`rug`,(e,t,n)=>function(e,t,n,r){e.fillStyle=`#6b2b2b`,e.fillRect(0,0,t,n),e.strokeStyle=`#c9a25e`,e.lineWidth=14,e.strokeRect(18,18,t-36,n-36),e.strokeStyle=`#1b2a44`,e.lineWidth=8,e.strokeRect(38,38,t-76,n-76),e.strokeStyle=`#d9b877`,e.lineWidth=3,e.strokeRect(54,54,t-108,n-108),e.save(),e.translate(t/2,n/2);for(let n=0;n<3;n++)e.rotate(Math.PI/4),e.fillStyle=n%2?`#1e3352`:`#c59a54`,e.fillRect(-t*.14*(1-n*.22),-t*.14*(1-n*.22),t*.28*(1-n*.22),t*.28*(1-n*.22));e.restore(),e.fillStyle=`#c9a25e`;for(let r=0;r<12;r++)e.beginPath(),e.arc(80+r%6*((t-160)/5),n-76+Math.floor(r/6)*0,8,0,7),e.fill();c0(e,t,n,14,r)}(e,t,n,1201),512,384,{repeat:!1}),fabric:()=>m0(`fabric`,(e,t,n)=>{e.fillStyle=`#d8d3c8`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=3)e.fillStyle=r%6?`rgba(0,0,0,0.06)`:`rgba(255,255,255,0.08)`,e.fillRect(0,r,t,1);for(let r=0;r<t;r+=3)e.fillStyle=r%6?`rgba(0,0,0,0.04)`:`rgba(255,255,255,0.05)`,e.fillRect(r,0,1,n);c0(e,t,n,12,1210)})},g0={glassBlue:{frame:`#1d2a35`,frame2:`#2b3e4e`,glassA:`#6c96b3`,glassB:`#1c3a51`,spandrel:`#243747`,mullion:`#15222c`,band:`#334c5e`,lit:[`#ffd596`,`#c8e6ff`,`#ffe9bf`]},glassTeal:{frame:`#173034`,frame2:`#254a4e`,glassA:`#65a4a6`,glassB:`#143a42`,spandrel:`#1f3f42`,mullion:`#10272a`,band:`#2a5558`,lit:[`#ffe0a8`,`#c6f0ff`]},darkGold:{frame:`#121419`,frame2:`#232733`,glassA:`#5b6577`,glassB:`#101319`,spandrel:`#171a21`,mullion:`#0b0c10`,band:`#8e6a2e`,lit:[`#ffd38c`,`#ffe9c0`,`#9fc5e8`]},corporate:{frame:`#aaa597`,frame2:`#c5c0b3`,glassA:`#6b879a`,glassB:`#22394a`,spandrel:`#8e897d`,mullion:`#6c675d`,band:`#9a9487`,lit:[`#ffe0a3`,`#d3e8f7`]},classic:{frame:`#c2b69e`,frame2:`#d8ccb4`,glassA:`#6f8b99`,glassB:`#263b46`,spandrel:`#ab9f88`,mullion:`#8a7e68`,band:`#b3a68c`,lit:[`#ffdca2`,`#f5e6c8`]},residential:{frame:`#b59b80`,frame2:`#c9b198`,glassA:`#6e8c9e`,glassB:`#263c4a`,spandrel:`#9f856c`,mullion:`#6e5a48`,band:`#c2aa90`,lit:[`#ffd08a`,`#ffe5ba`,`#c7e0f2`]},hospital:{frame:`#cfd4d3`,frame2:`#e5e8e6`,glassA:`#7fa2ad`,glassB:`#315160`,spandrel:`#b4bfbf`,mullion:`#7d8f92`,band:`#aab7b8`,lit:[`#ffe4b0`,`#ccecff`,`#e9f8ff`]},hotel:{frame:`#6d5d4b`,frame2:`#8b7760`,glassA:`#6d8b9e`,glassB:`#233b4c`,spandrel:`#5c4f41`,mullion:`#3e352c`,band:`#9b8465`,lit:[`#ffcf87`,`#ffe3b3`]},dark:{frame:`#1a1c21`,frame2:`#2c2f37`,glassA:`#4d5564`,glassB:`#121419`,spandrel:`#20232a`,mullion:`#0e0f12`,band:`#3a3e48`,lit:[`#ffd18a`,`#bfe0ff`]}};function _0(e,t,n,r=1,i={}){let a=g0[e]||g0.corporate,o=i.width||512,s=i.height||Math.min(1024,Math.max(512,Math.round(256+n*22))),c=b1(o,s),l=b1(o,s),u=c.getContext(`2d`),d=l.getContext(`2d`),f=v1(r+13);d.fillStyle=`#000`,d.fillRect(0,0,o,s);let p=u.createLinearGradient(0,0,0,s);p.addColorStop(0,a.frame2),p.addColorStop(1,a.frame),u.fillStyle=p,u.fillRect(0,0,o,s);let m=o/t,h=s/n,g=e.startsWith(`glass`)||e===`darkGold`||e===`dark`,_=g?m*.045:m*.18,v=g?h*.06:h*.2,y=g?h*.24:h*.3;for(let r=0;r<n;r++){let n=r*h;u.fillStyle=g?a.spandrel:a.frame,u.fillRect(0,n,o,h),r%(g?4:3)==0&&(u.fillStyle=a.band,u.fillRect(0,n,o,Math.max(2,h*.07)),u.fillStyle=`rgba(0,0,0,0.24)`,u.fillRect(0,n+Math.max(2,h*.07),o,Math.max(1,h*.03)));for(let r=0;r<t;r++){let t=r*m,o=f()<(i.litChance??.34),s=f()<.22,c=t+_,l=n+v,p=m-_*2,b=h-v-y;u.fillStyle=`rgba(0,0,0,0.45)`,u.fillRect(c-2,l-2,p+4,b+4);let x=u.createLinearGradient(c,l,c+p*.4,l+b);if(x.addColorStop(0,a.glassA),x.addColorStop(.45,a.glassB),x.addColorStop(1,o?s?`#dcecff`:`#ffdda1`:a.glassB),u.fillStyle=x,u.fillRect(c,l,p,b),u.save(),u.beginPath(),u.rect(c,l,p,b),u.clip(),u.globalAlpha=.16,u.fillStyle=`#ffffff`,u.beginPath(),u.moveTo(c-p*.2,l+b),u.lineTo(c+p*.5,l),u.lineTo(c+p*.75,l),u.lineTo(c+p*.05,l+b),u.fill(),u.globalAlpha=1,f()<.35){u.fillStyle=o?`rgba(255,255,255,0.22)`:`rgba(190,185,170,0.2)`;let e=b*(.2+f()*.5);u.fillRect(c,l,p,e),u.fillStyle=`rgba(0,0,0,0.16)`;for(let t=l;t<l+e;t+=5)u.fillRect(c,t,p,1)}if(o&&!s&&f()<.28&&(u.fillStyle=`rgba(40,25,15,0.45)`,u.fillRect(c+p*(.1+f()*.5),l+b*.62,p*.18,b*.38)),u.restore(),u.fillStyle=a.mullion,u.fillRect(c+p*.5-m*.012,l,m*.024,b),b>18&&u.fillRect(c,l+b*.52,p,Math.max(1,h*.02)),g||(u.fillStyle=a.frame2,u.fillRect(c-4,l+b,p+8,Math.max(2,h*.055)),u.fillStyle=`rgba(0,0,0,0.2)`,u.fillRect(c-4,l+b+Math.max(2,h*.055),p+8,2)),e===`residential`||e===`hotel`){let e=l+b+2;u.fillStyle=a.frame2,u.fillRect(t+1,e,m-2,Math.max(3,h*.075)),u.fillStyle=`rgba(20,20,22,0.7)`,u.fillRect(t+m*.06,e-h*.3,m*.88,Math.max(2,h*.04));for(let n=0;n<6;n++)u.fillRect(t+m*.08+n*m*.16,e-h*.3,Math.max(1,m*.018),h*.3)}if(o){let e=d.createLinearGradient(c,l,c,l+b),t=s?[`#d9efff`,`#86b3d9`]:[`#ffe4ac`,f()<.5?`#ffc36a`:`#ffd58b`];e.addColorStop(0,t[0]),e.addColorStop(.55,t[1]),e.addColorStop(1,t[1]),d.fillStyle=e,d.fillRect(c,l,p,b),f()<.5&&(d.fillStyle=`rgba(0,0,0,0.45)`,d.fillRect(c,l,p*(.15+f()*.2),b),d.fillRect(c+p*.78,l,p*.22,b)),d.fillStyle=`#000`,d.fillRect(c+p*.5-m*.012,l,m*.024,b)}else d.fillStyle=s?`rgba(40,60,80,0.25)`:`rgba(80,52,25,0.2)`,d.fillRect(c,l,p,b)}u.fillStyle=`rgba(0,0,0,0.2)`,u.fillRect(0,n+h-2,o,2)}return g||(u.fillStyle=`rgba(0,0,0,0.13)`,u.fillRect(0,0,6,s),u.fillRect(o-6,0,6,s)),{map:s0(c,{repeat:!1,aniso:!0}),emissiveMap:s0(l,{repeat:!1,aniso:!0})}}var v0=new Map;function y0(e,t={}){let n=JSON.stringify([e,t]);if(v0.has(n))return v0.get(n);let r=t.width||1024,i=t.height||256,a=b1(r,i),o=a.getContext(`2d`);if(o.clearRect(0,0,r,i),t.bg){o.fillStyle=t.bg;let e=t.radius??18;o.beginPath(),o.roundRect(0,0,r,i,e),o.fill()}t.border&&(o.strokeStyle=t.border,o.lineWidth=t.borderWidth||8,o.beginPath(),o.roundRect(8,8,r-16,i-16,t.radius??14),o.stroke()),t.glow&&(o.shadowColor=t.glow,o.shadowBlur=t.glowBlur??26);let s=t.weight||800,c=t.font||`"Barlow Condensed", "Arial Narrow", Impact, sans-serif`,l=t.size||Math.floor(i*.62);o.font=`${t.italic?`italic `:``}${s} ${l}px ${c}`,o.textAlign=t.align||`center`,o.textBaseline=`middle`;let u=t.align===`left`?t.padX||40:r/2,d=t.sub?i*.43:i*.52;t.stroke&&(o.strokeStyle=t.stroke,o.lineWidth=t.strokeWidth||8,o.lineJoin=`round`,o.strokeText(t.upper===!1?e:e.toUpperCase(),u,d)),o.fillStyle=t.fg||`#ffffff`,o.fillText(t.upper===!1?e:e.toUpperCase(),u,d),o.shadowBlur=0,t.sub&&(o.font=`${t.subWeight||600} ${t.subSize||Math.floor(i*.2)}px "Inter", "Arial", sans-serif`,o.fillStyle=t.subColor||t.fg||`#ffffff`,o.globalAlpha=.82,o.fillText(t.sub,u,i*.78),o.globalAlpha=1),t.accent&&(o.fillStyle=t.accent,o.fillRect(r*.5-60,i-20,120,6));let f=s0(a,{repeat:!1});return v0.set(n,f),f}function Y(e,t={},n=0,r={}){let i=new yl({roughness:.82,metalness:0,...t});return i.name=e,i.userData={tile:n||void 0,...r},i}function b0(e,t={},n=0,r={}){let i=new bl({roughness:.4,metalness:0,...t});return i.name=e,i.userData={tile:n||void 0,...r},i}function x0(e,t,n=0){for(let n of Object.keys(e)){let r=e[n],i=r.userData;i&&i.nightIntensity!==void 0&&(r.emissiveIntensity=n===`bulbNeon`||n===`neonCyan`||n===`neonAmber`?i.dayIntensity+(i.nightIntensity-i.dayIntensity)*t:i.local?i.dayIntensity+(i.nightIntensity-i.dayIntensity)*Math.max(t,.35):i.dayIntensity+(i.nightIntensity-i.dayIntensity)*t)}e.asphalt.roughness=.93-.58*n,e.asphalt.color.setScalar(1-.18*n),e.sidewalk.roughness=.9-.45*n,e.paving.roughness=.86-.42*n}function S0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?w:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var w0=new lr,T0=new mn,E0=new yr,ev=new U,tv=new U(1,1,1),nv=class{constructor(){this.buckets=new Map}addGeometry(e,t,n=null,r=null){if(!e||!t)return;let i=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(i.attributes))[`position`,`normal`,`uv`].includes(e)||i.deleteAttribute(e);if(i.attributes.normal||i.computeVertexNormals(),!i.attributes.uv){let e=i.attributes.position.count;i.setAttribute(`uv`,new to(new Float32Array(e*2),2))}if(r&&i.attributes.uv){let e=i.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*r[0],e.getY(t)*r[1])}n&&i.applyMatrix4(n);let a=t.uuid,o=this.buckets.get(a);o||(o={mat:t,geos:[]},this.buckets.set(a,o)),o.geos.push(i)}box(e,t,n,r,i,a,o,s={}){let c=new K(e,t,n);if(o.userData&&o.userData.tile&&function(e,t,n,r,i){let a=e.attributes.uv;if(!a)return;let o=i||1,s=[[r/o,n/o],[r/o,n/o],[t/o,r/o],[t/o,r/o],[t/o,n/o],[t/o,n/o]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;a.setXY(n,a.getX(n)*s[e][0],a.getY(n)*s[e][1])}a.needsUpdate=!0}(c,e,t,n,o.userData.tile),s.uvScale){let e=c.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*s.uvScale[0],e.getY(t)*s.uvScale[1])}E0.set(s.rx||0,s.ry||0,s.rz||0,`YXZ`),T0.setFromEuler(E0),ev.set(r,i,a),w0.compose(ev,T0,tv),this.addGeometry(c,o,w0),c.dispose()}cyl(e,t,n,r,i,a,o,s,c={}){let l=new uc(e,t,n,r,1,!!c.open,c.thetaStart||0,c.thetaLength||Math.PI*2);if(c.uvScale){let e=l.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*c.uvScale[0],e.getY(t)*c.uvScale[1])}E0.set(c.rx||0,c.ry||0,c.rz||0,`YXZ`),T0.setFromEuler(E0),ev.set(i,a,o),w0.compose(ev,T0,tv),this.addGeometry(l,s,w0),l.dispose()}sphere(e,t,n,r,i,a={}){let o=new cl(e,a.ws||12,a.hs||8);a.scale&&o.scale(a.scale[0],a.scale[1],a.scale[2]),E0.set(a.rx||0,a.ry||0,a.rz||0,`YXZ`),T0.setFromEuler(E0),ev.set(t,n,r),w0.compose(ev,T0,tv),this.addGeometry(o,i,w0),o.dispose()}plane(e,t,n,r,i,a,o={}){let s=new sl(e,t,o.segX||1,o.segY||1),c=o.rx===void 0?-Math.PI/2:o.rx;if(a.userData&&a.userData.tile&&o.uv!==!1){let n=a.userData.tile,r=o.uvW?o.uvW/n:e/n,i=o.uvH?o.uvH/n:t/n,c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)*r,c.getY(e)*i)}if(o.uvScale){let e=s.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*o.uvScale[0],e.getY(t)*o.uvScale[1])}E0.set(c,o.ry||0,o.rz||0,`YXZ`),T0.setFromEuler(E0),ev.set(n,r,i),w0.compose(ev,T0,tv),this.addGeometry(s,a,w0),s.dispose()}tube(e,t,n,r=12,i=5,a=!1){let o=new ll(new Sc(e.map(e=>new U(...e))),r,t,i,a);this.addGeometry(o,n,null),o.dispose()}addQuad(e,t,n={}){let[r,i,a,o]=e,s=new yo;s.setAttribute(`position`,new io([...r,...i,...a,...o],3)),s.setAttribute(`uv`,new io(n.uv||[0,0,1,0,1,1,0,1],2)),s.setIndex([0,1,2,0,2,3]),s.computeVertexNormals(),this.addGeometry(s,t,null),s.dispose()}addTriangle(e,t,n=null){let r=new yo;r.setAttribute(`position`,new io(e.flat(),3)),r.setAttribute(`uv`,new io(n||[0,0,1,0,.5,1],2)),r.computeVertexNormals(),this.addGeometry(r,t,null),r.dispose()}build(e,t={}){let n=[];for(let{mat:r,geos:i}of this.buckets.values()){if(!i.length)continue;let a=i.length===1?i[0]:S0(i,!1);if(!a){console.warn(`[Builder] merge failed for material`,r.name||r.uuid,`parts:`,i.length);for(let a of i){let i=new Ss(a,r);i.castShadow=t.castShadow??!0,i.receiveShadow=t.receiveShadow??!0,e.add(i),n.push(i)}continue}i.length>1&&i.forEach(e=>e.dispose());let o=new Ss(a,r);o.castShadow=t.castShadow??!0,o.receiveShadow=t.receiveShadow??!0,r.userData&&r.userData.noShadow&&(o.castShadow=!1),r.userData&&r.userData.alpha&&(o.renderOrder=2),e.add(o),n.push(o)}return this.buckets.clear(),n}};function rv(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1){let l=new yr(r,i,a,`YXZ`),u=new mn().setFromEuler(l);return new lr().compose(new U(e,t,n),u,new U(o,s,c))}var iv=[-88,-44,0,44,88],av=[-110,-66,-22,22,66,110],ov={x:0,y:.3,z:-600},sv={x:80,y:.3,z:-600},cv={minX:-8,maxX:8,minZ:-5.5,maxZ:5.5,wallH:3.15},lv={minX:-6,maxX:6,minZ:-4.5,maxZ:4.5,wallH:3},uv={photo:{area:`home`,x:-7.2,z:2.9,y:1.15,label:`Old family photograph`},docs:{area:`home`,x:-6.95,z:-2.4,y:1,label:`Father’s documents`},recording:{area:`home`,x:-3.8,z:.48,y:1.02,label:`Old tape recorder`}},dv={counter:{area:`cafe`,x:-1.6,z:-2.55,y:1.05,label:`Order a coffee`}},fv={HOME:{x:-51,z:50.75,label:`Khan Family Home`},HOME_DOOR:{x:-51,z:49,label:`Family Home`},HOME_CAR:{x:-46.6,z:52.2},GARAGE:{x:-43.4,z:9.4,label:`Khan Motors`},DANIEL:{x:-39.2,z:10.5,label:`Daniel`},GARAGE_BENCH:{x:-42.2,z:-10.35,label:`Repair bench`},GARAGE_TOOL1:{x:-52.2,z:-8.2,label:`Torque wrench`},GARAGE_TOOL2:{x:-38.2,z:-6,label:`Diagnostic scanner`},GARAGE_TOOL3:{x:-37.1,z:1.2,label:`Impact driver`},GARAGE_BAY:{x:-46.5,z:8.6,label:`Khan Motors bay`},CAFE:{x:-6,z:-1.9,label:`Café Nova`},PARK:{x:2.8,z:5.2,label:`Nova Park`},DANIEL_HOME:{x:7,z:58.8,label:`Daniel’s House`},MERIDIAN_FIN:{x:-88,z:-72.6,label:`Meridian Financial`},GRAND_HOTEL:{x:-44,z:-72.6,label:`Nova Grand Hotel`},MORENO_TOWER:{x:0,z:-72.6,label:`Moreno Tower`},HARBOR_ONE:{x:44,z:-72.6,label:`Harbor One`},SKYLINE_RES:{x:88,z:-72.6,label:`Skyline Residences`},HOSPITAL:{x:-88,z:-28.6,label:`Nova General Hospital`},POLICE_HQ:{x:-44,z:-28.6,label:`Nova City Police`},METRO_BIZ:{x:0,z:-28.6,label:`Metro Business Center`},CITY_HALL:{x:44,z:-28.6,label:`Nova City Hall`},MERIDIAN_LOFTS:{x:88,z:-28.6,label:`Meridian Lofts`},LOGISTICS:{x:-88,z:15.4,label:`Harbor Logistics`},GALLERIA:{x:44,z:15.4,label:`Nova Galleria`},MARINA_HOTEL:{x:88,z:15.4,label:`Marina Bay Hotel`},UNIVERSITY:{x:44,z:59.4,label:`Nova City University`},BEACH_VILLA:{x:88,z:59.4,label:`Casa del Mar`},STEELWORKS:{x:-88,z:103.4,label:`Old Steelworks`},POOR_ROWS:{x:-44,z:103.4,label:`Ironside Lane`},HARBOR_MARKET:{x:0,z:103.4,label:`Harbor Market`},YACHT_CLUB:{x:88,z:103.4,label:`Nova Yacht Club`},BEACH:{x:122.5,z:68,label:`Nova Beach`},PROMENADE:{x:118,z:5,label:`Ocean Promenade`},DOCK_ALLEY:{x:-80.5,z:22,label:`Logistics Yard`}},pv={Daniel:{color:`#ffb347`,role:`Childhood friend · Mechanic`},Sara:{color:`#67d8ff`,role:`Investigative journalist`},Marcus:{color:`#e28b62`,role:`Harbor Market broker`},Victor:{color:`#d8c08a`,role:`CEO · Moreno Holdings`},Rao:{color:`#91a9ff`,role:`Detective · Internal Affairs`},Aryan:{color:`#f0e9dc`,role:`Aryan Khan`},Radio:{color:`#9fb3c8`,role:`Nova City Police Radio`}},mv=[{cx:-88,cz:-88,type:`tower`,name:`MERIDIAN FINANCIAL`,style:`glassBlue`,height:64,w:18,d:18,accent:`#6fd4ff`,crown:`spire`},{cx:-44,cz:-88,type:`tower`,name:`NOVA GRAND HOTEL`,style:`hotel`,height:46,w:20,d:18,accent:`#ffc46b`,crown:`steps`},{cx:0,cz:-88,type:`tower`,name:`MORENO TOWER`,style:`darkGold`,height:78,w:19,d:19,accent:`#e8bd6a`,crown:`moreno`},{cx:44,cz:-88,type:`tower`,name:`HARBOR ONE`,style:`glassTeal`,height:58,w:20,d:18,accent:`#67f0e2`,crown:`slant`},{cx:88,cz:-88,type:`tower`,name:`SKYLINE RESIDENCES`,style:`residential`,height:48,w:19,d:18,accent:`#ffcf8a`,crown:`terrace`},{cx:-88,cz:-44,type:`tower`,name:`NOVA GENERAL HOSPITAL`,style:`hospital`,height:27,w:23,d:18,accent:`#ff5d55`,crown:`sign`},{cx:-44,cz:-44,type:`tower`,name:`NOVA CITY POLICE`,style:`classic`,height:31,w:22,d:18,accent:`#7db4ff`,crown:`sign`},{cx:0,cz:-44,type:`tower`,name:`METRO BUSINESS CENTER`,style:`corporate`,height:39,w:20,d:18,accent:`#ffbd6e`,crown:`steps`},{cx:44,cz:-44,type:`tower`,name:`NOVA CITY HALL`,style:`classical`,height:24,w:23,d:17,accent:`#f0d59b`,crown:`dome`},{cx:88,cz:-44,type:`tower`,name:`MERIDIAN LOFTS`,style:`residential`,height:37,w:19,d:17,accent:`#ffd08e`,crown:`terrace`},{cx:-88,cz:0,type:`warehouse`,name:`HARBOR LOGISTICS`,accent:`#ffb24a`},{cx:-44,cz:0,type:`garage`,name:`KHAN MOTORS`},{cx:0,cz:0,type:`park`,name:`NOVA PARK`},{cx:44,cz:0,type:`mall`,name:`NOVA GALLERIA`,accent:`#ff5ccf`},{cx:88,cz:0,type:`tower`,name:`MARINA BAY HOTEL`,style:`hotel`,height:33,w:21,d:16,accent:`#ffd08e`,crown:`terrace`},{cx:-88,cz:44,type:`rowhouses`,style:`middle`,seed:31},{cx:-44,cz:44,type:`heroHomes`},{cx:0,cz:44,type:`heroHomes2`},{cx:44,cz:44,type:`university`,name:`NOVA CITY UNIVERSITY`},{cx:88,cz:44,type:`beachVilla`,name:`CASA DEL MAR`},{cx:-88,cz:88,type:`factory`,name:`OLD STEELWORKS`,accent:`#ff7a45`},{cx:-44,cz:88,type:`rowhouses`,style:`poor`,seed:53},{cx:0,cz:88,type:`market`,name:`HARBOR MARKET`},{cx:44,cz:88,type:`marina`,name:`NOVA MARINA`},{cx:88,cz:88,type:`yachtClub`,name:`NOVA YACHT CLUB`}],hv=new Map;function gv(e,t={}){let n=JSON.stringify([e,t]);if(hv.has(n))return hv.get(n);let r=new is({map:y0(e,t),transparent:!0,depthWrite:!1,side:t.side===`front`?0:2,toneMapped:t.toneMapped??!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return r.name=`sign:`+e,hv.set(n,r),r}function _v(e,t={},n=4,r=1,i=0,a=0,o=0,s=0,c=0){let l=new Ss(new sl(n,r),gv(e,t));return l.position.set(i,a,o),l.rotation.set(c,s,0,`YXZ`),l.renderOrder=3,l}var vv=Math.PI;function yv(e,t,n,r,i,a,o,s,c,l=`building`){e.push({minX:t+Math.min(r,i),maxX:t+Math.max(r,i),minZ:n+Math.min(a,o),maxZ:n+Math.max(a,o),minY:.16+s,maxY:.16+c,tag:l})}function bv(e,t,n){let{x:r,y:i,z:a,w:o,h:s,face:c=`+z`}=n,l=n.trim||t.trimWhite,u=n.glass||t.glassDark,d=c===`+z`||c===`-z`,f=c===`+z`?1:c===`-z`?-1:0,p=c===`+x`?1:c===`-x`?-1:0,m=(t,n,o,s,c,l,u,m={})=>{d?e.box(t,n,o,r+s,i+c,a+f*l,u,m):e.box(o,n,t,r+p*l,i+c,a+s,u,m)};if(m(o-.1,s-.1,.06,0,0,.015,u),m(o+.11,.11,.18,0,s/2,.06,l),m(o+.2,.12,.25,0,-s/2-.04,.1,l),m(o+.11,.11,.18,0,-s/2,.06,l),m(.11,s,.18,-o/2,0,.06,l),m(.11,s,.18,o/2,0,.06,l),m(o+.36,.15,.24,0,s/2+.14,.08,n.lintel||l),m(.055,s-.1,.08,0,0,.05,l),m(o-.1,.05,.08,0,.08,.05,l),m(o+.3,.04,.1,0,s/2+.05,.15,t.plasticDark),n.shutter){let e=Math.min(.38,o*.34);for(let r of[-1,1]){let i=r*(o/2+.055+e/2+.02);m(e,s+.08,.07,i,0,.1,n.shutter);for(let r=-2;r<=2;r++)m(e-.08,.035,.09,i,r*s*.18,.12,n.shutterDark||t.trimDark)}}if(n.boards){let e=[-.08,.05,-.04];for(let n=0;n<3;n++){let r=(n-1)*s*.32;d?m(o+.24,.2,.075,0,r,.17,t.boardWood,{rz:e[n]}):m(o+.24,.2,.075,0,r,.17,t.boardWood,{rx:e[n]})}for(let e=0;e<2;e++){let n=(e?1:-1)*o*.34;d?m(.11,.25,.035,n,0,.27,t.metalDark,{rz:(e?1:-1)*.4}):m(.11,.25,.035,n,0,.27,t.metalDark,{rx:(e?1:-1)*.4})}}if(n.flowerBox){let e=-s/2-.25;m(o+.16,.22,.28,0,e,.2,n.shutter||t.woodDark),m(o+.05,.12,.2,0,e-.16,.16,t.soil);let r=[t.flowerRed,t.flowerYellow,t.flowerPink,t.flowerWhite];for(let n=0;n<7;n++){let i=-o/2+.16+n/6*(o-.32);m(.24,.2,.24,i,e+.12,.22,t.leaf2),m(.1,.1,.1,i+.04,e+.26,.26,r[n%4])}}}function xv(e,t,n){let{x:r,y:i,z:a,face:o}=n,s=o===`+x`?1:o===`-x`?-1:0,c=o===`+z`?1:o===`-z`?-1:0,l=r+s*.22,u=a+c*.22;if(s){e.box(.42,.62,.92,l,i,u,t.whiteMetal),e.cyl(.21,.21,.03,14,l+s*.225,i+.02,u,t.metalDark,{rz:vv/2}),e.box(.36,.08,1,l,i-.36,u,t.metalDark);for(let n=0;n<3;n++)e.box(.03,.45,.025,l+s*.215,i+.02,u-.18+n*.18,t.metal);e.tube([[r-s*.1,i+.1,a+.35],[r+s*.3,i+.4,a+.45],[r+s*.35,i+1.2,a+.55]],.035,t.metal,6,5)}else{e.box(.92,.62,.42,l,i,u,t.whiteMetal),e.cyl(.21,.21,.03,14,l,i+.02,u+c*.225,t.metalDark,{rx:vv/2}),e.box(1,.08,.36,l,i-.36,u,t.metalDark);for(let n=0;n<3;n++)e.box(.025,.45,.03,l-.18+n*.18,i+.02,u+c*.215,t.metal)}}function Sv(e){let{parent:t,colliders:n,M:r,lotX:i,lotZ:a,rng:o,w:s=10.4,d:c=8.8,hz:l=-2.5,floors:u=2,floorH:d=3,wallMat:f,trimMat:p=r.trimWhite,roofType:m=`gableX`,roofMat:h=r.roofTerra,doorMat:g=r.doorRed,shutter:_=null,shutterDark:v=r.trimDark,balcony:y=!0,abandoned:b=!1,driveway:x=!0,lotW:S=14,lotD:C=28,gateMat:w=r.gateTeal,doorX:T=-.5,narrow:E=!1,flowerBoxes:D=!0,boundary:O=!0,wallHgt:ee=1.5,houseNumber:k=24,treeDirt:A=!1,roofRise:j=u>1?2.2:1.95,accentPatch:M=!1,onRoofTank:te=null,roofAc:N=!1,aerial:ne=!0,porch:re=!0,fenceMat:ie=null,entrySteps:ae=!0,waterTank:oe=!0,yardGrass:P=!0}=e,se=u*d+.15,F=l+c/2,ce=l-c/2,I=new nv,le=new fi;if(le.position.set(i,.16,a),t.add(le),P&&I.plane(S-.1,C-.1,0,.015,0,r.grass,{uv:!1}),x){I.plane(3.65,10,4.72,.03,9,r.concrete,{uv:!1});for(let e=0;e<5;e++)I.box(3.55,.025,.05,4.72,.045,4.6+e*2.15,r.concreteDark);I.box(3.55,.035,.16,4.72,.05,4.1,r.concreteDark)}let ue=T;I.plane(1.35,C-2-(F+2.8),ue,.032,(F+2.8+(C-2))/2,r.paving,{uv:!1});for(let e=0;e<5;e++){let t=F+3.4+e*1.75;t<C-2.2&&I.box(1.36,.025,.06,ue,.045,t,r.concreteDark)}I.box(s+.38,.45,c+.38,0,.225,l,r.concrete),I.box(s+.22,.16,c+.22,0,.1,l,r.concreteDark),I.box(s,se,c,0,.45+se/2,l,f),I.box(s+.16,.16,c+.16,0,.45+d,l,p),u>1&&I.box(s+.12,.12,c+.12,0,.45+d-.08,l,p);for(let e of[-1,1])for(let t of[-1,1])I.box(.24,se,.16,e*(s/2-.02),.45+se/2,l+t*(c/2-.02),p);I.box(s+.08,.38,c+.08,0,.64,l,r.concreteDark);let de=E?1.25:1.85,fe=E?1.25:1.55;if(re){I.box(de*2,.16,fe+.08,T,.37,F+fe/2,r.concrete),I.box(de*2-.1,.025,fe-.1,T,.462,F+fe/2,r.paving);for(let e=0;e<3;e++){let t=.45*(3-e)/3.6;I.box(E?1.65:2.15,t,.34,T,t/2,F+fe+.17+e*.34,r.concrete),I.box(E?1.6:2.1,.03,.34,T,t+.015,F+fe+.17+e*.34,r.concreteLight)}if(ae)for(let e of[-1,1])I.box(.16,.5,1.25,T+e*(de-.1),.25,F+fe+.35,r.concreteDark),I.box(.24,.09,1.33,T+e*(de-.1),.54,F+fe+.35,r.concreteLight);for(let e of[-1,1]){let t=T+e*(de-.22),n=F+fe-.18;I.box(.3,.18,.3,t,.54,n,p),I.box(.22,2.92,.22,t,2.01,n,p),I.box(.3,.14,.3,t,3.47,n,p)}if(I.box(de*2+.18,.26,.24,T,3.45,F+fe-.15,p),u>1&&y){I.box(de*2+.12,.18,fe+.08,T,3.56,F+fe/2,r.concrete),I.box(de*2+.05,.04,fe,T,3.66,F+fe/2,r.concreteLight);let e=w,t=T-de+.03,n=T+de-.03,i=F+fe-.05,a=F+.06;for(let[r,o,s,c,l]of[[t,4.63,i,n,i],[t,4.63,a,t,i],[n,4.63,a,n,i]]){let t=Math.hypot(c-r,l-s),n=Math.atan2(c-r,l-s);I.box(.065,.065,t,(r+c)/2,o,(s+l)/2,e,{ry:n}),I.box(.05,.05,t,(r+c)/2,3.75,(s+l)/2,e,{ry:n});let i=Math.floor(t/.18);for(let t=1;t<i;t++){let n=t/i;I.box(.028,.92,.028,r+(c-r)*n,4.13,s+(l-s)*n,e)}}for(let r of[t,n])I.box(.11,1.12,.11,r,4.23,i,e),I.sphere(.075,r,4.82,i,e,{ws:8,hs:6});if(m!==`flat`){let e=fe+.55;I.box(de*2+.5,.15,e,T,6.6,F+fe/2+.08,h,{rx:.24}),I.box(de*2+.56,.14,.14,T,6.42,F+fe+.4,p);for(let e of[-1,1]){let t=T+e*(de-.22),n=F+fe-.18;I.box(.18,2.75,.18,t,5.045,n,p),I.box(.27,.12,.27,t,3.73,n,p),I.box(.27,.12,.27,t,6.33,n,p)}for(let t of[-1,1]){let n=T+t*(de+.16);I.box(.16,.24,e,n,6.62,F+fe/2+.08,p,{rx:.24})}}else if(m===`flat`){I.box(de*2+.45,.16,fe+.4,T,6.62,F+fe/2+.05,r.concreteLight),I.box(de*2+.45,.05,.07,T,6.53,F+fe+.24,r.trimDark);for(let e of[-1,0,1])I.cyl(.075,.075,.025,10,T+e*.95,6.525,F+.75,r.bulbWarm);for(let e of[-1,1]){let t=T+e*(de-.22),n=F+fe-.18;I.box(.14,2.8,.14,t,5.07,n,r.trimDark)}}}else{let e=fe+.42;if(m===`flat`){I.box(de*2+.5,.17,e,T,3.56,F+fe/2+.02,r.concreteLight),I.box(de*2+.5,.06,.08,T,3.46,F+fe+.21,r.trimDark);for(let e of[-1,0,1])I.cyl(.075,.075,.025,10,T+e*.95,3.465,F+.75,r.bulbWarm)}else{I.box(de*2+.55,.15,e,T,3.57,F+fe/2+.06,h,{rx:.2}),I.box(de*2+.6,.15,.14,T,3.4,F+fe+.22,p);for(let t of[-1,1]){let n=T+t*(de+.22);I.box(.14,.22,e,n,3.59,F+fe/2+.06,p,{rx:.2})}}}}{let e=r,t={x:T,yBase:.45+(re?.03:.02),z:F,door:g,trim:p,number:k};{let{x:n,yBase:r,z:i,w:a=1,h:o=2.08}=t,s=t.trim||e.trimWhite,c=t.door||e.woodDark,l=i;I.box(.14,o+.1,.2,n-a/2-.07,r+o/2+.05,l+.06,s),I.box(.14,o+.1,.2,n+a/2+.07,r+o/2+.05,l+.06,s),I.box(a+.42,.16,.24,n,r+o+.13,l+.08,s),I.box(a+.34,.05,.1,n,r+o+.02,l+.16,e.plasticDark),I.box(a,o,.085,n,r+o/2,l+.035,c);for(let[i,o]of[[.62,.62],[1.45,.86]])I.box(a-.3,o,.035,n,r+i,l+.085,c),I.box(a-.38,o-.08,.02,n,r+i,l+.11,t.panel||e.woodDark);if(I.box(a-.12,.14,.03,n,r+.12,l+.085,e.brass),I.box(.06,.2,.05,n+a*.36,r+1.03,l+.11,e.brass),I.sphere(.055,n+a*.36,r+1.03,l+.16,e.brass,{ws:10,hs:8}),I.cyl(.025,.025,.16,6,n+a*.36,r+1.03,l+.13,e.brass,{rx:vv/2}),I.box(a+.2,.06,.32,n,r+.02,l+.17,e.metalDark),I.box(.11,.16,.05,n+a/2+.3,r+1.25,l+.05,e.plasticDark),I.sphere(.028,n+a/2+.3,r+1.28,l+.085,e.lampAmber,{ws:6,hs:5}),I.box(.14,.22,.16,n-a/2-.36,r+1.95,l+.1,e.metalDark),I.sphere(.085,n-a/2-.36,r+2.02,l+.14,e.bulbWarm,{ws:8,hs:6}),I.box(.2,.04,.22,n-a/2-.36,r+1.78,l+.1,e.metalDark),t.number!==void 0){let e=new Ss(new sl(.58,.29),gv(String(t.number),{bg:`rgba(18,20,24,0.92)`,fg:`#f3e6c8`,border:`rgba(255,205,130,0.55)`,width:256,height:128,size:86,radius:12,borderWidth:5}));e.position.set(n+a/2+.68,r+2.02,i+.06),le.add(e)}}}let pe=o()<.45?r.glassWarm:r.glassDark,me=o()<.3?r.glassCool:r.glassDark,he=2.0700000000000003,ge=Math.min(1.5,c*.2),_e=E?[s/2-1.65]:[-s/2+1.55,s/2-1.65];if(u>1&&!E&&_e.push(-s/2+1.55,s/2-1.65),_e.forEach((e,t)=>{Math.abs(e-T)<1.35||bv(I,r,{x:e,y:he,z:F,w:1.32,h:1.48,face:`+z`,glass:pe,trim:p,shutter:_,shutterDark:v,boards:b&&(t%2==0||o()<.5),flowerBox:!b&&D&&t===0})}),u>1){let e=.45+d+1.2;y&&re?bv(I,r,{x:T,y:e+.12,z:F,w:E?1:1.15,h:2.02,face:`+z`,glass:r.glassWarm,trim:p}):bv(I,r,{x:T,y:e,z:F,w:1.3,h:1.45,face:`+z`,glass:pe,trim:p,shutter:_,shutterDark:v,flowerBox:D&&!b}),(E?[s/2-1.65]:[-s/2+1.55,s/2-1.65]).forEach(t=>bv(I,r,{x:t,y:e,z:F,w:1.3,h:1.45,face:`+z`,glass:o()<.35?r.glassWarm:pe,trim:p,shutter:_,shutterDark:v,boards:b&&o()<.4,flowerBox:!b&&D}))}for(let e of[-1,1]){let t=s/2*e;bv(I,r,{x:t,y:he,z:l+c*.16,w:ge,h:1.35,face:e>0?`+x`:`-x`,glass:o()<.3?r.glassWarm:r.glassDark,trim:p,shutter:_,shutterDark:v,boards:b&&o()<.35}),bv(I,r,{x:t,y:he,z:l-c*.2,w:ge,h:1.35,face:e>0?`+x`:`-x`,glass:r.glassDark,trim:p,shutter:_,shutterDark:v}),u>1&&(bv(I,r,{x:t,y:.45+d+1.25,z:l+c*.16,w:ge,h:1.35,face:e>0?`+x`:`-x`,glass:o()<.4?r.glassWarm:r.glassDark,trim:p,shutter:_,shutterDark:v}),bv(I,r,{x:t,y:.45+d+1.25,z:l-c*.2,w:ge,h:1.35,face:e>0?`+x`:`-x`,glass:r.glassDark,trim:p,shutter:_,shutterDark:v}))}bv(I,r,{x:-s*.22,y:he,z:ce,w:1.3,h:1.35,face:`-z`,glass:me,trim:p,shutter:_,shutterDark:v}),bv(I,r,{x:s*.26,y:2.1700000000000004,z:ce,w:.95,h:1.95,face:`-z`,glass:r.glassDark,trim:p}),u>1&&(bv(I,r,{x:-s*.22,y:.45+d+1.25,z:ce,w:1.3,h:1.35,face:`-z`,glass:pe,trim:p,shutter:_,shutterDark:v}),bv(I,r,{x:s*.24,y:.45+d+1.25,z:ce,w:1.3,h:1.35,face:`-z`,glass:me,trim:p,shutter:_,shutterDark:v}));let ve=.45+se;if(m===`gableX`?function(e,t,n){let{w:r,d:i,hz:a,baseY:o,rise:s,overhang:c=.48,mat:l,wallMat:u,fasciaMat:d=t.trimCream}=n,f=i/2+c,p=Math.hypot(f,s),m=Math.atan2(s,f);e.box(r+c*2,.16,p,0,o+s/2+.04,a+f/2,l,{rx:m}),e.box(r+c*2,.16,p,0,o+s/2+.04,a-f/2,l,{rx:-m}),e.cyl(.13,.13,r+c*2+.15,8,0,o+s+.1,a,t.roofSlate,{rz:vv/2,uvScale:[5,1]});for(let t of[-1,1])e.box(r+c*2+.1,.16,.13,0,o+.02,a+t*(f-.02),d),e.box(r+c*2,.07,.4,0,o-.05,a+t*(i/2+.11),d);let h=r/2+.012,g=a+i/2,_=a-i/2,v=o+.005,y=o+s;e.addTriangle([[h,v,g],[h,v,_],[h,y,a]],u,[0,0,1.2,0,.6,1]),e.addTriangle([[-h,v,_],[-h,v,g],[-h,y,a]],u,[0,0,1.2,0,.6,1]);for(let n of[-1,1]){e.box(.08,.52,.52,n*(h+.02),o+s*.42,a,d),e.box(.1,.36,.36,n*(h+.07),o+s*.42,a,t.plasticDark);for(let t=0;t<3;t++)e.box(.11,.035,.3,n*(h+.09),o+s*.42-.1+t*.1,a,d)}let b=r/2+c*.72;for(let n of[-1,1]){e.cyl(.075,.075,r+c*2+.2,8,0,o-.04,a+n*(f+.08),t.metalDark,{rz:vv/2});for(let r of[-1,1]){let i=r*b,s=a+n*(f+.05);e.cyl(.055,.055,o+.1,8,i,(o+.1)/2,s,t.metalDark),e.sphere(.09,i,o-.03,s,t.metalDark,{ws:8,hs:6}),e.box(.28,.055,.16,i,o-.13,s,t.metalDark,{rz:r*.5});for(let n=0;n<3;n++)e.box(.18,.055,.12,i,.6+n*Math.max(.8,o/3),s,t.metalDark)}}}(I,r,{w:s,d:c,hz:l,baseY:ve,rise:j,mat:h,wallMat:f,fasciaMat:p}):m===`gableZ`?function(e,t,n){let{w:r,d:i,hz:a,baseY:o,rise:s,overhang:c=.48,mat:l,wallMat:u,fasciaMat:d=t.trimCream}=n,f=r/2+c,p=Math.hypot(f,s),m=Math.atan2(s,f);e.box(p,.16,i+c*2,f/2,o+s/2+.04,a,l,{rz:-m}),e.box(p,.16,i+c*2,-f/2,o+s/2+.04,a,l,{rz:m}),e.cyl(.13,.13,i+c*2+.15,8,0,o+s+.1,a,t.roofSlate,{rx:vv/2,uvScale:[5,1]});for(let t of[-1,1])e.box(.13,.16,i+c*2+.1,t*(f-.02),o+.02,a,d),e.box(.4,.07,i+c*2,t*(r/2+.11),o-.05,a,d);let h=a+i/2+.012,g=a-i/2-.012,_=-r/2,v=r/2,y=o+.005,b=o+s;e.addTriangle([[_,y,h],[v,y,h],[0,b,h]],u,[0,0,1.2,0,.6,1]),e.addTriangle([[v,y,g],[_,y,g],[0,b,g]],u,[0,0,1.2,0,.6,1]),e.cyl(.42,.42,.1,16,0,o+s*.4,h+.04,d,{rx:vv/2}),e.cyl(.31,.31,.12,16,0,o+s*.4,h+.05,t.glassDark,{rx:vv/2}),e.box(.05,.6,.05,0,o+s*.4,h+.11,d),e.box(.6,.05,.05,0,o+s*.4,h+.11,d);for(let n of[-1,1]){e.cyl(.075,.075,i+c*2+.2,8,n*(f+.08),o-.04,a,t.metalDark,{rx:vv/2});for(let r of[-1,1]){let s=n*(f+.05),l=a+r*(i/2+c*.55);e.cyl(.055,.055,o+.1,8,s,(o+.1)/2,l,t.metalDark),e.sphere(.09,s,o-.03,l,t.metalDark,{ws:8,hs:6});for(let n=0;n<3;n++)e.box(.12,.055,.18,s,.6+n*Math.max(.8,o/3),l,t.metalDark)}}}(I,r,{w:s,d:c,hz:l,baseY:ve,rise:j,mat:h,wallMat:f,fasciaMat:p}):m===`hip`?function(e,t,n){let{w:r,d:i,hz:a,baseY:o,rise:s,overhang:c=.55,mat:l,fasciaMat:u=t.trimCream}=n,d=(r/2+c)/Math.SQRT1_2,f=(i/2+c)/Math.SQRT1_2,p=new dc(1,s,4,1,!1,vv/4),m=rv(0,o+s/2+.02,a,0,0,0,d,1,f),h=p.attributes.uv;for(let e=0;e<h.count;e++)h.setXY(e,h.getX(e)*5,h.getY(e)*2.2);e.addGeometry(p,l,m),p.dispose(),e.box(r+c*2+.16,.14,i+c*2+.16,0,o-.04,a,u),e.box(r+c*2+.26,.06,i+c*2+.26,0,o+.02,a,t.roofFlat),e.cyl(.05,.09,.7,8,0,o+s+.35,a,t.metalDark),e.sphere(.13,0,o+s+.72,a,t.brass,{ws:10,hs:8});let g=r/2+c,_=i/2+c;e.cyl(.07,.07,r+c*2,8,0,o-.12,a+_+.07,t.metalDark,{rz:vv/2}),e.cyl(.07,.07,r+c*2,8,0,o-.12,a-_-.07,t.metalDark,{rz:vv/2}),e.cyl(.07,.07,i+c*2,8,g+.07,o-.12,a,t.metalDark,{rx:vv/2}),e.cyl(.07,.07,i+c*2,8,-g-.07,o-.12,a,t.metalDark,{rx:vv/2});for(let n of[-1,1])e.cyl(.055,.055,o,8,n*(g+.02),o/2,a+_+.02,t.metalDark),e.box(.12,.055,.18,n*(g+.02),o*.55,a+_+.02,t.metalDark)}(I,r,{w:s,d:c,hz:l,baseY:ve,rise:j,mat:h,fasciaMat:p}):function(e,t,n){let{w:r,d:i,hz:a,baseY:o,mat:s=t.roofFlat,parapetMat:c=t.concrete,wm:l,dm:u}=n;e.box(r+.15,.18,i+.15,0,o+.09,a,s),e.box(r+.3,.58,.24,0,o+.29+.16,a+i/2+.03,l),e.box(r+.3,.58,.24,0,o+.29+.16,a-i/2-.03,l),e.box(.24,.58,i+.3,-r/2-.03,o+.29+.16,a,l),e.box(.24,.58,i+.3,r/2+.03,o+.29+.16,a,l),e.box(r+.45,.09,.34,0,o+.58+.2,a+i/2+.03,c),e.box(r+.45,.09,.34,0,o+.58+.2,a-i/2-.03,c),e.box(.34,.09,i+.45,-r/2-.03,o+.58+.2,a,c),e.box(.34,.09,i+.45,r/2+.03,o+.58+.2,a,c),e.cyl(.12,.12,.06,10,r/2-1,o+.2,a-i/2+1,t.metalDark);for(let n=-2;n<=2;n++)e.box(.04,.025,i-.4,r/5*n,o+.2,a,t.metalDark)}(I,r,{w:s,d:c,hz:l,baseY:ve,wm:f,parapetMat:r.concreteLight}),function(e,t,n){let{w:r,d:i,hz:a,baseY:o,rng:s,watTank:c=!0,tankSide:l=-1}=n;if(c){let s=l*(r/2-1.15),c=a-i/2-.9,u=n.tankGroundY??1.9;if(n.onRoof){let n=o+.25;for(let r of[-.35,.35])for(let i of[-.35,.35])e.box(.09,.45,.09,s+r,n+.22,a+c+i,t.metalDark);e.box(1,.08,1,s,n+.46,a+c,t.metalDark),e.cyl(.52,.52,1.15,16,s,n+1.06,a+c,t.plasticDark),e.cyl(.55,.55,.08,16,s,n+1.64,a+c,t.metalDark),e.cyl(.08,.08,.16,8,s,n+1.74,a+c,t.metalDark),e.tube([[s-.2,n+.5,a+c],[s-.5,n+.2,a+c],[s-.7,n+.05,a+c+.7]],.04,t.metalDark,8,5)}else{for(let n of[-.38,.38])for(let r of[-.38,.38])e.box(.11,u,.11,s+n,u/2,c+r,t.metal,{rz:n*.04});e.box(1.05,.1,1.05,s,u+.04,c,t.concreteDark),e.cyl(.54,.54,1.2,16,s,u+.7,c,t.plasticDark),e.cyl(.57,.57,.08,16,s,u+1.32,c,t.metalDark),e.cyl(.09,.09,.16,8,s,u+1.44,c,t.metalDark),e.tube([[s-.3,u+.15,c],[s-.6,u*.6,c],[s-.7,.2,c+.5]],.036,t.metal,8,5)}}if(n.roofAc){let n=(s()-.5)*(r-3),c=a+(s()-.5)*(i-3);e.box(.95,.62,.45,n,o+.55,c,t.whiteMetal),e.cyl(.2,.2,.04,12,n,o+.56,c+.24,t.metalDark,{rx:vv/2}),e.box(.8,.06,.5,n,o+.23,c,t.metalDark)}if(n.aerial){let n=-r/2+.8,s=a-i/4;e.cyl(.025,.025,2.3,6,n,o+1.15,s,t.metalDark),e.box(.04,.04,1.2,n,o+2.2,s,t.metalDark);for(let r=0;r<5;r++)e.box(.75-r*.07,.035,.035,n,o+2.2,s-.35+r*.18,t.metalDark)}}(I,r,{w:s,d:c,hz:l,baseY:ve,rng:o,watTank:oe&&m!==`flat`,tankSide:-1,onRoof:m===`flat`&&te!==!1,roofAc:N||m===`flat`,aerial:ne&&m!==`flat`}),m===`flat`&&oe){let e=-s/2+1.6,t=l-c/2+1.6,n=ve+.25;for(let i of[-.36,.36])for(let a of[-.36,.36])I.box(.09,.4,.09,e+i,n+.2,l+t+a,r.metalDark);I.box(1.02,.08,1.02,e,n+.42,l+t,r.metalDark),I.cyl(.5,.5,1.1,16,e,n+.98,l+t,r.plasticDark),I.cyl(.53,.53,.08,16,e,n+1.55,l+t,r.metalDark)}if(xv(I,r,{x:s/2,y:.45+(u>1?d+.75:2.25),z:l-.5,face:`+x`}),xv(I,r,{x:-s/2,y:1.2,z:l-c*.36,face:`-x`}),function(e,t,n){let{w:r,x:i,zf:a,hz:o,baseY:s,d:c,side:l=1}=n,u=l*(r/2+.08),d=a-.9;e.box(.14,.42,.34,u,1.55,d,t.concreteDark),e.box(.05,.22,.22,u+l*.09,1.55,d,t.plasticDark),e.cyl(.035,.035,s-1.7,6,u+l*.03,1.7+(s-1.7)/2,d+.2,t.metalDark);let f=l*(r/2+.1);e.tube([[f,s-.15,d+.3],[f+l*.6,s-.4,d+1.8],[f+l*.7,3.4,a+4.5],[f+l*.4,4.7,a+9.5]],.022,t.plasticDark,12,4),e.tube([[f,s-.2,d+.3],[f+l*.7,s-.55,d+1.9],[f+l*.8,3.25,a+4.4],[f+l*.5,4.62,a+9.5]],.022,t.plasticDark,12,4),e.box(.18,.26,.12,f-l*.05,s-.2,d+.25,t.concreteDark)}(I,r,{w:s,x:0,zf:F,hz:l,baseY:.45,d:c,side:o()<.5?1:-1}),function(e,t,n){let{w:r,d:i,hz:a,zf:o,baseY:s,side:c=1}=n,l=c*(r/2+.09),u=a-i/2+.7;e.cyl(.055,.055,s-.15,8,l,(s-.1)/2,u,t.metalDark);for(let n=0;n<3;n++)e.box(.2,.06,.16,l,.8+s/3.3*n,u,t.metalDark)}(I,r,{w:s,d:c,hz:l,zf:F,baseY:.45,side:o()<.5?1:-1}),M||b){let e=o()<.5?-s*.32:s*.3;I.box(1.5,.85,.035,e,1.15,F+.02,r.brickFaded),I.box(1.1,.45,.035,e+.8,3.35,F+.02,r.brick),I.box(.5,.3,.04,-s/2-.02,2.2,l+1.3,r.brick,{ry:vv/2})}if(b){m===`gableX`&&(I.box(2.7,.045,3.1,s*.2,ve+j*.58+.45,l+c*.15,r.blueMetal,{rx:.44}),I.box(.05,.7,3.1,s*.2+1.33,ve+.42,l+c*.15,r.blueMetal,{rx:.44}));for(let e=0;e<14;e++){let e=(o()-.5)*(s+.6),t=o()<.5?F+.15+o()*.5:ce-.15-o()*.4,n=.25+o()*.5;I.sphere(.28+o()*.15,e,n*.5+.05,t,o()<.5?r.leafDry:r.bush,{ws:6,hs:4,scale:[.8,n*1.7,.8],ry:o()*3})}I.box(1.4,.02,.5,3,.03,6.6,r.soil),I.box(.8,.02,.9,-3.6,.03,11.2,r.soil),I.box(.16,.05,1.5,-1.6,.08,10.2,r.boardWood,{ry:.55})}let ye=S/2-.11,be=C/2-.12,xe=-C/2+.11,Se=ie||e.boundaryMat||r.concrete,Ce=e.wallCap||r.concreteLight;if(O){let e=ee,t=(t,r,o,s)=>{let c=(t+r)/2,l=(o+s)/2,u=Math.max(.22,Math.abs(r-t)),d=Math.max(.22,Math.abs(s-o));I.box(u,e,d,c,e/2,l,Se),I.box(u+.1,.09,d+.1,c,e+.04,l,Ce),yv(n,i,a,c-u/2,c+u/2,l-d/2,l+d/2,0,e+.1,`wall`)},o=(t,o,s=.45)=>{let c=e+s;I.box(.42,c,.42,t,c/2,o,Se),I.box(.52,.11,.52,t,c+.05,o,Ce),I.box(.34,.09,.34,t,c+.15,o,Ce),I.sphere(.11,t,c+.3,o,r.concreteLight,{ws:8,hs:6}),yv(n,i,a,t-.24,t+.24,o-.24,o+.24,0,c+.3,`pillar`)};t(-ye,-ye,xe,be),t(ye,ye,xe,be),t(-ye,ye,xe,xe);let s=ue-.62,c=ue+.62;if(t(-ye-.1,s,be,be),x?(t(c,2.72,be,be),t(6.72,ye+.1,be,be)):t(c,ye+.1,be,be),o(s,be,.52),o(c,be,.52),x&&(o(2.72,be,.4),o(6.72,be,.4)),o(-ye,be,.2),o(ye,be,.2),o(-ye,xe,.1),o(ye,xe,.1),x)for(let[e,t]of[[2.8000000000000003,1],[6.64,-1]]){let r=be-.12,o=1.78,s=r-o/2;I.box(.055,.07,o,e,.36,s,w),I.box(.055,.07,o,e,1.35,s,w),I.box(.055,1.06,.07,e,.86,r-.04,w),I.box(.055,1.06,.07,e,.86,r-o+.04,w);for(let t=1;t<11;t++)I.box(.032,1.02,.032,e,.86,r-t/11*o,w);I.box(.035,.045,o*.86,e,.85,s,w,{rx:.42*t}),yv(n,i,a,e-.09,e+.09,r-o,r,0,1.5,`gate`)}for(let t of[s,c])I.box(.2,.05,.2,t,e+.72,be,r.metalDark),I.box(.17,.27,.17,t,e+.88,be,r.bulbWarm),I.box(.24,.05,.24,t,e+1.04,be,r.metalDark);let l=c+.48,u=be-.45;I.box(.09,1.15,.09,l,.575,u,r.woodDark),I.box(.34,.25,.46,l,1.25,u,b?r.rust:r.blueMetal),I.cyl(.175,.175,.46,10,l,1.38,u,b?r.rust:r.blueMetal,{rx:vv/2}),I.box(.03,.22,.1,l+.2,1.42,u-.12,b?r.rust:r.metal,{rz:.4}),I.box(.36,.02,.28,l,1.245,u+.33,r.paper,{rx:.2}),I.box(.36,.52,.2,-ye+.12,.9,6.5,r.concreteDark)}else if(x){let e=C/2-.3;I.box(.34,2.1,.34,2.66,1.05,e,r.brick),I.box(.46,.12,.46,2.66,2.15,e,r.concreteLight),I.sphere(.1,2.66,2.32,e,r.concreteLight,{ws:8,hs:6})}if(!b&&!E){let e=-s/2+1.55;I.box(1.7,.38,.5,e,.19,F+.5,r.brick),I.box(1.6,.08,.4,e,.4,F+.5,r.soil);for(let t=0;t<5;t++)I.sphere(.22,e-.6+t*.3,.58,F+.5,t%2?r.bush:r.leaf2,{ws:7,hs:5,scale:[1,.9,1]});for(let t=0;t<6;t++)I.sphere(.055,e-.65+t*.26,.72+t%3*.04,F+.47,[r.flowerRed,r.flowerYellow,r.flowerPink][t%3],{ws:6,hs:4})}if(O){let e=new Ss(new sl(.5,.25),gv(String(k),{bg:`rgba(247,242,232,0.95)`,fg:`#21252b`,border:`rgba(40,40,40,0.3)`,width:256,height:128,size:80,radius:16,borderWidth:4}));e.position.set(ue-1.02,ee+.12,be+.125),le.add(e)}I.build(le,{castShadow:!0,receiveShadow:!0});let we=ve+(m===`gableX`||m===`gableZ`||m===`hip`?j+.4:.9);if(yv(n,i,a,-s/2-.12,s/2+.12,l-c/2-.12,l+c/2+.12,0,we,`house`),oe&&m!==`flat`){let e=-(s/2-1.15),t=l-c/2-.9;yv(n,i,a,e-.6,e+.6,t-.6,t+.6,0,2.8,`tank`)}return{group:le,frontZ:F,zf:F,zb:ce,w:s,d:c,hz:l,doorX:T,pathCx:ue,lotX:i,lotZ:a}}var Cv=Math.PI;function wv(e,t,n,r,i,a,o,s,c=0){let l={...n};l.width||(l.width=1024),l.height||(l.height=Math.max(64,Math.round(i/r*1024)));let u=_v(t,l,r,i,a,o,s,c);return e.add(u),u}function Tv(e,t,n,r,i,a,o,s=`building`){let{block:c,colliders:l}=e;l.push({minX:c.cx+Math.min(t,n),maxX:c.cx+Math.max(t,n),minZ:c.cz+Math.min(r,i),maxZ:c.cz+Math.max(r,i),minY:.16+a,maxY:.16+o,tag:s})}function Ev(e,t,n,r,i,a={}){let{map:o,emissiveMap:s}=_0(t,n,r,i,a),c=new yl({map:o,emissiveMap:s,emissive:0xffffff,emissiveIntensity:a.dayIntensity??.04,roughness:a.roughness??.55,metalness:a.metalness??.22,envMapIntensity:a.envMapIntensity??1});return c.name=`facade:`+(e.block.name||`block`),c.userData.dayIntensity=a.dayIntensity??.04,c.userData.nightIntensity=a.nightIntensity??1.55,e.facadeMats.push(c),c}function ey(e){return e.startsWith(`glass`)?{roughness:.22,metalness:.5,envMapIntensity:1.35,nightIntensity:1.5}:e===`darkGold`||e===`dark`?{roughness:.28,metalness:.55,envMapIntensity:1.3,nightIntensity:1.45}:e===`residential`||e===`hotel`||e===`classic`?{roughness:.78,metalness:.05,envMapIntensity:.55,nightIntensity:1.75}:{roughness:.66,metalness:.12,envMapIntensity:.75,nightIntensity:1.55}}function ty(e,t,n,r,i,a,o=0){let s=1.44+o*2.62,c=Math.cos(i),l=Math.sin(i),u=(e,t)=>[n+e*c+t*l,r-e*l+t*c];e.box(2.5,2.6,5.8,n,s,r,a,{ry:i});for(let t of[-1,1])for(let n=0;n<11;n++){let[r,o]=u(t*1.27,-2.65+n*.53);e.box(.06,2.32,.13,r,s,o,a,{ry:i})}let[d,f]=u(0,2.92);e.box(2.24,2.36,.07,d,s,f,a,{ry:i});for(let n of[-.86,-.3,.3,.86]){let[r,a]=u(n,2.97);e.box(.05,2.3,.06,r,s,a,t.metal,{ry:i})}let[p,m]=u(.6,3.01);e.box(.1,.2,.08,p,s-.1,m,t.metalDark,{ry:i});for(let n of[-1,1])for(let r of[-1,1]){let[a,o]=u(n*1.17,r*2.82);e.box(.22,.24,.24,a,s-1.19,o,t.metalDark,{ry:i}),e.box(.22,.24,.24,a,s+1.19,o,t.metalDark,{ry:i})}e.box(2.54,.15,5.84,n,s+1.3,r,a,{ry:i}),e.box(2.54,.15,5.84,n,s-1.3,r,a,{ry:i})}function ny(e,t,n,r,i,a,o,s=0){let c=Math.cos(i),l=Math.sin(i),u=(e,t)=>[n+e*c+t*l,r-e*l+t*c];e.box(1.9,.14,4.6,n,.52,r,t.metalDark,{ry:i});for(let n of[-1.03,1.03])for(let r of[-1.45,1.55]){let[a,o]=u(n,r);e.cyl(.34,.34,.22,14,a,.36,o,t.tire,{rz:Cv/2,ry:i}),e.cyl(.19,.19,.24,10,a,.36,o,t.metal,{rz:Cv/2,ry:i})}e.box(.12,.4,1.6,...u(0,3.15).slice(0,1),.55,...u(0,3.15).slice(1),t.metalDark,{ry:i});let[d,f]=u(0,3.2);e.box(.13,.42,1.5,d,.55,f,t.metalDark,{ry:i});let p=new cl(1,16,10);e.addGeometry(p,a,rv(n,1.22,r,0,i,0,1.08,.58,2.55)),p.dispose();let m=new cl(1,16,8,0,Cv*2,0,Cv*.45);e.addGeometry(m,a,rv(n,1.42,r,0,i,0,1.06,.36,2.5)),m.dispose();let h=new cl(1,16,6,0,Cv*2,Cv*.48,Cv*.12);e.addGeometry(h,o,rv(n,1.25,r,0,i,0,1.09,.58,2.56)),h.dispose();let[g,_]=u(0,-.15);e.box(1.45,.72,1.55,g,1.98,_,t.trimWhite,{ry:i}),e.box(1.3,.42,.07,...u(0,.65).slice(0,1),2.05,...u(0,.65).slice(1),t.glassDark,{ry:i,rx:-.35}),e.box(1.55,.08,1.7,g,2.36,_,o,{ry:i});for(let n of[-.75,.75]){let[r,i]=u(n,2.1),[a,o]=u(n*.75,2.8);e.tube([[r,1.45,i],[r,1.75,i],[a,1.75,o]],.032,t.steel,8,5)}let[v,y]=u(0,-2.9);e.box(.48,.8,.4,v,1.22,y,t.plasticDark,{ry:i}),e.cyl(.07,.07,.8,8,...u(0,-3.1).slice(0,1),.62,...u(0,-3.1).slice(1),t.metalDark,{ry:i});let[b,x]=u(0,1.7);e.box(1.3,.06,.5,b,1.54,x,t.woodLight,{ry:i})}var ry=Math.PI,iy=Math.PI,ay=.16,oy=Math.PI,sy=()=>new Promise(e=>setTimeout(e,0)),cy={asphaltMinX:-115.3,asphaltMaxX:115.4,asphaltMinZ:-115.3,asphaltMaxZ:115.3,promenadeMinX:115.4,promenadeMaxX:121.5,sandMaxX:131.3,seaY:0,pier:{minX:131.3,maxX:152.2,minZ:48.2,maxZ:53.8,floorY:.12}},ly={minX:-114.3,maxX:130.35,minZ:-114.3,maxZ:114.3},uy={minX:-113.6,maxX:129.2,minZ:-113.6,maxZ:113.6};function dy(e,t){if(e>cy.promenadeMaxX+.05&&t>cy.pier.minZ&&t<cy.pier.maxZ)return cy.pier.floorY;if(e>cy.promenadeMinX)return .03;let n=Math.round((e+88)/44),r=Math.round((t+88)/44);if(n>=0&&n<5&&r>=0&&r<5){let i=-88+n*44,a=-88+r*44;if(Math.abs(e-i)<=17&&Math.abs(t-a)<=17)return ay}return 0}var fy={tower:function(e){let{block:t,parent:n,M:r,rng:i}=e,a=t.style===`classical`?`classic`:t.style,{cx:o,cz:s}=t,c=new fi;c.position.set(o,.16,s),n.add(c);let l=new nv,u=t.w,d=t.d,f=t.height,p=-1.25,m=p+d/2+.42,h=u/2+.42,g=Math.max(5,Math.round(u/3.15)),_=Math.max(5,Math.round(f/3.05)),v=Math.floor(i()*1e5),y=ey(a);a.startsWith(`glass`),l.plane(28,28,0,.012,0,r.pavingDark,{uv:!1}),l.box(26.4,.022,1.5,0,.025,13,r.paving),l.box(26.4,.022,1.2,0,.025,-13,r.paving),l.box(1.2,.022,26,-12.6,.025,0,r.paving),l.box(1.2,.022,26,12.6,.025,0,r.paving);let b=a===`classic`||a===`hospital`?r.concreteLight:a===`residential`||a===`hotel`?r.concrete:a===`glassBlue`||a===`darkGold`?r.concreteDark:r.concrete,x=t.name===`NOVA GALLERIA`||a===`glassTeal`?r.shopGlowCool:r.shopGlow;l.box(u+.84,5.2,d+.84,0,2.6,p,b),l.box(u+1.02,.32,d+1.02,0,5.12,p,a===`darkGold`?r.metalDark:r.concreteLight),l.box(u+1.08,.2,d+1.08,0,5.3,p,a===`darkGold`?r.brass:r.concrete),l.box(u+.95,.42,d+.95,0,.21,p,r.concreteDark);for(let e of[-1,1]){let t=Math.min(d*.62,9.5);l.box(.08,2.85,t,e*(h+.02),1.98,-.85,x);for(let n=0;n<=4;n++)l.box(.14,3,.1,e*(h+.08),1.98,-.85-t/2+n/4*t,r.metalDark);l.box(.16,.12,t+.2,e*(h+.08),3.43,-.85,r.metalDark),l.box(.16,.12,t+.2,e*(h+.08),.55,-.85,r.metalDark)}let S=u/2-2.25;for(let e of[-1,1]){let t=e*(1.7+S/2);l.box(S,2.85,.08,t,1.98,m+.02,x);let n=Math.max(2,Math.round(S/2.3));for(let e=0;e<=n;e++)l.box(.1,3.05,.16,t-S/2+e/n*S,1.98,m+.08,r.metalDark);l.box(S+.2,.13,.18,t,3.43,m+.08,r.metalDark),l.box(S+.2,.14,.18,t,.56,m+.08,r.metalDark)}for(let e of[-1,1])l.box(1.15,2.85,.1,e*.63,1.98,m+.035,r.shopGlowCool),l.box(.06,2.9,.14,e*.03,1.98,m+.1,r.metalDark),l.box(1.3,.1,.16,e*.63,3.45,m+.1,r.metalDark),l.cyl(.035,.035,.62,8,e*.24,1.9,m+.15,r.brass),l.box(.07,.07,.16,e*.24,2.17,m+.1,r.brass),l.box(.07,.07,.16,e*.24,1.63,m+.1,r.brass);l.box(1.1,.06,.7,0,.47,m+.35,r.concreteLight),l.box(5.8,.16,2.6,0,3.6,m+1.25,r.metalDark),l.box(5.8,.09,.08,0,3.55,m+2.52,r.bulbWarm);for(let e of[-1,1])l.box(.08,.07,2.4,e*2.72,3.55,m+1.25,r.bulbWarm),l.box(.1,3.55,.1,e*2.72,1.775,m+2.35,r.metalDark);let C=t.accent===`#6fd4ff`||t.accent===`#67f0e2`||t.accent===`#7db4ff`?r.neonCyan:t.accent===`#ff5ccf`?r.bulbNeon:r.neonAmber;l.box(Math.min(u*.62,13.4),.075,.08,0,3.86,m+.14,C);let w=Ev(e,a,g,_,v,y),T=5.2+f;l.box(u,f,d,0,5.2+f/2,p,w);let E=a===`darkGold`?r.metalDark:a===`classic`||a===`hospital`?r.concreteLight:b;for(let e of[-1,1])for(let t of[-1,1])l.box(.46,f,.46,e*(u/2-.23),5.2+f/2,p+t*(d/2-.23),E);let D=f/_;for(let e=4;e<_;e+=4){let t=5.2+e*D;if(t>T-1)break;l.box(u+.34,.2,d+.34,0,t,p,a===`darkGold`?r.brass:a===`classic`||a===`hospital`?r.concreteLight:r.concrete)}l.box(u+.72,.36,d+.72,0,T+.08,p,a===`darkGold`?r.brass:r.concrete);let O=6,ee=4.48,k=m+.19,A=1.12,j=Math.min(u*.64,13.2);if(t.crown===`spire`){let t=Ev(e,a,Math.max(4,g-2),2,v+9,y);l.box(u*.62,5,d*.62,0,T+2.7,p,t),l.box(u*.68,.26,d*.68,0,T+5.28,p,r.metalDark),l.cyl(.08,.52,14,8,0,T+12.4,p,r.steel);for(let e=0;e<3;e++)l.cyl(.3-e*.07,.34-e*.07,.22,8,0,T+6.6+e*2.6,p,r.metalDark);l.sphere(.26,0,T+19.5,p,r.lampRed,{ws:8,hs:6}),O=20}else if(t.crown===`steps`){let t=Ev(e,a,Math.max(4,g-2),2,v+11,y),n=Ev(e,a,Math.max(3,g-4),2,v+12,y);l.box(u*.78,3.6,d*.78,0,T+1.95,p,t),l.box(u*.82,.24,d*.82,0,T+3.82,p,r.concreteLight),l.box(u*.52,3.2,d*.52,0,T+3.9+1.6,p,n),l.box(u*.56,.24,d*.56,0,T+7.1,p,b),l.box(2.4,1.25,1.8,u*.14,T+7.85,-1.75,r.metal),l.cyl(.32,.32,1.9,10,-u*.17,T+8.2,-1.65,r.metalDark),l.cyl(.45,.45,.12,10,-u*.17,T+9.16,-1.65,r.plasticDark),l.cyl(.04,.07,7,6,0,T+10.7,p,r.metal),l.sphere(.18,0,T+14.25,p,r.lampRed,{ws:8,hs:6}),O=15}else if(t.crown===`moreno`){let t=Ev(e,`darkGold`,Math.max(4,g-2),2,v+21,y),n=Ev(e,`dark`,Math.max(3,g-4),2,v+22,y);l.box(u*.72,6,d*.72,0,T+3.1,p,t),l.box(u*.75,.26,d*.75,0,T+6.2,p,r.brass),l.box(u*.42,4.6,d*.42,0,T+6.3+2.3,p,n),l.box(u*.45,.3,d*.45,0,T+11.05,p,r.brass);for(let e of[-1,1])l.box(.34,f+9.5,1.25,e*(u/2+.12),5.2+(f+9.5)/2-.5,p+d/2-.4,r.brass),l.box(.5,.7,1.6,e*(u/2+.12),T+9,p+d/2-.4,r.brass,{rx:-.35}),l.sphere(.2,e*(u/2+.12),T+9.5,p+d/2-.2,r.lampRed,{ws:8,hs:6});l.cyl(.05,.42,17,8,0,T+11.3+8.5,p,r.brass);for(let e=0;e<4;e++)l.cyl(.32-e*.06,.36-e*.06,.3,8,0,T+12.2+e*2.6,p,r.metalDark);l.sphere(.28,0,T+29,p,r.lampRed,{ws:8,hs:6}),O=29,j=Math.min(u*.66,13.6)}else if(t.crown===`slant`){let t=Ev(e,a,Math.max(4,g-2),2,v+31,y);l.box(u*.8,3.8,d*.8,0,T+2,p,t),l.box(u*.98,.32,d*.98,0,T+4.05,p,r.glassDark,{rz:.14}),l.box(u*.98,.1,.3,.2,T+4.25,p+d*.44,r.steel,{rz:.14}),l.cyl(.04,.08,9,6,u*.22,T+8,p,r.metal),l.sphere(.17,u*.22,T+12.6,p,r.lampRed,{ws:8,hs:6}),O=13}else if(t.crown===`terrace`){let t=Ev(e,a,Math.max(4,g-2),1,v+41,y);l.box(u*.8,3,d*.8,0,T+1.65,p,t),l.box(u*.83,.2,d*.83,0,T+3.22,p,r.concreteLight);let n=u*.76,i=d*.76,o=T+3.32;for(let e of[-1,1]){l.box(.36,.35,i,e*(n/2-.2),o+.18,p,r.concreteLight);for(let t=0;t<7;t++)l.sphere(.42,e*(n/2-.2),o+.62,p-i/2+.6+t*((i-1.2)/6),t%2?r.bush:r.leaf2,{ws:7,hs:5,scale:[.8,.9,1]})}for(let e=0;e<6;e++)l.box(.14,.16,i*.52,-n*.28+n*.1*e,o+2.25,p-i*.1,r.wood);for(let e of[-1,1])l.box(.18,2.3,.18,e*n*.32,o+1.15,p-i*.34,r.woodDark);l.cyl(.55,.55,1.2,14,n*.24,o+1.6,p-i*.26,r.plasticDark),l.box(2.2,1.1,1.6,-n*.16,o+.55,p-i*.25,r.metal),l.cyl(.32,.32,1.3,10,n*.05,o+.65,p-i*.3,r.metalDark),l.cyl(.04,.06,5.5,6,0,o+5,p-i*.3,r.metal),O=9}else if(t.crown===`sign`){let n=Ev(e,a,Math.max(4,g-2),1,v+51,y);l.box(u*.8,2.6,d*.8,0,T+1.45,p,n),l.box(u*.84,.22,d*.84,0,T+2.86,p,r.concreteLight);for(let e of[-1,1])l.box(.18,3.6,.18,e*3.8,T+4.6,p+d*.2,r.metalDark),l.box(.18,1.6,2,e*3.8,T+3.2,p+d*.2-1,r.metalDark,{rx:.5});l.box(8.6,2.5,.22,0,T+5.4,p+d*.2,r.plasticDark),l.box(2.6,1.3,1.8,-u*.12,T+3.4,p-d*.12,r.metal),l.cyl(.55,.55,1.25,14,u*.2,T+3.4,p-d*.2,r.plasticDark),wv(c,t.name.includes(`HOSPITAL`)?`NOVA GENERAL`:`NOVA CITY POLICE`,{bg:t.name.includes(`POLICE`)?`#0f2238`:`#a51f24`,fg:`#ffffff`,border:`rgba(255,255,255,0.5)`,width:1024,height:300,size:122,glow:t.accent,radius:8},8.2,2.3,0,T+5.4,p+d*.2+.13),O=8}let M=!1;if(t.crown===`dome`){M=!0;let e=m+1.15;for(let t=0;t<6;t++){let n=-u*.36+t/5*u*.72;l.box(1.05,.32,1.05,n,.16,e,r.concreteLight),l.cyl(.38,.44,.24,12,n,.44,e,r.concreteLight),l.cyl(.34,.38,8.85,14,n,.56+4.425,e,r.trimWhite);for(let t=0;t<9;t++)l.cyl(.385,.385,.035,14,n,1.3+t*.9,e,r.trimCream);l.cyl(.4,.33,.2,12,n,9.62,e,r.concreteLight),l.box(1.15,.22,1.15,n,9.78,e,r.concreteLight)}l.box(u*.88,.78,2.85,0,10.26,e-.15,r.concreteLight),l.box(u*.9,.16,3.02,0,9.87,e-.15,r.trimWhite);let t=e+1.22,n=e+1.25,i=10.649999999999999,a=12.95,o=u*.44;l.addTriangle([[-o,i,n],[o,i,n],[0,a,n]],r.concreteLight,[0,0,1,0,.5,1]),l.addTriangle([[o,i,t],[-o,i,t],[0,a,t]],r.concrete,[0,0,1,0,.5,1]),l.addQuad([[-o,i,n],[0,a,n],[0,a,t],[-o,i,t]],r.concrete,{uv:[0,0,.5,1,.5,1,0,0]}),l.addQuad([[0,a,n],[o,i,n],[o,i,t],[0,a,t]],r.concreteLight,{uv:[.5,1,1,0,1,0,.5,1]}),l.cyl(.62,.62,.18,18,0,11.799999999999999,n+.12,r.brass,{rx:Cv/2}),l.cyl(.42,.42,.2,18,0,11.799999999999999,n+.15,r.concreteLight,{rx:Cv/2});for(let t=0;t<5;t++){let n=.95-t*.19;l.box(18.5+t*.7,n,.48,0,n/2,e+.9+t*.46,t%2?r.concreteLight:r.concrete)}let s=Math.min(u,d)*.255,c=T+.26;l.cyl(s+.7,s+.85,.6,20,0,c+.3,p,r.concreteLight),l.cyl(s,s,3.2,20,0,c+.6+1.6,p,r.concrete);for(let e=0;e<12;e++){let t=e/12*Cv*2;l.box(.22,3,.22,Math.cos(t)*(s+.08),c+2.2,p+Math.sin(t)*(s+.08),r.trimWhite)}l.cyl(s+.25,s+.25,.28,20,0,c+3.86,p,r.copper);let f=new cl(s,20,10,0,Cv*2,0,Cv/2);l.addGeometry(f,r.copper,rv(0,c+3.95,p)),f.dispose(),l.cyl(.22,.42,1.5,10,0,c+3.95+s+.7,p,r.copper),l.cyl(.16,.46,.75,10,0,c+3.95+s+1.8,p,r.copper),l.sphere(.26,0,c+3.95+s+2.45,p,r.brass,{ws:10,hs:8}),l.sphere(.15,0,c+3.95+s+3,p,r.brass,{ws:8,hs:6}),O=14,ee=11.12,k=n+.22,j=Math.min(8.6,u*.36),A=1.08}if(!M)for(let e of[-1,1])l.box(1.45,.85,1.1,u*.27*e,T+.95,p+d*.26,r.metal),l.cyl(.3,.3,.08,10,u*.27*e,T+1.39,p+d*.26,r.metalDark);let te=t.name.length>17?86:t.name.length>13?100:118;wv(c,t.name,{bg:`#0c1118`,fg:`#f5eddc`,accent:t.accent,border:`rgba(255,255,255,0.2)`,width:1024,height:Math.max(96,Math.round(A/j*1024)),size:te,radius:10,borderWidth:4,padX:36},j,A,0,ee,k);let N=u/2-.35;for(let t of[-1,1]){let n=t*N,i=m+2.55;if(!(Math.abs(n)+1.2>13.6)){l.box(2.3,.62,1.1,n,.31,i,r.concrete),l.box(2.16,.06,.96,n,.62,i,r.soil);for(let e=0;e<5;e++)l.sphere(.38,n-.84+e*.42,.88,i,e%2?r.bush:r.leaf2,{ws:7,hs:5,scale:[1,.88,1]});for(let e=0;e<4;e++)l.sphere(.08,n-.7+e*.46,1.12+e%2*.06,i+.2,[r.flowerRed,r.flowerYellow,r.flowerWhite][e%3],{ws:6,hs:4});Tv(e,n-1.18,n+1.18,i-.58,i+.58,0,1.2,`planter`)}}for(let e of[-10.5,-5.2,5.2,10.5])l.cyl(.11,.13,.95,8,e,.475,13.1,r.metalDark),l.cyl(.14,.14,.08,8,e,.97,13.1,r.brass);l.build(c,{castShadow:!0,receiveShadow:!0}),Tv(e,-u/2-.55,u/2+.55,p-d/2-.55,p+d/2+.55,0,T+O,`tower`),e.towerGroup=c},warehouse:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.pavingDark,{uv:!1}),c.box(27.4,.02,.35,0,.03,8.3,r.paintYellow),c.box(27.4,.02,.35,0,.03,-8.3,r.paintYellow),c.box(20,1.5,13.5,0,.75,-3.25,r.brickFaded),c.box(20,7.699999999999999,13.5,0,5.35,-3.25,r.metalPanelBlue);for(let e=-2;e<=2;e++)c.box(.36,9.2,.3,e*4.9,4.6,3.54,r.metalDark);c.box(20.7,.25,14.2,0,9.319999999999999,-3.25,r.metalPanel),c.box(20.9,.36,.24,0,9.219999999999999,3.85,r.metalDark);for(let e=0;e<4;e++)c.box(3.2,.12,1.8,-6.9+e*4.6,9.52,-5.05,r.shopGlowCool,{rx:-.06});for(let e=0;e<3;e++){let t=-6.2+e*6.2;c.box(4.45,4.95,.2,t,2.6,3.59,r.metalDark),c.box(4.15,4.7,.12,t,2.55,3.66,r.metalPanel,{uvScale:[1,1]});for(let e=0;e<11;e++)c.box(4.12,.055,.06,t,.35+e*.43,3.73,r.metalDark);for(let e of[-1,1])c.box(.24,.45,.35,t+e*2.15,.5,3.8,r.rubber);c.box(4.5,.25,.55,t,5.18,3.9,r.metalDark)}for(let e of[-8.7,8.7]){c.box(1.5,1.8,.12,e,6.5,3.58,r.glassDark);for(let t=0;t<3;t++)c.box(.06,1.8,.16,e-.72+t*.72,6.5,3.63,r.metalDark)}for(let e of[-7.5,-2.5,3,7.5])c.cyl(.32,.38,1.15,10,e,10.049999999999999,-6.45,r.metal),c.cyl(.55,.55,.16,10,e,10.68,-6.45,r.metalDark);c.box(3,1.4,2.2,7.6,10.18,-1.65,r.metal);for(let e=0;e<3;e++)c.cyl(.36,.36,.06,10,6.6+e*.95,10.899999999999999,-.5299999999999998,r.metalDark,{rx:Cv/2});for(let e of[-10.15,10.15])c.cyl(.1,.1,9.2,8,e,4.6,3.67,r.metalDark);for(let e of[-.5,.5])for(let t of[-.5,.5])c.box(.12,2.1,.12,-7.2+e,10.5,-8.45+t,r.metalDark);c.box(1.45,.12,1.45,-7.2,11.579999999999998,-8.45,r.metalDark),c.cyl(.75,.75,1.55,16,-7.2,12.399999999999999,-8.45,r.plasticDark),c.cyl(.79,.79,.1,16,-7.2,13.2,-8.45,r.metalDark),ty(c,r,-12.2,5.1,0,r.containerRed,0),ty(c,r,-12.2,5.1,0,r.containerOchre,1),ty(c,r,12.2,6.8,0,r.containerGreen,0),ty(c,r,12,.8,0,r.containerBlue,0);for(let[e,t,n]of[[-8.5,11.3,1],[-9.6,11.4,.8],[8.4,11.7,1],[9.5,12,.9]]){c.box(1.3*n,.95*n,1.1*n,e,.475*n,t,r.cardboard),c.box(1.36*n,.08*n,1.16*n,e,.96*n,t,r.boardWood);for(let i=0;i<2;i++)c.box(.12,.96*n,1.18*n,e-.38*n+i*.76*n,.48*n,t,r.woodDark)}for(let[e,t,n]of[[-10.4,8.4,r.blueMetal],[-10.4,9.3,r.redMetal],[-10.9,8.8,r.blueMetal],[10.6,9.7,r.yellowMetal],[11.2,9.1,r.blueMetal]])c.cyl(.42,.42,1.15,12,e,.59,t,n),c.cyl(.44,.44,.06,12,e,1.18,t,r.metalDark),c.cyl(.44,.44,.06,12,e,.05,t,r.metalDark);for(let[e,t]of[[-10.4,8.4],[-10.4,9.3],[10.6,9.7]])c.cyl(.43,.43,.05,12,e,.78,t,r.metalDark),c.cyl(.43,.43,.05,12,e,.42,t,r.metalDark);c.box(1.7,2.5,1.7,-12,1.25,12.7,r.concrete),c.box(1.9,.18,1.9,-12,2.58,12.7,r.metalDark),c.box(1,.8,.08,-12,1.85,13.57,r.glassDark);for(let e of[-9.5,9.5])c.cyl(.1,.15,7.4,8,e,3.7,11.5,r.metalDark),c.box(1.9,.14,.5,e,7.45,11.15,r.metalDark),c.box(1.6,.07,.4,e,7.35,11.15,r.bulbWhite);wv(s,t.name,{bg:`#122236`,fg:`#f3e9d2`,accent:t.accent,border:`rgba(255,255,255,0.18)`,width:1024,height:196,size:114,radius:8},9.6,1.84,0,8.15,3.82),wv(s,`STORAGE · FREIGHT · CUSTOMS`,{bg:`rgba(10,16,24,0.88)`,fg:`#ffbd62`,width:1024,height:100,size:54,subSize:40},7.2,.7,0,6.95,3.84),c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-10.2,10.2,-10.2,3.7,0,13.7,`warehouse`),Tv(e,-13.5,-10.9,2.1,8.1,0,5.4,`container`),Tv(e,10.9,13.5,3.8,9.8,0,3,`container`),Tv(e,10.7,13.3,-2.1,3.7,0,3,`container`),Tv(e,-10.7,-7.4,10.6,12.2,0,1.2,`crates`),Tv(e,7.5,10.6,11,12.9,0,1.2,`crates`),Tv(e,-13.1,-10.9,11.8,13.8,0,2.7,`gatehouse`)},factory:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.pavingDark,{uv:!1});for(let e=0;e<26;e++){let e=(i()-.5)*26,t=(i()-.5)*26;if(Math.abs(e)<10&&t<3)continue;let n=.2+i()*.4;c.sphere(n,e,n*.6,t,i()<.5?r.leafDry:r.bush,{ws:6,hs:4,scale:[1,n*1.8,1]})}for(let e=0;e<6;e++)c.box(2.4+i()*4,.02,1.4+i()*2.5,(i()-.5)*20,.03,4+i()*9,r.soil);let l=-4.2;c.box(18,1.2,12,0,.6,l,r.brickDark),c.box(18,7.999999999999999,12,0,5.199999999999999,l,r.brick);for(let e=-2;e<=2;e++)for(let t of[-1,1])c.box(.55,8.7,.4,e*4.3,4.35,l+t*6.18,r.brickDark),c.box(.72,.35,.55,e*4.3,8.799999999999999,l+t*6.2,r.concreteDark);for(let e=0;e<5;e++){let t=-6.7+e*3.35;for(let n of[3,6.6]){c.box(1.9,2.5,.1,t,n,1.8599999999999999,e===2&&n===6.6?r.plasticDark:r.glassDark),c.box(2.2,.18,.2,t,n+1.34,1.9,r.brickDark),c.box(2.2,.14,.24,t,n-1.34,1.91,r.concreteDark);for(let e=-1;e<=1;e++)c.box(.08,2.5,.14,t+e*.64,n,1.92,r.metalDark);c.box(1.9,.07,.14,t,n,1.92,r.metalDark)}}c.box(4.6,4.8,.2,0,2.4,1.9,r.concreteDark),c.box(4.2,3.6,.14,0,3,1.9499999999999997,r.metalPanelRust);for(let e=0;e<8;e++)c.box(4.16,.05,.06,0,1.4+e*.44,2.03,r.rust);for(let e=0;e<3;e++){let t=-9+e*6,n=Math.hypot(6.3,2.3),i=Math.atan2(2.3,6.3);c.box(n,.18,12.7,t+3,10.37,l,r.roofTin,{rz:i}),c.box(.12,2.4499999999999997,12.5,t+6+.02,10.4,l,r.shopGlowCool);for(let e=1;e<6;e++)c.box(.16,2.3,.08,t+6+.06,10.35,-10.2+e/6*12,r.metalDark)}for(let e of[-1,1]){let t=e*9.01;c.addTriangle([[t,9.2,1.7999999999999998],[t,9.2,-10.2],[t,11.5,-5.399999999999999]],e>0?r.brick:r.brickDark,[0,0,1,0,.5,1])}for(let[e,t,n,i]of[[-10.3,-6.8,27,1.18],[10,-8.2,19,.95]]){c.cyl(i*.74,i,n,14,e,n/2,t,r.brick);for(let a=1;a<5;a++)c.cyl(i*(.76+.24*(1-a/5))+.06,i*(.76+.24*(1-a/5))+.06,.28,14,e,a/5*n,t,r.metalDark);c.cyl(i*.92,i*.7,.5,14,e,n+.2,t,r.metalDark),c.cyl(i*.68,i*.68,.08,14,e,n+.02,t,r.plasticDark)}c.cyl(1.3,1.3,3.2,14,11.2,1.6,6.4,r.rust),c.cyl(1.35,1.35,.14,14,11.2,3.2,6.4,r.metalDark),c.tube([[11.2,3.2,6.4],[11.2,5.4,6.4],[9.6,7.2,5.5],[9,9.2,5.2]],.16,r.rust,10,6),c.tube([[-11.3,.3,4.8],[-11.3,2.8,4.8],[-8.9,2.8,4.8],[-8.9,.3,4.8]],.13,r.rust,10,6);for(let[e,t,n]of[[7.7,9.8,1.25],[9.2,10.5,1],[-7.8,10.3,1.1]])c.box(1.25*n,+n,1.1*n,e,.5*n,t,r.woodDark),c.box(1.3*n,.08*n,1.15*n,e,+n,t,r.boardWood);for(let[e,t]of[[-9.8,8.3],[-9,9.1],[-10.4,9.6]])c.cyl(.4,.4,1.12,12,e,.56,t,r.rust),c.cyl(.42,.42,.06,12,e,1.15,t,r.metalDark);for(let t of[-6.2,6.2])c.box(.75,2.7,.75,t,1.35,13.3,r.brickDark),c.box(.92,.2,.92,t,2.78,13.3,r.concreteDark),c.sphere(.17,t,3.05,13.3,r.metalDark,{ws:8,hs:6}),Tv(e,t-.4,t+.4,12.9,13.7,0,3.1,`gatepost`);for(let e=0;e<8;e++)c.box(.05,1.5+e%2*.15,.06,-6+e*0,.9,12.35-e*.14,r.rust,{rx:.08*e});c.box(.06,.07,2.3,-6.05,1.58,11.4,r.rust,{rx:.9,ry:.3}),wv(s,`OLD STEELWORKS`,{bg:`rgba(24,15,12,0.9)`,fg:`#e5c48f`,accent:`#ff7a45`,border:`rgba(255,150,90,0.3)`,width:1024,height:180,size:120,stroke:`rgba(0,0,0,0.5)`,strokeWidth:5,radius:6},8.6,1.5,0,8.35,2.1799999999999997),c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-9.4,9.4,-10.6,2.1999999999999997,0,12,`factory`),Tv(e,-11.8,-8.8,-8.3,-5.3,0,27,`smokestack`),Tv(e,8.8,11,-9.4,-7,0,19,`smokestack`),Tv(e,9.6,12.8,4.8,8,0,3.4,`tank`)},mall:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.pavingDark,{uv:!1}),c.box(26,.022,1.3,0,.03,13,r.paving);for(let e=0;e<4;e++)c.box(5.4-e*.35,.025,.72,0,.035,10+e*.9,e%2?r.paving:r.concreteLight);let l=-2.6,u=`glassTeal`,d=Ev(e,u,11,4,Math.floor(i()*9e4),{...ey(u),litChance:.55,nightIntensity:1.65});c.box(24.76,5.4,17.76,0,2.7,l,r.concreteDark),c.box(24.95,.3,17.95,0,5.340000000000001,l,r.concreteLight),c.box(25.02,.22,18.02,0,5.5200000000000005,l,r.metalDark),c.box(24,10,17,0,10.4,l,d);for(let e of[-1,1])for(let t of[-1,1])c.box(.5,10,.5,e*11.75,10.4,l+t*8.25,r.metalDark);for(let e=2;e<4;e+=2)c.box(24.35,.18,17.35,0,5.4+e/4*10,l,r.metalDark);c.box(24.72,.34,17.72,0,15.5,l,r.concreteLight);for(let e of[-1,1]){let t=e*8.35;c.box(6.6,3.1,.08,t,1.95,6.3,e>0?r.shopGlow:r.shopGlowCool);for(let e=0;e<=4;e++)c.box(.12,3.3,.18,t-3.3+e/4*6.6,1.95,6.36,r.metalDark);c.box(6.75,.14,.2,t,3.55,6.36,r.metalDark),c.box(6.75,.14,.2,t,.4,6.36,r.metalDark),c.box(7,.13,1.25,t,3.82,6.9,e>0?r.awningRed:r.awningGreen,{rx:.25}),c.box(7,.22,.06,t,3.52,7.48,e>0?r.awningRed:r.awningGreen)}for(let e of[-1,1]){c.box(.08,3,10,e*12.42,1.95,-2.3000000000000003,r.shopGlowCool);for(let t=0;t<=4;t++)c.box(.14,3.2,.12,e*12.46,1.95,-7.300000000000001+t/4*10,r.metalDark);c.box(.16,.14,10.2,e*12.46,3.5,-2.3000000000000003,r.metalDark)}c.box(8.2,15.4,.22,0,7.9,6.42,r.shopGlowCool);for(let e of[-4.1,-2.05,0,2.05,4.1])c.box(.15,15.6,.34,e,7.9,6.5,r.metalDark);for(let e of[.35,4.3,8.45,12.3,15.55])c.box(8.45,.18,.34,0,e,6.5,r.metalDark);for(let e of[-1,1])c.box(1.5,4,.12,e*.78,2.06,6.58,r.glassDark),c.cyl(.04,.04,.85,8,e*.2,2,6.680000000000001,r.brass),c.box(2.9,.14,.2,e*.78,4.2,6.640000000000001,r.metalDark);c.box(12.4,.22,3.2,0,4.62,7.880000000000001,r.metalDark),c.box(12.4,.08,.1,0,4.48,9.45,r.bulbNeon);for(let e of[-1,1]){c.box(.1,.08,3.05,e*6.14,4.48,7.880000000000001,r.bulbNeon),c.box(.16,4.46,.16,e*5.9,2.23,9.23,r.metalDark);for(let t=0;t<4;t++)c.cyl(.12,.12,.03,10,e*(1.5+t*1.35),4.5,7.380000000000001,r.bulbWarm)}wv(s,t.name,{bg:`#0b0f18`,fg:`#ffd9f4`,accent:`#ff5ccf`,border:`rgba(255,110,210,0.55)`,width:1024,height:144,size:112,glow:`#ff5ccf`,glowBlur:12,radius:8},11,1.56,0,5.72,6.7);for(let e of[-1,1])c.box(.24,4,.24,e*5,17.7,.3999999999999999,r.metalDark),c.box(.2,1.8,2.2,e*5,16.4,-.3999999999999999,r.metalDark,{rx:.65});c.box(12.8,2.8,.25,0,19.4,.3999999999999999,r.plasticDark),wv(s,`NOVA GALLERIA`,{bg:`#0a0d14`,fg:`#ff7bdc`,accent:`#67e8ff`,border:`rgba(255,120,225,0.55)`,width:1024,height:210,size:122,glow:`#ff4fd0`,glowBlur:20,sub:`SHOPPING  ·  CINEMA  ·  DINING`,subSize:36,subColor:`#9fe8ff`,radius:6},12.2,2.5,0,19.4,.5499999999999998),wv(s,`CINEMA`,{bg:`rgba(8,10,16,0.94)`,fg:`#ff86e0`,border:`rgba(255,120,225,0.5)`,glow:`#ff4fd0`,width:512,height:200,size:112,radius:8},4.6,1.8,12.7,12,.8,Cv/2),wv(s,`ARCADE`,{bg:`rgba(8,10,16,0.94)`,fg:`#7cecff`,border:`rgba(100,230,255,0.5)`,glow:`#39d8ff`,width:512,height:200,size:112,radius:8},4.6,1.8,12.7,9.7,.8,Cv/2),c.box(3.2,1.6,2.2,-8.2,16.36,-6.4,r.metal),c.box(2.4,1.2,1.8,8.7,16.18,-7,r.metalDark);for(let e=0;e<3;e++)c.cyl(.45,.45,1.5,12,-6+e*2.1,16.4,-8.4,r.plasticDark);for(let t of[-1,1]){let n=t*8.7;c.box(2.4,.62,1.15,n,.31,9.98,r.concrete),c.box(2.24,.06,1,n,.62,9.98,r.soil);for(let e=0;e<5;e++)c.sphere(.4,n-.84+e*.42,.9,9.98,e%2?r.bush:r.leaf2,{ws:7,hs:5,scale:[1,.9,1]});Tv(e,n-1.22,n+1.22,9.38,10.58,0,1.25,`planter`)}for(let e of[-1,1]){let t=e*4;c.box(2,.09,.48,t,.48,11.9,r.wood),c.box(2,.42,.08,t,.78,11.700000000000001,r.wood);for(let e of[-.85,.85])c.box(.08,.48,.46,t+e,.24,11.9,r.metalDark)}c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-12.55,12.55,-11.65,6.45,0,21.4,`mall`)},university:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.014,0,r.grass,{uv:!1}),c.plane(5,12,0,.03,8,r.paving,{uv:!1}),c.plane(24,2.4,0,.032,8.4,r.paving,{uv:!1});for(let e of[-1,1])c.box(.24,.12,12,e*2.62,.06,8,r.concrete),c.box(24,.12,.24,0,.06,9.72,r.concrete);let l=Math.floor(i()*9e4),u=Ev(e,`classic`,9,4,l,{...ey(`classic`),nightIntensity:1.75});c.box(22.5,.8,13,0,.4,-3.9,r.concreteDark),c.box(22,10.2,12.5,0,.3+5.1,-3.9,u),c.box(22.7,.35,13.2,0,10.55,-3.9,r.concreteLight);for(let e of[-1,1]){c.box(4.2,9.6,1.3,e*7,5.2,2.9000000000000004,r.concreteLight);for(let t=0;t<2;t++)c.box(1.1,2.6,.1,e*7,3.4+t*3.3,3.5700000000000003,r.glassDark),c.box(1.4,.16,.2,e*7,1.95+t*3.3,3.59,r.trimWhite),c.box(1.4,.16,.2,e*7,4.85+t*3.3,3.59,r.trimWhite)}for(let e=0;e<6;e++){let t=-8.5+e/5*17;c.box(1,.3,1,t,.15,3.7,r.concreteLight),c.cyl(.36,.42,.22,12,t,.41,3.7,r.concreteLight),c.cyl(.33,.37,7.55,14,t,4.295,3.7,r.trimWhite);for(let e=0;e<8;e++)c.cyl(.375,.375,.035,14,t,1.25+e*.9,3.7,r.trimCream);c.cyl(.38,.32,.2,12,t,8.29,3.7,r.concreteLight),c.box(1.08,.2,1.08,t,8.45,3.7,r.concreteLight)}c.box(19.6,.78,2.9,0,8.9,3.5,r.concreteLight),c.box(19.9,.16,3.05,0,9.3,3.5,r.trimWhite);let d=9.360000000000001,f=11.65,p=4.92,m=4.5600000000000005;c.addTriangle([[-9.8,d,p],[9.8,d,p],[0,f,p]],r.concreteLight,[0,0,1,0,.5,1]),c.addTriangle([[9.8,d,m],[-9.8,d,m],[0,f,m]],r.concrete,[0,0,1,0,.5,1]),c.addQuad([[-9.8,d,p],[0,f,p],[0,f,m],[-9.8,d,m]],r.concrete,{uv:[0,0,.5,1,.5,1,0,0]}),c.addQuad([[0,f,p],[9.8,d,p],[9.8,d,m],[0,f,m]],r.concreteLight,{uv:[.5,1,1,0,1,0,.5,1]}),c.cyl(.7,.7,.16,20,0,10.340000000000002,5,r.brass,{rx:Cv/2}),c.cyl(.45,.45,.2,20,0,10.340000000000002,5.02,r.concreteLight,{rx:Cv/2});for(let e=0;e<5;e++){let t=.95-e*.19;c.box(15+e*.65,t,.5,0,t/2,4.6000000000000005+e*.48,e%2?r.concreteLight:r.concrete)}let h=-3.0999999999999996,g=Ev(e,`classic`,3,3,l+3,{...ey(`classic`),nightIntensity:1.65});c.box(4.6,7.4,4.6,0,14.25,h,g),c.box(5.2,.28,5.2,0,18.05,h,r.concreteLight),c.box(5.4,.12,5.4,0,18.28,h,r.copper);let _=new dc(3.3,3.6,4,1,!1,Cv/4);c.addGeometry(_,r.roofSlate,rv(0,20.1,h,0,0,0,1,1,1)),_.dispose(),c.cyl(.05,.09,2.4,6,0,23,h,r.metalDark),c.sphere(.22,0,24.25,h,r.brass,{ws:10,hs:8}),c.cyl(1.18,1.18,.12,24,0,15.35,-.7199999999999998,r.brass,{rx:Cv/2}),c.cyl(.98,.98,.16,24,0,15.35,-.6999999999999997,r.ceramic,{rx:Cv/2});for(let e=0;e<12;e++){let t=e/12*Cv*2;c.box(.075,.22,.05,Math.sin(t)*.78,15.35+Math.cos(t)*.78,-.5999999999999998,r.plasticDark,{rz:-t})}c.box(.075,.58,.06,.16,15.54,-.5799999999999997,r.plasticDark,{rz:-.55}),c.box(.06,.8,.06,-.24,15.16,-.5599999999999997,r.plasticDark,{rz:.95}),c.cyl(.1,.1,.08,12,0,15.35,-.5299999999999998,r.brass,{rx:Cv/2}),wv(s,`NOVA CITY UNIVERSITY`,{bg:`#151b27`,fg:`#f4e6c4`,accent:`#e4bd70`,border:`rgba(240,210,150,0.45)`,width:1024,height:148,size:104,radius:6},8.6,1.2,0,9.920000000000002,4.97);let v=10.4;c.cyl(.28,.36,.4,10,-7.2,.2,v,r.concreteLight),c.cyl(.055,.075,8.4,8,-7.2,4.4,v,r.steel),c.box(2.1,1.25,.04,-6.1,7.65,v,r.blueMetal),c.box(2.1,.28,.05,-6.1,7.65,10.41,r.yellowMetal),c.box(.8,.8,.055,-6.7,7.65,10.415000000000001,r.trimWhite),c.sphere(.13,-7.2,8.72,v,r.brass,{ws:8,hs:6});for(let t of[-1,1]){c.box(7.5,.55,.9,t*8.8,.4,11.7,r.concrete);for(let e=0;e<8;e++)c.sphere(.48,t*8.8-3.5+e*1,.95,11.7,e%2?r.bush:r.leaf2,{ws:7,hs:5,scale:[1,.85,1]});Tv(e,t*8.8-3.9,t*8.8+3.9,11.2,12.2,0,1.3,`hedge`)}for(let e=0;e<4;e++){let t=5.2+e*.65;c.tube([[t,.05,10.799999999999999],[t,.85,10.799999999999999],[t,.85,11.6],[t,.05,11.6]],.035,r.metal,10,5)}c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-11.4,11.4,-10.55,2.75,0,11,`university`),Tv(e,-2.4,2.4,-5.5,-.6999999999999997,9.5,24.5,`clocktower`);for(let t=0;t<6;t++){let n=-8.5+t/5*17;Tv(e,n-.42,n+.42,3.2800000000000002,4.12,0,8.5,`column`)}},market:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.pavingDark,{uv:!1}),c.box(5,.024,16.5,0,.03,6.2,r.paving);for(let e=0;e<6;e++)c.box(4.9,.03,.07,0,.045,-1.5+e*2.6,r.concrete);let l=-8.2;c.box(24,.18,8,0,.09,l,r.concreteDark),c.box(24,5.4,.45,0,2.7,-11.979999999999999,r.brick);for(let e of[-1,1]){c.box(.45,5.4,8,e*11.78,2.7,l,r.brick);for(let t=0;t<3;t++)c.box(.1,1.9,1.3,e*12.03,3,-10.399999999999999+t*2.2,r.glassDark),c.box(.16,.16,1.55,e*12.06,4.02,-10.399999999999999+t*2.2,r.trimCream),c.box(.16,.16,1.55,e*12.06,1.98,-10.399999999999999+t*2.2,r.trimCream)}for(let e=0;e<=6;e++){let t=-12+e*4;c.box(.52,5.4,.52,t,2.7,-4.499999999999999,r.brickDark),c.box(.72,.24,.72,t,.14,-4.499999999999999,r.concrete),c.box(.68,.2,.68,t,5.300000000000001,-4.499999999999999,r.trimCream),c.box(.68,.16,.68,t,2.9,-4.499999999999999,r.trimCream)}c.box(24.5,.62,.72,0,5.25,-4.449999999999999,r.woodDark);for(let e=0;e<12;e++)c.box(2,.9,.07,-11+e*2,4.54,-4.06,e%2?r.awningCream:r.awningRed,{rx:.16});let u=Math.hypot(4.55,1.95),d=Math.atan2(1.95,4.55);c.box(25.1,.18,u,0,6.395,-5.924999999999999,r.roofTin,{rx:d}),c.box(25.1,.18,u,0,6.395,-10.475,r.roofTin,{rx:-d}),c.cyl(.12,.12,25.2,8,0,7.430000000000001,l,r.metalDark,{rz:Cv/2});for(let e of[-1,1]){let t=e*12.02;c.addTriangle([[t,5.4,-4.199999999999999],[t,5.4,-12.2],[t,7.3500000000000005,l]],e>0?r.brick:r.brickDark,[0,0,1,0,.5,1])}for(let e=0;e<5;e++){let t=-9.4+e*4.7;c.box(3.7,2.4,.14,t,2.4,-11.649999999999999,e%2?r.shopGlow:r.shopGlowCool),c.box(3.9,.52,.46,t,1.62,-11.379999999999999,r.woodDark),c.box(3.6,.08,.5,t,.5,-11.379999999999999,r.wood),c.box(3.4,.16,.9,t,4.28,-11.25,e%2?r.awningGreen:r.awningRed,{rx:.25}),wv(s,[`FRESH CATCH`,`SPICE MARKET`,`MAMA’S KITCHEN`,`FRUIT & CO.`,`NOVA ROAST`][e],{bg:`rgba(20,16,12,0.9)`,fg:`#f8dba6`,border:`rgba(250,200,120,0.4)`,width:512,height:112,size:60,radius:6},3.25,.72,t,3.68,-11.54);for(let n=0;n<5;n++){let i=t-1.3+n*.65;c.box(.5,.3,.5,i,1.15,-10.899999999999999,[r.cardboard,r.wood,r.redMetal,r.blueMetal][(n+e)%4]);for(let t=0;t<3;t++)c.sphere(.13,i-.14+t%2*.26,1.38+Math.floor(t/2)*.12,-10.899999999999999+(t-1)*.1,[r.leaf3,r.flowerRed,r.flowerYellow,r.flowerPink][(e+n+t)%4],{ws:6,hs:4})}}for(let e=0;e<9;e++){let t=-10+e*2.5;c.tube([[t,5.2,-6.699999999999999],[t,4.1,-6.699999999999999]],.018,r.plasticDark,3,4),c.sphere(.14,t,4,-6.699999999999999,r.bulbWarm,{ws:8,hs:6})}let f=[-9.2,-3.1,3.1,9.2],p=[[r.awningRed,r.awningCream],[r.awningGreen,r.awningCream],[r.awningRed,r.awningCream],[r.awningGreen,r.awningCream]];f.forEach((t,n)=>{let[i,a]=p[n];for(let e of[-1.42,1.42])for(let n of[-.85,1.05])c.box(.1,2.75,.1,t+e,1.375,2+n,r.woodDark);c.box(2.95,.9,.76,t,.45,2.5,r.wood),c.box(3.08,.1,.9,t,.95,2.5,r.woodLight);for(let e=0;e<4;e++)c.box(.04,.78,.05,t-1.05+e*.7,.46,2.89,r.woodDark);for(let e=0;e<6;e++)c.box(.55,.07,2.75,t-1.375+e*.55+.275,2.72,2.12,e%2?a:i,{rx:.17});for(let e=0;e<6;e++)c.box(.55,.32,.06,t-1.375+e*.55+.275,2.45,3.4299999999999997,e%2?a:i);for(let e=0;e<3;e++){let i=t-.92+e*.92;c.box(.78,.24,.58,i,1.12,2.48,r.cardboard),c.box(.82,.05,.62,i,1.25,2.48,r.woodLight);let a=[r.flowerRed,r.flowerYellow,r.leaf3,r.cone,r.bushFlower,r.flowerPink][(n*3+e)%6];for(let e=0;e<9;e++)c.sphere(.115,i-.24+e%3*.24,1.36+Math.floor(e/3)*.08,2.33+Math.floor(e/3)*.14,a,{ws:6,hs:4})}wv(s,[`FRUIT`,`FLOWERS`,`BREAD & CO.`,`SPICES`][n],{bg:`rgba(20,16,12,0.9)`,fg:`#ffe1a6`,border:`rgba(255,210,140,0.4)`,width:512,height:128,size:80,radius:6},1.8,.45,t,2.2,3.31);for(let e of[-1,0,1])c.sphere(.11,t+e,2.28,2.95,r.bulbWarm,{ws:8,hs:6});Tv(e,t-1.56,t+1.56,1,3.1,0,2.8,`stall`)});for(let[e,t,n,i]of[[-10.4,-2.7,1.2,.2],[-8.8,-2.9,.95,-.1],[9.3,-2.7,1.1,.25],[10.6,-2.6,.9,0]])c.box(1.3*n,.95*n,1.15*n,e,.475*n,t,r.cardboard,{ry:i}),c.box(1.36*n,.07*n,1.2*n,e,.96*n,t,r.boardWood,{ry:i});wv(s,t.name,{bg:`#231710`,fg:`#ffe1aa`,accent:`#ffb347`,border:`rgba(255,195,120,0.45)`,width:1024,height:190,size:118,radius:6,stroke:`rgba(0,0,0,0.4)`,strokeWidth:5},11.2,2.08,0,7.8500000000000005,-6.799999999999999),c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-12.25,12.25,-12.45,-4.049999999999999,0,10.350000000000001,`market`),Tv(e,-10.9,-7.2,-3.5,-1.9,0,1.2,`crates`),Tv(e,7.8,11.2,-3.3,-1.8,0,1.2,`crates`)},marina:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.pavingDark,{uv:!1}),c.plane(15,13,-5.8,.022,6,r.paving,{uv:!1}),c.plane(9,2.2,8.2,.03,12.6,r.floorWoodDark,{uv:!1});for(let e=0;e<8;e++)c.box(.1,.08,2.2,4.1+e*1.15,.07,12.6,r.woodDark);let l=-3.6;c.box(11.4,.45,9,l,.225,-3.6,r.concreteDark),c.box(11.4,4.25,9,l,2.575,-3.6,r.plasterBlueGrey),c.box(12.9,.24,10.5,l,4.82,-3.7,r.metalPanelBlue),c.box(12.96,.16,.16,l,4.680000000000001,1.58,r.trimWhite);for(let e=0;e<9;e++)c.box(.16,4,.1,-8.75+e*10.3/8,2.575,.94,e%2?r.woodDark:r.wood);for(let e of[-1,1]){let t=l+e*2.9;c.box(3.5,2.75,.09,t,1.95,.97,e<0?r.shopGlow:r.shopGlowCool);for(let e=0;e<=3;e++)c.box(.1,2.9,.17,t-1.75+3.5/3*e,1.95,1.02,r.trimDark);c.box(3.7,.13,.19,t,3.38,1.02,r.trimDark),c.box(3.7,.13,.19,t,.53,1.02,r.trimDark)}c.box(1.25,2.65,.1,l,1.78,.9899999999999999,r.glassDark),c.box(.08,2.7,.17,-4.26,1.78,1.0299999999999998,r.trimDark),c.box(.08,2.7,.17,-2.94,1.78,1.0299999999999998,r.trimDark),c.cyl(.035,.035,.55,8,-3.9,1.85,1.0899999999999999,r.brass);for(let e of[-1,1]){c.box(.08,2.3,4.4,l+e*5.72,2.2,-3.2,r.shopGlowCool);for(let t=0;t<=2;t++)c.box(.14,2.45,.1,l+e*5.7700000000000005,2.2,-5.4+t*2.2,r.trimDark)}c.box(6.8,.16,2.2,l,3.62,2,r.wood,{rx:.12}),c.box(6.8,.26,.09,l,3.42,3.07,r.trimWhite);for(let e of[-6.7,-.5])c.box(.19,3.4,.19,e,1.7,2.9499999999999997,r.woodDark),c.box(.32,.16,.32,e,.08,2.9499999999999997,r.concrete);c.box(2.4,.9,1.8,-6.800000000000001,5.38,-5.2,r.metal),c.cyl(.55,.55,1.1,14,0,5.5,-5.4,r.plasticDark),wv(s,`NOVA MARINA`,{bg:`#102434`,fg:`#f8efd9`,accent:`#62d8f2`,border:`rgba(120,220,245,0.5)`,width:1024,height:190,size:124,radius:8},7.4,1.38,l,5.42,1.0999999999999999),c.cyl(.07,.09,3.1,8,2.2,1.55,11.9,r.woodDark),c.box(2.5,.78,.08,2.5,2.55,11.9,r.wood,{rz:-.04}),ny(c,r,8.5,3.6,0,r.trimWhite,r.redMetal,1),ny(c,r,8.4,10,0,r.trimWhite,r.blueMetal,2);for(let[e,t,n]of[[-10.8,8.2,r.redMetal],[-10.2,9.1,r.metal],[1,2.2,r.blueMetal]])c.box(1,1.35,.8,e,.7,t,n),c.box(1.06,.08,.86,e,1.4,t,r.metalDark);for(let e of[5.2,11.2]){let[t,n]=[e,12.3];c.cyl(.06,.07,1.2,8,t,.62,n,r.woodDark),c.tube([[t,1.2,n+.02],[t+.34,1.26,n+.02],[t+.36,1.56,n+.02],[t,1.62,n+.02],[t-.36,1.56,n+.02],[t-.34,1.26,n+.02]],.075,r.cone,16,6,!0)}c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-9.5,2.1+.2,-8.1-.2,1.0999999999999999,0,6.2,`marina`),Tv(e,7.2,9.8,1,6.2,0,2.8,`boat`),Tv(e,7.1,9.7,7.4,12.6,0,2.8,`boat`),Tv(e,-11.5,-9.5,7.6,9.7,0,1.45,`dockbox`)},yachtClub:function(e){let{block:t,parent:n,M:r,rng:i}=e,{cx:a,cz:o}=t,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv;c.plane(28,28,0,.012,0,r.paving,{uv:!1}),c.plane(27,3,0,.025,12.6,r.floorWoodDark,{uv:!1}),c.box(10.5,.03,6.2,0,.03,5.8,r.pavingDark),c.box(3.4,.12,6,8.8,.06,5.6,r.concreteLight),c.box(2.8,.04,5.4,8.8,.132,5.6,r.shopGlowCool),c.box(19,5.3,10.5,0,2.65,-4.6,r.plasterWhite),c.box(20.2,.42,11.7,0,.21,-4.6,r.concreteDark);for(let[e,t,n]of[[-6.1,5,r.shopGlow],[6.1,5,r.shopGlowCool]]){c.box(t,2.9,.09,e,2.15,.6900000000000004,n);for(let n=0;n<=4;n++)c.box(.1,3.05,.18,e-t/2+n/4*t,2.15,.7500000000000004,r.woodDark);c.box(t+.2,.14,.2,e,3.62,.7500000000000004,r.woodDark),c.box(t+.2,.16,.2,e,.68,.7500000000000004,r.woodDark)}for(let e of[-1,1])c.box(1.25,2.95,.1,e*.64,2,.7100000000000004,r.glassDark),c.cyl(.035,.035,.7,8,e*.22,1.95,.8000000000000004,r.brass);c.box(2.8,.18,.22,0,3.52,.7700000000000004,r.woodDark);for(let e=0;e<24;e++)c.box(.11,4.8,.16,-9.1+e*18.2/23,2.9299999999999997,.8100000000000004,e%3==0?r.woodDark:r.wood);c.box(22.6,.24,13.7,0,5.62,-3.5999999999999996,r.concreteLight),c.box(22.7,.1,.34,0,5.54,-1.9799999999999995,r.wood);for(let e of[-1,1])c.box(.34,.1,13.6,e*11.22,5.54,-3.5999999999999996,r.wood);c.box(13.4,3.5,7.7,0,7.51,-4.8,r.plasterWhite),c.box(7.2,2.6,.1,2.2,7.41,-.9099999999999997,r.shopGlowCool);for(let e=0;e<=4;e++)c.box(.12,2.75,.17,-1.4+e*1.8,7.41,-.8699999999999998,r.woodDark);c.box(7.5,.14,.19,2.2,8.78,-.8699999999999998,r.woodDark),c.box(7.5,.14,.19,2.2,5.9799999999999995,-.8699999999999998,r.woodDark);for(let e=0;e<10;e++)c.box(.16,3.25,.12,-6.1+e*.48,7.51,-.8899999999999997,e%2?r.wood:r.woodDark);for(let e of[-1,1]){c.box(.09,2.2,4.5,e*6.72,7.46,-4.6,r.shopGlow);for(let t=0;t<=2;t++)c.box(.16,2.36,.1,e*6.76,7.46,-6.85+t*2.25,r.woodDark)}for(let e of[-1,0,1])c.box(.1,1.05,.1,e*7.6,6.34,-2.05,r.woodDark);for(let e of[-1,1])c.box(.08,.08,3,e*7.6,6.88,-3.55,r.woodDark),c.box(.04,.88,2.9,e*7.6,6.38,-3.55,r.showerGlass);c.box(15.2,.08,.08,0,6.88,-2.05,r.woodDark),c.box(15,.86,.035,0,6.38,-2.05,r.showerGlass),c.box(16,.26,10.1,0,9.4,-4.6,r.concreteLight),c.box(16.060000000000002,.12,.28,0,9.28,-3.35,r.wood);for(let e of[-4.2,-1.4,1.4,4.2])c.box(.16,2.2,.16,e,10.61,-5.2,r.woodDark);for(let e of[-1.6,.6,1.3])c.box(9.3,.15,.18,0,11.71,-4.8+e,r.wood);for(let e=0;e<11;e++)c.box(.12,.12,3.4,-4.5+e*.9,11.82,-4.8999999999999995,r.wood);c.cyl(.6,.6,1.2,14,-3.5,10.16,-7,r.plasticDark),wv(s,`NOVA YACHT CLUB`,{bg:`#101a24`,fg:`#f6e8c9`,accent:`#e8bd6a`,border:`rgba(240,200,130,0.5)`,width:1024,height:180,size:118,radius:8},8.6,1.5,0,5.68,.8700000000000003);let l=-6.4;c.box(3.6,.16,2.1,l,.38,5.6,r.wood);for(let e of[-1.6,1.6])for(let t of[-.9,.9])c.box(.14,.38,.14,l+e,.19,5.6+t,r.woodDark);c.box(1.35,.26,.8,-7.25,.6,5.6,r.fabricCream),c.box(1.35,.26,.8,-5.550000000000001,.6,5.6,r.fabricCream);for(let e of[-1,1])c.box(.5,1,2.1,l+e*2.05,.56,5.6,r.woodLight),c.box(.18,.45,1.95,l+e*2.08,1.05,5.6,r.fabricCream),c.box(.5,.28,2.1,l+e*2.05,.22,5.6,r.woodDark);for(let e of[-9,-3.8000000000000003])for(let t of[4.1,7.1])c.box(.15,2.75,.15,e,1.6,t,r.woodDark);for(let e of[4.1,7.1])c.box(5.4,.16,.16,l,3,e,r.wood);for(let e=0;e<8;e++)c.box(.12,.12,3.3,-8.9+e*.72,3.12,5.6,r.wood);c.box(.7,.3,.7,l,.58,5.8,r.metalDark);for(let e=0;e<5;e++)c.sphere(.09,l+(e-2)*.12,.77,5.8,r.cone,{ws:6,hs:4});for(let t of[-1,1]){let n=t*2.6,i=1.8500000000000003;c.cyl(.55,.42,.86,14,n,.43,i,r.concreteLight),c.cyl(.5,.5,.06,14,n,.86,i,r.soil);for(let e=0;e<4;e++)c.sphere(.34,n+Math.cos(e*1.6)*.24,1.2+e%2*.15,i+Math.sin(e*1.6)*.24,e%2?r.bush:r.leaf2,{ws:7,hs:5});Tv(e,n-.58,n+.58,1.2700000000000005,2.43,0,1.5,`planter`)}c.build(s,{castShadow:!0,receiveShadow:!0}),Tv(e,-9.8,9.8,-10.15,1.0500000000000003,0,11.8,`yachtclub`),Tv(e,-8.7,-4.1000000000000005,4.3999999999999995,6.8,0,1.3,`terrace`)},beachVilla:function(e){let{block:t,parent:n,colliders:r,M:i,rng:a}=e,{cx:o,cz:s}=t,c=new nv;c.plane(28,28,o,.004,s,i.paving,{uv:!1}),c.build(n,{castShadow:!1,receiveShadow:!0}),Sv({parent:n,colliders:r,M:i,rng:a,lotX:o,lotZ:s,w:11.4,d:8.8,hz:-3.4,floors:2,wallMat:i.plasterWhite,trimMat:i.trimDark,roofType:`flat`,roofMat:i.roofFlat,doorMat:i.woodDark,shutter:null,balcony:!0,abandoned:!1,driveway:!1,lotW:14,lotD:28,gateMat:i.gateBlack,doorX:-1.2,houseNumber:1,roofRise:2,accentPatch:!1,flowerBoxes:!1,boundary:!1,wallHgt:1.2,waterTank:!0,onRoofTank:!0,roofAc:!0,aerial:!1,yardGrass:!1,porch:!0,fenceMat:i.plasterWhite});let l=new fi;l.position.set(o,.16,s),n.add(l);let u=new nv;u.box(7,.08,8,4.2,.06,8.3,i.wood);for(let e=0;e<12;e++)u.box(.06,.085,8,.75+e*.62,.062,8.3,i.woodDark);u.box(3.6,.12,5,4,.07,8.3,i.bathTile);let d=new bl({color:1940661,roughness:.07,metalness:.2,clearcoat:1,envMapIntensity:1.5,transparent:!0,opacity:.86});d.name=`poolWater`,e.poolMats=e.poolMats||[],e.poolMats.push(d),u.box(3.15,.035,4.5,4,.145,8.3,d);for(let[e,t,n,r]of[[4,5.85,3.8,.28],[4,10.75,3.8,.28],[2.25,8.3,.28,4.5],[5.75,8.3,.28,4.5]])u.box(n,.16,r,e,.12,t,i.concreteLight);Tv(e,2.15,5.85,5.75,10.9,0,.6,`pool`);for(let[e,t,n]of[[-4.8,8.4,.15],[-4.3,10,.05]]){u.box(.72,.12,1.9,e,.42,t,i.woodLight,{ry:n}),u.box(.64,.12,1.3,e,.55,t+.22,i.fabricCream,{ry:n}),u.box(.64,.12,.8,e,.76,t-.72,i.fabricCream,{ry:n,rx:-.55});for(let r of[-.25,.25])for(let a of[-.75,.75])u.box(.06,.36,.06,e+r,.22,t+a,i.woodDark,{ry:n})}let f=-1.6;u.cyl(.05,.06,2.5,8,f,1.25,9.4,i.woodDark),u.cyl(.08,1.65,.55,12,f,2.55,9.4,i.awningCream),u.sphere(.08,f,2.86,9.4,i.woodDark,{ws:6,hs:5}),u.box(1.2,.07,.7,f,.55,9.5,i.woodLight);for(let e of[-.5,.5])u.box(.08,.52,.08,f+e,.26,9.5,i.woodDark);for(let[e,t]of[[.7,12.2],[6.6,12.3],[.5,4.6]]){u.cyl(.36,.28,.55,12,e,.3,t,i.planter||i.plantPot),u.cyl(.32,.32,.05,12,e,.59,t,i.soil);for(let n=0;n<5;n++)u.sphere(.3,e+Math.cos(n*1.3)*.2,.86+n%2*.3,t+Math.sin(n*1.3)*.2,n%2?i.leaf2:i.bush,{ws:7,hs:5})}u.build(l,{castShadow:!0,receiveShadow:!0}),e.addPalm&&(e.addPalm(o+6.4,s+12.6,7.4),e.addPalm(o-5.9,s+11.9,6.6))},heroHomes:function(e){let{block:t,parent:n,colliders:r,M:i,rng:a}=e,o=t.cx,s=t.cz,c=new nv;c.plane(28,28,o,.004,s,i.grass,{uv:!1,rx:-vv/2}),c.build(n,{castShadow:!1,receiveShadow:!0});let l=Sv({parent:n,colliders:r,M:i,rng:a,lotX:o-7,lotZ:s,w:10.5,d:8.8,hz:-2.5,floors:2,wallMat:i.plasterAbandoned,trimMat:i.trimCream,roofType:`gableX`,roofMat:i.roofSlate,doorMat:i.doorBlue,shutter:null,balcony:!0,abandoned:!0,driveway:!0,gateMat:i.gateTeal,doorX:-.55,houseNumber:24,roofRise:2.15,accentPatch:!0,flowerBoxes:!1,boundaryMat:i.plasterGrey,wallCap:i.concrete,aerial:!0,roofAc:!1});e.houseRefs=e.houseRefs||{},e.houseRefs[t.name||`hero`]=l,Sv({parent:n,colliders:r,M:i,rng:a,lotX:o+7,lotZ:s,w:9.8,d:8.4,hz:-2.7,floors:1,wallMat:i.plasterYellow,trimMat:i.trimWhite,roofType:`gableX`,roofMat:i.roofTerra,doorMat:i.doorGreen,shutter:i.doorGreen,shutterDark:i.trimDark,balcony:!1,abandoned:!1,driveway:!0,gateMat:i.gateBlack,doorX:-.45,houseNumber:26,roofRise:2,accentPatch:!1,flowerBoxes:!0,boundaryMat:i.plasterBlueGrey,wallCap:i.concreteLight,aerial:!0,roofAc:!1,porch:!0})},heroHomes2:function(e){let{block:t,parent:n,colliders:r,M:i,rng:a}=e,o=t.cx,s=t.cz,c=new nv;c.plane(28,28,o,.004,s,i.grass,{uv:!1,rx:-vv/2}),c.build(n,{castShadow:!1,receiveShadow:!0});let l=Sv({parent:n,colliders:r,M:i,rng:a,lotX:o-7,lotZ:s,w:10.2,d:8.6,hz:-2.4,floors:2,wallMat:i.plasterWhite,trimMat:i.trimDark,roofType:`flat`,roofMat:i.roofFlat,doorMat:i.woodDark,shutter:null,balcony:!0,abandoned:!1,driveway:!0,gateMat:i.gateBlack,doorX:-.45,houseNumber:31,accentPatch:!1,flowerBoxes:!1,boundaryMat:i.plasterGrey,wallCap:i.concrete,aerial:!1,roofAc:!0,waterTank:!0,onRoofTank:!0}),u=new nv;for(let e=0;e<4;e++)u.box(1,.14,.08,-4.1+e*.2,3.15,1.98,i.wood,{rz:0});u.box(3.8,.22,.08,3.2,3.52,1.98,i.concreteDark),u.build(l.group,{castShadow:!1,receiveShadow:!1}),Sv({parent:n,colliders:r,M:i,rng:a,lotX:o+7,lotZ:s,w:10,d:8.6,hz:-2.7,floors:1,wallMat:i.plasterBlue,trimMat:i.trimWhite,roofType:`hip`,roofMat:i.roofSlate,doorMat:i.woodDark,shutter:i.trimWhite,shutterDark:i.plasterBlueGrey,balcony:!1,abandoned:!1,driveway:!1,gateMat:i.gateBlack,doorX:-.2,houseNumber:33,roofRise:2.5,accentPatch:!1,flowerBoxes:!0,boundaryMat:i.brick,wallCap:i.concreteLight,aerial:!0,roofAc:!1});let d=new nv,f=13.88;for(let e=0;e<26;e++){let t=o+7-4.4+e*.34;Math.abs(t-(o+7+-.2))<.8||(d.box(.08,.62,.05,t,1.68,s+f+.16,i.trimWhite),d.box(.11,.08,.09,t,1.95,s+f+.16,i.trimWhite))}d.box(9.2,.07,.06,o+7,1.52,s+f+.16,i.trimWhite),d.box(9.2,.07,.06,o+7,1.84,s+f+.16,i.trimWhite),d.build(n,{castShadow:!1,receiveShadow:!0})},rowhouses:function(e){let{block:t,parent:n,colliders:r,M:i}=e,a=t.cx,o=t.cz,s=t.style,c=e.rng,l=new nv;l.plane(28,28,a,.004,o,s===`poor`?i.grassDry:i.grass,{uv:!1}),l.build(n,{castShadow:!1,receiveShadow:!0}),(s===`poor`?[{wallMat:i.plasterPink,roofType:`gableX`,roofMat:i.roofTin,floors:1,trim:i.trimCream,door:i.doorBlue,abandoned:!1,shutter:i.doorBlue,num:4,patch:!0,rise:1.6,boundaryMat:i.brickFaded},{wallMat:i.plasterMint,roofType:`flat`,roofMat:i.roofFlat,floors:2,trim:i.trimCream,door:i.doorRed,abandoned:!1,shutter:null,num:6,patch:!0,rise:1.4,boundaryMat:i.brickFaded},{wallMat:i.brickFaded,roofType:`gableX`,roofMat:i.roofTin,floors:1,trim:i.trimCream,door:i.doorBrown,abandoned:!0,shutter:null,num:8,patch:!0,rise:1.55,boundaryMat:i.brickFaded}]:[{wallMat:i.plasterCream,roofType:`gableX`,roofMat:i.roofTerra,floors:2,trim:i.trimWhite,door:i.doorRed,abandoned:!1,shutter:i.doorRed,num:11,rise:1.8,boundaryMat:i.plasterCream},{wallMat:i.plasterBlueGrey,roofType:`gableZ`,roofMat:i.roofSlate,floors:1,trim:i.trimWhite,door:i.doorBlue,abandoned:!1,shutter:i.doorBlue,num:13,rise:1.7,boundaryMat:i.brickFaded},{wallMat:i.plasterPink,roofType:`gableX`,roofMat:i.roofTerra,floors:2,trim:i.trimCream,door:i.doorGreen,abandoned:!1,shutter:i.doorGreen,num:15,rise:1.8,boundaryMat:i.plasterGrey}]).forEach((e,t)=>{let l=a-14+9.333333333333334*(t+.5);Sv({parent:n,colliders:r,M:i,rng:c,lotX:l,lotZ:o,lotW:9.213333333333335,lotD:28,w:s===`poor`?8.2:8.4,d:7.2,hz:-3.3,floors:e.floors,wallMat:e.wallMat,trimMat:e.trim,roofType:e.roofType,roofMat:e.roofMat,doorMat:e.door,shutter:e.shutter,shutterDark:i.trimDark,balcony:e.floors>1,abandoned:e.abandoned,driveway:!1,doorX:-1.05,houseNumber:e.num,roofRise:e.rise,accentPatch:e.patch||!1,flowerBoxes:!e.abandoned,boundaryMat:e.boundaryMat,wallCap:i.concreteLight,narrow:!0,gateMat:i.gateRust,aerial:t%2==0,waterTank:!0})});let u=new nv;if(u.tube([[a-14,5.8,o+6],[a-7,5.35,o+6.5],[a,5.699999999999999,o+6]],.025,i.plasticDark,10,4),u.tube([[a,5.699999999999999,o+6],[a+7,5.3,o+6.4],[a+14,5.8,o+5.8]],.025,i.plasticDark,10,4),u.tube([[a-14,5.6,o+5.8],[a-6,5.1,o+6.2],[a-1,5.449999999999999,o+5.8]],.02,i.plasticDark,10,4),s===`poor`){let e=a-11.3,t=o+12.2;u.cyl(.12,.16,.85,10,e,.43,t,i.rust),u.cyl(.05,.05,.55,8,e+.14,.95,t,i.rust,{rz:-.7}),u.box(.5,.12,.5,e,.06,t,i.concreteDark)}u.build(n,{castShadow:!0,receiveShadow:!0})},garage:function(e){let{block:t,parent:n,colliders:r,M:i}=e,a=t.cx,o=t.cz,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv,l=(e,t,n,i,s,c,l=`garage`)=>{r.push({minX:a+Math.min(e,t),maxX:a+Math.max(e,t),minZ:o+Math.min(n,i),maxZ:o+Math.max(n,i),minY:.16+s,maxY:.16+c,tag:l})},u=(t,n,r=5.2,i=.07,s=0xffc27a)=>{e.lampPools&&e.lampPools.push({x:a+t,z:o+n,y:.16+i,r,color:s,intensity:.85})};c.plane(28,28,0,.012,0,i.pavingDark,{uv:!1}),c.plane(22.6,8.3,0,.03,9.75,i.concrete,{uv:!1});for(let e=0;e<=8;e++)c.box(.045,.012,8.2,-11.2+e*2.8,.038,9.75,i.concreteDark);c.box(22.6,.012,.045,0,.038,9.75,i.concreteDark);for(let e of[-10.4,-.55,.55,10.4])c.box(.13,.014,6,e,.04,8.9,i.paintYellow);c.box(20.8,.014,.13,0,.04,5.95,i.paintYellow);for(let[e,t,n,r,a]of[[-5.2,7.6,1.8,1,.4],[5.8,8.4,1.3,.8,-.5],[-8.6,11.2,.9,.6,1.1],[4.1,6.9,.7,.5,.2]])c.cyl(n*.5,n*.5,.006,10,e,.036,t,i.roadPatch,{ry:a});c.box(.6,.02,.6,5.4,.035,7,i.metalDark);let d=5.45,f=22.4,p=-12.2;c.box(21.7,.06,17.4,0,.03,-3.3,i.concreteLight);for(let e of[-5.4,5.4]){c.box(8.8,.012,16.2,e,.066,-3.6,i.pavingDark);for(let t of[-4.4,4.4])c.box(.12,.014,16.2,e+t,.072,-3.6,i.paintYellow);c.box(1.3,.014,.18,e,.074,4.6,i.paintWhite)}c.box(1.5,.012,16.6,0,.066,-3.4,i.concrete),c.box(.4,d,17.8,-11,d/2,-3.3,i.garageBrick),c.box(.4,d,17.8,f/2-.2,d/2,-3.3,i.garageBrick),c.box(f,d,.4,0,d/2,-12,i.garageBrick),c.box(f,1.97,.42,0,4.435,5.39,i.garageBrick),c.box(22.9,.2,.7,0,5.48,5.5,i.concrete),c.box(22.7,.2,.34,0,3.47,5.4799999999999995,i.concreteDark);for(let e of[-11.05,-0,11.05])e!==0&&(c.box(.55,3.45,.18,e,1.725,5.68,i.garageBrick),c.box(.7,.24,.26,e,3.36,5.699999999999999,i.concrete));let m=(e,t,n)=>{let r=[[e,5.45,5.6],[e,5.45,p],[e,6.47,-3.3]];t?c.addTriangle([r[1],r[0],r[2]],n):c.addTriangle([r[0],r[1],r[2]],n)};m(-11,!0,i.garageBrick),m(f/2-.2,!1,i.garageBrick),c.box(21.5,.35,.05,0,3.75,-11.77,i.garageBrick),c.box(21.5,.08,.06,0,3.52,-11.76,i.paintYellow);let h=Math.atan2(1.1,9.6),g=Math.hypot(9.6,1.1)+.05;c.box(23.9,.12,g,0,5.92,1.5,i.roofTin,{rx:h}),c.box(23.9,.12,g,0,5.92,-8.1,i.roofTin,{rx:-h}),c.box(24.1,.16,.34,0,6.55,-3.3,i.metalDark);for(let e of[-6.8,0,6.8]){c.box(2.8,.06,1.5,e,6.12,2.1,i.shopGlowCool,{rx:h});for(let t of[-1.45,1.45])c.box(.1,.1,1.65,e+t,6.13,2.1,i.metalDark,{rx:h})}for(let e of[-9.2,9.2])c.cyl(.16,.2,.8,8,e,6,-1.8,i.metal),c.sphere(.34,e,6.5,-1.8,i.metal,{ws:10,hs:7,scale:[1,.8,1]});c.box(24,.12,.16,0,5.36,6.319999999999999,i.metalDark);for(let e of[-11.75,11.75])c.cyl(.075,.075,5.3,8,e,2.65,6.1,i.metalDark),c.box(.3,.18,.3,e,5.3,6.1,i.metalDark);for(let e of[-9.2,-5.6,-2,1.6,4.9]){c.box(21.6,.16,.14,0,5.08,e,i.metalDark);for(let t of[-7.2,-3.6,0,3.6,7.2])c.box(.09,.62,.09,t,5.4,e,i.metalDark)}c.box(.12,1.15,.12,0,5.7,-3.3,i.metalDark);for(let[e,t]of[[-5.4,-3.9],[5.4,-3.9],[-5.4,1.2],[5.4,1.2],[0,3.4]])c.cyl(.018,.018,.72,6,e,4.74,t,i.metalDark),c.cyl(.08,.42,.26,12,e,4.34,t,i.metalDark,{open:!0}),c.sphere(.12,e,4.3,t,i.bulbWarm,{ws:8,hs:6}),u(e,t,5.4);for(let e of[-5.6,5.6])c.box(2.4,.07,.16,e,3.43,5.1,i.bulbWhite);u(0,7.4,5.6,.07,0xffd9a8),c.box(.72,3.45,.5,0,1.725,5.38,i.garageBrick),c.box(.95,.55,.62,0,.275,5.3999999999999995,i.concreteDark),c.box(.95,.1,.66,0,.6,5.3999999999999995,i.concreteLight);for(let e=0;e<4;e++)c.box(.74,.12,.06,0,.95+e*.26,5.654999999999999,e%2?i.paintWhite:i.paintYellow);l(-.48,.48,5.1,5.72,0,3.5,`pier`);for(let e of[-8.2,8.2])c.box(.3,.22,.2,e,3.18,5.72,i.metalDark),c.sphere(.14,e,3.08,5.8,i.bulbWarm,{ws:8,hs:6});for(let e of[-5.6,5.6])c.cyl(.3,.3,9.6,12,e,3.32,4.6,i.metal,{rz:ry/2}),c.box(9.8,.1,.1,e,3.62,4.6,i.metalDark);for(let e of[-10.35,-1.05,1.05,10.35])c.cyl(.14,.16,1.05,10,e,.525,6.55,i.yellowMetal),c.cyl(.165,.165,.16,10,e,.78,6.55,i.rubber),c.cyl(.165,.165,.16,10,e,.3,6.55,i.rubber),c.sphere(.145,e,1.06,6.55,i.yellowMetal,{ws:8,hs:6}),l(e-.18,e+.18,6.369999999999999,6.7299999999999995,0,1.1,`bollard`);let _=-11.799999999999999,v=-11.44;for(let e of[-10.7,-7.9,-5.2,-2.7,-.6])c.box(.1,2.25,.07,e,1.125,-11.12,i.metalDark),c.box(.1,2.25,.07,e,1.125,-11.76,i.metalDark);for(let e of[.32,.92,1.52,2.12])c.box(10.1+.2,.06,.72,-5.6499999999999995,e,v,i.woodDark);let y=[i.cardboard,i.plasticDark,i.blueMetal,i.redMetal,i.paintWhite,i.cone],b=0;for(let e of[.36,.96,1.56,2.16]){let t=-10.25;for(;t<-.95;){let n=.32+b*37%10*.035,r=.26+b*17%7*.04;b*13%5!=0&&(c.box(n,r,.46,t+n/2,e+r/2,v,y[b%y.length]),b%4==0&&c.box(n+.02,.035,.48,t+n/2,e+r+.018,v,i.paintYellow)),t+=n+.2+b*7%4*.06,b++}}l(-10.85,-.5,_,-11.04,0,2.3,`shelf`);let x=-11.379999999999999;c.box(2.9,.09,.78,1.8,.95,x,i.woodLight),c.box(2.96,.04,.8300000000000001,1.8,.885,x,i.metalDark);for(let e=0;e<4;e++)c.box(.62,.72,.64,.76+e*.69,.5,x,e%2?i.redMetal:i.blueMetal),c.box(.5,.05,.03,.76+e*.69,.74,-11.044999999999998,i.steel),c.box(.5,.05,.03,.76+e*.69,.42,-11.044999999999998,i.steel);c.box(.26,.2,.3,.75,1.1,-11.299999999999999,i.steel),c.box(.16,.12,.42,.75,1.12,-11.129999999999999,i.metalDark),c.cyl(.07,.07,.22,10,1.2000000000000002,1.105,-11.479999999999999,i.cone),c.box(.56,.05,.34,2.35,1.02,-11.299999999999999,i.metalDark),c.box(.5,.07,.28,2.35,1.05,-11.299999999999999,i.steel);for(let e=0;e<4;e++)c.cyl(.035,.035,.2,6,2.18+e*.11,1.1,-11.299999999999999,i.chrome,{rz:ry/2,ry:.3*e});c.box(.34,.24,.22,2.9000000000000004,1.12,-11.499999999999998,i.plasticDark),c.box(.2,.1,.02,2.9000000000000004,1.16,-11.379999999999999,i.lampGreen),c.box(3.1,1.35,.06,1.8,2.05,-11.749999999999998,i.wood),c.box(3.2399999999999998,.08,.12,1.8,2.76,-11.719999999999999,i.metalDark),c.box(3.2399999999999998,.08,.12,1.8,1.34,-11.719999999999999,i.metalDark);for(let e=0;e<6;e++){let t=.6500000000000001+e*.46,n=.32+e%3*.12;c.box(.06,n,.045,t,2.3-e%2*.22,-11.7,i.steel),c.box(.2+e%3*.05,.07,.05,t,2.3-e%2*.22+n/2,-11.7,e%2?i.redMetal:i.metalDark)}c.cyl(.025,.025,.5,6,.5,1.25,-11.68,i.metalDark,{rz:.35}),c.cyl(.05,.17,.16,10,.3800000000000001,1.5,-11.68,i.metalDark),c.sphere(.09,.3800000000000001,1.44,-11.68,i.bulbWarm,{ws:8,hs:6}),l(1.8-1.45-.05,3.3,_,-10.969999999999999,0,1.05,`bench`);for(let e=0;e<3;e++){let t=4+e*.62;c.box(.58,2,.52,t,1,-11.52,e===1?i.blueMetal:i.metalPanelBlue);for(let e=0;e<3;e++)c.box(.38,.025,.02,t,1.78-e*.07,-11.254999999999999,i.metalDark);c.box(.05,.16,.04,t+.2,1.1,-11.239999999999998,i.chrome)}l(3.65,5.6,_,-11.219999999999999,0,2,`lockers`);let S=_v(`24`,{bg:`#f4efe4`,fg:`#b5302a`,border:`rgba(0,0,0,0.25)`,width:128,height:160,size:78,radius:4,sub:`MON`,subSize:30,subColor:`#2b2d33`},.5,.62,4.62,2.45,-11.77,0);s.add(S),c.cyl(.26,.26,.07,18,5.1,3,-11.749999999999998,i.metalDark,{rx:ry/2}),c.cyl(.22,.22,.02,18,5.1,3,-11.7,i.paintWhite,{rx:ry/2}),c.box(.025,.15,.02,5.12,3.05,-11.68,i.plasticDark),c.box(.11,.025,.02,5.04,3,-11.68,i.plasticDark);for(let e of[6.3,9.3])for(let t of[-11.7,-10.94])c.box(.1,2.5,.1,e,1.25,t,i.metalDark);for(let e of[.55,1.35,2.15]){c.box(3.1,.08,.86,7.8,e,-11.319999999999999,i.metalDark);for(let t=0;t<3;t++)c.cyl(.34,.34,.24,14,6.75+t*1.02,e+.22+0,-11.319999999999999,i.tire,{rz:ry/2}),c.cyl(.17,.17,.25,10,6.75+t*1.02,e+.22,-11.319999999999999,i.metal,{rz:ry/2})}l(6.15,9.45,_,-10.85,0,2.6,`tires`);for(let[e,t,n]of[[10.15,-10.85,i.redMetal],[9.5,-10.95,i.blueMetal]])c.cyl(.3,.3,.95,14,e,.475,t,n),c.cyl(.31,.31,.05,14,e,.3,t,i.metalDark),c.cyl(.31,.31,.05,14,e,.72,t,i.metalDark);c.cyl(.34,.34,1.35,14,10.2,.78,-9.3,i.redMetal),c.sphere(.34,10.2,1.45,-9.3,i.redMetal,{ws:12,hs:6,scale:[1,.6,1]}),c.box(.42,.3,.36,10.2,.34,-8.75,i.metalDark),c.cyl(.04,.04,.5,6,10.2,1.85,-9.3,i.chrome),l(9.1,10.7,-11.25,-8.45,0,1.95,`compressor`);for(let[e,t,n]of[[-10.25,-11.05,i.blueMetal],[-9.6,-11.15,i.yellowMetal]])c.cyl(.3,.3,.95,14,e,.475,t,n),c.cyl(.31,.31,.05,14,e,.3,t,i.metalDark),c.cyl(.31,.31,.05,14,e,.72,t,i.metalDark);let C=-5.2,w=-2.4;for(let e of[-7.2,-3.2]){c.box(.34,3.5,.34,e,1.75,w,i.metalDark),c.box(.52,.18,.56,e,.09,w,i.concreteDark),c.box(.28,3.2,.16,e,1.75,-2.16,i.blueMetal),c.box(.4,.26,.42,e,3.6,w,i.yellowMetal);for(let t of[-1.25,1.25])c.box(.16,.12,1.55,e,1.22,w+t*.72,i.yellowMetal),c.box(.3,.07,.3,e,1.31,w+t*1.42,i.rubber);l(e-.28,e+.28,-2.6999999999999997,-2.04,0,3.75,`lift`)}c.tube([[-7.2,2.6,-2.5],[-7.5,3.6,-2.6999999999999997],[-9.8,4.6,-6.5],[-10.100000000000001,4.9,-9.8]],.035,i.plasticDark,14,5),c.tube([[-3.2,2.6,-2.5],[-2.9000000000000004,3.6,-2.6999999999999997],[-1.8000000000000003,4.6,-6.5],[-2.2,4.9,-9.8]],.035,i.plasticDark,14,5);{let e=i.metalPanelBlue;c.box(1.76,.44,4.1,C,1.82,w,e),c.box(1.84,.14,3.3,C,1.62,w,i.plasticDark),c.box(1.66,.16,1.05,C,2.1,-.8999999999999999,e,{rx:-.045}),c.box(1.66,.18,.82,C,2.12,-4,e),c.box(1.52,.5,1.9,C,2.3600000000000003,-2.55,i.plasticDark),c.box(1.46,.09,1.5,C,2.64,-2.6399999999999997,i.rust),c.box(.05,.38,.86,-4.32,1.84,-2.12,i.rust),c.box(.05,.38,.86,-6.08,1.84,-2.12,e);for(let e of[-.84,.84])for(let t of[1.3,-1.32])c.cyl(.33,.33,.24,16,C+e,1.6500000000000001,w+t,i.tire,{rz:ry/2}),c.cyl(.19,.19,.25,10,C+e,1.6500000000000001,w+t,i.steel,{rz:ry/2});for(let e of[-.6,.6])c.box(.34,.14,.06,C+e,1.92,-.33999999999999986,i.lampOff);for(let e of[-.6,.6])c.box(.34,.14,.06,C+e,1.94,-4.46,i.taillight);c.box(1.84,.16,.16,C,1.7000000000000002,-.2999999999999998,i.metalDark),c.box(1.84,.16,.16,C,1.7000000000000002,-4.5,i.metalDark),c.box(.5,.03,.3,-6.35,2.22,-3.3,i.paintFaded),l(-6.2,-4.2,-4.6,-.19999999999999973,1.2,2.75,`liftedCar`)}{let t=-8.75;c.box(1.15,.72,.56,t,.5,-8.6,i.redMetal),c.box(1.22,.05,.62,t,.89,-8.6,i.metalDark),c.box(1.05,.06,.5,t,.42,-8.9,i.steel);for(let e of[-.48,.48])for(let n of[-.2,.2])c.cyl(.07,.07,.05,8,t+e,.09,-8.6+n,i.tire,{rz:ry/2});c.cyl(.025,.025,.52,8,-8.5,.95,-8.25,i.chrome,{ry:.5,rz:ry/2}),c.box(.14,.09,.16,-8.72,.95,-8.4,i.steel,{ry:.5}),c.box(.7,.03,.3,-9,.92,-8.85,i.plasticDark,{ry:.15}),l(-9.4,-8.1,-8.94,-8.26,0,.95,`toolCart`),e.pickups.push({id:`tool_torque`,x:a-8.35,z:o-8.3,y:1.18,label:`Torque wrench`,reward:45})}c.box(.5,.06,.5,5.8,.1,-6,i.metalDark),c.cyl(.06,.07,1.2,10,5.8,.72,-6,i.steel),c.box(.62,.46,.12,5.8,1.42,-6,i.plasticDark,{rx:-.45}),c.box(.52,.36,.03,5.8,1.44,-5.915,i.shopGlowCool,{rx:-.45}),c.box(.2,.04,.16,5.8,1.16,-5.9,i.plasticDark),c.tube([[5.8999999999999995,1.3,-6],[6.3,.6,-5.7],[6.7,.25,-5.3],[7.5,.2,-5.2]],.025,i.rubber,12,5),l(5.5,6.1,-6.3,-5.7,0,1.7,`scanner`),e.pickups.push({id:`tool_scanner`,x:a+5.8,z:o+-6+.35,y:1.5799999999999998,label:`Diagnostic scanner`,reward:55});{let t=4.0200000000000005;c.box(t,.09,1.4,8.71,.95,1.45,i.woodLight),c.box(t,.7,1.2799999999999998,8.71,.5,1.39,i.blueMetal);for(let e=0;e<3;e++)c.box(1.05,.56,.04,7.32+e*1.24,.5,2.135,e===1?i.redMetal:i.blueMetal),c.box(.44,.045,.05,7.32+e*1.24,.68,2.1599999999999997,i.steel);c.box(.06,1.25,3.2,10.74,1.85,1.4,i.wood);for(let e=0;e<5;e++)c.box(.05,.36,.06,10.69,1.95-e%2*.16,-.1+e*.58,i.steel),c.box(.05,.07,.22,10.69,2.14-e%2*.16,-.1+e*.58,e%2?i.yellowMetal:i.redMetal);c.box(.1,.2,.26,6.95,1.1,1.25,i.yellowMetal),c.box(.13,.1,.12,6.95,1,1.38,i.plasticDark),c.cyl(.035,.035,.18,8,6.95,1.12,1.06,i.steel,{rx:ry/2}),c.box(.42,.06,.3,7.45,1.03,1.2,i.metalDark);for(let e=0;e<6;e++)c.cyl(.045,.045,.09,8,7.3+e%3*.13,1.1,1.12+Math.floor(e/3)*.15,i.chrome);c.box(.3,.2,.36,9.8,1.1,1.5,i.redMetal),l(6.65,10.72,.75,2.15,0,1,`sideBench`),e.pickups.push({id:`tool_driver`,x:a+6.95,z:o+1.12,y:1.26,label:`Impact driver`,reward:50})}{let e=4.15;c.box(2.15,.08,.82,9.05,.95,e,i.woodDark),c.box(.12,.9,.74,8.100000000000001,.46,e,i.metalDark),c.box(.12,.9,.74,10,.46,e,i.metalDark),c.box(.6,.5,.06,9.57,.66,3.95,i.metalDark),c.box(.62,.4,.06,8.700000000000001,1.36,3.99,i.plasticDark,{rx:-.12}),c.box(.54,.32,.02,8.700000000000001,1.36,4.03,i.shopGlowCool,{rx:-.12}),c.box(.2,.22,.14,8.700000000000001,1.11,3.91,i.metalDark),c.box(.5,.035,.18,8.73,1.01,4.29,i.plasticDark),c.box(.22,.06,.28,9.4,1.02,4.25,i.plasticDark),c.cyl(.06,.05,.14,10,9.73,1.06,4.050000000000001,i.ceramic),c.box(.42,.06,.3,9.15,1.02,4.1000000000000005,i.paper,{ry:.2}),c.box(.36,.1,.05,8.270000000000001,1.04,e,i.paintYellow,{ry:.5});let t=8.950000000000001,n=5.1000000000000005;c.cyl(.04,.04,.44,8,t,.26,n,i.metalDark),c.box(.56,.1,.54,t,.5,n,i.plasticDark),c.box(.54,.56,.08,t,.86,5.36,i.plasticDark);for(let e=0;e<5;e++){let r=e/5*ry*2;c.box(.06,.05,.36,t+Math.sin(r)*.18,.07,n+Math.cos(r)*.18,i.metalDark,{ry:r})}c.tube([[8.700000000000001,1.15,3.95],[8.55,.5,3.7],[8.15,.5,3.45],[7.8500000000000005,.3,3.6500000000000004]],.02,i.plasticDark,10,5),l(7.9,10.200000000000001,3.6500000000000004,4.7,0,1.05,`desk`),l(8.600000000000001,9.3,4.750000000000001,5.48,0,.95,`chair`)}for(let e=0;e<3;e++)c.cyl(.34,.34,.24,14,-10,.2+e*.25,2.1,i.tire,{rz:ry/2}),c.cyl(.17,.17,.25,10,-10,.2+e*.25,2.1,i.steel,{rz:ry/2});c.box(.5,.16,1,2.2,.14,1.4,i.redMetal,{ry:.4}),c.cyl(.03,.03,1.1,6,2.35,.22,1.05,i.metalDark,{rx:ry/2+.15,ry:.4}),c.cyl(.09,.09,.06,8,2.5,.2,.55,i.plasticDark,{rx:ry/2+.15,ry:.4}),l(1.85,2.55,.9,1.9,0,.35,`floorJack`),c.box(1.2,.05,.72,4.6,.09,2.4,i.metalDark,{ry:.2}),c.box(1,.04,.5,4.6,.11,2.4,i.plasticDark,{ry:.2});for(let e=0;e<4;e++)c.cyl(.34,.34,.25,14,-11.9,.2+e*.255,7.9,i.tire),c.cyl(.34,.34,.25,14,-11.35,.2+e*.255,8.25,i.tire);for(let e=0;e<2;e++)c.cyl(.34,.34,.25,14,-11.62,1.23+e*.255,8.08,i.tire);l(-12.3,-10.95,7.5,8.6,0,1.75,`tires`);for(let[e,t]of[[3.3,6.6],[-8.9,10.6]])c.box(.42,.05,.42,e,.06,t,i.cone),c.cyl(.05,.17,.56,10,e,.35,t,i.cone),c.cyl(.085,.115,.1,10,e,.4,t,i.paintWhite);for(let e of[-10.4,10.4]){c.cyl(.34,.26,.58,12,e,.29,6.25,i.planter),c.cyl(.3,.3,.05,12,e,.57,6.25,i.soil);for(let t=0;t<4;t++)c.sphere(.28,e+Math.cos(t*1.6)*.16,.86+t%2*.24,6.25+Math.sin(t*1.6)*.16,t%2?i.bush:i.leaf2,{ws:7,hs:5});l(e-.36,e+.36,5.88,6.62,0,1.2,`planter`)}for(let e of[-1,1])for(let t of[-8.6,-4.6,-.6,3.2]){let n=e*11.225;c.box(.06,1.15,1.5,n,3.05,t,i.glassWarm),c.box(.14,.12,1.72,n+e*.03,3.68,t,i.trimCream),c.box(.2,.14,1.8,n+e*.04,2.42,t,i.concreteLight),c.box(.13,1.15,.08,n+e*.03,3.05,t,i.trimCream),c.box(.13,.07,1.5,n+e*.03,3.05,t,i.trimCream)}c.box(.6,.62,.9,11.5,3.4,-3.2,i.whiteMetal),c.cyl(.28,.28,.05,12,11.819999999999999,3.4,-3.2,i.metalDark,{rz:ry/2}),c.box(.08,.08,.4,11.299999999999999,3.4,-2.5,i.metalDark);{let e=-12.3,t=12.7;for(let n of[-.7,.7])c.box(.16,4.4,.16,e,2.2,t+n*.25,i.metalDark),c.box(.42,.2,.42,e,.1,t+n*.25,i.concreteDark);c.box(2.9,1.55,.22,e,4.05,t,i.metalDark),c.box(3,.1,.3,e,4.86,t,i.neonAmber),c.box(3,.07,.28,e,3.24,t,i.metalDark),s.add(_v(`KHAN MOTORS`,{bg:`#0f1a24`,fg:`#fdf2da`,accent:`#ffb347`,border:`rgba(255,190,95,0.55)`,glow:`#ffb347`,glowBlur:16,width:1024,height:300,size:138,sub:`AUTO REPAIR · PARTS · SERVICE`,subSize:44,subColor:`#ffcf85`,radius:10},2.72,.8,e,4.36,12.84,0)),s.add(_v(`EST. 1987`,{bg:`rgba(0,0,0,0)`,fg:`#ffcf85`,width:512,height:96,size:62},2.5,.46,e,3.62,12.84,0)),s.add(_v(`KHAN MOTORS`,{bg:`rgba(0,0,0,0)`,fg:`#ffcf85`,width:512,height:96,size:62},2.5,.46,e,3.62,12.559999999999999,ry)),l(-13.8,-10.8,12.399999999999999,13,0,4.95,`pylon`)}s.add(_v(`KHAN MOTORS`,{bg:`#0e1822`,fg:`#fdf2da`,accent:`#ffb347`,border:`rgba(255,190,95,0.6)`,glow:`#ffb347`,glowBlur:18,width:1200,height:230,size:132,sub:`AUTO REPAIR  ·  EST. 1987`,subSize:40,subColor:`#ffcf85`,radius:10,stroke:`rgba(0,0,0,0.45)`,strokeWidth:4},9.6,1.84,0,4.42,5.659999999999999,0));for(let[e,t]of[[-5.6,`BAY 01`],[5.6,`BAY 02`]])s.add(_v(t,{bg:`rgba(8,12,18,0.88)`,fg:`#ffd48a`,border:`rgba(255,190,95,0.4)`,width:384,height:110,size:72,radius:8},1.7,.49,e,3.76,5.6499999999999995,0));l(-11.2,-10.78,p,5.6,0,d,`garageWall`),l(f/2-.42,f/2,p,5.6,0,d,`garageWall`),l(-11.2,f/2,p,-11.78,0,d,`garageWall`),c.build(s,{castShadow:!0,receiveShadow:!0});let T=new nv;return T.cyl(.3,.27,.85,12,-10.35,.425,8.9,i.plasticGreen),T.cyl(.32,.32,.06,12,-10.35,.87,8.9,i.plasticDark),T.cyl(.26,.26,.14,12,-10.72,2.2,7.2,i.redMetal,{rz:ry/2}),T.cyl(.06,.06,.2,8,-10.7,2.2,7.2,i.metalDark,{rz:ry/2}),T.build(s,{castShadow:!0,receiveShadow:!0}),s},park:function(e){let{block:t,parent:n,colliders:r,M:i}=e,a=t.cx,o=t.cz,s=new fi;s.position.set(a,.16,o),n.add(s);let c=new nv,l=(e,t,n,i,s,c,l=`park`)=>{r.push({minX:a+Math.min(e,t),maxX:a+Math.max(e,t),minZ:o+Math.min(n,i),maxZ:o+Math.max(n,i),minY:.16+s,maxY:.16+c,tag:l})},u=(t,n,r=5.4,i=0xffc98a)=>{e.lampPools&&e.lampPools.push({x:a+t,z:o+n,y:.235,r,color:i,intensity:.75})};c.plane(28,28,0,.008,0,i.grass,{uv:!1});for(let[e,t,n,r]of[[-9.6,9.4,8.4,8],[2.6,11.2,5.6,4.2],[10.6,6.6,5.6,8.6]])c.box(n,.012,r,e,.014,t,i.grassDry);c.plane(2.6,14.4,.6,.022,-7,i.paving,{uv:!1}),c.plane(2.6,3.6,.6,.022,12.2,i.paving,{uv:!1}),c.plane(9.6,2.6,-8.6,.022,4.6,i.paving,{uv:!1}),c.plane(8.6,2.6,9.9,.022,4.6,i.paving,{uv:!1});for(let e of[-1.3,1.3])c.box(.12,.07,14.4,.6+e,.03,-7,i.concrete),c.box(.12,.07,3.6,.6+e,.03,12.2,i.concrete);for(let e of[-1.3,1.3])c.box(9.6,.07,.12,-8.6,.03,4.6+e,i.concrete),c.box(8.6,.07,.12,9.9,.03,4.6+e,i.concrete);c.cyl(5.15,5.15,.05,40,.6,.025,4.6,i.concrete),c.cyl(5,5,.06,40,.6,.042,4.6,i.paving),c.cyl(4.45,4.45,.016,40,.6,.08,4.6,i.pavingDark),c.plane(2.9,11.4,-5.95,.026,.3,i.paving,{uv:!1}),c.box(.1,.05,11.4,-4.5,.035,.3,i.concrete);{let e=-10.5,t=-1.7000000000000002,n=6.3999999999999995;c.box(6.699999999999999,.3,7.7,e,.15,t,i.concreteDark),c.box(n,.75,7.4,e,.375,t,i.brick),c.box(n,3.25,7.4,e,2.375,t,i.plasterBlueGrey),c.box(6.699999999999999,.16,7.7,e,3.95,t,i.trimCream),c.box(n,.42,7.4,e,4.16,t,i.plasterGrey),c.box(6.56,.1,7.5600000000000005,e,4.42,t,i.concrete),c.box(6.1,.05,7.1000000000000005,e,4.36,t,i.roofFlat),c.box(1.5,.85,1.1,-11.4,4.86,-3.2,i.metalPanel),c.cyl(.42,.42,.07,12,-11.4,5.3,-3.15,i.metalDark,{rx:iy/2}),c.cyl(.05,.05,1.1,6,-11,5.85,-3.2,i.metalDark),c.box(.8,.55,.8,-9.4,4.74,.2,i.concrete),c.cyl(.32,.32,.75,12,-9.4,5.36,.2,i.rust),c.box(.1,.62,7.2,-7.28,.5,t,i.brick);for(let e of[-5.15,-2.85,-.75,1.75])c.box(.22,3.9,.42,-7.24,1.95,e,i.trimCream);for(let[e,t]of[[-5.1,-3.05],[-2.65,-.98]]){let n=(e+t)/2,r=t-e;c.box(.08,1.95,r,-7.260000000000001,1.82,n,i.shopGlow),c.box(.16,.12,r+.1,-7.21,2.85,n,i.woodDark),c.box(.18,.1,r+.16,-7.2,.86,n,i.woodDark),c.box(.14,1.98,.07,-7.220000000000001,1.82,n,i.woodDark);for(let e of[-r/4,r/4])c.box(.12,1.95,.05,-7.220000000000001,1.82,n+e,i.woodDark);for(let e=0;e<3;e++)c.cyl(.075,.06,.15,8,-7.16,1,n-r/3+r/3*e,i.ceramic),c.sphere(.1,-7.180000000000001,1.12,n-r/3+r/3*e,e===1?i.flowerPink:i.leaf2,{ws:6,hs:5})}let r=-1.82;c.box(.12,2.35,1.16,-7.25,1.2,r,i.woodDark),c.box(.16,1.35,.86,-7.21,1.72,r,i.shopGlow),c.box(.17,.72,.86,-7.21,.98,r,i.doorBlue),c.box(.2,.09,.92,-7.2,1.03,r,i.brass),c.cyl(.028,.028,.3,8,-7.140000000000001,1.12,-2.12,i.brass),c.box(.3,.1,1.44,-7.140000000000001,.05,r,i.concreteLight),c.box(1.1,.08,1.6,-6.75,2.52,r,i.woodDark,{rz:-.12});for(let e of[-1,1])c.box(.05,.6,.05,-6.3,2.25,r+e*.68,i.metalDark,{rz:-.45});let a=7.2/13;for(let e=0;e<13;e++){let t=-5.300000000000001+a*(e+.5);c.box(1.08,.055,a*.96,-6.8,3.12,t,e%2?i.awningCream:i.awningRed,{rz:-.3}),c.box(.04,.26,a*.96,-6.3,2.82,t,e%2?i.awningCream:i.awningRed)}c.box(.07,.07,7.2,-6.3,2.95,t,i.woodDark);for(let e of[-2.95,-.68])c.box(.14,.2,.14,-7.18,2.62,e,i.metalDark),c.sphere(.1,-7.1,2.6,e,i.bulbWarm,{ws:8,hs:6});for(let e of[-12.2,-9.8])c.box(1.25,1.2,.08,e,2.3,2.02,i.glassWarm),c.box(1.45,.1,.16,e,2.95,2.06,i.trimCream),c.box(1.55,.13,.24,e,1.62,2.1,i.concreteLight),c.box(.07,1.2,.14,e,2.3,2.05,i.trimCream);c.cyl(.07,.07,4,8,-13.5,2,2.1,i.metalDark),c.cyl(.07,.07,4,8,-7.5,2,-5.5,i.metalDark),c.box(2.6,.5,.6,-9,.25,2.36,i.brick),c.box(2.4,.06,.44,-9,.52,2.36,i.soil);for(let e=0;e<6;e++)c.sphere(.24,-10.05+e*.42,.68,2.36,e%2?i.bush:i.leaf2,{ws:7,hs:5}),c.sphere(.06,-10+e*.42,.86,2.42,[i.flowerRed,i.flowerYellow,i.flowerPink][e%3],{ws:5,hs:4});l(-13.85,-6.25,-5.550000000000001,2.12,0,4.5,`cafe`),l(-10.3,-7.7,2,2.68,0,.95,`planter`),s.add(_v(`CAFÉ NOVA`,{bg:`#10222a`,fg:`#ffe7bd`,accent:`#ffb347`,border:`rgba(255,196,120,0.55)`,glow:`#ffb347`,glowBlur:14,width:1024,height:200,size:126,sub:`COFFEE  ·  BAKERY  ·  STORIES`,subSize:38,subColor:`#ffcf85`,radius:8},5.9,1.16,-7.16,3.86,-1.7,iy/2)),c.box(.08,.08,.9,-7,4.22,2.3,i.metalDark),s.add(_v(`CAFE`,{bg:`#10222a`,fg:`#ffd9a0`,border:`rgba(255,196,120,0.6)`,glow:`#ffb347`,glowBlur:12,width:384,height:256,size:128,radius:12},.9,.6,-7,4,2.78,0)),s.add(_v(`CAFE`,{bg:`#10222a`,fg:`#ffd9a0`,border:`rgba(255,196,120,0.6)`,glow:`#ffb347`,glowBlur:12,width:384,height:256,size:128,radius:12},.9,.6,-7,4,1.82,iy)),c.box(.5,.9,.05,-6.9,.47,1.3,i.chalkboard,{rx:-.2,ry:.5}),c.box(.5,.9,.05,-6.98,.45,1.38,i.chalkboard,{rx:.2,ry:.5}),c.box(.52,.07,.07,-6.94,.9,1.34,i.woodDark,{ry:.5}),u(-6.2,-1.8,5.2,0xffc27a)}let d=(e,t,n,r)=>{c.cyl(.055,.07,.72,10,e,.38,t,i.metalDark),c.cyl(.23,.26,.05,12,e,.05,t,i.metalDark),c.cyl(.52,.52,.055,18,e,.76,t,i.woodLight),c.cyl(.055,.045,.09,10,e+.2,.83,t+.1,i.ceramic),c.cyl(.04,.03,.07,10,e-.18,.82,t-.12,i.ceramic),c.cyl(.17,.15,.025,14,e-.05,.8,t+.25,i.ceramicBlue);for(let n of[.6,.6+iy]){let r=e+Math.sin(n)*.86,a=t+Math.cos(n)*.86;c.box(.42,.05,.42,r,.46,a,i.wood,{ry:n}),c.box(.42,.5,.05,r+Math.sin(n)*.2,.72,a+Math.cos(n)*.2,i.wood,{ry:n});for(let[e,t]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]]){let o=e*Math.cos(n)+t*Math.sin(n),s=-e*Math.sin(n)+t*Math.cos(n);c.box(.045,.45,.045,r+o,.225,a+s,i.metalDark)}}r&&(c.cyl(.035,.04,2.55,8,e+.32,1.3,t-.28,i.metalDark),c.cyl(.16,1.45,.42,12,e+.32,2.55,t-.28,n),c.sphere(.06,e+.32,2.8,t-.28,i.metalDark,{ws:6,hs:5}),c.cyl(.2,.24,.06,12,e+.32,.05,t-.28,i.concreteDark)),l(e-.62,e+.62,t-.62,t+.62,0,.86,`bistro`)};d(-5.55,-4.3,i.awningCream,!0),d(-5.6,1.45,i.awningRed,!0);{for(let e=0;e<14;e++){let t=e/14*iy*2,n=.6+Math.sin(t)*2.1,r=4.6+Math.cos(t)*2.1;c.box(1.06,.6,.2,n,.36,r,i.concrete,{ry:t}),c.box(1.1,.08,.32,n,.67,r,i.concreteLight,{ry:t}),c.box(1.04,.1,.26,n,.1,r,i.concreteDark,{ry:t})}let t=i.poolWater.clone();t.name=`fountainWater`,t.transparent=!0,t.opacity=.82,e.poolMats=e.poolMats||[],e.poolMats.push(t),c.cyl(2,2,.05,30,.6,.5,4.6,t),c.cyl(.52,.72,.75,14,.6,.9,4.6,i.concrete),c.cyl(1.02,1.06,.09,22,.6,1.24,4.6,i.concreteLight),c.cyl(.28,.5,.24,16,.6,1.36,4.6,i.concrete),c.cyl(.92,.3,.22,20,.6,1.55,4.6,i.concreteLight),c.cyl(.78,.78,.04,20,.6,1.68,4.6,t),c.cyl(.14,.2,.5,12,.6,1.9,4.6,i.concrete),c.sphere(.2,.6,2.28,4.6,i.concreteLight,{ws:12,hs:8}),c.cyl(.05,.07,.36,8,.6,2.56,4.6,i.brass);for(let e=0;e<4;e++){let t=e*iy/2+iy/4,n=Math.sin(t),r=Math.cos(t),a=[];for(let e=0;e<=6;e++){let t=e/6,i=.16+t*1.25;a.push([.6+n*i,2.45+Math.sin(t*iy)*.55-t*t*.95,4.6+r*i])}c.tube(a,.035,i.showerGlass,10,5)}l(-1.65,2.85,2.3499999999999996,6.85,0,.9,`fountain`);for(let e=0;e<4;e++){let t=e*iy/2,n=.6+Math.sin(t)*4.55,r=4.6+Math.cos(t)*4.55;c.box(1.6,.34,.62,n,.22,r,i.brick,{ry:t}),c.box(1.44,.06,.46,n,.41,r,i.soil,{ry:t});let a=[i.flowerRed,i.flowerYellow,i.flowerPink,i.flowerWhite];for(let o=0;o<5;o++){let s=(o-2)*.29,l=n+Math.cos(t)*s,u=r-Math.sin(t)*s;c.sphere(.15,l,.55,u,o%2?i.bush:i.leaf2,{ws:6,hs:4}),c.sphere(.07,l+.03,.68,u,a[(o+e)%4],{ws:5,hs:4})}}}let f=(e,t,n,r=!0)=>{let a=Math.cos(n),o=Math.sin(n),s=(n,r)=>[e+n*a+r*o,t-n*o+r*a];for(let e=0;e<4;e++){let[t,r]=s(0,-.12+e*.13);c.box(1.9,.05,.105,t,.47,r,i.woodLight,{ry:n})}for(let e=0;e<3;e++){let[t,r]=s(0,-.3-e*.035);c.box(1.9,.11,.05,t,.64+e*.14,r,i.woodLight,{ry:n,rx:-.18})}for(let e of[-.82,.82]){for(let t of[-.2,.2]){let[r,a]=s(e,t);c.box(.07,.46,.07,r,.23,a,i.metalDark,{ry:n})}let[t,r]=s(e,0);c.box(.08,.06,.62,t,.66,r,i.metalDark,{ry:n});let[a,o]=s(e,-.32);c.box(.07,.5,.07,a,.74,o,i.metalDark,{ry:n,rx:-.18})}if(r){let n=+Math.abs(a)+Math.abs(o)*.36,r=+Math.abs(o)+Math.abs(a)*.36;l(e-n,e+n,t-r,t+r,0,.95,`bench`)}},p=[iy/4,3*iy/4,5*iy/4,7*iy/4];for(let e of p){let t=.6+Math.sin(e)*6.35,n=4.6+Math.cos(e)*6.35;f(t,n,Math.atan2(.6-t,4.6-n))}f(-9.4,7.4,iy,!0),f(4.3,-2.9,iy/2,!0);for(let[e,t]of[[-3.4,10.4],[6.6,10.8],[4.9,-4],[-3.5,-.7]])c.cyl(.28,.25,.8,12,e,.41,t,i.plasticGreen),c.cyl(.3,.3,.06,12,e,.84,t,i.plasticDark),l(e-.28,e+.28,t-.28,t+.28,0,.9,`bin`);{c.plane(9.4,7.4,8.2,.018,-7.6,i.mulch,{uv:!1});for(let[e,t,n,r]of[[8.2,-11.36,9.6,.16],[8.2,-3.84,9.6,.16],[3.44,-7.6,.16,7.4],[12.96,-7.6,.16,7.4]])c.box(n,.12,r,e,.06,t,i.woodDark);let e=-9.3;for(let t of[-1.65,1.65]){for(let n of[-.72,.72])c.cyl(.055,.065,2.72,8,7.4+t,1.3,e+n*.86,i.metalPanelBlue,{rx:n>0?.3:-.3});c.cyl(.04,.04,1.35,6,7.4+t,1.15,e,i.metalPanelBlue,{rx:iy/2})}c.cyl(.065,.065,3.7,10,7.4,2.5,e,i.metalPanelBlue,{rz:iy/2});for(let t of[-.45,.5]){for(let n of[-.24,.24]){let r=n>0?.07:-.07;c.box(.025,2.12,.025,7.4+t+n,1.44,e,i.metal,{rz:r})}c.box(.56,.06,.22,7.4+t,.42,e,i.rubber)}l(5.5,9.3,-10.22,-8.38,0,2.55,`swings`);let t=-6.4;for(let e of[-.55,.55])for(let n of[-.55,.55])c.box(.12,1.6,.12,9.7+e,.8,t+n,i.woodDark);c.box(1.34,.09,1.34,9.7,1.52,t,i.woodLight);for(let e of[-1,1]){c.box(1.2,.07,.07,9.7,2.02,t+e*.6,i.wood),c.box(.07,.07,1.2,9.7+e*.6,2.02,t,i.wood);for(let n of[-.35,0,.35])c.box(.05,.5,.05,9.7+n,1.77,t+e*.6,i.woodDark),c.box(.05,.5,.05,9.7+e*.6,1.77,t+n,i.woodDark)}c.cyl(.05,1.12,.6,4,9.7,2.55,t,i.awningRed,{ry:iy/4});for(let e of[-.3,.3])c.box(.06,1.9,.06,9.7+e,.86,-7.220000000000001,i.woodDark,{rx:-.3});for(let e=0;e<5;e++)c.box(.56,.055,.09,9.7,.28+e*.3,-7.0600000000000005-e*.09,i.wood);c.box(3,.08,.72,11.479999999999999,.94,-6.300000000000001,i.paintYellow,{rz:.46});for(let e of[-1,1])c.box(3,.16,.06,11.479999999999999,1.04,-6.300000000000001+e*.38,i.paintYellow,{rz:.46});c.box(.72,.06,.72,12.94,.15,-6.300000000000001,i.paintYellow),l(9,10.399999999999999,-7.1000000000000005,-5.7,0,2.2,`slideTower`),l(10.399999999999999,13.2,-6.720000000000001,-5.880000000000001,0,1.4,`slide`);let n=(e,t,n,r)=>{c.cyl(.09,.13,.2,10,e,.1,t,i.metalDark),c.cyl(.07,.07,.28,8,e,.31,t,i.steel),c.box(.24,.26,.68,e,.6,t,r,{ry:n}),c.box(.2,.36,.24,e+Math.sin(n)*.36,.82,t+Math.cos(n)*.36,r,{ry:n,rx:.35}),c.box(.06,.16,.06,e+Math.sin(n)*.34,1.04,t+Math.cos(n)*.34,i.woodDark,{ry:n}),c.cyl(.03,.03,.5,6,e,.84,t,i.metal,{rz:iy/2,ry:n}),l(e-.3,e+.3,t-.3,t+.3,0,.9,`rider`)};n(5.3,-5.2,.6,i.redMetal),n(11.4,-9.6,-.9,i.blueMetal),c.cyl(.11,.08,.16,10,7.6,.1,-5.8,i.cone),c.sphere(.15,10.4,.17,-5,i.flowerRed,{ws:10,hs:8})}let m=(e,t)=>{c.cyl(.22,.3,.22,12,e,.11,t,i.metalDark),c.cyl(.06,.1,3.1,10,e,1.7,t,i.metalDark),c.cyl(.13,.13,.1,12,e,3.25,t,i.metalDark),c.sphere(.27,e,3.52,t,i.bulbWarm,{ws:12,hs:8,scale:[1,1.12,1]}),c.cyl(.03,.3,.2,12,e,3.9,t,i.metalDark),c.sphere(.06,e,4.04,t,i.brass,{ws:8,hs:6}),l(e-.16,e+.16,t-.16,t+.16,0,3.6,`lantern`),u(e,t,6.2)};m(.6,-.6000000000000003),m(.6,9.6+.2),m(5.8,4.6),m(-7,9.6),m(2.35,-8.6),m(-1.15,-10.6),m(11.7,8);let h=(e,t,n,s)=>{c.box(n,.3,s,e,.19,t,i.brick),c.box(n-.18,.06,s-.18,e,.36,t,i.soil);let l=[i.flowerRed,i.flowerYellow,i.flowerPink,i.flowerWhite],u=Math.max(2,Math.round(n/.34)),d=Math.max(2,Math.round(s/.3));for(let r=0;r<u;r++)for(let a=0;a<d;a++){let o=e-n/2+.25+r/Math.max(1,u-1)*(n-.5),f=t-s/2+.25+a/Math.max(1,d-1)*(s-.5);c.sphere(.13,o,.46+(r+a)%2*.04,f,(r+a)%2?i.bush:i.leaf2,{ws:6,hs:4}),c.sphere(.065,o+.02,.6+(r+a)%2*.04,f,l[(r*3+a)%4],{ws:5,hs:4})}r.push({minX:a+e-n/2,maxX:a+e+n/2,minZ:o+t-s/2,maxZ:o+t+s/2,minY:.16,maxY:.66,tag:`flowerbed`})};h(-2.9,12.8,3.2,1.3),h(3.9,12.8,3.4,1.3),h(-8.8,-11.6,2.2,1.3),h(7.9,1.6,1.3,2.4),h(12.6,10.6,1.6,2.6);for(let e of[-.85,2.05])c.cyl(.08,.1,2.9,8,e,1.45,13.82,i.woodDark),c.box(.34,.16,.34,e,.08,13.82,i.concreteDark);return c.box(3.2,.86,.14,.6,2.62,13.82,i.woodDark),s.add(_v(`NOVA PARK`,{bg:`#14231a`,fg:`#f4ead2`,accent:`#8fd18a`,border:`rgba(160,220,150,0.5)`,width:1024,height:260,size:132,radius:10,sub:`OPEN DAWN TO DUSK`,subSize:44,subColor:`#bfe3b4`},3.05,.76,.6,2.62,13.91,0)),l(-1,2.2,13.6,14.040000000000001,0,3.05,`parkSign`),e.addTree&&(e.addTree(a-2.6,o-11,1.25,11),e.addTree(a-2.45,o-6.3,1.05,12),e.addTree(a+2.6,o-2.5,1.1,13),e.addTree(a-2.5,o+2.3,.95,14),e.addTree(a-3,o+11.6,1.2,15),e.addTree(a+2.9,o+11.5,.9,16),e.addTree(a-10.9,o+8.6,1.3,17),e.addTree(a-11.6,o+12,1,18),e.addTree(a+12.2,o+7.2,.85,19,`autumn`),e.addTree(a-5.9,o-9.4,.9,20,`autumn`)),e.addPalm&&(e.addPalm(a+11.3,o+12.1,6.8),e.addPalm(a+12,o-11.6,5.8),e.addPalm(a-11.9,o+2.8+4.6,6.2)),c.build(s,{castShadow:!0,receiveShadow:!0}),s}};async function py({scene:e,M:t,quality:n=`high`,onProgress:r=()=>{}}){v1(20260707);let i=new fi;i.name=`nova-city`,e.add(i);let a=[],o=[],s=[],c=[],u=[],d={};r(`Paving Nova City streets`,.08),await sy();{let e=new nv;e.plane(840,1400,-299.4,-.035,0,t.grassDry),e.plane(17.8,1400,123.3,.016,0,t.sand),e.plane(230.7,230.6,.05,0,0,t.asphalt),e.plane(6.1,230.6,118.45,.03,0,t.paving),e.plane(9.8,230.6,126.4,.022,0,t.sand),e.box(.24,.12,230.6,121.5,.055,0,t.concrete),e.box(.1,.1,230.6,115.42,.05,0,t.concreteDark);let n=v1(5150);for(let r=0;r<34;r++){let r=-108+n()*216,i=122.6+n()*8;e.cyl(.9+n()*1.8,1.1+n()*1.8,.05,9,i,.024,r,t.sand,{ry:n()*3,scale:void 0}),e.cyl(.18+n()*.3,.24+n()*.3,.025,8,i,.036,r,t.grassDry,{ry:n()*3})}for(let r=0;r<26;r++){let r=-105+n()*210,i=128.5+n()*2.8;e.sphere(.12+n()*.22,i,.06,r,n()>.5?t.rock:t.rockDark,{ws:6,hs:4,scale:[1,.55,1],ry:n()*3})}e.build(i,{castShadow:!1,receiveShadow:!0})}let f=function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=v1(4242);t.fillStyle=`#1d6d86`,t.fillRect(0,0,256,256);for(let e=0;e<90;e++){let r=n()*256,i=n()*256,a=30+n()*90;t.strokeStyle=n()>.45?`rgba(160,230,245,${.05+n()*.14})`:`rgba(8,40,58,${.08+n()*.14})`,t.lineWidth=1+n()*2.2,t.beginPath();for(let n=0;n<=8;n++){let o=i+n/8*a,s=r+Math.sin(n*1.1+e)*3.2;n===0?t.moveTo(o,s):t.lineTo(o,s),o>256&&t.moveTo(o-256,s)}t.stroke()}let r=new ac(e);return r.wrapS=r.wrapT=l,r.colorSpace=yt,r.anisotropy=4,r}();f.repeat.set(28,64);let p=new yl({map:f,color:0xa8d8e4,roughness:.14,metalness:.35,transparent:!0,opacity:.94,envMapIntensity:1.25});p.name=`sea`;{let e=new Ss(new sl(640,1500),p);e.rotation.x=-oy/2,e.position.set(451.2,cy.seaY,0),e.receiveShadow=!1,e.name=`sea`,i.add(e)}let m=new is({map:function(){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`),n=v1(99);t.clearRect(0,0,64,128);for(let e=0;e<60;e++){let e=n()*64,r=n()*128,i=14+n()*40,a=2+n()*5;t.fillStyle=`rgba(255,255,255,${.15+n()*.45})`,t.beginPath(),t.ellipse(e,r,i,a,0,0,oy*2),t.fill()}let r=new ac(e);return r.wrapS=r.wrapT=l,r.repeat.set(1,46),r.colorSpace=yt,r}(),transparent:!0,opacity:.5,depthWrite:!1}),h=new Ss(new sl(2.4,230.6),m);h.rotation.x=-oy/2,h.position.set(131.4,.045,0),h.renderOrder=1,i.add(h);{let e=new nv;for(let[n,r,i,a]of[[0,115.05,230.9,.5],[0,-115.05,230.9,.5],[-115.05,0,.5,230.6]])e.box(i,.72,a,n,.36,r,t.concrete),e.box(i+(a>i?.08:0),.14,a+(i>a?.08:0),n,.8,r,t.paintFaded),e.box(i+(a>i?-.02:0),.16,a+(i>a?-.02:0),n,.09,r,t.concreteDark);for(let n of[115.05,-115.05]){e.box(231,.07,.07,0,1.32,n,t.metal),e.box(231,.05,.05,0,1.08,n,t.metal);for(let r=-112;r<=114;r+=7.6)e.box(.07,.5,.07,r,1.12,n,t.metalDark)}e.box(.07,.07,230.6,-115.05,1.32,0,t.metal),e.box(.05,.05,230.6,-115.05,1.08,0,t.metal);for(let n=-112;n<=112;n+=7.6)e.box(.07,.5,.07,-115.05,1.12,n,t.metalDark);e.build(i,{castShadow:!0,receiveShadow:!0})}r(`Laying sidewalks & curbs`,.14);{let e=new nv;for(let n of iv)for(let r of iv)e.box(34,ay,34,n,ay/2,r,t.sidewalk),e.box(34.16,.2,.3,n,.1,r-17,t.curb),e.box(34.16,.2,.3,n,.1,r+17,t.curb),e.box(.3,.2,33.7,n-17,.1,r,t.curb),e.box(.3,.2,33.7,n+17,.1,r,t.curb);e.build(i,{castShadow:!1,receiveShadow:!0})}r(`Painting lane markings`,.2),await sy();{let e=new nv,n=.014,r=.013;for(let i of av){for(let a=0;a<av.length-1;a++){let o=av[a]+7.6,s=av[a+1]-7.6,c=s-o,l=(o+s)/2;e.box(.1,.012,c,i-.14,r,l,t.paintYellow),e.box(.1,.012,c,i+.14,r,l,t.paintYellow);for(let r=o+1.2;r<s-1.4;r+=4.4)e.box(.09,.012,1.7,i-4.15,n,r+.85,t.paintWhite),e.box(.09,.012,1.7,i+4.15,n,r+.85,t.paintFaded)}e.box(.1,.012,4.6,i-.14,r,-111.5,t.paintYellow),e.box(.1,.012,4.6,i+.14,r,-111.5,t.paintYellow),e.box(.1,.012,4.6,i-.14,r,111.5,t.paintYellow),e.box(.1,.012,4.6,i+.14,r,111.5,t.paintYellow)}for(let i of av){for(let a=0;a<av.length-1;a++){let o=av[a]+7.6,s=av[a+1]-7.6,c=s-o,l=(o+s)/2;e.box(c,.012,.1,l,r,i-.14,t.paintYellow),e.box(c,.012,.1,l,r,i+.14,t.paintYellow);for(let r=o+1.2;r<s-1.4;r+=4.4)e.box(1.7,.012,.09,r+.85,n,i-4.15,t.paintWhite),e.box(1.7,.012,.09,r+.85,n,i+4.15,t.paintFaded)}e.box(5.2,.012,.1,-112.4,r,i-.14,t.paintYellow),e.box(5.2,.012,.1,-112.4,r,i+.14,t.paintYellow),e.box(5.2,.012,.1,112.4,r,i-.14,t.paintYellow),e.box(5.2,.012,.1,112.4,r,i+.14,t.paintYellow)}for(let r of av)for(let i of av){for(let a=0;a<6;a++){let o=-3.6+a*1.44;e.box(.56,.012,2.5,r+o,n,i-8.4,t.paintWhite),e.box(.56,.012,2.5,r+o,n,i+8.4,t.paintWhite),e.box(2.5,.012,.56,r-8.4,n,i+o,t.paintWhite),e.box(2.5,.012,.56,r+8.4,n,i+o,t.paintWhite)}e.box(4,.012,.34,r-2.35,n,i-10.35,t.paintWhite),e.box(4,.012,.34,r+2.35,n,i+10.35,t.paintWhite),e.box(.34,.012,4,r-10.35,n,i-2.35,t.paintWhite),e.box(.34,.012,4,r+10.35,n,i+2.35,t.paintWhite)}let a=v1(777);for(let n=0;n<34;n++){let r=av[Math.floor(a()*5)],i=-108+a()*216,o=(a()-.5)*6.5;n%2?e.cyl(.42,.42,.014,12,r+o,.012,i,t.manhole):e.cyl(.42,.42,.014,12,i,.012,r+o,t.manhole)}for(let n=0;n<26;n++){let r=av[Math.floor(a()*5)],i=-100+a()*200,o=(a()-.5)*5,s=1.2+a()*2.8,c=.8+a()*1.8;n%2?e.box(s,.01,c,r+o,.009,i,a()>.5?t.roadPatch:t.asphaltWet,{ry:a()*.3}):e.box(c,.01,s,i,.009,r+o,t.roadPatch,{ry:a()*.3})}e.build(i,{castShadow:!1,receiveShadow:!0})}r(`Raising the skyline`,.26),await sy();let g=new nv,_=new nv,v=new nv;function y(e,n,r=1,o=1,s=`green`){g.buckets.size>160&&g.build(i,{castShadow:!0,receiveShadow:!0});let c=v1((o|0)*7919+13),l=(2.6+c()*.6)*r,u=.2*r+.05,d=(c()-.5)*.22;g.cyl(u*.72,u,l,7,e,ay+l/2,n,t.trunk),g.cyl(u*.42,u*.72,.95*r,6,e+d*.45,ay+l+.35*r,n,t.trunk,{rz:-d*.7,rx:d*.3});for(let i=0;i<3;i++){let i=c()*oy*2;g.cyl(.03*r,u*.75,.55*r,5,e+Math.sin(i)*u*.75,ay+.14*r,n+Math.cos(i)*u*.75,t.trunk,{rx:Math.cos(i)*.75,rz:-Math.sin(i)*.75})}let f=s===`autumn`?[t.leafAutumn,t.leafAutumn,t.leafDry,t.leaf3]:[t.leaf1,t.leaf2,t.leaf3,t.leaf2],p=ay+l+1.2*r;for(let t=0;t<5;t++){let i=t/5*oy*2+c()*.9,a=t===0?.15*r:(.72+c()*.45)*r,o=new ol((t===0?1.34:.92+c()*.34)*r,+(t===0));g.addGeometry(o,f[t%f.length],rv(e+Math.sin(i)*a,p+(t===0?.4*r:(c()-.32)*.75*r),n+Math.cos(i)*a,c()*.6,c()*3,0,1,.82+c()*.2,1)),o.dispose()}a.push({minX:e-u-.08,maxX:e+u+.08,minZ:n-u-.08,maxZ:n+u+.08,minY:ay,maxY:ay+l,tag:`tree`})}function b(e,n,r=7,i=1){let o=v1(((i|0)+3)*3571+7),s=Math.max(dy(e,n),.02),c=r/4,l=(o()-.5)*1.15,u=(o()-.5)*1.15;for(let r=0;r<4;r++){let i=(r+.5)/4,a=i*i,o=.25-(r+1)*.03,d=.25-r*.03;_.cyl(Math.max(.1,o),d,c+.05,7,e+l*a,s+c*(r+.5),n+u*a,t.palmTrunk),_.cyl(Math.max(.11,o)+.035,Math.max(.11,o)+.035,.07,7,e+l*a,s+c*r+.04,n+u*a,t.trunk)}let d=e+l,f=s+r,p=n+u;for(let e=0;e<9;e++){let n=e/9*oy*2+o()*.35,i=.32+o()*.5,a=(1.65+o()*.65)*(r/7),s=new cl(.5,6,4),c=Math.cos(i),l=Math.sin(i);_.addGeometry(s,e===3||e===7?t.leaf3:t.palmLeaf,rv(d+Math.sin(n)*c*a,f+.06-l*a*.5,p+Math.cos(n)*c*a,i,n,0,.44,.06,a*2.05)),s.dispose()}for(let e=0;e<3;e++){let n=o()*oy*2+e*2.1,r=new cl(.5,5,4);_.addGeometry(r,t.leafDry,rv(d+Math.sin(n)*.35,f-.55-o()*.25,p+Math.cos(n)*.35,1.15,n,0,.32,.05,1.9)),r.dispose()}for(let e=0;e<3;e++)_.sphere(.1,d+Math.sin(e*2.1)*.16,f-.05,p+Math.cos(e*2.1)*.16,t.woodDark,{ws:6,hs:4});a.push({minX:e-.3,maxX:e+.3,minZ:n-.3,maxZ:n+.3,minY:ay,maxY:ay+r*.6,tag:`palm`})}let x={parent:i,colliders:a,M:t,facadeMats:o,poolMats:s,pickups:c,lampPools:u,addTree:y,addPalm:b,addPalmRaw:b};for(let e=0;e<mv.length;e++){let t=mv[e],n=fy[t.type];if(!n)console.warn(`[city] no builder for block type`,t.type);else{x.block=t,x.rng=v1(y1(`${t.type}:${t.name||t.cx+`,`+t.cz}`)),r(`Building ${t.name||(t.type===`heroHomes`?`Khan family home`:t.type===`heroHomes2`?`Maple Heights`:t.type)}`,.26+.36*(e/mv.length));try{n(x)}catch(e){console.error(`[city] block build failed:`,t.type,t.name,e)}my(e,3,sy),e%3==2&&(await sy(),await sy())}}function S(e,n,r,i){v.cyl(.17,.22,.55,8,e,.275,n,t.metalDark),v.cyl(.075,.11,6.2,8,e,3.4,n,t.metalDark),v.cyl(.13,.13,.08,8,e,.56,n,t.metal);let o=e+r*.85,s=n+i*.85;v.box(r?1.9:.085,.085,i?1.9:.085,o,6.62,s,t.metalDark),v.box(.085,.5,.085,e+r*.12,6.43,n+i*.12,t.metalDark,{rz:r?-r*.5:0,rx:i?i*.5:0});let c=e+r*1.95,l=n+i*1.95;v.box(r?.85:.34,.15,i?.85:.34,c,6.63,l,t.metalDark),v.box(r?.62:.24,.05,i?.62:.24,c,6.54,l,t.bulbWhite),a.push({minX:e-.2,maxX:e+.2,minZ:n-.2,maxZ:n+.2,minY:.16,maxY:6.5,tag:`lamp`}),u.push({x:c,z:l,y:.19,r:8.4,color:0xffc17a,intensity:.72})}d.helpers={addTree:y,addPalm:b},r(`Installing street lights & signals`,.66),await sy(),av.forEach((e,t)=>{[-90,-46,-2,42,86].forEach((n,r)=>{let i=(r+t)%2==0?-1:1;S(e+i*5.95,n+(t%2?8:-6),-i,0);let a=-i;S(e+a*5.95,n+(t%2?-10:12)+22*Math.sign(a),i,0)})}),av.forEach((e,t)=>{[-86,-40,4,48,92].forEach((n,r)=>{let i=(r+t)%2==0?1:-1;S(n+(t%2?9:-7),e+i*5.95,0,-i);let a=-i;S(n+(t%2?-11:11)+20*Math.sign(n+10),e+a*5.95,0,i)})});function C(e,n){for(let[r,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let o=e+r*5.75,s=n+i*5.75;v.cyl(.19,.25,.5,8,o,.25,s,t.concreteDark),v.cyl(.08,.12,5.4,8,o,2.95,s,t.metalDark),v.box(3.6,.1,.1,o-r*1.8,5.35,s,t.metalDark),v.box(.1,.1,3.6,o,5.35,s-i*1.8,t.metalDark);let c=o-r*3;v.box(.42,1.15,.34,c,4.85,s,t.plasticDark),v.box(.34,.3,.05,c,5.22,s+.19,t.lampOff),v.box(.34,.3,.05,c,4.85,s+.19,t.lampAmber),v.box(.34,.3,.05,c,4.48,s+.19,t.lampOff),v.box(.34,.3,.05,c,5.22,s-.19,t.lampOff),v.box(.34,.3,.05,c,4.85,s-.19,t.lampAmber),v.box(.34,.3,.05,c,4.48,s-.19,t.lampOff),v.box(.34,1.3,.42,o,4.8,s-i*3,t.plasticDark),v.box(.05,.3,.34,o+.19,5.15,s-i*3,t.lampOff),v.box(.05,.3,.34,o+.19,4.78,s-i*3,t.lampAmber),v.box(.05,.3,.34,o-.19,5.15,s-i*3,t.lampOff),v.box(.05,.3,.34,o-.19,4.78,s-i*3,t.lampAmber),a.push({minX:o-.25,maxX:o+.25,minZ:s-.25,maxZ:s+.25,minY:.16,maxY:5,tag:`signal`})}}for(let[e,t]of[[-22,-22],[22,22],[22,-22],[-22,22]])C(e,t);function w(e,n,r){let i=Math.cos(r),o=Math.sin(r),s=(t,r)=>[e+t*i+r*o,n-t*o+r*i];for(let e=0;e<3;e++){let[n,i]=s(0,-.1+e*.15);v.box(1.7,.05,.12,n,.46,i,t.woodLight,{ry:r})}for(let e=0;e<2;e++){let[n,i]=s(0,-.28-e*.04);v.box(1.7,.12,.05,n,.64+e*.16,i,t.woodLight,{ry:r,rx:-.18})}for(let e of[-.74,.74]){for(let n of[-.18,.2]){let[i,a]=s(e,n);v.box(.06,.46,.06,i,.23,a,t.metalDark,{ry:r})}let[n,i]=s(e,-.3);v.box(.06,.55,.06,n,.72,i,t.metalDark,{ry:r,rx:-.18})}let c=Math.abs(i)*.9+Math.abs(o)*.34,l=Math.abs(o)*.9+Math.abs(i)*.34;a.push({minX:e-c,maxX:e+c,minZ:n-l,maxZ:n+l,minY:.16,maxY:1,tag:`bench`})}(function(){let e=v1(31337);for(let t=0;t<5;t++)for(let n=0;n<5;n++){let r=iv[t],i=iv[n],a=mv[n*5+t],o=[-8.5,3.2,11.2],s=[-6.8,5.4];for(let s of o)if(e()<.72){let o=e()<.5?-16.15:16.15;if((a.type===`tower`||a.type===`mall`||a.type===`warehouse`||a.type===`market`)&&Math.abs(s)<6||(a.type===`heroHomes`||a.type===`heroHomes2`||a.type===`rowhouses`)&&Math.abs(s)<4)continue;y(r+s,i+o,.72+e()*.22,100+t*31+n*7+Math.round(s),e()<.18?`autumn`:`green`)}for(let o of s)if(e()<.62){let s=e()<.5?-16.15:16.15;if((a.type===`tower`||a.type===`garage`||a.type===`mall`)&&o<0)continue;y(r+s,i+o,.68+e()*.2,300+t*17+n*23+Math.round(o),e()<.15?`autumn`:`green`)}}})(),w(-39.5,16.95,oy),w(35,-16.95,0),w(97,16.9,oy),w(10.5,71.05,0),r(`Building the beach & pier`,.78),await sy();for(let e of[-92,-48,-4,40,84]){let n=e;v.cyl(.17,.22,.5,8,120.7,.25,n,t.metalDark),v.cyl(.07,.1,4.4,8,120.7,2.5,n,t.metalDark),v.box(1.3,.08,.08,120.05,4.72,n,t.metalDark),v.box(.44,.13,.34,119.4,4.68,n,t.metalDark),v.box(.34,.05,.26,119.4,4.6,n,t.bulbWhite),v.sphere(.11,120.7,4.82,n,t.brass,{ws:8,hs:6}),a.push({minX:120.5,maxX:120.9,minZ:n-.2,maxZ:n+.2,minY:.03,maxY:4.6,tag:`lamp`}),u.push({x:119.5,z:n,y:.15,r:7.2,color:0xffc98a,intensity:.7})}for(let e=0;e<11;e++){let t=-104+e*20.8;Math.abs(t-51)<6||b(120.45,t+(e%2?1.5:-1.2),6.4+e%3*.8,40+e)}for(let[e,t,n]of[[124.2,-84,7.2],[126.4,-38,6.2],[123.6,12.5,7.8],[125.8,86,6.8],[124,104,7]])b(e,t,n,Math.round(e*3+t));for(let e of[-74,-30,14,78,100])w(120.55,e,oy/2),v.cyl(.26,.23,.78,10,119.6,.42,e+1.8,t.plasticGreen),v.cyl(.28,.28,.06,10,119.6,.84,e+1.8,t.plasticDark);{let e=t.metalDark;for(let[n,r]of[[-114.6,47.4],[54.6,114.6]]){let i=r-n,o=(n+r)/2;v.box(.42,.42,i,131.1,.09,o,t.concrete),v.box(.08,.08,i,131.1,1.1,o,e),v.box(.05,.05,i,131.1,.74,o,e),v.box(.05,.05,i,131.1,.42,o,e);let s=Math.floor(i/2.6);for(let t=0;t<=s;t++){let r=n+t/s*i;v.box(.07,1.02,.07,131.1,.62,r,e)}a.push({minX:130.82,maxX:131.4,minZ:n,maxZ:r,minY:.03,maxY:1.2,tag:`railing`})}for(let e of[-60,70])v.cyl(.07,.11,1.15,8,130.45,.6,e,t.metalDark),v.cyl(.13,.1,.3,10,130.45,1.28,e,t.metalPanelBlue),v.cyl(.055,.055,.42,8,130.3,1.3,e,t.steel,{rz:oy/2}),a.push({minX:130.25,maxX:130.65,minZ:e-.2,maxZ:e+.2,minY:.03,maxY:1.4,tag:`telescope`})}{let{minX:e,maxX:n,minZ:r,maxZ:i,floorY:o}=cy.pier,s=(e+n)/2,c=n-e,l=i-r,d=(r+i)/2;v.box(c,.14,l,s,o-.07,d,t.floorWoodDark);for(let r=e+.5;r<n;r+=.8)v.box(.035,.015,l-.1,r,o+.008,d,t.woodDark);for(let a=e+2;a<n;a+=4.2)for(let e of[r+.3,i-.3])v.cyl(.2,.24,3.2,8,a,o-1.75,e,t.woodDark);for(let[l,u]of[[r,-1],[i,1]]){let r=t.woodDark;v.box(c,.09,.1,s,o+1.02,l,r),v.box(c,.06,.07,s,o+.62,l,r);let i=Math.round(c/2.4);for(let r=0;r<=i;r++){let a=e+r/i*c;Math.abs(a-n)<.4||v.box(.1,1.05,.1,a,o+.52,l,t.woodDark)}a.push({minX:e,maxX:n,minZ:Math.min(l,l+u*.5),maxZ:Math.max(l,l+u*.5),minY:o,maxY:o+1.25,tag:`pierRail`})}let f=n+.1;v.box(.1,.09,l,f,o+1.02,d,t.woodDark),v.box(.07,.06,l,f,o+.62,d,t.woodDark);for(let e=r;e<=i+.01;e+=1.4)v.box(.1,1.05,.1,f,o+.52,e,t.woodDark);a.push({minX:f-.25,maxX:f+.25,minZ:r,maxZ:i,minY:o,maxY:o+1.25,tag:`pierRail`});let p=n-3.2;for(let e of[p-2.1,p+2.1])for(let n of[r+.55,i-.55])v.box(.18,2.9,.18,e,o+1.45,n,t.woodDark),a.push({minX:e-.16,maxX:e+.16,minZ:n-.16,maxZ:n+.16,minY:o,maxY:o+2.9,tag:`pavilion`});v.box(5.1,.16,l+.2,p,o+3,d,t.woodDark);let m=(l+.8)/2,h=Math.atan2(1,m),g=Math.hypot(1,m)+.05;v.box(5.4,.11,g,p,o+3.08+.5,d-m/2+.1,t.roofTin,{rx:-h}),v.box(5.4,.11,g,p,o+3.08+.5,d+m/2-.1,t.roofTin,{rx:h}),v.box(5.5,.12,.2,p,o+3.08+1,d,t.woodDark);for(let e of[r+1.4,i-1.4])v.cyl(.02,.02,.4,6,p,o+2.72,e,t.metalDark),v.sphere(.15,p,o+2.48,e,t.bulbWarm,{ws:8,hs:6});u.push({x:p,z:d,y:o+.03,r:4.8,color:0xffc27a,intensity:.85}),w(p+.9,d,oy/2),v.cyl(.07,.08,1.5,8,133.4,o+.75,i+.05,t.paintWhite),v.cyl(.34,.34,.12,14,133.4,o+1.2,i+.14,t.cone,{rx:oy/2}),v.cyl(.19,.19,.14,14,133.4,o+1.2,i+.15,t.paintWhite,{rx:oy/2}),u.push({x:131.6,z:d,y:o+.03,r:5,color:0xffc27a,intensity:.55})}{let e=126.8;for(let[n,r]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])v.box(.16,2.4,.16,e+n,1.23,24+r,t.woodLight);v.box(2.3,.14,2.3,e,2.35,24,t.wood),v.box(2,1.5,.1,e,3.2,23,t.plasterWhite),v.box(2.2,1.5,.1,127.8,3.2,24,t.plasterWhite,{ry:oy/2}),v.box(1.5,.55,.08,e,3.55,23.06,t.glassDark),v.box(3.1,.12,3.2,e,4.06,24,t.awningRed,{rz:.08}),v.box(.1,.9,.1,125.39999999999999,3.85,24,t.woodDark),v.cyl(.03,.03,1.7,6,125.2,4.6,25,t.metal),v.box(.7,.45,.04,125.2,5.25,25,t.redMetal);for(let e of[-.3,.3])v.box(.06,2.3,.06,125.55,1.2,24+e,t.woodLight,{rz:-.3});for(let e=0;e<5;e++)v.box(.62,.05,.06,125.8-e*.11,.35+e*.42,24,t.wood);a.push({minX:125.3,maxX:128.3,minZ:22.8,maxZ:25.2,minY:.03,maxY:4.2,tag:`lifeguard`}),[[125.6,-16,.2,0xffffff],[127.4,4.5,-.3,0],[124.6,36.5,.1,0],[126.6,68,.4,0],[124.8,92,-.2,0],[126.2,-62,.15,0]].forEach(([e,n,r,i],o)=>{let s=Math.cos(r),c=Math.sin(r),l=(t,r)=>[e+t*s+r*c,n-t*c+r*s];v.cyl(.045,.055,2.45,8,e,1.26,n,t.woodLight),v.cyl(.1,1.5,.46,12,e,2.52,n,o%2?t.awningRed:t.awningCream,{ry:r}),v.cyl(.1,1.5,.46,12,e,2.52,n,o%2?t.awningCream:t.awningRed,{ry:r+oy/4,thetaLength:oy,open:!0}),v.sphere(.07,e,2.8,n,t.woodDark,{ws:6,hs:5});let[u,d]=l(0,0);a.push({minX:u-.15,maxX:u+.15,minZ:d-.15,maxZ:d+.15,minY:.03,maxY:2.4,tag:`parasol`});for(let e of[-.95,.95]){let[n,i]=l(1.05,e);v.box(1.95,.09,.66,n,.36,i,t.woodLight,{ry:r}),v.box(1.3,.1,.6,n-.25*s,.47,i+.25*c,t.fabricCream,{ry:r}),v.box(.72,.1,.6,n-.72*s,.68,i+.72*c,t.fabricCream,{ry:r,rz:0,rx:0});for(let n of[-.85,.85])for(let i of[-.25,.25]){let[a,o]=l(1.05+n,e+i);v.box(.06,.32,.06,a,.17,o,t.woodDark,{ry:r})}}let[f,p]=l(-.75,.15);v.box(.75,.025,1.7,f,.045,p,o%3==0?t.fabricTeal:o%3==1?t.fabricMustard:t.fabricMaroon,{ry:r+.2})});for(let e of[-.7,.7])v.box(.1,1.15,.1,122.9,.6,-41+e,t.woodDark);v.box(.09,.09,1.6,122.9,1.12,-41,t.woodDark);for(let e=0;e<4;e++){let n=[t.paintYellow,t.redMetal,t.awningGreen,t.blueMetal];v.addGeometry(new cl(.5,7,5),n[e],rv(122.95,.72,-41.55+e*.37,.13,.2*(e-1.5),0,.1,2.25,.56))}a.push({minX:122.65,maxX:123.15,minZ:-41.8,maxZ:-40.2,minY:.03,maxY:1.5,tag:`surfRack`});for(let[e,n]of[[122.5,-8],[122.5,58]])v.cyl(.06,.07,2.3,8,e,1.18,n,t.metal),v.box(.6,.06,.06,e+.28,2.3,n,t.metal),v.cyl(.18,.08,.08,10,e+.55,2.25,n,t.metal),v.box(.9,.08,.9,e,.06,n,t.woodDark),a.push({minX:e-.12,maxX:e+.12,minZ:n-.12,maxZ:n+.12,minY:.03,maxY:2.3,tag:`shower`})}for(let e of[-1.8,1.8])v.box(.24,3.2,.24,121.6,1.62,30.5+e,t.woodDark),v.box(.5,.3,.5,121.6,.15,30.5+e,t.concrete);v.box(.3,.24,4.4,121.6,3.35,30.5,t.woodDark),a.push({minX:121.38,maxX:121.82,minZ:28.5,maxZ:28.9,minY:0,maxY:3.4,tag:`arch`}),a.push({minX:121.38,maxX:121.82,minZ:32.1,maxZ:32.5,minY:0,maxY:3.4,tag:`arch`});{let e=new nv,n=v1(808);for(let r=0;r<2;r++){let i=r===0?16:14;for(let a=0;a<i;a++){let o=a/i*oy*2+n()*.25,s=Math.cos(o),c=Math.sin(o);if(s>.62)continue;let l=r===0?520+n()*90:760+n()*140,u=(r===0?70:120)+n()*100,d=new dc(110+n()*110,u,7,1);e.addGeometry(d,r===0?t.mountain:t.mountainFar,rv(s*l,u*.42-6,c*l,0,n()*3,0,1+n()*.5,1,1+n()*.5)),d.dispose()}}e.build(i,{castShadow:!1,receiveShadow:!1}).forEach(e=>{e.frustumCulled=!0})}r(`Planting trees & hanging the lights`,.9),await sy(),g.build(i,{castShadow:!0,receiveShadow:!0}),_.build(i,{castShadow:!0,receiveShadow:!0}),v.build(i,{castShadow:!0,receiveShadow:!0});let T=new is({map:function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(.7,`rgba(255,255,255,0.14)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ac(e);return r.colorSpace=yt,r}(),transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,opacity:0,toneMapped:!0,side:2,fog:!1});T.name=`light-pools`;{let e=[],t=[],n=[],r=[],a=new G;for(let i of u){a.set(i.color??0xffc27a);let o=i.r,s=i.y??.19,c=[[-o,-o],[o,-o],[o,o],[-o,o]],l=e.length/3;for(let[r,l]of c)e.push(i.x+r,s,i.z+l),t.push((r/o+1)/2,(l/o+1)/2),n.push(a.r,a.g,a.b);r.push(l,l+1,l+2,l,l+2,l+3)}let o=new yo;o.setAttribute(`position`,new io(e,3)),o.setAttribute(`uv`,new io(t,2)),o.setAttribute(`color`,new io(n,3)),o.setIndex(r);let s=new Ss(o,T);s.name=`light-pools`,s.frustumCulled=!1,s.renderOrder=2,i.add(s)}let E={root:i,colliders:a,facadeMats:o,poolMats:s,pickups:c,lampPools:u,waterMat:p,waterMap:f,foam:h,foamMat:m,poolMat:T,ctxExtra:d,update(e,t,n){f.offset.x=t*.006%1,f.offset.y=t*.012%1,h.position.x=131.4+Math.sin(t*.7)*.35,m.opacity=.32+.22*Math.sin(t*.9)+.12*n,T.opacity=n**1.25*.95}};return r(`Nova City is ready`,1),E}function my(e,t,n){e%t===t-1&&n()}var hy=Math.PI;function gy(e,t,n,r={}){let{minX:i,maxX:a,minZ:o,maxZ:s,wallH:c}=e,l=t.y-.05,u=t.y+c;n.push({minX:t.x+i-.5,maxX:t.x+a+.5,minZ:t.z+o-.5,maxZ:t.z+o,minY:l,maxY:u,tag:`roomWall`}),n.push({minX:t.x+i-.5,maxX:t.x+i,minZ:t.z+o-.5,maxZ:t.z+s+.5,minY:l,maxY:u,tag:`roomWall`}),n.push({minX:t.x+a,maxX:t.x+a+.5,minZ:t.z+o-.5,maxZ:t.z+s+.5,minY:l,maxY:u,tag:`roomWall`});let d=r.min??-.8,f=r.max??1.8;n.push({minX:t.x+i-.5,maxX:t.x+d,minZ:t.z+s,maxZ:t.z+s+.5,minY:l,maxY:u,tag:`roomWall`}),n.push({minX:t.x+f,maxX:t.x+a+.5,minZ:t.z+s,maxZ:t.z+s+.5,minY:l,maxY:u,tag:`roomWall`})}function _y(e,t,n,r,i,a,o=1,s=`furniture`){e.push({minX:t.x+Math.min(n,r),maxX:t.x+Math.max(n,r),minZ:t.z+Math.min(i,a),maxZ:t.z+Math.max(i,a),minY:t.y,maxY:t.y+o,tag:s})}function vy(e,t,n,r,i,a=0xffd9a8,o=22,s=15){let c=new od(a,o,s,2);return c.position.set(t.x+n,t.y+r,t.z+i),e.add(c),c}function yy(e,t){return{home:function(e,t){let n=ov,r=cv,i=new fi;i.name=`interior-home`,i.position.set(n.x,n.y,n.z),e.add(i);let a=[];gy(r,n,a,{min:-.75,max:1.75});let o=new nv,s=r.wallH;o.plane(16,11,0,.005,0,t.floorWood,{uvW:16,uvH:11}),o.box(5.2,.025,3.3,-3.4,.02,.8,t.rug),o.box(2.6,.025,1.9,.5,.022,3.4,t.rug);let c=t.interiorWallWarm||t.interiorWall;o.box(16.5,s,.3,0,s/2,-5.65,c),o.box(.3,s,11.5,-8.15,s/2,0,t.interiorWallAccent||c),o.box(.3,s,11.5,8.15,s/2,0,c),o.box(7.25,s,.3,-4.375,s/2,5.65,c),o.box(6.25,s,.3,4.875,s/2,5.65,c),o.box(2.5,s-2.3,.3,.5,2.3+(s-2.3)/2,5.65,c);for(let[e,n,r,i]of[[0,-5.65,16.5,.38],[-8.15,0,.38,11.5],[8.15,0,.38,11.5],[-4.375,5.65,7.3,.38],[4.875,5.65,6.3,.38]])o.box(r,.1,i,e,s+.04,n,t.trimCream);o.box(16,.16,.06,0,.1,-5.48,t.trimCream),o.box(.06,.16,11,-7.98,.1,0,t.trimCream),o.box(.06,.16,11,7.98,.1,0,t.trimCream),o.box(6.9,.16,.06,-4.5,.1,5.48,t.trimCream),o.box(6,.16,.06,5,.1,5.48,t.trimCream);for(let e of[-.82,1.82])o.box(.16,2.36,.36,e,1.16,5.62,t.trimCream);o.box(2.8,.18,.38,.5,2.38,5.62,t.trimCream),o.box(1.1,2.2,.07,-.42,1.1,5.42,t.doorBlue,{ry:.5}),o.box(.05,.05,.95,.5,.03,5.45,t.metalDark);for(let e of[-1.4,2.2]){o.box(.08,1.35,1.7,7.95,1.92,e,t.glassCool);for(let n of[-.88,.88])o.box(.14,1.52,.12,7.92,1.92,e+n,t.trimWhite);for(let n of[-.74,.74])o.box(.14,.12,1.86,7.92,1.92+n,e,t.trimWhite);o.box(.14,1.3,.07,7.92,1.92,e,t.trimWhite),o.box(.26,.08,1.95,7.86,1.16,e,t.trimCream)}for(let e of[-2.52,-.28,1.08,3.32])o.box(.12,1.95,.38,7.85,2,e,t.fabricBeige),o.cyl(.025,.025,1.95,6,7.86,2,e,t.fabricBeige,{rz:.06*(e<0?1:-1)});o.cyl(.025,.025,4.2,8,7.82,2.94,.4,t.metalDark,{rx:hy/2});{let e=-3.5;o.box(3.2,.42,1,e,.3,3,t.fabricNavy),o.box(3.2,.72,.28,e,.74,3.42,t.fabricNavy),o.box(3.34,.52,.22,e,.58,2.58,t.fabricNavy);for(let n of[-1.56,1.56])o.box(.24,.66,1.02,e+n,.5,3,t.fabricNavy);for(let n of[-.75,.75])o.box(1.38,.16,.86,e+n,.58,2.98,t.fabricNavy),o.box(1.38,.54,.2,e+n,.96,3.3,t.fabricNavy,{rx:-.12});for(let n of[-1.2,1.2])o.box(.56,.5,.16,e+n,.86,3.1,n<0?t.fabricMustard:t.fabricTeal,{rx:-.2});for(let[n,r]of[[-1.45,-.38],[1.45,-.38],[-1.45,.38],[1.45,.38]])o.cyl(.045,.035,.12,6,e+n,.06,3+r,t.woodDark)}_y(a,n,-5.25,-1.75,2.42,3.62,1,`sofa`);{o.box(2,.08,1,-3.5,.45,.55,t.woodDark),o.box(1.8,.05,.8,-3.5,.22,.55,t.wood);for(let[e,n]of[[-.86,-.38],[.86,-.38],[-.86,.38],[.86,.38]])o.box(.08,.44,.08,-3.5+e,.22,.55+n,t.woodDark);o.box(.36,.05,.28,-3.26,.515,.63,t.fabricMaroon,{ry:.25}),o.box(.32,.045,.24,-3.28,.56,.6000000000000001,t.fabricCream,{ry:-.1}),o.cyl(.055,.045,.11,10,-2.88,.545,.37000000000000005,t.ceramic);let e=-3.8;o.box(.62,.16,.36,e,.57,.48,t.plasticDark),o.box(.56,.05,.3,e,.675,.48,t.metalDark);for(let n of[-.16,.16])o.cyl(.105,.105,.035,14,e+n,.71,.48,t.steel),o.cyl(.045,.045,.05,10,e+n,.715,.48,t.plasticDark);o.box(.3,.02,.1,e,.712,.47,t.paper);for(let e=0;e<4;e++)o.box(.07,.035,.08,-4.01+e*.14,.69,.7,e===1?t.redMetal:t.steel)}_y(a,n,-4.55,-2.45,0,1.1,.52,`coffeeTable`),o.box(3,.56,.6,-3.5,.32,-1.15,t.wood),o.box(3.06,.06,.66,-3.5,.62,-1.15,t.woodDark);for(let e of[-.95,0,.95])o.box(.82,.34,.05,-3.5+e,.32,-.84,t.woodDark);for(let e of[-.4,0,.4])o.sphere(.035,-3.5+e,.32,-.8,t.brass,{ws:8,hs:6});o.box(.5,.08,.34,-3.5,.69,-1.15,t.tvBlack),o.box(.07,.26,.08,-3.5,.84,-1.15,t.tvBlack),o.box(2.1,1.22,.1,-3.5,1.7,-1.12,t.tvBlack),o.box(1.96,1.08,.03,-3.5,1.7,-1.06,t.tvScreen),o.box(1.1,2.1,.42,-5.8,1.05,-1.2,t.woodDark);for(let e=0;e<4;e++){o.box(1.02,.05,.4,-5.8,.42+e*.46,-1.2,t.wood);let n=[t.fabricMaroon,t.fabricMustard,t.fabricTeal,t.fabricCream,t.fabricNavy];for(let t=0;t<5;t++)o.box(.1+t%2*.03,.3,.26,-6.2+t*.19,.6+e*.46,-1.24,n[(t+e)%n.length])}o.sphere(.18,-5.8,2.24,-1.2,t.plantPot,{ws:10,hs:6,scale:[1,.8,1]}),o.sphere(.24,-5.8,2.46,-1.2,t.leaf2,{ws:8,hs:6}),_y(a,n,-5.05,-1.95,-1.65,-.8,.7,`tvConsole`),_y(a,n,-6.4,-5.2,-1.5,-.9,2,`bookshelf`);{let e=-7.25;o.box(1.25,.86,1.7,e,.45,2.9,t.woodDark),o.box(1.32,.06,1.78,e,.91,2.9,t.wood);for(let e of[-.42,.42])o.box(.05,.7,.72,-6.6,.46,2.9+e,t.wood);for(let e of[-.42,.42])o.sphere(.03,-6.57,.5,2.9+e,t.brass,{ws:8,hs:6});o.box(.08,.74,.96,-7.13,1.24,2.9,t.goldFrame),o.box(.085,.6,.82,-7.11,1.24,2.9,t.sepia||t.fabricCream);for(let[e,n,r]of[[-.22,.34,t.plasticDark],[0,.3,t.doorBlue],[.22,.26,t.fabricMaroon]])o.box(.03,n,.16,-7.062,1.1+n/2,2.9+e,r),o.sphere(.07,-7.06,1.14+n,2.9+e,r,{ws:8,hs:6});o.sphere(.09,e,1.08,2.28,t.plantPotWhite,{ws:8,hs:6}),o.sphere(.14,e,1.24,2.28,t.leaf2,{ws:8,hs:6}),o.box(.34,.05,.26,-7.23,.97,3.48,t.paper,{ry:.2})}_y(a,n,-7.95,-6.6,2,3.8,.95,`sideboard`);{let e=-2.4;o.box(1.55,.08,.95,-7.2,.78,e,t.woodDark);for(let[n,r]of[[-.68,-.4],[.68,-.4],[-.68,.4],[.68,.4]])o.box(.09,.76,.09,-7.2+n,.38,e+r,t.woodDark);o.box(1.38,.36,.78,-7.23,.56,-2.42,t.wood),o.box(.42,.12,.05,-7.45,.58,-2,t.brass),o.box(.56,.035,.4,-7.05,.84,-2.5,t.fabricMustard,{ry:-.12}),o.box(.48,.02,.34,-7.04,.87,-2.5,t.paper,{ry:.08}),o.box(.34,.18,.28,-6.78,.92,-2.12,t.cardboard||t.paper,{ry:.3}),o.box(.34,.06,.28,-6.78,1.04,-2.12,t.fabricMaroon,{ry:.18}),o.cyl(.1,.13,.06,12,-7.68,.85,-2.6799999999999997,t.brass),o.cyl(.025,.025,.34,8,-7.68,1.02,-2.6799999999999997,t.brass),o.cyl(.042,.07,.22,10,-7.48,1.26,-2.6799999999999997,t.brass,{rz:-.55}),o.sphere(.1,-7.34,1.21,-2.6799999999999997,t.fabricCream,{ws:10,hs:6}),o.cyl(.055,.045,.11,10,-7.180000000000001,.88,-2.06,t.ceramicBlue),o.box(1.5,.95,.06,-7.75,1.86,e,t.woodDark,{ry:hy/2});for(let[n,r,i]of[[-.35,.18,t.paper],[.05,.28,t.paper],[.32,.05,t.fabricCream],[-.15,-.2,t.paper]])o.box(.05,.3,.38,-7.71,1.86+r,e+n,i,{ry:hy/2})}_y(a,n,-7.95,-6.35,-3,-1.8,.9,`desk`);for(let e=0;e<5;e++){let n=1.45+e*.9;o.box(.88,.88,.62,n,.46,-5.08,e%2?t.cabinetSage:t.cabinet),o.box(.78,.08,.04,n,.72,-4.75,t.woodDark),o.box(.08,.24,.05,n,.74,-4.72,t.steel)}o.box(4.5,.08,.7,3.25,.94,-5.05,t.counterTop),o.box(4.5,.62,.04,3.25,1.28,-5.45,t.kitchenBacksplash||t.interiorTileFloor);for(let e of[1.7,2.5,4,4.8])o.box(.74,.66,.34,e,1.98,-5.3,t.cabinetSage);o.box(.86,.06,.56,3.25,.95,-5.05,t.tvBlack);for(let[e,n]of[[-.2,-.12],[.2,-.12],[-.2,.14],[.2,.14]])o.cyl(.1,.1,.02,12,3.25+e,.99,-5.05+n,t.metalDark);o.box(.7,.03,.44,2.3,.985,-5.05,t.steel),o.cyl(.025,.025,.3,8,2.3,1.14,-5.3,t.chrome),o.cyl(.02,.02,.3,8,2.3,1.28,-5.18,t.chrome,{rx:hy/2}),o.sphere(.14,3.6,1.06,-5.1,t.redMetal,{ws:10,hs:7,scale:[1,.85,1]}),o.cyl(.2,.14,.1,12,4.5,1.04,-5.06,t.ceramicBlue);for(let[e,n,r]of[[-.06,0,t.cone],[.07,.04,t.doorRed],[0,-.07,t.leaf2]])o.sphere(.07,4.5+e,1.12,-5.06+n,r,{ws:8,hs:6});o.box(.56,.36,.42,5.4,1.17,-5.05,t.metalDark),o.box(.4,.26,.02,5.36,1.17,-4.83,t.tvBlack),o.box(.96,2.05,.82,7.35,1.03,-5.05,t.fridgeWhite),o.box(.94,.02,.02,7.35,1.28,-4.63,t.metalDark);for(let e of[1.6,.95])o.box(.05,.48,.06,7.08,e,-4.6,t.metalDark);o.box(.2,.24,.03,6.95,1.72,-4.625,t.paper,{ry:.08}),o.box(.16,.2,.03,7.1,1.56,-4.625,t.fabricMustard,{ry:-.12}),_y(a,n,.95,5.55,-5.5,-4.68,.98,`kitchen`),_y(a,n,6.8,7.95,-5.5,-4.58,2.05,`fridge`);{let e=4.35;o.box(1.6,.07,1.05,e,.77,1.5,t.wood);for(let[n,r]of[[-.68,-.4],[.68,-.4],[-.68,.4],[.68,.4]])o.box(.08,.75,.08,e+n,.38,1.5+r,t.woodDark);for(let[n,r,i]of[[-.35,.78,0],[.35,.78,0],[-.35,-.78,hy],[.35,-.78,hy]]){o.box(.46,.06,.46,e+n,.46,1.5+r,t.woodDark,{ry:i}),o.box(.46,.56,.06,e+n,.76,1.5+r+(i?-.2:.2),t.woodDark);for(let[i,a]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])o.box(.05,.46,.05,e+n+i,.23,1.5+r+a,t.woodDark)}o.cyl(.16,.1,.09,12,e,.86,1.5,t.ceramicBlue);for(let[n,r,i]of[[-.05,.02,t.cone],[.06,-.03,t.doorRed]])o.sphere(.065,e+n,.93,1.5+r,i,{ws:8,hs:6});for(let n of[-.52,.52])o.cyl(.15,.13,.025,14,e+n,.81,1.5,t.ceramic);o.cyl(.06,.08,.26,10,4.25,.93,1.8,t.ceramicBlue)}_y(a,n,3.45,5.25,.65,2.35,.8,`diningTable`),o.box(1.7,.42,.46,2.95,.3,5.15,t.woodDark),o.box(1.78,.07,.52,2.95,.55,5.15,t.wood);for(let e of[2.3,2.7,3.1,3.5])o.box(.08,.08,.16,e,1.72,5.42,t.brass),o.box(.06,.28,.06,e,1.58,5.36,t.woodDark);o.box(.44,.66,.26,2.95,1.5,5.34,t.fabricMustard),_y(a,n,2.05,3.85,4.86,5.5,.6,`hallBench`),o.cyl(.24,.18,.42,12,1.45,.22,4.85,t.plantPot),o.cyl(.07,.09,.7,8,1.45,.75,4.85,t.trunk);for(let[e,n,r]of[[0,1.25,0],[-.2,1.1,.08],[.22,1.15,-.06],[.02,1.05,.2]])o.sphere(.25,1.45+e,n,4.85+r,t.leaf2,{ws:8,hs:6});return _y(a,n,1.12,1.78,4.5,5.2,1,`plant`),o.build(i,{castShadow:!0,receiveShadow:!0}),{name:`home`,group:i,origin:n,bounds:r,colliders:a,lights:[vy(i,n,-3,2.7,.8,0xffd2a0,30,16),vy(i,n,3.4,2.7,-1.5,0xffe2bd,30,16),vy(i,n,-6.4,2,.1,0xffc78a,12,8)],floorY:n.y,exit:{x:.5,z:5.15,label:`Leave home`},spawn:{x:.5,z:3.6},interactives:uv}}(e,t),cafe:function(e,t){let n=sv,r=lv,i=new fi;i.name=`interior-cafe`,i.position.set(n.x,n.y,n.z),e.add(i);let a=[];gy(r,n,a,{min:-.85,max:.85});let o=new nv,s=r.wallH;o.plane(12,9,0,.005,0,t.interiorTileFloor||t.bathFloor,{uvW:12,uvH:9}),o.plane(5.4,3,.4,.012,2.5,t.floorWoodDark,{uvW:5.4,uvH:3});let c=t.interiorWallWarm||t.interiorWall;o.box(12.5,s,.3,0,s/2,-4.65,c),o.box(.3,s,9.5,-6.15,s/2,0,t.plasterMint),o.box(.3,s,9.5,6.15,s/2,0,c),o.box(5.15,s,.3,-3.425,s/2,4.65,c),o.box(5.15,s,.3,3.425,s/2,4.65,c),o.box(1.7,s-2.3,.3,0,2.3+(s-2.3)/2,4.65,c);for(let[e,n,r,i]of[[0,-4.65,12.5,.38],[-6.15,0,.38,9.5],[6.15,0,.38,9.5],[-3.425,4.65,5.2,.38],[3.425,4.65,5.2,.38]])o.box(r,.1,i,e,s+.04,n,t.trimCream);o.box(12,1.05,.05,0,.54,-4.49,t.woodDark),o.box(.05,1.05,9,-5.99,.54,0,t.woodDark),o.box(.05,1.05,9,5.99,.54,0,t.woodDark),o.box(5,1.05,.05,-3.45,.54,4.49,t.woodDark),o.box(5,1.05,.05,3.45,.54,4.49,t.woodDark);for(let e of[-.92,.92])o.box(.16,2.36,.36,e,1.16,4.62,t.trimCream);o.box(2,.18,.38,0,2.38,4.62,t.trimCream),o.box(.05,2.2,.9,-.5,1.1,4.36,t.glassWarm,{ry:.6}),o.box(.05,2.2,.9,.5,1.1,4.36,t.glassWarm,{ry:-.6}),o.box(1.8,.05,.5,0,.025,4.42,t.metalDark);for(let e of[-2.5,-.4,1.9]){o.box(.08,1.9,2,5.95,1.75,e,t.glassWarm);for(let n of[-1.02,1.02])o.box(.16,2.06,.12,5.92,1.75,e+n,t.woodDark);for(let n of[-.98,.98])o.box(.16,.12,2.14,5.92,1.75+n,e,t.woodDark);o.box(.16,1.9,.07,5.92,1.75,e,t.woodDark)}o.box(.08,1.4,1.9,-5.95,1.95,1.6,t.glassCool),o.box(.16,1.56,.12,-5.92,1.95,.6,t.trimWhite),o.box(.16,1.56,.12,-5.92,1.95,2.6,t.trimWhite),o.box(.16,.12,2.1,-5.92,2.73,1.6,t.trimWhite);{let e=-2.78,n=-1.6999999999999997;o.box(5.8,1.02,.14,n,.51,-2.36,t.woodDark),o.box(5.7,.86,.04,n,.5,-2.28,t.wood);for(let e=0;e<6;e++)o.box(.06,.88,.05,-4.1+e*.92,.5,-2.26,t.woodDark);o.box(5.92,.09,.95,n,1.055,e,t.counterTopLight),o.box(5.8,.1,.72,n,.02,e,t.concreteDark);let r=-3.4,a=-2.8299999999999996;o.box(1.25,.62,.56,r,1.42,a,t.metal),o.box(1.3,.1,.6,r,1.76,a,t.steel),o.box(1.05,.16,.05,r,1.2,-2.53,t.chrome);for(let e of[-.32,.32])o.cyl(.075,.075,.24,10,r+e,1.3,-2.4699999999999998,t.chrome),o.cyl(.045,.055,.18,8,r+e,1.12,-2.4499999999999997,t.coffeeMachine),o.cyl(.07,.055,.11,10,r+e,1,-2.4299999999999997,t.ceramic);for(let e of[-.36,.36])o.cyl(.055,.065,.07,10,r+e,1.84,-2.8499999999999996,t.coffeeMachine);o.cyl(.018,.018,.42,8,-2.9,1.86,-2.9499999999999997,t.chrome),o.box(1.5,.08,.62,-1.75,1.12,-2.8,t.woodDark),o.box(1.46,.52,.58,-1.75,1.42,-2.8,t.glassCool);for(let e of[-.7,.7])o.box(.05,.62,.62,-1.75+e,1.45,-2.8,t.brass);o.box(1.5,.05,.64,-1.75,1.76,-2.8,t.brass),o.box(1.38,.03,.5,-1.75,1.38,-2.8,t.ceramic);for(let n=0;n<6;n++)o.cyl(.055,.045,.075,10,-2.32+n*.22,1.43,e+(n%2?.12:-.08),n%3==0?t.doorRed:n%3==1?t.fabricMustard:t.plasterCream),n%2==0&&o.sphere(.045,-2.32+n*.22,1.48,e+(n%2?.12:-.08),t.doorRed,{ws:8,hs:5});o.box(.4,.26,.36,.35,1.23,-2.6999999999999997,t.plasticDark,{ry:-.15}),o.box(.3,.16,.03,.35,1.3,-2.51,t.shopGlowCool,{ry:-.15});for(let e=0;e<4;e++)o.cyl(.07,.055,.06,10,.85,1.13+e*.05,-2.6799999999999997,t.ceramic);for(let n of[-4.25,-4.02])o.cyl(.12,.12,.3,12,n,1.25,e,t.glassWarm),o.cyl(.125,.125,.05,12,n,1.42,e,t.woodDark),o.cyl(.09,.09,.2,10,n,1.19,e,n<-4.1?t.doorBrown||t.woodDark:t.plasterCream);o.cyl(.12,.15,.42,12,-.75,1.31,-2.88,t.plasticDark),o.cyl(.1,.13,.2,12,-.75,1.6,-2.88,t.glassWarm),o.box(5.8,.92,.64,n,.46,-4.12,t.cabinet),o.box(5.8999999999999995,.07,.72,n,.95,-4.12,t.counterTop);for(let e of[1.6,2.02,2.44]){o.box(5.5,.06,.34,n,e,-4.3,t.woodDark);for(let n=0;n<11;n++){let r=-4.25+n*.46;(n+Math.round(e*10))%3==0?(o.cyl(.06,.05,.2,10,r,e+.14,-4.3,t.glassWarm),o.cyl(.03,.03,.05,8,r,e+.27,-4.3,t.woodDark)):n%3==1?o.cyl(.065,.05,.1,10,r,e+.09,-4.3,t.ceramic):o.box(.16,.2,.12,r,e+.14,-4.28,n%2?t.fabricMaroon:t.fabricTeal)}}i.add(_v(`CAFÉ NOVA`,{bg:`#12232b`,fg:`#ffe7bd`,accent:`#ffb347`,border:`rgba(255,196,120,0.5)`,glow:`#ffb347`,glowBlur:10,width:1024,height:190,size:110,sub:`ESPRESSO · BREW · BAKERY`,subSize:36,subColor:`#ffcf85`,radius:10},4.4,.84,-1.7,2.46,-4.46,0)),i.add(_v(`ESPRESSO 3  ·  AMERICANO 3  ·  LATTE 4`,{bg:`#1b2a2e`,fg:`#f6ead7`,border:`rgba(255,255,255,0.2)`,width:1024,height:164,size:54,radius:6,chalk:!0},4.4,.7,-1.7,1.62,-4.46,0));for(let e of[-3.6,-1.6,.4])o.cyl(.02,.02,.5,6,e,2.8,-2.7,t.metalDark),o.cyl(.07,.28,.26,14,e,2.5,-2.7,t.brass,{open:!0}),o.sphere(.09,e,2.4,-2.7,t.bulbWarm,{ws:10,hs:6})}_y(a,n,-4.72,1.32,-4.5,-2.22,1.15,`cafeCounter`);let l=(e,r,i=0)=>{if(i===0)o.cyl(.52,.56,.045,18,e,.76,r,t.woodLight),o.cyl(.055,.07,.72,10,e,.38,r,t.metalDark),o.cyl(.24,.28,.05,14,e,.03,r,t.metalDark);else{o.box(1.25,.06,.8,e,.75,r,t.woodDark);for(let[n,i]of[[-.52,-.3],[.52,-.3],[-.52,.3],[.52,.3]])o.box(.06,.73,.06,e+n,.36,r+i,t.woodDark)}o.cyl(.055,.045,.09,10,e+.18,.83,r+.1,t.ceramic),o.cyl(.12,.1,.02,12,e-.15,.795,r-.05,t.ceramicBlue);for(let n of[.55,.55+hy]){let i=e+Math.sin(n)*.95,a=r+Math.cos(n)*.92;o.box(.44,.05,.44,i,.46,a,t.wood,{ry:n}),o.box(.44,.52,.055,i+Math.sin(n)*.2,.73,a+Math.cos(n)*.2,t.wood,{ry:n});for(let[e,r]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]]){let s=e*Math.cos(n)+r*Math.sin(n),c=-e*Math.sin(n)+r*Math.cos(n);o.box(.05,.45,.05,i+s,.225,a+c,t.metalDark)}}_y(a,n,e-.75,e+.75,r-.75,r+.75,.8,`cafeTable`)};l(-3.5,.35,0),l(3.45,2.55,0),l(1.95,-.75,1),o.box(.6,.12,2.6,-5.55,.48,-.6,t.woodDark),o.box(.14,.68,2.6,-5.82,.84,-.6,t.wood);for(let[e,n]of[[-.22,-1.1],[.22,-1.1],[-.22,1.1],[.22,1.1]])o.box(.07,.44,.07,-5.55+e,.22,-.6+n,t.metalDark);for(let e of[-1.3,.1])o.box(.5,.14,.5,-5.55,.6,e,t.fabricTeal,{ry:.08}),o.box(.5,.46,.14,-5.74,.86,e,t.fabricTeal,{ry:.08});_y(a,n,-6,-5.1,-1.95,.75,.9,`cafeBench`);for(let[e,r,i]of[[-5.4,3.8,1],[5.3,-3.8,1.1],[4.95,4,.95]]){o.cyl(.28*i,.22*i,.5*i,12,e,.25*i,r,t.plantPot),o.cyl(.08*i,.1*i,.9*i,8,e,.88*i,r,t.trunk);for(let[n,a,s]of[[0,1.42,0],[-.24,1.25,.1],[.26,1.3,-.08],[.05,1.2,.24]])o.sphere(.3*i,e+n*i,a*i,r+s*i,t.leaf2,{ws:8,hs:6});r<0&&_y(a,n,e-.35,e+.35,r-.35,r+.35,1.2,`cafePlant`)}return o.box(.06,.9,1.3,-5.9,2.05,-.6,t.goldFrame),o.box(.065,.76,1.16,-5.88,2.05,-.6,t.fabricMaroon),o.box(.07,.3,.7,-5.87,2,-.68,t.fabricMustard),o.box(.07,.28,.46,-5.87,2.1,-.3,t.fabricTeal),o.cyl(.075,.065,.17,12,.62,1.18,-2.28,t.glassCool),o.box(.22,.24,.05,-.2,1.18,-2.26,t.metalDark),o.build(i,{castShadow:!0,receiveShadow:!0}),{name:`cafe`,group:i,origin:n,bounds:r,colliders:a,lights:[vy(i,n,-3,2.55,-1.8,0xffc98a,30,15),vy(i,n,2.2,2.6,1.2,0xffd6a4,28,15),vy(i,n,-4.8,1.9,2.2,0xffbe7a,12,8)],floorY:n.y,exit:{x:0,z:4.15,label:`Leave Café Nova`},spawn:{x:0,z:2.7},interactives:dv,saraSeat:{x:3.2,z:.9}}}(e,t)}}var by=new Map;function xy(e,t={}){let n=e+`|`+(t.roughness??.86)+`|`+(t.metal??0)+`|`+(t.emissive??``),r=by.get(n);return r||(r=new yl({color:e,roughness:t.roughness??.86,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0}),by.set(n,r)),r}function X(e,t,n=0,r=0,i=0){let a=new Ss(e,t);return a.position.set(n,r,i),a.castShadow=!0,a.receiveShadow=!1,a}var Sy={aryan:{skin:`#b47b55`,hair:`#14100e`,jacket:`#203247`,shirt:`#cfc7b6`,pants:`#2b3644`,shoes:`#e7e2d6`,accent:`#ffb347`,sleeve:`#203247`,collar:`#182536`},daniel:{skin:`#9c6a48`,hair:`#17120f`,jacket:`#3c5a4a`,shirt:`#2a2d33`,pants:`#3c3f46`,shoes:`#2a2420`,accent:`#d9a14a`,cap:`#2f4a3d`,sleeve:`#3c5a4a`},sara:{skin:`#d6a27c`,hair:`#2a1c14`,jacket:`#8a3b3b`,shirt:`#f0e7db`,pants:`#2a3140`,shoes:`#3a2c25`,accent:`#ffd38a`,longHair:!0,scarf:`#e0b25c`,sleeve:`#8a3b3b`},marcus:{skin:`#6f4a32`,hair:`#14100e`,jacket:`#6b4a2f`,shirt:`#e8e1d2`,pants:`#2d3038`,shoes:`#1e1a17`,accent:`#ffb347`,bald:!1,flatCap:`#4a3623`,sleeve:`#6b4a2f`},victor:{skin:`#d0a07a`,hair:`#7f7c78`,jacket:`#17191e`,shirt:`#f4f1ea`,pants:`#15171c`,shoes:`#0e0e10`,accent:`#b7934a`,tie:`#8c2f2f`,sleeve:`#17191e`,lapel:`#242830`},rao:{skin:`#a06d4a`,hair:`#1b1512`,jacket:`#4a5366`,shirt:`#d7dce2`,pants:`#252a34`,shoes:`#17181b`,accent:`#8fb3e8`,moustache:!0,sleeve:`#4a5366`},guard:{skin:`#c68e66`,hair:`#15110f`,jacket:`#1b1e25`,shirt:`#e9e6df`,pants:`#191b20`,shoes:`#0c0c0e`,accent:`#4a5366`,sleeve:`#1b1e25`,noFaceDetail:!1}};function Cy(e={},t={}){let n=typeof e==`string`?{...Sy.aryan}:{...e},r=t.scale||1,i=xy(n.skin||`#b47b55`),a=xy(n.hair||`#14100e`,{roughness:.95}),o=xy(n.jacket||`#25303e`,{roughness:.82}),s=xy(n.shirt||`#d8d2c4`),c=xy(n.pants||`#2c3440`,{roughness:.9}),l=xy(n.shoes||`#e9e4d8`,{roughness:.7}),u=xy(n.accent||`#ffb347`,{roughness:.6}),d=new fi;d.name=t.name||`character`;let f=new fi;d.add(f);let p=new fi;f.add(p),p.add(X(new K(.36,.2,.24),c,0,.96,0));let m=X(new K(.46,.42,.27),o,0,1.27,0);if(p.add(m),p.add(X(new K(.42,.14,.255),o,0,1.045,0)),!n.tie)p.add(X(new K(.15,.4,.03),s,0,1.27,.14)),p.add(X(new K(.17,.05,.035),o,-.085,1.225,.15,0));else{p.add(X(new K(.17,.42,.03),s,0,1.27,.138)),p.add(X(new K(.055,.34,.035),xy(n.tie,{roughness:.7}),0,1.25,.152));let e=xy(n.lapel||n.jacket,{roughness:.7}),t=X(new K(.07,.32,.035),e,-.1,1.3,.15);t.rotation.z=-.24;let r=X(new K(.07,.32,.035),e,.1,1.3,.15);r.rotation.z=.24,p.add(t,r),p.add(X(new K(.025,.46,.035),xy(`#0d0e11`),0,1.16,.155))}if(p.add(X(new K(.47,.045,.28),u,0,1.075,0)),p.add(X(new K(.1,.045,.03),u,-.26,1.4,.02)),p.add(X(new K(.1,.045,.03),u,.26,1.4,.02)),p.add(X(new K(.34,.07,.3),xy(n.collar||n.jacket,{roughness:.82}),0,1.5,-.005)),n.backpack){let e=xy(n.backpack,{roughness:.85});p.add(X(new K(.34,.42,.16),e,0,1.25,-.21)),p.add(X(new K(.26,.16,.06),e,0,1.17,-.31)),p.add(X(new K(.06,.45,.3),e,-.17,1.3,-.04)),p.add(X(new K(.06,.45,.3),e,.17,1.3,-.04))}let h=new fi;h.position.set(0,1.56,0),p.add(h),h.add(X(new uc(.07,.085,.1,8),i,0,.03,0));let g=X(new cl(.135,14,11),i,0,.19,.01);if(g.scale.set(.98,1.1,1),h.add(g),h.add(X(new K(.15,.09,.15),i,0,.115,.035)),h.add(X(new cl(.035,6,5),i,-.135,.19,0)),h.add(X(new cl(.035,6,5),i,.135,.19,0)),h.add(X(new K(.035,.06,.05),i,0,.18,.145)),!n.noFaceDetail){let e=xy(`#100d0b`,{roughness:.4});h.add(X(new K(.038,.022,.012),e,-.052,.215,.138)),h.add(X(new K(.038,.022,.012),e,.052,.215,.138));let t=X(new K(.055,.012,.015),a,-.052,.248,.138);t.rotation.z=.1;let n=X(new K(.055,.012,.015),a,.052,.248,.138);n.rotation.z=-.1,h.add(t,n),h.add(X(new K(.07,.012,.015),xy(`#6e3f34`),0,.125,.142))}if(n.moustache&&h.add(X(new K(.095,.022,.02),a,0,.146,.145)),!n.bald){if(n.longHair){let e=X(new cl(.148,14,10,0,Math.PI*2,0,Math.PI*.62),a,0,.2,0);e.scale.set(1.03,1.08,1.06),h.add(e),h.add(X(new K(.3,.36,.13),a,0,.02,-.11)),h.add(X(new K(.07,.34,.11),a,-.145,.06,-.02)),h.add(X(new K(.07,.34,.11),a,.145,.06,-.02))}else if(!n.cap&&!n.flatCap){let e=X(new cl(.143,14,9,0,Math.PI*2,0,Math.PI*.56),a,0,.205,-.012);e.scale.set(1.02,1.06,1.05),h.add(e),h.add(X(new K(.25,.11,.08),a,0,.19,-.1)),n.hairStyle===`quiff`&&h.add(X(new K(.2,.07,.14),a,.015,.315,.045))}}if(n.cap){let e=xy(n.cap,{roughness:.88});h.add(X(new uc(.145,.15,.085,14),e,0,.3,-.005)),h.add(X(new K(.22,.025,.16),e,0,.275,.17)),h.add(X(new K(.1,.02,.04),u,0,.345,.07))}if(n.flatCap){let e=xy(n.flatCap,{roughness:.9}),t=X(new uc(.17,.15,.06,14),e,0,.3,.015);t.rotation.x=.1,t.scale.z=1.18,h.add(t),h.add(X(new K(.24,.025,.12),e,0,.275,.17))}n.scarf&&(p.add(X(new K(.26,.12,.29),xy(n.scarf,{roughness:.92}),0,1.5,.005)),p.add(X(new K(.1,.3,.05),xy(n.scarf,{roughness:.92}),.1,1.33,.165)));let _=xy(n.sleeve||n.jacket,{roughness:.82}),v=i;function y(e){let t=new fi;t.position.set(e*.285,1.43,0),t.rotation.z=e*.1,p.add(t),t.add(X(new cl(.085,8,7),_,0,0,0));let n=X(new lc(.066,.2,4,8),_,0,-.14,0);t.add(n),t.add(X(new K(.14,.04,.17),u,0,-.02,0));let r=new fi;r.position.set(0,-.28,0),t.add(r),r.add(X(new cl(.064,7,6),_,0,0,0)),r.add(X(new lc(.056,.18,4,8),_,0,-.13,0)),r.add(X(new uc(.06,.058,.05,8),u,0,-.245,0));let i=X(new cl(.062,8,7),v,0,-.31,0);return i.scale.set(.9,1.15,.78),r.add(i),{shoulder:t,elbow:r,hand:i}}let b=y(-1),x=y(1);function S(e){let t=new fi;t.position.set(e*.105,.93,0),f.add(t),t.add(X(new lc(.092,.26,4,8),c,0,-.19,0));let n=new fi;n.position.set(0,-.42,0),t.add(n),n.add(X(new cl(.085,7,6),c,0,0,.012)),n.add(X(new lc(.075,.26,4,8),c,0,-.2,0));let r=X(new K(.135,.1,.27),l,0,-.425,.055);return n.add(r),n.add(X(new K(.145,.035,.28),xy(`#f2efe8`,{roughness:.5}),0,-.47,.055)),n.add(X(new K(.142,.022,.1),u,0,-.395,.08)),{hip:t,knee:n,shoe:r}}let C=S(-1),w=S(1);d.scale.setScalar(r);let T={group:d,body:f,torso:p,headGroup:h,armL:b,armR:x,legL:C,legR:w,preset:n,phase:Math.random()*Math.PI*2,speedS:0,moveS:0,seed:Math.random()*10,time:0,airS:0,sitS:0,dead:!1,pose:null,update(e,t={}){this.time+=e;let n=t.speed??0,r=t.maxSpeed??5,i=t.grounded!==!1,a=p1(n/r,0,1.25);this.moveS=h1(this.moveS,a,9,e),this.airS=h1(this.airS,+!i,10,e),this.sitS=h1(this.sitS,+!!t.sitting,8,e);let o=p1(this.moveS,0,1.15);o>.03&&(this.phase+=e*(n>.1?(4+n*1.55)*(n>0?1:-1)*Math.min(1,Math.abs(n)/.6+.3):0));let s=this.phase,c=Math.sin(s)*o,l=Math.sin(this.time*1.7+this.seed)*.012,u=m1(.45,.95,p1((n-1)/4.5,0,1)),d=-c*u,m=c*u,g=(.12+Math.max(0,-Math.sin(s-.7))*.95)*o,_=(.12+Math.max(0,Math.sin(s-.7))*.95)*o,v=c*u*.72-.06,y=-c*u*.72-.06,S=-.28-.55*o,T=-.28-.55*o,E=-.1,D=.1,O=Math.abs(Math.sin(s))*.045*o+l,ee=.03+.11*o,k=-.03-.05*o,A=Math.sin(this.time*.5+this.seed)*.08*(1-o);if(this.airS>.02){let e=this.airS;d=m1(d,-.55,e),m=m1(m,.28,e),g=m1(g,.95,e),_=m1(_,.45,e),v=m1(v,-.7,e),y=m1(y,-.5,e),S=m1(S,-.9,e),T=m1(T,-1,e),E=m1(E,-.5,e),D=m1(D,.5,e),ee=m1(ee,.02,e),O=m1(O,.04,e)}if(this.sitS>.02){let e=this.sitS;d=m1(d,-1.42,e),m=m1(m,-1.42,e),g=m1(g,1.42,e),_=m1(_,1.42,e),v=m1(v,-.55,e),y=m1(y,-.55,e),S=m1(S,-1.05,e),T=m1(T,-1.05,e),O=m1(O,-.34,e),ee=m1(ee,.05,e)}if(this.pose){let e=this.pose;d=e.lHip??d,m=e.rHip??m,g=e.lKnee??g,_=e.rKnee??_,v=e.lArm??v,y=e.rArm??y,S=e.lElbow??S,T=e.rElbow??T,E=e.lArmZ??E,D=e.rArmZ??D,O=e.bodyY??O,ee=e.bodyRx??ee}let j=e*16;C.hip.rotation.x=wy(C.hip.rotation.x,d,j,e),w.hip.rotation.x=wy(w.hip.rotation.x,m,j,e),C.knee.rotation.x=wy(C.knee.rotation.x,g,j,e),w.knee.rotation.x=wy(w.knee.rotation.x,_,j,e),b.shoulder.rotation.x=wy(b.shoulder.rotation.x,v,j,e),x.shoulder.rotation.x=wy(x.shoulder.rotation.x,y,j,e),b.elbow.rotation.x=wy(b.elbow.rotation.x,S,j,e),x.elbow.rotation.x=wy(x.elbow.rotation.x,T,j,e),b.shoulder.rotation.z=wy(b.shoulder.rotation.z,E,j,e),x.shoulder.rotation.z=wy(x.shoulder.rotation.z,D,j,e),f.position.y=h1(f.position.y,O,14,e),f.rotation.x=h1(f.rotation.x,ee,10,e),p.rotation.y=h1(p.rotation.y,c*.16,10,e),h.rotation.x=wy(h.rotation.x,k+(t.lookPitch||0),8,e),h.rotation.y=wy(h.rotation.y,A+(t.lookYaw||0),6,e)}};return T.update(.016,{speed:0}),T}function wy(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}var Ty=2.65,Ey=5.25,e2=.32,t2=.36,n2=1.78;function r2(e,t,n,r,i,a=e2){let o=!1;for(let s=0;s<2;s++){for(let s=0;s<n.length;s++){let c=n[s],l=c.minY??0;if((c.maxY??50)<r+a||l>r+i)continue;let u=p1(e.x,c.minX,c.maxX),d=p1(e.z,c.minZ,c.maxZ),f=e.x-u,p=e.z-d,m=f*f+p*p;if(!(m>=t*t)){if(o=!0,m>1e-8){let n=Math.sqrt(m),r=t-n;e.x+=f/n*r,e.z+=p/n*r}else{let n=e.x-c.minX,r=c.maxX-e.x,i=e.z-c.minZ,a=c.maxZ-e.z,o=Math.min(n,r,i,a);o===n?e.x=c.minX-t:o===r?e.x=c.maxX+t:e.z=o===i?c.minZ-t:c.maxZ+t}}}if(!o)break}return o}var i2=class{constructor(e){this.rig=Cy(Sy.aryan,{name:`Aryan Khan`}),this.mesh=this.rig.group,e.add(this.mesh),this.pos=new U(-51,.16,51.2),this.velX=0,this.velZ=0,this.vy=0,this.yaw=Math.PI,this.grounded=!0,this.mode=`world`,this.inVehicle=null,this.stepAccum=0,this.speed=0,this.sprinting=!1,this.exhausted=!1,this._tmp={x:0,z:0}}placeAt(e,t,n=`world`){let r=n===`world`?dy(e,t):n===`home`?ov.y:sv.y;this.pos.set(e,r,t),this.velX=this.velZ=this.vy=0,this.grounded=!0,this.mode=n,this.inVehicle=null,this.mesh.visible=!0,this.syncMesh(0)}get radius(){return t2}syncMesh(e){this.mesh.position.copy(this.pos),this.mesh.rotation.y=this.yaw}update(e,t,n,r){let i=!!r.inputFrozen,a=i?{x:0,y:0,mag:0}:t.moveAxes(),o=r.state,s=!i&&t.down(`run`)&&a.mag>.15;o.stamina<=.5&&(this.exhausted=!0),this.exhausted&&o.stamina>18&&(this.exhausted=!1),this.sprinting=s&&!this.exhausted;let c=this.sprinting?Ey:Ty,l=Math.sin(n)*a.y-Math.cos(n)*a.x,u=Math.cos(n)*a.y+Math.sin(n)*a.x,d=l*c,f=u*c,p=this.grounded?15:4.5;this.velX=h1(this.velX,d,p,e),this.velZ=h1(this.velZ,f,p,e),Math.abs(this.velX)<.01&&(this.velX=0),Math.abs(this.velZ)<.01&&(this.velZ=0),this.sprinting&&Math.hypot(this.velX,this.velZ)>1.5?(o.stamina=Math.max(0,o.stamina-12.5*e),r.stats.runMeters+=Math.hypot(this.velX,this.velZ)*e):o.stamina=Math.min(100,o.stamina+(this.grounded?17:5)*e),!i&&this.grounded&&t.wasPressed(`jump`)&&(this.vy=6.35,this.grounded=!1,r.audio.jump());let m=this.pos.x,h=this.pos.z;if(this.pos.x+=this.velX*e,this.pos.z+=this.velZ*e,this.mode===`world`){let e=r.world.colliders;r2(this.pos,t2,e,this.pos.y,n2),r.vehicleColliders&&r.vehicleColliders.length&&r2(this.pos,t2,r.vehicleColliders,this.pos.y,n2),this._clampWorld()}else{let e=this.mode===`home`?r.interiors.home:r.interiors.cafe;r2(this.pos,t2,e.colliders,this.pos.y,n2);let t=e.bounds,n=e.origin;this.pos.x=p1(this.pos.x,n.x+t.minX+.38,n.x+t.maxX-.38),this.pos.z=p1(this.pos.z,n.z+t.minZ+.38,n.z+t.maxZ-.38)}let g=this.pos.x-m,_=this.pos.z-h,v;if(e>1e-4){let t=g/e,n=_/e;Math.abs(t)<Math.abs(this.velX)*.5&&(this.velX=t),Math.abs(n)<Math.abs(this.velZ)*.5&&(this.velZ=n)}if(v=this.mode===`world`?dy(this.pos.x,this.pos.z):(this.mode===`home`?ov:sv).y,this.grounded){let t=v-this.pos.y;t>.42?this.pos.y+=0:Math.abs(t)<=.42&&(this.pos.y=Math.abs(t)<.02?v:h1(this.pos.y,v,24,e))}else this.vy-=18.5*e,this.pos.y+=this.vy*e,this.pos.y<=v&&(this.pos.y=v,this.vy=0,this.grounded=!0,r.audio.land(),r.fx.landPuff?.(this.pos));let y=Math.hypot(this.velX,this.velZ);if(this.speed=y,Math.hypot(l,u)>.1&&!i){let t=Math.atan2(l,u);this.yaw+=_1(this.yaw,t)*(1-Math.exp(-12*e))}else if(y>.4){let t=Math.atan2(this.velX,this.velZ);this.yaw+=_1(this.yaw,t)*(1-Math.exp(-10*e))}this.syncMesh(e);let b=y>.25;if(this.rig.update(e,{speed:b?y:0,maxSpeed:Ey,grounded:this.grounded}),this.grounded&&b){this.stepAccum+=y*e;let t=this.sprinting?2.15:1.55;this.stepAccum>t&&(this.stepAccum=0,r.audio.footstep(this.sprinting,this.mode,this.pos)),r.stats.walkMeters+=y*e}else this.stepAccum=Math.min(this.stepAccum,1)}_clampWorld(){this.pos.x=p1(this.pos.x,ly.minX,ly.maxX),this.pos.z=p1(this.pos.z,ly.minZ,ly.maxZ);let e=cy.pier;this.pos.x>130.45&&(this.pos.z>e.minZ+.55&&this.pos.z<e.maxZ-.55?this.pos.x=Math.min(this.pos.x,e.maxX-.35):this.pos.x=130.45)}findFreeSpot(e,t,n,r=t2){for(let[i,a]of[[0,0],[1.7,0],[-1.7,0],[0,1.7],[0,-1.7],[1.6,1.6],[-1.6,1.6],[1.6,-1.6],[-1.6,-1.6],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6]]){let o={x:e+i,z:t+a},s={x:o.x,z:o.z};if(r2(o,r+.05,n,dy(o.x,o.z),n2),Math.hypot(o.x-s.x,o.z-s.z)<.05&&(Math.abs(o.x)<113.5||o.x>115.4&&o.x<121)){let e=Math.round((o.x+88)/44),t=Math.round((o.z+88)/44);if(e>=0&&e<5&&t>=0&&t<5){let n=-88+e*44,r=-88+t*44;if(Math.abs(o.x-n)<16.4&&Math.abs(o.z-r)<16.4)continue}return{x:o.x,z:o.z}}}return null}},a2=class{constructor(e,t){this.camera=e,this.input=t,this.yaw=Math.PI,this.pitch=.2,this.curDist=4.6,this.desiredDist=4.6,this.zoomBias=0,this.fov=58,this.target=new U(-51,1.8,51),this.look=new U,this.shake=0,this.lookIdle=10,this.everMoved=!1,this._f=new U,this._p=new U,this._t=new U,this.mode=`foot`,this.cinematic=!1}addShake(e){this.shake=Math.min(1.2,this.shake+e)}setYawPitch(e,t){this.yaw=e,this.pitch=p1(t,-.35,1.1),this.lookIdle=0}snapTo(e,t){this.target.copy(e),t!==void 0&&(this.yaw=t),this.curDist=this.desiredDist}update(e,t){let{targetPos:n,targetYaw:r,mode:i=`foot`,colliders:a,floorY:o=0,speed:s=0,speedFrac:c=0,state:l}=t;this.mode=i;let u=this.input,d=u.consumeLook(),f=(u.touchMode?.0052:.0023)*(l?.sens??1),p=d.dx*f,m=d.dy*f*(u.invertY?-1:1);Math.abs(d.dx)+Math.abs(d.dy)>1.2?(this.yaw-=p,this.pitch=p1(this.pitch+m,i===`drive`?-.22:-.38,i===`drive`?.95:1.08),this.lookIdle=0,this.everMoved=!0):this.lookIdle+=e,this.everMoved&&(this.yaw=((this.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI);let h=u.consumeZoom();if(this.zoomBias=p1(this.zoomBias+h*.6,-1.8,4.2),i===`drive`&&r!==void 0&&this.lookIdle>.85){let t=_1(this.yaw,r);this.yaw+=t*(1-Math.exp(-2.4*e)),this.pitch<.12&&(this.pitch=h1(this.pitch,.2,2.5,e))}i===`drive`&&r!==void 0&&!u.touchMode&&this.lookIdle>.4&&Math.abs(_1(this.yaw,r))>.5&&(this.yaw+=_1(this.yaw,r)*(1-Math.exp(-1.6*e)));let g=i===`drive`?7.4:4.5;i===`foot`&&l?.inInterior&&(g=3.9);let _=p1(g+this.zoomBias,2.4,11.5);this.desiredDist=_;let v=i===`drive`?1.55:1.5;this._t.set(n.x,n.y+v,n.z);let y=1-Math.exp(-(i===`drive`?11:16)*e);this.target.distanceToSquared(this._t)>100?this.target.copy(this._t):this.target.lerp(this._t,y);let b=Math.cos(this.pitch),x=Math.sin(this.pitch);this._f.set(Math.sin(this.yaw)*b,-x,Math.cos(this.yaw)*b);let S=-this._f.x,C=-this._f.y,w=-this._f.z,T=_;if(a&&a.length){let e=S1(this.target.x,this.target.y,this.target.z,S,C,w,a,_+.45);e<_+.4&&(T=Math.max(.8,e-.3))}let E=l?.roomBounds;if(E){let e=T;S>1e-4?e=Math.min(e,(E.maxX-.28-this.target.x)/S):S<-1e-4&&(e=Math.min(e,(E.minX+.28-this.target.x)/S)),w>1e-4?e=Math.min(e,(E.maxZ-.28-this.target.z)/w):w<-1e-4&&(e=Math.min(e,(E.minZ+.28-this.target.z)/w)),T=Math.min(T,Math.max(.75,e))}let D=o+.28;if(this.target.y+C*T<D){let e=(this.target.y-D)/Math.max(.001,-C);T=Math.min(T,Math.max(.6,e))}if(this.curDist=T<this.curDist?h1(this.curDist,T,22,e):h1(this.curDist,T,3.2,e),this.curDist<.5&&(this.curDist=.5),this._p.set(this.target.x+S*this.curDist,this.target.y+C*this.curDist,this.target.z+w*this.curDist),this._p.y<D&&(this._p.y=D),this.shake>.001){let t=this.shake*.12;this._p.x+=(Math.random()-.5)*t,this._p.y+=(Math.random()-.5)*t,this.shake=Math.max(0,this.shake-e*2.8)}this.camera.position.copy(this._p),this.look.copy(this.target).addScaledVector(this._f,.4),this.camera.lookAt(this.look);let O=i===`drive`?64+10*p1(c,0,1):58+(l?.sprinting?3:0);this.fov=h1(this.fov,O,4,e),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}},o2={sedan:{L:4.5,W:1.86,clearance:.3,bodyH:.62,cabinH:.56,cabLen:2.15,cabZ:-.25,wheelR:.36,wheelBase:1.38,maxSpeed:24.5,accel:10.5,brake:22,grip:1,mass:1},coupe:{L:4.35,W:1.92,clearance:.24,bodyH:.56,cabinH:.46,cabLen:1.85,cabZ:-.42,wheelR:.36,wheelBase:1.32,maxSpeed:28.5,accel:13,brake:24,grip:1.08,mass:.9,spoiler:!0},taxi:{L:4.65,W:1.88,clearance:.3,bodyH:.65,cabinH:.6,cabLen:2.35,cabZ:-.2,wheelR:.37,wheelBase:1.42,maxSpeed:23.5,accel:10,brake:22,grip:.96,mass:1.05,taxi:!0},suv:{L:4.75,W:1.98,clearance:.42,bodyH:.82,cabinH:.68,cabLen:2.75,cabZ:-.35,wheelR:.43,wheelBase:1.45,maxSpeed:22.5,accel:9.5,brake:21,grip:.9,mass:1.25,roofRails:!0},pickup:{L:5.05,W:1.96,clearance:.4,bodyH:.74,cabinH:.62,cabLen:1.95,cabZ:.42,wheelR:.42,wheelBase:1.58,maxSpeed:22,accel:9.2,brake:20,grip:.9,mass:1.2,pickup:!0}},s2=[{id:`khan_sedan`,name:`Khan Sedan`,type:`sedan`,color:2046546,accent:0xd6a34a,x:-46.6,z:52.2,heading:Math.PI,owned:!0},{id:`nova_cab`,name:`Nova Cab`,type:`taxi`,color:0xf0b32e,accent:1316636,x:69.3,z:2,heading:0},{id:`galleria_gt`,name:`Galleria GT`,type:`coupe`,color:0xa82727,accent:0xe8e2d6,x:-18.6,z:-8,heading:0},{id:`harbor_suv`,name:`Harbor SUV`,type:`suv`,color:3359804,accent:0xd9d4c6,x:2.5,z:62.7,heading:Math.PI/2},{id:`dockside_pickup`,name:`Dockside Pickup`,type:`pickup`,color:5990001,accent:1842980,x:40.6,z:90,heading:0}],c2=class{constructor(e,t){this.scene=e,this.audio=t,this.cars=[],this.byId={},this.active=null,this._parkedColliders=[],this._dirtyColliders=!0,this._crashCooldown=0;for(let e of s2)this.spawn(e)}spawn(e){let t=o2[e.type],n=function(e,t){let n=o2[t],{L:r,W:i,clearance:a,bodyH:o,cabinH:s,cabLen:c,cabZ:l,wheelR:u,wheelBase:d}=n,f=new fi;f.name=`car:`+e.id;let p=new fi;f.add(p);let m=new yl({color:e.color,metalness:.55,roughness:.32}),h=new yl({color:e.accent??1711394,metalness:.45,roughness:.4}),g=new yl({color:1316636,metalness:.3,roughness:.6}),_=new yl({color:660512,metalness:.85,roughness:.08,envMapIntensity:1.4}),v=new yl({color:0xcfd6dc,metalness:.9,roughness:.18}),y=new yl({color:855568,roughness:.92}),b=new yl({color:0xfff4d6,emissive:0xffe2a8,emissiveIntensity:1.7,roughness:.2}),x=new yl({color:0x9c1616,emissive:0xff2a1a,emissiveIntensity:1.1,roughness:.3}),S=(e,t,n,r,i,a,o,s=0,c=0,l=0)=>{let u=new Ss(new K(e,t,n),o);return u.position.set(r,i,a),u.rotation.set(s,c,l,`YXZ`),u.castShadow=!0,u.receiveShadow=!0,p.add(u),u},C=a+o/2,w=r/2;S(i,o,r-.22,0,C,0,m),S(i+.02,.16,r-.9,0,a+.08,0,g);let T=n.pickup?1.25:n.coupe?1.35:1.2;if(S(i*.94,.1,T,0,a+o+.02,w-T/2-.08,m,.035),!n.pickup){let e=t===`suv`?.5:n.coupe?.85:.8;S(i*.94,.1,e,0,a+o+.02,-w+e/2+.08,m,-.03)}if(n.pickup){let e=1.95,t=-w+e/2+.06;S(i*.95,.07,e,0,a+o+.03,t,g),S(.09,.3,e,-i*.46,a+o+.16,t,m),S(.09,.3,e,i*.46,a+o+.16,t,m),S(i,.3,.09,0,a+o+.16,-w+.07,m),S(i*.9,.05,.06,0,a+o+.2,t,v)}let E=a+o+.06,D=s*.78;S(i*.82,D,c*.86,0,E+D/2,l,_),S(i*.78,.09,c*.8,0,E+s,l,m);for(let e of[-1,1]){for(let t of[-c*.45,c*.45])S(.075,s,.09,e*i*.4,E+s/2,l+t,m);S(.06,s*.94,.09,e*i*.4,E+s/2,l+(t===`suv`?.15:-.05),g),S(.075,s*1.02,.1,e*i*.38,E+s*.48,l+c*.52,m,.5),S(.075,s*1.02,.1,e*i*.38,E+s*.48,l-c*.52,m,-.42)}S(i*.86,.035,c*.92,0,E+.03,l,v),S(i+.04,.2,.2,0,a+.16,w-.02,g),S(i+.04,.2,.2,0,a+.16,-w+.02,g),S(i*.5,.17,.06,0,a+o*.72,w-.09,g);for(let e=0;e<3;e++)S(i*.46,.022,.07,0,a+o*.72-.05+e*.05,w-.07,v);for(let e of[-1,1])S(.34,.15,.07,e*i*.34,a+o*.72,w-.06,b),S(.38,.14,.07,e*i*.32,a+o*.72,-w+.06,x);S(.42,.12,.035,0,a+.24,w+.07,new yl({color:0xe9e4d4,roughness:.6})),S(.42,.12,.035,0,a+.24,-w-.07,new yl({color:0xe9e4d4,roughness:.6}));for(let e of[-1,1])S(.2,.1,.12,e*(i*.5+.06),E+D*.72,l+c*.34,m);for(let e of[-1,1])for(let t of[l+.15,l-.55])S(.035,.035,.18,e*(i*.5+.012),C+o*.3,t,v);if(e.accent!==void 0)for(let e of[-1,1])S(.02,.07,r*.62,e*(i*.5+.006),C+.08,0,h);if(n.taxi){S(.62,.22,.24,0,E+s+.16,l,new yl({color:0xffd45e,emissive:0xffb347,emissiveIntensity:.9,roughness:.4})),S(.7,.04,.2,0,E+s+.06,l,g);for(let e=0;e<8;e++)for(let t of[-1,1])(e+ +(t>0))%2==0&&S(.022,.12,.32,t*(i*.5+.008),C-.02,-1.6+e*.46,g)}if(n.spoiler){S(i*.9,.05,.26,0,a+o+.22,-w+.32,m);for(let e of[-.65,.65])S(.07,.2,.14,e,a+o+.12,-w+.34,g)}if(n.roofRails)for(let e of[-1,1])S(.05,.05,c*.72,e*i*.32,E+s+.07,l,v);S(.02,.34,.02,0,E+s+.2,l-c*.34,g,-.25);let O=[],ee=[],k=new uc(u,u,.26,16);k.rotateZ(Math.PI/2);let A=new uc(u*.58,u*.58,.275,10);A.rotateZ(Math.PI/2);let j=t===`coupe`?v:new yl({color:0x9aa1a8,metalness:.7,roughness:.35});for(let e of[-1,1])for(let t of[-1,1]){let n=new fi;n.position.set(e*(i/2-.1),u,t*d);let r=new Ss(k,y);r.castShadow=!0;let a=new Ss(A,j),o=new Ss(new K(.285,.06,u*1.02),g),s=new Ss(new K(.285,u*1.02,.06),g);n.add(r,a,o,s),f.add(n),O.push(n),t>0&&ee.push(n)}for(let e of[-1,1])for(let t of[-1,1])S(.06,u*1.25,u*2.5,e*(i/2+.01),u+.04,t*d,g);let M=new id(0xffe8bd,55,36,.48,.55,1.4);M.position.set(0,a+o*.7,w-.2),M.target.position.set(0,.25,w+12),M.visible=!1,f.add(M,M.target);let te=new Ss(new sl(i+.8,r+.6),new is({color:0,transparent:!0,opacity:.32,depthWrite:!1}));return te.rotation.x=-Math.PI/2,te.position.y=.035,f.add(te),f.userData.wheels=O,f.userData.steerWheels=ee,f.userData.bodyGroup=p,f.userData.spot=M,f.userData.blob=te,f}(e,e.type);this.scene.add(n);let r={...e,T:t,mesh:n,pos:new U(e.x,dy(e.x,e.z),e.z),heading:e.heading??0,speed:0,steer:0,wheelSpin:0,home:{x:e.x,z:e.z,heading:e.heading??0},radius:1.18,halfL:t.L/2,halfW:t.W/2+.08};return this._syncMesh(r,0),this.cars.push(r),this.byId[r.id]=r,r}resetAll(){for(let e of this.cars)e.pos.set(e.home.x,dy(e.home.x,e.home.z),e.home.z),e.heading=e.home.heading,e.speed=0,e.steer=0,this._syncMesh(e,0);this.active=null,this._dirtyColliders=!0}serialize(){return this.cars.map(e=>({id:e.id,x:+e.pos.x.toFixed(2),z:+e.pos.z.toFixed(2),heading:+e.heading.toFixed(3)}))}restore(e){if(Array.isArray(e)){for(let t of e){let e=this.byId[t.id];e&&(e.pos.set(t.x,dy(t.x,t.z),t.z),e.heading=t.heading,e.speed=0,e.steer=0,this._syncMesh(e,0))}this._dirtyColliders=!0}}setActive(e){this.active!==e&&(this.active&&(this.active.mesh.userData.spot.visible=!1,this.active.speed=0),this.active=e,e?(e.speed=0,e.steer=0,this.audio.startEngine()):this.audio.stopEngine(),this._dirtyColliders=!0)}nearest(e,t,n=2.6,r=null){let i=null,a=n;for(let n of this.cars){if(n===r)continue;let o=Math.hypot(n.pos.x-e,n.pos.z-t)-1.1;o<a&&(a=o,i=n)}return i}get vehicleColliders(){if(this._dirtyColliders||this._parkedColliders.length!==this.cars.length-+!!this.active){this._dirtyColliders=!1,this._parkedColliders=[];for(let e of this.cars){if(e===this.active)continue;let t=Math.abs(Math.sin(e.heading)),n=Math.abs(Math.cos(e.heading)),r=e.halfW*n+e.halfL*t,i=e.halfW*t+e.halfL*n;this._parkedColliders.push({minX:e.pos.x-r,maxX:e.pos.x+r,minZ:e.pos.z-i,maxZ:e.pos.z+i,minY:e.pos.y,maxY:e.pos.y+1.5,tag:`vehicle`,car:e})}}return this._parkedColliders}update(e,t,n,r){let i=this.active;this._crashCooldown=Math.max(0,this._crashCooldown-e),i&&(this._drive(i,e,t,n),i.mesh.userData.spot.visible=r>.25);for(let t of this.cars){if(t===i)continue;let n=dy(t.pos.x,t.pos.z);Math.abs(t.pos.y-n)>.002&&(t.pos.y=h1(t.pos.y,n,12,e),t.mesh.position.y=t.pos.y)}}_drive(e,t,n,r){let i=e.T,a=!!r.inputFrozen,o=!a&&n.down(`forward`),s=!a&&n.down(`back`),c=!a&&n.down(`handbrake`),l=a?0:+!!n.down(`right`)-!!n.down(`left`);e.speed;let u=e.speed,d=u;if(o&&(u<-.4?u=Math.min(0,u+i.brake*t):u+=i.accel*t*(1-p1(u/i.maxSpeed,0,1)**1.6*.85)),s&&(u>.4?u=Math.max(0,u-i.brake*t):u-=i.accel*.72*t*(1-p1(-u/8.5,0,1)*.85)),!o&&!s){let e=(1.25+.028*u*u)*t;Math.abs(u)<=e?u=0:u-=Math.sign(u)*e}if(c){let e=26*t;Math.abs(u)<=e?u=0:u-=Math.sign(u)*e}e.pos.x>115.4&&(u*=Math.exp(-.9*t)),u=p1(u,-8.5,i.maxSpeed),e.speed=u;let f=l*(.58*(1-.56*Math.min(1,Math.abs(u)/i.maxSpeed)));if(e.steer=h1(e.steer,f,l?7.5:9.5,t),Math.abs(u)>.05){let n=i.wheelBase*2,r=u/n*Math.tan(e.steer);c&&Math.abs(u)>4&&(r*=1.35),e.heading+=r*t}let p=Math.sin(e.heading),m=Math.cos(e.heading);e.pos.x+=p*u*t,e.pos.z+=m*u*t;let h=e.pos.x,g=e.pos.z,_=r2(e.pos,e.radius,r.world.colliders,e.pos.y,1.7);r.vehicleColliders&&r.vehicleColliders.length&&r2(e.pos,e.radius*.95,r.vehicleColliders.filter(t=>t.car!==e),e.pos.y,1.7),e.pos.x=p1(e.pos.x,uy.minX+.6,uy.maxX-.6),e.pos.z=p1(e.pos.z,uy.minZ+.8,uy.maxZ-.8);let v=e.pos.x-h,y=e.pos.z-g,b=Math.hypot(p*u*t,m*u*t),x=Math.hypot(v,y);if(b>1e-4){let t=x/b;if(t<.82||_){let n=Math.abs(u);n>1.2?(e.speed=u*(t<.4?-.16:.35),n>4&&this._crashCooldown<=0&&(r.audio.crash(),r.camera.addShake(Math.min(.5,n*.03)),this._crashCooldown=.5,n>7&&r.onCrash?.(e,n))):e.speed=u*.5,e.steer*=.8}}let S=dy(e.pos.x,e.pos.z);e.pos.y=h1(e.pos.y,S,16,t),x>0&&(r.stats.driveMeters+=x),this.audio.setEngine(Math.min(1,Math.abs(e.speed)/i.maxSpeed)+(o?.06:0),o||s),e.wheelSpin+=e.speed/i.wheelR*t,this._syncMesh(e,t,{throttle:o,brake:s,prevV:d,hand:c})}_syncMesh(e,t,n=null){let{mesh:r}=e,i=r.userData;r.position.copy(e.pos),r.rotation.y=e.heading;for(let t of i.wheels)t.rotation.x=e.wheelSpin;for(let t of i.steerWheels)t.rotation.y=e.steer*.95;let a=i.bodyGroup;if(t>0&&n){let r=(e.speed-n.prevV)/Math.max(t,.001);a.rotation.z=h1(a.rotation.z,-e.steer*Math.min(1,Math.abs(e.speed)/18)*.11,8,t),a.rotation.x=h1(a.rotation.x,p1(-r*.006,-.045,.055),8,t),a.position.y=h1(a.position.y,Math.abs(e.speed)>.2?Math.sin(performance.now()*.012+e.speed)*.004:0,6,t)}else a.rotation.z=0,a.rotation.x=0,a.position.y=0;i.blob.visible=!0}exitSpot(e,t){let n=Math.cos(e.heading)*1.55,r=-Math.sin(e.heading)*1.55,i=e.pos.x+n,a=e.pos.z+r;Math.abs(n)<.01&&Math.abs(r)<.01&&(i=e.pos.x,a=e.pos.z+1.5);let o={x:i,z:a};return r2(o,.5,t,dy(o.x,o.z),1.78),{x:o.x,z:o.z}}},l2={x:-51.55,z:46.85},u2={x:-6.15,z:-1.82},d2={x:-39.2,z:10.5},f2={x:0,z:-72.2},p2={x:0,z:-68.4},m2={x:-24.6,z:-1.8},h2={x:3.2,z:.9};function g2(e,t,n){return e===`home`?{x:ov.x+t,z:ov.z+n}:e===`cafe`?{x:sv.x+t,z:sv.z+n}:{x:t,z:n}}var _2=[{id:`homecoming`,chapter:`CHAPTER 1 · HOMECOMING`,title:`Homecoming`,reward:120,summary:`Return to the Khan family home, look through your father’s things, then check in with Daniel at Khan Motors.`,steps:[{text:`Enter the Khan family home`,mode:`world`,target:()=>({x:l2.x,z:l2.z,label:`Family home`}),prompt:()=>({x:l2.x,z:l2.z,radius:2.5,label:`Enter family home`,use:e=>e.enterInterior(`home`)}),check:e=>e.mode===`home`},{text:`Look at the old family photograph`,mode:`home`,target:()=>({area:`home`,x:-7,z:2.9,label:`Family photograph`}),prompt:e=>e.mode===`home`?{area:`home`,x:-7,z:2.9,radius:1.45,label:`Old family photograph`,use:(e,t)=>e.say([{name:`Aryan`,text:`Dad, Mom, me and Daniel outside Khan Motors. Look how proud he was of that place.`},{name:`Aryan`,text:`Three years gone, and Moreno Holdings still acts like they own him. They don’t own us.`}],()=>t.advance())}:null},{text:`Search your father’s documents`,mode:`home`,target:()=>({area:`home`,x:-6.95,z:-2.3,label:`Father’s documents`}),prompt:e=>e.mode===`home`?{area:`home`,x:-6.95,z:-2.25,radius:1.4,label:`Father’s documents`,use:(e,t)=>e.say([{name:`Aryan`,text:`A loan default notice from Meridian Financial… co-signed by Moreno Holdings.`},{name:`Aryan`,text:`The garage was never failing. Someone squeezed it on purpose. Daniel needs to see this.`}],()=>{e.state.flags.foundDocs=!0,t.advance()})}:null},{text:`Step outside`,mode:`home`,target:()=>({area:`home`,x:.5,z:5,label:`Front door`}),prompt:()=>null,check:e=>e.mode===`world`},{text:`Talk to Daniel at Khan Motors`,mode:`world`,target:()=>({x:d2.x,z:d2.z,label:`Daniel · Khan Motors`}),prompt:()=>({x:d2.x,z:d2.z,radius:2.4,label:`Talk to Daniel`,use:(e,t)=>e.say([{name:`Daniel`,text:`Aryan! Man, look at you. You look like you haven’t slept since the funeral.`},{name:`Aryan`,text:`I found Dad’s paperwork. Moreno Holdings forced the default on Meridian’s loan. The garage was set up.`},{name:`Daniel`,text:`I knew it. The bay’s still open — help me finish three jobs today and we’ll keep the lights on while we dig.`}],()=>t.advance())})}]},{id:`blood_and_oil`,chapter:`CHAPTER 1 · BLOOD & OIL`,title:`Blood & Oil`,reward:250,summary:`Find the three workshop tools inside Khan Motors, then report back to Daniel on the forecourt.`,steps:[{text:`Pick up the torque wrench in Bay 1`,mode:`world`,target:()=>null,toolId:`tool_torque`,targetOf:e=>b2(e,`tool_torque`),prompt:e=>x2(e,`tool_torque`)},{text:`Pick up the diagnostic scanner in Bay 2`,mode:`world`,targetOf:e=>b2(e,`tool_scanner`),prompt:e=>x2(e,`tool_scanner`)},{text:`Pick up the impact driver from the side bench`,mode:`world`,targetOf:e=>b2(e,`tool_driver`),prompt:e=>x2(e,`tool_driver`)},{text:`Return to Daniel`,mode:`world`,target:()=>({x:d2.x,z:d2.z,label:`Daniel`}),prompt:()=>({x:d2.x,z:d2.z,radius:2.4,label:`Talk to Daniel`,use:(e,t)=>e.say([{name:`Daniel`,text:`All three tools and three paying customers. You still have your old man’s hands.`},{name:`Aryan`,text:`That’s a start. But paper debt won’t fix itself — I need to see who’s really behind Moreno’s squeeze.`},{name:`Daniel`,text:`Then take the sedan. Sara’s at Café Nova digging into Meridian’s filings — she’s been asking about you.`}],()=>t.advance())})}]},{id:`the_repo`,chapter:`CHAPTER 1 · THE REPO`,title:`The Repo`,reward:400,summary:`Take the Khan Sedan from the driveway, drive to Nova Park, then meet Sara inside Café Nova.`,steps:[{text:`Get into the Khan Sedan on the driveway`,mode:`world`,targetOf:e=>{let t=e.g.vehicles.byId.khan_sedan;return t?{x:t.pos.x,z:t.pos.z,label:`Khan Sedan`}:null},prompt:()=>null,check:e=>e.inVehicle&&e.carId===`khan_sedan`},{text:`Drive to Nova Park and park near Café Nova`,mode:`world`,target:()=>({x:m2.x,z:m2.z,label:`Café Nova · Nova Park`}),prompt:()=>null,check:e=>e.inVehicle&&e.dist<9.5},{text:`Walk to Café Nova and head inside`,mode:`world`,target:()=>({x:u2.x,z:u2.z,label:`Café Nova`}),prompt:()=>({x:u2.x,z:u2.z,radius:2.4,label:`Enter Café Nova`,use:e=>e.enterInterior(`cafe`)}),check:e=>e.mode===`cafe`},{text:`Talk to Sara inside Café Nova`,mode:`cafe`,target:()=>({area:`cafe`,x:h2.x,z:h2.z,label:`Sara`}),prompt:e=>e.mode===`cafe`?{area:`cafe`,x:h2.x,z:h2.z,radius:2.1,label:`Talk to Sara`,use:(e,t)=>e.say([{name:`Sara`,text:`Aryan Khan. Daniel said you’d come. Sit — no, actually, don’t get comfortable.`},{name:`Sara`,text:`Meridian Financial called in your father’s loan three weeks before he died. The buyer of the debt was a shell owned by Moreno Holdings.`},{name:`Aryan`,text:`So Victor Moreno took the garage without ever signing his name.`},{name:`Sara`,text:`Almost. The original guarantee is filed at Moreno Tower. Get me proof and I can put it on every front page in Nova City.`}],()=>t.advance())}:null}]},{id:`paper_trail`,chapter:`CHAPTER 1 · PAPER TRAIL`,title:`Paper Trail`,reward:600,summary:`Drive downtown to Moreno Tower, photograph the loan guarantee in the lobby, and bring the proof back to Daniel at Khan Motors.`,steps:[{text:`Drive downtown to Moreno Tower`,mode:`any`,target:()=>({x:p2.x,z:p2.z,label:`Moreno Tower · Downtown`}),prompt:()=>null,check:e=>e.dist<9.5},{text:`Photograph the loan guarantee in the lobby`,mode:`world`,target:()=>({x:f2.x,z:f2.z,label:`Moreno Tower lobby`}),prompt:e=>e.mode===`world`?{x:f2.x,z:f2.z,radius:3.1,label:`Photograph Moreno Holdings lobby`,use:(e,t)=>e.say([{name:`Aryan`,text:`Page forty-one. Meridian Financial, loan guarantee, signed by Victor Moreno himself.`},{name:`Aryan`,text:`Wait — that’s the guard. Time to go. Daniel’s going to want to see this.`}],()=>t.advance())}:null},{text:`Bring the proof back to Daniel at Khan Motors`,mode:`world`,target:()=>({x:d2.x,z:d2.z,label:`Daniel · Khan Motors`}),prompt:()=>({x:d2.x,z:d2.z,radius:2.4,label:`Talk to Daniel`,use:(e,t)=>e.say([{name:`Daniel`,text:`That’s his signature. Right there in black and white. We can take the garage back.`},{name:`Aryan`,text:`We take back more than the garage. This is only the first page of Moreno’s ledger.`},{name:`Daniel`,text:`Then welcome home, brother. Nova City hasn’t seen the last of the Khans.`}],()=>t.advance())})}]}],v2={tool_torque:{label:`Torque wrench`,line:`Dad’s torque wrench. The handle’s worn to his grip.`},tool_scanner:{label:`Diagnostic scanner`,line:`Diagnostic scanner — still holds a charge.`},tool_driver:{label:`Impact driver`,line:`Impact driver. Daniel’s going to want this back in the bay.`}};function y2(e,t){return e.g.world.pickups.find(e=>e.id===t)}function b2(e,t){let n=y2(e,t);return n?{x:n.x,z:n.z,label:n.label}:null}function x2(e,t){let n=e.g,r=y2(e,t);return!r||n.collectedPickups.has(t)?null:{x:r.x,z:r.z,radius:1.85,label:`Take ${r.label}`,use:(e,n)=>{e.collectPickup(t)&&(v2[t]&&e.toast(v2[t].line,`info`),n.advance())}}}var S2=class{constructor(e){this.game=e,this.defs=_2,this.index=0,this.stepIndex=0,this.freeRoam=!1,this.onChange=()=>{}}reset(){this.index=0,this.stepIndex=0,this.freeRoam=!1,this.onChange()}serialize(){return{index:this.index,stepIndex:this.stepIndex,freeRoam:this.freeRoam}}restore(e){e&&(this.freeRoam=!!e.freeRoam,this.index=Math.min(this.defs.length-1,Math.max(0,e.index|0)),this.stepIndex=Math.max(0,Math.min(this.defs[this.index]?.steps.length-1,e.stepIndex|0)),this.freeRoam&&(this.index=this.defs.length,this.stepIndex=0),this.onChange())}get mission(){return this.freeRoam?null:this.defs[this.index]}get step(){return this.freeRoam?null:this.mission?.steps[this.stepIndex]}get totalMissions(){return this.defs.length}_ctx(){let e=this.game,t=e.player,n=!!t.inVehicle,r=n?t.inVehicle.pos.x:t.pos.x,i=n?t.inVehicle.pos.z:t.pos.z,a=this.target(),o=a?Math.hypot(a.x-r,a.z-i):1/0;return{g:e,mode:t.mode,inVehicle:n,carId:n?t.inVehicle.id:null,px:r,pz:i,target:a,dist:o,step:this.step}}target(){let e=this.step;if(!e)return null;let t={g:this.game,mode:this.game.player.mode,inVehicle:!!this.game.player.inVehicle,carId:this.game.player.inVehicle?.id??null};return function(e){if(!e)return null;let t=g2(e.area,e.x,e.z);return{...e,...t}}(e.targetOf?e.targetOf(t):e.target?e.target(t):null)}getPrompt(){let e=this.step;if(!e?.prompt)return null;let t={g:this.game,mode:this.game.player.mode,inVehicle:!!this.game.player.inVehicle,carId:this.game.player.inVehicle?.id??null},n=e.prompt(t);if(!n||n.area&&n.area!==t.mode)return null;let r=g2(n.area,n.x,n.z);return{...n,x:r.x,z:r.z,area:n.area,mission:!0,use:(e=this.game)=>n.use(e??this.game,this)}}update(e){if(!this.freeRoam)for(let e=0;e<4;e++){let e=this.step;if(!e)return;let t=this._ctx();if(!e.check||!(e.check(t,this)&&this.advance(!0)))return}}advance(e=!1){if(this.freeRoam)return!1;let t=this.mission;return this.stepIndex++,this.stepIndex>=t.steps.length?this._complete(t):(e||this.game.audio.ui(),this.onChange(),e||this.game.save()),!0}_complete(e){let t=this.game,n=e.reward;t.state.money+=n,t.stats.missionsDone+=1,t.audio.cash(),t.audio.mission(),t.flashMoney();let r=e.chapter;if(this.index++,this.stepIndex=0,this.index>=this.defs.length)this.freeRoam=!0,t.showBanner(`CHAPTER ONE COMPLETE`,`The Underworld`,`${e.title} passed  ·  +$${n}  ·  Free roam unlocked`,`chapter`,4600),t.toast(`Free roam unlocked — explore Nova City at your own pace`,`good`,4200),t.onStoryComplete();else{let i=this.defs[this.index];t.showBanner(`MISSION PASSED`,e.title,`+$${n}  ·  Next: ${i.title}`,`passed`,3400),t.toast(`New mission: ${i.title}`,`info`,3600),i.chapter!==r&&setTimeout(()=>{t.paused||t.toast(i.chapter,`info`,3200)},1200)}this.onChange(),t.save()}},C2={Daniel:[{name:`Daniel`,text:`Garage is humming again. Keep your eyes open down by Moreno Tower, yeah?`},{name:`Daniel`,text:`If you get into trouble, just run. I’m a mechanic, not a lawyer.`}],Sara:[{name:`Sara`,text:`I’m still cross-checking the Meridian filings. Coffee’s fresh if you need a minute.`},{name:`Sara`,text:`Victor Moreno doesn’t leave fingerprints. That’s exactly why we keep copies.`}]},w2={tower:`#465a70`,warehouse:`#5a564f`,factory:`#5d534b`,garage:`#a8652b`,park:`#356b45`,mall:`#6e4568`,market:`#6d5f3d`,heroHomes:`#6d5a47`,heroHomes2:`#6d5a47`,rowhouses:`#62513f`,university:`#56657a`,beachVilla:`#7b6c55`,marina:`#5f6b76`,yachtClub:`#7b6c55`},T2=`#242b35`,E2=`#3c4654`,e4=115.3;function t4(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function n4(e,t,n,r,i={}){let a=i.detail!==!1;e.fillStyle=`#0f2a3a`,e.fillRect(-1e3,-1e3,3e3,3e3),e.fillStyle=`#b7a374`,e.fillRect(t(121.3),n(-115.3),(131.4-121.3)*r,e4*2*r),e.fillStyle=`#525b66`,e.fillRect(t(115.3),n(-115.3),(121.5-115.3)*r,e4*2*r),e.fillStyle=`#1b222c`,e.fillRect(t(-115.3),n(-115.3),e4*2*r,e4*2*r),e.fillStyle=T2;for(let i of av)Math.abs(i)>112||(e.fillRect(t(i-5.2),n(-115.3),10.4*r,e4*2*r),e.fillRect(t(-115.3),n(i-5.2),e4*2*r,10.4*r));e.strokeStyle=`rgba(255,205,120,0.22)`,e.lineWidth=Math.max(1,.35*r);for(let r of av)Math.abs(r)>112||(e.beginPath(),e.moveTo(t(r),n(-115.3)),e.lineTo(t(r),n(e4)),e.stroke(),e.beginPath(),e.moveTo(t(-115.3),n(r)),e.lineTo(t(e4),n(r)),e.stroke());for(let i=0;i<5;i++)for(let o=0;o<5;o++){let s=iv[o],c=iv[i],l=mv[i*5+o],u=t(s-17),d=n(c-17),f=34*r,p=34*r;if(e.fillStyle=l.type===`park`?`#2f6a42`:E2,t4(e,u,d,f,p,2.2*r),e.fill(),l.type!==`park`&&a){e.fillStyle=w2[l.type]||`#4a5564`;let i=l.type===`heroHomes`||l.type===`heroHomes2`||l.type===`rowhouses`?4.5:6;t4(e,t(s-17+i),n(c-17+i),(34-i*2)*r,(34-i*2)*r,1.4*r),e.fill()}l.type===`park`&&(e.fillStyle=`#4c8f5d`,e.beginPath(),e.arc(t(s+.6),n(c+4.6),4.6*r,0,Math.PI*2),e.fill(),e.fillStyle=`#2f5d8a`,e.beginPath(),e.arc(t(s+.6),n(c+4.6),2.2*r,0,Math.PI*2),e.fill(),e.fillStyle=`#8c6849`,e.fillRect(t(s-13.7),n(c-5.4),6.4*r,7.4*r))}e.fillStyle=`#7d6a52`,e.fillRect(t(131.3),n(48.2),21*r,5.6*r),e.strokeStyle=`rgba(160,220,240,0.45)`,e.lineWidth=Math.max(1,.6*r),e.beginPath(),e.moveTo(t(131.3),n(-115.3)),e.lineTo(t(131.3),n(e4)),e.stroke()}function r4(e,t,n,r,i,a=`rgba(0,0,0,0.6)`,o=null){e.save(),o&&(e.shadowColor=o,e.shadowBlur=r*2.4),e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r,n),e.lineTo(t,n+r),e.lineTo(t-r,n),e.closePath(),e.fillStyle=i,e.fill(),e.shadowBlur=0,e.lineWidth=Math.max(1.5,r*.22),e.strokeStyle=a,e.stroke(),e.restore()}function i4(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r),e.shadowColor=`rgba(0,0,0,0.7)`,e.shadowBlur=6,e.beginPath(),e.moveTo(0,-i),e.lineTo(i*.72,i*.82),e.lineTo(0,i*.42),e.lineTo(-i*.72,i*.82),e.closePath(),e.fillStyle=`#ffffff`,e.fill(),e.shadowBlur=0,e.lineWidth=Math.max(1.5,i*.18),e.strokeStyle=`#0d141d`,e.stroke(),e.restore()}function a4(e){return e.missions.target()}function o4(e){let t=e.player;return t.inVehicle?{x:t.inVehicle.pos.x,z:t.inVehicle.pos.z,yaw:t.inVehicle.heading}:{x:t.pos.x,z:t.pos.z,yaw:t.yaw}}function s4(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height;n.clearRect(0,0,r,i);let a=n.createLinearGradient(0,0,r,i);a.addColorStop(0,`#0d1722`),a.addColorStop(1,`#080d14`),n.fillStyle=a,n.fillRect(0,0,r,i);let o=Math.min((r-40)/260,(i-40)/238),s=(r-260*o)/2,c=(i-238*o)/2,l=e=>s+(e- -121)*o,u=e=>c+(e- -119)*o;n.save(),t4(n,2,2,r-4,i-4,16),n.clip(),n.fillStyle=`#0f2a3a`,n.fillRect(0,0,r,i),n4(n,l,u,o,{detail:!0});for(let e=0;e<5;e++)for(let t=0;t<5;t++){let r=iv[t],i=iv[e];mv[e*5+t].type!==`park`&&(n.fillStyle=`rgba(10,14,20,0.22)`,t4(n,l(r-11),u(i-11),22*o,22*o,2*o),n.fill())}n.fillStyle=`rgba(230,240,250,0.55)`,n.font=`600 ${Math.max(11,.55*o*8)}px "Barlow Condensed", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`rgba(160,215,240,0.75)`,n.save(),n.translate(l(131.2),u(-62)),n.rotate(-Math.PI/2),n.fillText(`NOVA BEACH · OCEAN`,0,0),n.restore();let d=[[`DOWNTOWN`,0,-102],[`CIVIC CENTER`,0,-58],[`MIDTOWN`,22,-2],[`RESIDENTIAL`,-44,58],[`HARBOR DISTRICT`,-40,102],[`MARINA`,70,58]];n.font=`600 ${.9*o*4.4}px "Barlow Condensed", sans-serif`,n.fillStyle=`rgba(190,205,220,0.35)`;for(let[e,t,r]of d)n.fillText(e,l(t),u(r));let f=[[fv.HOME,`KHAN HOME`,`#d9f7c9`],[fv.GARAGE,`KHAN MOTORS`,`#ffcf85`],[fv.CAFE,`CAFÉ NOVA`,`#bfe9ff`],[fv.PARK,`NOVA PARK`,`#c7f0cf`],[fv.MORENO_TOWER,`MORENO TOWER`,`#ffd9a0`],[fv.POLICE_HQ,`NCPD HQ`,`#bcd4ff`],[fv.HOSPITAL,`NOVA GENERAL`,`#ffc0bd`],[fv.BEACH,`NOVA BEACH`,`#ffe2b0`],[fv.GALLERIA,`GALLERIA`,`#ffc0ee`],[fv.UNIVERSITY,`UNIVERSITY`,`#d7e2f2`]];n.font=`700 ${1.15*o*3.4}px "Barlow Condensed", sans-serif`;for(let[e,t,r]of f){let i=l(e.x),a=u(e.z)-24;n.fillStyle=`rgba(6,10,15,0.62)`;let o=n.measureText(t).width+14;t4(n,i-o/2,a-12,o,24,6),n.fill(),n.fillStyle=r,n.fillText(t,i,a)}let p=(e,t,r)=>{n.save(),n.shadowColor=t,n.shadowBlur=12,n.fillStyle=t,n.beginPath(),n.arc(l(e.x),u(e.z),r,0,Math.PI*2),n.fill(),n.restore(),n.lineWidth=2.5,n.strokeStyle=`rgba(4,8,12,0.85)`,n.beginPath(),n.arc(l(e.x),u(e.z),r,0,Math.PI*2),n.stroke()};p(fv.HOME,`#58d68d`,7),p(fv.GARAGE,`#58d68d`,7),p(fv.DANIEL,`#67d8ff`,6),p(fv.CAFE,`#67d8ff`,6),p(fv.MERIDIAN_FIN,`#67d8ff`,5);for(let e of t.vehicles.cars)n.save(),n.translate(l(e.pos.x),u(e.pos.z)),n.rotate(-e.heading),n.fillStyle=e.owned?`#ffd38a`:`#f2f6f9`,n.strokeStyle=`rgba(6,10,15,0.85)`,n.lineWidth=2.5,t4(n,-6,-10,12,20,4),n.fill(),n.stroke(),n.restore();let m=a4(t);if(m){let e=l(m.x),t=u(m.z),r=performance.now()%1600/1600;n.strokeStyle=`rgba(255,179,71,${.7*(1-r)})`,n.lineWidth=3,n.beginPath(),n.arc(e,t,14+r*26,0,Math.PI*2),n.stroke(),r4(n,e,t,13,`#ffb347`,`rgba(30,18,4,0.9)`,`rgba(255,179,71,0.95)`)}if(t.player.mode===`world`){let e=o4(t);i4(n,l(e.x),u(e.z),Math.PI-e.yaw,14)}else n.fillStyle=`#fff`,n.font=`700 26px "Barlow Condensed", sans-serif`,n.fillText(`INSIDE · `+(t.player.mode===`home`?`KHAN FAMILY HOME`:`CAFÉ NOVA`),r/2,i-44);n.restore()}var Z=e=>document.getElementById(e),c4=`rcc-underworld-save-v1`,l4=`rcc-underworld-prefs-v1`,u4={x:-51.55,z:46.85},d4={x:-6.15,z:-1.82},f4={x:-39.2,z:10.5},p4={x:3.2,z:.9},m4=[`Tip: Sprint with Shift. On touch, tap the sprint button to toggle it.`,`Tip: Knock on the blue door of the Khan family home to head inside.`,`Tip: You can drive almost any car in Nova City — look for the white markers on your map.`,`Tip: Café Nova restores your energy. The counter is at the back of the room.`,`Tip: Open the phone with Tab or Esc to check the city map, story log and settings.`,`Tip: Dusk is the best time to see the city lights come on along the promenade.`];function h4(e){try{let t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function g4(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}var _4=h4(l4)||{},v4={quality:_4.quality||null,volume:typeof _4.volume==`number`?_4.volume:.7,radioVolume:typeof _4.radioVolume==`number`?_4.radioVolume:.7,sens:typeof _4.sens==`number`?_4.sens:1,invertY:!!_4.invertY,muted:!!_4.muted};function y4(){g4(l4,v4)}function b4(){return{money:40,health:100,stamina:100,hour:16.95,quality:`high`,sens:1,invertY:!1,volume:.7,radioVolume:.7,flags:{}}}function x4(){return{walkMeters:0,runMeters:0,driveMeters:0,missionsDone:0,carsStolen:0,playTime:0}}function S4(){return x4()}function C4(e){return Math.max(0,Math.floor(e)).toLocaleString(`en-US`)}function w4(e){let t=Math.floor(e)%24,n=Math.floor((e-Math.floor(e))*60);return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`}function T4(e){return e>=1e3?(e/1e3).toFixed(2)+` km`:Math.round(e)+` m`}var E4=(e,t,n,r)=>Math.hypot(e-n,t-r),e3=new f1(Z(`game`)),t3=new e0(e3.scene),n3=new r0;n3.attach();var r3=new i0,i3=function(){let e={};e.asphalt=Y(`asphalt`,{map:J.asphalt(),bumpMap:J.asphaltBump(),bumpScale:.09,roughness:.93},7),e.asphalt.userData.baseRoughness=.93,e.asphaltWet=Y(`asphaltWet`,{map:J.asphalt(),bumpMap:J.asphaltBump(),bumpScale:.06,roughness:.38,color:0xb9c2cc},7),e.sidewalk=Y(`sidewalk`,{map:J.sidewalk(),bumpMap:J.sidewalkBump(),bumpScale:.05,roughness:.9},3.2),e.sidewalkBase=Y(`sidewalkBase`,{map:J.sidewalk(),bumpMap:J.sidewalkBump(),bumpScale:.05,roughness:.92},3.2),e.paving=Y(`paving`,{map:J.paving(),roughness:.86},3.2),e.pavingDark=Y(`pavingDark`,{map:J.paving(),color:0x9a958c,roughness:.88},3.2),e.concrete=Y(`concrete`,{map:J.concrete(),bumpMap:J.concreteBump(),bumpScale:.03,roughness:.9,color:0xc4c0b8},2.6),e.concreteDark=Y(`concreteDark`,{map:J.concrete(),roughness:.9,color:7828590},2.6),e.concreteLight=Y(`concreteLight`,{map:J.concrete(),roughness:.88,color:0xe4e1d8},2.6),e.curb=Y(`curb`,{map:J.concrete(),roughness:.9,color:0xb9b5ac},1.2),e.grass=Y(`grass`,{map:J.grass(),bumpMap:J.grassBump(),bumpScale:.06,roughness:.96},4),e.grassDry=Y(`grassDry`,{map:J.grass(),color:0xd7c98f,roughness:.98},4),e.sand=Y(`sand`,{map:J.sand(),bumpMap:J.sandBump(),bumpScale:.05,roughness:.96},3),e.soil=Y(`soil`,{color:4864555,roughness:1},0),e.mulch=Y(`mulch`,{map:J.sand(),color:5915957,roughness:1},1.2),e.metalPanel=Y(`metalPanel`,{map:J.metalPanel(),roughness:.56,metalness:.42},2.6),e.metalPanelBlue=Y(`metalPanelBlue`,{map:J.metalPanel(),color:7181224,roughness:.58,metalness:.38},2.6),e.metalPanelRust=Y(`metalPanelRust`,{map:J.metalPanel(),color:0xa9795a,roughness:.82,metalness:.25},2.6),e.containerRed=Y(`containerRed`,{map:J.metalPanel(),color:0xb24937,roughness:.72,metalness:.28},2.6),e.containerBlue=Y(`containerBlue`,{map:J.metalPanel(),color:4155779,roughness:.72,metalness:.28},2.6),e.containerGreen=Y(`containerGreen`,{map:J.metalPanel(),color:5404252,roughness:.72,metalness:.28},2.6),e.containerOchre=Y(`containerOchre`,{map:J.metalPanel(),color:0xb88a45,roughness:.72,metalness:.28},2.6),e.paintWhite=Y(`paintWhite`,{color:0xd9d6cc,roughness:.86},0),e.paintYellow=Y(`paintYellow`,{color:0xd2aa3c,roughness:.86},0),e.paintFaded=Y(`paintFaded`,{color:0xa8a69f,roughness:.9,transparent:!0,opacity:.72},0),e.roadPatch=Y(`roadPatch`,{color:1908514,roughness:.96},0),e.manhole=Y(`manhole`,{color:2369066,roughness:.7,metalness:.55},0),e.brick=Y(`brick`,{map:J.brick(),bumpMap:J.brickBump(),bumpScale:.05,roughness:.94},1.7),e.brickFaded=Y(`brickFaded`,{map:J.brick(),bumpMap:J.brickBump(),bumpScale:.05,roughness:.95,color:0xd6c5b5},1.7),e.brickDark=Y(`brickDark`,{map:J.brick(),bumpMap:J.brickBump(),bumpScale:.05,roughness:.95,color:9336424},1.7);let t=()=>({map:J.plaster(),bumpMap:J.plasterBump(),bumpScale:.025,roughness:.92});return e.plasterCream=Y(`plasterCream`,{...t(),color:0xead6b4},2.8),e.plasterWhite=Y(`plasterWhite`,{...t(),color:0xf1eee5},2.8),e.plasterYellow=Y(`plasterYellow`,{...t(),color:0xe4bf72},2.8),e.plasterBlue=Y(`plasterBlue`,{...t(),color:9349552},2.8),e.plasterBlueGrey=Y(`plasterBlueGrey`,{...t(),color:0x9aabb2},2.8),e.plasterPink=Y(`plasterPink`,{...t(),color:0xd4a294},2.8),e.plasterGrey=Y(`plasterGrey`,{...t(),color:0xb9b9b3},2.8),e.plasterMint=Y(`plasterMint`,{...t(),color:0x9fb9a4},2.8),e.plasterAbandoned=Y(`plasterAbandoned`,{...t(),color:0xb7aa93,roughness:.97},2.8),e.plasterOchre=Y(`plasterOchre`,{...t(),color:0xd9a366},2.8),e.plasterCharcoal=Y(`plasterCharcoal`,{...t(),color:4606544},2.8),e.garageWall=Y(`garageWall`,{...t(),color:0xcfc6b3,roughness:.95},2.4),e.garageBrick=Y(`garageBrick`,{map:J.brick(),bumpMap:J.brickBump(),bumpScale:.04,color:0xcbb9a4,roughness:.95},1.8),e.interiorWall=Y(`interiorWall`,{color:0xe7e0d2,roughness:.95},0),e.interiorWallWarm=Y(`interiorWallWarm`,{color:0xd9c8ad,roughness:.95},0),e.interiorWallAccent=Y(`interiorWallAccent`,{color:6387311,roughness:.93},0),e.ceiling=Y(`ceiling`,{color:0xf0ece3,roughness:.96},0),e.interiorTileFloor=Y(`interiorTileFloor`,{map:J.interiorTile(),roughness:.72},1.8),e.kitchenFloor=Y(`kitchenFloor`,{map:J.kitchenTile(),roughness:.76},1.8),e.bathFloor=Y(`bathFloor`,{map:J.bathTile(),roughness:.62},1.6),e.bathWall=Y(`bathWall`,{map:J.bathTile(),roughness:.6},1.5),e.bathTile=Y(`bathTile`,{map:J.bathTile(),color:0x9fc6d4,roughness:.35},1.4),e.poolWater=b0(`poolWater`,{color:1940661,roughness:.07,metalness:.2,clearcoat:1,envMapIntensity:1.5,transparent:!0,opacity:.86},0),e.planter=Y(`planter`,{map:J.concrete(),color:0xcfc7b8,roughness:.85},1.2),e.kitchenBacksplash=Y(`kitchenBacksplash`,{map:J.kitchenTile(),roughness:.55},1.2),e.floorWood=Y(`floorWood`,{map:J.woodLight(),roughness:.68},2),e.floorWoodDark=Y(`floorWoodDark`,{map:J.wood(),roughness:.7},2),e.roofTerra=Y(`roofTerra`,{map:J.roofTerracotta(),roughness:.9},2.2),e.roofSlate=Y(`roofSlate`,{map:J.roofSlate(),roughness:.82},2.2),e.roofTin=Y(`roofTin`,{map:J.roofTin(),roughness:.72,metalness:.35},2.2),e.roofFlat=Y(`roofFlat`,{map:J.roofFlat(),roughness:.92},4),e.flatRoofGravel=Y(`flatRoofGravel`,{color:6974316,roughness:.98},0),e.trimWhite=Y(`trimWhite`,{color:0xe9e5da,roughness:.8},0),e.trimCream=Y(`trimCream`,{color:0xd8cfbb,roughness:.82},0),e.trimDark=Y(`trimDark`,{color:3026739,roughness:.6,metalness:.35},0),e.wood=Y(`wood`,{map:J.wood(),roughness:.76},1.6),e.woodDark=Y(`woodDark`,{map:J.woodDark(),roughness:.74},1.6),e.woodLight=Y(`woodLight`,{map:J.woodLight(),roughness:.7},1.6),e.doorRed=Y(`doorRed`,{color:8006946,roughness:.62},0),e.doorGreen=Y(`doorGreen`,{color:2902586,roughness:.64},0),e.doorBlue=Y(`doorBlue`,{color:2377051,roughness:.62},0),e.doorBrown=Y(`doorBrown`,{map:J.woodDark(),color:0x9a6d52,roughness:.68},1.6),e.gateTeal=Y(`gateTeal`,{color:2051410,roughness:.55,metalness:.4},0),e.gateBlack=Y(`gateBlack`,{color:1579292,roughness:.5,metalness:.55},0),e.gateRust=Y(`gateRust`,{color:6176818,roughness:.8,metalness:.3},0),e.dirtyWhite=Y(`dirtyWhite`,{color:0xd4cfc2,roughness:.9},0),e.boardWood=Y(`boardWood`,{map:J.wood(),color:0xa58c6e,roughness:.92},1.4),e.metalDark=Y(`metalDark`,{color:2435117,roughness:.42,metalness:.8},0),e.metal=Y(`metal`,{color:9146776,roughness:.38,metalness:.85},0),e.steel=Y(`steel`,{color:0xb6bcc2,roughness:.3,metalness:.92},0),e.chrome=Y(`chrome`,{color:0xd7dce0,roughness:.08,metalness:1},0),e.brass=Y(`brass`,{color:0xc29a4a,roughness:.25,metalness:.95},0),e.copper=Y(`copper`,{color:0x9a5d3c,roughness:.4,metalness:.85},0),e.rust=Y(`rust`,{color:7290150,roughness:.9,metalness:.25},0),e.whiteMetal=Y(`whiteMetal`,{color:0xdadbd8,roughness:.5,metalness:.25},0),e.redMetal=Y(`redMetal`,{color:0xa32e25,roughness:.48,metalness:.35},0),e.blueMetal=Y(`blueMetal`,{color:2576751,roughness:.48,metalness:.35},0),e.yellowMetal=Y(`yellowMetal`,{color:0xd3a42f,roughness:.5,metalness:.3},0),e.gunMetal=Y(`gunMetal`,{color:1842722,roughness:.32,metalness:.85},0),e.glassDark=b0(`glassDark`,{color:1254448,roughness:.08,metalness:.72,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.55},0),e.glassBlue=b0(`glassBlue`,{color:3036008,roughness:.06,metalness:.78,clearcoat:1,envMapIntensity:1.7},0),e.glassWarm=Y(`glassWarm`,{color:3878689,emissive:0xffb75e,emissiveIntensity:0,roughness:.18,metalness:.35},0,{nightIntensity:1.7,dayIntensity:.02,window:!0}),e.glassCool=Y(`glassCool`,{color:2042934,emissive:0xbfdcff,emissiveIntensity:0,roughness:.15,metalness:.4},0,{nightIntensity:1.1,dayIntensity:0,window:!0}),e.shopGlow=Y(`shopGlow`,{color:2959908,emissive:0xffc477,emissiveIntensity:.25,roughness:.25,metalness:.3},0,{nightIntensity:2.2,dayIntensity:.25,window:!0}),e.shopGlowCool=Y(`shopGlowCool`,{color:2109496,emissive:0xa9e2ff,emissiveIntensity:.2,roughness:.25,metalness:.3},0,{nightIntensity:1.9,dayIntensity:.2,window:!0}),e.carGlass=b0(`carGlass`,{color:858144,roughness:.04,metalness:.65,clearcoat:1,transparent:!0,opacity:.62,envMapIntensity:1.9},0),e.showerGlass=b0(`showerGlass`,{color:0xbfe0e8,roughness:.05,metalness:.1,transparent:!0,opacity:.26,clearcoat:1,side:2},0),e.bulbWarm=Y(`bulbWarm`,{color:0xfff1cf,emissive:0xffc677,emissiveIntensity:.4,roughness:.4},0,{nightIntensity:3.2,dayIntensity:.4,local:!0}),e.bulbWhite=Y(`bulbWhite`,{color:0xf5f7ff,emissive:0xe4eeff,emissiveIntensity:.3,roughness:.4},0,{nightIntensity:2.6,dayIntensity:.25,local:!0}),e.bulbNeon=Y(`bulbNeon`,{color:0xff5fd2,emissive:0xff39c6,emissiveIntensity:1.6,roughness:.4},0,{nightIntensity:2.8,dayIntensity:1.2}),e.neonCyan=Y(`neonCyan`,{color:8057855,emissive:2480639,emissiveIntensity:1.3,roughness:.4},0,{nightIntensity:2.6,dayIntensity:.9}),e.neonAmber=Y(`neonAmber`,{color:0xffc66e,emissive:0xff9e2e,emissiveIntensity:1.4,roughness:.4},0,{nightIntensity:2.8,dayIntensity:1}),e.lampRed=Y(`lampRed`,{color:0xff4038,emissive:0xff2018,emissiveIntensity:1.8,roughness:.4},0),e.lampGreen=Y(`lampGreen`,{color:5832602,emissive:2088298,emissiveIntensity:1.8,roughness:.4},0),e.lampAmber=Y(`lampAmber`,{color:0xffc857,emissive:0xffa11f,emissiveIntensity:1.8,roughness:.4},0),e.lampOff=Y(`lampOff`,{color:2763565,roughness:.5,metalness:.3},0),e.headlight=Y(`headlight`,{color:0xfff4d8,emissive:0xffe6ad,emissiveIntensity:2.6,roughness:.2},0,{noShadow:!0}),e.taillight=Y(`taillight`,{color:0xff3b2e,emissive:0xff2218,emissiveIntensity:2,roughness:.25},0,{noShadow:!0}),e.torch=Y(`torch`,{color:0xffb347,emissive:0xff991f,emissiveIntensity:2.3,roughness:.6},0,{noShadow:!0}),e.trunk=Y(`trunk`,{map:J.woodDark(),color:9402208,roughness:.96},1.2),e.trunkPale=Y(`trunkPale`,{map:J.woodDark(),color:0xbfa98a,roughness:.96},1.2),e.leaf1=Y(`leaf1`,{color:3497770,roughness:.92,flatShading:!0},0),e.leaf2=Y(`leaf2`,{color:4946486,roughness:.92,flatShading:!0},0),e.leaf3=Y(`leaf3`,{color:6524223,roughness:.9,flatShading:!0},0),e.leaf4=Y(`leaf4`,{color:8232527,roughness:.9,flatShading:!0},0),e.leafAutumn=Y(`leafAutumn`,{color:0xb27a35,roughness:.92,flatShading:!0},0),e.leafDry=Y(`leafDry`,{color:9074752,roughness:.95,flatShading:!0},0),e.palmLeaf=Y(`palmLeaf`,{color:4947002,roughness:.86,side:2,flatShading:!0},0),e.palmTrunk=Y(`palmTrunk`,{map:J.woodDark(),color:0xc4a982,roughness:.95},.9),e.bush=Y(`bush`,{color:4155953,roughness:.95,flatShading:!0},0),e.bushFlower=Y(`bushFlower`,{color:7228802,roughness:.92,flatShading:!0},0),e.flowerRed=Y(`flowerRed`,{color:0xc63a3a,roughness:.8},0),e.flowerYellow=Y(`flowerYellow`,{color:0xe7c447,roughness:.8},0),e.flowerWhite=Y(`flowerWhite`,{color:0xf1ece1,roughness:.8},0),e.flowerPink=Y(`flowerPink`,{color:0xdb7ea2,roughness:.8},0),e.rock=Y(`rock`,{color:7565419,roughness:.98,flatShading:!0},0),e.rockDark=Y(`rockDark`,{color:5131079,roughness:.98,flatShading:!0},0),e.mountain=Y(`mountain`,{color:5202268,roughness:1,flatShading:!0},0),e.mountainFar=Y(`mountainFar`,{color:6979454,roughness:1,flatShading:!0},0),e.rubber=Y(`rubber`,{color:1118740,roughness:.92},0),e.tire=Y(`tire`,{color:1316119,roughness:.88},0),e.plasticDark=Y(`plasticDark`,{color:1776928,roughness:.68},0),e.plasticGreen=Y(`plasticGreen`,{color:2841157,roughness:.68},0),e.paper=Y(`paper`,{color:0xe9e3d4,roughness:.9},0),e.cardboard=Y(`cardboard`,{color:0xa9865f,roughness:.95},0),e.awningRed=Y(`awningRed`,{color:9318186,roughness:.88,side:2},0),e.awningGreen=Y(`awningGreen`,{color:3038538,roughness:.88,side:2},0),e.awningCream=Y(`awningCream`,{color:0xd8c8a6,roughness:.88,side:2},0),e.cone=Y(`cone`,{color:0xe26027,roughness:.7},0),e.fenceChain=Y(`fenceChain`,{color:6121068,roughness:.6,metalness:.5,transparent:!0,opacity:.48,side:2},0),e.fabricBeige=Y(`fabricBeige`,{map:J.fabric(),color:0xc2ae93,roughness:.96},1.2),e.fabricTeal=Y(`fabricTeal`,{map:J.fabric(),color:4220781,roughness:.96},1.2),e.fabricMustard=Y(`fabricMustard`,{map:J.fabric(),color:0xc1903e,roughness:.96},1.2),e.fabricMaroon=Y(`fabricMaroon`,{map:J.fabric(),color:7549749,roughness:.96},1.2),e.fabricNavy=Y(`fabricNavy`,{map:J.fabric(),color:2965086,roughness:.96},1.2),e.fabricCream=Y(`fabricCream`,{map:J.fabric(),color:0xd8cdb8,roughness:.96},1.2),e.fabricGrey=Y(`fabricGrey`,{map:J.fabric(),color:8159364,roughness:.96},1.2),e.bedSheet=Y(`bedSheet`,{map:J.fabric(),color:0xd9d2c4,roughness:.97},1.4),e.bedBlanket=Y(`bedBlanket`,{map:J.fabric(),color:4216430,roughness:.97},1.4),e.pillow=Y(`pillow`,{map:J.fabric(),color:0xf0e9dc,roughness:.98},1.2),e.towel=Y(`towel`,{map:J.fabric(),color:0xc8745b,roughness:.98},1),e.rug=Y(`rug`,{map:J.rug(),roughness:.98},0),e.fridgeWhite=Y(`fridgeWhite`,{color:0xd9dbd8,roughness:.32,metalness:.35},0),e.cabinet=Y(`cabinet`,{color:9136715,roughness:.62},0),e.cabinetSage=Y(`cabinetSage`,{color:7307888,roughness:.64},0),e.counterTop=Y(`counterTop`,{color:3091755,roughness:.3,metalness:.1},0),e.counterTopLight=Y(`counterTopLight`,{color:0xcfc8b8,roughness:.38},0),e.ceramic=Y(`ceramic`,{color:0xf1efe8,roughness:.2,metalness:0},0),e.ceramicBlue=Y(`ceramicBlue`,{color:5078678,roughness:.24},0),e.tvBlack=Y(`tvBlack`,{color:658447,roughness:.12,metalness:.6},0),e.tvScreen=Y(`tvScreen`,{color:726304,emissive:3108510,emissiveIntensity:.25,roughness:.15,metalness:.4},0,{nightIntensity:.75,dayIntensity:.25,local:!0}),e.goldFrame=Y(`goldFrame`,{color:0x9a7a3c,roughness:.4,metalness:.7},0),e.mirror=b0(`mirror`,{color:0xaebcc4,roughness:.03,metalness:1,envMapIntensity:1.8},0),e.plantPot=Y(`plantPot`,{color:9198147,roughness:.85},0),e.plantPotWhite=Y(`plantPotWhite`,{color:0xd9d4c9,roughness:.7},0),e.chalkboard=Y(`chalkboard`,{color:1844515,roughness:.9},0),e.coffeeMachine=Y(`coffeeMachine`,{color:9080466,roughness:.25,metalness:.8},0),e}(),Q=b4(),a3=S4(),o3=new Set,$,s3,c3,l3,u3,d3=`boot`,f3=!1,p3=!1,m3=`map`,h3=!1,g3=!1,_3=0,v3=0,y3=null,b3=[],x3=performance.now()/1e3,S3=0,C3=0,w3=0,T3=null,E3=null,e6=[],t6=0,n6=null,r6={state:Q,stats:a3,audio:r3,input:n3,fx:{landPuff(){}},world:null,interiors:null,player:null,camera:null,vehicles:null,missions:null,vehicleColliders:[],collectedPickups:o3,paused:!1,inputFrozen:!1,say:u6,save:()=>S6(!1),collectPickup:function(e){let t=r6.world?.pickups.find(t=>t.id===e);return!t||o3.has(e)?!1:(o3.add(e),Q.money+=t.reward,r3.pickup(),r6.flashMoney(),c6(`${t.label} collected  ·  +$${t.reward}`,`good`),lb(!0),S6(!1),!0)},enterInterior:m6,exitInterior:h6,onCrash:(e,t)=>{t>11&&c6(`Careful — that’s Khan family paint!`,`bad`)},flashMoney:()=>{let e=document.querySelector(`.money-chip`);e&&(e.classList.remove(`flash`),e.offsetWidth,e.classList.add(`flash`))},showBanner:l6,toast:c6,onStoryComplete(){}};function i6(e,t){let n=Math.round(p1(t,0,1)*100);Z(`loading-text`).textContent=e,Z(`loading-pct`).textContent=n+`%`,Z(`loading-fill`).style.width=n+`%`}function a6(){return v4.quality?v4.quality:n3.touchMode?`low`:`high`}function o6(e,t=!0){v4.quality=e,Q.quality=e,e3.setQuality(e),t3&&(t3.setQuality(e),e3.renderer&&(e3.renderer.shadowMap.enabled=e!==`low`,e3.renderer.shadowMap.needsUpdate=!0));let n=Z(`title-quality`);n&&(n.value=e),document.querySelectorAll(`#set-quality button`).forEach(t=>t.classList.toggle(`active`,t.dataset.v===e)),t&&y4()}function s6(){$=new i2(e3.scene),r6.player=$,s3=new a2(e3.camera,n3),r6.camera=s3,c3=new c2(e3.scene,r3),r6.vehicles=c3,u3=new S2(r6),r6.missions=u3,u3.onChange=cb,b3=[];let e=(e,t,n,r,i,a)=>{let o=Cy(t,{name:e});o.group.position.set(n,r,i),o.group.rotation.y=a,e3.scene.add(o.group);let s={name:e,rig:o,group:o.group,baseYaw:a};return b3.push(s),s};e(`Daniel`,Sy.daniel,f4.x,dy(f4.x,f4.z),f4.z,.1),e(`Sara`,Sy.sara,sv.x+p4.x,sv.y,sv.z+p4.z,-.9),e(`Guard`,Sy.guard,4.5,.03,-72,.4),e(`Marcus`,Sy.marcus,8.5,dy(8.5,90.5),90.5,-1.2),document.body.classList.toggle(`touch`,!!n3.touchMode),Z(`tb-interact-label`).textContent=`USE`}function c6(e,t=``,n=2800){let r=Z(`toasts`);if(!r)return;for(;r.children.length>=4;)r.removeChild(r.firstChild);let i=document.createElement(`div`);i.className=`toast`+(t?` `+t:``);let a=document.createElement(`i`),o=document.createElement(`span`);o.textContent=e,i.append(a,o),r.appendChild(i),setTimeout(()=>{i.classList.add(`out`),setTimeout(()=>i.remove(),320)},n)}function l6(e,t,n=``,r=`passed`,i=3200){let a=Z(`banner`);clearTimeout(T3),clearTimeout(E3),Z(`banner-kicker`).textContent=e,Z(`banner-title`).textContent=t,Z(`banner-sub`).textContent=n,a.className=`banner `+r,a.offsetWidth,E3=setTimeout(()=>{a.classList.add(`out`),T3=setTimeout(()=>a.classList.add(`hidden`),420)},i)}function u6(e,t){if(!e||!e.length){t?.();return}e6=e.slice(),t6=0,n6=t||null,h3=!0;let n=Z(`dialogue`);n.style.pointerEvents=`auto`,n.classList.remove(`hidden`),n3.clearTransient(),document.pointerLockElement&&document.exitPointerLock?.(),d6()}function d6(){let e=e6[t6];if(!e)return;let t=pv[e.name]||{color:`#ffb347`,role:``};Z(`dialogue-dot`).style.background=t.color,Z(`dialogue-dot`).style.boxShadow=`0 0 10px ${t.color}`,Z(`dialogue-name`).textContent=e.name,Z(`dialogue-role`).textContent=e.role||t.role||``,Z(`dialogue-text`).textContent=e.text,Z(`dialogue-options`).innerHTML=``,Z(`dialogue-next`).innerHTML=t6>=e6.length-1?`<b>E</b> / Tap to finish`:`<b>E</b> / Tap to continue`,Z(`dialogue`).style.setProperty(`--dlg-color`,t.color),Z(`dialogue`).style.borderColor=``}function f6(){if(h3){if(++t6>=e6.length){let e=n6;n6=null,h3=!1,Z(`dialogue`).classList.add(`hidden`),Z(`dialogue`).style.pointerEvents=`none`,n3.clearTransient(),e?.()}else r3.ui(),d6()}}Z(`dialogue`).addEventListener(`pointerdown`,e=>{h3&&(e.preventDefault(),e.stopPropagation(),f6())});function p6(e){if(g3)return;g3=!0;let t=Z(`fade`);t.classList.add(`on`),n3.clearTransient(),document.pointerLockElement&&document.exitPointerLock?.(),setTimeout(()=>{e(),setTimeout(()=>{t.classList.remove(`on`),g3=!1,n3.clearTransient()},90)},190)}function m6(e){g3||$.inVehicle||$.mode!==`world`||(r3.door(),p6(()=>{let t=l3[e];$.placeAt(t.origin.x+t.spawn.x,t.origin.z+t.spawn.z,e),$.yaw=Math.PI,$.syncMesh(0),s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z),Math.PI),c6(e===`home`?`Khan Family Home · 24 Ashford Row`:`Café Nova · Nova Park`,`info`)}))}function h6(){if(g3||$.inVehicle||$.mode===`world`)return;r3.door();let e=$.mode;p6(()=>{e===`home`?($.placeAt(u4.x,47.5,`world`),$.yaw=0,s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z),0)):($.placeAt(-5.45,d4.z,`world`),$.yaw=Math.PI/2,s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z),Math.PI/2)),$.syncMesh(0)})}function g6(e){if(!e||$.inVehicle||$.mode!==`world`||g3)return;let t=!e.owned;$.inVehicle=e,$.velX=$.velZ=0,$.mesh.visible=!1,c3.setActive(e),s3.yaw=e.heading,s3.lookIdle=10,s3.snapTo(new U(e.pos.x,e.pos.y+1.55,e.pos.z),e.heading),r3.door(),n3.clearTransient(),t?(a3.carsStolen+=1,c6(`${e.name} acquired — take her for a spin`,`good`)):c6(`${e.name} · engine running`,`good`),S6(!1)}function _6(){let e=$.inVehicle;if(!e||g3)return;let t=c3.exitSpot(e,v6()),n=$.findFreeSpot(t.x,t.z,v6())||t;c3.setActive(null),e.speed=0,$.placeAt(n.x,n.z,`world`),$.yaw=s3.yaw,$.syncMesh(0),s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z)),r3.door(),n3.clearTransient(),S6(!1)}function v6(){return r6.world?r6.world.colliders:[]}function y6(e,t,n){return e===`home`?{x:ov.x+t,z:ov.z+n}:e===`cafe`?{x:sv.x+t,z:sv.z+n}:{x:t,z:n}}function b6(e){return{x:e.x,z:e.z,radius:1.85,label:`Take ${e.label}`,use:()=>{o3.has(e.id)||(o3.add(e.id),Q.money+=e.reward,r3.pickup(),r6.flashMoney(),c6(`${e.label} collected  ·  +$${e.reward}`,`good`),lb(!0),S6(!1))}}}function x6(e){return e===`photo`?[{name:`Aryan`,text:`The four of us outside Khan Motors, the summer it opened. Dad’s smile says it all.`}]:e===`docs`?[{name:`Aryan`,text:`Loan guarantee, Meridian Financial… co-signed by Moreno Holdings. I need to show Daniel.`}]:e===`recording`?[{name:`Aryan`,text:`Dad’s old tape recorder. The tape is labelled “Khan Motors — opening day”.`},{name:`Aryan`,text:`I’ll listen to it later. Right now, the garage needs me.`}]:[]}function S6(e=!0){if(!f3||!$)return!1;let t=g4(c4,{v:1,savedAt:Date.now(),state:{...Q,flags:{...Q.flags}},stats:{...a3},collected:[...o3],missions:u3.serialize(),player:{x:+$.pos.x.toFixed(2),z:+$.pos.z.toFixed(2),yaw:+$.yaw.toFixed(3),mode:$.mode,inVehicle:$.inVehicle?$.inVehicle.id:null},vehicles:c3.serialize(),prefs:{...v4}});return t&&C6(),e&&c6(t?`Game saved`:`Could not save on this device`,t?`good`:`bad`),t}function C6(){let e=h4(c4),t=Z(`title-saveinfo`),n=Z(`btn-continue`);if(e&&e.state){let r=e.savedAt?new Date(e.savedAt).toLocaleDateString():``;t&&(t.textContent=`SAVED ${r} · $${C4(e.state.money||0)}`),n&&n.classList.remove(`hidden`)}else t&&(t.textContent=`NO SAVED GAME YET`),n&&n.classList.add(`hidden`)}function w6(){Object.assign(Q,b4()),Q.quality=v4.quality||a6(),Q.volume=v4.volume,Q.radioVolume=v4.radioVolume,Q.sens=v4.sens,Q.invertY=v4.invertY,a3=S4(),r6.stats=a3,o3.clear(),r3.setVolume(Q.volume),r3.setRadioVolume(Q.radioVolume),n3.invertY=Q.invertY,c3.resetAll(),u3.reset(),$.inVehicle&&($.inVehicle=null),$.mesh.visible=!0,$.placeAt(-51,51.6,`world`),$.yaw=Math.PI,$.syncMesh(0),s3.yaw=Math.PI,s3.pitch=.2,s3.zoomBias=0,s3.everMoved=!1,s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z),Math.PI)}function T6(){Z(`hud`).classList.remove(`hidden`),Z(`touch-layer`).classList.toggle(`hidden`,!n3.touchMode),Z(`title`).classList.add(`out`),setTimeout(()=>{f3&&Z(`title`).classList.add(`hidden`)},650),p3=!1,Z(`pause`).classList.add(`hidden`)}function E6(){r3.unlock(),w6(),f3=!0,d3=`playing`,_3=0,T6(),ob(),lb(!0),l6(`CHAPTER 1`,`Homecoming`,`Return to the Khan family home on Ashford Row`,`chapter`,3800),c6(`Nova City · 17:00 · A new chapter begins`,`info`,3200),S6(!1)}function eb(){let e=h4(c4);if(!e||!e.state){E6();return}r3.unlock(),w6();let t={...b4(),...e.state};Object.assign(Q,t),a3={...x4(),...e.stats||{}},r6.stats=a3,o3.clear();for(let t of e.collected||[])o3.add(t);e.prefs&&(v4={...v4,...e.prefs},y4()),Q.volume=v4.volume,Q.radioVolume=v4.radioVolume,Q.sens=v4.sens,Q.invertY=v4.invertY,r3.setVolume(Q.volume),r3.setRadioVolume(Q.radioVolume),r3.setMuted(v4.muted),n3.invertY=Q.invertY,v4.quality&&o6(v4.quality,!1),c3.restore(e.vehicles||[]),u3.restore(e.missions);let n=e.player||{},r=n.mode===`home`||n.mode===`cafe`?n.mode:`world`;if(r===`world`){$.placeAt(Number.isFinite(n.x)?n.x:-51,Number.isFinite(n.z)?n.z:51.6,`world`),$.yaw=Number.isFinite(n.yaw)?n.yaw:Math.PI,$.mesh.visible=!0;let e=n.inVehicle?c3.byId[n.inVehicle]:null;if(e){let t=$.findFreeSpot(e.pos.x,e.pos.z,v6())||{x:e.pos.x,z:e.pos.z};$.placeAt(t.x,t.z,`world`),$.yaw=e.heading}}else $.placeAt(Number.isFinite(n.x)?n.x:ov.x+.5,Number.isFinite(n.z)?n.z:ov.z+4.2,r),$.yaw=Number.isFinite(n.yaw)?n.yaw:Math.PI;f3=!0,d3=`playing`,_3=0,s3.yaw=$.yaw,s3.pitch=.2,s3.zoomBias=0,s3.everMoved=!1,s3.snapTo(new U($.pos.x,$.pos.y+1.5,$.pos.z),$.yaw),T6(),ob(),lb(!0),c6(`Welcome back to Nova City, Aryan`,`good`,3e3)}var tb={map:{kicker:`PHONE · MAP`,title:`Nova City`},missions:{kicker:`PHONE · STORY LOG`,title:`Missions`},stats:{kicker:`PHONE · PROFILE`,title:`Aryan Khan`},settings:{kicker:`PHONE · SETTINGS`,title:`Settings`}};function nb(e=`map`){!f3||h3||g3||(p3=!0,r6.paused=!0,document.pointerLockElement&&document.exitPointerLock?.(),n3.clearTransient(),Z(`pause`).classList.remove(`hidden`),ib(e),r3.ui())}function rb(){p3=!1,r6.paused=!1,Z(`pause`).classList.add(`hidden`),n3.clearTransient(),r3.uiBack()}function ib(e){m3=e,document.querySelectorAll(`#pause-nav button`).forEach(t=>t.classList.toggle(`active`,t.dataset.tab===e));for(let t of Object.keys(tb))Z(`tab-`+t).classList.toggle(`hidden`,t!==e);Z(`pause-kicker`).textContent=tb[e].kicker,Z(`pause-title`).textContent=tb[e].title,e===`map`?s4(Z(`bigmap`),r6):e===`missions`?function(){let e=Z(`missions-list`),t=``,n=``;u3.defs.forEach((e,r)=>{e.chapter!==n&&(t+=`<div class="chapter-head">${e.chapter}</div>`,n=e.chapter);let i=u3.freeRoam||r<u3.index,a=!u3.freeRoam&&r===u3.index,o=i?`done`:a?`active`:`locked`,s=i?`COMPLETED`:a?`ACTIVE · STEP ${Math.min(u3.stepIndex+1,e.steps.length)}/${e.steps.length}`:`LOCKED`;t+=`<div class="mission-card ${o}">
      <div class="mission-num">${i?`✓`:String(r+1).padStart(2,`0`)}</div>
      <div class="mission-info"><h4>${e.title}</h4><p>${e.summary}</p></div>
      <div class="mission-tag">${s} · $${e.reward}</div>
    </div>`}),u3.freeRoam&&(t+=`<div class="chapter-head">FREE ROAM</div>
      <div class="mission-card active"><div class="mission-num">∞</div><div class="mission-info"><h4>The Underworld</h4><p>Chapter 1 is complete. Cruise Nova City, collect every tool and meet your contacts while Chapter 2 is being written.</p></div><div class="mission-tag">FREE ROAM</div></div>`),e.innerHTML=t}():e===`stats`?function(){let e=Z(`stats-wrap`);e.innerHTML=`
    <div class="profile-card">
      <div class="profile-avatar">AK</div>
      <div><h4>Aryan Khan</h4><p>Nova City · Khan family · Mechanic &amp; reluctant outlaw</p></div>
    </div>
    <div class="stats-grid">
      ${[[`Missions passed`,`${a3.missionsDone} / ${u3.defs.length}`],[`Bank balance`,`$`+C4(Q.money)],[`On foot`,T4(a3.walkMeters+a3.runMeters)],[`Behind the wheel`,T4(a3.driveMeters)],[`Cars acquired`,String(a3.carsStolen)],[`Time in Nova City`,function(e){let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60);return n>0?`${n}h ${r}m`:`${r}m ${t%60}s`}(a3.playTime)]].map(([e,t])=>`<div class="stat-card"><span>${e}</span><b class="${t.length>8?`small`:``}">${t}</b></div>`).join(``)}
    </div>
    <div class="set-group"><h3>Current objective</h3><p class="set-hint">${u3.mission?u3.mission.summary:`Free roam unlocked. Explore all five districts of Nova City.`}</p></div>`}():e===`settings`&&ab()}function ab(){document.querySelectorAll(`#set-quality button`).forEach(e=>e.classList.toggle(`active`,e.dataset.v===Q.quality)),Z(`set-volume`).value=Math.round(r3.volume*100),Z(`set-radio`).value=Math.round(r3.radioVolume*100),Z(`set-sens`).value=Math.round((Q.sens||1)*100);let e=Z(`set-invert`);e.dataset.on=Q.invertY?`1`:`0`}function ob(){if(!u3)return;let e=u3.mission,t=Z(`mission-objectives`);e?(Z(`mission-chapter`).textContent=e.chapter,Z(`mission-title`).textContent=e.title,t.innerHTML=e.steps.map((e,t)=>`<li class="${t<u3.stepIndex?`done`:t===u3.stepIndex?`active`:``}">${e.text}</li>`).join(``),sb()):(Z(`mission-chapter`).textContent=`FREE ROAM · NOVA CITY`,Z(`mission-title`).textContent=`The Underworld`,t.innerHTML=`
      <li class="active">Explore all five districts of Nova City</li>
      <li class="done">Chapter 1 · Homecoming</li>
      <li class="done">Chapter 1 · Paper Trail</li>`,Z(`mission-distance`).textContent=`Free roam unlocked`)}function sb(){if(!u3?.mission)return;let e=Z(`mission-distance`);if(!e)return;let t=u3.target();if(!t){e.textContent=`Search Khan Motors`;return}let n=$.inVehicle?{x:$.inVehicle.pos.x,z:$.inVehicle.pos.z}:$.pos,r=t.area||`world`;if(r===`world`){if($.mode!==`world`){e.textContent=`${t.label} · inside`;return}e.textContent=`${t.label} · ${T4(E4(n.x,n.z,t.x,t.z))}`}else e.textContent=$.mode===r?`${t.label} · ${T4(E4($.pos.x,$.pos.z,t.x,t.z))}`:t.label}function cb(){ob(),lb(!0),p3&&m3===`map`&&s4(Z(`bigmap`),r6)}function lb(e=!1){let t=Z(`hud-money`);t&&(t.textContent=C4(Q.money))}function ub(e){requestAnimationFrame(ub);let t=e/1e3,n=t-x3;x3=t,n>0||(n=.016),n>.06&&(n=.06),d3===`boot`||(d3===`title`?(function(e){v3+=e;let t=v3,n=-40.5+Math.sin(t*.055)*3.4,r=7.4+Math.sin(t*.09)*.5,i=64.5+Math.cos(t*.045)*1.6;e3.camera.position.set(n,r,i),e3.camera.lookAt(-49.2,3.4,44.6),Math.abs(e3.camera.fov-50)>.1&&(e3.camera.fov=50,e3.camera.updateProjectionMatrix());let a=t3.update(18.15,{x:n,y:0,z:i},e3.camera,t);if(x0(i3,a.nightFactor),e3.renderer.toneMappingExposure=a.exposure,r6.world&&r6.world.update(e,t,a.nightFactor),l3){for(let e of l3.home.lights)e.visible=!1;for(let e of l3.cafe.lights)e.visible=!1}if(b3.length)for(let t of b3)t.rig.update(e,{speed:0})}(n),e3.render(n),n3.consumeLook(),n3.consumeZoom()):((n3.wasPressed(`menu`)||n3.wasPressed(`phone`))&&(p3?rb():!h3&&!g3&&nb(m3),n3.clearTransient()),n3.wasPressed(`interact`),p3?(m3===`map`&&s4(Z(`bigmap`),r6),e3.render(0)):(function(e){r6.inputFrozen=h3||g3||p3,p3||(_3+=e,Q.hour=(Q.hour+e*.02)%24,h3||(a3.playTime+=e));let t=!1;if(h3&&(n3.wasPressed(`interact`)||n3.wasPressed(`confirm`))&&(f6(),t=!0),!g3&&!h3){if(r6.vehicleColliders=c3.vehicleColliders,$.inVehicle)n3.wasPressed(`vehicle`)&&(_6(),t=!0),c3.update(e,n3,r6,t3.env.nightFactor),$.inVehicle&&(n3.wasPressed(`horn`)&&r3.horn(),n3.wasPressed(`radio`)&&(r3.radio(),c6(`Radio Nova · 98.4 The Underdrive`,`info`,1800)),!t&&n3.wasPressed(`interact`)&&(_6(),t=!0));else if($.update(e,n3,s3.yaw,r6),c3.update(e,n3,r6,t3.env.nightFactor),!t&&n3.wasPressed(`vehicle`)){let e=c3.nearest($.pos.x,$.pos.z,3);e&&(g6(e),t=!0)}}else!h3&&g3&&c3.update(e,n3,{...r6,inputFrozen:!0},t3.env.nightFactor);let n={sens:Q.sens,invertY:n3.invertY,inInterior:$.mode!==`world`,sprinting:$.sprinting,roomBounds:null};if($.mode!==`world`){let e=l3[$.mode];n.roomBounds={minX:e.origin.x+e.bounds.minX,maxX:e.origin.x+e.bounds.maxX,minZ:e.origin.z+e.bounds.minZ,maxZ:e.origin.z+e.bounds.maxZ}}if($.inVehicle){let t=$.inVehicle;s3.update(e,{targetPos:t.pos,targetYaw:t.heading,mode:`drive`,colliders:$.mode===`world`?r6.world.colliders:null,floorY:t.pos.y,speed:Math.abs(t.speed),speedFrac:Math.abs(t.speed)/t.T.maxSpeed,state:n})}else s3.update(e,{targetPos:$.pos,targetYaw:$.yaw,mode:`foot`,colliders:$.mode===`world`?r6.world.colliders:null,floorY:$.mode===`world`?$.pos.y-.05:l3[$.mode].floorY,speed:$.speed,speedFrac:Math.abs($.speed)/5.4,state:n});if(!g3&&!h3&&!p3){if(function(){y3=function(){if(h3||g3||p3||!f3||$.inVehicle)return null;let e=$.pos.x,t=$.pos.z,n=[],r=u3.getPrompt();if(r){let n=r.area||`world`,i=E4(e,t,r.x,r.z);if((e=>$.mode===(e||`world`))(n)&&i<=r.radius)return{...r,key:`E`}}let i=(r,i,a,o)=>{let s=E4(e,t,r.x,r.z);s<=i&&n.push({x:r.x,z:r.z,d:s,radius:i,label:a,use:o,key:`E`})};if($.mode===`world`){let r=c3.nearest(e,t,2.7);if(r){let e=performance.now()*.004;n.push({x:r.pos.x,z:r.pos.z,d:-1,radius:3.2,key:`E`,label:r.owned?`Drive ${r.name}`:`Take ${r.name}`+(Math.sin(e)>.6?`!`:``),use:()=>g6(r)})}i(u4,2.5,`Enter family home`,()=>m6(`home`)),i(d4,2.35,`Enter Café Nova`,()=>m6(`cafe`)),i(f4,2.4,`Talk to Daniel`,()=>u6(C2.Daniel));for(let e of r6.world.pickups)o3.has(e.id)||i(e,1.85,`Take ${e.label}`,b6(e).use)}else if($.mode===`home`){let e=l3.home;i(y6(`home`,e.exit.x,e.exit.z),1.45,`Leave home`,()=>h6()),i(y6(`home`,uv.photo.x+.25,uv.photo.z),1.5,`Old family photograph`,()=>u6(x6(`photo`))),i(y6(`home`,uv.docs.x+.25,uv.docs.z),1.45,`Father’s documents`,()=>u6(x6(`docs`))),i(y6(`home`,uv.recording.x,uv.recording.z),1.55,`Old tape recorder`,()=>u6(x6(`recording`)))}else if($.mode===`cafe`){let e=l3.cafe;i(y6(`cafe`,e.exit.x,e.exit.z),1.4,`Leave Café Nova`,()=>h6()),i(y6(`cafe`,p4.x,p4.z),2.1,`Talk to Sara`,()=>u6(C2.Sara)),i(y6(`cafe`,dv.counter.x,dv.counter.z+.7),1.75,`Order a coffee`,()=>{Q.health=100,Q.stamina=100,r3.pickup(),c6(`Flat white ordered — you feel recharged`,`good`)})}if(!n.length)return null;n.sort((e,t)=>e.d-t.d);let a=n[0];return a.d,a}();let e=Z(`prompt`);y3&&!h3?(e.classList.remove(`hidden`),Z(`prompt-text`).textContent=y3.label,Z(`prompt-key`).textContent=y3.key||`E`,n3.touchMode&&(Z(`tb-interact-label`).textContent=y3.label.split(` `)[0].toUpperCase().slice(0,7))):(e.classList.add(`hidden`),n3.touchMode&&(Z(`tb-interact-label`).textContent=$.inVehicle?`EXIT`:`USE`))}(),!t&&n3.wasPressed(`interact`)&&y3){let e=y3;y3=null,Z(`prompt`).classList.add(`hidden`),e.use(r6),t=!0,n3.clearTransient()}}else Z(`prompt`).classList.add(`hidden`),y3=null;!g3&&!h3&&u3.update(e),function(e){for(let t of b3){let n=t.baseYaw;if($.mode===`world`){let e=$.pos.x-t.group.position.x,r=$.pos.z-t.group.position.z,i=Math.hypot(e,r);i<7&&i>.05&&(n=Math.atan2(e,r))}else if($.mode===`cafe`&&t.name===`Sara`){let e=$.pos.x-t.group.position.x,r=$.pos.z-t.group.position.z,i=Math.hypot(e,r);i<7&&i>.05&&(n=Math.atan2(e,r))}t.group.rotation.y+=_1(t.group.rotation.y,n)*(1-Math.exp(-5*e)),t.rig.update(e,{speed:0})}}(e),function(){let e=$.mode===`home`,t=$.mode===`cafe`;for(let t of l3.home.lights)t.visible=e;for(let e of l3.cafe.lights)e.visible=t}();let r=$.inVehicle?$.inVehicle.pos:$.pos,i=t3.update(Q.hour,r,e3.camera,_3);x0(i3,i.nightFactor),e3.renderer.toneMappingExposure=i.exposure,r6.world&&r6.world.update(e,_3,i.nightFactor),function(e){if(S3+=e,(C3+=e)>.065&&(C3=0,function(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height,a=r/2,o=i/2,s=r/2-4;n.clearRect(0,0,r,i),n.save(),n.beginPath(),n.arc(a,o,s,0,Math.PI*2),n.clip();let c=t.player;if(c.mode!==`world`){(function(e,t,n){let r=t.width,i=t.height,a=n.player,o=a.mode===`home`?n.interiors.home:n.interiors.cafe,s=o.bounds,c=s.maxX-s.minX,l=s.maxZ-s.minZ;e.fillStyle=`#0c141d`,e.fillRect(0,0,r,i);let u=Math.min((r-124)/c,(i-124)/l)*1.25,d=r/2-c*u/2-s.minX*u,f=i/2-l*u/2-s.minZ*u;e.fillStyle=o.name===`home`?`#2c3c4c`:`#3a3038`,e.fillRect(d+s.minX*u,f+s.minZ*u,c*u,l*u),e.strokeStyle=o.name===`home`?`#ffcf85`:`#ffb3a0`,e.lineWidth=7;let p=o.name===`home`?-.8:-.9,m=o.name===`home`?1.8:.9;e.beginPath(),e.moveTo(d+m*u,f+s.maxZ*u),e.lineTo(d+s.maxX*u,f+s.maxZ*u),e.lineTo(d+s.maxX*u,f+s.minZ*u),e.lineTo(d+s.minX*u,f+s.minZ*u),e.lineTo(d+s.minX*u,f+s.maxZ*u),e.lineTo(d+p*u,f+s.maxZ*u),e.stroke();let h=d+o.exit.x*u,g=f+o.exit.z*u;e.save(),e.strokeStyle=`#58d68d`,e.lineWidth=5,e.shadowColor=`#58d68d`,e.shadowBlur=10,e.beginPath(),e.arc(h,g,11,0,Math.PI*2),e.stroke(),e.restore();let _=a4(n);_&&r4(e,d+_.x*u,f+_.z*u,12,`#ffb347`,`rgba(30,18,4,0.85)`,`rgba(255,179,71,0.9)`),i4(e,d+a.pos.x*u,f+a.pos.z*u,Math.PI-a.yaw,12);let v=e.createRadialGradient(r/2,i/2,r*.25,r/2,i/2,r/2);v.addColorStop(0,`rgba(0,0,0,0)`),v.addColorStop(1,`rgba(0,0,0,0.55)`),e.fillStyle=v,e.fillRect(0,0,r,i)})(n,e,t),n.restore();return}let l=o4(t),u=2.15,d=e=>a+(e-l.x)*u,f=e=>o+(e-l.z)*u;n4(n,d,f,u,{detail:!0});let p=(e,t,r,i=`square`)=>{let c=d(e.x),l=f(e.z);Math.hypot(c-a,l-o)>s-10||(n.save(),n.shadowColor=t,n.shadowBlur=8,n.fillStyle=t,i===`square`?n.fillRect(c-r,l-r,r*2,r*2):(n.beginPath(),n.arc(c,l,r,0,Math.PI*2),n.fill()),n.restore(),n.lineWidth=2,n.strokeStyle=`rgba(6,10,15,0.8)`,i===`square`?n.strokeRect(c-r,l-r,r*2,r*2):(n.beginPath(),n.arc(c,l,r,0,Math.PI*2),n.stroke()))};p(fv.HOME,`#58d68d`,5.5),p(fv.GARAGE,`#58d68d`,5.5),p(fv.CAFE,`#67d8ff`,5,`dot`),p(fv.DANIEL,`#67d8ff`,4.5,`dot`);for(let e of t.vehicles.cars){if(e===c.inVehicle)continue;let t=d(e.pos.x),r=f(e.pos.z);Math.hypot(t-a,r-o)>s-8||(n.save(),n.translate(t,r),n.rotate(-e.heading),n.fillStyle=`rgba(245,248,250,0.9)`,n.strokeStyle=`rgba(8,12,18,0.8)`,n.lineWidth=2,t4(n,-3.6,-6.2,7.2,12.4,2.4),n.fill(),n.stroke(),n.restore())}let m=a4(t);if(m){let e=(m.x-l.x)*u,t=(m.z-l.z)*u,r=Math.hypot(e,t),i=s-22,c=!1;r>i&&(e=e/r*i,t=t/r*i,r=i,c=!0);let d=a+e,f=o+t;n.save(),c&&(n.fillStyle=`rgba(255,179,71,0.18)`,n.beginPath(),n.arc(d,f,21,0,Math.PI*2),n.fill()),r4(n,d,f,c?10:12,`#ffb347`,`rgba(30,18,4,0.85)`,`rgba(255,179,71,0.9)`),n.restore()}i4(n,a,o,Math.PI-l.yaw,13);let h=n.createRadialGradient(a,o,s*.55,a,o,s);h.addColorStop(0,`rgba(0,0,0,0)`),h.addColorStop(1,`rgba(0,0,0,0.5)`),n.fillStyle=h,n.fillRect(0,0,r,i),n.restore()}(Z(`minimap`),r6)),S3>.12){S3=0,Z(`hud-time`).textContent=w4(Q.hour);let t=Z(`hud-tod-dot`),n=Q.hour,r=`#ffd54a`;n>=5&&n<7.5?r=`#ffb36b`:n>=17.5&&n<20?r=`#ff8a4c`:(n>=20||n<5)&&(r=`#7d9bff`),t.style.background=r,t.style.boxShadow=`0 0 10px ${r}`;let i=function(e){let t=e.player;if(t.mode===`home`)return`Khan Family Home`;if(t.mode===`cafe`)return`Café Nova`;let n=o4(e),r=n.x,i=n.z;if(r>131.2)return`Nova Beach Pier`;if(r>121.3)return`Nova Beach`;if(r>114.6)return`Ocean Promenade`;let a=null,o=27;for(let e of Object.keys(fv)){let t=fv[e];if(e===`HOME_DOOR`||e===`HOME_CAR`||e===`GARAGE_TOOL1`||e===`GARAGE_TOOL2`||e===`GARAGE_TOOL3`||e===`DANIEL`||e===`GARAGE_BENCH`||e===`GARAGE_BAY`||e.startsWith(`MERIDIAN`)&&e!==`MERIDIAN_FIN`)continue;let n=Math.hypot(t.x-r,t.z-i);n<o&&t.label&&(o=n,a=t.label)}return a||(i<-70?`Downtown Nova`:i<-24?`Civic Center`:i>84?`Harbor District`:i>34&&r<20?`Maple Heights`:r>60?`Marina District`:`Midtown Nova`)}(r6);Z(`hud-location`).textContent!==i&&(Z(`hud-location`).textContent=i),Q.health=Math.min(100,Q.health+.5*e*8),Q.stamina=p1(Q.stamina,0,100),Z(`hud-health-fill`).style.width=Q.health.toFixed(1)+`%`,Z(`hud-stamina-fill`).style.width=Q.stamina.toFixed(1)+`%`;let a=Z(`speedo`);if($.inVehicle){let e=$.inVehicle;a.removeAttribute(`hidden`),a.classList.remove(`hidden`);let t=Math.round(Math.abs(e.speed)*3.6);Z(`speedo-num`).textContent=String(t),Z(`speedo-name`).textContent=e.name.toUpperCase(),Z(`speedo-fill`).style.width=p1(t/130*100,0,100)+`%`,Z(`speedo-gear`).textContent=e.speed<-.4?`R`:e.speed>.4?`D`:`N`}else a.classList.add(`hidden`),a.setAttribute(`hidden`,``);sb()}if(n3.touchMode){let e=Z(`tb-exit`);$.inVehicle?e.removeAttribute(`hidden`):e.setAttribute(`hidden`,``)}}(e),!p3&&!h3&&(w3+=e)>30&&(w3=0,S6(!1))}(n),e3.render(n)))),n3.endFrame()}Z(`btn-start`).addEventListener(`click`,()=>{E6()}),Z(`btn-continue`).addEventListener(`click`,()=>{eb()}),Z(`btn-howto`).addEventListener(`click`,()=>{r3.unlock(),r3.ui(),Z(`howto`).classList.remove(`hidden`)}),document.querySelectorAll(`[data-close="howto"]`).forEach(e=>e.addEventListener(`click`,()=>{r3.uiBack(),Z(`howto`).classList.add(`hidden`)})),Z(`howto`).addEventListener(`pointerdown`,e=>{e.target===Z(`howto`)&&Z(`howto`).classList.add(`hidden`)}),Z(`title-quality`).addEventListener(`change`,e=>{o6(e.target.value),r3.ui()}),Z(`btn-audio`).addEventListener(`click`,()=>{r3.unlock(),v4.muted=!v4.muted,r3.setMuted(v4.muted),Z(`btn-audio`).classList.toggle(`off`,v4.muted),y4(),v4.muted||r3.ui(),c6(v4.muted?`Audio muted`:`Audio on`,``,1500)}),Z(`btn-phone`).addEventListener(`click`,()=>nb(m3)),Z(`tb-menu`).addEventListener(`click`,()=>nb(m3)),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&d3===`playing`&&p3&&rb(),e.code===`Escape`&&d3===`playing`&&!p3&&!h3&&nb(m3),e.code===`KeyH`&&d3===`playing`&&!p3&&$&&$.inVehicle}),document.querySelectorAll(`#pause-nav button`).forEach(e=>e.addEventListener(`click`,()=>{r3.ui(),ib(e.dataset.tab)})),Z(`pause-close`).addEventListener(`click`,rb),Z(`btn-resume`).addEventListener(`click`,rb),Z(`btn-save`).addEventListener(`click`,()=>{let e=S6(!1);r3.cash();let t=Z(`btn-save`);t.textContent=e?`SAVED ✓`:`SAVE FAILED`,setTimeout(()=>{t.textContent=`SAVE GAME`},1500)}),Z(`btn-quit`).addEventListener(`click`,function(){f3&&S6(!1),p3=!1,d3=`title`,f3=!1,c3.setActive(null),document.pointerLockElement&&document.exitPointerLock?.(),Z(`pause`).classList.add(`hidden`),Z(`hud`).classList.add(`hidden`),Z(`touch-layer`).classList.add(`hidden`),Z(`dialogue`).classList.add(`hidden`),h3=!1,Z(`title`).classList.remove(`hidden`),requestAnimationFrame(()=>Z(`title`).classList.remove(`out`)),C6(),v3=0,n3.clearTransient(),r3.uiBack()}),document.querySelectorAll(`#set-quality button`).forEach(e=>e.addEventListener(`click`,()=>{o6(e.dataset.v),r3.ui(),ab()})),document.querySelectorAll(`#set-time button`).forEach(e=>e.addEventListener(`click`,()=>{Q.hour=parseFloat(e.dataset.h),r3.ui(),c6(`Time set to ${{7:`Dawn`,13:`Noon`,17.6:`Dusk`,22.5:`Night`}[e.dataset.h]||w4(Q.hour)}`,`info`,1600)})),Z(`set-volume`).addEventListener(`input`,e=>{v4.volume=Number(e.target.value)/100,Q.volume=v4.volume,r3.setVolume(v4.volume),v4.muted&&(v4.muted=!1,r3.setMuted(!1),Z(`btn-audio`).classList.remove(`off`)),y4()}),Z(`set-radio`).addEventListener(`input`,e=>{v4.radioVolume=Number(e.target.value)/100,Q.radioVolume=v4.radioVolume,r3.setRadioVolume(v4.radioVolume),y4()}),Z(`set-sens`).addEventListener(`input`,e=>{v4.sens=Number(e.target.value)/100,Q.sens=v4.sens,y4()}),Z(`set-invert`).addEventListener(`click`,e=>{Q.invertY=!Q.invertY,v4.invertY=Q.invertY,n3.invertY=Q.invertY,e.currentTarget.dataset.on=Q.invertY?`1`:`0`,y4(),r3.ui()}),window.addEventListener(`keyup`,e=>{e.code===`Tab`&&e.preventDefault()}),window.addEventListener(`beforeunload`,()=>{f3&&S6(!1)}),async function(){let e=Z(`loading-tip`);e&&(e.textContent=m4[Math.floor(Math.random()*m4.length)]),d3=`boot`;let t=a6();v4.quality=t,Q.quality=t;let n=Z(`title-quality`);n&&(n.value=t),i6(`Waking up Nova City…`,.02);try{r6.world=await py({scene:e3.scene,M:i3,quality:t,onProgress:i6}),i6(`Furnishing homes & Café Nova`,.93),await new Promise(e=>setTimeout(e,20)),l3=yy(e3.scene,i3),r6.interiors=l3,i6(`Casting Nova City’s residents`,.97),await new Promise(e=>setTimeout(e,20)),s6(),o6(t,!1),i6(`Ready`,1),await new Promise(e=>setTimeout(e,260))}catch(e){console.error(`[boot] Nova City failed to load`,e),Z(`loading-text`).textContent=`Could not load Nova City: `+(e?.message||e);return}r3.setVolume(v4.volume),r3.setRadioVolume(v4.radioVolume),r3.setMuted(v4.muted),Z(`btn-audio`).classList.toggle(`off`,v4.muted),Z(`loading`).classList.add(`out`),setTimeout(()=>Z(`loading`).classList.add(`hidden`),600),Z(`title`).classList.remove(`hidden`),Z(`title`).classList.remove(`out`),C6(),d3=`title`,f3=!1,window.addEventListener(`resize`,()=>e3.resize()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&d3===`playing`&&!p3&&f3&&nb(m3)})}().then(()=>{x3=performance.now()/1e3,requestAnimationFrame(ub)}),window.__rcc={game:r6,state:Q,stage:e3,sky:t3,audio:r3,input:n3,get player(){return $},get camera(){return s3},get vehicles(){return c3},get missions(){return u3},get interiors(){return l3},get mode(){return d3},get paused(){return p3},get dialogueActive(){return h3},get transitioning(){return g3},get currentPrompt(){return y3},startNewGame:E6,continueGame:eb,enterInterior:m6,exitInterior:h6,enterVehicle:g6,exitVehicle:_6,openPause:nb,closePause:rb,setPauseTab:ib,saveGame:S6};