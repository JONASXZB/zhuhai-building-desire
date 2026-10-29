(()=>{var ui=0,js=1,Fn=2,Vr=0,pn=1;var yr=100;var vr=204,br=205;var Hr=0,Gr=1,Wr=2,mn=3,Xr=4,qr=5,Yr=6,$r=7,Qs=0;var Zr=300;var Sr=1e3,ln=1001,Mr=1002,wr=1003;var eo=1006;var to=1008;var Jr=1009;var Kr=1015;var no=1023;var io=1028;var gn=2300,di=2301,li=2302,Ar=2400,Er=2401,Tr=2402;var ro=0,jr=1,Qr="",Ee="srgb",Rr="srgb-linear",Cr="linear",ci="srgb";var St=7680;var Ir=519;var Pr=35044,es=35048;var ft=2e3,hi=2001;var Mt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ms=1234567,un=Math.PI/180,xn=180/Math.PI;function Dt(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[r&255]+we[r>>8&255]+we[r>>16&255]+we[r>>24&255]+"-"+we[e&255]+we[e>>8&255]+"-"+we[e>>16&15|64]+we[e>>24&255]+"-"+we[t&63|128]+we[t>>8&255]+"-"+we[t>>16&255]+we[t>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function re(r,e,t){return Math.max(e,Math.min(t,r))}function ts(r,e){return(r%e+e)%e}function Wa(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Xa(r,e,t){return r!==e?(t-r)/(e-r):0}function dn(r,e,t){return(1-t)*r+t*e}function qa(r,e,t,n){return dn(r,e,1-Math.exp(-t*n))}function Ya(r,e=1){return e-Math.abs(ts(r,e*2)-e)}function $a(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Za(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ja(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ka(r,e){return r+Math.random()*(e-r)}function ja(r){return r*(.5-Math.random())}function Qa(r){r!==void 0&&(Ms=r);let e=Ms+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function el(r){return r*un}function tl(r){return r*xn}function nl(r){return(r&r-1)===0&&r!==0}function il(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function rl(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function sl(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*d,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Lt={DEG2RAD:un,RAD2DEG:xn,generateUUID:Dt,clamp:re,euclideanModulo:ts,mapLinear:Wa,inverseLerp:Xa,lerp:dn,damp:qa,pingpong:Ya,smoothstep:$a,smootherstep:Za,randInt:Ja,randFloat:Ka,randFloatSpread:ja,seededRandom:Qa,degToRad:el,radToDeg:tl,isPowerOfTwo:nl,ceilPowerOfTwo:il,floorPowerOfTwo:rl,setQuaternionFromProperEuler:sl,normalize:Te,denormalize:Yt},B=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=re(this.x,e.x,t.x),this.y=re(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=re(this.x,e,t),this.y=re(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(re(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||l!==h||c!==f||u!==p){let g=1-a,v=l*h+c*f+u*p+d*m,w=v>=0?1:-1,E=1-v*v;if(E>Number.EPSILON){let T=Math.sqrt(E),D=Math.atan2(T,v*w);g=Math.sin(g*D)/T,a=Math.sin(a*D)/T}let _=a*w;if(l=l*g+h*_,c=c*g+f*_,u=u*g+p*_,d=d*g+m*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(re(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ws.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ws.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=re(this.x,e.x,t.x),this.y=re(this.y,e.y,t.y),this.z=re(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=re(this.x,e,t),this.y=re(this.y,e,t),this.z=re(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yi.copy(this).projectOnVector(e),this.sub(Yi)}reflect(e){return this.sub(Yi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(re(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yi=new x,ws=new rt,te=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=i[0],g=i[3],v=i[6],w=i[1],E=i[4],_=i[7],T=i[2],D=i[5],S=i[8];return s[0]=o*m+a*w+l*T,s[3]=o*g+a*E+l*D,s[6]=o*v+a*_+l*S,s[1]=c*m+u*w+d*T,s[4]=c*g+u*E+d*D,s[7]=c*v+u*_+d*S,s[2]=h*m+f*w+p*T,s[5]=h*g+f*E+p*D,s[8]=h*v+f*_+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(i*c-u*n)*m,e[2]=(a*n-i*o)*m,e[3]=h*m,e[4]=(u*t-i*l)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($i.makeScale(e,t)),this}rotate(e){return this.premultiply($i.makeRotation(-e)),this}translate(e,t){return this.premultiply($i.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$i=new te;function so(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var As={};function Lr(r){r in As||(As[r]=!0,console.warn(r))}var Es=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ts=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ol(){let r={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ci&&(i.r=it(i.r),i.g=it(i.g),i.b=it(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ci&&(i.r=$t(i.r),i.g=$t(i.g),i.b=$t(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qr?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Rr]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Es,fromXYZ:Ts,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:e,whitePoint:n,transfer:ci,toXYZ:Es,fromXYZ:Ts,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),r}var ze=ol();function it(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $t(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Nt,fi=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nt===void 0&&(Nt=Dr("canvas")),Nt.width=e.width,Nt.height=e.height;let i=Nt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Nt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=it(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(it(t[n]/255)*255):t[n]=it(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},al=0,pi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=Dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Zi(i[o].image)):s.push(Zi(i[o]))}else s=Zi(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zi(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fi.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ll=0,Ji=new x,pt=class r extends Mt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ln,i=ln,s=eo,o=to,a=no,l=Jr,c=r.DEFAULT_ANISOTROPY,u=Qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ll++}),this.uuid=Dt(),this.name="",this.source=new pi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ji).x}get height(){return this.source.getSize(Ji).y}get depth(){return this.source.getSize(Ji).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pt.DEFAULT_IMAGE=null;pt.DEFAULT_MAPPING=Zr;pt.DEFAULT_ANISOTROPY=1;var Fe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],m=l[2],g=l[6],v=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,T=(v+1)/2,D=(u+h)/4,S=(d+m)/4,C=(p+g)/4;return E>_&&E>T?E<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(E),i=D/n,s=S/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=D/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=S/s,i=C/s),this.set(n,i,s,t),this}let w=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(d-m)/w,this.z=(h-u)/w,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=re(this.x,e.x,t.x),this.y=re(this.y,e.y,t.y),this.z=re(this.z,e.z,t.z),this.w=re(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=re(this.x,e,t),this.y=re(this.y,e,t),this.z=re(this.z,e,t),this.w=re(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ce=class{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(He.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(He.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=He.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,He):He.fromBufferAttribute(s,o),He.applyMatrix4(e.matrixWorld),this.expandByPoint(He);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zn.copy(n.boundingBox)),zn.applyMatrix4(e.matrixWorld),this.union(zn)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,He),He.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(en),Vn.subVectors(this.max,en),Ot.subVectors(e.a,en),Bt.subVectors(e.b,en),kt.subVectors(e.c,en),ot.subVectors(Bt,Ot),at.subVectors(kt,Bt),_t.subVectors(Ot,kt);let t=[0,-ot.z,ot.y,0,-at.z,at.y,0,-_t.z,_t.y,ot.z,0,-ot.x,at.z,0,-at.x,_t.z,0,-_t.x,-ot.y,ot.x,0,-at.y,at.x,0,-_t.y,_t.x,0];return!Ki(t,Ot,Bt,kt,Vn)||(t=[1,0,0,0,1,0,0,0,1],!Ki(t,Ot,Bt,kt,Vn))?!1:(Hn.crossVectors(ot,at),t=[Hn.x,Hn.y,Hn.z],Ki(t,Ot,Bt,kt,Vn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,He).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(He).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ke[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ke[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ke[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ke[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ke[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ke[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ke[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ke[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ke),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ke=[new x,new x,new x,new x,new x,new x,new x,new x],He=new x,zn=new ce,Ot=new x,Bt=new x,kt=new x,ot=new x,at=new x,_t=new x,en=new x,Vn=new x,Hn=new x,yt=new x;function Ki(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){yt.fromArray(r,s);let a=i.x*Math.abs(yt.x)+i.y*Math.abs(yt.y)+i.z*Math.abs(yt.z),l=e.dot(yt),c=t.dot(yt),u=n.dot(yt);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var cl=new ce,tn=new x,ji=new x,Ze=class{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cl.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tn.subVectors(e,this.center);let t=tn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(tn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ji.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tn.copy(e.center).add(ji)),this.expandByPoint(tn.copy(e.center).sub(ji))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},je=new x,Qi=new x,Gn=new x,lt=new x,er=new x,Wn=new x,tr=new x,_n=class{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,je)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=je.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(je.copy(this.origin).addScaledVector(this.direction,t),je.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qi.copy(e).add(t).multiplyScalar(.5),Gn.copy(t).sub(e).normalize(),lt.copy(this.origin).sub(Qi);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Gn),a=lt.dot(this.direction),l=-lt.dot(Gn),c=lt.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Qi).addScaledVector(Gn,h),f}intersectSphere(e,t){je.subVectors(e.center,this.origin);let n=je.dot(this.direction),i=je.dot(je)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,je)!==null}intersectTriangle(e,t,n,i,s){er.subVectors(t,e),Wn.subVectors(n,e),tr.crossVectors(er,Wn);let o=this.direction.dot(tr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;lt.subVectors(this.origin,e);let l=a*this.direction.dot(Wn.crossVectors(lt,Wn));if(l<0)return null;let c=a*this.direction.dot(er.cross(lt));if(c<0||l+c>o)return null;let u=-a*lt.dot(tr);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class r{constructor(e,t,n,i,s,o,a,l,c,u,d,h,f,p,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,m,g)}set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,m,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=h,v[3]=f,v[7]=p,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zt.setFromMatrixColumn(e,0).length(),s=1/zt.setFromMatrixColumn(e,1).length(),o=1/zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ul,e,dl)}lookAt(e,t,n){let i=this.elements;return De.subVectors(e,t),De.lengthSq()===0&&(De.z=1),De.normalize(),ct.crossVectors(n,De),ct.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),ct.crossVectors(n,De)),ct.normalize(),Xn.crossVectors(De,ct),i[0]=ct.x,i[4]=Xn.x,i[8]=De.x,i[1]=ct.y,i[5]=Xn.y,i[9]=De.y,i[2]=ct.z,i[6]=Xn.z,i[10]=De.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],v=n[14],w=n[3],E=n[7],_=n[11],T=n[15],D=i[0],S=i[4],C=i[8],F=i[12],M=i[1],b=i[5],I=i[9],A=i[13],P=i[2],k=i[6],O=i[10],z=i[14],ee=i[3],J=i[7],V=i[11],ie=i[15];return s[0]=o*D+a*M+l*P+c*ee,s[4]=o*S+a*b+l*k+c*J,s[8]=o*C+a*I+l*O+c*V,s[12]=o*F+a*A+l*z+c*ie,s[1]=u*D+d*M+h*P+f*ee,s[5]=u*S+d*b+h*k+f*J,s[9]=u*C+d*I+h*O+f*V,s[13]=u*F+d*A+h*z+f*ie,s[2]=p*D+m*M+g*P+v*ee,s[6]=p*S+m*b+g*k+v*J,s[10]=p*C+m*I+g*O+v*V,s[14]=p*F+m*A+g*z+v*ie,s[3]=w*D+E*M+_*P+T*ee,s[7]=w*S+E*b+_*k+T*J,s[11]=w*C+E*I+_*O+T*V,s[15]=w*F+E*A+_*z+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],v=e[15];return p*(+s*l*d-i*c*d-s*a*h+n*c*h+i*a*f-n*l*f)+m*(+t*l*f-t*c*h+s*o*h-i*o*f+i*c*u-s*l*u)+g*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*u-n*c*u)+v*(-i*a*u-t*l*d+t*a*h+i*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],v=e[15],w=d*g*c-m*h*c+m*l*f-a*g*f-d*l*v+a*h*v,E=p*h*c-u*g*c-p*l*f+o*g*f+u*l*v-o*h*v,_=u*m*c-p*d*c+p*a*f-o*m*f-u*a*v+o*d*v,T=p*d*l-u*m*l-p*a*h+o*m*h+u*a*g-o*d*g,D=t*w+n*E+i*_+s*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/D;return e[0]=w*S,e[1]=(m*h*s-d*g*s-m*i*f+n*g*f+d*i*v-n*h*v)*S,e[2]=(a*g*s-m*l*s+m*i*c-n*g*c-a*i*v+n*l*v)*S,e[3]=(d*l*s-a*h*s-d*i*c+n*h*c+a*i*f-n*l*f)*S,e[4]=E*S,e[5]=(u*g*s-p*h*s+p*i*f-t*g*f-u*i*v+t*h*v)*S,e[6]=(p*l*s-o*g*s-p*i*c+t*g*c+o*i*v-t*l*v)*S,e[7]=(o*h*s-u*l*s+u*i*c-t*h*c-o*i*f+t*l*f)*S,e[8]=_*S,e[9]=(p*d*s-u*m*s-p*n*f+t*m*f+u*n*v-t*d*v)*S,e[10]=(o*m*s-p*a*s+p*n*c-t*m*c-o*n*v+t*a*v)*S,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*f-t*a*f)*S,e[12]=T*S,e[13]=(u*m*i-p*d*i+p*n*h-t*m*h-u*n*g+t*d*g)*S,e[14]=(p*a*i-o*m*i-p*n*l+t*m*l+o*n*g-t*a*g)*S,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*h+t*a*h)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,m=o*u,g=o*d,v=a*d,w=l*c,E=l*u,_=l*d,T=n.x,D=n.y,S=n.z;return i[0]=(1-(m+v))*T,i[1]=(f+_)*T,i[2]=(p-E)*T,i[3]=0,i[4]=(f-_)*D,i[5]=(1-(h+v))*D,i[6]=(g+w)*D,i[7]=0,i[8]=(p+E)*S,i[9]=(g-w)*S,i[10]=(1-(h+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=zt.set(i[0],i[1],i[2]).length(),o=zt.set(i[4],i[5],i[6]).length(),a=zt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ge.copy(this);let c=1/s,u=1/o,d=1/a;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=u,Ge.elements[5]*=u,Ge.elements[6]*=u,Ge.elements[8]*=d,Ge.elements[9]*=d,Ge.elements[10]*=d,t.setFromRotationMatrix(Ge),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=ft,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===ft)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===hi)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=ft,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===ft)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===hi)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zt=new x,Ge=new ue,ul=new x(0,0,0),dl=new x(1,1,1),ct=new x,Xn=new x,De=new x,Rs=new ue,Cs=new rt,wt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cs.setFromEuler(this),this.setFromQuaternion(Cs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var yn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hl=0,Is=new x,Vt=new rt,Qe=new ue,qn=new x,nn=new x,fl=new x,pl=new rt,Ps=new x(1,0,0),Ds=new x(0,1,0),Ls=new x(0,0,1),Fs={type:"added"},ml={type:"removed"},Ht={type:"childadded",child:null},nr={type:"childremoved",child:null},Xe=class r extends Mt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=Dt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new x,t=new wt,n=new rt,i=new x(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new te}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vt.setFromAxisAngle(e,t),this.quaternion.multiply(Vt),this}rotateOnWorldAxis(e,t){return Vt.setFromAxisAngle(e,t),this.quaternion.premultiply(Vt),this}rotateX(e){return this.rotateOnAxis(Ps,e)}rotateY(e){return this.rotateOnAxis(Ds,e)}rotateZ(e){return this.rotateOnAxis(Ls,e)}translateOnAxis(e,t){return Is.copy(e).applyQuaternion(this.quaternion),this.position.add(Is.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ps,e)}translateY(e){return this.translateOnAxis(Ds,e)}translateZ(e){return this.translateOnAxis(Ls,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qn.copy(e):qn.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(nn,qn,this.up):Qe.lookAt(qn,nn,this.up),this.quaternion.setFromRotationMatrix(Qe),i&&(Qe.extractRotation(i.matrixWorld),Vt.setFromRotationMatrix(Qe),this.quaternion.premultiply(Vt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fs),Ht.child=e,this.dispatchEvent(Ht),Ht.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ml),nr.child=e,this.dispatchEvent(nr),nr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qe.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qe),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fs),Ht.child=e,this.dispatchEvent(Ht),Ht.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,e,fl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,pl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Xe.DEFAULT_UP=new x(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new x,et=new x,ir=new x,tt=new x,Gt=new x,Wt=new x,Us=new x,rr=new x,sr=new x,or=new x,ar=new Fe,lr=new Fe,cr=new Fe,ht=class r{constructor(e=new x,t=new x,n=new x){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),We.subVectors(e,t),i.cross(We);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){We.subVectors(i,t),et.subVectors(n,t),ir.subVectors(e,t);let o=We.dot(We),a=We.dot(et),l=We.dot(ir),c=et.dot(et),u=et.dot(ir),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,tt)===null?!1:tt.x>=0&&tt.y>=0&&tt.x+tt.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,tt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tt.x),l.addScaledVector(o,tt.y),l.addScaledVector(a,tt.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return ar.setScalar(0),lr.setScalar(0),cr.setScalar(0),ar.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,n),cr.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ar,s.x),o.addScaledVector(lr,s.y),o.addScaledVector(cr,s.z),o}static isFrontFacing(e,t,n,i){return We.subVectors(n,t),et.subVectors(e,t),We.cross(et).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return We.subVectors(this.c,this.b),et.subVectors(this.a,this.b),We.cross(et).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Gt.subVectors(i,n),Wt.subVectors(s,n),rr.subVectors(e,n);let l=Gt.dot(rr),c=Wt.dot(rr);if(l<=0&&c<=0)return t.copy(n);sr.subVectors(e,i);let u=Gt.dot(sr),d=Wt.dot(sr);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Gt,o);or.subVectors(e,s);let f=Gt.dot(or),p=Wt.dot(or);if(p>=0&&f<=p)return t.copy(s);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Wt,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Us.subVectors(s,i),a=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Us,a);let v=1/(g+m+h);return o=m*v,a=h*v,t.copy(n).addScaledVector(Gt,o).addScaledVector(Wt,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ut={h:0,s:0,l:0},Yn={h:0,s:0,l:0};function ur(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ee){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ze.workingColorSpace){if(e=ts(e,1),t=re(t,0,1),n=re(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ur(o,s,e+1/3),this.g=ur(o,s,e),this.b=ur(o,s,e-1/3)}return ze.colorSpaceToWorking(this,i),this}setStyle(e,t=Ee){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ee){let n=oo[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=it(e.r),this.g=it(e.g),this.b=it(e.b),this}copyLinearToSRGB(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ee){return ze.workingToColorSpace(Ae.copy(this),e),Math.round(re(Ae.r*255,0,255))*65536+Math.round(re(Ae.g*255,0,255))*256+Math.round(re(Ae.b*255,0,255))}getHexString(e=Ee){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(Ae.copy(this),t);let n=Ae.r,i=Ae.g,s=Ae.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(Ae.copy(this),t),e.r=Ae.r,e.g=Ae.g,e.b=Ae.b,e}getStyle(e=Ee){ze.workingToColorSpace(Ae.copy(this),e);let t=Ae.r,n=Ae.g,i=Ae.b;return e!==Ee?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ut),this.setHSL(ut.h+e,ut.s+t,ut.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ut),e.getHSL(Yn);let n=dn(ut.h,Yn.h,t),i=dn(ut.s,Yn.s,t),s=dn(ut.l,Yn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new de;de.NAMES=oo;var gl=0,vn=class extends Mt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=Dt(),this.name="",this.type="Material",this.blending=pn,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=br,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=mn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ir,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pn&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vr&&(n.blendSrc=this.blendSrc),this.blendDst!==br&&(n.blendDst=this.blendDst),this.blendEquation!==yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ir&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==St&&(n.stencilFail=this.stencilFail),this.stencilZFail!==St&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==St&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ue=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=Qs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xe=new x,$n=new B,xl=0,Ve=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pr,this.updateRanges=[],this.gpuType=Kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyMatrix3(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyMatrix4(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyNormalMatrix(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.transformDirection(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Te(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Te(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Te(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Te(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Te(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Te(t,this.array),n=Te(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Te(t,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Te(t,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pr&&(e.usage=this.usage),e}};var mi=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gi=class extends Ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},_l=0,ke=new ue,dr=new Xe,Xt=new x,Le=new ce,rn=new ce,be=new x,qe=class r extends Mt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_l++}),this.uuid=Dt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(so(e)?gi:mi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ke.makeRotationFromQuaternion(e),this.applyMatrix4(ke),this}rotateX(e){return ke.makeRotationX(e),this.applyMatrix4(ke),this}rotateY(e){return ke.makeRotationY(e),this.applyMatrix4(ke),this}rotateZ(e){return ke.makeRotationZ(e),this.applyMatrix4(ke),this}translate(e,t,n){return ke.makeTranslation(e,t,n),this.applyMatrix4(ke),this}scale(e,t,n){return ke.makeScale(e,t,n),this.applyMatrix4(ke),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xt).negate(),this.translate(Xt.x,Xt.y,Xt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ce);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Le.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){let n=this.boundingSphere.center;if(Le.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];rn.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Le.min,rn.min),Le.expandByPoint(be),be.addVectors(Le.max,rn.max),Le.expandByPoint(be)):(Le.expandByPoint(rn.min),Le.expandByPoint(rn.max))}Le.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)be.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(be));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)be.fromBufferAttribute(a,c),l&&(Xt.fromBufferAttribute(e,c),be.add(Xt)),i=Math.max(i,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new x,l[C]=new x;let c=new x,u=new x,d=new x,h=new B,f=new B,p=new B,m=new x,g=new x;function v(C,F,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,M),h.fromBufferAttribute(s,C),f.fromBufferAttribute(s,F),p.fromBufferAttribute(s,M),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let b=1/(f.x*p.y-p.x*f.y);isFinite(b)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(b),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(b),a[C].add(m),a[F].add(m),a[M].add(m),l[C].add(g),l[F].add(g),l[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,F=w.length;C<F;++C){let M=w[C],b=M.start,I=M.count;for(let A=b,P=b+I;A<P;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let E=new x,_=new x,T=new x,D=new x;function S(C){T.fromBufferAttribute(i,C),D.copy(T);let F=a[C];E.copy(F),E.sub(T.multiplyScalar(T.dot(F))).normalize(),_.crossVectors(D,F);let b=_.dot(l[C])<0?-1:1;o.setXYZW(C,E.x,E.y,E.z,b)}for(let C=0,F=w.length;C<F;++C){let M=w[C],b=M.start,I=M.count;for(let A=b,P=b+I;A<P;A+=3)S(e.getX(A+0)),S(e.getX(A+1)),S(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new x,s=new x,o=new x,a=new x,l=new x,c=new x,u=new x,d=new x;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)be.fromBufferAttribute(e,t),be.normalize(),e.setXYZ(t,be.x,be.y,be.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let v=0;v<u;v++)h[p++]=c[f++]}return new Ve(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ns=new ue,vt=new _n,Zn=new Ze,Os=new x,Jn=new x,Kn=new x,jn=new x,hr=new x,Qn=new x,Bs=new x,ei=new x,ge=class extends Xe{constructor(e=new qe,t=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Qn.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(hr.fromBufferAttribute(d,e),o?Qn.addScaledVector(hr,u):Qn.addScaledVector(hr.sub(t),u))}t.add(Qn)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zn.copy(n.boundingSphere),Zn.applyMatrix4(s),vt.copy(e.ray).recast(e.near),!(Zn.containsPoint(vt.origin)===!1&&(vt.intersectSphere(Zn,Os)===null||vt.origin.distanceToSquared(Os)>(e.far-e.near)**2))&&(Ns.copy(s).invert(),vt.copy(e.ray).applyMatrix4(Ns),!(n.boundingBox!==null&&vt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vt)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],v=o[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,T=E;_<T;_+=3){let D=a.getX(_),S=a.getX(_+1),C=a.getX(_+2);i=ti(this,v,e,n,c,u,d,D,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,v=m;g<v;g+=3){let w=a.getX(g),E=a.getX(g+1),_=a.getX(g+2);i=ti(this,o,e,n,c,u,d,w,E,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],v=o[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,T=E;_<T;_+=3){let D=_,S=_+1,C=_+2;i=ti(this,v,e,n,c,u,d,D,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,v=m;g<v;g+=3){let w=g,E=g+1,_=g+2;i=ti(this,o,e,n,c,u,d,w,E,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function yl(r,e,t,n,i,s,o,a){let l;if(e.side===js?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===ui,a),l===null)return null;ei.copy(a),ei.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ei);return c<t.near||c>t.far?null:{distance:c,point:ei.clone(),object:r}}function ti(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Jn),r.getVertexPosition(l,Kn),r.getVertexPosition(c,jn);let u=yl(r,e,t,n,Jn,Kn,jn,Bs);if(u){let d=new x;ht.getBarycoord(Bs,Jn,Kn,jn,d),i&&(u.uv=ht.getInterpolatedAttribute(i,a,l,c,d,new B)),s&&(u.uv1=ht.getInterpolatedAttribute(s,a,l,c,d,new B)),o&&(u.normal=ht.getInterpolatedAttribute(o,a,l,c,d,new x),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new x,materialIndex:0};ht.getNormal(Jn,Kn,jn,h.normal),u.face=h,u.barycoord=d}return u}var At=class r extends qe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(d,2));function p(m,g,v,w,E,_,T,D,S,C,F){let M=_/S,b=T/C,I=_/2,A=T/2,P=D/2,k=S+1,O=C+1,z=0,ee=0,J=new x;for(let V=0;V<O;V++){let ie=V*b-A;for(let L=0;L<k;L++){let X=L*M-I;J[m]=X*w,J[g]=ie*E,J[v]=P,c.push(J.x,J.y,J.z),J[m]=0,J[g]=0,J[v]=D>0?1:-1,u.push(J.x,J.y,J.z),d.push(L/S),d.push(1-V/C),z+=1}}for(let V=0;V<C;V++)for(let ie=0;ie<S;ie++){let L=h+ie+k*V,X=h+ie+k*(V+1),y=h+(ie+1)+k*(V+1),R=h+(ie+1)+k*V;l.push(L,X,R),l.push(X,y,R),ee+=6}a.addGroup(f,ee,F),f+=ee,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ao(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ce(r){let e={};for(let t=0;t<r.length;t++){let n=ao(r[t]);for(let i in n)e[i]=n[i]}return e}var xi=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=ft,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dt=new x,ks=new B,zs=new B,_i=class extends xi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dt.x,dt.y).multiplyScalar(-e/dt.z),dt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dt.x,dt.y).multiplyScalar(-e/dt.z)}getViewSize(e,t){return this.getViewBounds(e,ks,zs),t.subVectors(zs,ks)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var j=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var yi=class extends pt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=wr,u=wr,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class extends Ve{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qt=new ue,Vs=new ue,ni=[],Hs=new ce,vl=new ue,sn=new ge,on=new Ze,bn=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ce),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qt),Hs.copy(e.boundingBox).applyMatrix4(qt),this.boundingBox.union(Hs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ze),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qt),on.copy(e.boundingSphere).applyMatrix4(qt),this.boundingSphere.union(on)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sn.geometry=this.geometry,sn.material=this.material,sn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),on.copy(this.boundingSphere),on.applyMatrix4(n),e.ray.intersectsSphere(on)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,qt),Vs.multiplyMatrices(n,qt),sn.matrixWorld=Vs,sn.raycast(e,ni);for(let o=0,a=ni.length;o<a;o++){let l=ni[o];l.instanceId=s,l.object=this,t.push(l)}ni.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(i*this.count),i,this.count,io,Kr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fr=new x,bl=new x,Sl=new te,nt=class{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fr.subVectors(n,t).cross(bl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sl.getNormalMatrix(e),i=this.coplanarPoint(fr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bt=new Ze,Ml=new B(.5,.5),ii=new x,vi=class{constructor(e=new nt,t=new nt,n=new nt,i=new nt,s=new nt,o=new nt){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ft,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],m=s[9],g=s[10],v=s[11],w=s[12],E=s[13],_=s[14],T=s[15];if(i[0].setComponents(c-o,f-u,v-p,T-w).normalize(),i[1].setComponents(c+o,f+u,v+p,T+w).normalize(),i[2].setComponents(c+a,f+d,v+m,T+E).normalize(),i[3].setComponents(c-a,f-d,v-m,T-E).normalize(),n)i[4].setComponents(l,h,g,_).normalize(),i[5].setComponents(c-l,f-h,v-g,T-_).normalize();else if(i[4].setComponents(c-l,f-h,v-g,T-_).normalize(),t===ft)i[5].setComponents(c+l,f+h,v+g,T+_).normalize();else if(t===hi)i[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bt.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bt)}intersectsSprite(e){bt.center.set(0,0,0);let t=Ml.distanceTo(e.center);return bt.radius=.7071067811865476+t,bt.applyMatrix4(e.matrixWorld),this.intersectsSphere(bt)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ii.x=i.normal.x>0?e.max.x:e.min.x,ii.y=i.normal.y>0?e.max.y:e.min.y,ii.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ii)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Et=class extends pt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tt=class r extends qe{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,m=[],g=n/2,v=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function w(){let _=new x,T=new x,D=0,S=(t-e)/n;for(let C=0;C<=s;C++){let F=[],M=C/s,b=M*(t-e)+e;for(let I=0;I<=i;I++){let A=I/i,P=A*l+a,k=Math.sin(P),O=Math.cos(P);T.x=b*k,T.y=-M*n+g,T.z=b*O,d.push(T.x,T.y,T.z),_.set(k,S,O).normalize(),h.push(_.x,_.y,_.z),f.push(A,1-M),F.push(p++)}m.push(F)}for(let C=0;C<i;C++)for(let F=0;F<s;F++){let M=m[F][C],b=m[F+1][C],I=m[F+1][C+1],A=m[F][C+1];(e>0||F!==0)&&(u.push(M,b,A),D+=3),(t>0||F!==s-1)&&(u.push(b,I,A),D+=3)}c.addGroup(v,D,0),v+=D}function E(_){let T=p,D=new B,S=new x,C=0,F=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*M,0),h.push(0,M,0),f.push(.5,.5),p++;let b=p;for(let I=0;I<=i;I++){let P=I/i*l+a,k=Math.cos(P),O=Math.sin(P);S.x=F*O,S.y=g*M,S.z=F*k,d.push(S.x,S.y,S.z),h.push(0,M,0),D.x=k*.5+.5,D.y=O*.5*M+.5,f.push(D.x,D.y),p++}for(let I=0;I<i;I++){let A=T+I,P=b+I;_===!0?u.push(P,P+1,A):u.push(P+1,P,A),C+=3}c.addGroup(v,C,_===!0?1:2),v+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ne=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new B:new x);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new x,i=[],s=[],o=[],a=new x,l=new ue;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new x)}s[0]=new x,o[0]=new x;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(re(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Jt=class extends Ne{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new B){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bi=class extends Jt{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ns(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var ri=new x,pr=new ns,mr=new ns,gr=new ns,Kt=class extends Ne{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new x){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(ri.subVectors(i[0],i[1]).add(i[0]),c=ri);let d=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(ri.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ri),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),pr.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,m,g),mr.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,m,g),gr.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(pr.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),mr.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),gr.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(pr.calc(l),mr.calc(l),gr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new x().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gs(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function wl(r,e){let t=1-r;return t*t*e}function Al(r,e){return 2*(1-r)*r*e}function El(r,e){return r*r*e}function hn(r,e,t,n){return wl(r,e)+Al(r,t)+El(r,n)}function Tl(r,e){let t=1-r;return t*t*t*e}function Rl(r,e){let t=1-r;return 3*t*t*r*e}function Cl(r,e){return 3*(1-r)*r*r*e}function Il(r,e){return r*r*r*e}function fn(r,e,t,n,i){return Tl(r,e)+Rl(r,t)+Cl(r,n)+Il(r,i)}var Sn=class extends Ne{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fn(e,i.x,s.x,o.x,a.x),fn(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Si=class extends Ne{constructor(e=new x,t=new x,n=new x,i=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new x){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fn(e,i.x,s.x,o.x,a.x),fn(e,i.y,s.y,o.y,a.y),fn(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mn=class extends Ne{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mi=class extends Ne{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wn=class extends Ne{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(hn(e,i.x,s.x,o.x),hn(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},An=class extends Ne{constructor(e=new x,t=new x,n=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new x){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(hn(e,i.x,s.x,o.x),hn(e,i.y,s.y,o.y),hn(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},En=class extends Ne{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new B){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Gs(a,l.x,c.x,u.x,d.x),Gs(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this}},wi=Object.freeze({__proto__:null,ArcCurve:bi,CatmullRomCurve3:Kt,CubicBezierCurve:Sn,CubicBezierCurve3:Si,EllipseCurve:Jt,LineCurve:Mn,LineCurve3:Mi,QuadraticBezierCurve:wn,QuadraticBezierCurve3:An,SplineCurve:En}),Ai=class extends Ne{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wi[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new wi[i.type]().fromJSON(i))}return this}},Rt=class extends Ai{constructor(e){super(),this.type="Path",this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mn(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new wn(this.currentPoint.clone(),new B(e,t),new B(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Sn(this.currentPoint.clone(),new B(e,t),new B(n,i),new B(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new En(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Jt(e,t,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ye=class extends Rt{constructor(e){super(e),this.uuid=Dt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Rt().fromJSON(i))}return this}};function Pl(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=lo(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Nl(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=t;h<i;h+=t){let f=r[h],p=r[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Tn(s,o,t,a,l,c,0),o}function lo(r,e,t,n,i){let s;if(i===Yl(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ws(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ws(o/n|0,r[o],r[o+1],s);return s&&jt(s,s.next)&&(Cn(s),s=s.next),s}function Ct(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(jt(t,t.next)||me(t.prev,t,t.next)===0)){if(Cn(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tn(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Vl(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Ll(r,n,i,s):Dl(r)){e.push(l.i,r.i,c.i),Cn(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Fl(Ct(r),e),Tn(r,e,t,n,i,s,2)):o===2&&Ul(r,e,t,n,i,s):Tn(Ct(r),e,t,n,i,s,1);break}}}function Dl(r){let e=r.prev,t=r,n=r.next;if(me(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,s,o),d=Math.min(a,l,c),h=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&cn(i,a,s,l,o,c,p.x,p.y)&&me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ll(r,e,t,n){let i=r.prev,s=r,o=r.next;if(me(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),m=Math.max(a,l,c),g=Math.max(u,d,h),v=Fr(f,p,e,t,n),w=Fr(m,g,e,t,n),E=r.prevZ,_=r.nextZ;for(;E&&E.z>=v&&_&&_.z<=w;){if(E.x>=f&&E.x<=m&&E.y>=p&&E.y<=g&&E!==i&&E!==o&&cn(a,u,l,d,c,h,E.x,E.y)&&me(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&cn(a,u,l,d,c,h,_.x,_.y)&&me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=v;){if(E.x>=f&&E.x<=m&&E.y>=p&&E.y<=g&&E!==i&&E!==o&&cn(a,u,l,d,c,h,E.x,E.y)&&me(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&cn(a,u,l,d,c,h,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fl(r,e){let t=r;do{let n=t.prev,i=t.next.next;!jt(n,i)&&uo(n,t,t.next,i)&&Rn(n,i)&&Rn(i,n)&&(e.push(n.i,t.i,i.i),Cn(t),Cn(t.next),t=r=i),t=t.next}while(t!==r);return Ct(t)}function Ul(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wl(o,a)){let l=ho(o,a);o=Ct(o,o.next),l=Ct(l,l.next),Tn(o,e,t,n,i,s,0),Tn(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Nl(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=lo(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Gl(c))}i.sort(Ol);for(let s=0;s<i.length;s++)t=Bl(i[s],t);return t}function Ol(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Bl(r,e){let t=kl(r,e);if(!t)return e;let n=ho(t,r);return Ct(n,n.next),Ct(t,t.next)}function kl(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(jt(r,t))return t;do{if(jt(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&co(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Rn(t,r)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&zl(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function zl(r,e){return me(r.prev,r,e.prev)<0&&me(e.next,r,r.next)<0}function Vl(r,e,t,n){let i=r;do i.z===0&&(i.z=Fr(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Hl(i)}function Hl(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Fr(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Gl(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function co(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function cn(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&co(r,e,t,n,i,s,o,a)}function Wl(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Xl(r,e)&&(Rn(r,e)&&Rn(e,r)&&ql(r,e)&&(me(r.prev,r,e.prev)||me(r,e.prev,e))||jt(r,e)&&me(r.prev,r,r.next)>0&&me(e.prev,e,e.next)>0)}function me(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function jt(r,e){return r.x===e.x&&r.y===e.y}function uo(r,e,t,n){let i=oi(me(r,e,t)),s=oi(me(r,e,n)),o=oi(me(t,n,r)),a=oi(me(t,n,e));return!!(i!==s&&o!==a||i===0&&si(r,t,e)||s===0&&si(r,n,e)||o===0&&si(t,r,n)||a===0&&si(t,e,n))}function si(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function oi(r){return r>0?1:r<0?-1:0}function Xl(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&uo(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Rn(r,e){return me(r.prev,r,r.next)<0?me(r,e,r.next)>=0&&me(r,r.prev,e)>=0:me(r,e,r.prev)<0||me(r,r.next,e)<0}function ql(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function ho(r,e){let t=Ur(r.i,r.x,r.y),n=Ur(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ws(r,e,t,n){let i=Ur(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Cn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ur(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yl(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Nr=class{static triangulate(e,t,n=2){return Pl(e,t,n)}},$e=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Xs(e),qs(n,e);let o=e.length;t.forEach(Xs);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,qs(n,t[l]);let a=Nr.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Xs(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function qs(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var In=class r extends qe{constructor(e=new Ye([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ye(i,3)),this.setAttribute("uv",new ye(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:$l,E,_=!1,T,D,S,C;v&&(E=v.getSpacedPoints(u),_=!0,h=!1,T=v.computeFrenetFrames(u,!1),D=new x,S=new x,C=new x),h||(g=0,f=0,p=0,m=0);let F=a.extractPoints(c),M=F.shape,b=F.holes;if(!$e.isClockWise(M)){M=M.reverse();for(let U=0,G=b.length;U<G;U++){let W=b[U];$e.isClockWise(W)&&(b[U]=W.reverse())}}function A(U){let W=10000000000000001e-36,q=U[0];for(let $=1;$<=U.length;$++){let le=$%U.length,ne=U[le],he=ne.x-q.x,pe=ne.y-q.y,_e=he*he+pe*pe,Ie=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(q.x),Math.abs(q.y)),xt=W*Ie*Ie;if(_e<=xt){U.splice(le,1),$--;continue}q=ne}}A(M),b.forEach(A);let P=b.length,k=M;for(let U=0;U<P;U++){let G=b[U];M=M.concat(G)}function O(U,G,W){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(G,W)}let z=M.length;function ee(U,G,W){let q,$,le,ne=U.x-G.x,he=U.y-G.y,pe=W.x-U.x,_e=W.y-U.y,Ie=ne*ne+he*he,xt=ne*_e-he*pe;if(Math.abs(xt)>Number.EPSILON){let Pe=Math.sqrt(Ie),_s=Math.sqrt(pe*pe+_e*_e),ys=G.x-he/Pe,vs=G.y+ne/Pe,Ha=W.x-_e/_s,Ga=W.y+pe/_s,bs=((Ha-ys)*_e-(Ga-vs)*pe)/(ne*_e-he*pe);q=ys+ne*bs-U.x,$=vs+he*bs-U.y;let Ss=q*q+$*$;if(Ss<=2)return new B(q,$);le=Math.sqrt(Ss/2)}else{let Pe=!1;ne>Number.EPSILON?pe>Number.EPSILON&&(Pe=!0):ne<-Number.EPSILON?pe<-Number.EPSILON&&(Pe=!0):Math.sign(he)===Math.sign(_e)&&(Pe=!0),Pe?(q=-he,$=ne,le=Math.sqrt(Ie)):(q=ne,$=he,le=Math.sqrt(Ie/2))}return new B(q/le,$/le)}let J=[];for(let U=0,G=k.length,W=G-1,q=U+1;U<G;U++,W++,q++)W===G&&(W=0),q===G&&(q=0),J[U]=ee(k[U],k[W],k[q]);let V=[],ie,L=J.concat();for(let U=0,G=P;U<G;U++){let W=b[U];ie=[];for(let q=0,$=W.length,le=$-1,ne=q+1;q<$;q++,le++,ne++)le===$&&(le=0),ne===$&&(ne=0),ie[q]=ee(W[q],W[le],W[ne]);V.push(ie),L=L.concat(ie)}let X;if(g===0)X=$e.triangulateShape(k,b);else{let U=[],G=[];for(let W=0;W<g;W++){let q=W/g,$=f*Math.cos(q*Math.PI/2),le=p*Math.sin(q*Math.PI/2)+m;for(let ne=0,he=k.length;ne<he;ne++){let pe=O(k[ne],J[ne],le);Q(pe.x,pe.y,-$),q===0&&U.push(pe)}for(let ne=0,he=P;ne<he;ne++){let pe=b[ne];ie=V[ne];let _e=[];for(let Ie=0,xt=pe.length;Ie<xt;Ie++){let Pe=O(pe[Ie],ie[Ie],le);Q(Pe.x,Pe.y,-$),q===0&&_e.push(Pe)}q===0&&G.push(_e)}}X=$e.triangulateShape(U,G)}let y=X.length,R=p+m;for(let U=0;U<z;U++){let G=h?O(M[U],L[U],R):M[U];_?(S.copy(T.normals[0]).multiplyScalar(G.x),D.copy(T.binormals[0]).multiplyScalar(G.y),C.copy(E[0]).add(S).add(D),Q(C.x,C.y,C.z)):Q(G.x,G.y,0)}for(let U=1;U<=u;U++)for(let G=0;G<z;G++){let W=h?O(M[G],L[G],R):M[G];_?(S.copy(T.normals[U]).multiplyScalar(W.x),D.copy(T.binormals[U]).multiplyScalar(W.y),C.copy(E[U]).add(S).add(D),Q(C.x,C.y,C.z)):Q(W.x,W.y,d/u*U)}for(let U=g-1;U>=0;U--){let G=U/g,W=f*Math.cos(G*Math.PI/2),q=p*Math.sin(G*Math.PI/2)+m;for(let $=0,le=k.length;$<le;$++){let ne=O(k[$],J[$],q);Q(ne.x,ne.y,d+W)}for(let $=0,le=b.length;$<le;$++){let ne=b[$];ie=V[$];for(let he=0,pe=ne.length;he<pe;he++){let _e=O(ne[he],ie[he],q);_?Q(_e.x,_e.y+E[u-1].y,E[u-1].x+W):Q(_e.x,_e.y,d+W)}}}N(),K();function N(){let U=i.length/3;if(h){let G=0,W=z*G;for(let q=0;q<y;q++){let $=X[q];oe($[2]+W,$[1]+W,$[0]+W)}G=u+g*2,W=z*G;for(let q=0;q<y;q++){let $=X[q];oe($[0]+W,$[1]+W,$[2]+W)}}else{for(let G=0;G<y;G++){let W=X[G];oe(W[2],W[1],W[0])}for(let G=0;G<y;G++){let W=X[G];oe(W[0]+z*u,W[1]+z*u,W[2]+z*u)}}n.addGroup(U,i.length/3-U,0)}function K(){let U=i.length/3,G=0;Z(k,G),G+=k.length;for(let W=0,q=b.length;W<q;W++){let $=b[W];Z($,G),G+=$.length}n.addGroup(U,i.length/3-U,1)}function Z(U,G){let W=U.length;for(;--W>=0;){let q=W,$=W-1;$<0&&($=U.length-1);for(let le=0,ne=u+g*2;le<ne;le++){let he=z*le,pe=z*(le+1),_e=G+q+he,Ie=G+$+he,xt=G+$+pe,Pe=G+q+pe;Be(_e,Ie,xt,Pe)}}}function Q(U,G,W){l.push(U),l.push(G),l.push(W)}function oe(U,G,W){Me(U),Me(G),Me(W);let q=i.length/3,$=w.generateTopUV(n,i,q-3,q-2,q-1);ve($[0]),ve($[1]),ve($[2])}function Be(U,G,W,q){Me(U),Me(G),Me(q),Me(G),Me(W),Me(q);let $=i.length/3,le=w.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);ve(le[0]),ve(le[1]),ve(le[3]),ve(le[1]),ve(le[2]),ve(le[3])}function Me(U){i.push(l[U*3+0]),i.push(l[U*3+1]),i.push(l[U*3+2])}function ve(U){s.push(U.x),s.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zl(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new wi[i.type]().fromJSON(i)),new r(n,e.options)}},$l={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new B(s,o),new B(a,l),new B(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],v=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new B(o,1-l),new B(c,1-d),new B(h,1-p),new B(m,1-v)]:[new B(a,1-l),new B(u,1-d),new B(f,1-p),new B(g,1-v)]}};function Zl(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var It=class r extends qe{constructor(e=new Ye([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ye(i,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;$e.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,v=p.length;g<v;g++){let w=p[g];$e.isClockWise(w)===!0&&(p[g]=w.reverse())}let m=$e.triangulateShape(f,p);for(let g=0,v=p.length;g<v;g++){let w=p[g];f=f.concat(w)}for(let g=0,v=f.length;g<v;g++){let w=f[g];i.push(w.x,w.y,0),s.push(0,0,1),o.push(w.x,w.y)}for(let g=0,v=m.length;g<v;g++){let w=m[g],E=w[0]+d,_=w[1]+d,T=w[2]+d;n.push(E,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jl(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function Jl(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Pn=class r extends qe{constructor(e=new An(new x(-1,-1,0),new x(-1,1,0),new x(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new x,l=new x,c=new B,u=new x,d=[],h=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function m(){for(let E=0;E<t;E++)g(E);g(s===!1?t:0),w(),v()}function g(E){u=e.getPointAt(E/t,u);let _=o.normals[E],T=o.binormals[E];for(let D=0;D<=i;D++){let S=D/i*Math.PI*2,C=Math.sin(S),F=-Math.cos(S);l.x=F*_.x+C*T.x,l.y=F*_.y+C*T.y,l.z=F*_.z+C*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function v(){for(let E=1;E<=t;E++)for(let _=1;_<=i;_++){let T=(i+1)*(E-1)+(_-1),D=(i+1)*E+(_-1),S=(i+1)*E+_,C=(i+1)*(E-1)+_;p.push(T,D,C),p.push(D,S,C)}}function w(){for(let E=0;E<=t;E++)for(let _=0;_<=i;_++)c.x=E/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new wi[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Re=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ai(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Kl(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Pt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ei=class extends Pt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ar,endingEnd:Ar}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Er:s=e,a=2*t-n;break;case Tr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Er:o=e,l=2*n-t;break;case Tr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,v=-h*g+2*h*m-h*p,w=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,E=(-1-f)*g+(1.5+f)*m+.5*p,_=f*g-f*m;for(let T=0;T!==a;++T)s[T]=v*o[u+T]+w*o[c+T]+E*o[l+T]+_*o[d+T];return s}},Ti=class extends Pt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Ri=class extends Pt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Oe=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ai(t,this.TimeBufferType),this.values=ai(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ai(e.times,Array),values:ai(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ri(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ti(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ei(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gn:t=this.InterpolantFactoryMethodDiscrete;break;case di:t=this.InterpolantFactoryMethodLinear;break;case li:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gn;case this.InterpolantFactoryMethodLinear:return di;case this.InterpolantFactoryMethodSmooth:return li}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Kl(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===li,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Oe.prototype.ValueTypeName="";Oe.prototype.TimeBufferType=Float32Array;Oe.prototype.ValueBufferType=Float32Array;Oe.prototype.DefaultInterpolation=di;var mt=class extends Oe{constructor(e,t,n){super(e,t,n)}};mt.prototype.ValueTypeName="bool";mt.prototype.ValueBufferType=Array;mt.prototype.DefaultInterpolation=gn;mt.prototype.InterpolantFactoryMethodLinear=void 0;mt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Oe{constructor(e,t,n,i){super(e,t,n,i)}};Ci.prototype.ValueTypeName="color";var Ii=class extends Oe{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="number";var Pi=class extends Pt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)rt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Dn=class extends Oe{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Pi(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var gt=class extends Oe{constructor(e,t,n){super(e,t,n)}};gt.prototype.ValueTypeName="string";gt.prototype.ValueBufferType=Array;gt.prototype.DefaultInterpolation=gn;gt.prototype.InterpolantFactoryMethodLinear=void 0;gt.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Oe{constructor(e,t,n,i){super(e,t,n,i)}};Di.prototype.ValueTypeName="vector";var Li=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fo=new Li,Fi=class{constructor(e){this.manager=e!==void 0?e:fo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui=class extends Xe{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var xr=new ue,Ys=new x,$s=new x,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=Jr,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ys.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ys),$s.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($s),t.updateMatrixWorld(),xr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zs=new ue,an=new x,_r=new x,Br=class extends Or{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),an.setFromMatrixPosition(e.matrixWorld),n.position.copy(an),_r.copy(n.position),_r.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_r),n.updateMatrixWorld(),i.makeTranslation(-an.x,-an.y,-an.z),Zs.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zs,n.coordinateSystem,n.reversedDepth)}},Ln=class extends Ui{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Br}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var is="\\[\\]\\.:\\/",jl=new RegExp("["+is+"]","g"),rs="[^"+is+"]",Ql="[^"+is.replace("\\.","")+"]",ec=/((?:WC+[\/:])*)/.source.replace("WC",rs),tc=/(WCOD+)?/.source.replace("WCOD",Ql),nc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rs),ic=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rs),rc=new RegExp("^"+ec+tc+nc+ic+"$"),sc=["material","materials","bones","map"],kr=class{constructor(e,t,n){let i=n||ae.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ae=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jl,"")}static parseTrackName(e){let t=rc.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);sc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=kr;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kh=new Float32Array(1);var Js=new ue,Je=class{constructor(e,t,n=0,i=1/0){this.ray=new _n(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Js.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Js),this}intersectObject(e,t=!0,n=[]){return zr(e,this,n,t),n.sort(Ks),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)zr(e[i],this,n,t);return n.sort(Ks),n}};function Ks(r,e){return r.distance-e.distance}function zr(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)zr(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var dc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hc=`#ifdef USE_ALPHAHASH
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
#endif`,fc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xc=`#ifdef USE_AOMAP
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
#endif`,_c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yc=`#ifdef USE_BATCHING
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
#endif`,vc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ac=`#ifdef USE_BUMPMAP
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
#endif`,Ec=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ic=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fc=`#define PI 3.141592653589793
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
} // validated`,Uc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nc=`vec3 transformedNormal = objectNormal;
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
#endif`,Oc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gc=`#ifdef USE_ENVMAP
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
#endif`,Wc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xc=`#ifdef USE_ENVMAP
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
#endif`,qc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yc=`#ifdef USE_ENVMAP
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
#endif`,$c=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jc=`#ifdef USE_GRADIENTMAP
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
}`,Qc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lu=`PhysicalMaterial material;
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
#endif`,cu=`struct PhysicalMaterial {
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
}`,uu=`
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vu=`#if defined( USE_POINTS_UV )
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
#endif`,bu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Au=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eu=`#ifdef USE_MORPHTARGETS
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
#endif`,Tu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lu=`#ifdef USE_NORMALMAP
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
#endif`,Fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ku=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zu=`float getShadowMask() {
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
}`,Ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ku=`#ifdef USE_SKINNING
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
#endif`,ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dd=`uniform sampler2D t2D;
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`#include <common>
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
}`,xd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,yd=`#define DISTANCE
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
}`,vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`uniform float scale;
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
}`,Md=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Ad=`uniform vec3 diffuse;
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
}`,Ed=`#define LAMBERT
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
}`,Td=`#define LAMBERT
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
}`,Rd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Id=`#define NORMAL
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
}`,Pd=`#define NORMAL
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
}`,Dd=`#define PHONG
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
}`,Ld=`#define PHONG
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
}`,Fd=`#define STANDARD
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
}`,Ud=`#define STANDARD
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
}`,Nd=`#define TOON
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
}`,Od=`#define TOON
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
}`,Bd=`uniform float size;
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
}`,kd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Vd=`uniform vec3 color;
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
}`,Hd=`uniform float rotation;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:dc,alphahash_pars_fragment:hc,alphamap_fragment:fc,alphamap_pars_fragment:pc,alphatest_fragment:mc,alphatest_pars_fragment:gc,aomap_fragment:xc,aomap_pars_fragment:_c,batching_pars_vertex:yc,batching_vertex:vc,begin_vertex:bc,beginnormal_vertex:Sc,bsdfs:Mc,iridescence_fragment:wc,bumpmap_pars_fragment:Ac,clipping_planes_fragment:Ec,clipping_planes_pars_fragment:Tc,clipping_planes_pars_vertex:Rc,clipping_planes_vertex:Cc,color_fragment:Ic,color_pars_fragment:Pc,color_pars_vertex:Dc,color_vertex:Lc,common:Fc,cube_uv_reflection_fragment:Uc,defaultnormal_vertex:Nc,displacementmap_pars_vertex:Oc,displacementmap_vertex:Bc,emissivemap_fragment:kc,emissivemap_pars_fragment:zc,colorspace_fragment:Vc,colorspace_pars_fragment:Hc,envmap_fragment:Gc,envmap_common_pars_fragment:Wc,envmap_pars_fragment:Xc,envmap_pars_vertex:qc,envmap_physical_pars_fragment:iu,envmap_vertex:Yc,fog_vertex:$c,fog_pars_vertex:Zc,fog_fragment:Jc,fog_pars_fragment:Kc,gradientmap_pars_fragment:jc,lightmap_pars_fragment:Qc,lights_lambert_fragment:eu,lights_lambert_pars_fragment:tu,lights_pars_begin:nu,lights_toon_fragment:ru,lights_toon_pars_fragment:su,lights_phong_fragment:ou,lights_phong_pars_fragment:au,lights_physical_fragment:lu,lights_physical_pars_fragment:cu,lights_fragment_begin:uu,lights_fragment_maps:du,lights_fragment_end:hu,logdepthbuf_fragment:fu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:gu,map_fragment:xu,map_pars_fragment:_u,map_particle_fragment:yu,map_particle_pars_fragment:vu,metalnessmap_fragment:bu,metalnessmap_pars_fragment:Su,morphinstance_vertex:Mu,morphcolor_vertex:wu,morphnormal_vertex:Au,morphtarget_pars_vertex:Eu,morphtarget_vertex:Tu,normal_fragment_begin:Ru,normal_fragment_maps:Cu,normal_pars_fragment:Iu,normal_pars_vertex:Pu,normal_vertex:Du,normalmap_pars_fragment:Lu,clearcoat_normal_fragment_begin:Fu,clearcoat_normal_fragment_maps:Uu,clearcoat_pars_fragment:Nu,iridescence_pars_fragment:Ou,opaque_fragment:Bu,packing:ku,premultiplied_alpha_fragment:zu,project_vertex:Vu,dithering_fragment:Hu,dithering_pars_fragment:Gu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:qu,shadowmap_pars_vertex:Yu,shadowmap_vertex:$u,shadowmask_pars_fragment:Zu,skinbase_vertex:Ju,skinning_pars_vertex:Ku,skinning_vertex:ju,skinnormal_vertex:Qu,specularmap_fragment:ed,specularmap_pars_fragment:td,tonemapping_fragment:nd,tonemapping_pars_fragment:id,transmission_fragment:rd,transmission_pars_fragment:sd,uv_pars_fragment:od,uv_pars_vertex:ad,uv_vertex:ld,worldpos_vertex:cd,background_vert:ud,background_frag:dd,backgroundCube_vert:hd,backgroundCube_frag:fd,cube_vert:pd,cube_frag:md,depth_vert:gd,depth_frag:xd,distanceRGBA_vert:_d,distanceRGBA_frag:yd,equirect_vert:vd,equirect_frag:bd,linedashed_vert:Sd,linedashed_frag:Md,meshbasic_vert:wd,meshbasic_frag:Ad,meshlambert_vert:Ed,meshlambert_frag:Td,meshmatcap_vert:Rd,meshmatcap_frag:Cd,meshnormal_vert:Id,meshnormal_frag:Pd,meshphong_vert:Dd,meshphong_frag:Ld,meshphysical_vert:Fd,meshphysical_frag:Ud,meshtoon_vert:Nd,meshtoon_frag:Od,points_vert:Bd,points_frag:kd,shadow_vert:zd,shadow_frag:Vd,sprite_vert:Hd,sprite_frag:Gd},H={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},po={basic:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new de(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ce([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ce([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ce([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new de(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ce([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ce([H.points,H.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ce([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ce([H.common,H.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ce([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ce([H.sprite,H.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ce([H.common,H.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ce([H.lights,H.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};po.physical={uniforms:Ce([po.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ft=(1+Math.sqrt(5))/2,Qt=1/Ft,c_=[new x(-Ft,Qt,0),new x(Ft,Qt,0),new x(-Qt,0,Ft),new x(Qt,0,Ft),new x(0,Ft,-Qt),new x(0,Ft,Qt),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];var u_=new Float32Array(16),d_=new Float32Array(9),h_=new Float32Array(4);var f_={[Hr]:Gr,[Wr]:Yr,[Xr]:$r,[mn]:qr,[Gr]:Hr,[Yr]:Wr,[$r]:Xr,[qr]:mn};function mo({model:r,scene:e}){if(!r?.isObject3D||!e?.isObject3D)throw new TypeError("R8.3 requires the source model and scene");r.updateWorldMatrix(!0,!0);let t=r.getObjectByName("Vertical_facade_fins"),n=r.getObjectByName("A2_FUTURE_FACADE_RIBBONS");if(!t||!n)throw Error("R8.3 facade requires the actual A1 fins and A2 sail features");let i=new j;i.name="R83_FACADE_ACCENTS",i.userData={r83Facade:!0,category:"facade",conceptOnly:!0,professionalApproval:!1};let s=new j,o=new j,a=new j,l=new j;s.name="R83_A1_ACCENTS",o.name="R83_A2_ACCENTS",a.name="R83_A1_DAYTIME_SECOND_SKIN",l.name="R83_A2_DAYTIME_SECOND_SKIN",i.add(s,o);let c=new At(1,1,1),u={aqua:new Re({color:6602700,emissive:2741993,emissiveIntensity:.22,metalness:.4,roughness:.32}),gold:new Re({color:13217401,emissive:16766603,emissiveIntensity:.17,metalness:.5,roughness:.35})},d=[],h={A1:new Re({color:12902105,metalness:.68,roughness:.29}),A2:new Re({color:9555664,metalness:.66,roughness:.28})},f=[];function p(b,I,A,P,k,O){let z=Math.max(P.min.y+1.5,6),ee=P.max.y-1.5;if(!(ee-z>10)||![k,z,ee,P.min.z,P.max.z].every(Number.isFinite))return;let J=O<0?P.min.z:P.max.z,V=[0,.25,.5,.75,1].map(L=>new x(k+(I==="A1"?.95:1.4)*Math.sin(Math.PI*L),z+(ee-z)*L,J+O*(.32+.55*Math.sin(Math.PI*L)))),ie=new ge(new Pn(new Kt(V),48,.17,6,!1),h[I]);ie.name="R83_"+I+"_DAYTIME_CURVE_"+f.length,ie.userData={r83Facade:!0,r83DaytimeCandidate:!0,category:"facade",conceptOnly:!0,sourceFeature:A.name,tower:I,professionalApproval:!1,notForConstruction:!0},b.add(ie),f.push({name:ie.name,tower:I,sourceFeature:A.name,sourceWorldBounds:[P.min.x,P.min.y,P.min.z,P.max.x,P.max.y,P.max.z],points:V.map(L=>L.toArray()),status:"VISUAL_CANDIDATE",fixing:"UNASSESSED",wind:"UNASSESSED",fire:"UNASSESSED",maintenance:"UNASSESSED"})}function m(b,I,A,P,k,O,z){let ee=Math.max(P.min.y,4.8),J=P.max.y-.1;if(!(J>ee)||![k,O,ee,J].every(Number.isFinite))return;let V=new ge(c,u[z]);V.name="R83_"+I+"_"+z.toUpperCase()+"_ACCENT_"+d.length,V.position.set(k,(ee+J)/2,O),V.scale.set(.25,J-ee,.09),V.userData={r83Facade:!0,category:"facade",conceptOnly:!0,tower:I,sourceFeature:A.name,professionalApproval:!1},b.add(V),d.push({name:V.name,tower:I,color:z,sourceFeature:A.name,worldBounds:[P.min.x,P.min.y,P.min.z,P.max.x,P.max.y,P.max.z],position:V.position.toArray(),length:J-ee})}let g=[];t.traverse(b=>{if(!b.isMesh)return;let I=new ce().setFromObject(b,!0),A=I.getSize(new x),P=I.getCenter(new x);A.y>20&&A.x<.5&&A.z<.5&&Math.abs(P.z)>15.6&&g.push({o:b,b:I,c:P})}),g.sort((b,I)=>b.c.z-I.c.z||b.c.x-I.c.x);let v=0;for(let b of[-1,1]){let I=g.filter(P=>Math.sign(P.c.z)===b),A=[-12.8,-6.4,6.4,12.8];for(let P=0;P<A.length;P++){let k=I.filter(z=>Math.abs(z.c.x-A[P])<.5);if(!k.length)continue;let O=k[0];m(s,"A1",O.o,O.b,O.c.x,b<0?O.b.min.z-.06:O.b.max.z+.06,P%2?"gold":"aqua"),p(a,"A1",O.o,O.b,O.c.x,b),v++}}let w=0;if(n.traverse(b=>{if(!b.isMesh||!/^(North|South)[_ ]silver[_ ]sail(?:_\d+)?$/i.test(b.name))return;let I=new ce().setFromObject(b,!0),A=I.getSize(new x),P=/^North/i.test(b.name)?-1:1;if(!(A.y<5||A.x<5||A.z>1))for(let[k,O]of[[.12,"aqua"],[.84,"gold"]]){let z=I.min.x+A.x*k;m(o,"A2",b,I,z,P<0?I.min.z-.06:I.max.z+.06,O),p(l,"A2",b,I,z,P),w++}}),v<4||w<4||f.length<v+w){c.dispose(),Object.values({...u,...h}).forEach(b=>b.dispose());for(let b of[a,l])b.traverse(I=>{I.isMesh&&I.geometry.dispose()});throw Error("R8.3 source facade envelopes are incomplete")}s.add(a),o.add(l),e.add(i);let E=!1,_="day",T=!0;function D(){a.visible=l.visible=T&&_==="day",i.userData.daytimeCandidateVisible=a.visible}function S(b){if(!["day","sunset","night"].includes(b))throw Error("Unknown R8.3 light mode");_=b;let I={day:[.22,.17],sunset:[.8,.65],night:[1.6,1.15]}[b];u.aqua.emissiveIntensity=I[0],u.gold.emissiveIntensity=I[1],i.userData.mode=b,D()}function C(b){T=!!b,D()}function F(b){i.visible=["whole","a1whole","a2whole"].includes(b),s.visible=b==="whole"||b==="a1whole",o.visible=b==="whole"||b==="a2whole",i.userData.currentView=b}function M(){if(!E){E=!0,i.removeFromParent(),c.dispose();for(let b of[a,l])b.traverse(I=>{I.isMesh&&I.geometry.dispose()});Object.values({...u,...h}).forEach(b=>b.dispose()),i.clear()}}return S("day"),F("whole"),{group:i,setMode:S,setView:F,setDaytimeEnabled:C,dispose:M,stats:{fixtures:d.length,a1:v,a2:w,records:d,daytimeCandidates:f.length,daytimeRecords:f,sourceGeometryModified:!1,professionalApproval:!1},get mode(){return _},get daytimeEnabled(){return T}}}function Wd({scene:r,renderer:e,facade:t,invalidate:n=()=>{}}){if(!r||!e)throw Error("R8.3 lighting requires the active scene and renderer");let i=r.children.filter(h=>h.isHemisphereLight||h.isDirectionalLight||h.isAmbientLight).map(h=>({light:h,intensity:h.intensity,color:h.color.clone(),groundColor:h.groundColor?.clone()})),s=r.background?.clone?.()??r.background,o=e.getClearColor(new de).clone(),a=e.getClearAlpha(),l=e.toneMappingExposure,c="day";function u(h){if(!["day","sunset","night"].includes(h))throw Error("Unknown R8.3 lighting mode");c=h;for(let f of i){let{light:p,intensity:m,color:g,groundColor:v}=f;p.color.copy(g),v&&p.groundColor.copy(v),h==="day"?p.intensity=m:h==="sunset"?(p.intensity=m*(p.isDirectionalLight?.72:.75),p.isDirectionalLight&&p.color.set("#ffd7aa")):(p.intensity=m*(p.isDirectionalLight?.4:p.isHemisphereLight?.46:.58),p.isDirectionalLight&&p.color.set("#a9bedf"),p.isHemisphereLight&&p.color.set("#aec7e0"))}return r.background=h==="day"?s:new de(h==="sunset"?"#796979":"#14263e"),h==="day"?e.setClearColor(o,a):e.setClearColor(h==="sunset"?"#796979":"#14263e",a),e.toneMappingExposure=l,t?.setMode(h),n("r83-lighting"),c}function d(){u("day")}return{setMode:u,dispose:d,get mode(){return c}}}function go({api:r,facade:e}){if(!r?.models?.whole||!r.renderer)throw Error("R8.3 main viewer is not ready");let t=r.models.whole.parent,n=document.querySelector("#canvas")||r.renderer.domElement.parentElement,i=document.querySelector("#r7-light");if(!t||!n)throw Error("R8.3 viewer host is missing");let s=g=>(window.HAIXU_R828_UI?.renderCadence||r.renderCadence)?.invalidate?.(g),o=Wd({scene:t,renderer:r.renderer,facade:e,invalidate:s}),a=document.createElement("div");a.id="r83LightingControl",a.setAttribute("role","group"),a.setAttribute("aria-label","\u5EFA\u7B51\u7167\u660E\u573A\u666F");let l=document.createElement("button");l.id="r83NightToggle",l.type="button",l.setAttribute("aria-pressed","false"),a.append(l);let c=document.createElement("span");c.id="r83LightingStatus",c.setAttribute("role","status"),a.append(c),n.append(a);let u=document.createElement("style");u.textContent="#r83LightingControl{position:absolute;z-index:8;top:14px;right:14px;display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:12px;background:#f9fbf4ed;box-shadow:0 4px 20px #102b2e35;color:#29463f;font:12px system-ui}#r83NightToggle{border:0;border-radius:8px;padding:9px 13px;background:#183c4b;color:white;cursor:pointer;font:600 13px system-ui}#r83NightToggle:focus-visible{outline:3px solid #e3aa47;outline-offset:2px}@media(max-width:700px){#r83LightingControl{top:8px;right:8px;gap:4px}#r83LightingStatus{font-size:10px}#r83NightToggle{padding:8px 10px;font-size:12px}}",document.head.append(u);function d(){e?.setView(r.state.view),s("r83-view")}function h(g){o.setMode(g),i&&(i.value=g),document.body.dataset.r83Light=g,document.body.dataset.r7Light=g;let v=g==="night";return l.textContent=v?"\u5207\u6362\u65E5\u666F":"\u5207\u6362\u591C\u666F",l.setAttribute("aria-pressed",String(v)),c.textContent=g==="night"?"\u591C\u666F\u6982\u5FF5":g==="sunset"?"\u65E5\u843D\u6982\u5FF5":"\u65E5\u666F",g}l.onclick=()=>h(o.mode==="night"?"day":"night");let f=()=>h(i.value);i?.addEventListener("change",f);let p=new MutationObserver(d);p.observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),d(),h("day"),document.body.dataset.r83LightingReady="true";let m={setMode:h,syncView:d,lighting:o,dispose(){p.disconnect(),i?.removeEventListener("change",f),o.dispose(),a.remove(),u.remove()}};return window.HAIXU_R83_LIGHT=m,m}function xo({api:r,facade:e}){if(!r?.models?.whole||!e?.setDaytimeEnabled)throw Error("R8.3 daytime facade requires the active viewer");let t=document.querySelector("#canvas")||r.renderer.domElement.parentElement;if(!t)throw Error("R8.3 daytime facade host is missing");let n=document.createElement("div");n.id="r83DaytimeFacadeControl",n.setAttribute("role","group"),n.setAttribute("aria-label","\u65B9\u5411 B \u767D\u5929\u66F2\u7EBF\u6B21\u8868\u76AE\u6982\u5FF5");let i=document.createElement("button");i.type="button",i.id="r83DaytimeFacadeToggle";let s=document.createElement("span");s.textContent="\u65B9\u5411 B \u8DEF\u5F84 1 \xB7 \u4EC5\u89C6\u89C9\u5019\u9009",n.append(i,s),t.append(n);let o=document.createElement("style");o.textContent="#r83DaytimeFacadeControl{position:absolute;z-index:8;top:70px;right:14px;display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:12px;background:#f9fbf4ed;box-shadow:0 4px 20px #102b2e35;color:#29463f;font:12px system-ui}#r83DaytimeFacadeToggle{border:0;border-radius:8px;padding:9px 13px;background:#1d5960;color:white;cursor:pointer;font:600 13px system-ui}#r83DaytimeFacadeToggle:focus-visible{outline:3px solid #e3aa47;outline-offset:2px}@media(max-width:700px){#r83DaytimeFacadeControl{top:58px;right:8px;gap:4px}#r83DaytimeFacadeControl span{font-size:10px}#r83DaytimeFacadeToggle{padding:8px 10px;font-size:12px}}",o.textContent+="#r83DaytimeFacadeControl[hidden]{display:none}",document.head.append(o);let a=d=>(window.HAIXU_R828_UI?.renderCadence||r.renderCadence)?.invalidate?.(d);function l(){let d=["whole","a1whole","a2whole"].includes(r.state.view)&&e.mode==="day";n.hidden=!d,i.textContent=e.daytimeEnabled?"\u9690\u85CF\u66F2\u7EBF\u8868\u76AE":"\u663E\u793A\u66F2\u7EBF\u8868\u76AE",i.setAttribute("aria-pressed",String(e.daytimeEnabled)),document.body.dataset.r83DaytimeFacade=d&&e.daytimeEnabled?"visible":"hidden"}i.onclick=()=>{e.setDaytimeEnabled(!e.daytimeEnabled),l(),a("r83-daytime-facade")};let c=new MutationObserver(l);c.observe(document.body,{attributes:!0,attributeFilter:["data-view","data-r83-light"]}),l();let u={control:n,button:i,sync:l,dispose(){c.disconnect(),n.remove(),o.remove()}};return window.HAIXU_R83_DAY_FACADE=u,u}function _o({api:r,review:e}){if(!e||document.getElementById("r83BridgeFireNotice"))return;if(e.stageGate?.status!=="BLOCKED"||e.professionalApproval!==!1||e.bridges?.length!==2)throw Error("R8.3 bridge/fire review changed; inspect evidence before publishing");let t=new Map(e.bridges.map(d=>[`link${d.floor}`,d])),n=document.getElementById("stage");if(!n)throw Error("Bridge/fire notice requires the main viewer stage");let i=document.createElement("aside");i.id="r83BridgeFireNotice",i.hidden=!0,i.setAttribute("aria-label","\u8FDE\u6865\u4E13\u4E1A\u8BC1\u636E\u72B6\u6001");let s=document.createElement("strong"),o=document.createElement("p"),a=document.createElement("small"),l=document.createElement("a");l.textContent="\u67E5\u770B\u9010\u6865\u4E0E\u6D88\u9632\u53F0\u8D26 \u2197",l.target="_blank",l.rel="noopener",i.append(s,o,a,l),n.append(i);let c=document.createElement("style");c.textContent="#r83BridgeFireNotice:not([hidden]){display:grid;gap:5px;position:absolute;z-index:8;top:12px;left:12px;max-width:min(365px,calc(100% - 24px));padding:12px 14px;background:#fff8e9f5;border-left:4px solid #a66a1c;border-radius:8px;box-shadow:0 4px 16px #24352b28;color:#563811;font-size:12px;line-height:1.4}#r83BridgeFireNotice strong{font-size:14px}#r83BridgeFireNotice p{margin:0}#r83BridgeFireNotice small{color:#70583c}#r83BridgeFireNotice a{font-weight:700;color:#0a6670}@media(max-width:700px){#r83BridgeFireNotice:not([hidden]){top:8px;left:8px;max-width:min(320px,calc(100% - 16px));padding:9px 10px;font-size:11px}#r83BridgeFireNotice strong{font-size:12px}}",document.head.append(c);function u(){let d=t.get(r.state.view);if(i.hidden=!d,!d)return;s.textContent=`${d.floor}F \u8FDE\u6865 \xB7 \u4E13\u4E1A\u8BC1\u636E\u672A\u9F50`,o.textContent=`${d.modelEvidence.checkedClearance_m.width} m \u5C40\u90E8\u901A\u884C\u5E26\u4EC5\u901A\u8FC7\u6A21\u578B\u68C0\u67E5\uFF1B\u652F\u5EA7\u53CD\u529B\u3001\u4F4D\u79FB\u548C\u9632\u706B\u5206\u9694\u672A\u6838\u3002\u8FDE\u6865\u4E0D\u8BA1\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002`,a.textContent=`\u5F85\u63D0\u8D44\uFF1A${d.blockerIds.join(" / ")}`;let h=`bridge-fire-r83.html#bridge${d.floor}`;l.href=location.protocol==="file:"?new URL(h,location.href).href:`/${h}`}return new MutationObserver(u).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),u(),window.HAIXU_R83_BRIDGE_FIRE={notice:i,sync:u},{notice:i,sync:u}}function yo(){if(!window.R83_DATA||document.getElementById("r83PriorityOpen"))return;let r=document.querySelector(".r827-header-actions"),e=document.getElementById("r827NavigationPanel");if(!r||!e)throw Error("R8.3 priority entry requires the active viewer shell");let t="./r83-priorities.html",n=document.createElement("a");n.id="r83PriorityOpen",n.className="r827-button",n.href=t,n.target="_blank",n.rel="noopener",n.setAttribute("aria-label","\u67E5\u770B R8.3 \u56DB\u9879\u9AD8\u4F18\u5148\u7EA7\u6539\u8FDB"),n.innerHTML='<span class="r83-priority-wide">\u56DB\u9879\u6539\u8FDB</span><span class="r83-priority-short">\u6539\u8FDB</span>',r.prepend(n);let i=document.createElement("section");i.id="r83PriorityCard",i.setAttribute("aria-label","R8.3 \u9AD8\u4F18\u5148\u7EA7\u5DE5\u4F5C"),i.innerHTML='<strong>R8.3 \xB7 \u56DB\u9879\u9AD8\u4F18\u5148\u7EA7</strong><p>\u65B9\u5411 B \u5916\u5F62\u3001A2 22\u201324F\u3001\u540E\u52E4\u8FD0\u8F93\u3001\u6865\u5ECA\u4E0E\u6D88\u9632\u3002\u67E5\u770B\u6BD4\u9009\u548C\u5F85\u6838\u8D44\u6599\u3002</p><a href="'+t+'" target="_blank" rel="noopener">\u6253\u5F00\u6539\u8FDB\u5DE5\u4F5C\u53F0 \u2197</a>',e.prepend(i);let s=document.createElement("style");return s.textContent="#r83PriorityCard{padding:13px;margin:12px 0;background:#eaf2f0;border:1px solid #aec9c6;border-radius:10px;color:#1e4547}#r83PriorityCard strong{font-size:14px}#r83PriorityCard p{font-size:12px;line-height:1.6}#r83PriorityCard a{font-size:12px;color:#12636b;font-weight:700}#r83PriorityOpen{background:#1c5360;color:#fff;border-color:#1c5360}#r83PriorityOpen:hover{background:#246879;color:#fff}.r83-priority-short{display:none}@media(max-width:700px){body[data-r83-shell] header{gap:4px;padding:0 7px}body[data-r83-shell] header>b{font-size:14px;letter-spacing:0}body[data-r83-shell] .r827-header-actions{gap:2px}body[data-r83-shell] .r827-header-actions .r827-button{padding:5px 7px;min-height:34px;font-size:10px}.r83-priority-wide{display:none}.r83-priority-short{display:inline}}",document.head.append(s),document.body.dataset.r83PrioritiesReady="true",{url:t,entry:n,card:i}}function vo({api:r,select:e,specialist:t=!1}){let n=window.R8214_DATA;if(!n)return;let i=new Set(["a2f22","a2f23","a2f24"]);if(document.getElementById("r8214Panel"))return;let o=document.querySelector(t?"aside":"#r827NavigationPanel")||document.querySelector("aside")||document.body,a=document.createElement("section");a.id="r8214Panel",a.className="r828-interior-updates",a.setAttribute("aria-label","R8.2.14 \u9910\u5385\u4E0E\u5DE5\u7A0B\u534F\u8C03");let l=document.createElement("h3");l.textContent="R8.2.14 \xB7 \u5458\u5DE5\u9910\u5385\u4E0E\u5DE5\u7A0B\u534F\u8C03",a.append(l);let c=document.createElement("p");c.textContent="4F\u9910\u538548\u2192120\u5E2D\u3002\u4E94\u6279\u5EA7\u4F4D\u53EF\u5BB9\u7EB3498\u4E2A\u603B\u90E8\u5C97\u4F4D\uFF1B\u53A8\u623F\u3001\u7535\u68AF\u548C\u540E\u52E4\u8FD0\u8425\u4ECD\u5F85\u9A8C\u8BC1\u3002",a.append(c);let u=document.createElement("button");u.id="r8214DiningFocus",u.className="r827-button",u.textContent="\u67E5\u770B4F\u65B0\u9910\u5385",a.append(u);let d=document.createElement("a");d.id="r8214DiningPlan",d.href="/drawings/R8214/a2f4.svg",d.textContent="120\u5E2D\u7C73\u5236\u5E73\u9762 \u2197",d.target="_blank",d.rel="noopener",a.append(d);let h=document.createElement("a");h.id="r8214Coordination",h.href=location.protocol==="file:"?new URL((location.pathname.includes("/\u4E13\u9879\u67E5\u770B\u5668/")?"../":"./")+"\u5DE5\u7A0B\u534F\u8C03\u8BB0\u5F55.html",location.href).href:"/coordination-r8214.html",h.textContent="\u95EE\u9898\u3001\u8FD0\u8425\u65B9\u6848\u4E0E\u4E13\u4E1A\u5F85\u529E \u2197",h.target="_blank",h.rel="noopener",a.append(h);let f=document.createElement("a");f.id="r8214PlanReview",f.href=location.protocol==="file:"?new URL((location.pathname.includes("/\u4E13\u9879\u67E5\u770B\u5668/")?"../":"./")+"a2-22-24-review-r83.html",location.href).href:"/a2-22-24-review-r83.html",f.textContent="A2 22\u201424F \u8865\u56FE\u6838\u5BF9 \u2197",f.target="_blank",f.rel="noopener",a.append(f);let p=document.createElement("p");p.textContent="SV1\u4FDD\u6301\u64A4\u56DE\uFF1B22\u201424F\u7F3A\u5B8C\u6574\u5E73\u9762\uFF1B\u6865\u5ECA\u7ED3\u6784\u3001\u5168\u697C\u6D88\u9632\u53CA\u65E0\u969C\u788D\u5C1A\u672A\u786E\u8BA4\u3002",a.append(p),o.prepend(a);let m=document.createElement("p");m.id="r8214MissingPlanWarning",m.hidden=!0,m.setAttribute("role","status"),document.querySelector(t?"#canvas":"#stage")?.append(m);let g=document.createElement("style");g.textContent="#r8214Panel{padding:12px;margin:12px 0;background:#eef3eb;border:1px solid #c3d2c0;border-radius:10px;color:#294137}#r8214Panel h3{font-size:15px}#r8214Panel p{font-size:12px;line-height:1.7}#r8214Panel a{display:block;margin:10px 0;font-size:13px}#r8214MissingPlanWarning:not([hidden]){display:block;position:absolute;z-index:8;top:64px;left:14px;max-width:min(390px,calc(100% - 28px));margin:0;padding:10px 12px;border-left:4px solid #b76a13;border-radius:7px;background:#fff1d9f5;color:#694008;font-size:12px;line-height:1.45;box-shadow:0 4px 16px #2c2a1629}",document.head.append(g),u.onclick=async()=>{await e("a2f4"),t||document.getElementById("r827Top")?.click()};for(let w of r.VIEWS||[])w.id==="a2f4"?(w.cn="A2 4F \u5458\u5DE5\u9910\u5385 \xB7 120\u5E2D",w.sub="R8.2.14 \xB7 30\u5F20\u56DB\u4EBA\u684C / \u53A8\u623F\u53CA\u539F\u914D\u5957\u4FDD\u7559",w.desc="\u5728\u56DB\u4E2A\u65E2\u6709\u9910\u996E\u533A\u8C03\u6574\u771F\u5B9E\u684C\u6905\u81F3120\u5E2D\u3002\u6309\u4E94\u6279\u9884\u7EA6\u7684\u5EA7\u4F4D\u5BB9\u91CF\u6539\u5584\uFF0C\u53A8\u623F\u3001\u7535\u68AF\u53CA\u540E\u52E4\u4ECD\u9700\u9A8C\u8BC1\u3002",w.note="1.2m\u5C40\u90E8\u901A\u9053\u4E0E0.5m\u62C9\u6905\u68C0\u67E5\u4E0D\u4EE3\u8868\u5168\u697C\u6D88\u9632\u6216\u65E0\u969C\u788D\u8BA4\u8BC1\u3002"):i.has(w.id)?(w.cn=`A2 ${w.id.slice(3)}F \xB7 \u5B8C\u6574\u5E73\u9762\u5F85\u8865`,w.sub="\u73B0\u67093D\u6A21\u578B\u53EF\u67E5\u770B\uFF1B\u5B8C\u6574\u6D3B\u52A8\u5E73\u9762\u548C\u9010\u5C42\u6838\u5BF9\u672A\u5B8C\u6210",w.desc="\u5899\u4F53\u3001\u6838\u5FC3\u7B52\u548C\u5BB6\u5177\u4EC5\u4E3A\u5F53\u524D\u6A21\u578B\u793A\u610F\u3002\u7F3A\u5C11\u53EF\u6838\u5BF9\u7684\u5206\u533A\u3001\u67F1\u3001\u95E8\u3001\u8DEF\u7EBF\u3001\u9762\u79EF\u4E0E\u8BBE\u8BA1\u5CF0\u503C\u4EBA\u6570\u3002",w.note="UNASSESSED\uFF1A\u672A\u5B8C\u6210\u6D88\u9632\u758F\u6563\u3001\u65E0\u969C\u788D\u548C\u673A\u7535\u6838\u9A8C\u3002"):["whole","a1whole","a2whole"].includes(w.id)&&(w.sub="R8.2.14 \xB7 4F\u9910\u5385\u6269\u5BB9\u4E0E\u5DE5\u7A0B\u534F\u8C03",w.note="120\u5E2D\u9910\u5385\uFF1B\u5168\u697C\u5DE5\u7A0B\u95EE\u9898\u4ECD\u6709\u4E13\u4E1A\u5F85\u529E\u3002SV1\u64A4\u56DE\uFF0C22\u201424F\u672A\u8986\u76D6\u3002");function v(){let w=t?r.state.id:r.state.view;m.hidden=!i.has(w),m.hidden||(m.textContent=`A2 ${w.slice(3)}F\uFF1A\u73B0\u67093D\u6A21\u578B\u4EC5\u4F5C\u793A\u610F\uFF0C\u5B8C\u6574\u6D3B\u52A8\u5E73\u9762\u3001\u6D88\u9632\u758F\u6563\u548C\u65E0\u969C\u788D\u4ECD\u672A\u6838\u9A8C\u3002`)}new MutationObserver(v).observe(document.body,{attributes:!0,attributeFilter:t?["data-floor"]:["data-view"]}),v(),window[t?"HAIXU_R8214_SPECIAL":"HAIXU_R8214_UI"]={data:n,focusDining:u.onclick,syncPlanWarning:v},document.body.dataset.r8214Ready="true"}var Xd="/special/\u6D77\u5E8F_R8.2.12_20F\u9AD8\u7BA1\u529E\u516C\u5BA4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html",st={ALL:{label:"20F\u603B\u89C8",zones:["PROJECT","FOCUS","MEET","E2",...Array.from({length:6},(r,e)=>"DIRECTOR_"+e)]},CEO:{label:"CEO\u529E\u516C\u5BA4",zones:["PROJECT"]},CTO:{label:"CTO\u529E\u516C\u5BA4",zones:["FOCUS"]},...Object.fromEntries(Array.from({length:6},(r,e)=>["DIRECTOR_"+e,{label:["COO","CFO","CPO","\u7814\u53D1\u5E73\u53F0\u4E3B\u7BA1","\u56FD\u9645\u4E1A\u52A1\u4E3B\u7BA1","\u6218\u7565\u4E0E\u6CD5\u52A1\u4E3B\u7BA1"][e],zones:["DIRECTOR_"+e]}])),STRATEGY:{label:"\u7B56\u7565\u4F1A\u8BAE",zones:["MEET"]},BOARD:{label:"\u8463\u4E8B\u4F1A\u8BAE\u5BA4",zones:["E2"]}};function Ni(r,e="ALL"){let t=st[e];if(!t||r?.id!=="a2f20"||!Number.isFinite(r.elevation))throw Error("Invalid executive focus");let n=t.zones.flatMap(i=>{let s=r.zones?.find(o=>o.id===i);if(!s?.poly?.length)throw Error("Missing executive zone "+i);return s.poly});if(n.some(i=>i.length!==2||!i.every(Number.isFinite)))throw Error("Invalid executive zone points");return{min:[Math.min(...n.map(i=>i[0])),r.elevation,Math.min(...n.map(i=>i[1]))],max:[Math.max(...n.map(i=>i[0])),r.elevation+2.75,Math.max(...n.map(i=>i[1]))]}}function bo(r,e="ALL",{aspect:t=1.6,fov:n=48}={}){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0&&n<180))throw Error("Invalid executive camera");let i=Ni(r,e),s=new ce(new x().fromArray(i.min),new x().fromArray(i.max)),o=s.getCenter(new x),a=new x(0,1,.16).normalize(),l=new x().crossVectors(new x(0,1,0),a).normalize(),c=new x().crossVectors(a,l),u=Math.tan(Lt.degToRad(n/2)),d=0;for(let h of[s.min.x,s.max.x])for(let f of[s.min.y,s.max.y])for(let p of[s.min.z,s.max.z]){let m=new x(h,f,p).sub(o);d=Math.max(d,m.dot(a)+Math.max(Math.abs(m.dot(l))/(u*t),Math.abs(m.dot(c))/u)*1.12+.3)}return{target:o.toArray(),position:o.clone().addScaledVector(a,d).toArray(),region:i}}function qd(r,e,t,n="ALL"){let i=Ni(t,n),s=new Map,o=new Je,a=l=>{for(let c=l;c;c=c.parent)if(!c.visible)return!1;return!0};return r.traverse(l=>{if(!l.isMesh||!a(l))return;let c;for(let d=l;d;d=d.parent)if(d.userData.r8212&&d.userData.role){c=d;break}if(!c)return;l.geometry.boundingBox||l.geometry.computeBoundingBox();let u=l.geometry.boundingBox.getCenter(new x).applyMatrix4(l.matrixWorld);u.x<i.min[0]||u.x>i.max[0]||u.z<i.min[2]||u.z>i.max[2]||(s.has(c.uuid)||s.set(c.uuid,{feature:c,meshes:[]}),s.get(c.uuid).meshes.push(l))}),[...s.values()].map(({feature:l,meshes:c})=>{function u(d,h){h.applyMatrix4(d.matrixWorld);let f=h.clone().project(e);if(Math.abs(f.x)>1||Math.abs(f.y)>1||Math.abs(f.z)>1)return!1;o.set(e.position,h.clone().sub(e.position).normalize()),o.far=e.position.distanceTo(h)+.025;let p=o.intersectObject(r,!0).find(m=>a(m.object));for(let m=p?.object;m;m=m.parent)if(m===l)return!0;return!1}for(let d of c){if(u(d,d.geometry.boundingBox.getCenter(new x)))return{role:l.userData.role,name:l.name,visible:!0};let h=d.geometry.attributes.position,f=d.geometry.index,p=(f?.count||h.count)/3,m=Math.max(1,Math.floor(p/8));for(let g=0;g<p;g+=m){let v=new x;for(let w=0;w<3;w++)v.add(new x().fromBufferAttribute(h,f?f.getX(g*3+w):g*3+w));if(u(d,v.multiplyScalar(1/3)))return{role:l.userData.role,name:l.name,visible:!0}}}return{role:l.userData.role,name:l.name,visible:!1}})}function So({api:r}){if(!window.R8212_DATA)return;let e=r.VIEWS.find(t=>t.id==="a2f20");e&&(e.cn="A2 20F \u9AD8\u7EA7\u7BA1\u7406\u5C42",e.sub="R8.2.12 \xB7 8\u95F4\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D \xB7 \u529E\u516C\u3001\u4F1A\u5BA2\u4E0E\u4F1A\u8BAE\u914D\u5957",e.desc="CEO\u529E\u516C\u4E0E\u4F1A\u5BA2\u91CD\u6392\u3001\u8865\u9F50\u56DB\u5E2D\u5C0F\u4F1A\u6905\u30018\u4E2A\u5DE5\u4F5C\u5C4F\u30016\u7EC4\u4E3B\u7BA1\u8D44\u6599\u67DC\u3001\u7B56\u7565\u4F1A\u8BAEAV\u4E0E\u8463\u4E8B\u4F1A\u4F4E\u67DC\u3002\u4FDD\u7559\u5176\u4ED6\u697C\u5C42\u4E0E\u516C\u5171\u536B\u751F\u95F4\u3002",e.note="\u6982\u5FF5\u5E03\u7F6E\uFF1B\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002");for(let t of["whole","a1whole","a2whole"]){let n=r.VIEWS.find(i=>i.id===t);n&&(n.sub="R8.2.12 \xB7 A2 20F\u9AD8\u7BA1\u529E\u516C\u5BA4 \xB7 \u603B\u89C8\u5916\u89C2 / \u697C\u5C42\u5B8C\u6574")}}function Yd({api:r,specialist:e=!1,select:t,apply:n,cadence:i,container:s,toolbar:o}){let a=window.R8212_DATA;if(!a)return;let l=a.plans.find(_=>_.id==="a2f20");if(!l)throw Error("Executive plan missing");let c=_=>document.querySelector(_),u=()=>e?r.state.id:r.state.view,d=document.createElement("style");d.textContent='.r8212-executive{padding:13px;margin:12px 0;border:1px solid #c9bba5;border-radius:10px;background:#f5f1e8}.r8212-executive h3{font-size:14px;margin:0 0 8px}.r8212-executive p,.r8212-executive small{font-size:12px;line-height:1.65}.r8212-areas{display:flex;flex-wrap:wrap;gap:5px}.r8212-areas button[aria-pressed="true"]{background:#63523a;color:white}.r8212-executive small{display:block;color:#6e685b}',document.head.append(d);let h=document.createElement("section");h.id="r8212ExecutivePanel",h.className="r8212-executive",h.setAttribute("aria-label","20F \u9AD8\u7EA7\u7BA1\u7406\u5C42"),h.innerHTML='<h3>20F \u9AD8\u7EA7\u7BA1\u7406\u5C42</h3><p>8\u95F4\u529E\u516C\u5BA4 \xB7 10\u56FA\u5B9A\u5C97\u4F4D\u3002CEO\u529E\u516C\u4E0E\u4F1A\u5BA2\u91CD\u6392\uFF1B\u8865\u9F50\u56DB\u5E2D\u5C0F\u4F1A\u3001\u5DE5\u4F5C\u5C4F\u3001\u8D44\u6599\u67DC\u4E0E\u4F1A\u8BAE\u914D\u5957\u3002</p><div class="r8212-areas">'+Object.entries(st).map(([_,T])=>'<button class="r827-button" data-exec-area="'+_+'" aria-pressed="false">'+T.label+"</button>").join("")+'</div><button id="r8212ExecutivePlan" class="r827-button">20F\u66F4\u65B0\u5E73\u9762</button><p id="r8212ExecutiveStatus" role="status"></p><small>\u672C\u8F6E\u53EA\u66F4\u65B0A2 20F\u9AD8\u7EA7\u7BA1\u7406\u5C42\uFF1B\u5176\u4ED6\u697C\u5C42\u4E0E\u516C\u5171\u536B\u751F\u95F4\u4FDD\u7559\u3002\u6982\u5FF5\u5E03\u7F6E\uFF0C\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002</small>',s.prepend(h);let f=document.createElement("button");f.id="r8212ExecutiveFocus",f.className="r827-button",f.textContent="20F\u9AD8\u7BA1\u5C42",o.prepend(f);let p={area:"ALL",focusedFloor:null},m=!1;function g(_,T="executive-focus"){let D=window[e?"HAIXU_R8213_SPECIAL":"HAIXU_R8213_UI"]?.roomView(_)||bo(l,_,{aspect:r.camera.aspect,fov:r.camera.fov});r.controls.target.fromArray(D.target),r.camera.position.fromArray(D.position),r.camera.near=.05,r.camera.updateProjectionMatrix(),r.camera.lookAt(r.controls.target),r.controls.update(),r.camera.updateMatrixWorld(!0),i.invalidate(T)}function v(){let _=u()===(l.viewId||l.id);if(c("#r8212ExecutiveStatus").textContent=_?"\u5F53\u524D\uFF1AA2 20F \xB7 "+st[p.area].label:"\u70B9\u51FB\u533A\u57DF\u53EF\u76F4\u63A5\u8FDB\u5165 A2 20F\u3002",h.querySelectorAll("[data-exec-area]").forEach(T=>T.setAttribute("aria-pressed",String(_&&p.focusedFloor===u()&&p.area===T.dataset.execArea))),_&&!e){let T=c("#r827CurrentPurpose");T&&(T.textContent="R8.2.12 \xB7 8\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D \xB7 3\u5904\u79FB\u4F4D / 17\u7EC4\u65B0\u589E\u914D\u5957")}if(!e&&_)for(let T of["r827Special","detail"]){let D=c("#"+T);D&&(D.href=Xd+"#a2f20",D.textContent="\u6253\u5F0020F\u9AD8\u7BA1\u529E\u516C\u5BA4\u4E13\u9879 \u2197")}}async function w(_="ALL"){if(!st[_])throw Error("Invalid executive focus");if(!m){m=!0;try{if(u()!==(l.viewId||l.id)&&await t(l.viewId||l.id),Object.assign(r.state,{ceiling:!1,coreCeiling:!1,core:!0,walls:!0,furniture:!0,lighting:!0,glass:!1}),!e)for(let T of["ceiling","glass","lighting"]){let D=c("#"+T);D&&(D.checked=T==="lighting",D.dispatchEvent(new Event("change",{bubbles:!0})))}n(),e?r.closePanel():window.HAIXU_R828_UI.closePanels(),await new Promise(T=>requestAnimationFrame(()=>requestAnimationFrame(T))),g(_),p.area=_,p.focusedFloor=u(),document.body.dataset.r8212Focus=_,v()}finally{m=!1}}}h.querySelectorAll("[data-exec-area]").forEach(_=>_.onclick=()=>w(_.dataset.execArea)),f.onclick=()=>w("ALL"),c("#r8212ExecutivePlan").onclick=()=>{c("#r827PlanTitle").textContent="A2 20F \xB7 \u9AD8\u7BA1\u529E\u516C\u5BA4\u4F18\u5316",c("#r827PlanImage").src=l.drawingUrl||"/drawings/R8212/a2f20.svg",c("#r827PlanDialog").showModal()},new MutationObserver(v).observe(document.body,{attributes:!0,attributeFilter:[e?"data-floor":"data-view"]});let E={focus:w,sync:v,state:p,plan:l,sightlines:()=>qd(r.models[u()],r.camera,l,p.area),resizeFocus(){if(p.focusedFloor!==u())return!1;let _=bo(l,p.area).target;return r.controls.target.distanceTo(new x().fromArray(_))>.001?!1:(g(p.area,"executive-resize"),!0)}};return window[e?"HAIXU_R8212_SPECIAL":"HAIXU_R8212_UI"]=E,document.body.dataset.r8212Ready="true",v(),E}function Mo({api:r,select:e,apply:t}){return Yd({api:r,select:e,apply:t,cadence:window.HAIXU_R828_UI.renderCadence,container:document.querySelector("#viewDetails"),toolbar:document.querySelector(".r827-view-tools")})}var $d="/special/\u6D77\u5E8F_R8.2.13_20F\u79D1\u6280\u827A\u672F\u9648\u8BBE_\u4E13\u9879\u67E5\u770B\u5668.html",ss=r=>{for(let e=r;e;e=e.parent)if(!e.visible)return!1;return!0},Zd=(r,e)=>r?.getObjectByName(e)||r?.getObjectByName(ae.sanitizeNodeName(e));function Oi(r,e){if(!Array.isArray(r?.addedComponents))throw Error("R8213 artwork records missing");return r.addedComponents.filter(t=>!e||e.includes(t.zone))}function os(r){let e=r?.bounds;if(!Array.isArray(e)||e.length!==6||!e.every(Number.isFinite)||!e.slice(0,3).every((t,n)=>t<e[n+3]))throw Error("Invalid R8213 artwork bounds");return new ce(new x(...e.slice(0,3)),new x(...e.slice(3)))}function Eo(r){let e=r?.viewNormal||r?.mount?.normal||r?.frontNormal||[0,0,-1];if(!Array.isArray(e)||e.length!==3||!e.every(Number.isFinite)||new x(...e).lengthSq()<.5)throw Error("Invalid R8213 artwork face");let t=new x(...e);return Math.hypot(t.x,t.z)<.1&&t.set(0,0,-1),t.y=0,t.normalize()}function To(r,e,{aspect:t=1.6,fov:n=48}={},i=1.14){if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0&&n<180))throw Error("Invalid R8213 art camera");let s=r.getCenter(new x),o=new x().crossVectors(new x(0,1,0),e).normalize(),a=new x().crossVectors(e,o),l=Math.tan(Lt.degToRad(n/2)),c=0;for(let u of[r.min.x,r.max.x])for(let d of[r.min.y,r.max.y])for(let h of[r.min.z,r.max.z]){let f=new x(u,d,h).sub(s);c=Math.max(c,f.dot(e)+Math.max(Math.abs(f.dot(o))/(l*t),Math.abs(f.dot(a))/l)*i+.12)}return{target:s.toArray(),position:s.clone().addScaledVector(e,c).toArray()}}function wo(r,e={}){let t=os(r),n=Eo(r);return n.y=.08,n.normalize(),t.expandByScalar(.12),{...To(t,n,e,1.24),id:r.id}}function Jd(r,e,t="ALL",n={}){let i=st[t];if(!i)throw Error("Invalid R8213 room");let s=Ni(r,t),o=Oi(e,i.zones),a=o.find(c=>c.role==="parametric-relief"||c.role?.includes("relief"))||o[0],l=t==="ALL"?new x(0,1,.16):a?Eo(a):new x(0,1,.16);return t!=="ALL"&&a&&(l.y=t==="CEO"?1.85:1.25),l.normalize(),{...To(new ce(new x(...s.min),new x(...s.max)),l,n),region:s}}function Kd(r,e,t,n){if(!r)return[];let i=new Je;return r.updateWorldMatrix(!0,!0),Oi(t,n).map(s=>{let o=Zd(r,s.rootName),a=[];o?.traverse(u=>{u.isMesh&&ss(u)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),a.push(u))});function l(u,d){d.applyMatrix4(u.matrixWorld);let h=d.clone().project(e);if(Math.abs(h.x)>1||Math.abs(h.y)>1||Math.abs(h.z)>1)return!1;i.set(e.position,d.clone().sub(e.position).normalize()),i.far=e.position.distanceTo(d)+.025;let f=i.intersectObject(r,!0).find(p=>ss(p.object));for(let p=f?.object;p;p=p.parent)if(p===o)return!0;return!1}let c=!1;for(let u of a){if(l(u,u.geometry.boundingBox.getCenter(new x))){c=!0;break}let d=u.geometry.attributes.position,h=u.geometry.index,f=(h?.count||d.count)/3,p=Math.max(1,Math.floor(f/12));for(let m=0;m<f;m+=p){let g=new x;for(let v=0;v<3;v++)g.add(new x().fromBufferAttribute(d,h?h.getX(m*3+v):m*3+v));if(l(u,g.multiplyScalar(1/3))){c=!0;break}}if(c)break}return{id:s.id,zone:s.zone,role:s.role,titleCN:s.titleCN,visible:c,found:!!o}})}function Ao(r,e,t){let n=[],i=new Je;r.updateWorldMatrix(!0,!0);for(let s of t){let o=os(s).getCenter(new x),a=e.position.distanceTo(o);i.set(e.position,o.clone().sub(e.position).normalize()),i.far=Math.max(0,a-.15);for(let l of i.intersectObject(r,!0)){if(!ss(l.object))continue;let c=!1,u=!1;for(let d=l.object;d;d=d.parent)d.userData.r824&&d.userData.zoneId==="MULTI"&&d.userData.category==="walls"&&(c=!0),d.userData.category==="walls"&&(u=!0);c&&u&&!os(s).clone().expandByScalar(.2).containsPoint(l.point)&&(n.push(l.object),l.object.visible=!1)}}return[...new Set(n)]}function Ro({api:r}){if(!window.R8213_DATA)return;let e=r.VIEWS.find(t=>t.id==="a2f20");e&&(e.sub="R8.2.13 \xB7 8\u95F4\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D \xB7 \u79D1\u6280\u827A\u672F\u9648\u8BBE",e.desc="8\u95F4\u529E\u516C\u5BA4\u4EE5\u53C2\u6570\u6D6E\u96D5\u4E0E\u5C0F\u578B\u8F68\u9053\u96D5\u5851\u8865\u5165\u79D1\u6280\u827A\u672F\u3002\u4FDD\u7559R8.2.12\u768417\u7EC4\u529E\u516C\u914D\u5957\u30013\u5904\u79FB\u4F4D\uFF0C\u4EE5\u53CA\u516C\u5171\u536B\u751F\u95F4\u3002",e.note="\u6982\u5FF5\u9648\u8BBE\uFF1B\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u7ED3\u6784/\u673A\u7535\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002");for(let t of["whole","a1whole","a2whole"]){let n=r.VIEWS.find(i=>i.id===t);n&&(n.sub="R8.2.13 \xB7 A2 20F\u79D1\u6280\u827A\u672F\u9648\u8BBE \xB7 \u603B\u89C8\u5916\u89C2 / \u697C\u5C42\u5B8C\u6574")}}function jd({api:r,specialist:e=!1,select:t,apply:n}){let i=window.R8213_DATA;if(!i)return;let s=i.plans.find(b=>b.id==="a2f20"),o=i.artStudy,a=Oi(o),l=b=>document.querySelector(b),c=e?r.renderCadence:window.HAIXU_R828_UI.renderCadence,u=()=>e?r.state.id:r.state.view,d=window[e?"HAIXU_R8212_SPECIAL":"HAIXU_R8212_UI"],h=document.createElement("style");h.textContent="#r8213ArtPanel select{display:block;width:100%;max-width:100%;padding:8px;margin:8px 0;border:1px solid #c9bba5;border-radius:6px;background:#fbfaf6;color:#3d514c}#r8213ArtPanel{margin-top:16px}",document.head.append(h);let f=document.createElement("section");f.id="r8213ArtPanel",f.className="r8212-executive",f.setAttribute("aria-label","20F \u79D1\u6280\u827A\u672F\u9648\u8BBE");let p=document.createElement("h3");p.textContent="20F \u79D1\u6280\u827A\u672F\u9648\u8BBE",f.append(p);let m=document.createElement("p");m.textContent=a.length+"\u4EF6\u65B0\u589E\u827A\u672F\u9648\u8BBE\uFF1A8\u95F4\u529E\u516C\u5BA4\u7684\u53C2\u6570\u6D6E\u96D5\uFF0CCEO\u3001CTO\u4E0E\u8463\u4E8B\u4F1A\u7684\u5C0F\u578B\u8F68\u9053\u96D5\u5851\u3002",f.append(m);let g=document.createElement("select");g.id="r8213ArtSelect",g.setAttribute("aria-label","\u9009\u62E9\u79D1\u6280\u827A\u672F\u4F5C\u54C1");for(let b of a){let I=document.createElement("option");I.value=b.id;let A=Object.entries(st).find(([P,k])=>P!=="ALL"&&k.zones.includes(b.zone))?.[1].label||b.zone;I.textContent=A.replace("\u529E\u516C\u5BA4","")+" \xB7 "+(b.titleCN||b.id),g.append(I)}f.append(g);let v=document.createElement("button");v.id="r8213ArtFocus",v.className="r827-button",v.textContent="\u8FD1\u770B\u827A\u672F",f.append(v);let w=document.createElement("p");w.id="r8213ArtStatus",w.setAttribute("role","status"),f.append(w);let E=document.createElement("small");E.textContent="\u672C\u8F6E\u4EC5\u589E\u6DFBA2 20F\u827A\u672F\u9648\u8BBE\u3002R8.2.12\u768417\u7EC4\u529E\u516C\u914D\u5957\u4E0E3\u5904\u79FB\u4F4D\u4FDD\u7559\u3002\u6982\u5FF5\u5B89\u88C5\uFF0C\u8FDE\u63A5\u3001\u8377\u8F7D\u53CA\u6750\u6599\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u7ED3\u6784/\u673A\u7535\u4E13\u4E1A\u786E\u8BA4\uFF1B22\u201424F\u4ECD\u672A\u8986\u76D6\u3002",f.append(E),l("#r8212ExecutivePanel").append(f),l("#r8212ExecutivePanel>p").textContent="8\u95F4\u529E\u516C\u5BA4 \xB7 10\u56FA\u5B9A\u5C97\u4F4D\u3002R8.2.12\u529E\u516C\u4E0E\u4F1A\u5BA2\u4F18\u5316\u5DF2\u4FDD\u7559\uFF1B\u672C\u7248\u65B0\u589E\u79D1\u6280\u827A\u672F\u9648\u8BBE\u3002",l("#r8212ExecutivePanel>small").textContent="\u4EC5\u66F4\u65B0A2 20F\u79D1\u6280\u827A\u672F\u9648\u8BBE\u3002\u5176\u4ED6\u697C\u5C42\u3001\u516C\u5171\u536B\u751F\u95F4\u548C\u65E2\u6709\u529E\u516C\u914D\u5957\u4FDD\u7559\u3002\u6982\u5FF5\u5E03\u7F6E\uFF0C\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002";let _={artId:null,focusedFloor:null,hiddenPartitions:[],minDistance:r.controls.minDistance},T=!1;function D(){for(let b of _.hiddenPartitions)b.visible=!0;_.hiddenPartitions=[],r.controls.minDistance=_.minDistance}function S(b,I,A){D(),r.controls.minDistance=.15,r.controls.target.fromArray(b.target),r.camera.position.fromArray(b.position),r.camera.near=.05,r.camera.updateProjectionMatrix(),r.camera.lookAt(r.controls.target),r.controls.update(),r.camera.updateMatrixWorld(!0),_.hiddenPartitions=Ao(r.models[u()],r.camera,A),c.invalidate(I)}function C(){let b=u()===(s.viewId||s.id);if(w.textContent=b?(_.artId?(a.find(I=>I.id===_.artId)?.titleCN||_.artId)+" \xB7 \u5B9E\u4F53\u9648\u8BBE\u900F\u89C6\u8FD1\u770B":"\u5F53\u524D\uFF1AA2 20F \xB7 \u53EF\u4ECE\u4F5C\u54C1\u5217\u8868\u8FD1\u770B\u827A\u672F")+(_.hiddenPartitions.length?" \xB7 \u5256\u900F\u89C2\u5BDF\uFF08\u590D\u4F4D\u6062\u590D\u5B8C\u6574\u9694\u5899\uFF09":""):"\u9009\u62E9\u4F5C\u54C1\u540E\u76F4\u63A5\u8FDB\u5165A2 20F\u3002",b){for(let I of e?[]:["r827Special","detail"]){let A=l("#"+I);A&&(A.href=$d+"#a2f20",A.textContent="\u6253\u5F0020F\u79D1\u6280\u827A\u672F\u4E13\u9879 \u2197")}!e&&l("#r827CurrentPurpose")&&(l("#r827CurrentPurpose").textContent="R8.2.13 \xB7 "+a.length+"\u4EF6\u827A\u672F\u9648\u8BBE \xB7 8\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D")}else D(),_.focusedFloor=null,_.artId=null}async function F(b=g.value){let I=a.find(A=>A.id===b);if(!I)throw Error("Unknown R8213 artwork");if(!T){T=!0;try{D(),await d.focus(Object.entries(st).find(([A,P])=>A!=="ALL"&&P.zones.includes(I.zone))?.[0]||"ALL"),g.value=b,_.artId=b,_.focusedFloor=u(),S(wo(I,{aspect:r.camera.aspect,fov:r.camera.fov}),"art-focus",[I]),document.body.dataset.r8213Focus=b,C()}finally{T=!1}}}let M={state:_,plan:s,study:o,focus:F,sync:C,restore:D,sightlines:()=>Kd(r.models[u()],r.camera,o),roomView(b){_.artId=null,_.focusedFloor=null,D();let I=Jd(s,o,b,{aspect:r.camera.aspect,fov:r.camera.fov});return queueMicrotask(()=>{_.hiddenPartitions=Ao(r.models[u()],r.camera,Oi(o,st[b].zones)),c.invalidate("art-room"),C()}),I},resizeFocus(){if(_.focusedFloor!==u()||!_.artId)return!1;let b=a.find(A=>A.id===_.artId),I=wo(b,{aspect:r.camera.aspect,fov:r.camera.fov});return r.controls.target.distanceTo(new x(...I.target))>.001?!1:(S(I,"art-resize",[b]),!0)}};window[e?"HAIXU_R8213_SPECIAL":"HAIXU_R8213_UI"]=M,v.onclick=()=>F();for(let b of["persp","top","front","north","south","reset","r827Perspective","r827Top","r827Front","r827Reset","r8211ToiletFocus","r828InteriorFocus"])l("#"+b)?.addEventListener("click",()=>{D(),_.artId=null,_.focusedFloor=null,C()},{capture:!0});return document.querySelectorAll("[data-wc-room]").forEach(b=>b.addEventListener("click",()=>{D(),_.artId=null,_.focusedFloor=null,C()},{capture:!0})),new MutationObserver(C).observe(document.body,{attributes:!0,attributeFilter:[e?"data-floor":"data-view"]}),document.body.dataset.r8213Ready="true",C(),M}function Co({api:r,select:e,apply:t}){return jd({api:r,select:e,apply:t})}var Qd="/special/\u6D77\u5E8F_R8.2.11_A2\u516C\u5171\u536B\u751F\u95F4_\u4E13\u9879\u67E5\u770B\u5668.html",Lo={ALL:{label:"\u603B\u89C8",x:61.85,width:11.3,height:10,distance:.75},M:{label:"\u7537\u5395",x:58.375,width:4.3,height:5.8,distance:.65},F:{label:"\u5973\u5395",x:62.725,width:4.3,height:5.8,distance:.65},A:{label:"\u65E0\u969C\u788D",x:66.225,width:2.6,height:5.5,distance:.6}};function Io(r,e="ALL",{aspect:t=1.6,fov:n=48}={}){let i=Lo[e];if(!i||!Number.isFinite(r?.elevation))throw Error("Invalid toilet focus");if(!(Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n>0&&n<180))throw Error("Invalid toilet camera");let s=new x(i.x,r.elevation+.7,.2),o=new x(0,i.height-.7,i.distance-.2),a=o.length();o.normalize();let l=new x().crossVectors(new x(0,1,0),o).normalize(),c=new x().crossVectors(o,l),u=Math.tan(Lt.degToRad(n/2)),d=a;for(let h of[-i.width/2,i.width/2])for(let f of[-.75,2.05])for(let p of[-1.375,1.375]){let m=new x(h,f,p);d=Math.max(d,m.dot(o)+Math.max(Math.abs(m.dot(l))/(u*t),Math.abs(m.dot(c))/u)*1.08+.15)}return{target:s.toArray(),position:s.clone().addScaledVector(o,d).toArray()}}function Fo(r){return(r?.toiletStudy?.updatedFloors||[]).filter(e=>e.tower==="A2"&&![22,23,24].includes(e.floor)).sort((e,t)=>e.floor-t.floor)}function Po(r){return["ALL","M","F",...r?.floor===1&&r?.publicToilets?.rooms?.some(e=>(typeof e=="string"?e:e.id)==="A")?["A"]:[]]}function eh(r,e,t="ALL"){let n=new Map,i=new Je,s=o=>{for(let a=o;a;a=a.parent)if(!a.visible)return!1;return!0};return r.traverse(o=>{if(o.isMesh&&o.userData.r8211&&["toilet","basin"].includes(o.userData.role)&&(t==="ALL"||o.userData.room===t)){let a=o.userData.fixtureId;n.has(a)||n.set(a,{id:a,room:o.userData.room,role:o.userData.role,meshes:[]}),n.get(a).meshes.push(o)}}),[...n.values()].map(({meshes:o,...a})=>{let l=o.filter(u=>(a.role==="toilet"?/bowl|rim|seat/:/bowl|rim|counter/).test(u.name.toLowerCase()));function c(u,d){let h=d.clone().applyMatrix4(u.matrixWorld),f=h.clone().project(e);return Math.abs(f.x)>1||Math.abs(f.y)>1||f.z<-1||f.z>1?!1:(i.set(e.position,h.clone().sub(e.position).normalize()),i.far=e.position.distanceTo(h)+.05,i.intersectObject(r,!0).find(p=>s(p.object))?.object.userData.fixtureId===a.id)}for(let u of l.length?l:o){if(!s(u))continue;let d=u.geometry;if(d.boundingBox||d.computeBoundingBox(),c(u,d.boundingBox.getCenter(new x)))return{...a,visible:!0};let h=d.attributes.position,f=d.index,p=(f?.count||h.count)/3,m=Math.max(1,Math.floor(p/16));for(let g=0;g<p;g+=m){let v=new x;for(let w=0;w<3;w++)v.add(new x().fromBufferAttribute(h,f?f.getX(g*3+w):g*3+w));if(v.multiplyScalar(1/3),c(u,v))return{...a,visible:!0}}}return{...a,visible:!1}})}var Do=new WeakMap;function Bi(r,e){if(!r)return 0;let t=Do.get(r);t||(t=[],r.traverse(n=>{n.userData.r8211&&n.userData.wcDoor&&(n.userData.liftDoor||n.userData.door)&&t.push(n)}),Do.set(r,t)),r.updateWorldMatrix(!0,!1);for(let n of t){let i=n.userData.liftDoor,s=n.userData.door;i?n.position.x=e?i.openX:i.closedX:n.rotation.y=e?s.open:s.closed,n.updateMatrix(),n.traverse(o=>{o!==n&&o.matrixAutoUpdate&&o.updateMatrix(),o.parent?o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix):o.matrixWorld.copy(o.matrix)})}return t.length}function Uo({api:r}){let e=window.R8211_DATA;if(e){for(let t of Fo(e)){let n=r.VIEWS.find(i=>i.id===(t.viewId||t.id));n&&(n.sub="R8.2.11 \xB7 \u516C\u5171\u536B\u751F\u95F4\u6D01\u5177\u3001\u9694\u95F4\u4E0E\u65E0\u969C\u788D\u6982\u5FF5",n.note="\u516C\u5171\u536B\u751F\u95F4\u6982\u5FF5\u51E0\u4F55\uFF1B\u5F85\u5EFA\u7B51/\u7ED9\u6392\u6C34/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002")}for(let t of["whole","a1whole","a2whole"]){let n=r.VIEWS.find(i=>i.id===t);n&&(n.sub="R8.2.11 \xB7 A2 \u516C\u5171\u536B\u751F\u95F4 \xB7 \u603B\u89C8\u5916\u89C2 / \u697C\u5C42\u5B8C\u6574")}}}function th({api:r,specialist:e=!1,select:t,apply:n,cadence:i,container:s,toolbar:o}){let a=window.R8211_DATA;if(!a)return;let l=Fo(a),c=a.plans,u=S=>document.querySelector(S),d=()=>e?r.state.id:r.state.view,h=document.createElement("style");h.textContent='.r8211-toilets{padding:13px;margin:12px 0;border:1px solid #c7d6d1;border-radius:10px;background:#f3f6ee}.r8211-toilets h3{font-size:14px;margin:0 0 8px}.r8211-toilets p,.r8211-toilets label{font-size:12px;line-height:1.65}.r8211-toilets select{width:100%;margin:7px 0}.r8211-room-buttons{display:flex;flex-wrap:wrap;gap:5px}.r8211-room-buttons button[aria-pressed="true"]{background:#315b4d;color:white}.r8211-toilets small{display:block;color:#617166;line-height:1.6}.r8211-toilets label{display:flex;gap:8px;align-items:center}',document.head.append(h);let f=document.createElement("section");f.id="r8211ToiletPanel",f.className="r8211-toilets",f.setAttribute("aria-label","A2 \u516C\u5171\u536B\u751F\u95F4"),f.innerHTML='<h3>A2 \u516C\u5171\u536B\u751F\u95F4</h3><p>29\u5C42\u8865\u5EFA\u7537\u5395\u3001\u5973\u5395\uFF1B\u72EC\u7ACB\u65E0\u969C\u788D\u5395\u6240\u672C\u8F6E\u4EC5\u5EFA\u90201F\uFF0C\u5176\u4F59\u4FDD\u7559\u9884\u7559\u3002\u9009\u62E9\u697C\u5C42\u540E\u8FD1\u770B\u3002</p><select id="r8211ToiletFloor" aria-label="\u536B\u751F\u95F4\u697C\u5C42"></select><div class="r8211-room-buttons">'+Object.entries(Lo).map(([S,C])=>'<button class="r827-button" data-wc-room="'+S+'" aria-pressed="false">'+C.label+"</button>").join("")+'</div><button id="r8211AccessibleFloor" class="r827-button">\u53BB1F\u65E0\u969C\u788D</button><label><input id="r8211Doors" type="checkbox" checked>\u95E8\u6247\u5F00\u542F</label><button id="r8211ToiletPlan" class="r827-button">\u536B\u751F\u95F4\u5E73\u9762\u56FE</button><p id="r8211ToiletStatus" role="status"></p><small>\u6982\u5FF5\u51E0\u4F55\uFF0C\u6D01\u5177\u6570\u91CF\u672A\u6309\u4F7F\u7528\u4EBA\u6570\u6838\u5B9A\uFF1B\u72EC\u7ACB\u65E0\u969C\u788D\u4EC51F\u662F\u672C\u8F6E\u8303\u56F4\uFF0C\u4E0D\u4EE3\u8868\u9010\u5C42\u65E0\u969C\u788D\u914D\u7F6E\u5408\u89C4\u3002\u5F85\u5EFA\u7B51/\u7ED9\u6392\u6C34/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\u300222\u201424F\u7F3A\u5B8C\u6574\u5E73\u9762\uFF0C\u672A\u8986\u76D6\u3002\u9152\u5E97\u5BA2\u623F\u6D74\u5BA4\u4FDD\u7559\u3002\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002</small>',s.prepend(f);let p=u("#r8211ToiletFloor");for(let S of l){let C=document.createElement("option");C.value=S.id,C.textContent=(S.floor<0?"B"+Math.abs(S.floor):S.floor+"F")+" \xB7 "+(/core/i.test(S.coverage||"")?"\u6838\u5FC3\u7B52\u8303\u56F4":"\u516C\u5171\u536B\u751F\u95F4"),p.append(C)}l.some(S=>S.id==="a2f1")&&(p.value="a2f1");let m=document.createElement("button");m.id="r8211ToiletFocus",m.className="r827-button",m.textContent="\u536B\u751F\u95F4\u8FD1\u770B",o.append(m);let g={room:"ALL",doors:!0,focusedFloor:null},v=!1;function w(){return r.models[d()]}function E(S,C,F="toilet-focus"){let M=Io(S,C,{aspect:r.camera.aspect,fov:r.camera.fov});r.controls.target.fromArray(M.target),r.camera.position.fromArray(M.position),r.camera.near=.05,r.camera.updateProjectionMatrix(),r.camera.lookAt(r.controls.target),r.controls.update(),r.camera.updateMatrixWorld(!0),i.invalidate(F)}function _(){let S=d(),C=l.find(b=>(b.viewId||b.id)===S||b.id===S);if(C&&(p.value=C.id),u("#r8211ToiletStatus").textContent=C?(C.floor<0?"B"+Math.abs(C.floor):C.floor+"F")+" \xB7 "+(/core/i.test(C.coverage||"")?"\u4EC5\u6838\u5FC3\u7B52\u8303\u56F4\uFF1B\u672A\u6838\u9A8C\u5B8C\u6574\u697C\u5C42\u529F\u80FD":"\u516C\u5171\u536B\u751F\u95F4\u6982\u5FF5\u51E0\u4F55"):"\u9009\u62E9\u672C\u8F6E\u8986\u76D6\u7684 A2 \u697C\u5C42\u67E5\u770B\u3002",C&&Bi(w(),g.doors),!e){let b=(window.R8212_DATA?"/special/\u6D77\u5E8F_R8.2.12_20F\u9AD8\u7BA1\u529E\u516C\u5BA4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html":Qd)+"#"+(C?.id||"a2f7");for(let I of["r827Special","detail"]){let A=u("#"+I);A.href=b,A.textContent="\u6253\u5F00 A2 \u516C\u5171\u536B\u751F\u95F4\u4E13\u9879 \u2197"}}let F=c.find(b=>b.id===p.value),M=Po(F);f.querySelectorAll("[data-wc-room]").forEach(b=>{b.disabled=!M.includes(b.dataset.wcRoom),b.title=b.disabled?"\u72EC\u7ACB\u65E0\u969C\u788D\u672C\u8F6E\u4EC51F\u5EFA\u9020":"",b.setAttribute("aria-pressed",String(g.focusedFloor===S&&b.dataset.wcRoom===g.room))})}async function T(S="ALL"){if(!v){v=!0;try{let C=l.find(M=>M.id===p.value)||l.find(M=>M.id==="a2f7")||l[0];if(!C)return;let F=c.find(M=>M.id===C.id)||C;if(Po(F).includes(S)||(S="ALL"),d()!==(F.viewId||F.id)&&await t(F.viewId||F.id),Object.assign(r.state,{ceiling:!1,coreCeiling:!1,core:!0,walls:!0,furniture:!0,lighting:!0,glass:!1}),!e)for(let M of["ceiling","glass","lighting"]){let b=u("#"+M);b&&(b.checked=M==="lighting",b.dispatchEvent(new Event("change",{bubbles:!0})))}n(),Bi(w(),g.doors),e?r.closePanel():window.HAIXU_R828_UI.closePanels(),await new Promise(M=>requestAnimationFrame(()=>requestAnimationFrame(M))),E(F,S),g.room=S,g.focusedFloor=d(),document.body.dataset.r8211Focus=S,document.body.dataset.r8211Floor=F.id,i.invalidate("toilet-focus"),_()}finally{v=!1}}}f.querySelectorAll("[data-wc-room]").forEach(S=>S.onclick=()=>T(S.dataset.wcRoom)),m.onclick=()=>T("ALL"),p.onchange=()=>T(g.room),u("#r8211AccessibleFloor").onclick=()=>{p.value=l.find(S=>S.floor===1).id,T("A")},u("#r8211Doors").onchange=S=>{g.doors=S.target.checked,Bi(w(),g.doors),i.invalidate("toilet-doors")},u("#r8211ToiletPlan").onclick=()=>{u("#r827PlanTitle").textContent="A2 \u516C\u5171\u536B\u751F\u95F4 \xB7 \u6807\u51C6\u6A21\u5757",u("#r827PlanImage").src="/previews/R8211/a2-public-wc-plan.svg",u("#r827PlanDialog").showModal()},new MutationObserver(_).observe(document.body,{attributes:!0,attributeFilter:[e?"data-floor":"data-view"]});let D={focus:T,sync:_,state:g,floors:l,sightlines:()=>eh(w(),r.camera,g.room),resizeFocus(){let S=d(),C=c.find(M=>(M.viewId||M.id)===S);if(g.focusedFloor!==S||!C)return!1;let F=Io(C,g.room).target;return r.controls.target.distanceTo(new x().fromArray(F))>.001?!1:(E(C,g.room,"toilet-resize"),!0)},setDoors(S){g.doors=!!S,u("#r8211Doors").checked=g.doors;let C=Bi(w(),g.doors);return i.invalidate("toilet-doors"),C}};return window[e?"HAIXU_R8211_SPECIAL":"HAIXU_R8211_UI"]=D,document.body.dataset.r8211Ready="true",_(),D}function No({api:r,select:e,apply:t}){return th({api:r,select:e,apply:t,cadence:window.HAIXU_R828_UI.renderCadence,container:document.querySelector("#viewDetails"),toolbar:document.querySelector(".r827-view-tools")})}function Oo({renderer:r,controls:e,root:t,cadence:n,isAnimating:i=()=>!1,now:s=()=>performance.now(),schedule:o=(l,c)=>setTimeout(l,c),cancel:a=l=>clearTimeout(l)}){let l=r.getPixelRatio(),c=r.render,u={mode:"auto",baseRatio:l,currentRatio:l,recommendedRatio:Math.min(l,1),interacting:!1,frames:0,slowFrames:0,lastRenderMs:0,maxRenderMs:0,ratioChanges:0,restores:0},d=null,h=null,f=!1,p=!1;function m(D){D=Math.max(Math.min(l,1),Math.min(l,D)),!(Math.abs(r.getPixelRatio()-D)<.01)&&(r.setPixelRatio(D),u.currentRatio=D,u.ratioChanges++,n?.invalidate("view-quality"))}function g(){d!==null&&a(d),d=null,u.interacting=!1,f=!1,u.slowFrames=0,m(l),u.restores++,n?.invalidate("detail-restored")}function v(){d!==null&&a(d),d=null,u.interacting=!0,u.slowFrames=0,h=null,u.mode==="auto"&&m(Math.min(r.getPixelRatio(),u.recommendedRatio))}function w(){d!==null&&a(d);let D=()=>{if(i()){d=o(D,350);return}g()};d=o(D,350)}function E(D){if(!["auto","detail"].includes(D))throw Error("Unknown view quality "+D);u.mode=D,D==="detail"?m(l):u.interacting&&m(u.recommendedRatio),n?.invalidate("quality-mode")}let _=function(D,S){let C=!!i();C&&!f?(f=!0,v(),w()):!C&&f&&(f=!1,w());let F=s(),M=h===null?0:F-h;h=F;let b=c.call(this,D,S),I=s()-F;return u.frames++,u.lastRenderMs=I,u.frameIntervalMs=M,u.maxRenderMs=Math.max(u.maxRenderMs,I),u.interacting&&Math.max(I,M)>32&&u.slowFrames++,b};r.render=_,e?.addEventListener("start",v),e?.addEventListener("end",w);let T=()=>{globalThis.document?.hidden||g()};return globalThis.document?.addEventListener("visibilitychange",T),{stats:u,setMode:E,beginInteraction:v,endInteraction:w,restoreQuality:g,dispose(){p||(p=!0,d!==null&&a(d),r.render===_&&(r.render=c),e?.removeEventListener("start",v),e?.removeEventListener("end",w),globalThis.document?.removeEventListener("visibilitychange",T),m(l))}}}function Bo({models:r,scene:e,cache:t}){let n={syncs:0,detached:0,attached:0,activeRoots:0,cachedRoots:0};function i(){n.syncs++,t.matrix.copy(e.matrixWorld),t.matrixWorld.copy(e.matrixWorld),t.matrixAutoUpdate=!1;for(let s of new Set(Object.values(r)))s.visible&&s.parent===t?(e.add(s),n.attached++):!s.visible&&s.parent===e&&(t.add(s),n.detached++);n.activeRoots=[...new Set(Object.values(r))].filter(s=>s.parent===e).length,n.cachedRoots=t.children.length}return{cache:t,stats:n,sync:i,restore(){for(let s of[...t.children])e.add(s)}}}function ko(){let r=new WeakMap,e={indexedModels:0,indexedNodes:0,appliedRoots:0};function t(n,i){if(!n)return;let s=r.get(n);s||(s=[],n.traverse(o=>{e.indexedNodes++,o.userData.r828&&o.userData.role==="interiorLighting"&&s.push(o)}),r.set(n,s),e.indexedModels++);for(let o of s)o.visible=!!i,e.appliedRoots++}return{apply:t,stats:e}}var ki=new WeakMap,zo=3,nh=new WeakMap,ih=new WeakMap,rh=["onBeforeRender","onAfterRender","onBeforeShadow","onAfterShadow"],as=/door|lift|elevator|hinge|sliding|operab|interact|actuat|animat|dynamic|motor|mechanism|toggle|swing|onclick|onpointer|motion|morph|门|电梯|升降|可操作|动态|动画|活动/i,sh=r=>r!=null&&r!==!1&&r!==0&&r!==""&&r!=="false";function Vo(r,e,t){let n=Object.getPrototypeOf(r);if(!n)return null;if(e.has(n))return e.get(n);let i=null;for(let s=n;s;s=Object.getPrototypeOf(s))t.every(o=>typeof Object.getOwnPropertyDescriptor(s,o)?.value=="function")&&(i=s);return e.set(n,i),i}function cs(r){let e=Vo(r,nh,["traverse","updateMatrixWorld"]);return!!e&&rh.every(t=>r[t]===e[t])}function oh(r){let e=Vo(r,ih,["setValues","onBeforeCompile"]);return!!e&&r.onBeforeCompile===e.onBeforeCompile}function Ho(r,e=new WeakSet){if(!r||typeof r!="object"||e.has(r))return!1;e.add(r);for(let[t,n]of Object.entries(r))if(as.test(t)&&sh(n)||typeof n=="string"&&/^(name|role|category|type|kind|behaviou?r|action|component|mechanism|function|control)$/i.test(t)&&as.test(n)||n&&typeof n=="object"&&Ho(n,e))return!0;return!1}function ls(r){return r.isBone||r.isSkinnedMesh||r.isLOD||r.animations?.length>0||as.test(r.name)||Ho(r.userData)||!cs(r)}function us(r){return r.userData.ceiling?"ceiling":r.userData.facadeGlass||r.userData.exteriorGlazing?"glass":r.userData.category||null}function Go(r){let e=Array.isArray(r)?r:[r];return e.length>0&&e.every(t=>t?.isMaterial&&!t.transparent&&t.opacity===1&&!(t.transmission>0)&&t.visible&&t.depthTest&&t.depthWrite&&!t.stencilWrite&&!t.alphaHash&&!t.isShaderMaterial&&!t.isRawShaderMaterial&&(t.blending===pn||t.blending===Vr)&&oh(t))}function ah(r){let e=r.geometry;return r.isMesh&&!r.isSkinnedMesh&&!r.isInstancedMesh&&!r.isBatchedMesh&&r.children.length===0&&e?.isBufferGeometry&&!e.isInstancedBufferGeometry&&e.attributes.position&&!e.attributes.skinIndex&&!e.attributes.skinWeight&&!Object.values(e.attributes).some(t=>t.isInstancedBufferAttribute)&&!Object.values(e.morphAttributes).some(t=>t.length>0)&&!r.morphTargetInfluences?.length&&!r.customDepthMaterial&&!r.customDistanceMaterial&&cs(r)&&Go(r.material)}function lh(r){return{object:r,parent:r.parent,name:r.name,category:us(r),groupOrder:r.isGroup?r.renderOrder:null,matrix:r.matrix.clone(),position:r.position.clone(),quaternion:r.quaternion.clone(),scale:r.scale.clone(),frame:-1,unchanged:!0}}function ch(r){let e=r.object;return e.parent===r.parent&&e.name===r.name&&us(e)===r.category&&(!e.isGroup||e.renderOrder===r.groupOrder)&&!ls(e)&&e.matrix.equals(r.matrix)&&(!e.matrixAutoUpdate||e.position.equals(r.position)&&e.quaternion.equals(r.quaternion)&&e.scale.equals(r.scale))}function uh(r){return{index:r.index,indexVersion:r.index?.version,attributes:Object.entries(r.attributes).map(([e,t])=>({name:e,attribute:t,version:t.version})),drawStart:r.drawRange.start,drawCount:r.drawRange.count,groups:JSON.stringify(r.groups)}}function dh(r,e){return r.index===e.index&&r.index?.version===e.indexVersion&&Object.keys(r.attributes).length===e.attributes.length&&e.attributes.every(({name:t,attribute:n,version:i})=>r.attributes[t]===n&&n.version===i)&&r.drawRange.start===e.drawStart&&r.drawRange.count===e.drawCount&&JSON.stringify(r.groups)===e.groups}function ds(r){if(ki.has(r))return ki.get(r);let e={scannedMeshes:0,eligibleMeshes:0,groupCount:0,groupedMeshes:0,prepareCount:0,restoreCount:0,activeGroups:0,activeInstances:0,lastGroups:0,lastInstances:0,estimatedDrawCallsSaved:0,lastSkippedHidden:0,lastSkippedMoved:0,lastSkippedChanged:0},t=new j;t.name="R829 temporary furniture batches",t.userData={r829FurnitureBatch:!0,category:"furniture"},t.visible=!1;let n=[],i=new Map,s=new Map,o=new WeakMap,a=[],l=new WeakMap,c=0,u=0,d=!1,h=!1,f=M=>(l.has(M)||l.set(M,++c),l.get(M));r.updateWorldMatrix(!0,!0);let p=r.matrixWorld.clone().invert(),m=r.matrixWorld.determinant();function g(M){return s.has(M)||s.set(M,lh(M)),s.get(M)}function v(M,b=null,I=!1,A=0,P=[]){let k=us(M)||b,O=I||ls(M),z=M.isGroup?M.renderOrder:A,ee=M===r?[]:[...P,M];if(M.isMesh&&(e.scannedMeshes++,k==="furniture"&&!O&&ah(M)&&m>1e-12&&M.matrixWorld.determinant()>1e-12)){let J=new ue().multiplyMatrices(p,M.matrixWorld);if(J.determinant()>1e-12){e.eligibleMeshes++;let V=[f(M.geometry),f(M.material),M.renderOrder,z,M.layers.mask,M.castShadow?1:0,M.receiveShadow?1:0,M.frustumCulled?1:0].join(":");i.has(V)||i.set(V,{geometry:M.geometry,material:M.material,renderOrder:M.renderOrder,groupOrder:z,layers:M.layers.mask,castShadow:M.castShadow,receiveShadow:M.receiveShadow,frustumCulled:M.frustumCulled,entries:[]}),i.get(V).entries.push({mesh:M,matrix:J,path:ee.map(g)})}}for(let J of M.children)v(J,k,O,z,ee)}v(r);for(let M of i.values()){if(M.entries.length<zo)continue;let b=new j;b.renderOrder=M.groupOrder,b.userData={r829FurnitureBatch:!0,category:"furniture"};let I=new bn(M.geometry,M.material,M.entries.length);I.name="R829 temporary furniture instances",I.userData={r829FurnitureBatch:!0,category:"furniture"},I.visible=!1,I.count=0,I.renderOrder=M.renderOrder,I.layers.mask=M.layers,I.castShadow=M.castShadow,I.receiveShadow=M.receiveShadow,I.frustumCulled=M.frustumCulled,I.matrixAutoUpdate=!1,I.instanceMatrix.setUsage(es),I.raycast=()=>{},I.boundingBox=new ce,I.boundingSphere=new Ze().makeEmpty(),b.add(I),t.add(b);let A=new ce().setFromBufferAttribute(M.geometry.attributes.position);n.push({...M,batch:I,geometryBox:A,tempBox:new ce,geometryState:uh(M.geometry)}),e.groupedMeshes+=M.entries.length}e.groupCount=n.length,n.length&&r.add(t);function w(M){if(!M)return!0;let b=o.get(M);return b?.frame===u||(b||(b={frame:-1,visible:!0},o.set(M,b)),b.frame=u,b.visible=M.visible&&w(M.parent)),b.visible}function E(M){for(let b of M)if(b.frame!==u&&(b.frame=u,b.unchanged=ch(b)),!b.unchanged)return!1;return!0}function _(M,b){return M.geometry===b.geometry&&M.material===b.material&&M.renderOrder===b.renderOrder&&M.layers.mask===b.layers&&M.castShadow===b.castShadow&&M.receiveShadow===b.receiveShadow&&M.frustumCulled===b.frustumCulled&&cs(M)&&!M.customDepthMaterial&&!M.customDistanceMaterial}function T(){if(d){for(let{mesh:M,visible:b}of a)M.visible=b;a.length=0;for(let{batch:M}of n)M.visible=!1,M.count=0,M.boundingBox.makeEmpty(),M.boundingSphere.makeEmpty();t.visible=!1,d=!1,e.activeGroups=0,e.activeInstances=0,e.restoreCount++}}function D(){if(d||h)return!1;d=!0,u++,e.prepareCount++,e.lastGroups=0,e.lastInstances=0,e.estimatedDrawCallsSaved=0,e.lastSkippedHidden=0,e.lastSkippedMoved=0,e.lastSkippedChanged=0;try{if(ls(r))return!0;for(let M of n){let{batch:b}=M,I=0;if(b.boundingBox.makeEmpty(),!Go(M.material)||!dh(M.geometry,M.geometryState)){e.lastSkippedChanged+=M.entries.length;continue}let A=[];for(let k of M.entries){if(!w(k.mesh)){e.lastSkippedHidden++;continue}if(!E(k.path)){e.lastSkippedMoved++;continue}if(!_(k.mesh,M)){e.lastSkippedChanged++;continue}A.push(k)}if(A.length<zo)continue;for(let k of A)b.setMatrixAt(I++,k.matrix),b.boundingBox.union(M.tempBox.copy(M.geometryBox).applyMatrix4(k.matrix)),a.push({mesh:k.mesh,visible:k.mesh.visible}),k.mesh.visible=!1;b.count=I,b.instanceMatrix.needsUpdate=!0,b.boundingBox.getBoundingSphere(b.boundingSphere),b.visible=!0,e.lastGroups++,e.lastInstances+=I;let P=Array.isArray(M.material)?M.geometry.groups.length:1;e.estimatedDrawCallsSaved+=(I-1)*P}return t.visible=e.lastGroups>0,e.activeGroups=e.lastGroups,e.activeInstances=e.lastInstances,!0}catch(M){throw T(),M}}function S(M,...b){let I=!d;try{return I&&D(),M(...b)}finally{I&&T()}}function C(){T(),t.removeFromParent();for(let{batch:M}of n)M.dispose();h=!0,ki.delete(r)}let F={render:S,prepare:D,restore:T,dispose:C,stats:e,root:t,batches:n.map(M=>M.batch)};return ki.set(r,F),F}var hh="/special/\u6D77\u5E8F_R8.2.9_\u6D41\u7545\u67E5\u770B_\u4E13\u9879\u67E5\u770B\u5668.html";function Wo({api:r}){if(window.R829_DATA)for(let e of r.VIEWS)["whole","a1whole","a2whole"].includes(e.id)&&(e.sub="R8.2.9 \xB7 \u6D41\u7545\u67E5\u770B \xB7 \u4FDD\u7559R8.2.8\u529E\u516C\u73AF\u5883")}function Xo({api:r}){if(!window.R829_DATA)return;let e=window.HAIXU_R828_UI,t=r.models.whole.parent,n=new j;n.name="R829_INACTIVE_MODEL_CACHE";let i=Bo({models:r.models,scene:t,cache:n}),s=ko();function o(){s.apply(r.models[r.state.view],r.state.lighting);for(let d of["#r828Lighting","#lighting",'[data-r7="lighting"]']){let h=document.querySelector(d);h&&(h.checked=!!r.state.lighting)}}let a=r.renderer.render;r.renderer.render=function(d,h){i.sync();let f=r.models[r.state.view],p=()=>a.call(this,d,h),m=()=>f?ds(f).render(p):p();return window.R8210_DATA&&window.HAIXU_R8210_UI?window.HAIXU_R8210_UI.render(f,d,h,p,m):m()},e.renderCadence.setMinFrameInterval(0);let l=Oo({renderer:r.renderer,controls:r.controls,root:document.querySelector("#stage"),cadence:e.renderCadence,isAnimating:()=>!!r.state.rotate&&!r.state.paused}),c=document.createElement("label");c.className="r828-lighting-control",c.innerHTML='<span>\u67E5\u770B\u6548\u679C</span><select id="r829Quality" aria-label="\u67E5\u770B\u6548\u679C"><option value="auto">\u6D41\u7545\u4F18\u5148\uFF08\u505C\u4E0B\u540E\u6E05\u6670\uFF09</option><option value="detail">\u7EC6\u8282\u4F18\u5148</option></select>',document.querySelector("#viewControls").prepend(c),c.querySelector("select").onchange=d=>l.setMode(d.target.value);function u(){let d=window.R828_DATA.plans.find(f=>(f.viewId||f.id)===r.state.view),h=hh+"#"+(d?.id||(["link22","link25","p0overview"].includes(r.state.view)?r.state.view:"p0overview"));for(let f of["r827Special","detail"]){let p=document.getElementById(f);p.href=h,p.textContent="\u6253\u5F00\u672C\u7248\u6D41\u7545\u67E5\u770B\u4E13\u9879 \u2197"}o(),i.sync()}new MutationObserver(u).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-lighting"]}),window.HAIXU_R829_UI={...e,scope:i,lighting:s,quality:l,applyLighting:o,sync:u,furnitureBatches:()=>ds(r.models[r.state.view]).stats},u(),document.body.dataset.r829Ready="true",document.querySelector("#r828InteriorUpdates h3").textContent="\u4FDD\u7559\u7684 R8.2.8 \u5BA4\u5185\u66F4\u65B0"}function Yo(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new qe,c=0;for(let u=0;u<r.length;++u){let d=r[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,d=[];for(let h=0;h<r.length;++h){let f=r[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=r[h].attributes.position.count}l.setIndex(d)}for(let u in s){let d=qo(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let p=qo(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function qo(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Ve(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+d,p,m)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var fh=new Set(["facade","garden","glass","ground","landscape","paving","planting","platform","roads","slabs","structure"]),ph=/^(?:Facade_\d+_F\d+|Vertical_facade_fins|A2_FUTURE_FACADE_RIBBONS|A2_120m_FACETED_CROWN|HAIXU_CAMPUS_LANDSCAPE_R71|Floor_slab_|Roof_deck_|Ground_structural_slab_)/i,mh=/^(?:R826_bridge(?:22|25)(?:\b|_)|LINK_\d+F(?:\b|_))/i,gh=/(?:^|_)(?:B1|B2)(?:_|$)|^Parking_structural_slab|^Parking_|^A2_basement/i,xh=/(?:Fitout|INTERIOR_FINISHES|Public_WC|WC_furniture|WC_walls)/i,_h=/door|lift|elevator|hinge|operab|animat|dynamic|motor|mechanism|toggle|swing|门|电梯|动态|动画/i,Ko=["category","ceiling","facadeGlass","exteriorGlazing","haixuExteriorGlazing","campusLandscape","r829FurnitureBatch","r8210OverviewProxy","a2CoreRoot","role","type","dynamic","animated","liftDoor","door"],zi=["onBeforeRender","onAfterRender","onBeforeShadow","onAfterShadow"],$o=new WeakMap,Zo=new WeakMap;function jo(r){let e=Object.getPrototypeOf(r),t=$o.get(e);if(!t){for(let n=e;n;n=Object.getPrototypeOf(n))Object.hasOwn(n,"traverse")&&Object.hasOwn(n,"updateMatrixWorld")&&(t=n);$o.set(e,t)}return!!t&&zi.every(n=>r[n]===t[n])}function yh(r){let e=Object.getPrototypeOf(r),t=Zo.get(e);if(!t){for(let n=e;n;n=Object.getPrototypeOf(n))Object.hasOwn(n,"setValues")&&Object.hasOwn(n,"onBeforeCompile")&&(t=n);Zo.set(e,t)}return!!t&&r.onBeforeCompile===t.onBeforeCompile}function vh(r){return Ko.map(e=>r.userData?.[e])}function bh(r,e){return r.userData?.ceiling?"ceiling":r.userData?.facadeGlass||r.userData?.exteriorGlazing||r.userData?.haixuExteriorGlazing?"glass":r.userData?.category||e}function Jo(r){return{object:r,parent:r.parent,children:[...r.children],name:r.name,visible:r.visible,metadata:vh(r),matrix:r.matrix.clone(),position:r.position.clone(),quaternion:r.quaternion.clone(),scale:r.scale.clone(),matrixAutoUpdate:r.matrixAutoUpdate,renderOrder:r.renderOrder,layers:r.layers.mask,castShadow:r.castShadow,receiveShadow:r.receiveShadow,frustumCulled:r.frustumCulled,hooks:zi.map(e=>r[e])}}function Sh(r,e){let t=r.object;return(t===e||t.parent===r.parent)&&t.children.length===r.children.length&&r.children.every((n,i)=>t.children[i]===n)&&t.name===r.name&&t.visible===r.visible&&Ko.every((n,i)=>t.userData?.[n]===r.metadata[i])&&t.matrixAutoUpdate===r.matrixAutoUpdate&&t.matrix.equals(r.matrix)&&(!t.matrixAutoUpdate||t.position.equals(r.position)&&t.quaternion.equals(r.quaternion)&&t.scale.equals(r.scale))&&t.renderOrder===r.renderOrder&&t.layers.mask===r.layers&&t.castShadow===r.castShadow&&t.receiveShadow===r.receiveShadow&&t.frustumCulled===r.frustumCulled&&zi.every((n,i)=>t[n]===r.hooks[i])}function Mh(r){let e=(t,n)=>({name:t,attribute:n,array:n.array,version:n.version,dataVersion:n.data?.version,itemSize:n.itemSize,normalized:n.normalized,count:n.count,gpuType:n.gpuType});return{geometry:r,index:r.index,indexArray:r.index?.array,indexVersion:r.index?.version,attributes:Object.entries(r.attributes||{}).map(([t,n])=>e(t,n)),groups:JSON.stringify(r.groups),start:r.drawRange?.start,count:r.drawRange?.count,morph:r.morphAttributes,morphKeys:Object.keys(r.morphAttributes||{}),morphAttributes:Object.entries(r.morphAttributes||{}).flatMap(([t,n])=>n.map((i,s)=>({...e(t,i),i:s})))}}function wh(r){let e=r.geometry,t=(n,i)=>n===i.attribute&&n.array===i.array&&n.version===i.version&&n.data?.version===i.dataVersion&&n.itemSize===i.itemSize&&n.normalized===i.normalized&&n.count===i.count&&n.gpuType===i.gpuType;return e.index===r.index&&e.index?.array===r.indexArray&&e.index?.version===r.indexVersion&&Object.keys(e.attributes||{}).length===r.attributes.length&&r.attributes.every(n=>t(e.attributes[n.name],n))&&JSON.stringify(e.groups)===r.groups&&e.drawRange?.start===r.start&&e.drawRange?.count===r.count&&e.morphAttributes===r.morph&&Object.keys(e.morphAttributes||{}).length===r.morphKeys.length&&r.morphKeys.every(n=>Object.hasOwn(e.morphAttributes,n))&&r.morphAttributes.every(n=>t(e.morphAttributes[n.name]?.[n.i],n))&&Object.values(e.morphAttributes||{}).reduce((n,i)=>n+i.length,0)===r.morphAttributes.length}function Ah(r){let e=r.geometry;if(!e?.attributes?.position)return 0;let t=e.index?.count??e.attributes.position.count;return Math.floor(Math.max(0,Math.min(t-(e.drawRange?.start||0),e.drawRange?.count??1/0))/3)*(r.isInstancedMesh?r.count:1)}function Eh(r){return Object.entries(r.attributes).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>[e,t.array.constructor.name,t.itemSize,t.normalized,t.gpuType].join(":")).join("|")+";index="+!!r.index}function Th(r,e,t){let n=r.geometry,i=r.material,s=n?.attributes?.position;return!t&&jo(r)&&!r.isSkinnedMesh&&!r.isInstancedMesh&&!r.isBatchedMesh&&!r.isLOD&&!r.animations?.length&&!_h.test(r.name)&&!r.userData?.dynamic&&!r.userData?.animated&&!r.userData?.door&&!r.userData?.liftDoor&&!r.customDepthMaterial&&!r.customDistanceMaterial&&!r.morphTargetInfluences?.length&&n?.isBufferGeometry&&!n.isInstancedBufferGeometry&&s&&s.itemSize===3&&(s.array instanceof Float32Array||s.array instanceof Float64Array)&&!Object.values(n.morphAttributes||{}).some(o=>o.length)&&Object.values(n.attributes).every(o=>!o.isInterleavedBufferAttribute&&!o.isInstancedBufferAttribute&&o.count===s.count)&&(!n.drawRange||n.drawRange.start===0&&n.drawRange.count>=(n.index?.count??s.count))&&e.determinant()>1e-12&&!Array.isArray(i)&&i?.isMaterial&&!i.transparent&&!(i.transmission>0)&&!i.isShaderMaterial&&!i.isRawShaderMaterial&&yh(i)&&!i.displacementMap&&!(i.normalMap&&i.normalMapType===jr)}var Qo=r=>[r?.transparent,r?.transmission,r?.visible,r?.onBeforeCompile,r?.displacementMap,r?.normalMap,r?.normalMapType];function Rh(r){let e=Array.isArray(r.material)?r.material:[r.material];return{mesh:r,geometry:r.geometry,material:r.material,list:[...e],flags:e.map(Qo),depth:r.customDepthMaterial,distance:r.customDistanceMaterial,instanceMatrix:r.instanceMatrix,instanceColor:r.instanceColor,count:r.count,morph:r.morphTargetInfluences,skeleton:r.skeleton}}function Ch(r){let e=r.mesh,t=Array.isArray(e.material)?e.material:[e.material];return e.geometry===r.geometry&&e.material===r.material&&t.length===r.list.length&&t.every((n,i)=>n===r.list[i]&&Qo(n).every((s,o)=>s===r.flags[i][o]))&&e.customDepthMaterial===r.depth&&e.customDistanceMaterial===r.distance&&e.instanceMatrix===r.instanceMatrix&&e.instanceColor===r.instanceColor&&e.count===r.count&&e.morphTargetInfluences===r.morph&&e.skeleton===r.skeleton}function ea({model:r,cacheLimit:e=2}={}){if(!r?.isObject3D)throw TypeError("An original overview model is required");if(!Number.isInteger(e)||e<1)throw TypeError("cacheLimit must be a positive integer");let t=new Map,n=new WeakMap,i=0,s=null,o=0,a=!1,l={builds:0,cacheHits:0,cacheMisses:0,invalidations:0,renders:0,nestedRenders:0,bypasses:0,restores:0,disposedGeometries:0,sourceNodes:0,sourceMeshes:0,candidateMeshes:0,visibleCandidates:0,mergedSources:0,fallbackMeshes:0,proxyMeshes:0,triangles:0,signature:null},c=m=>(n.has(m)||n.set(m,++i),n.get(m));function u(m){m.proxy.removeFromParent();for(let g of m.derived)g.dispose(),l.disposedGeometries++;m.proxy.clear()}function d(m){r.updateWorldMatrix(!0,!0);let g=r.matrixWorld.clone().invert(),v=[Jo(r)],w=new Set([r]),E=new Map,_=[],T=new Map,D=[],S=[],C=new j;C.name="R8210 cached overview appearance",C.userData={r8210OverviewProxy:!0},C.matrixAutoUpdate=!1,C.matrix.copy(r.matrix),C.visible=r.visible,C.renderOrder=r.renderOrder,C.layers.mask=r.layers.mask,C.raycast=()=>{};let F={sourceNodes:0,sourceMeshes:0,candidateMeshes:0,visibleCandidates:0,mergedSources:0,fallbackMeshes:0,proxyMeshes:0,triangles:0};function M(A,P={cat:null,named:!1,bridge:!1,basement:!1,interior:!1,hidden:!1,unsafe:!1,groupOrder:0}){if(A.userData?.r829FurnitureBatch||A.userData?.r8210OverviewProxy)return;F.sourceNodes++;let k=bh(A,P.cat),O=P.bridge||mh.test(A.name),z=P.basement||gh.test(A.name),ee=P.interior||xh.test(A.name),J=P.named||ph.test(A.name),V=P.hidden||!A.visible,ie=P.unsafe||!jo(A)||!!A.animations?.length||!!A.userData?.dynamic||!!A.userData?.animated,L=A.isGroup?A.renderOrder:P.groupOrder;if((A.isMesh||A.isLine||A.isPoints)&&(F.sourceMeshes++,!z&&(O||J||A.userData?.campusLandscape||!ee&&fh.has(k))&&A.geometry)){for(let R=A;R;R=R===r?null:R.parent)w.has(R)||(w.add(R),v.push(Jo(R)));if(F.candidateMeshes++,_.push(Rh(A)),E.has(A.geometry)||E.set(A.geometry,Mh(A.geometry)),!V){F.visibleCandidates++,F.triangles+=Ah(A);let R=new ue().multiplyMatrices(g,A.matrixWorld);if(A.isMesh&&Th(A,R,ie)){let N=[c(A.material),Eh(A.geometry),A.layers.mask,A.renderOrder,L,!!A.castShadow,!!A.receiveShadow,!!A.frustumCulled].join(";");T.has(N)||T.set(N,{source:A,groupOrder:L,entries:[]}),T.get(N).entries.push({source:A,matrix:R})}else D.push({source:A,matrix:R,groupOrder:L})}}let X={cat:k,named:J,bridge:O,basement:z,interior:ee,hidden:V,unsafe:ie,groupOrder:L};for(let y of A.children)M(y,X)}function b(A,P,k){let O=new j;O.renderOrder=k,O.matrixAutoUpdate=!1,O.raycast=()=>{},A.name="R8210 appearance "+P.name,A.userData={...A.userData,r8210OverviewProxy:!0},A.layers.mask=P.layers.mask,A.renderOrder=P.renderOrder,A.castShadow=P.castShadow,A.receiveShadow=P.receiveShadow,A.frustumCulled=P.frustumCulled,A.raycast=()=>{},O.add(A),C.add(O),F.proxyMeshes++}function I({source:A,matrix:P,groupOrder:k}){let O=A.clone(!1);O.geometry=A.geometry,O.material=A.material,O.matrixAutoUpdate=!1,O.matrix.copy(P),A.isInstancedMesh&&(O.instanceMatrix=A.instanceMatrix,O.instanceColor=A.instanceColor,O.count=A.count),A.morphTargetInfluences&&(O.morphTargetInfluences=A.morphTargetInfluences),A.isSkinnedMesh&&(O.skeleton=A.skeleton,O.bindMatrix.copy(A.bindMatrix),O.bindMatrixInverse.copy(A.bindMatrixInverse)),O.customDepthMaterial=A.customDepthMaterial,O.customDistanceMaterial=A.customDistanceMaterial;for(let z of zi)O[z]=A[z];b(O,A,k),F.fallbackMeshes++}try{M(r);for(let P of T.values()){if(P.entries.length===1){I(P.entries[0].groupOrder===void 0?{...P.entries[0],groupOrder:P.groupOrder}:P.entries[0]);continue}let k=[],O;try{for(let{source:ee,matrix:J}of P.entries)k.push(ee.geometry.clone().applyMatrix4(J));O=Yo(k,!1)}finally{for(let ee of k)ee.dispose()}if(!O){for(let ee of P.entries)I({...ee,groupOrder:P.groupOrder});continue}S.push(O),O.computeBoundingBox(),O.computeBoundingSphere();let z=new ge(O,P.source.material);z.matrixAutoUpdate=!1,b(z,P.source,P.groupOrder),F.mergedSources+=P.entries.length}for(let P of D)I(P);let A={signature:m,proxy:C,derived:S,records:v,geometries:[...E.values()],materials:_,counts:F};return l.builds++,A}catch(A){throw u({proxy:C,derived:S}),A}}function h(m){return m.records.every(g=>Sh(g,r))&&m.geometries.every(wh)&&m.materials.every(Ch)}function f(m){let g=t.get(m);for(g&&!h(g)&&(t.delete(m),u(g),g=null,l.invalidations++),g?(l.cacheHits++,t.delete(m)):(l.cacheMisses++,g=d(m)),t.set(m,g);t.size>e;){let v=t.keys().next().value,w=t.get(v);t.delete(v),u(w)}return s=g,Object.assign(l,g.counts,{signature:m}),g}function p(m,g,v,{signature:w=""}={}){if(typeof v!="function")throw TypeError("draw must render the supplied scene and camera");if(a||!r.visible||!o&&r.parent!==m)return l.bypasses++,v(m,g);if(o)return l.nestedRenders++,v(m,g);let E=f(w),_=r.parent,T=_.children.indexOf(r),D=r.visible;o++,l.renders++;try{return _.remove(r),_.add(E.proxy),_.children.splice(_.children.indexOf(E.proxy),1),_.children.splice(T,0,E.proxy),v(m,g)}finally{if(E.proxy.removeFromParent(),r.removeFromParent(),_.add(r),_.children.splice(_.children.indexOf(r),1),_.children.splice(Math.min(T,_.children.length),0,r),r.visible=D,o--,l.restores++,a){for(let S of t.values())u(S);t.clear(),s=null}}}return{render:p,stats:l,get proxy(){return s?.proxy||null},dispose(){if(!a&&(a=!0,!o)){for(let m of t.values())u(m);t.clear(),s=null}}}}var hs=new Set(["whole","a1whole","a2whole"]);function Ih(r){return JSON.stringify(Object.fromEntries(Object.entries(r).filter(([e])=>!["view","rotate","paused","labels"].includes(e))))}function Ph({view:r,mode:e,scene:t,camera:n,mainScene:i,mainCamera:s,model:o}){return hs.has(r)&&e==="auto"&&t===i&&n===s&&o?.visible&&o.parent===t}function ta({api:r}){if(!window.R8210_DATA)return;let e=r.models.whole.parent,t=window.HAIXU_R829_UI,n=new WeakMap,i={renders:0,overviewFrames:0,fullFrames:0,lastMode:"",lastView:""},s=document.createElement("small");s.id="r8210OverviewStatus",s.setAttribute("role","status"),s.style.cssText="display:block;font-size:11px;color:#34584d;line-height:1.35",document.querySelector(".r827-context").append(s);let o=document.querySelector("#r829Quality");o.options[0].textContent="\u81EA\u52A8 \xB7 \u603B\u89C8\u5916\u89C2 / \u697C\u5C42\u5B8C\u6574",o.options[1].textContent="\u5B8C\u6574\u7EC6\u8282\uFF08\u6574\u680B\u8F83\u6162\uFF09",o.closest("label").querySelector("span").textContent="\u663E\u793A\u7EC6\u8282";function a(h){let f=n.get(h);return f||(f=ea({model:h}),n.set(h,f)),f}let l=window.R8212_DATA?"/special/\u6D77\u5E8F_R8.2.12_20F\u9AD8\u7BA1\u529E\u516C\u5BA4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html":window.R8211_DATA?"/special/\u6D77\u5E8F_R8.2.11_A2\u516C\u5171\u536B\u751F\u95F4_\u4E13\u9879\u67E5\u770B\u5668.html":"/special/\u6D77\u5E8F_R8.2.10_\u6574\u680B\u6D41\u7545\u67E5\u770B_\u4E13\u9879\u67E5\u770B\u5668.html";function c(){let h=r.state.view,f=hs.has(h),p=t.quality.stats.mode==="detail",m=f&&!p?"exterior":"full";document.body.dataset.r8210Display=m,o.value=t.quality.stats.mode;let g=f?p?"\u5B8C\u6574\u7EC6\u8282 \xB7 \u539F\u5B8C\u6574\u6A21\u578B\uFF0C\u6574\u680B\u7ED8\u5236\u8F83\u6162":"\u5EFA\u7B51\u5916\u89C2 \xB7 \u5BA4\u5185\u8BF7\u9009\u697C\u5C42\uFF0C\u6216\u5207\u6362\u5B8C\u6574\u7EC6\u8282":"\u5F53\u524D\u697C\u5C42 / \u4E13\u9879 \xB7 \u5B8C\u6574\u6A21\u578B\u7EC6\u8282";s.textContent!==g&&(s.textContent=g);let v=window.R828_DATA.plans.find(E=>(E.viewId||E.id)===h),w=l+"#"+(v?.id||(["link22","link25","p0overview"].includes(h)?h:"p0overview"));for(let E of["r827Special","detail"]){let _=document.getElementById(E);_.href=w,_.textContent="\u6253\u5F00\u672C\u7248\u697C\u5C42\u4E0E\u6865\u5ECA\u4E13\u9879 \u2197"}}let u=t.quality.setMode;t.quality.setMode=function(h){u(h),c()};let d={stats:i,sync:c,controller:a,render(h,f,p,m,g){i.renders++;let v=Ph({view:r.state.view,mode:t.quality.stats.mode,scene:f,camera:p,mainScene:e,mainCamera:r.camera,model:h});return i.lastMode=v?"exterior":"full",i.lastView=r.state.view,v?(i.overviewFrames++,a(h).render(f,p,m,{signature:Ih(r.state)})):(i.fullFrames++,g())}};window.HAIXU_R8210_UI=d,new MutationObserver(c).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-lighting"]});for(let h of r.VIEWS)hs.has(h.id)&&(h.sub=(window.R8212_DATA?"R8.2.12":window.R8211_DATA?"R8.2.11":"R8.2.10")+" \xB7 \u5EFA\u7B51\u5916\u89C2 / \u5B8C\u6574\u7EC6\u8282\u53EF\u5207\u6362");c(),document.body.dataset.r8210Ready="true"}var na=`/* Current viewer chrome. Existing model materials and geometry are untouched. */
body[data-r827-shell] { --ink:#244941; --muted:#667a71; --line:#d7e1d9; --paper:#fbfcf7; }
body[data-r827-shell] header { height:64px; gap:12px; padding:0 22px; }
body[data-r827-shell] header>b { font-size:19px; letter-spacing:1px; }
body[data-r827-shell] header>span,body[data-r827-shell] header>em { display:none; }
body[data-r827-shell] header .web-version { font-size:10px; }
body[data-r827-shell] header .header-actions { display:none; }
body[data-r827-shell] .r827-header-actions { display:flex; gap:7px; margin-left:auto; }
body[data-r827-shell] button,body[data-r827-shell] a { -webkit-tap-highlight-color:transparent; }
body[data-r827-shell] .r827-button { display:inline-flex; align-items:center; justify-content:center; min-height:38px; border:1px solid var(--line); border-radius:9px; padding:8px 13px; background:var(--paper); color:var(--ink); font-size:12px; cursor:pointer; text-decoration:none; gap:6px; white-space:nowrap; }
body[data-r827-shell] .r827-button:hover { background:#e9f0e7; }
body[data-r827-shell] .r827-button:disabled { opacity:.45; cursor:not-allowed; }
body[data-r827-shell] .r827-button:disabled { opacity:.45; cursor:default; }
body[data-r827-shell] .r827-button[aria-expanded=true],body[data-r827-shell] .r827-button[aria-pressed=true] { color:white; background:#315b4d; border-color:#315b4d; }
body[data-r827-shell] .r827-commandbar { height:106px; padding:13px 22px; border-bottom:1px solid var(--line); background:#f5f8f1; display:flex; align-items:center; justify-content:space-between; gap:20px; }
body[data-r827-shell] .r827-context { min-width:0; }
body[data-r827-shell] .r827-context small { display:block; font-size:10px; color:var(--muted); margin-bottom:5px; }
body[data-r827-shell] .r827-context strong { display:block; font-size:18px; font-weight:600; line-height:1.4; }
body[data-r827-shell] .r827-context p { font-size:11px; line-height:1.4; margin:5px 0 0; color:var(--muted); }
body[data-r827-shell] .r827-selectors { display:flex; gap:10px; flex:0 1 420px; }
body[data-r827-shell] .r827-selectors label { display:block; min-width:0; }
body[data-r827-shell] .r827-selectors label:first-child { flex:0 0 135px; }
body[data-r827-shell] .r827-selectors label:last-child { flex:1; }
body[data-r827-shell] .r827-selectors span { display:block; color:var(--muted); font-size:10px; margin-bottom:6px; }
body[data-r827-shell] .r827-selectors select { min-height:42px; width:100%; background:#fff; border:1px solid #cbd8ce; border-radius:9px; padding:8px 30px 8px 11px; color:var(--ink); font-size:12px; }
body[data-r827-shell] .layout,body[data-r827-shell].panel-hidden .layout,body[data-r827-shell].focus .layout { display:grid; height:calc(100dvh - 170px); grid-template-columns:minmax(0,1fr); }
body[data-r827-shell] .side.left,body[data-r827-shell] .side.right { display:none; position:static; width:auto; z-index:auto; box-shadow:none; padding:18px; background:var(--paper); }
body[data-r827-shell].r827-navigation-open .layout { grid-template-columns:280px minmax(0,1fr); }
body[data-r827-shell].r827-navigation-open .side.left { display:block; }
body[data-r827-shell].r827-panel-open .layout { grid-template-columns:minmax(0,1fr) 330px; }
body[data-r827-shell].r827-panel-open .side.right { display:block; }
body[data-r827-shell] .stage { min-width:0; min-height:0; }
body[data-r827-shell] .badge,body[data-r827-shell] .tools,body[data-r827-shell] .nav-help,body[data-r827-shell] #mobileFloors { display:none!important; }
body[data-r827-shell].drawer-open::after { display:none; }
body[data-r827-shell] .r827-view-tools { position:absolute; bottom:23px; left:50%; transform:translateX(-50%); display:flex; gap:4px; padding:5px; border:1px solid #d5dfd5; border-radius:13px; background:#fbfcf5ed; box-shadow:0 6px 24px #23433218; max-width:calc(100% - 24px); }
body[data-r827-shell] .r827-view-tools .r827-button { min-height:40px; border:0; padding:9px 15px; background:transparent; }
body[data-r827-shell] .r827-view-tools .r827-button[aria-pressed=true] { background:#315b4d; }
body[data-r827-shell] .r827-view-tools .r827-button:hover { background:#e5ede2; }
body[data-r827-shell] .r827-view-tools .r827-button[aria-pressed=true]:hover { background:#315b4d; }
body[data-r827-shell] .r827-view-tools .r827-divider { width:1px; background:#d7e1d9; margin:8px 3px; }
body[data-r827-shell] .orientation { right:22px; bottom:91px; }
body[data-r827-shell] .r827-hint { position:absolute; left:20px; bottom:92px; color:#607768; font-size:10px; pointer-events:none; }
body[data-r827-shell] .room-label small { display:none; }
body[data-r827-shell] .r827-panel-heading { display:flex; align-items:center; justify-content:space-between; margin-bottom:15px; }
body[data-r827-shell] .r827-panel-heading h2 { margin:0; font-size:15px; }
body[data-r827-shell] .r827-panel-heading button { min-width:38px; padding:6px; font-size:18px; }
body[data-r827-shell] .r827-summary { padding:14px; background:#edf3e8; border:1px solid #dbe5d6; border-radius:10px; margin-bottom:15px; }
body[data-r827-shell] .r827-summary strong { font-size:14px; display:block; line-height:1.5; }
body[data-r827-shell] .r827-summary p { font-size:12px; line-height:1.75; margin:8px 0 0; color:var(--muted); }
body[data-r827-shell] .r827-detail-fold { border-top:1px solid var(--line); margin-top:15px; padding-top:14px; }
body[data-r827-shell] .r827-detail-fold summary { font-size:12px; cursor:pointer; color:#315b4d; line-height:1.5; }
body[data-r827-shell] .r827-detail-fold p { font-size:11px; color:var(--muted); line-height:1.75; }
body[data-r827-shell] .r827-panel-actions { display:grid; gap:8px; margin:14px 0; }
body[data-r827-shell] .r827-panel-actions .r827-button { width:100%; }
body[data-r827-shell] .panel-tabs { margin-bottom:14px; }
body[data-r827-shell] #r7-controls { border:0; padding:0; background:transparent; }
body[data-r827-shell] #r7-controls h3 { display:none; }
body[data-r827-shell] #r7-controls>label { margin:6px 0; padding:10px; min-height:43px; border-radius:8px; background:#eef3e9; font-size:12px; }
body[data-r827-shell] #r7-controls>label input { width:17px; height:17px; }
body[data-r827-shell] #r7-controls>p { font-size:10px; color:var(--muted); line-height:1.6; }
body[data-r827-shell] #r827PlanDialog { width:min(1150px,96vw); max-height:94dvh; border:1px solid #cbd8ce; border-radius:13px; background:var(--paper); color:var(--ink); padding:18px; }
body[data-r827-shell] #r827PlanDialog::backdrop { background:#233a3294; }
body[data-r827-shell] .r827-plan-heading { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:15px; }
body[data-r827-shell] .r827-plan-heading strong { font-size:14px; }
body[data-r827-shell] #r827PlanImage { display:block; width:100%; height:auto; }
body[data-r827-shell] .r827-load-note { color:#627264; font-size:11px; line-height:1.6; }
body[data-r827-shell] .loading.r827-error { padding:20px; gap:12px; }
body[data-r827-shell] .loading.r827-error button { margin:auto; }
@media(max-width:1100px) {
 body[data-r827-shell] .r827-commandbar { gap:15px; }
 body[data-r827-shell] .r827-context strong { font-size:16px; }
 body[data-r827-shell] .r827-selectors { flex-basis:360px; }
 body[data-r827-shell] .r827-selectors label:first-child { flex-basis:120px; }
}
@media(max-width:700px) {
 body[data-r827-shell] header { height:58px; padding:0 12px; gap:8px; }
 body[data-r827-shell] header>b { font-size:16px; }
 body[data-r827-shell] header .web-version { display:inline; padding:4px 6px; font-size:9px; }
 body[data-r827-shell] .r827-header-actions { gap:4px; }
 body[data-r827-shell] .r827-header-actions .r827-button { padding:6px 9px; min-height:36px; font-size:11px; }
 body[data-r827-shell] .r827-commandbar { height:151px; padding:10px 12px 12px; flex-direction:column; align-items:stretch; gap:8px; }
 body[data-r827-shell] .r827-context strong { font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
 body[data-r827-shell] .r827-context small { font-size:9px; margin-bottom:3px; }
 body[data-r827-shell] .r827-context p { display:none; }
 body[data-r827-shell] .r827-selectors { flex:0 0 auto; gap:8px; }
 body[data-r827-shell] .r827-selectors label:first-child { flex-basis:106px; }
 body[data-r827-shell] .r827-selectors select { font-size:11px; min-height:40px; }
 body[data-r827-shell] .r827-selectors span { margin-bottom:4px; font-size:9px; }
 body[data-r827-shell] .layout,body[data-r827-shell].panel-hidden .layout,body[data-r827-shell].focus .layout { height:calc(100dvh - 209px); grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(0,1fr); }
 body[data-r827-shell].r827-navigation-open .layout,body[data-r827-shell].r827-panel-open .layout { grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(150px,1fr) auto; }
 body[data-r827-shell] .stage { grid-row:1; grid-column:1; }
 body[data-r827-shell] .side.left,body[data-r827-shell] .side.right { grid-row:2; grid-column:1; max-height:42dvh; width:100%; padding:14px; border:0; border-top:1px solid #c9d7ca; box-shadow:0 -3px 14px #23433212; }
 body[data-r827-shell] .r827-view-tools { bottom:12px; padding:4px; gap:1px; max-width:calc(100% - 12px); }
 body[data-r827-shell] .r827-view-tools .r827-button { padding:8px 10px; font-size:11px; min-height:37px; }
 body[data-r827-shell] .r827-view-tools .r827-divider { margin:7px 2px; }
 body[data-r827-shell] .r827-hint { left:12px; bottom:66px; font-size:9px; }
 body[data-r827-shell] .orientation { right:12px; bottom:65px; font-size:9px; }
 body[data-r827-shell] .orientation b { font-size:16px; }
 body[data-r827-shell] .r827-panel-heading { margin-bottom:10px; }
}
`;function Lh({updateControls:r,isAnimating:e=()=>!1,isBlocked:t=()=>!1,minFrameInterval:n=0,now:i=()=>globalThis.performance?.now?.()??Date.now()}={}){let s=!0,o=-1/0,a={rendered:0,skipped:0,updates:0,invalidations:0,lastReason:"initial"};function l(d="change"){s=!0,a.invalidations++,a.lastReason=d}function c(d=i()){if(t())return a.skipped++,!1;!s&&r&&(a.updates++,r()===!0&&l("controls-update"));let h=!!e();return!s&&!h||Number.isFinite(d)&&d-o<n?(a.skipped++,!1):(s=!1,o=d,a.rendered++,!0)}function u(d){if(!Number.isFinite(d)||d<0)throw Error("Invalid render interval");n=d,l("frame-policy")}return{invalidate:l,shouldRender:c,stats:a,setMinFrameInterval:u,get dirty(){return s}}}function ia({api:r,root:e,dialog:t}){let n=()=>JSON.stringify(Object.entries(r.state).filter(([,d])=>d===null||["boolean","number","string"].includes(typeof d))),i=()=>{let d=Number(window.LIFT611?.clock);return Number.isFinite(d)?Math.floor(d):null},s=n(),o=i(),a=Lh({updateControls:()=>{let d=n(),h=i();return d!==s&&(s=d,a.invalidate("api-state")),h!==o&&(o=h,a.invalidate("lift-animation")),r.controls.update()},isAnimating:()=>!!r.state.rotate&&!r.state.paused,isBlocked:()=>!!t?.open||!!window.HAIXU_DRAWINGS?.dialog?.open||!!window.HAIXU_DRAWING_BATCH,minFrameInterval:40}),l=d=>a.invalidate(d);for(let d of["start","change","end"])r.controls.addEventListener(d,()=>l("controls-"+d));for(let d of["click","change","input","toggle","close","load"])document.addEventListener(d,()=>l("dom-"+d),!0);for(let d of["pointerdown","pointerup","wheel","touchstart","touchend"])e.addEventListener(d,()=>l("canvas-"+d),{passive:!0});window.addEventListener("resize",()=>l("window-resize")),document.addEventListener("visibilitychange",()=>{document.hidden||l("visible")});let c=["data-view","data-ready","data-r7-ready","data-r827-ready","data-ceiling","data-lighting","data-chandeliers","data-r7-doors","data-r7-light","data-cut-elevation","data-lift-mode","data-lift-calls","data-lift-suspended","data-lift-assigned","data-lift-flow","data-parking-layers","data-parking-found","data-ground-a-routes","data-core-level","data-podium610-mode","data-r6-layers"],u=new Map(c.map(d=>[d,document.body.getAttribute(d)]));return new MutationObserver(d=>{let h=!1;for(let f of d){let p=f.attributeName,m=document.body.getAttribute(p);u.get(p)!==m&&(u.set(p,m),h=!0)}h&&l("model-state")}).observe(document.body,{attributes:!0,attributeFilter:c}),a}var Ut="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",ra="/special/\u6D77\u5E8F_R8.2.7_\u6865\u5ECA\u4E0E\u697C\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",Y=r=>document.querySelector(r),Hi=r=>r<0?"B"+Math.abs(r):r+"F",Un=(r,e)=>r.getObjectByName(e)||r.getObjectByName(ae.sanitizeNodeName(e));function Vi(r){r.updateWorldMatrix(!0,!0);let e=r.clone(!0);return e.matrixAutoUpdate=!1,e.matrix.copy(r.matrixWorld),e}function Gi({api:r,label:e}){let t=window.R827_DATA;if(!t)return;let n=r.models.whole.parent;for(let s of t.plans){let o=s.viewId||s.id,a=r.VIEWS.find(u=>u.id===o),l=Un(r.models.whole,s.rootName);if(!a||!l||o.startsWith("link"))continue;let c=new j;if(c.name="R827_"+s.id,c.userData.r7Twin=!0,c.add(Vi(l)),s.coreSource){let u=Un(r.models.whole,s.coreSource);u&&c.add(Vi(u))}c.visible=!1,r.models[o]?.parent?.remove(r.models[o]),r.models[o]=c,n.add(c),a.cn=(s.tower||"A2")+" "+Hi(s.floor)+" "+s.name[0],a.en=s.name[1]||"",a.sub=s.designTheme||s.name[0],a.desc=s.name[0]+"\u3002\u67E5\u770B\u4FDD\u7559\u7684\u697C\u5C42\u5E03\u5C40\u3001\u5BB6\u5177\u4E0E\u516C\u5171\u4EA4\u901A\u3002",a.note=Ut+"\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\uFF0C\u672C\u7248\u4E0D\u63D0\u4F9B\u53EF\u8FD0\u8425\u670D\u52A1\u68AF\u3002",s.labels?.length&&(r.LABELS[o]=s.labels.map(u=>e(u.cn,u.en,u.at)))}for(let s of t.bridge.bridges||[]){let o=r.models["link"+s.floor],a=Un(r.models.whole,s.rootName);o&&a&&!Un(o,s.rootName)&&o.add(Vi(a));let l=r.VIEWS.find(c=>c.id==="link"+s.floor);l&&(l.cn=s.floor+"F \u53CC\u5854\u6865\u5ECA",l.sub="\u65B9\u6848A \xB7 2.4m\u901A\u884C\u5E26 \xB7 \u4E24\u7AEF\u6ED1\u52A8\u652F\u5EA7",l.note=Ut+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}let i=new j;i.name="R827_BRIDGE_OVERVIEW",i.userData.r7Twin=!0;for(let s of t.overviewRootNames||[]){let o=Un(r.models.whole,s);o&&i.add(Vi(o))}i.visible=!1,n.add(i),r.models.p0overview=i,r.VIEWS.push({id:"p0overview",group:"\u6865\u5ECA",cn:"\u6865\u5ECA\u7ED3\u6784\u603B\u89C8",en:"22F / 25F SCHEME A",sub:"22F\u4E0E25F \xB7 \u6841\u67B6\u3001\u652F\u5EA7\u53CA\u4F38\u7F29\u7F1D",desc:"\u4E24\u5904\u6865\u5ECA\u65B9\u6848A\u6982\u5FF5\u8868\u8FBE\uFF1B\u53EF\u5207\u6362\u81F322F\u621625F\u67E5\u770B\u4E24\u5854\u63A5\u5165\u3002",stats:[["\u6865\u5ECA\u8DE8\u8DDD","\u7EA630m"],["\u901A\u884C\u5E26","2.4m"],["\u5FC5\u8981\u758F\u6563\u51FA\u53E3","\u4E0D\u8BA1\u5165"]],legend:[["#ad8760","\u6865\u5ECA\u4E0E\u6ED1\u52A8\u652F\u5EA7"]],note:Ut+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002"}),r.LABELS.p0overview=[];for(let s of["whole","a1whole","a2whole"]){let o=r.VIEWS.find(a=>a.id===s);o&&(o.sub="\u53CC\u5854\u4E0E\u4FDD\u7559\u7684\u697C\u5C42\u5E03\u5C40 \xB7 R8.2.7",o.note=Ut+"\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}}function Wi({api:r,select:e,apply:t}){let n=window.R827_DATA;if(!n)return;document.body.dataset.r827Shell="true";let i=document.createElement("style");i.textContent=na,document.head.append(i);let s=document.createElement("div");s.className="r827-header-actions",s.innerHTML='<button id="r827Navigation" class="r827-button" aria-expanded="false" aria-controls="r827NavigationPanel">\u5BFC\u822A</button><button id="r827Layers" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">\u56FE\u5C42</button><button id="r827Info" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">\u8BE6\u60C5</button>',Y("header").append(s);let o=document.createElement("section");o.className="r827-commandbar",o.setAttribute("aria-label","\u5F53\u524D\u89C6\u56FE\u4E0E\u697C\u5C42\u9009\u62E9"),o.innerHTML='<div class="r827-context" aria-live="polite"><small id="r827Breadcrumb">\u6D77\u5E8F \xB7 \u53CC\u5854\u5EFA\u7B51</small><strong id="r827CurrentTitle">\u53CC\u5854\u6574\u680B\u603B\u89C8</strong><p id="r827CurrentPurpose">\u9009\u62E9\u5854\u697C\u548C\u697C\u5C42\uFF0C\u67E5\u770B\u7A7A\u95F4\u5E03\u5C40\u3002</p></div><div class="r827-selectors"><label><span>\u67E5\u770B\u8303\u56F4</span><select id="r827Tower" aria-label="\u9009\u62E9\u5854\u697C\u6216\u6865\u5ECA"><option value="overview">\u5EFA\u7B51\u603B\u89C8</option><option value="a1">A1 \u539F\u5854</option><option value="a2">A2 \u672A\u6765\u6298\u5E06</option><option value="bridges">\u53CC\u5854\u6865\u5ECA</option></select></label><label><span>\u697C\u5C42\u4E0E\u7528\u9014</span><select id="r827Floor" aria-label="\u9009\u62E9\u697C\u5C42\u4E0E\u7528\u9014"></select></label></div>',Y(".layout").before(o);let a=document.createElement("div");a.className="r827-view-tools",a.setAttribute("aria-label","\u67E5\u770B\u6A21\u578B"),a.innerHTML='<button id="r827Perspective" class="r827-button" aria-pressed="true">\u7ACB\u4F53</button><button id="r827Top" class="r827-button" aria-pressed="false">\u4FEF\u89C6</button><button id="r827Front" class="r827-button" aria-pressed="false">\u6B63\u9762</button><i class="r827-divider"></i><button id="r827Reset" class="r827-button">\u590D\u4F4D</button><button id="r827Plan" class="r827-button">\u5E73\u9762\u56FE</button>',Y("#stage").append(a);let l=document.createElement("span");l.className="r827-hint",l.textContent="\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E",Y("#stage").append(l);let c=Y(".side.left"),u=Y(".side.right");c.id="r827NavigationPanel",u.id="r827InformationPanel";function d(L,X,y){let R=document.createElement("div");return R.className="r827-panel-heading",R.innerHTML="<h2>"+X+'</h2><button id="'+y+'" class="r827-button" aria-label="\u5173\u95ED'+X+'">\xD7</button>',L.prepend(R),Y("#"+y)}d(c,"\u697C\u5C42\u5BFC\u822A","r827NavigationClose").onclick=b,d(u,"\u7A7A\u95F4\u4E0E\u56FE\u5C42","r827InfoClose").onclick=b,c.querySelectorAll(":scope>h2,:scope>.eyebrow").forEach(L=>L.hidden=!0);let h=Y("#viewDetails"),f=document.createElement("details");f.className="r827-detail-fold",f.id="r827LegacyDetails",f.innerHTML="<summary>\u7A7A\u95F4\u8D44\u6599\u4E0E\u4E13\u9879\u5165\u53E3</summary>";for(let L of[...h.children])f.append(L);h.append(f);let p=document.createElement("section");p.className="r827-summary",p.innerHTML='<strong id="r827InfoTitle"></strong><p id="r827InfoPurpose"></p>',h.prepend(p);let m=document.createElement("div");m.className="r827-panel-actions",m.innerHTML='<button id="r827InfoPlan" class="r827-button">\u6253\u5F00\u672C\u5C42\u5E73\u9762\u56FE</button><a id="r827Special" class="r827-button" target="_blank" rel="noopener" href="'+ra+'">\u6253\u5F00\u6865\u5ECA\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668 \u2197</a>',p.after(m);let g=document.createElement("details");g.className="r827-detail-fold",g.id="r827Professional",g.innerHTML='<summary>\u65B9\u6848\u72B6\u6001\u4E0E\u4E13\u4E1A\u590D\u6838</summary><p id="r827Withdrawal">\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\u3002\u4FDD\u7559\u65E2\u6709\u5BA2\u68AF\u4E0E\u697C\u5C42\u5E03\u5C40\uFF1B\u8D2F\u901A\u670D\u52A1\u68AF\u53CA\u540E\u52E4\u95ED\u73AF\u9700\u8981\u91CD\u65B0\u63D0\u51FA\u65B9\u6848\u3002</p><p id="r827Pending">'+Ut+"\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002</p><p>22\u201424F\u7F3A\u5B8C\u6574\u5E73\u9762\u6570\u636E\uFF1A\u4E0D\u4F5C\u4E3A\u5DF2\u5B8C\u6210\u7684\u8D27\u68AF\u51C0\u7A7A\u68C0\u67E5\u3002\u672C\u7248\u4E0D\u63D0\u4F9B\u8D27\u68AF\u9A8C\u6536\u6216\u8FD0\u8425\u7ED3\u8BBA\u3002</p>",m.after(g);let v=[...document.querySelectorAll("[data-panel-tab]")];v.forEach(L=>{L.textContent=L.dataset.panelTab==="controls"?"\u56FE\u5C42":"\u7A7A\u95F4\u8BE6\u60C5"});let w=document.createElement("details");w.className="r827-detail-fold",w.id="r827AdvancedControls",w.innerHTML="<summary>\u66F4\u591A\u663E\u793A\u4E0E\u4E13\u9879\u63A7\u5236</summary>";for(let L of[...Y("#viewControls").children])L.id!=="r7-controls"&&w.append(L);Y("#viewControls").append(w);let E=Y("#labels")?.closest("label");E&&(E.firstChild.textContent="\u7A7A\u95F4\u6807\u7B7E",Y("#viewControls").prepend(E));let _=document.createElement("dialog");_.id="r827PlanDialog",_.innerHTML='<div class="r827-plan-heading"><strong id="r827PlanTitle">\u5E73\u9762\u56FE</strong><button id="r827PlanClose" class="r827-button">\u5173\u95ED</button></div><img id="r827PlanImage" alt="\u5F53\u524D\u697C\u5C42\u5E73\u9762\u56FE"><p class="r827-load-note">\u6982\u5FF5\u5E73\u9762 \xB7 '+Ut+"</p>",document.body.append(_),Y("#r827PlanClose").onclick=()=>_.close(),_.addEventListener("click",L=>{L.target===_&&_.close()});let T=L=>n.plans.find(X=>(X.viewId||X.id)===L),D=L=>L==="a1whole"?"a1":L.startsWith("a2")&&L!=="a2core"?"a2":L.startsWith("link")||L==="p0overview"?"bridges":["whole","campus","section","floorcut","lifts","a2core","underground"].includes(L)?"overview":"a1",S=L=>{let X=T(L);return X?X.floor:{b2:-2,b1:-1,ground:1,restaurant2:2,conference3:3,wellness4:4,innovation5:5,innovation6:6,client7:7,research8:8,office:12,hotel21:21,hotel:22,hotel23:23,hotel24:24,bar:25,roof:26}[L]??Number(L.match(/(?:rental|a2f|link)(\d+)/)?.[1]||0)},C="overview";function F(L){let X=r.VIEWS.filter(y=>L==="overview"?["whole","a1whole","a2whole","campus","section","floorcut","a2core"].includes(y.id):L==="bridges"?["p0overview","link13","link22","link23","link24","link25"].includes(y.id):L==="a2"?y.id==="a2whole"||/^a2(?:f\d+|b[12])$/.test(y.id):D(y.id)==="a1"&&!["store","cafe","r6local","r6podium","r5ground"].includes(y.id));return L==="a1"&&X.unshift(r.VIEWS.find(y=>y.id==="a1whole")),(L==="a1"||L==="a2")&&X.sort((y,R)=>y.id.endsWith("whole")?-1:R.id.endsWith("whole")?1:S(y.id)-S(R.id)),X.filter(Boolean)}function M(L){Y("#r827Floor").replaceChildren(...F(L).map(X=>{let y=document.createElement("option"),R=T(X.id);return y.value=X.id,y.textContent=R?Hi(R.floor)+" \xB7 "+R.name[0]:X.cn,y}))}function b(){document.body.classList.remove("r827-navigation-open","r827-panel-open","drawer-open","panel-hidden","focus"),u.classList.remove("panel-open"),Y("#r827Navigation").setAttribute("aria-expanded","false"),Y("#r827Layers").setAttribute("aria-expanded","false"),Y("#r827Info").setAttribute("aria-expanded","false")}function I(L){let X=Y("#"+(L==="navigation"?"r827Navigation":L==="controls"?"r827Layers":"r827Info")),y=X.getAttribute("aria-expanded")!=="true";b(),y&&(document.body.classList.add(L==="navigation"?"r827-navigation-open":"r827-panel-open"),X.setAttribute("aria-expanded","true"),L!=="navigation"&&v.find(R=>R.dataset.panelTab===L).click())}Y("#r827Navigation").onclick=()=>I("navigation"),Y("#r827Layers").onclick=()=>I("controls"),Y("#r827Info").onclick=()=>I("details");function A(L){e(L),b(),ee(),history.replaceState(null,"","#"+L)}Y("#r827Tower").onchange=L=>{C=L.target.value,M(C),A({overview:"whole",a1:"a1whole",a2:"a2whole",bridges:"p0overview"}[C])},Y("#r827Floor").onchange=L=>A(L.target.value);function P(L="persp"){r.state.view==="p0overview"?r.frame(L):r.state.view.startsWith("a2")||r.state.view.startsWith("link")||["whole","a1whole","campus","floorcut","underground","b1","b2"].includes(r.state.view)?window.HAIXU_R7?.refit(L):r.frame(L),document.body.dataset.r827Camera=L;for(let[X,y]of[["r827Perspective","persp"],["r827Top","top"],["r827Front","south"]])Y("#"+X).setAttribute("aria-pressed",String(L===y))}Y("#r827Perspective").onclick=()=>P("persp"),Y("#r827Top").onclick=()=>P("top"),Y("#r827Front").onclick=()=>P("south"),Y("#r827Reset").onclick=()=>P("persp");function k(){let L=r.state.view,X=T(L),y=X?(X.tower||"A2")+" "+Hi(X.floor)+" \xB7 "+X.name[0]:r.VIEWS.find(N=>N.id===L)?.cn;return X?.drawingUrl?{url:X.drawingUrl,title:y}:L==="p0overview"?{url:"/drawings/R827/p0-overview.svg",title:y}:L==="whole"||L==="campus"?{url:"/drawings/campus-ground-r71.svg",title:y}:{url:window.FLOOR_DRAWINGS?.find(N=>N.id===L&&N.drawingVersion!=="R8.2.6"&&!N.url.includes("/R826/"))?.url||null,title:y}}function O(){let L=k();L.url&&(Y("#r827PlanTitle").textContent=L.title||"\u5F53\u524D\u5E73\u9762",Y("#r827PlanImage").src=L.url,_.showModal(),document.body.dataset.r827Drawing=r.state.view)}Y("#r827Plan").onclick=O,Y("#r827InfoPlan").onclick=O;let z=null;function ee(){let L=r.state.view,X=T(L),y=r.VIEWS.find(oe=>oe.id===L),R=D(L);if(C=R,Y("#r827Tower").value=R,M(R),Y("#r827Floor").value=L,z!==L){z=L;let oe=["whole","a1whole","a2whole","campus"].includes(L);(!window.R829_DATA||Y("#labels").checked!==oe)&&(Y("#labels").checked=oe,Y("#labels").dispatchEvent(new Event("change",{bubbles:!0}))),P("persp")}let N=X?.tower||(/^a2/.test(L)?"A2":R==="a1"?"A1":R==="bridges"?"A1 \u21C4 A2":"\u53CC\u5854");Y("#r827Breadcrumb").textContent=N+" / "+(X?Hi(X.floor):R==="bridges"?"\u6865\u5ECA":"\u5EFA\u7B51\u603B\u89C8")+(R==="bridges"?" \xB7 "+Ut:""),Y("#r827CurrentTitle").textContent=y?.cn||L,Y("#r827CurrentPurpose").textContent=X?.designTheme||y?.sub||"\u67E5\u770B\u697C\u5C42\u5E03\u5C40",Y("#r827InfoTitle").textContent=y?.cn||L,Y("#r827InfoPurpose").textContent=X?.name[0]||y?.desc||"",Y("#r827Special").href=ra+"#"+(X?.id||(["link22","link25","p0overview"].includes(L)?L:"p0overview"));let K=Y("#detail");K.href=Y("#r827Special").href,K.textContent="\u6253\u5F00\u6865\u5ECA\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668",K.hidden=!1;let Z=!!k().url;Y("#r827Plan").disabled=!Z,Y("#r827InfoPlan").disabled=!Z,Y("#r827Plan").title=Z?"\u67E5\u770B\u5F53\u524D\u5E73\u9762\u56FE":"\u8BE5\u89C6\u56FE\u6682\u65E0\u5B8C\u6574\u5E73\u9762\u56FE";let Q=Y("#campusBreadcrumb");Q&&(Q.textContent=Y("#r827Breadcrumb").textContent)}Y(".campus-summary").textContent="\u9009\u62E9\u5854\u697C\uFF0C\u518D\u6309\u697C\u5C42\u67E5\u770B";for(let L of["r82Review","r81Permissions"]){let X=Y("#"+L);X&&(X.hidden=!0)}let J=["panelToggle","layersButton","mobileFloors"];for(let L of J)Y("#"+L).onclick=()=>I(L==="mobileFloors"?"navigation":L==="layersButton"?"controls":"details");new MutationObserver(()=>{ee()}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let V=0;new ResizeObserver(()=>{cancelAnimationFrame(V),V=requestAnimationFrame(()=>{!window.HAIXU_R8213_UI?.resizeFocus()&&!window.HAIXU_R8212_UI?.resizeFocus()&&!window.HAIXU_R8211_UI?.resizeFocus()&&P(document.body.dataset.r827Camera||"persp")})}).observe(Y("#stage")),document.addEventListener("keydown",L=>{L.key==="Escape"&&b()}),new MutationObserver(()=>{if(document.body.dataset.r7Error){let L=Y("#loading");L.hidden=!1,L.classList.add("r827-error"),L.replaceChildren();let X=document.createElement("strong");X.textContent="\u6A21\u578B\u52A0\u8F7D\u672A\u5B8C\u6210";let y=document.createElement("p");y.className="r827-load-note",y.textContent="\u8BF7\u91CD\u65B0\u52A0\u8F7D\u9875\u9762\u3002\u82E5\u4ECD\u5931\u8D25\uFF0C\u53EF\u4F7F\u7528\u79BB\u7EBF\u67E5\u770B\u5668\u3002";let R=document.createElement("button");R.className="r827-button",R.textContent="\u91CD\u65B0\u52A0\u8F7D",R.onclick=()=>location.reload(),L.append(X,y,R)}}).observe(document.body,{attributes:!0,attributeFilter:["data-r7-error"]});let ie=ia({api:r,root:Y("#stage"),dialog:_});t(),b(),ee(),window.HAIXU_R827_UI={select:A,fit:P,sync:ee,closePanels:b,openPlan:O,renderCadence:ie},window.HAIXU_R827=n,document.body.dataset.r827Ready="true"}var Fh=r=>document.querySelector(r);function Xi(r){let e=r?.interiorUpdates||[],t=r?.interiorLighting||[];return{updates:e,lights:t,updated:e.length>0||t.length>0,text:e.length||t.length?`${e.length} \u7EC4\u5BB6\u5177\u6DF1\u5316 \xB7 ${t.length} \u7EC4\u706F\u5177\u7EC4\u4EF6`:"\u672C\u5C42\u672C\u7248\u672A\u4FEE\u6539\u5BA4\u5185\u73AF\u5883\uFF0C\u6CBF\u7528\u65E2\u6709\u5E03\u5C40\u3002"}}function fs(r,e){let t=Xi(e);r.dataset.updateCount=String(t.updates.length),r.dataset.lightingCount=String(t.lights.length),r.querySelector("[data-interior-summary]").textContent=t.text;let n=r.querySelector("[data-interior-list]");n.replaceChildren();for(let i of t.updates){let s=document.createElement("li");s.textContent=(i.name||i.type||i.id)+"\uFF1A"+(i.summary||i.description||"\u5BB6\u5177\u4E0E\u914D\u5957\u7EC6\u8282\u66F4\u65B0"),n.append(s)}if(t.lights.length){let i=document.createElement("li");i.textContent="\u706F\u5177\u72EC\u7ACB\u663E\u793A\uFF0C\u5173\u95ED\u5929\u82B1\u4ECD\u53EF\u67E5\u770B\uFF1B\u706F\u5177\u4F4D\u7F6E\u4E0E\u53D1\u5149\u6750\u8D28\u5C5E\u4E8E\u6982\u5FF5\u8868\u8FBE\uFF0C\u7167\u5EA6\u4E0E\u5B89\u88C5\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002",n.append(i)}return t}function Nn({api:r}){if(typeof window<"u"&&window.R829_DATA&&window.HAIXU_R829_UI?.applyLighting){window.HAIXU_R829_UI.applyLighting();return}for(let e of Object.values(r.models))e.traverse(t=>{t.userData.r828&&t.userData.role==="interiorLighting"&&(t.visible=!!r.state.lighting)});for(let e of["#r828Lighting","#lighting",'[data-r7="lighting"]']){let t=Fh(e);t&&(t.checked=!!r.state.lighting)}}var sa="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",Uh="/special/\u6D77\u5E8F_R8.2.8_\u529E\u516C\u5BA4\u5185\u73AF\u5883_\u4E13\u9879\u67E5\u770B\u5668.html",fe=r=>document.querySelector(r);function oa(r,e){let t=window.R827_DATA;window.R827_DATA=r;try{return e()}finally{window.R827_DATA=t}}function aa({api:r,label:e}){let t=window.R828_DATA;if(t){oa(t,()=>Gi({api:r,label:e}));for(let n of t.plans){let i=n.viewId||n.id,s=r.VIEWS.find(a=>a.id===i);if(!s)continue;let o=Xi(n);o.updated&&(s.cn=`${n.tower} ${n.floor}F ${n.designTheme||n.name[0]}`,s.sub=(n.interiorTheme||"\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316")+" \xB7 "+o.text,s.desc=n.name[0]+"\u3002\u672C\u7248\u6DF1\u5316\u65E2\u6709\u529F\u80FD\u5355\u5143\u7684\u5BB6\u5177\u3001\u706F\u5177\u548C\u914D\u5957\u7EC6\u8282\uFF1B\u56FA\u5B9A\u5DE5\u4F4D\u3001\u7ED3\u6784\u548C\u65E2\u6709\u901A\u9053\u4FDD\u6301\u539F\u5E03\u5C40\u3002",s.note=sa+"\uFF1B\u5B8C\u6574\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u7167\u5EA6\u3001\u58F0\u5B66\u53CA\u5B89\u88C5\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002")}for(let n of["whole","a1whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.8 \xB7 \u53CC\u5854\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316",i.note=sa+"\uFF1BSV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\uFF0C\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}}}function la({api:r,select:e,apply:t}){let n=window.R828_DATA;if(!n)return;r.state.lighting=!0,oa(n,()=>Wi({api:r,select:e,apply:t}));let i=window.HAIXU_R827_UI,s=()=>n.plans.find(p=>(p.viewId||p.id)===r.state.view);document.body.dataset.r828Shell="true";let o=document.createElement("style");o.textContent=".r828-interior-updates{margin:14px 0;padding:13px;border:1px solid #cbd8cb;border-radius:10px;background:#eff4e9}.r828-interior-updates h3{margin:0 0 8px;font-size:13px}.r828-interior-updates p,.r828-interior-updates li{font-size:12px;line-height:1.7;color:#526c5e}.r828-interior-updates ul{padding-left:18px;margin:8px 0}.r828-lighting-control{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;background:#edf3e7;border-radius:9px;margin:8px 0}.r828-lighting-control input{accent-color:#315b4d;width:17px;height:17px}",document.head.append(o);let a=document.createElement("section");a.id="r828InteriorUpdates",a.className="r828-interior-updates",a.innerHTML='<h3>\u672C\u7248\u5BA4\u5185\u66F4\u65B0</h3><p id="r828InteriorSummary" data-interior-summary></p><ul id="r828InteriorList" data-interior-list></ul><button id="r828InteriorFocus" class="r827-button">\u8FD1\u770B\u672C\u7248\u66F4\u65B0</button>',fe("#r827Professional").before(a);let l=document.createElement("label");l.className="r828-lighting-control",l.innerHTML='<span>\u706F\u5177\u4E0E\u5DE5\u4F5C\u7167\u660E</span><input id="r828Lighting" type="checkbox" checked>',fe("#viewControls").prepend(l);function c(p){r.state.lighting=p;let m=fe("#lighting");m&&(m.checked=p,m.dispatchEvent(new Event("change",{bubbles:!0})));let g=fe('[data-r7="lighting"]');g&&(g.checked=p),fe("#r828Lighting").checked=p,t(),Nn({api:r}),i.renderCadence.invalidate("interior-lighting")}fe("#r828Lighting").onchange=p=>c(p.target.checked);function u(){let p=s(),m=p?.focusViews?.INTERIOR;m&&(r.state.ceiling=!1,fe("#ceiling").checked=!1,fe("#ceiling").dispatchEvent(new Event("change",{bubbles:!0})),c(!0),r.controls.target.fromArray(m.target),r.camera.position.fromArray(m.position),r.camera.lookAt(r.controls.target),r.controls.update(),r.camera.updateMatrixWorld(!0),document.body.dataset.r828Focus="INTERIOR",i.renderCadence.invalidate("interior-focus"))}fe("#r828InteriorFocus").onclick=u;function d(){let p=s(),m=fs(a,p);fe("#r828InteriorFocus").hidden=!p?.focusViews?.INTERIOR,a.hidden=!p,fe("#r828Lighting").checked=!!r.state.lighting;let g=new Set;for(let E of[...fe("#r827Floor").options])g.has(E.value)?E.remove():g.add(E.value);let v=r.state.view,w=Uh+"#"+(p?.id||(["link22","link25","p0overview"].includes(v)?v:"p0overview"));fe("#r827Special").href=w,fe("#r827Special").textContent="\u6253\u5F00\u529E\u516C\u5BA4\u5185\u73AF\u5883\u4E13\u9879\u67E5\u770B\u5668 \u2197",fe("#detail").href=w,fe("#detail").textContent="\u6253\u5F00\u672C\u7248\u5BA4\u5185\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668",fe("#r827Withdrawal").textContent="SV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\u3002\u672C\u7248\u66F4\u65B0\u53CC\u5854\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\uFF1B\u8D2F\u901A\u670D\u52A1\u68AF\u4E0E\u65E5\u5E38\u540E\u52E4\u95ED\u73AF\u4ECD\u5F85\u53E6\u63D0\u65B9\u6848\u3002",m.updated&&(fe("#r827CurrentPurpose").textContent=(p.interiorTheme||"\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316")+" \xB7 "+m.text)}function h(){i.sync(),d()}let f=()=>{if(r.state.view!=="p0overview")return i.openPlan();fe("#r827PlanTitle").textContent="R8.2.8 \xB7 \u6865\u5ECA\u7ED3\u6784\u603B\u89C8",fe("#r827PlanImage").src="/drawings/R828/p0-overview.svg",fe("#r827PlanDialog").showModal(),document.body.dataset.r827Drawing=r.state.view};fe("#r827Plan").onclick=f,fe("#r827InfoPlan").onclick=f,new MutationObserver(d).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-lighting"]}),document.addEventListener("change",p=>{(p.target.id==="lighting"||p.target.dataset.r7==="lighting")&&(fe("#r828Lighting").checked=!!r.state.lighting)}),c(!0),d(),window.HAIXU_R828_UI={...i,sync:h,openPlan:f,focusInterior:u},window.HAIXU_R828=n,document.body.dataset.r828Ready="true"}var ps="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",ca="/special/\u6D77\u5E8F_R8.2.6_P0\u5B9E\u65BD_\u4E13\u9879\u67E5\u770B\u5668.html",Nh=(r,e)=>r.getObjectByName(e)||r.getObjectByName(ae.sanitizeNodeName(e));function On(r){r.updateWorldMatrix(!0,!0);let e=r.clone(!0);return e.matrixAutoUpdate=!1,e.matrix.copy(r.matrixWorld),e}function ua({api:r,label:e}){let t=window.R826_DATA;if(!t)return;let n=r.models.whole.parent,i=new Map,s=new Set([...t.plans.flatMap(l=>[l.rootName,l.coreSource]),...t.overviewRootNames,...t.bridge.bridges.map(l=>l.rootName)].filter(Boolean).map(l=>ae.sanitizeNodeName(l)));r.models.whole.traverse(l=>{s.has(l.name)&&!i.has(l.name)&&i.set(l.name,l)});let o=l=>i.get(l)||i.get(ae.sanitizeNodeName(l));for(let l of t.plans){let c=r.VIEWS.find(f=>f.id===l.viewId),u=o(l.rootName);if(!c||!u)continue;let d=r.models[l.viewId],h="R826_SV1_"+(l.floor<0?"B"+Math.abs(l.floor):l.floor+"F");if(d?.getObjectByName(h))d.userData.r7Twin=!0;else{if(d=new j,d.name="R826_"+l.id,d.userData.r7Twin=!0,d.add(On(u)),l.coreSource){let f=o(l.coreSource);f&&!d.getObjectByName(l.coreSource)&&d.add(On(f))}d.visible=!1,r.models[l.viewId]?.parent?.remove(r.models[l.viewId]),r.models[l.viewId]=d,n.add(d)}c.sub="R8.2.6 \xB7 SV1\u540E\u52E4\u4E95\u9053\u4E0E\u79FB\u4F4D\u68C0\u67E5",c.note="\u6982\u5FF5\u51E0\u4F55\u8868\u8FBE\uFF1B"+ps+"\u300222\u201424F\u4E95\u9053\u5360\u7528\u4E0E\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\uFF0C\u697C\u677F\u5F00\u6D1E\u3001\u5E95\u5751\u3001\u524D\u5BA4\u53CA\u5B9E\u9645\u8FD0\u8425\u4ECD\u5F85\u786E\u8BA4\u3002",l.labels?.length&&(r.LABELS[l.viewId]=l.labels.map(f=>e(f.cn,f.en,f.at)))}for(let l of["link22","link25","a2whole","floorcut","section","campus","b1","b2"]){let c=r.models[l];if(!c)continue;let u=new Map,d=new Set([...t.plans.map(h=>h.rootName),"LINK_22F","LINK_25F"]);c.traverse(h=>{d.has(h.name)&&!u.has(h.name)&&u.set(h.name,h)});for(let h of d){let f=u.get(h),p=o(h),m=Number(h.match(/^A2_(\d+)F$/)?.[1]),g=h.match(/^A2_(B[12])$/)?.[1],v=m?"R826_SV1_"+m+"F":g?"R826_SV1_"+g:null;if(f&&p&&f!==p&&!(v&&f.getObjectByName(v))){let w=f.parent;w&&(w.remove(f),w.add(On(p)))}}}for(let l of t.bridge.bridges||[]){let c=r.models["link"+l.floor],u=o(l.rootName);c&&u&&!Nh(c,l.rootName)&&c.add(On(u))}let a=new j;a.name="R826_P0_OVERVIEW",a.userData.r7Twin=!0;for(let l of t.overviewRootNames||[]){let c=o(l);c&&a.add(On(c))}a.visible=!1,n.add(a),r.models.p0overview=a,r.VIEWS.push({id:"p0overview",group:"R8.2.6 P0",cn:"P0\u4E95\u9053\u4E0E\u6865\u5ECA\u4E13\u9879\u603B\u89C8",en:"SV1 & SCHEME A",sub:"3\xD73m\u4E95\u9053 \xB7 22F/25F\u4E24\u7AEF\u6ED1\u52A8\u652F\u5EA7",desc:"\u6982\u5FF5\u4E95\u9053\u3001\u5E95\u5751\u3001\u51B2\u9876\u3001\u5C42\u95E8\u3001\u540E\u52E4\u8DEF\u5F84\u4E0E\u6865\u5ECA\u652F\u627F\u8868\u8FBE\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002",stats:[["\u4E95\u9053\u5E73\u9762","3\xD73m"],["\u6865\u5185\u901A\u884C\u5E26","2.4m"],["A2 22\u201424F","\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6"]],legend:[["#5c9385","SV1\u6982\u5FF5\u4F53\u91CF"],["#ad8760","\u6865\u5ECA\u652F\u627F\u793A\u610F"]],note:ps+"\uFF1B\u672A\u53D6\u5F97\u5DE5\u7A0B\u786E\u8BA4\u6216\u8FD0\u8425\u8BB8\u53EF\u3002"}),r.LABELS.p0overview=[];for(let l of["whole","a1whole","a2whole","link22","link25"]){let c=r.VIEWS.find(u=>u.id===l);c&&(c.sub="R8.2.6 \xB7 SV1\u4E0E\u6865\u5ECA\u65B9\u6848A\u6982\u5FF5\u5B9E\u65BD",c.note=ps+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\u3002")}}function da({api:r,select:e,apply:t}){let n=window.R826_DATA;if(!n)return;let i=document.createElement("details");i.id="r826P0",i.open=!0,i.innerHTML='<summary>R8.2.6 / P0\u4E13\u9879</summary><p>\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><p>\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002</p><button id="r826Overview">\u67E5\u770B\u4E95\u9053\u4E0E\u6865\u5ECA\u603B\u89C8</button><button id="r826Landing">\u672C\u5C42SV1\u5385\u95E8\u8FD1\u770B</button><a id="r826Special" target="_blank">\u6253\u5F00P0\u4E13\u9879\u67E5\u770B\u5668</a><p><a id="r826Plan" target="_blank">\u67E5\u770B\u672C\u5C42P0\u5E73\u9762</a></p>',document.querySelector("#viewDetails").prepend(i),document.querySelector("#r826Special").href=ca,document.querySelector("#r826Overview").onclick=()=>{e("p0overview"),r.controls.target.set(60,55,-8),r.camera.position.set(-70,135,150),r.camera.lookAt(r.controls.target),r.controls.update()},document.querySelector("#r826Landing").onclick=()=>{let a=n.plans.find(c=>c.viewId===r.state.view);if(!a)return;r.state.ceiling=!1,r.state.lighting=!1,t();let l=a.p0?.landing?.door?.face==="NORTH";r.controls.target.set(70.5,a.elevation+1.5,l?-16:-14.5),r.camera.position.set(76,a.elevation+8,l?-21:-9),r.camera.lookAt(r.controls.target),r.controls.update(),document.body.dataset.r826Focus="SV1"};let s=document.createElement("dialog");s.id="r826PlanDialog",s.style.cssText="width:min(1100px,92vw);max-height:90vh;overflow:auto;border:1px solid #b8cec5;background:#fafbf6",s.innerHTML='<button id="r826PlanClose">\u5173\u95ED</button><p>R8.2.6 P0\u6982\u5FF5\u5E73\u9762 \xB7 \u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><img id="r826PlanImage" alt="R8.2.6 P0\u5E73\u9762" style="width:100%;height:auto">',document.body.append(s),document.querySelector("#r826PlanClose").onclick=()=>s.close(),document.querySelector("#r826Plan").onclick=a=>{a.preventDefault(),document.querySelector("#r826PlanImage").src=a.currentTarget.href,s.showModal()};function o(){let a=n.plans.find(u=>u.viewId===r.state.view),l=["link22","link25"].includes(r.state.view);document.querySelector("#r826Landing").hidden=!a||l,document.querySelector("#r826Plan").href=a?.drawingUrl||"/drawings/R826/"+(l?r.state.view:"p0-overview")+".svg";let c=document.querySelector("#detail");(a||l||r.state.view==="p0overview")&&(c.hidden=!1,c.style.display="",c.href=ca+"#"+(a?.id||(l?r.state.view:"p0overview")),c.textContent="\u6253\u5F00R8.2.6 P0\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R826=n,document.body.dataset.r826Ready="true",o()}function ha({api:r,label:e}){let t=window.R823_DATA;if(t){for(let n of t.plans){let i=n.viewId,s=r.VIEWS.find(c=>c.id===i),o=r.models.whole.getObjectByName(n.rootName);if(!s||!o)throw Error("R823 office view missing "+i);let a=new j;if(a.name="R823_"+n.id,a.userData.r7Twin=!0,a.add(o.clone(!0)),n.coreSource){let c=r.models.whole.getObjectByName(n.coreSource);if(c){let u=c.clone(!0);u.userData.category="core",a.add(u)}}a.visible=!1;let l=r.models[i];l?.parent?.remove(l),r.models[i]=a,r.models.whole.parent.add(a),ms(a,n),s.sub="R8.2.3 \xB7 \u79D1\u6280\u529E\u516C\u5BB6\u5177\u4E0E\u7EC6\u8282\u5347\u7EA7"+(n.sharedCollaborationSeatsAdded?" \xB7 \u56E2\u961F\u5DE5\u4F5C\u8231":""),s.desc+=" \u66F2\u7EBF\u684C\u9762\u3001\u7CBE\u4FEE\u5EA7\u6905\u3001\u4EFB\u52A1\u706F\u3001\u81EA\u7136\u6750\u6599\u4E0E\u529E\u516C\u914D\u5957\uFF1B\u4FDD\u7559\u65E2\u6709\u7528\u9014\u3001\u56FA\u5B9A\u7F16\u5236\u3001\u7ED3\u6784\u53CA\u516C\u5171\u4EA4\u901A\u3002",s.note="\u5BB6\u5177\u4E0E\u6240\u58F0\u660E\u7A7A\u95F4\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4EBA\u4F53\u5DE5\u5B66\u3001\u5382\u5BB6\u8C03\u6574\u8303\u56F4\u3001\u58F0\u5B66\u3001\u7167\u660E\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002",n.labels.length?r.LABELS[i]=n.labels.map(c=>e(c.cn,c.en,c.at)):r.LABELS[i]=(r.LABELS[i]||[]).map(c=>({...c,at:new x(c.at.x,c.at.y<5?c.at.y+n.elevation:c.at.y,c.at.z)}))}for(let n of["whole","a1whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.3 \xB7 \u53CC\u5854\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7 \xB7 \u9152\u5E97\u4E0E\u5546\u4E1A\u4FDD\u7559")}}}function fa({api:r}){if(!window.R823_DATA)return;let e=document.createElement("details");e.id="r823Office",e.innerHTML='<summary>\u79D1\u6280\u529E\u516C\u7A7A\u95F4 / WORKPLACE</summary><p id="r823Intro"></p><select id="r823Focus"></select><p style="font-size:11px">\u5171\u4EAB\u534F\u4F5C\u5E2D\u4E0D\u8BA1\u5165\u5458\u5DE5\u7F16\u5236\u3002\u72EC\u7ACB\u529E\u516C\u5BA4\u548C\u516C\u5171\u73AF\u5ECA\u4FDD\u6301\u539F\u6709\u8FB9\u754C\u3002</p>',document.querySelector("#viewDetails").prepend(e);let t={W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u53CC\u5E2D\u4E13\u6CE8",WORKSTATION:"\u529E\u516C\u5BB6\u5177\u7EC6\u8282"};function n(){let i=window.R823_DATA.plans.find(a=>a.viewId===r.state.view);if(e.hidden=!i,!i)return;document.querySelector("#r823Intro").textContent=i.sharedCollaborationSeatsAdded?"\u5F00\u653E\u56E2\u961F\u90BB\u91CC\uFF0B\u5B89\u9759\u4E13\u6CE8\uFF0B\u4E24\u4EBA\u5171\u4EAB\u534F\u4F5C\uFF0C\u914D\u5907\u5496\u5561\u3001\u9605\u8BFB\u548C\u4F11\u606F\u3002":"\u4FDD\u7559\u672C\u5C42\u72EC\u7ACB\u4F01\u4E1A\u5E03\u5C40\uFF0C\u63D0\u5347\u684C\u6905\u3001\u4EFB\u52A1\u7167\u660E\u53CA\u6750\u6599\u7EC6\u8282\u3002";let s=document.querySelector("#r823Focus");s.innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(i.focusViews||{}).map(a=>`<option value="${a}">${t[a]||a}</option>`).join("");let o=document.querySelector("#detail");o.hidden=!1,o.style.display="",o.href="/special/\u6D77\u5E8F_R8.2.3_\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7_\u4E13\u9879\u67E5\u770B\u5668.html#"+i.id,o.textContent="\u6253\u5F00\u672C\u5C42\u79D1\u6280\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r823Focus").onchange=i=>{let s=window.R823_DATA.plans.find(a=>a.viewId===r.state.view),o=s.focusViews[i.target.value];o&&(r.state.ceiling=!1,r.state.lighting=!1,window.HAIXU_R7?.apply(),r.controls.target.fromArray(o.target),r.camera.position.fromArray(o.position),r.camera.lookAt(r.controls.target),r.controls.update(),document.body.dataset.r823Focus=i.target.value)},new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R823=window.R823_DATA,document.body.dataset.r823Ready="true",n()}function ms(r,e){if(r.getObjectByName("R823_OFFICE_REVIEW"))return;r.updateWorldMatrix(!0,!1);let t=new j;t.name="R823_OFFICE_REVIEW",t.matrixAutoUpdate=!1,t.matrix.copy(r.matrixWorld).invert(),r.add(t);let n=new j;n.userData.category="routes",n.visible=!1;let i=new j;i.userData.category="clearances",i.visible=!1,t.add(n,i);let s=(o,a,l)=>{let c=new Ye([[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]].map(d=>new B(...d))),u=new ge(new It(c),new Ue({color:l,transparent:!0,opacity:.23,side:Fn,depthWrite:!1}));u.rotation.x=Math.PI/2,u.position.y=e.elevation+.045,o.add(u)};for(let o of e.items||[])for(let a of o.operationRects||o.operationRect?[...o.operationRects||[o.operationRect]]:[])s(i,a,"#b99a62");for(let o of(e.routes||[]).filter(a=>a.id==="TEAM_RETREAT_APPROACH"||e.executiveOffices))for(let a=1;a<o.points.length;a++){let l=o.points[a-1],c=o.points[a],u=Math.abs(l[0]-c[0])<1e-5,d=o.width/2,h=u?[l[0]-d,Math.min(l[1],c[1]),l[0]+d,Math.max(l[1],c[1])]:[Math.min(l[0],c[0]),l[1]-d,Math.max(l[0],c[0]),l[1]+d];s(n,h,"#549989")}}function pa({api:r,label:e}){let t=window.R824_DATA;if(t){for(let n of t.plans){let i=r.VIEWS.find(a=>a.id===n.viewId),s=r.models[n.viewId];if(!i||!s)throw Error("Office view unavailable "+n.viewId);let o=s.getObjectByName("R823_OFFICE_REVIEW");o?.parent.remove(o),ms(s,n),i.cn=`${n.tower} ${n.floor}F ${n.id==="a2f20"?n.name[0]:n.designTheme}`,i.en=n.id==="a2f20"?n.name[1]:"Distinct workplace / "+n.name[1],i.sub=n.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 \xB7 CEO / CTO \xB7 16\u5E2D\u8463\u4E8B\u4F1A \xB7 10\u4E2A\u56FA\u5B9A\u5C97\u4F4D":`${n.newFeatureCount}\u7EC4\u65B0\u589E\u5B9E\u7528\u8BBE\u65BD \xB7 ${n.teamLayoutChanges.length}\u7EC4\u56E2\u961F\u91CD\u6392 \xB7 ${n.designTheme}`,i.desc="\u672C\u5C42\u72EC\u7ACB\u7684\u5BB6\u5177\u4E0E\u914D\u5957\u5E03\u5C40\uFF1B\u4FDD\u7559\u5854\u697C\u3001\u6838\u5FC3\u7B52\u3001\u5916\u56F4\u5E55\u5899\u4E0E\u516C\u5171\u4EA4\u901A\u3002"+(n.id==="a2f20"?"\u603B\u90E8\u9AD8\u7BA1\u53CA\u7ECF\u6838\u9A8C\u7684\u53D7\u9080\u8BBF\u5BA2\uFF1B\u897F\u4FA7\u72EC\u7ACB\u5185\u90E8\u8D70\u5ECA\u901A\u8FBE\u516D\u95F4\u4E3B\u7BA1\u529E\u516C\u5BA4\uFF0C\u53E6\u8BBECEO\u3001CTO\u4E0E\u8463\u4E8B\u4F1A\u8BAE\u5BA4\u3002":"\u4E0D\u540C\u7684\u56E2\u961F\u6392\u5217\u3001\u9605\u8BFB\u3001\u534F\u4F5C\u3001\u8336\u6C34\u3001\u50A8\u7269\u548C\u4F11\u606F\u7EC4\u5408\u3002"),n.id==="a2f20"&&(i.stats=[["\u9AD8\u7BA1\u529E\u516C\u5BA4","8\u95F4"],["\u8463\u4E8B\u4F1A\u5E2D\u4F4D","16\u5E2D"],["\u9AD8\u7BA1\u4E0E\u79D8\u4E66\u56FA\u5B9A\u5C97\u4F4D","10"]]),i.note="\u5BB6\u5177\u4E0E\u95E8\u6D1E\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u5B8C\u6574\u758F\u6563\u3001\u65E0\u969C\u788D\u3001\u58F0\u5B66\u3001\u7167\u5EA6\u3001\u65B0\u98CE\u53CA\u8BBE\u5907\u5B89\u88C5\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",r.LABELS[n.viewId]=n.labels.map(a=>e(a.cn,a.en,a.at))}for(let n of["whole","a1whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.4 \xB7 32\u5C42\u4E0D\u540C\u529E\u516C\u5E03\u5C40 \xB7 A2 20F\u9AD8\u7EA7\u7BA1\u7406\u5C42")}}}function ma({api:r}){if(!window.R824_DATA)return;let e=document.querySelector("#r823Office");e&&(e.style.display="none");let t=document.createElement("details");t.id="r824Workplace",t.open=!0,t.innerHTML='<summary>\u5206\u5C42\u529E\u516C / DISTINCT WORKPLACES</summary><p id="r824Program"></p><select id="r824Focus"></select><p id="r824Capacity"></p><a id="r824Drawing" target="_blank">\u67E5\u770B\u672C\u5C42\u66F4\u65B0\u5E73\u9762 / FLOOR PLAN</a>',document.querySelector("#viewDetails").prepend(t);let n=document.createElement("dialog");n.id="r824PlanDialog",n.style.cssText="width:min(1100px,92vw);max-height:90vh;border:1px solid #b8cec5;border-radius:12px;background:#fafbf6;padding:18px",n.innerHTML='<button id="r824PlanClose" style="float:right">\u5173\u95ED / Close</button><p id="r824PlanTitle"></p><img id="r824PlanImage" alt="\u672C\u5C42\u7C73\u5236\u5BB6\u5177\u5E73\u9762 / Metric furniture plan" style="display:block;width:100%;height:auto">',document.body.append(n),document.querySelector("#r824PlanClose").onclick=()=>n.close();function i(a){document.querySelector("#r824PlanTitle").textContent=a.tower+" "+a.floor+"F \xB7 "+a.designTheme,document.querySelector("#r824PlanImage").src=a.drawingUrl,n.showModal()}document.addEventListener("click",a=>{if(a.target.closest("button")?.textContent.trim()!=="\u56FE\u7EB8")return;let c=window.R824_DATA.plans.find(u=>u.viewId===r.state.view);c&&(a.preventDefault(),a.stopImmediatePropagation(),i(c))},!0),document.querySelector("#r824Drawing").onclick=a=>{let l=window.R824_DATA.plans.find(c=>c.viewId===r.state.view);l&&(a.preventDefault(),i(l))};let s={NEW_AMENITY:"\u672C\u5C42\u65B0\u589E\u8BBE\u65BD",W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u5B89\u9759\u4E13\u6CE8",WORKSTATION:"\u5BB6\u5177\u7EC6\u8282",BOARD:"\u8463\u4E8B\u4F1A\u8BAE\u5BA4",CEO:"CEO\u529E\u516C\u5BA4",DIRECTORS:"\u4E3B\u7BA1\u529E\u516C\u5BA4",RECEPTION:"\u79D8\u4E66\u4E0E\u6838\u9A8C"};function o(){let a=window.R824_DATA.plans.find(c=>c.viewId===r.state.view);if(t.hidden=!a,!a)return;document.querySelector("#r824Program").textContent=a.designTheme+" \xB7 "+a.area.toFixed(0)+"\u33A1",document.querySelector("#r824Capacity").textContent=a.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D / \u8463\u4E8B\u4F1A16\u5E2D / \u7B56\u7565\u4F1A\u8BAE12\u5E2D":"\u56FA\u5B9A\u7F16\u5236\u4FDD\u7559\uFF1B\u65B0\u589E\u4F11\u606F\u4E0E\u534F\u4F5C\u5EA7\u4F4D\u5355\u72EC\u5206\u7C7B\u3002",document.querySelector("#r824Focus").innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(a.focusViews||{}).map(c=>`<option value="${c}">${s[c]||c}</option>`).join(""),document.querySelector("#r824Drawing").href=a.drawingUrl||"/drawings/R824/"+a.id+".svg";let l=document.querySelector("#detail");l.hidden=!1,l.style.display="",l.href="/special/\u6D77\u5E8F_R8.2.4_\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html#"+a.id,l.textContent="\u6253\u5F00\u672C\u5C42\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r824Focus").onchange=a=>{let l=window.R824_DATA.plans.find(u=>u.viewId===r.state.view),c=l.focusViews[a.target.value];c&&(r.state.ceiling=!1,r.state.lighting=!1,window.HAIXU_R7?.apply(),r.controls.target.fromArray(c.target),r.camera.position.fromArray(c.position),r.camera.lookAt(r.controls.target),r.controls.update(),document.body.dataset.r824Focus=a.target.value)},new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R824=window.R824_DATA,document.body.dataset.r824Ready="true",o()}function ga(r,e){if(!e.focusSharedSeats||r.getObjectByName("R822_APPROACH_ROUTES"))return;r.updateWorldMatrix(!0,!1);let t=new j;t.name="R822_APPROACH_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(r.matrixWorld).invert(),r.add(t);for(let n of e.routes.filter(i=>i.id==="FOCUS_SIDE_CLEARANCE"))for(let i=1;i<n.points.length;i++){let s=new x(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),o=new x(n.points[i][0],e.elevation+.08,n.points[i][1]),a=new ge(new Tt(.025,.025,s.distanceTo(o),8),new Ue({color:"#c39960"}));a.position.copy(s).add(o).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new x(0,1,0),o.sub(s).normalize()),t.add(a)}t.visible=!1}function xa({api:r,label:e}){let t=window.R822_DATA;if(t){for(let n of t.plans){let i=n.tower==="A1"?"rental"+n.floor:n.id,s=r.VIEWS.find(a=>a.id===i);if(!s)continue;s.note="R8.2.2\u7A7A\u95F4\u4F18\u5316\uFF1A\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u3001\u90E8\u95E8\u914D\u5957\u5DF2\u505A\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4E13\u4E1A\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002",s.sub=n.focusSharedSeats?`${n.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u53CC\u5E2D\u5171\u4EAB\u4E13\u6CE8 \xB7 \u90E8\u95E8\u50A8\u7269 \xB7 \u4F11\u606F\u4E0E\u8336\u5427`:n.restaurant?"48\u5E2D\u5458\u5DE5\u9910\u5385 \xB7 \u6E05\u9664\u91CD\u590D\u73BB\u7483":n.tower==="A1"?"\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA \xB7 \u5165\u53E3\u51C0\u7A7A\u4FEE\u590D \xB7 \u56FA\u5B9A\u5DE5\u4F4D\u4FDD\u7559":"\u5B66\u4E60\u4F1A\u8BAE \xB7 \u5171\u4EAB\u9694\u5899\u6574\u7406",s.desc+=" \u672C\u8F6E\u4FDD\u7559\u539F\u697C\u5C42\u8FB9\u754C\u4E0E\u7528\u9014\uFF0C\u53BB\u9664\u91CD\u590D\u73BB\u7483\u9694\u5899\u3002"+(n.focusSharedSeats?"\u4E13\u6CE8\u5BA4\u589E\u52A0\u5171\u4EAB\u5DE5\u4F5C\u4F4D\u548C\u5438\u58F0\u5C4F\uFF0C\u4FDD\u75591.2m\u4FA7\u9762\u901A\u884C\u63A2\u6D4B\u8303\u56F4\u3002":"")+(n.privacyIntent?"\u4EBA\u529B\u3001\u8D22\u52A1\u6CD5\u52A1\u79C1\u5BC6\u623F\u95F4\u91C7\u7528\u9690\u79C1\u73BB\u7483\u53CA\u5E26\u9501\u67DC\u3002":""),r.LABELS[i]=n.labels.map(a=>e(a.cn,a.en,a.at)),ga(r.models[i],n);let o=r.models.whole.getObjectByName(n.tower==="A1"?"Rental_"+n.floor+"F":"A2_"+String(n.floor).padStart(2,"0")+"F");o&&ga(o,n)}for(let n of["whole","a2whole","campus"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.2 \xB7 \u90E8\u95E8\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316\uFF1BR8.2.1\u9152\u5E97\u4FEE\u590D\u4FDD\u7559")}}}function _a({api:r}){if(!window.R822_DATA)return;function e(){let t=r.state.view,n=window.R822_DATA.plans.find(s=>s.id===t||s.tower==="A1"&&t==="rental"+s.floor);if(!n)return;let i=document.querySelector("#detail");i&&(i.hidden=!1,i.href="/special/\u6D77\u5E8F_R8.2.2_\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.2\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(e).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R822=window.R822_DATA,document.body.dataset.r822Ready="true",e()}function ya(r,e){if(e.floor!==21||r.getObjectByName("R821_GUEST_ROUTES"))return;r.updateWorldMatrix(!0,!1);let t=new j;t.name="R821_GUEST_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(r.matrixWorld).invert(),r.add(t);for(let n of e.routes.filter(i=>i.id!=="PUBLIC_RING"))for(let i=1;i<n.points.length;i++){let s=new x(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),o=new x(n.points[i][0],e.elevation+.08,n.points[i][1]),a=new ge(new Tt(.025,.025,s.distanceTo(o),8),new Ue({color:n.id==="TEA_STAFF_AISLE"?"#b4926a":"#438b83"}));a.position.copy(s).add(o).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new x(0,1,0),o.sub(s).normalize()),t.add(a)}t.visible=!1}function va({api:r,label:e}){let t=window.R821_DATA;if(t){for(let n of t.plans){let i=r.VIEWS.find(o=>o.id===n.id);i.note="R8.2.1\u5B9E\u9645\u51E0\u4F55\u4FEE\u590D\uFF1B\u539F\u6838\u5FC3\u7B52\u3001\u7ED3\u6784\u67F1\u3001\u5E55\u5899\u4E0E\u5176\u4ED6\u697C\u5C42\u4FDD\u7559\u3002\u5DE5\u7A0B\u3001\u8FD0\u8425\u53CA\u661F\u7EA7\u6761\u4EF6\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",i.sub=n.floor===21?"\u7A7A\u4E2D\u793C\u5BBE \xB7 \u8336\u5496\u5561\u5427 \xB7 \u827A\u672F\u9605\u8BFB \xB7 \u4F4F\u5BA2\u529E\u516C \xB7 \u884C\u674E\u5BC4\u5B58":"12\u95F4\u5BA2\u623F \xB7 2\u95F4\u5957\u623F \xB7 \u5BB6\u5177\u548C\u9694\u5899\u4F4D\u4E8E\u5E55\u5899\u5185",i.desc=n.floor===21?"\u4FDD\u7559\u539F\u5F00\u653E\u5206\u533A\uFF0C\u589E\u52A0\u5B8C\u6574\u8336\u5496\u5561\u8BBE\u5907\u3001\u9605\u8BFB\u4E66\u67B6\u3001\u6D3D\u8C08\u4F11\u606F\u3001\u4F4F\u5BA2\u5DE5\u4F5C\u684C\u4E0E\u884C\u674E\u67DC\uFF1B2m\u516C\u5171\u73AF\u5ECA\u4FDD\u7559\uFF0C\u8336\u5427\u5458\u5DE5\u901A\u9053\u63091.2m\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\u3002":"\u5DF2\u79FB\u9664\u65E7\u7684\u897F\u54112m\u5E73\u79FB\u77E9\u9635\uFF0C\u9010\u4EF6\u6838\u5BF9\u623F\u95F4\u8FB9\u754C\u3001\u67F1\u4F4D\u548C\u95E8\u6247\uFF1B12\u53F7\u5BA2\u623F\u8863\u67DC\u53CA\u5165\u53E3\u5C40\u90E8\u4FEE\u6B63\uFF0C\u95E8\u6D1E\u4FDD\u6301\u516C\u5171\u73AF\u5ECA\u76F4\u63A5\u8FDB\u5165\u3002",r.LABELS[n.id]=n.labels.map(o=>e(o.cn,o.en,o.at)),ya(r.models[n.id],n);let s=r.models.whole.getObjectByName("A2_"+String(n.floor).padStart(2,"0")+"F");s&&ya(s,n)}for(let n of["whole","a2whole","campus"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.1 \xB7 \u9152\u5E97\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u7A7A\u4E2D\u793C\u5BBE\u5B8C\u5584")}}}function ba({api:r}){let e=window.R821_DATA;if(!e)return;function t(){let n=e.plans.find(i=>i.id===r.state.view);if(n){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2.1_\u9152\u5E97\u8FB9\u754C\u4E0E21F\u793C\u5BBE_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.1\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}}new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R821=e,document.body.dataset.r821Ready="true",t()}function Sa(r,e,t=48,n=24,i=120){if(r<0||e<0||e>1||t<=0||n<=0)throw Error("Invalid scenario");let s=Math.ceil(r*e),o=Math.floor(i/n),a=o*t,l=Math.ceil(s/t),c=o?Array.from({length:o},(u,d)=>Math.floor(s/o)+(d<s%o?1:0)):[];return{population:r,participation:e,demand:s,seats:t,slotMinutes:n,windowMinutes:i,slots:o,capacity:a,neededSlots:l,requiredWindowMinutes:l*n,unserved:Math.max(0,s-a),fits:s<=a,allocations:c,assumptionOnly:!0,kitchenThroughputVerified:!1}}function Ma({api:r,label:e}){let t=window.R82_DATA;if(t){for(let n of Object.keys(t.assetUpdates)){let i=t.plans.find(c=>c.id===n),s=r.models.whole.getObjectByName("A2_"+String(i.floor).padStart(2,"0")+"F");if(!s)throw Error("R82 active floor missing "+n);let o=s.clone(!0),a=r.models[n];o.visible=!1,o.userData.r7Twin=!0,a&&a!==s&&a.parent?.remove(a),r.models[n]=o,r.models.whole.parent.add(o);let l=r.VIEWS.find(c=>c.id===n);l.note="R8.2\u6982\u5FF5\u4FEE\u6539\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u7535\u68AF\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u4ECD\u5F85\u4E13\u4E1A\u6838\u9A8C\u3002",n==="a2f2"?(l.sub="64\u5E2D\u4E0E4\u95F4\u5305\u623F\u4FDD\u7559 \xB7 \u6D01\u51C0\u51FA\u9910\u548C\u9910\u5177\u56DE\u6536\u91C7\u7528\u72EC\u7ACB\u95E8\u6D1E",l.desc="\u65B0\u589E\u72EC\u7ACB\u56DE\u6536\u95E8\u548C\u53A8\u623F\u5C40\u90E8\u5206\u9694\uFF1B\u4E24\u95E8\u4E2D\u5FC3\u8DDD3.3m\u3002\u9910\u5385\u516C\u5171\u670D\u52A1\u533A\u57DF\u4ECD\u6709\u5171\u4EAB\u52A8\u7EBF\uFF0C\u670D\u52A1\u68AF\u53CA\u98DF\u54C1\u7ECF\u8425\u6761\u4EF6\u5C1A\u672A\u89E3\u51B3\u3002",r.LABELS[n]=i.labels.map(c=>e(c.cn,c.en,c.at))):l.sub+=i.acousticIntent?.panels.length?" \xB7 \u5438\u58F0\u4E91\u677F\u610F\u56FE":""}for(let n of["whole","a2whole","campus"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2 \xB7 futureAI\u603B\u90E8 + \u9759\u6F9C\u9152\u5E97 \xB7 \u540E\u52E4\u4E0E\u58F0\u5B66\u6982\u5FF5\u4F18\u5316",i.note="\u670D\u52A1\u68AF\u5019\u9009\u5B58\u5728\u5360\u7528\u51B2\u7A81\uFF1B\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u672A\u89E3\u51B3\uFF1B\u6A21\u578B\u4E0D\u4EE3\u8868\u4E13\u4E1A\u8BA4\u8BC1\u3002")}}}var xs=r=>[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];function Bn(r,e,t,n,i=.3){let s=new Ye(e.map(c=>new B(...c))),o=new It(s),a=new Ue({color:n,transparent:!0,opacity:i,side:Fn,depthWrite:!1}),l=new ge(o,a);return l.rotation.x=Math.PI/2,l.position.y=t,r.add(l),l}function gs(r,e,t,n){for(let i=1;i<e.points.length;i++){let s=e.points[i-1],o=e.points[i],a=Math.abs(s[0]-o[0])<1e-5,l=e.width||1.2,c=a?[s[0]-l/2,Math.min(s[1],o[1]),s[0]+l/2,Math.max(s[1],o[1])]:[Math.min(s[0],o[0]),s[1]-l/2,Math.max(s[0],o[0]),s[1]+l/2];Bn(r,xs(c),t,n,.36)}}function Oh({root:r,getId:e,getModel:t,onSelect:n}){let i=window.R82_DATA;if(!i)return;let s=document.createElement("details");s.id="r82Review",s.innerHTML=`<summary>R8.2 \u540E\u52E4\u3001\u901A\u884C\u4E0E\u5BB9\u91CF\u68C0\u67E5</summary><p id="r82FloorStatus"></p><label><input id="r82Shafts" type="checkbox"> \u670D\u52A1\u68AF\u5019\u9009\u4F53\u79EF\uFF08\u672A\u5EFA\u6210\uFF09</label><label><input id="r82Acoustic" type="checkbox"> \u5B89\u9759 / \u534F\u4F5C\u5206\u533A</label><label><input id="r82Routes" type="checkbox"> \u901A\u9053\u4E0E\u64CD\u4F5C\u7A7A\u95F4</label><p id="r82ShaftStatus"></p><details><summary>\u5458\u5DE5\u9910\u5385\u9884\u7EA6\u6D4B\u8BD5</summary><label>\u5230\u9910\u6BD4\u4F8B <input id="r82Participation" type="number" min="0" max="100" step="5" value="40">%</label><label><input id="r82Domestic" type="checkbox"> \u5305\u542BA1\u56FD\u5185\u90E8\u95E848\u4EBA</label><p id="r82Lunch"></p><small>48\u5E2D\u300111:30\u201413:30\u30015\u8F6E\uFF0C\u6BCF\u8F6E24\u5206\u949F\uFF1B\u7528\u991020\u5206\u949F\u53CA\u590D\u4F4D4\u5206\u949F\u5747\u4E3A\u6D4B\u8BD5\u5047\u8BBE\uFF0C\u53A8\u623F\u4EA7\u80FD\u5C1A\u672A\u786E\u8BA4\u3002</small></details><details><summary>\u4E94\u68AF\u8FD0\u529B\u654F\u611F\u6027</summary><p>3\u603B\u90E8\u68AF\uFF0B2\u9152\u5E97\u68AF\u4E3A\u6743\u9650\u65B9\u6848\uFF0C\u975E\u8FD0\u529B\u8BA4\u8BC1\u3002\u603B\u90E8\u5047\u8BBE\u6BCF\u68AF\u6709\u654812\u4EBA\u30015\u5206\u949F\u5230\u8FBE78\u4EBA\u3002</p><table><thead><tr><th>\u603B\u90E8\u68AF</th><th>\u5F80\u8FD4\u79D2</th><th>5\u5206\u949F\u4EBA\u6570</th></tr></thead><tbody>${i.lifts.cases.map(h=>`<tr><td>${h.cars}</td><td>${h.assumedRTTSeconds}</td><td>${h.handling5min}${h.arithmeticDemandCovered?"":" \u26A0"}</td></tr>`).join("")}</tbody></table><p>150\u79D2\u5F80\u8FD4\u6216\u505C\u7528\u4E00\u68AF\u7684\u90E8\u5206\u60C5\u5F62\u5B58\u5728\u7B97\u672F\u7F3A\u53E3\u3002\u5B9E\u9645\u5019\u68AF\u65F6\u95F4\u3001\u9152\u5E97\u5CF0\u503C\u53CA\u5382\u5546\u53C2\u6570\u672A\u77E5\u3002</p></details><details><summary>\u672A\u89E3\u51B3\u7684\u4E13\u4E1A\u4E8B\u9879</summary><ul>${i.engineering.items.map(h=>`<li>${h.topic} \u2014 ${h.status}</li>`).join("")}</ul></details><p><a id="r82Special" target="_blank">\u6253\u5F00R8.2\u4E13\u9879\u67E5\u770B\u5668</a></p>`,r.append(s);let o=document.createElement("style");o.textContent="#r82Review{margin:12px 0;padding:10px;border:1px solid #cad8d2;border-radius:8px;font-size:12px;line-height:1.6}#r82Review label{display:flex;align-items:center;gap:6px;margin:8px 0}#r82Review input[type=number]{width:65px}#r82Review table{width:100%;border-collapse:collapse}#r82Review td,#r82Review th{padding:4px;border-bottom:1px solid #d9e2dc;text-align:left}#r82Review small{display:block}#r82Review ul{padding-left:16px}",document.head.append(o);let a=new Map,l="";function c(h,f){h.updateWorldMatrix(!0,!1);let p=new j;p.name="R82_REVIEW_OVERLAYS",p.matrixAutoUpdate=!1,p.matrix.copy(h.matrixWorld).invert(),h.add(p);let m=new j,g=new j,v=new j;p.add(m,g,v);let w=f.elevation+.065;if(f.tower==="A2")for(let _ of i.shafts.candidates){Bn(m,xs(_.rect),w,"#c26753",.45);let T=_.rect,D=new ge(new At(T[2]-T[0],2.8,T[3]-T[1]),new Ue({color:"#c26753",transparent:!0,opacity:.14,depthWrite:!1}));D.position.set((T[0]+T[2])/2,f.elevation+1.4,(T[1]+T[3])/2),D.userData={r82Study:!0,built:!1},m.add(D)}for(let _ of f.zones||[])["FOCUS","MEET","PROJECT"].includes(_.id)?Bn(g,_.poly,w,"#7595b0",.36):["PANTRY","CREATIVE","LOUNGE"].includes(_.id)&&Bn(g,_.poly,w,"#b89655",.36);let E=i.publicRoutes.routeAudits.find(_=>_.floor===f.id);if(E&&gs(v,E.route,w,"#509888"),f.id==="link13"&&gs(v,{points:[[16,4],[46,4]],width:2.4},w,"#509888"),f.id==="a2f2")for(let _ of f.routes.filter(T=>["CLEAN_FOOD_PASS","DIRTY_DISH_RETURN"].includes(T.id)))gs(v,_,w,_.id==="CLEAN_FOOD_PASS"?"#3b9488":"#c67850");for(let _ of f.items||[])_.operationRect&&Bn(v,xs(_.operationRect),w+.006,"#78a795",.18);return{g:p,shaft:m,acoustic:g,routes:v}}function u(){let h=Number(s.querySelector("#r82Participation").value),f=Sa(s.querySelector("#r82Domestic").checked?568:520,Math.max(0,Math.min(100,h))/100);s.querySelector("#r82Lunch").textContent=`\u5047\u8BBE${f.population}\u4EBA \xD7 ${Math.round(f.participation*100)}% = ${f.demand}\u4EBA\uFF1B\u7A97\u53E3\u6700\u591A${f.capacity}\u5E2D\u3002${f.fits?"\u9884\u7EA6\u6570\u91CF\u53EF\u5BB9\u7EB3":"\u8D85\u8FC7"+f.unserved+"\u4EBA\uFF0C\u9700\u51CF\u5C11\u9884\u7EA6\u6216\u53E6\u884C\u6269\u5BB9"}\u3002`,s.dataset.lunchFits=String(f.fits)}function d(){let h=e(),f=i.plans.find(m=>m.id===h||m.tower==="A1"&&h==="rental"+m.floor),p=t(h);for(let m of a.values())m.g.visible=!1;if(s.querySelector("#r82FloorStatus").textContent=f?`${f.tower} ${f.floor}F\uFF1A${f.id==="a2f2"?"\u72EC\u7ACB\u6D01\u51C0\u51FA\u9910\u4E0E\u56DE\u6536\u95E8\u5DF2\u5EFA\u6A21":f.acousticIntent?.panels.length?"\u65B0\u589E"+f.acousticIntent.panels.length+"\u5757\u5438\u58F0\u4E91\u677F\u610F\u56FE\uFF0C\u6307\u6807\u672A\u8BA1\u7B97":"\u65E2\u6709\u8BBE\u8BA1\u4FDD\u7559\uFF1B\u590D\u6838\u4FE1\u606F\u53EF\u67E5\u770B"}`:"\u6574\u680B\u53CA\u672A\u4FEE\u6539\u697C\u5C42\u4FDD\u7559\uFF1B\u9009\u62E9A2\u697C\u5C42\u67E5\u770B\u540E\u52E4\u5019\u9009\u4E0E\u68C0\u67E5\u56FE\u5C42\u3002",f&&p){let m=a.get(h);m||(m=c(p,f),a.set(h,m)),m.g.visible=!0,m.shaft.visible=s.querySelector("#r82Shafts").checked,m.acoustic.visible=s.querySelector("#r82Acoustic").checked,m.routes.visible=s.querySelector("#r82Routes").checked;let g=i.shafts.floors.filter(v=>v.floor===f.floor&&v.status==="CONFLICT");s.querySelector("#r82ShaftStatus").textContent=f.tower==="A2"?`\u672C\u5C42\u5019\u9009\u51B2\u7A81\uFF1A${g.map(v=>v.candidate+" "+(v.coreConflict?"\u65E2\u6709\u6838\u5FC3\u7B52":v.conflicts.join("/"))).join("\uFF1B")||"\u5E73\u9762\u672A\u53D1\u73B0\u5BB6\u5177\u5360\u7528\uFF0C\u4ECD\u4E0D\u4EE3\u8868\u53EF\u5EFA"}\u3002\u5019\u9009\u4E95\u9053\u4E0E\u5730\u4E0B\u5E95\u5751\u3001\u677F\u6D1E\u5747\u672A\u6279\u51C6\u3002`:"",s.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+f.id}else s.querySelector("#r82ShaftStatus").textContent="\u4E95\u9053\u3001\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u6807\u8BB0UNRESOLVED\u3002",s.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#a2f2";f&&window.HAIXU_R82_SPECIAL&&(document.querySelector("#info").textContent=f.name[0]+" / "+f.name[1]+" \xB7 "+f.area.toFixed(2)+"\u33A1 \xB7 +"+f.elevation.toFixed(2)+"m"+(f.diningSeats?" \xB7 "+f.diningSeats+"\u9910\u5E2D":f.fixedWorkstations?" \xB7 "+f.fixedWorkstations+"\u5DE5\u4F4D":"")),l=h,u(),document.body.dataset.r82Ready="true"}return s.querySelectorAll("input").forEach(h=>h.addEventListener("change",d)),new MutationObserver(()=>d()).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-floor","data-ready"]}),window.HAIXU_R82_REVIEW={update:d,overlays:a,get current(){return l}},d(),d}function wa({api:r}){if(!window.R82_DATA)return;let e=Oh({root:document.querySelector("#viewDetails")||document.querySelector("#infoPanel")||document.body,getId:()=>r.state.view,getModel:n=>r.models[n]});window.HAIXU_R82=window.R82_DATA;let t=()=>{let n=r.state.view;if(window.R82_DATA.assetUpdates[n]){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+n,i.textContent="\u6253\u5F00\u672C\u5C42R8.2\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}};new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),e(),t()}function Aa({api:r,label:e}){let t=window.R81_DATA;if(!t)return;for(let i of t.plans){let s=i.tower==="A1"?"rental"+i.floor:i.id,o=r.VIEWS.find(a=>a.id===s);if(o){if(i.tower==="A1"){let a=r.models.whole.getObjectByName("Rental_"+i.floor+"F").clone(!0);a.visible=!1,a.userData.r7Twin=!0;let l=r.models[s];l.parent?.remove(l),r.models[s]=a,r.models.whole.parent.add(a)}Object.assign(o,{cn:(i.tower==="LINK"?"":i.tower+" ")+i.floor+"F "+i.name[0],en:i.name[1],sub:i.restaurant?"48\u5E2D\u5185\u90E8\u5458\u5DE5\u9910\u5385 \xB7 \u4E0D\u5BF9\u5916\u7ECF\u8425":i.roomCount?"12\u95F4\u5BA2\u623F \xB7 \u542B2\u95F4\u5957\u623F":i.fixedWorkstations?`${i.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u82B1\u74E3\u5DE5\u4F5C\u5C9B \xB7 \u5496\u5561\u996E\u6599\u5427\u4E0E\u5458\u5DE5\u4F11\u606F`:i.reservationOnly?"\u8BBE\u5907\u7EF4\u62A4\u7814\u7A76\u9884\u7559 \xB7 \u975E\u9152\u5E97\u8425\u4E1A\u9762\u79EF":"\u5171\u4EAB\u670D\u52A1\u4E0E\u516C\u5171\u4F11\u606F",desc:i.tower==="LINK"?"futureAI\u56FD\u5185\u4E0E\u5168\u7403\u603B\u90E8\u6388\u6743\u4EA4\u6D41\uFF1B\u827A\u672F\u53CA\u6C99\u53D1\u516C\u5171\u4F11\u606F\u4F4D\u4E8E\u4E24\u4FA7\uFF0C2.4m\u8FDE\u7EED\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u516C\u5171\u5019\u68AF\u533A\u3002\u6865\u5ECA\u652F\u627F\u4E0E\u6D88\u9632\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002":i.tower==="A1"?"futureAI\u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u90E8\u95E8\uFF1B\u66F2\u7EBF\u5DE5\u4F5C\u5C9B\u3001ESD\u7535\u5B50\u5DE5\u4F5C\u53F0\u53CA\u9759\u6001\u673A\u5668\u4EBA\u539F\u578B\u3002\u4EC5\u8F7B\u578B\u6982\u5FF5\u6D4B\u8BD5\uFF0C\u4E0D\u8BBE\u91CD\u578B\u8BD5\u9A8C\u3002":i.restaurant?"futureAI\u5185\u90E8\u5458\u5DE5\u9910\u5385\uFF0C48\u5E2D\u3001\u8F7B\u9910\u5907\u9910\u3001\u6D17\u6D88\u3001\u51B7\u85CF\u4E0E\u6E05\u6D01\u50A8\u5B58\uFF0C\u5F00\u653E\u5496\u5561\u5427\u3001\u9605\u8BFB\u4F11\u606F\u4E0E\u5458\u5DE5\u4EA4\u6D41\u3002":i.amenities?"futureAI\u5168\u7403\u603B\u90E8\u5F00\u653E\u529E\u516C\uFF1B\u4FDD\u7559\u73AF\u5ECA\uFF0C\u72EC\u7ACB\u73BB\u7483\u9879\u76EE/\u4F1A\u8BAE/\u4E13\u6CE8\u7A7A\u95F4\uFF0C\u914D\u5907\u5F00\u653E\u5496\u5561\u996E\u6599\u5427\u3001\u4F11\u606F\u3001\u6309\u6469\u4E0E\u521B\u610F\u534F\u4F5C\u3002":"\u9759\u6F9C\u9AD8\u7AEFhospitality\u6982\u5FF5\u5BA4\u5185\uFF1B\u7ECF\u8425\u3001\u540E\u52E4\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],[i.roomCount?"\u5BA2\u623F":i.restaurant?"\u5185\u90E8\u9910\u5E2D":"\u56FA\u5B9A\u5DE5\u4F4D",i.roomCount||i.diningSeats||i.fixedWorkstations||"\u2014"],["\u697C\u9762\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.1\u5DF2\u5EFA\u6982\u5FF5\u6A21\u578B\u3002\u7ED3\u6784\u652F\u627F\u3001\u6865\u5ECA\u6D88\u9632\u3001\u670D\u52A1\u7535\u68AF\u3001\u4E94\u68AF\u8FD0\u529B\u53CA\u6B63\u5F0F\u661F\u7EA7\u8BC4\u5B9A\u672A\u83B7\u8BA4\u8BC1\u3002"}),r.LABELS[s]=i.labels.map(a=>e(a.cn,a.en,a.at))}}let n=r.models.link13;if(n){let i=n.children[0];n.remove(i);let s=r.models.rental13.clone(!0);s.visible=!0,n.add(s)}for(let i of["whole","a2whole"]){let s=r.VIEWS.find(o=>o.id===i);s.sub="R8.1 \xB7 A2 futureAI\u5168\u7403\u603B\u90E8 + \u9AD8\u7AEFhospitality / A1 \u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u5206\u90E8",s.desc="A2 3\u201320F\u603B\u90E8\u53CA\u5458\u5DE5\u914D\u5957\u5B8C\u6210\u6982\u5FF5\u5185\u88C5\uFF1B4F\u5185\u90E8\u9910\u538548\u5E2D\uFF1B26\u201329F\u540412\u95F4\u9AD8\u7AEF\u5BA2\u623F\u3002A1 13\u201315F\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u7814\u53D1\uFF0C13F\u8DE8\u5854\u6388\u6743\u4EA4\u6D41\u3002\u65E2\u670922\u201324F\u9152\u5E97\u4E0E\u5546\u4E1A\u5C42\u4FDD\u7559\u3002",s.note="\u6A21\u578B\u51E0\u4F55\u68C0\u67E5\u4E0D\u4EE3\u8868\u7ED3\u6784\u3001\u6D88\u9632\u3001\u7535\u68AF\u3001\u9152\u5E97\u661F\u7EA7\u6216\u65BD\u5DE5\u8BA4\u8BC1\u3002"}}function Ea({api:r}){let e=window.R81_DATA;if(!e)return;document.querySelector("#r80Permissions")?.remove();let t=document.createElement("details");t.id="r81Permissions",t.innerHTML="<summary>futureAI\u603B\u90E8 / \u9152\u5E97\u6743\u9650\u4E0E\u540E\u52E4</summary><p>L1\u2013L3 \u603B\u90E8\u5458\u5DE5\u53CA\u53D7\u9080\u8BBF\u5BA2\uFF1BL4\u2013L5 \u9152\u5E97\u4E0E\u9910\u996E\u300213F\u8DE8\u5854\u540C\u516C\u53F8\u6388\u6743\uFF0C22\u201323F\u4F4F\u5BA2\u300124F\u9884\u7EA6\u300125F\u591C\u95F4\u58F0\u5B66\u7F13\u51B2\u3002</p><p>\u670D\u52A1\u68AF\u672A\u8D2F\u901A\uFF0C\u5E03\u8349\u4E0E\u5783\u573E\u8FD0\u8F93\u4ECD\u4E3AUNRESOLVED\u3002\u4E94\u68AF\u8FD0\u529B\u5F85\u5B9E\u9645\u5382\u5BB6\u53C2\u6570\u53CA\u4EBA\u6D41\u4E13\u9879\u8BA1\u7B97\u3002</p><p>A2 4F\u4E3AfutureAI\u5185\u90E8\u9910\u5385\uFF1A48\u5E2D\uFF1B\u5458\u5DE5\u914D\u5957\u5EA7\u4F4D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\u3002</p>",document.querySelector("#viewDetails")?.append(t);let n=()=>{let i=r.state.view,s=e.plans.find(a=>a.id===i||a.tower==="A1"&&i==="rental"+a.floor);if(!s)return;let o=document.querySelector("#detail");o&&(o.hidden=!1,o.style.display="",o.href="/special/\u6D77\u5E8F_R8.1_\u603B\u90E8\u9910\u5385\u4E0E\u9152\u5E97_\u4E13\u9879\u67E5\u770B\u5668.html#"+s.id,o.textContent="\u6253\u5F00\u672C\u5C42R8.1\u4E13\u9879\u67E5\u770B\u5668")};new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R81=e,document.body.dataset.r81Ready="true",n()}function Ta({api:r,label:e}){let t=window.R80_DATA;if(t){for(let n of[14,26]){let i=t.plans.find(o=>o.floor===n),s=r.VIEWS.find(o=>o.id==="a2f"+n);Object.assign(s,{cn:n===14?"A2 14F futureAI\u7814\u53D1\u603B\u90E8":"A2 26F \u9759\u6F9C\u9AD8\u7AEF\u9152\u5E97\u6837\u677F",en:n===14?"futureAI / GROUP ENGINEERING HQ":"STILLWAVE / BOUTIQUE HOTEL SAMPLE",sub:n===14?"\u56DB\u4E2A16\u4EBA\u56E2\u961F \xB7 64\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u9879\u76EE\u4E0E\u4E13\u6CE8\u7A7A\u95F4":"10\u95F4\u7CBE\u54C1\u5BA2\u623F + 2\u95F4\u8F6C\u89D2\u5957\u623F \xB7 1\u95F4\u65E0\u969C\u788D\u9700\u6C42\u8868\u8FBE",desc:n===14?"\u4EE5\u56DB\u4E2A\u7814\u53D1\u56E2\u961F\u7EC4\u7EC7\u5F00\u653E\u529E\u516C\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\uFF0C\u914D\u7F6E\u4E24\u4E2A\u9879\u76EE\u5BA4\u300112\u4EBA\u5185\u90E8\u4F1A\u8BAE\u3001\u4E13\u6CE8\u7535\u8BDD\u3001\u8336\u6C34\u53CA\u666E\u901A\u7F51\u7EDC\u914D\u5957\u3002\u4E0D\u8BBE\u5BA2\u6237\u5C55\u793A\u3002":"12\u95F4\u72EC\u7ACB\u5BA2\u623F\uFF0C\u542B\u4E24\u95F4\u8F6C\u89D2\u5957\u623F\u4E0E\u4E00\u95F4\u65E0\u969C\u788D\u9700\u6C42\u5BA2\u623F\uFF1B\u8FDE\u7EED\u516C\u5171\u73AF\u5ECA\u3001\u6D01\u51C0\u5E03\u8349\u53CA\u4F7F\u7528\u540E\u5E03\u8349\u4F4D\u7F6E\u72EC\u7ACB\u3002\u827A\u672F\u54C1\u91C7\u7528\u975E\u53D1\u5149\u6750\u8D28\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area+"\u33A1"],[n===14?"\u56FA\u5B9A\u5DE5\u4F4D":"\u5BA2\u623F",n===14?"64\u5E2D":"12\u95F4"],["\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.0\u6837\u677F\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),r.LABELS[s.id]=i.labels.map(o=>e(o.cn,o.en,o.at))}for(let n of t.program){let i=r.VIEWS.find(s=>s.id==="a2f"+n.floor);i&&n.status==="PLANNED"&&(i.cn="A2 "+n.floor+"F "+n.name+" [\u89C4\u5212]",i.sub="\u7528\u9014\u89C4\u5212 \xB7 \u73B0\u6709\u5916\u58F3\u4E0E\u6838\u5FC3\u7B52\u4FDD\u7559",i.desc="\u672C\u8F6E\u4EC5\u89C4\u5212\u8BE5\u7528\u9014\uFF1B\u4E0D\u5C06\u5DF2\u6709\u5916\u58F3\u8868\u793A\u4E3A\u5B8C\u6210\u7684\u5BA4\u5185\u8BBE\u8BA1\u3002"+n.notes,i.stats=[["\u89C4\u5212\u6BDB\u9762\u79EF\uFF08\u5F85\u590D\u6838\uFF09",window.R7_DATA.plans.find(s=>s.floor===n.floor).area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5B8C\u6210\u72B6\u6001","\u89C4\u5212"],["\u7528\u9014",n.name]],i.note="\u672A\u6DF1\u5316\uFF1B\u540E\u7EED\u6309\u72EC\u7ACB\u5E73\u9762\u5206\u6279\u8BBE\u8BA1\u3002")}for(let n of["whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i.sub="R8.0 \xB7 A2\u603B\u90E8\u4E0E\u9AD8\u7AEFhospitality / A1\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97",i.desc="A2\u4E3AfutureAI\u96C6\u56E2\u603B\u90E8\u53CA\u9AD8\u7AEF\u9152\u5E97\u9910\u996E\uFF1BA1\u4FDD\u7559\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97\uFF0C15\u201416F\u4E3AfutureAI\u4E1A\u52A1\u5206\u90E8\u3002\u672C\u8F6E\u4EC5\u65B0\u589EA2 14F\u300126F\u6837\u677F\uFF0C\u5176\u4ED6\u5DF2\u5EFA\u697C\u5C42\u4FDD\u7559\uFF0C\u672A\u6DF1\u5316\u697C\u5C42\u660E\u786E\u4E3A\u89C4\u5212\u3002",i.note=t.permissions.unresolved.join("\uFF1B"),n==="whole"&&(i.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u672C\u671F\u6837\u677F\u9762\u79EF","1456 / 1279\u33A1"],["A2\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]]),n==="a2whole"&&(i.stats=[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u89C4\u5212\u6BDB\u9762\u79EF","42,276.69\u33A1\uFF08\u672A\u9010\u5C42\u590D\u6838\uFF09"],["\u672C\u671F\u6837\u677F","14F 1456\u33A1 / 26F 1279\u33A1"]])}for(let n of["rental15","rental16"]){let i=r.VIEWS.find(s=>s.id===n);i&&(i.cn=i.cn.replace("futureAI","futureAI\u4E1A\u52A1\u5206\u90E8"),i.sub+=" \xB7 A1\u4E1A\u52A1\u5206\u90E8\uFF0C\u539F\u8BBE\u8BA1\u4FDD\u7559")}}}function Ra({api:r}){let e=window.R80_DATA;if(!e)return;let t=window.HAIXU_R75,n=document.querySelector("#r75Focus"),i=[{id:"r80research",view:"a2f14",at:[47.8,53,-9],eye:[50.5,54.3,-5.5],name:"R8 14F \u603B\u90E8\u7814\u53D1\u56E2\u961F"},{id:"r80project",view:"a2f14",at:[62,53,-15.5],eye:[65,54.2,-11.8],name:"R8 14F \u5185\u90E8\u4F1A\u8BAE"},{id:"r80room",view:"a2f26",at:[46.4,99.8,-4.3],eye:[46.8,100.3,-7.6],name:"R8 26F \u7CBE\u54C1\u5BA2\u623F"},{id:"r80suite",view:"a2f26",at:[46.5,99.15,-14.7],eye:[45.2,100.5,-17.4],name:"R8 26F \u8F6C\u89D2\u5957\u623F"}];t&&n&&(t.spaces.push(...i),i.forEach(a=>{let l=document.createElement("option");l.value=a.id,l.textContent=a.name,n.append(l)}));let s=()=>{if(!["a2f14","a2f26"].includes(r.state.view))return;let a=document.querySelector("#detail");a.href="/special/\u6D77\u5E8F_R8.0_A2\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F_\u4E13\u9879\u67E5\u770B\u5668.html",a.hidden=!1,a.style.display="",a.textContent="\u6253\u5F00R8.0\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F\u4E13\u9879"};new MutationObserver(s).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let o=document.createElement("details");o.id="r80Permissions",o.innerHTML="<summary>R8 \u53CC\u5854\u5B9A\u4F4D\u4E0E\u4E94\u68AF\u6743\u9650</summary><p>A2\uFF1AfutureAI\u96C6\u56E2\u603B\u90E8\uFF0B\u9AD8\u7AEFhospitality<br>A1\uFF1A\u5546\u52A1\u529E\u516C\uFF0B\u5546\u52A1\u9152\u5E97\uFF1B15\u201416F\u4E1A\u52A1\u5206\u90E8</p><p>L1\u2013L3\uFF1A\u603B\u90E8\u5458\u5DE5\u4E0E\u53D7\u9080\u8BBF\u5BA2<br>L4\u2013L5\uFF1A\u9152\u5E97\u4F4F\u5BA2\u4E0E\u9910\u996E\u9884\u7EA6\u5BA2\u4EBA<br>\u95E8\u7981\u4E0D\u963B\u65AD\u758F\u6563\uFF1B\u8FD0\u529B\u3001\u6D88\u9632\u53CA\u8C03\u5EA6\u5F85\u4E13\u9879\u8BA1\u7B97\u3002</p><p>"+e.permissions.bridges.map(a=>a.floor+"F\uFF1A"+a.rule).join("<br>")+"</p>",document.querySelector("#viewDetails")?.append(o),window.HAIXU_R80={plans:e.plans,program:e.program,permissions:e.permissions,spaces:i},document.body.dataset.r80Ready="true"}function Ca({api:r,label:e}){let t=window.R79_DATA?.plans;if(!t)return;let n=t.find(a=>a.floor===1),i=t.find(a=>a.floor===2),s=r.VIEWS.find(a=>a.id==="a2f1"),o=r.VIEWS.find(a=>a.id==="a2f2");Object.assign(s,{cn:"A2 1F HAI YU A2\u793C\u5BBE\u4E0E\u516C\u5171\u5BA2\u5385",sub:"\u793C\u5BBE\u5C45\u4E2D\u5BF9\u9F50\u6807\u8BC6\u80CC\u666F\u5899 \xB7 \u745E\u5E7820\u5E2D\u4FDD\u7559",desc:"\u9152\u5E97\u793C\u5BBE\u53F0\u4E0EHAI YU A2\u5899\u4E2D\u7EBF\u5BF9\u9F50\uFF0C\u4FDD\u75591.74m\u5458\u5DE5\u5DE5\u4F5C\u7A7A\u95F4\u4E0E3.1m\u5357\u4FA7\u5230\u8FBE\u7A7A\u95F4\u3002\u4EC5\u8C03\u6574\u793C\u5BBE\u3001\u884C\u674E\u67DC\u548C\u6807\u8BC6\uFF0C\u745E\u5E78\u3001\u4F1A\u5BA2\u3001\u5171\u4EAB\u534F\u4F5C\u53CA\u539F\u6838\u5FC3\u7B52\u4E0D\u53D8\u3002",note:"R7.9\u5C40\u90E8\u5BA4\u5185\u6982\u5FF5\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),r.LABELS.a2f1=n.labels.map(a=>e(a.cn,a.en,a.at)),Object.assign(o,{cn:"A2 2F HAI YU TABLE \u7CBE\u81F4\u9910\u996E",en:"HAI YU TABLE / FINE DINING",sub:"64\u4E2A\u9910\u5EA7 \xB7 4\u95F48\u5E2D\u5305\u623F \xB7 241.2\u33A1\u53A8\u623F\u4E0E\u5904\u7406\u533A",desc:"\u4EE5\u65F6\u4EE4\u54C1\u9274\u4E0E\u5B89\u9759\u5546\u52A1\u9910\u996E\u4E3A\u65B9\u5411\uFF0C\u5B8C\u6574\u914D\u7F6E\u8FCE\u5BBE\u3001\u666F\u89C2\u6563\u5EA7\u3001\u79C1\u5BC6\u5305\u623F\u3001\u8336\u9152\u5BA2\u5385\u3001\u70ED\u53A8\u3001\u5206\u7C7B\u5904\u7406\u3001\u6D17\u6D88\u53CA\u5458\u5DE5\u914D\u5957\u3002\u4F7F\u7528\u539F\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u516C\u5171\u73AF\u5ECA\u3002",stats:[["\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],["\u5B9E\u9645\u9910\u5EA7","64\u5E2D"],["\u72EC\u7ACB\u5305\u623F","4\u95F4 \xD7 8\u5E2D"]],legend:[["#d9d2c4","\u8FCE\u5BBE\u4E0E\u6563\u5EA7"],["#856a50","\u79C1\u5BC6\u5305\u623F\u4E0E\u8336\u9152"],["#abb2af","\u53A8\u623F\u4E0E\u670D\u52A1"]],note:"\u7CBE\u81F4\u9910\u996E\u8BBE\u8BA1\u65B9\u5411\uFF1B\u672A\u83B7\u7C73\u5176\u6797\u661F\u7EA7\u3002\u4E94\u90E8\u516C\u5171\u5BA2\u68AF\u4E0D\u662F\u5DF2\u786E\u8BA4\u7684\u540E\u52E4\u8FD0\u8F93\u65B9\u6848\uFF1B\u53A8\u623F\u673A\u7535\u3001\u98DF\u54C1\u7ECF\u8425\u3001\u758F\u6563\u53CA\u9694\u58F0\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),r.LABELS.a2f2=i.labels.map(a=>e(a.cn,a.en,a.at));for(let a of["whole","a2whole","campus"]){let l=r.VIEWS.find(c=>c.id===a);l&&(l.sub="R7.9 \xB7 A2\u5C45\u4E2D\u793C\u5BBE\u4E0E\u4E8C\u5C42\u54C1\u9274\u9910\u5385",l.note="A1\u4E0E\u5176\u4ED6A2\u697C\u5C42\u4FDD\u7559\u3002\u9AD8\u7A7A\u8FDE\u63A5\u7ED3\u6784\u53CA\u4E13\u4E1A\u5DE5\u7A0B\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002")}}function Ia({api:r,select:e,apply:t}){let n=window.HAIXU_R75,i=document.querySelector("#r75Focus"),s=[{id:"r79concierge",view:"a2f1",at:[70.1,1.4,13],eye:[68,2.5,17.8],name:"HAI YU A2 \u5C45\u4E2D\u793C\u5BBE"},{id:"r79dining",view:"a2f2",at:[76.9,5.75,4],eye:[79.6,7.2,8],name:"2F \u666F\u89C2\u6563\u5EA7\u9910\u5385"},{id:"r79private",view:"a2f2",at:[49.65,5.9,-5.5],eye:[52.1,7,-3.8],name:"2F 8\u5E2D\u5305\u623F"},{id:"r79kitchen",view:"a2f2",at:[65,5.9,-15],eye:[70,8.2,-11],name:"2F \u70ED\u53A8\u4E0E\u88C5\u76D8"}];if(n&&i){n.spaces.push(...s);for(let a of s){let l=document.createElement("option");l.value=a.id,l.textContent=a.name,i.append(l)}}let o=()=>{if(!["a2f1","a2f2"].includes(r.state.view))return;let a=document.querySelector("#detail");a.href="/special/\u6D77\u5E8F_R7.9_A2\u793C\u5BBE\u4E0E\u54C1\u9274\u9910\u5385_\u4E13\u9879\u67E5\u770B\u5668.html",a.hidden=!1,a.style.display="",a.textContent="\u6253\u5F00R7.9\u793C\u5BBE\u4E0E\u9910\u5385\u4E13\u9879"};new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R79={plans:window.R79_DATA.plans,spaces:s},document.body.dataset.r79Ready="true"}var qi,kn;function Pa(r){if(!qi){let e=document.createElement("canvas");e.width=768,e.height=448;let t=e.getContext("2d");t.fillStyle="#101f2c",t.fillRect(0,0,768,448),t.fillStyle="#bddce6",t.font="24px sans-serif",t.fillText("AI WORKSPACE / CONCEPT UI",28,40),t.fillStyle="#263c4a",t.fillRect(24,62,440,342),t.fillRect(484,62,260,342),t.font="17px monospace",t.fillStyle="#8faebc",["# internal research environment","model = pipeline(config)","dataset.validate()","run.evaluate(batch)","metrics.compare(baseline)","deploy.review_required()"].forEach((i,s)=>t.fillText(i,40,105+s*42)),t.strokeStyle="#82cfcb",t.lineWidth=3,t.beginPath();for(let i=0;i<12;i++){let s=506+i*19,o=255-Math.log(i+1)*58;i===0?t.moveTo(s,o):t.lineTo(s,o)}t.stroke(),t.fillStyle="#cadbe4",t.fillText("EVALUATION",506,106),t.fillText("ILLUSTRATIVE DATA",506,355);let n=new Et(e);n.colorSpace=Ee,qi=new Re({map:n,roughness:.45,emissive:"#527985",emissiveMap:n,emissiveIntensity:.18}),kn=new Re({color:"#223642",roughness:.5})}r.traverse(e=>{if(!(!e.isMesh||!/^(?:Display|Secondary_AI_development_display)(?:_|$)/.test(e.name))){if(e.geometry.groups.length!==6){let t=e.geometry.clone();t.clearGroups();for(let n=0;n<6;n++)t.addGroup(n*6,6,n);e.geometry=t}e.material=[kn,kn,kn,kn,qi,qi]}})}function Da({api:r,label:e}){for(let n of new Set(Object.values(r.models)))n.traverse(i=>{if(!(!i.userData.r78Fitout||i.userData.r78LightAdded)){i.userData.r78LightAdded=!0,Pa(i);for(let[s,o]of[[50,0],[80,0],[64,-14.6]]){let a=new Ln("#eaf3ff",12,14,2);a.position.set(s,2.8,o),a.userData.category="lighting",i.add(a)}}});for(let n of window.R78_DATA?.plans||[]){let i=r.VIEWS.find(s=>s.id==="a2f"+n.floor);Object.assign(i,{cn:"A2 "+n.floor+"F "+(n.floor===11?"AI\u7814\u53D1\u4E0E\u5E73\u53F0\u5DE5\u7A0B":n.floor===12?"\u7B97\u6CD5\u4E0E\u4EA7\u54C1\u534F\u4F5C":"\u603B\u90E8\u7BA1\u7406\u4E0E\u6218\u7565\u529E\u516C"),en:"AI COMPANY HEADQUARTERS",sub:"\u8FDE\u7EED\u5206\u533A / \u5171\u4EAB\u9694\u5899 \xB7 "+n.fixedWorkstations+"\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u672A\u6765\u79D1\u6280\u4E3B\u4E49",desc:"\u73CD\u73E0\u767D\u77FF\u7269\u53F0\u9762\u3001\u94F6\u8272\u91D1\u5C5E\u3001\u70DF\u84DD\u73BB\u7483\u3001\u5438\u58F0\u7070\u4E0E\u6D45\u6728\u6750\u3002\u4E09\u5C42\u7EDF\u4E00\u4F01\u4E1A\u603B\u90E8\uFF0C\u65E0\u5BA2\u6237\u5C55\u793A\u533A\uFF1B\u623F\u95F4\u8FDE\u7EED\u8986\u76D6\u771F\u5B9E\u697C\u9762\uFF0C\u8FB9\u89D2\u8865\u5165\u6253\u5370\u50A8\u85CF\u548C\u5185\u90E8\u534F\u4F5C\uFF0C\u516C\u5171\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u73AF\u5ECA\u4FDD\u7559\u3002",stats:[["\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],["\u56FA\u5B9A\u5DE5\u4F4D",n.fixedWorkstations+"\u5E2D"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],legend:[["#406b76","AI\u7814\u53D1 / \u603B\u90E8\u529E\u516C"],["#aebbc2","\u672A\u6765\u79D1\u6280\u91D1\u5C5E\u7EC6\u8282"],["#edf0ef","\u4F1A\u8BAE / \u534F\u4F5C"]],note:"\u5DE5\u4F4D\u6570\u91CF\u4E3A\u8212\u9002\u6392\u5E03\u5047\u8BBE\u3002\u4E34\u65F6\u534F\u4F5C\u4E0E\u4F1A\u8BAE\u5E2D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),r.LABELS[i.id]=n.labels.map(s=>e(s.cn,s.en,s.at))}for(let n of["whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i.sub="R7.8 \xB7 A2 11\u201413F AI\u79D1\u6280\u516C\u53F8\u603B\u90E8",i.desc+=" A2 11\u201413F\u65B0\u589E\u672A\u6765\u79D1\u6280\u98CE\u683C\u7814\u53D1\u3001\u534F\u4F5C\u4E0E\u7BA1\u7406\u529E\u516C\uFF0C\u6CA1\u6709\u5BA2\u6237\u5C55\u793A\u533A\u3002"}let t=r.VIEWS.find(n=>n.id==="link13");t.sub="A1\u603B\u90E8\u5C42\u4FDD\u7559 \xB7 A2 AI\u516C\u53F8\u603B\u90E8 \xB7 2.4m\u516C\u5171\u8FDE\u63A5",r.LABELS.link13=(r.LABELS.link13||[]).filter(n=>n.at.x<46).concat(r.LABELS.a2f13)}function La({api:r,select:e,apply:t}){let n=[{id:"ai11",view:"a2f11",at:[77,40.9,0],eye:[79.7,42.1,4.2],name:"11F AI\u7814\u53D1\u5DE5\u4F4D / AI ENGINEERING"},{id:"ai12",view:"a2f12",at:[64,44.8,-14.6],eye:[68.5,46,-12.8],name:"12F \u5185\u90E8\u9879\u76EE\u534F\u4F5C / INTERNAL SPRINT"},{id:"ai13",view:"a2f13",at:[64,48.8,-14.6],eye:[68,49.9,-12.8],name:"13F \u7BA1\u7406\u8463\u4E8B\u4F1A\u8BAE / BOARDROOM"},{id:"ai13bridge",view:"a2f13",at:[51,48.7,4],eye:[54.8,49.8,6.5],name:"13F \u53CC\u5854\u8FDE\u63A5\u5230\u8FBE / TWIN ARRIVAL"}],i=window.HAIXU_R75;i.spaces.push(...n);let s=document.querySelector("#r75Focus");for(let a of n){let l=document.createElement("option");l.value=a.id,l.textContent=a.name,s.append(l)}for(let a of[11,12,13]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r78-a2-"+a+"f-plan.svg",l.target="_blank",l.textContent="A2 "+a+"F \u603B\u90E8\u5E73\u9762 / HQ PLAN",document.querySelector("#r75-space-focus").append(l)}let o=()=>{if(!["a2f11","a2f12","a2f13","link13"].includes(r.state.view))return;let a=document.querySelector("#detail");a.href="/special/\u6D77\u5E8F_R7.8_A2\u603B\u90E8\u8FDE\u7EED\u7A7A\u95F4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html",a.hidden=!1,a.style.display="",a.textContent="\u6253\u5F00AI\u603B\u90E8\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R78={focus:i.focus,spaces:n,plans:window.R78_DATA.plans},document.body.dataset.r78Ready="true"}function Fa({api:r,label:e}){let t=window.R76_DATA?.plan;if(!t)return;let n=r.VIEWS.find(i=>i.id==="a2f1");Object.assign(n,{cn:"A2 1F \u516C\u5171\u534F\u4F5C\u4E0E\u57CE\u5E02\u5BA2\u5385",en:"A2 PUBLIC COMMONS / CITY LOUNGE",sub:"\u745E\u5E7820\u5E2D \xB7 \u534F\u4F5C14\u5E2D \xB7 \u9605\u8BFB14\u5E2D \xB7 \u4E24\u95F4\u9884\u7EA6\u4F1A\u5BA2",desc:"\u5728\u539F\u9996\u5C42\u5185\u8865\u9F50\u5F00\u653E\u534F\u4F5C\u3001\u9605\u8BFB\u5BA2\u5385\u30016\u5E2D\u9884\u7EA6\u4F1A\u8BAE\u3001\u9152\u5E97\u793C\u5BBE\u3001\u5305\u88F9\u4EA4\u63A5\u3001\u5458\u5DE5\u53CA\u4FDD\u6D01\u50A8\u7269\u3001\u827A\u672F\u5C55\u793A\u3002\u5357\u5317\u5165\u53E3\u548C5\u68AF\u5019\u5385\u4FDD\u6301\u901A\u7545\uFF1B\u745E\u5E7820\u5E2D\u4E0E\u539F8\u5E2D\u4F1A\u5BA2\u5385\u4FDD\u7559\u3002",stats:[["\u9996\u5C42\u6BDB\u9762\u79EF","1514.24\u33A1"],["\u8865\u5145\u529F\u80FD\u5206\u533A",t.addedFunctionalArea.toFixed(2)+"\u33A1"],["\u516C\u5171\u73AF\u5ECA\u4E0E\u5916\u4FA7\u4EA4\u901A",t.zones.filter(i=>["RING","PUBLIC"].includes(i.id)).reduce((i,s)=>i+s.area,0).toFixed(2)+"\u33A1"]],legend:[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u5BA2"],["#95765a","\u793C\u5BBE\u4E0E\u540E\u52E4\u670D\u52A1"]],note:"R7.6\u4EC5\u4FEE\u6539A2 1F\u5BA4\u5185\u3002\u5DE5\u4F4D\u4E3A\u4E34\u65F6\u534F\u4F5C\u5EA7\uFF0C\u4E0D\u4EE3\u8868\u4F01\u4E1A\u7F16\u5236\uFF1B\u5404\u7C7B\u5EA7\u4F4D\u4E0D\u53EF\u76F8\u52A0\u4F5C\u4E3A\u6838\u5B9A\u63A5\u5F85\u4EBA\u6570\u3002\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u548C\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),r.LABELS[n.id]=t.labels.map(i=>e(i.cn,i.en,i.at));for(let i of["whole","a2whole"]){let s=r.VIEWS.find(o=>o.id===i);s.sub="R7.6 \xB7 A2\u9996\u5C42\u516C\u5171\u534F\u4F5C / \u57CE\u5E02\u5BA2\u5385",s.desc="A2\u9996\u5C42\u5229\u7528\u539F\u7A7A\u4F59\u533A\u57DF\u589E\u52A0\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u8BAE\u3001\u8BBF\u5BA2\u670D\u52A1\u548C\u540E\u52E4\u50A8\u7269\uFF1B\u745E\u5E78\u53CA\u5357\u5317\u95E8\u4FDD\u7559\u3002A1\u3001\u5176\u4ED6\u697C\u5C42\u3001\u53CC\u5854\u8FDE\u63A5\u548C\u5730\u4E0B\u505C\u8F66\u573A\u7EF4\u6301\u539F\u6A21\u578B\u3002"}r.VIEWS.find(i=>i.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u6D3B\u529B\u516C\u5171\u9996\u5C42 \xB7 \u5171\u4EAB\u666F\u89C2"}function Ua({api:r,select:e,apply:t}){let n=window.HAIXU_R75;if(!n)return;let i=document.querySelector("#r75Focus"),s=[{id:"commons",view:"a2f1",at:[50.4,1,-4.6],eye:[52.8,2.2,-6.8],name:"14\u5E2D\u5F00\u653E\u534F\u4F5C / BUSINESS COMMONS"},{id:"reading",view:"a2f1",at:[54,1.1,15],eye:[59.3,2.6,11.4],name:"\u9605\u8BFB\u4E0E\u57CE\u5E02\u5BA2\u5385 / READING LOUNGE"},{id:"meeting2",view:"a2f1",at:[57.3,1.15,-15.7],eye:[59.2,2.35,-13.35],name:"6\u5E2D\u9884\u7EA6\u4F1A\u8BAE / BOOKABLE MEETING"},{id:"services",view:"a2f1",at:[69.6,1,-15.4],eye:[71.15,2.1,-13.4],name:"\u8BBF\u5BA2\u4E0E\u5305\u88F9\u4EA4\u63A5 / VISITOR SERVICES"},{id:"gallery",view:"a2f1",at:[80.5,1.2,16.6],eye:[78,2.5,14.5],name:"\u827A\u672F\u4E0E\u521B\u65B0\u5C55\u793A / ART GALLERY"}];n.spaces.push(...s);for(let c of s){let u=document.createElement("option");u.value=c.id,u.textContent=c.name,i.append(u)}let o=document.querySelector("#r75-space-focus");o.querySelector("h3").textContent="\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS",o.querySelector("p").textContent="\u516C\u5171\u9996\u5C42\u4E0E\u9152\u5E97\u7A7A\u95F4\u5747\u53EF\u72EC\u7ACB\u67E5\u770B\uFF1B\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002";let a=o.querySelector('a[href="/drawings/r75-a2-1f-plan.svg"]');a&&(a.href="/drawings/r76-a2-1f-plan.svg");let l=()=>{if(r.state.view!=="a2f1")return;let c=document.querySelector("#detail");c.href="/special/\u6D77\u5E8F_R7.6_A2\u9996\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",c.hidden=!1,c.style.display="",c.textContent="\u6253\u5F00R7.6\u9996\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(l).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R76={focus:n.focus,spaces:s,plan:window.R76_DATA.plan},document.body.dataset.r76Ready="true"}function Na({api:r,label:e}){let t=window.R75_DATA;if(t){for(let n of t.plans){let i=r.VIEWS.find(s=>s.id==="a2f"+n.floor);Object.assign(i,{cn:n.floor===1?"A2 1F \u745E\u5E78\u6982\u5FF5\u5E97\u4E0E\u5171\u4EAB\u5927\u5802":n.floor===23?"A2 23F \u9759\u6F9C\u5178\u85CF\u5957\u623F":"A2 24F \u9759\u6F9C\u9AD8\u7EA7\u4F1A\u6240",en:n.floor===1?"LUCKIN CONCEPT / SHARED ARRIVAL":n.floor===23?"STILLWAVE SIGNATURE SUITES":"STILLWAVE PRIVATE HOTEL CLUB",sub:n.floor===1?"20\u5E2D\u5496\u5561\u5E97 \xB7 8\u5E2D\u4F1A\u5BA2\u5385 \xB7 A1\u540C\u6B3E\u5357\u5317\u95E8":n.floor===23?"6\u95F4110\u2014160\u33A1\u5B8C\u6574\u5957\u623F \xB7 \u516C\u5171\u73AF\u5ECA\u4FDD\u7559":"\u827A\u672F\u85CF\u4E66 \xB7 \u79C1\u5BB4\u54C1\u9274 \xB7 \u72EC\u7ACB\u4F1A\u5BA2 \xB7 \u4F1A\u5458\u9152\u5ECA",desc:n.floor===1?"\u84DD\u767D\u4E0E\u81EA\u7136\u6728\u6750\u7684\u745E\u5E78\u6982\u5FF5\u5E97\uFF0C\u70B9\u5355\u3001\u5236\u4F5C\u3001\u53D6\u9910\u3001\u5802\u98DF\u53CA\u540E\u573A\u5206\u522B\u7EC4\u7EC7\u3002\u72EC\u7ACB\u4F1A\u5BA2\u5385\u4F4D\u4E8E\u897F\u5317\uFF0C\u5357\u5317\u95E8\u590D\u7528A1\u77F3\u6750\u95E8\u6846\u3001\u73BB\u7483\u95E8\u5385\u4E0E\u96E8\u68DA\u3002":n.floor===23?"\u516D\u95F4\u5957\u623F\u5B8C\u6574\u5212\u5206\u5367\u5BA4\u3001\u8D77\u5C45\u3001\u8863\u67DC\u3001\u53CC\u76C6\u6D74\u5BA4\u3001\u6D74\u7F38\u548C\u6DCB\u6D74\uFF1B\u4F7F\u7528\u5916\u56F4\u4F59\u91CF\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u548C\u827A\u672F\u8FDE\u63A5\u63A5\u53E3\u3002":"\u6CBF\u5E55\u5899\u5E03\u7F6E\u85CF\u4E66\u827A\u672F\u5385\u300112\u5E2D\u79C1\u5BB4\u3001\u4E24\u95F4\u72EC\u7ACB\u4F1A\u5BA2\u5385\u3001\u4F1A\u5458\u4F11\u606F\u9152\u5ECA\u4E0E\u827A\u672F\u5427\u53F0\uFF1B\u5907\u9910\u3001\u5E03\u8349\u4E0E\u6838\u5FC3\u7B52\u536B\u751F\u95F4\u5206\u5F00\u7EC4\u7EC7\u3002",legend:n.floor===1?[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u4F1A\u5BA2\u4E0E\u5171\u4EAB\u5927\u5802"]]:n.floor===23?[["#c6bdaa","\u5178\u85CF\u5957\u623F"],["#b8b4aa","\u5957\u5185\u6E7F\u533A"]]:[["#95765a","\u79C1\u5BB4\u4E0E\u827A\u672F\u54C1\u996E"],["#c6bdaa","\u4F1A\u5458\u4F11\u606F\u4E0E\u4F1A\u5BA2"]],stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],n.floor===1?["\u5496\u5561 / \u4F1A\u5BA2","20\u5E2D / 8\u5E2D"]:n.floor===23?["\u5B8C\u6574\u5957\u623F","6\u95F4"]:["\u79C1\u5BB4 / \u4F1A\u5BA2","12\u5E2D / 2\u95F4"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],note:"R7.5\u6982\u5FF5\u8BBE\u8BA1\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u54C1\u724C\u7ECF\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),r.LABELS[i.id]=n.labels.map(s=>e(s.cn,s.en,s.at))}for(let n of[23,24]){let i=r.VIEWS.find(s=>s.id==="link"+n);i.cn=n===23?"23F \u53CC\u5854\u827A\u672F\u5ECA\u4E0E\u5178\u85CF\u5957\u623F":"24F \u53CC\u5854\u5496\u5561\u5ECA\u4E0E\u9AD8\u7EA7\u4F1A\u6240",i.sub=n===23?"A1\u9152\u5E97\u4FDD\u7559 \xB7 A2\u516D\u95F4\u5178\u85CF\u5957\u623F":"A1\u9152\u5E97\u4FDD\u7559 \xB7 \u8FDE\u63A5\u5496\u5561\u5427 \xB7 A2\u9AD8\u7EA7\u4F1A\u6240",i.desc+=" A2\u672C\u5C42\u91C7\u7528R7.5\u72EC\u7ACB\u8BBE\u8BA1\u3002",r.LABELS[i.id]=r.LABELS[i.id].filter(s=>s.at.x<46).concat(r.LABELS["a2f"+n])}for(let n of["whole","a2whole"]){let i=r.VIEWS.find(s=>s.id===n);i.sub="R7.5 \xB7 A2\u745E\u5E78\u6982\u5FF5\u5E97 / \u5178\u85CF\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",i.desc="A2\u9996\u5C4220\u5E2D\u745E\u5E78\u6982\u5FF5\u5E97\u3001\u5171\u4EAB\u4F1A\u5BA2\u5385\u548CA1\u540C\u6B3E\u5357\u5317\u95E8\uFF1B23F\u516D\u95F4\u5178\u85CF\u5957\u623F\uFF0C24F\u9AD8\u7EA7\u9152\u5E97\u4F1A\u6240\u3002A1\u3001A2\u5176\u4ED6\u697C\u5C42\u3001\u827A\u672F\u8FDE\u63A5\u5ECA\u548C204\u4F4D\u5730\u4E0B\u505C\u8F66\u573A\u4FDD\u7559\u3002",i.note="\u5C40\u90E8\u6982\u5FF5\u51E0\u4F55\u5DF2\u68C0\u67E5\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u5DE5\u7A0B\u6761\u4EF6\u53CA\u8FD0\u8425\u8BB8\u53EF\u4ECD\u5F85\u4E13\u4E1A\u786E\u8BA4\u3002"}r.VIEWS.find(n=>n.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u745E\u5E78\u4E0E\u5357\u5317\u5165\u53E3 \xB7 \u516C\u5171\u666F\u89C2"}}function Oa({api:r,select:e,apply:t}){let n=document.createElement("div");n.id="r75-space-focus",n.innerHTML='<h3>R7.5 \u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="r75Focus"><option value="">\u9009\u62E9\u745E\u5E78\u3001\u5957\u623F\u6216\u4F1A\u6240\u2026</option></select><p style="font-size:10px">\u5957\u623F\u6BDB\u9762\u79EF\u5305\u542B\u5899\u4F53\u4E0E\u67F1\u4F4D\uFF1B\u8BC4\u7EA7\u548C\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002</p>';let i=[{id:"luckin",view:"a2f1",at:[79.6,1.55,-7.3],eye:[78.8,2.25,.2],name:"\u745E\u5E78\u5236\u4F5C\u5427\u53F0 / LUCKIN BAR"},{id:"meeting",view:"a2f1",at:[50,-0,-12],eye:[52,3.6,-8.5],name:"\u9996\u5C42\u4F1A\u5BA2\u5385 / MEETING LOUNGE"},...window.R75_DATA.plans.find(a=>a.floor===23).rooms.map(a=>({id:a.id,view:"a2f23",at:[a.bed[0],87.9,a.bed[1]],eye:[a.bed[0]+.6,88.7,a.bed[1]+(a.bed[2]===0?3.1:-Math.min(3.1,a.bed[1]-10.5))],name:a.id+" "+a.name+" / "+a.area+"\u33A1"})),{id:"club",view:"a2f24",at:[73,91.95,14.2],eye:[67.4,92.9,10.9],name:"\u4F1A\u6240\u827A\u672F\u5427\u53F0 / CLUB ART BAR"},{id:"dining",view:"a2f24",at:[72,91.8,-13.7],eye:[68,94.2,-9],name:"12\u5E2D\u79C1\u5BB4 / PRIVATE DINING"},{id:"library",view:"a2f24",at:[53,91.8,-14],eye:[58,94.1,-9],name:"\u827A\u672F\u85CF\u4E66\u5385 / ART LIBRARY"}],s=n.querySelector("select");for(let a of i){let l=document.createElement("option");l.value=a.id,l.textContent=a.name,s.append(l)}let o=a=>{let l=i.find(c=>c.id===a);l&&(e(l.view),r.state.ceiling=!1,r.state.lighting=!0,t(),requestAnimationFrame(()=>{r.camera.fov=65,r.camera.near=.05,r.camera.far=800,r.camera.updateProjectionMatrix(),r.controls.minDistance=.35,r.controls.target.set(...l.at),r.camera.position.set(...l.eye),r.camera.lookAt(r.controls.target),r.controls.update(),document.body.dataset.r75Focus=a}))};s.onchange=()=>o(s.value);for(let a of[1,23,24]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r75-a2-"+a+"f-plan.svg",l.target="_blank",l.textContent="A2 "+a+"F \u771F\u5B9E\u6BD4\u4F8B\u5E73\u9762 / PLAN",n.append(l)}document.querySelector("#viewControls").append(n),new MutationObserver(()=>{let a=r.state.view;if(["a2f1","a2f23","a2f24","link23","link24"].includes(a)){let l=document.querySelector("#detail");l.href="/special/\u6D77\u5E8F_R7.5_A2\u4E09\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",l.hidden=!1,l.style.display="",l.textContent="\u6253\u5F00R7.5\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"}}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R75={focus:o,spaces:i},document.body.dataset.r75Ready="true"}function Ba({api:r,label:e}){let t=window.R72_DATA;if(!t)return;if(t.lobby){let s=t.lobby,o=r.VIEWS.find(a=>a.id==="a2f1");o.cn="A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385",o.en="MINIMAL FUTURIST LOBBY",o.sub="\u6D41\u7EBF\u793C\u5BBE \xB7 \u6F6E\u6C50\u96D5\u5851 \xB7 \u516C\u5171\u4F11\u606F",o.desc="\u6D45\u8272\u77FF\u7269\u9970\u9762\u3001\u73E0\u5149\u91D1\u5C5E\u548C\u67D4\u548C\u7EBF\u6027\u7167\u660E\u3002\u5357\u5165\u53E3\u7ECF\u4E1C\u4FA7\u516C\u5171\u73AF\u5ECA\u8FDE\u63A5\u4E94\u68AF\u5019\u68AF\u5385\uFF0C\u793C\u5BBE\u53CA\u4F11\u606F\u5BB6\u5177\u907F\u5F00\u901A\u9053\u3002",o.stats=[["A2\u5B9E\u9645\u9996\u5C42\u9762\u79EF",s.area.toFixed(2)+"\u33A1"],["\u516C\u5171\u4F11\u606F",s.seatCount+"\u5E2D"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]],o.note="A1\u9996\u5C42\u5546\u4E1A\u4E0E\u5927\u5802\u4FDD\u7559\uFF1BA2\u6269\u5927\u5EFA\u7B51\u5916\u6846\uFF0C\u6838\u5FC3\u7B52\u6574\u4F53\u4E1C\u79FB2m\uFF1B\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u6301\u3002\u673A\u7535\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u96D5\u5851\u56FA\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",r.LABELS.a2f1=s.labels.map(a=>e(a.cn,a.en,a.at))}for(let s of t.plans){let o=r.VIEWS.find(a=>a.id==="a2f"+s.floor);o.cn="A2 "+s.floor+"F "+(s.floor===22?"\u9759\u6F9C\u7CBE\u54C1\u9152\u5E97":"\u9759\u6F9C\u5178\u85CF\u9876\u7EA7\u5957\u623F"),o.en=s.floor===22?"STILLWAVE / PREMIER GUEST ROOMS":"STILLWAVE / SIGNATURE SUITES",o.sub="A2 "+s.floor+"F \xB7 "+s.rooms.length+"\u95F4 \xB7 \u4E0EA1\u9152\u5E97\u8FDE\u63A5",o.desc=s.floor===22?"\u5EF6\u7EEDA1\u9759\u6F9C\u7684\u6D77\u7EFF\u3001\u6696\u7070\u3001\u6728\u9970\u9762\u4E0E\u827A\u672F\u9648\u8BBE\uFF1B\u5BA2\u623F\u6CBF\u5E55\u5899\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u3002":"\u56DB\u95F4\u8F83\u5927\u7684\u5178\u85CF\u5957\u623F\uFF0C\u72EC\u7ACB\u8D77\u5C45\u3001\u77F3\u6750\u6D74\u5BA4\u3001\u827A\u672F\u9648\u8BBE\u548C2700K\u6696\u5149\uFF1B\u5EF6\u7EED\u9759\u6F9C\u5B89\u9759\u514B\u5236\u7684\u98CE\u683C\u3002",o.stats=[["\u5BA2\u623F / \u5957\u623F",s.rooms.length+"\u95F4"],["A2\u5B9E\u9645\u6BDB\u9762\u79EF",s.area+"\u33A1"],["\u6807\u9AD8","+"+s.elevation.toFixed(2)+"m"]],o.note="\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u7559\uFF0C\u5916\u56F4\u652F\u627F\u53CA\u5E55\u5899\u6309\u6269\u5BB9\u8F6E\u5ED3\u91CD\u65B0\u7EC4\u7EC7\u3002\u9152\u5E97\u8BC4\u7EA7\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u6E7F\u533A\u673A\u7535\u4E0E\u670D\u52A1\u8FD0\u8425\u987B\u4E13\u4E1A\u590D\u6838\u3002",r.LABELS[o.id]=s.labels.map(a=>e(a.cn,a.en,a.at))}for(let s of t.bridges){let o=r.VIEWS.find(a=>a.id==="link"+s.floor);o.cn=s.floor+"F "+(s.floor===24?"\u53CC\u5854\u9152\u5E97\u5496\u5561\u5427":s.floor===23?"\u53CC\u5854\u5178\u85CF\u89C2\u666F\u5ECA":"\u53CC\u5854\u827A\u672F\u89C2\u666F\u5ECA"),o.en=s.floor===24?"HOTEL CAFE / CONNECTED FLOOR":"ART GALLERY / CONNECTED FLOOR",o.sub="A1 + \u8FDE\u5ECA + A2 \xB7 2.4m\u8D2F\u901A\u901A\u9053",o.desc=s.floor===24?"\u9152\u5E97\u5496\u5561\u5236\u4F5C\u3001\u70B9\u5355\u4E0E\u53D6\u9910\u4F4D\u4E8E\u5317\u4FA7\uFF1B\u4E24\u4FA7\u4FDD\u7559\u516C\u5171\u89C2\u666F\u5EA7\u4F4D\uFF0C\u6392\u961F\u533A\u72EC\u7ACB\u4E8E\u4E2D\u592E\u901A\u9053\u3002":"\u89C2\u666F\u73BB\u7483\u3001\u539F\u521B\u6F6E\u6C50\u827A\u672F\u88C5\u7F6E\u4E0E\u6C99\u53D1\u4F11\u606F\u533A\u5206\u5E03\u4E24\u4FA7\u3002\u4E2D\u592E\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u9152\u5E97\u516C\u5171\u73AF\u5ECA\u3002",o.stats=[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u4F11\u606F\u5EA7\u4F4D",s.seats+"\u5E2D\uFF08\u6982\u5FF5\uFF09"],["\u8FDE\u7EED\u901A\u9053","2.4m"]],o.note="\u4FDD\u7559\u539F\u8FDE\u63A5\u697C\u677F\u548C\u63A5\u53E3\uFF1B30m\u8DE8\u5EA6\u652F\u627F\u3001\u9644\u52A0\u8377\u8F7D\u3001\u53D8\u5F62\u7F1D\u3001\u6D88\u9632\u548C\u673A\u7535\u4ECD\u672A\u4E13\u9879\u9A8C\u8BC1\u3002",r.LABELS[o.id]=r.LABELS[o.id].slice(0,3).concat(s.labels.map(a=>e(a.cn,a.en,a.at)));for(let a of t.plans)a.floor===s.floor&&r.LABELS[o.id].push(...a.labels.map(l=>e(l.cn,l.en,l.at)))}let n=r.VIEWS.find(s=>s.id==="whole");n.sub="A1\u4FDD\u7559 \xB7 A2 22F\u9152\u5E97 / 23F\u5178\u85CF\u5957\u623F \xB7 \u827A\u672F\u8FDE\u5ECA\u53CA\u9152\u5E97\u5496\u5561\u5427",n.desc="A2 22F\u65B0\u589E7\u95F4\u5BA2\u623F\u300123F\u65B0\u589E4\u95F4\u9876\u7EA7\u5957\u623F\uFF1B22\u201423F\u8FDE\u63A5\u827A\u672F\u4F11\u606F\u533A\u300124F\u9152\u5E97\u5496\u5561\u5427\u3002A2\u9996\u5C42\u65B0\u589E\u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385\uFF1BA1\u539F\u6709\u7A7A\u95F4\u53CA\u9996\u5C42\u666F\u89C2\u4FDD\u7559\u3002",n.note="R7.3 A2\u6269\u5BB9\u6982\u5FF5\u7248\u672C\uFF1B\u7ED3\u6784\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u65E0\u969C\u788D\u4E0E\u8FD0\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002",n.sub="A1\u4FDD\u7559 \xB7 A2\u6BCF\u5C421279\u20141514\u33A1 \xB7 120m / 30F",n.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"],["\u7535\u68AF / \u697C\u68AF","A2 5\u90E8 / 2\u5904"]];let i=r.VIEWS.find(s=>s.id==="a2whole");i.sub="120m / 30F \xB7 22F\u9152\u5E97 / 23F\u5957\u623F",i.desc="\u9996\u5C42\u672A\u6765\u4E3B\u4E49\u5927\u5385\u300122F\u7CBE\u54C1\u9152\u5E97\u4E0E23F\u5178\u85CF\u5957\u623F\u5DF2\u6DF1\u5316\uFF0C\u5176\u4ED6A2\u697C\u5C42\u5BA4\u5185\u4ECD\u672A\u8BBE\u8BA1\u3002"}function ka({api:r,select:e}){let t=window.R72_DATA;if(!t)return;let n=document.createElement("div");n.id="hotelR72Focus",n.innerHTML='<h3>\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="hotelRoomFocus"><option value="">\u9009\u62E9\u5BA2\u623F\u6216\u516C\u5171\u7A7A\u95F4\u2026</option></select><p style="font-size:10px">\u623F\u95F4\u9762\u79EF\u4E3A\u6982\u5FF5\u6BDB\u9762\u79EF\uFF1B\u8BC4\u7EA7\u4E0E\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002</p>';let i=n.querySelector("select"),s=[],o=r.camera.fov;for(let a of t.plans.filter(l=>l.floor!==23))for(let l of a.rooms){let c=l.entry,u=[l.bed[0],a.elevation+.9,l.bed[1]];s.push({id:l.id,view:"a2f"+a.floor,at:u,eye:[(c[0][0]+c[1][0])/2-2.4,a.elevation+3.5,(c[0][1]+c[1][1])/2+3.4],label:l.id+" \xB7 "+l.area.toFixed(1)+"\u33A1 \xB7 "+l.type})}t.lobby&&t.version!=="R7.5"&&s.push({id:"lobby1",view:"a2f1",at:[74,1.3,14],eye:[74,3.8,23],fov:68,label:"A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385 / LOBBY"}),s.push({id:"gallery22",view:"link22",at:[29,84,-7],eye:[23,87,-2],label:"22F \u827A\u672F\u89C2\u666F\u4F11\u606F\u5ECA / ART GALLERY"},{id:"gallery23",view:"link23",at:[31,88,-7],eye:[24,91,-2],label:"23F \u5178\u85CF\u827A\u672F\u4F11\u606F\u5ECA / SIGNATURE GALLERY"},{id:"cafe24",view:"link24",at:[22,91.8,-7.5],eye:[28,94.5,-3],label:"24F \u9152\u5E97\u5496\u5561\u5427 / HOTEL CAFE"});for(let a of s){let l=document.createElement("option");l.value=a.id,l.textContent=a.label,i.append(l)}i.onchange=()=>{let a=s.find(l=>l.id===i.value);a&&(e(a.view),requestAnimationFrame(()=>{r.state.view===a.view&&(r.camera.fov=a.fov||o,r.camera.near=.05,r.camera.far=700,r.camera.updateProjectionMatrix(),r.controls.target.set(...a.at),r.camera.position.set(...a.eye),r.camera.lookAt(r.controls.target),r.controls.update(),r.camera.updateMatrixWorld(!0),document.body.dataset.hotelFocus=a.id)}))},n.insertAdjacentHTML("beforeend",'<a class="primary" href="/drawings/r73-a2-lobby-plan.svg" target="_blank">A2\u5927\u5385\u5E73\u9762 / LOBBY PLAN</a><a class="primary" href="/drawings/r73-a2-22f-plan.svg" target="_blank">A2\u9152\u5E97\u5E73\u9762 / HOTEL PLANS</a><a class="primary" href="/drawings/r73-a2-23f-plan.svg" target="_blank">A2 23F\u5957\u623F\u5E73\u9762 / SUITES PLAN</a><a class="primary" href="/drawings/r72-hotel-cafe-bridge.svg" target="_blank">24F\u5496\u5561\u8FDE\u5ECA\u5E73\u9762 / CAFE PLAN</a>'),document.querySelector("#viewControls").append(n),window.HAIXU_HOTEL_R72={focus:a=>{i.value=a,i.dispatchEvent(new Event("change"))},spaces:s}}function za({api:r,select:e}){let t=S=>document.querySelector(S),n=t(".side.left"),i=t("#floorSearch");t("#nav").hidden=!0,t("#jumpFloor").hidden=!0,t(".nav-tabs").hidden=!0,t("#navCount").hidden=!0,t("#emptyNav").hidden=!0,n.querySelector("h2").textContent="\u53CC\u5854\u5BFC\u822A",i.placeholder="\u641C\u7D22\u697C\u5C42\u3001\u7A7A\u95F4\u6216\u4E13\u9879\u2026";let s=document.createElement("div");s.className="campus-tabs",s.setAttribute("role","tablist");let o=[["overview","\u603B\u89C8"],["a1","A1"],["a2","A2"],["links","\u8FDE\u63A5"],["special","\u4E13\u9879"]];s.innerHTML=o.map(([S,C])=>`<button role="tab" data-campus-tab="${S}" aria-selected="${S==="overview"}">${C}</button>`).join(""),i.after(s);let a=document.createElement("p");a.className="campus-summary";let l=document.createElement("div");l.id="campusNav",s.after(a,l);let c=document.createElement("div");c.hidden=!0,c.innerHTML='<button id="r7-whole"></button><button id="r7-a2"></button><button id="r7-core"></button><button id="r7-basement"></button><select id="r7-floor"><option value=""></option>'+r.VIEWS.filter(S=>/^a2f\d+$/.test(S.id)).map(S=>`<option value="${S.id.slice(3)}">${S.id.slice(3)}</option>`).join("")+'</select><select id="r7-link"><option value=""></option>'+[13,22,23,24,25].map(S=>`<option>${S}</option>`).join("")+"</select>",n.append(c);let u=t("#groundAControls");u&&t("#viewControls").append(u);let d="overview",h=new Set(["store","cafe","r6local","r6podium","r5ground","p0overview"]),f=S=>["whole","a1whole","a2whole","campus","section","floorcut","lifts"].includes(S)?"overview":S==="underground"||S.startsWith("link")||S==="a2core"?"links":S.startsWith("a2f")||/^a2b[12]$/.test(S)?"a2":h.has(S)||S.startsWith("special-file-")?"special":"a1",p=S=>["b2","a2b2"].includes(S)?-2:["b1","a2b1"].includes(S)?-1:S==="ground"?1:S==="roof"?26:S==="office"?12:S==="hotel"?22:S==="bar"?25:Number(S.match(/(?:rental|a2f|link)(\d+)/)?.[1]||S.match(/(\d+)$/)?.[1]||0),m=[{id:"whole",cn:"\u53CC\u5854\u6574\u680B\u603B\u89C8",en:"A1 + A2 / CAMPUS"},{id:"a1whole",cn:"A1 \u6D77\u5E8F\u539F\u5854",en:"100m / 25 FLOORS"},{id:"a2whole",cn:"A2 \u672A\u6765\u6298\u5E06",en:"120m / 30 FLOORS"},{id:"campus",cn:"\u9996\u5C42\u4E0E\u5BA4\u5916\u666F\u89C2",en:"GROUND / LANDSCAPE"},{id:"section",cn:"\u53CC\u5854\u5206\u5C42\u5256\u9762",en:"EXPLODED VIEW"},{id:"floorcut",cn:"\u6309\u697C\u5C42\u5256\u5207",en:"FLOOR SECTION"},{id:"lifts",cn:"\u7535\u68AF\u4E0E\u6743\u9650",en:"LIFT STRATEGY"}],g=(window.CAMPUS_SPECIAL||[]).map((S,C)=>({...S,id:"special-file-"+C,en:"INDEPENDENT SPECIALIST VIEWER"}));function v(){return[...m,...g,...r.VIEWS.filter(S=>!m.some(C=>C.id===S.id)),{id:"underground",cn:"\u53CC\u5854B1/B2\u505C\u8F66\u573A",en:"204 BAYS / CONNECTED"}].filter((S,C,F)=>F.findIndex(M=>M.id===S.id)===C)}let w=S=>S.startsWith("special-file-")?"\u2197":/^a2b[12]$/.test(S)?"A2 \xB7 B"+S.slice(-1):S.startsWith("a2f")?"A2 \xB7 "+p(S)+"F":S.startsWith("link")?p(S)+"F":S==="b1"?"B1":S==="b2"?"B2":p(S)?p(S)===26?"RF":p(S)+"F":{whole:"\u53CC\u5854",a1whole:"A1",a2whole:"A2",campus:"1F",a2core:"CORE",underground:"B1/2",section:"\u5256\u9762",floorcut:"\u5256\u5207",lifts:"\u7535\u68AF"}[S]||"\u4E13\u9879";function E(){let S=i.value.trim().toLowerCase(),C=v().filter(F=>(S||f(F.id)===d)&&(!S||(F.cn+" "+F.en+" "+w(F.id)).toLowerCase().includes(S)));if(!S&&["a1","a2","links"].includes(d)&&C.sort((F,M)=>p(F.id)-p(M.id)),a.textContent=S?`${C.length} \u4E2A\u7ED3\u679C \xB7 \u8DE8\u5854\u641C\u7D22`:{overview:"\u4ECE\u6574\u4F53\u3001\u5854\u697C\u5230\u9996\u5C42\u666F\u89C2",a1:"A1 \xB7 \u5730\u4E0B2\u5C42 / \u5730\u4E0A25\u5C42",a2:window.R828_DATA||window.R827_DATA?"A2 \xB7 \u5546\u4E1A\u9910\u996E / \u96C6\u56E2\u603B\u90E8 / \u9AD8\u7BA1 / \u9152\u5E97":"A2 \xB7 \u745E\u5E78 / \u9152\u5E97 / \u9876\u7EA7\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",links:"13F\u53CA22\u201425F \xB7 \u6838\u5FC3\u7B52 / \u53CC\u5854\u505C\u8F66\u573A",special:g.length+"\u4E2A\u72EC\u7ACB\u4E13\u9879\u67E5\u770B\u5668\u53CA\u5C40\u90E8\u89C6\u56FE"}[d],l.replaceChildren(),!C.length){let F=document.createElement("p");F.className="campus-summary",F.textContent="\u6CA1\u6709\u627E\u5230\u5339\u914D\u9879",l.append(F)}for(let F of C){let M=document.createElement("button");M.className="campus-view",M.dataset.campusView=F.id,M.classList.toggle("active",r.state.view===F.id),M.setAttribute("aria-current",r.state.view===F.id?"page":"false");let b=document.createElement("span");b.className="campus-number",b.textContent=w(F.id);let I=document.createElement("span");I.className="campus-name";let A=document.createElement("strong");A.textContent=F.cn;let P=document.createElement("small");P.textContent=F.en,I.append(A,P),M.append(b,I),F.url&&(M.dataset.specialUrl=F.url),M.onclick=()=>{if(F.url){window.open(F.url,"_blank","noopener");return}F.id==="underground"?t("#r7-basement").click():e(F.id),document.body.classList.remove("drawer-open"),t("#mobileFloors").setAttribute("aria-expanded","false")},l.append(M)}s.querySelectorAll("button").forEach(F=>F.setAttribute("aria-selected",String(F.dataset.campusTab===d)))}s.querySelectorAll("button").forEach(S=>S.onclick=()=>{d=S.dataset.campusTab,i.value="",E()}),i.oninput=E,i.onkeydown=S=>{S.key==="Enter"&&l.querySelector("button")?.click()};let _=document.createElement("span");_.id="campusBreadcrumb",t(".badge").prepend(_);function T(){let S=r.state.view;u&&(u.hidden=!["ground","r6local"].includes(S)),d=f(S),i.value="",_.textContent=S.startsWith("a2")?"A2 / \u9759\u6F9C\u9152\u5E97\u4E0E\u672A\u6765\u6298\u5E06":S.startsWith("link")?"A1 \u21C4 A2 / \u8FDE\u63A5\u5C42":d==="a1"?"A1 / \u6D77\u5E8F\u539F\u5854":S==="campus"?"\u53CC\u5854 / \u9996\u5C42\u666F\u89C2":S==="whole"?"\u53CC\u5854 / \u5EFA\u7B51\u603B\u89C8":"\u6D77\u5E8F / "+(d==="special"?"\u4E13\u9879\u67E5\u770B":"\u5EFA\u7B51\u7814\u7A76"),E();let C=t("#campusPlanLink");C&&(C.hidden=!["whole","campus"].includes(S))}new MutationObserver(T).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),t("#homeView").onclick=()=>{e("whole"),T(),document.body.classList.remove("drawer-open")},t("#resetView").addEventListener("click",()=>window.HAIXU_R7?.refit("persp"));let D=document.createElement("a");return D.id="campusPlanLink",D.className="primary",D.href="/drawings/campus-ground-r71.svg",D.target="_blank",D.textContent="\u9996\u5C42\u53CC\u5854\u666F\u89C2\u5E73\u9762 / SITE PLAN",t("#viewDetails").append(D),T(),{render:E,sync:T}}var Va=`.campus-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;background:#edf2ef;border-radius:9px;padding:4px;margin:12px 0 8px}
.campus-tabs button{min-width:0;border:0;border-radius:6px;padding:9px 1px;font-size:12px;background:transparent;color:#5b746e}
.campus-tabs button[aria-selected=true]{background:#255750;color:#fff;box-shadow:0 2px 6px #244b4026}
.campus-summary{font-size:11px;color:#6b807a;line-height:1.6;margin:8px 0 12px}
#campusNav{display:flex;flex-direction:column;gap:5px}
.campus-view{display:flex;width:100%;align-items:center;gap:9px;padding:10px 8px;border:1px solid transparent;border-radius:8px;background:transparent;text-align:left;color:#2c504c;min-height:58px}
.campus-view:hover{background:#eaf1ed;border-color:#d2dfd7}.campus-view.active{background:#255750;color:white}
.campus-number{display:flex;justify-content:center;align-items:center;flex:0 0 46px;min-height:34px;border-radius:7px;background:#e4ede7;font-size:11px;font-weight:650}
.campus-view.active .campus-number{background:#ffffff1c}.campus-name{display:block;min-width:0}.campus-name strong{font-size:12px;font-weight:550;display:block;line-height:1.6}.campus-name small{display:block;font-size:9px;line-height:1.5;letter-spacing:.5px;opacity:.66;margin-top:2px}
#campusBreadcrumb{display:block;font-size:10px;letter-spacing:1px;color:#66847b;margin-bottom:7px}.badge{max-width:min(430px,70%)}
#r7-controls{margin-bottom:16px;padding:12px;border:1px solid #d5e1d9;border-radius:8px;background:#f0f5ef}
#r7-controls h3{font-size:12px;margin:0 0 10px}#r7-controls label{font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0}#r7-controls select{max-width:150px;padding:6px;font-size:12px}
#campusPlanLink{display:block;margin-top:16px;text-align:center;font-size:12px;padding:10px;background:#eaf1ed;border:1px solid #d5e1d9;border-radius:6px;color:#255750;text-decoration:none}
[hidden]{display:none!important}
#viewControls:has(#r7-controls:not([hidden]))>.check:not(:has(#labels)):not(:has(#rotate)){display:none}
@media(max-width:980px){.campus-view{min-height:52px}.badge{max-width:72%;padding:12px}#campusBreadcrumb{font-size:9px}.campus-tabs button{padding:11px 0}}
`;(async()=>{for(;!window.HAI_XU_MASTER||document.body.dataset.ready!=="true"||document.querySelector("#panelToggle").disabled;)await new Promise(y=>setTimeout(y,150));let r=window.HAI_XU_MASTER,{models:e,state:t,VIEWS:n,LABELS:i,camera:s,controls:o}=r,a=window.R7_DATA,l=e.whole.parent,c=y=>document.querySelector(y),u=(y,R,N)=>({cn:y,en:R,at:new x(...N)});function d(y,R,N,K,Z,Q=[],oe="\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u632F\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"){e[y]=K,K.visible=!1,l.add(K),n.push({id:y,group:"R7 \u53CC\u5854",cn:R,en:N,sub:"A1\u4FDD\u7559 / A2 120m\u672A\u6765\u6298\u5E06 / \u5EFA\u7B51\u5916\u5F62\u53CA\u6838\u5FC3\u7B52\u9636\u6BB5",desc:"\u672C\u8F6E\u4EC5\u6DF1\u5316A2\u5EFA\u7B51\u5916\u5F62\u3001\u697C\u677F\u3001\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u53CC\u697C\u68AF\u53CA\u8FDE\u63A5\u4F53\u3002A2\u5BA4\u5185\u4E0E\u529E\u516C\u5E03\u5C40\u6682\u4E0D\u8BBE\u8BA1\u3002",stats:Z,legend:[["#56737a","\u516C\u5171\u53CA\u529E\u516C"],["#9cbdbb","\u4F4E\u53CD\u5C04\u73BB\u7483"],["#aa9771","\u8FDE\u63A5\u7A7A\u95F4"]],note:oe}),i[y]=Q}let h=new j;h.name="A2_120m_VIEW",h.userData.r7Twin=!0;for(let y of a.plans){let R=e.whole.getObjectByName("A2_"+String(y.floor).padStart(2,"0")+"F");if(!R)throw Error("A2 floor missing "+y.floor);h.add(R.clone(!0)),d("a2f"+y.floor,"A2 "+y.floor+"F "+y.name[0],y.name[1],R.clone(!0),[["\u6BDB\u9762\u79EF",y.area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5E03\u5C40","\u6682\u4E0D\u8BBE\u8BA1"],["\u6807\u9AD8","+"+y.elevation.toFixed(2)+"m"]],y.labels.map(N=>u(N.cn,N.en,N.at)))}let f;e.whole.getObjectByName("A2_13F").traverse(y=>{y.userData.a2CoreRoot&&(f=y)});let p=f,m=new j;m.userData.r7Twin=!0,m.userData.tower="A2";let g=f.clone(!0);g.position.y=47.7,m.add(g);let v=new Ye([[56,-8],[72,-8],[72,8],[56,8]].map(y=>new B(...y)));for(let y of a.plans[12].coreLayout.slabOpenings)v.holes.push(new Rt([[y[0],y[1]],[y[0],y[3]],[y[2],y[3]],[y[2],y[1]]].map(R=>new B(...R))));let w=new In(v,{depth:.18,bevelEnabled:!1,curveSegments:1});w.rotateX(Math.PI/2);let E=new ge(w,new Re({color:"#c7c6b9",roughness:.72}));E.name="A2 core floor with aligned shaft openings",E.position.y=47.7,E.userData.category="slabs",m.add(E),d("a2core","A2 \u4E94\u68AF\u6838\u5FC3\u7B52","A2 / FIVE LIFT CORE",m,[["\u6838\u5FC3\u7B52","16m \xD7 16m"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"],["\u5019\u68AF\u5385\u51C0\u6DF1","3.05m"]],a.plans[12].labels.map(y=>u(y.cn,y.en,y.at)),"A1\u6D77\u7EFF\u77F3\u6750\u3001\u9999\u69DF\u91D1\u5C5E\u53CA\u6696\u7070\u98CE\u683C\u3002\u8FD0\u529B\u3001\u9876\u5C42\u673A\u623F\u3001\u524D\u5BA4\u3001\u6392\u70DF\u548C\u7ED3\u6784\u6761\u4EF6\u5747\u5F85\u4E13\u9879\u590D\u6838\u3002");let _=e.whole.getObjectByName("A2_120m_FACETED_CROWN");_&&h.add(_.clone(!0));let T=e.whole.getObjectByName("A2_FUTURE_FACADE_RIBBONS");T&&h.add(T.clone(!0)),d("a2whole","A2 \u672A\u6765\u6298\u5E06\u5854","FUTURE SAIL / A2",h,[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u6BDB\u9762\u79EF","42,276.69\u33A1"],["\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"]],[u("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL 120",[64,84,0])]);let D={13:"rental13",22:"hotel",23:"hotel23",24:"hotel24",25:"bar"};for(let y of a.links){let R=new j;R.name="R7_CONNECTED_"+y.floor,R.userData.r7Composite=!0;let N=e[D[y.floor]].clone(!0);N.visible=!0;let K=e.whole.getObjectByName({13:"Rental_13F",22:"22F_STILLWAVE__\u9759\u6F9C",23:"HAIXU_HOTEL_23F_REPAIRED",24:"HAIXU_HOTEL_24F_REPAIRED",25:"25F_TIDE_100__\u6F6E\u5E8F"}[y.floor]);if(!K)throw Error("A1 reference floor absent "+y.floor);K.updateWorldMatrix(!0,!0),N.updateMatrixWorld(!0);let Z=new ce().setFromObject(K).min.y,Q=Z-new ce().setFromObject(N).min.y;N.position.y+=Q,N.userData.r7FloorAlignment={referenceY:Z,shift:Q},R.add(N),R.add(e.whole.getObjectByName("A2_"+String(y.floor).padStart(2,"0")+"F").clone(!0));let oe=e.whole.getObjectByName("LINK_"+y.floor+"F");R.add(oe.clone(!0)),d("link"+y.floor,y.floor+"F \u53CC\u5854\u8FDE\u7EED\u8FDE\u63A5","TWIN CONNECTED FLOOR",R,[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u8FDE\u7EED\u901A\u9053","2.4m"],["\u8FDE\u63A5\u6807\u9AD8","+"+y.elevation.toFixed(2)+"m"]],[u("A1 \u63A5\u5165\u524D\u5385","A1 ARRIVAL",[13,y.elevation+1.4,y.floor===13?4:-5]),u("\u53CC\u5854\u8FDE\u63A5","TWIN CONNECTION",[31,y.elevation+1.4,y.floor===13?4:-5]),u("A2 \u516C\u5171\u73AF\u5ECA","A2 PUBLIC RING",[55,y.elevation+1.4,y.floor===13?4:-5])],y.floor===13?"\u4E3B\u7BA1\u529E\u516C\u5BA4\u79FB\u5165\u539F\u4EA4\u4ED8\u533A\uFF1B\u4EA4\u4ED8\u533A\u6539\u4E3A\u4E24\u4E2A\u534F\u4F5C\u5DE5\u4F4D\u300230m\u8DE8\u8D8A\u652F\u627F\u3001\u53D8\u5F62\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002":"23F\u7ECF\u516C\u5171\u7BA1\u5BB6\u6C99\u9F99\u63A5\u5165\uFF0C8\u95F4\u9152\u5E97\u5957\u623F\u4FDD\u7559\uFF1B25F\u5427\u53F0\u7F29\u77ED\u5E76\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\u3002\u56DB\u5C42\u8FDE\u63A5\u4F53\u652F\u627F\u3001\u58F0\u632F\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002")}let S=n.find(y=>y.id==="whole");Object.assign(S,{cn:"R7 \u53CC\u5854\u6574\u680B\u603B\u89C8",en:"HAIXU TWIN FUTURE SAIL",sub:"A1 100m\u4FDD\u7559 \xB7 A2 120m / 30\u5C42 \xB7 13F\u53CA22\u201425F\u8FDE\u63A5",desc:"A2\u4EE5\u672A\u6765\u6298\u5E06\u4F53\u91CF\u3001\u91D1\u5C5E\u808B\u7EBF\u53CA\u9000\u53F0\u51A0\u90E8\u5F62\u6210\u8F83\u9AD8\u4E3B\u5854\u3002\u4FDD\u7559A1\u3001\u88D9\u697C\u53CA\u4E0A\u90E8\u8BBE\u8BA1\uFF0C\u5730\u4E0B\u505C\u8F66\u573A\u6CBF\u7528A1\u7EC4\u4EF6\u5EF6\u4F38\u81F3A2\u3002",stats:[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u8FDE\u63A5\u5C42","13F / 22\u201425F"]],note:"\u672C\u8F6E\u4E3A\u5EFA\u7B51\u5916\u5F62\u5DE5\u4F5C\u7248\u672C\uFF1BA2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002\u9AD8\u7A7A\u8FDE\u63A5\u652F\u627F\u3001\u72EC\u7ACB\u57FA\u7840\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u987B\u4E13\u9879\u8BBE\u8BA1\uFF1B\u5730\u4E0B\u505C\u8F66\u573A\u5EF6\u4F38\u81F3A2\uFF0C\u7ED3\u6784\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),Object.assign(S,{cn:"\u6D77\u5E8F\u53CC\u5854\u6574\u680B\u603B\u89C8",sub:"A1\u6D77\u5E8F\u539F\u5854 \xB7 A2\u672A\u6765\u6298\u5E06 \xB7 \u9996\u5C42\u516C\u5171\u666F\u89C2",desc:"\u4ECE\u53CC\u5854\u603B\u89C8\u8FDB\u5165A1\u3001A2\u3001\u8FDE\u63A5\u5C42\u6216\u9996\u5C42\u666F\u89C2\u3002\u539F\u5854\u5404\u5C42\u8BBE\u8BA1\u4FDD\u7559\uFF0CA2\u5BA4\u5185\u6682\u672A\u8BBE\u8BA1\u3002"}),i.whole=[u("A1 \u6D77\u5E8F","HAI XU / 100m",[0,103,0]),u("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL / 120m",[64,123,0])],i.rental13=(i.rental13||[]).filter(y=>y.at.x<10).concat([u("\u4E3B\u7BA1\u529E\u516C\u5BA4","DIRECTOR OFFICE",[13,49.2,-6]),u("\u4EA4\u4ED8\u534F\u4F5C","DELIVERY / 2 DESKS",[13,49.2,0]),u("\u53CC\u5854\u63A5\u5165","TWIN ARRIVAL",[13,49.2,7])]);let C=n.find(y=>y.id==="bar");C.stats=[["A1\u9152\u5427\u4FDD\u7559\u5EA7\u4F4D","49\u5E2D"],["\u8FDE\u63A5\u901A\u9053","2.4m"],["\u821E\u6C60\u53CA\u536B\u751F\u95F4","\u4FDD\u7559"]],C.note="\u4E3B\u5427\u53F0\u7F29\u77ED\u81F3\u8FDE\u63A5\u901A\u9053\u5357\u4FA7\uFF0C\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\uFF1B\u8FDE\u63A5\u9152\u5ECA\u5EA7\u4F4D\u4E0D\u4F5C\u4E3A\u6574\u5C42\u6838\u5B9A\u5BB9\u91CF\u3002";let F=new j;F.name="A1_ISOLATED_TOWER",F.userData.r7Twin=!0;for(let y of e.whole.children)y.userData.tower==="A2"||y.name.startsWith("A2_")||y.name.startsWith("LINK_")||y.userData.campusLandscape||F.add(y.clone(!0));d("a1whole","A1 \u6D77\u5E8F\u539F\u5854","A1 / 100m",F,[["\u6700\u9AD8\u70B9","100m"],["\u5730\u4E0A\u697C\u5C42","25\u5C42"],["\u73B0\u6709\u8BBE\u8BA1","\u4FDD\u7559"]],[u("A1 \u6D77\u5E8F","HAI XU",[0,103,0])]);let M=new j;M.name="GROUND_CAMPUS_OVERVIEW",M.userData.r7Composite=!0;let b=e.ground.clone(!0);b.visible=!0,M.add(b),M.add(e.whole.getObjectByName("A2_01F").clone(!0));for(let y of["Illustrative_site__not_surveyed","HAIXU_CAMPUS_LANDSCAPE_R71"]){let R=e.whole.getObjectByName(y);if(!R)throw Error("Outdoor group missing "+y);M.add(R.clone(!0))}d("campus","\u9996\u5C42\u53CC\u5854\u4E0E\u5BA4\u5916\u666F\u89C2","GROUND / CAMPUS LANDSCAPE",M,[["\u6811\u6728","\u539F4\u68F5 + \u65B015\u68F5"],["\u56ED\u533A\u5EA7\u6905","\u65B0\u589E6\u7EC4"],["\u4E3B\u8981\u6B65\u9053","3.5\u20144m"]],[u("A1 \u9996\u5C42","A1 GROUND",[0,4,16]),u("\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5","NORTH PEDESTRIAN LINK",[31,1.2,-29]),u("A2 \u72EC\u7ACB\u5165\u53E3","A2 ENTRY",[64,2.8,23])],"\u6B65\u9053\u7ED5\u5F00\u73B0\u6709\u5761\u9053\u53CA\u8F66\u9053\uFF1B\u573A\u5730\u7EA2\u7EBF\u3001\u6D88\u9632\u8F66\u9053\u3001\u79CD\u690D\u8377\u8F7D\u548C\u6392\u6C34\u5F85\u4E13\u9879\u786E\u8BA4\u3002A2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002"),n.find(y=>y.id==="campus").sub="\u4FDD\u7559\u539F\u9996\u5C42 \xB7 \u5317\u4FA7\u6B65\u9053\u8FDE\u63A5 \xB7 \u666F\u89C2\u5EF6\u4F38\u81F3A2",n.find(y=>y.id==="campus").legend=[["#42694c","\u7EFF\u5316\u4E0E\u82B1\u6C60"],["#cacabd","\u6B65\u9053\u4E0E\u4F11\u606F"],["#b78c62","\u4FDD\u7559\u8F66\u8F86\u901A\u9053"]],n.find(y=>y.id==="a1whole").sub="100m / 25F \xB7 \u539F\u5854\u4E0E\u65E2\u6709\u88D9\u697C",n.find(y=>y.id==="campus").desc="\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5\u4E24\u5854\uFF1B\u6811\u6728\u3001\u82B1\u6C60\u4E0E\u516C\u5171\u5EA7\u6905\u5EF6\u4F38\u81F3A2\u3002\u8F66\u5E93\u5761\u9053\u53CA\u8F66\u9053\u4FDD\u6301\u7545\u901A\u3002",n.find(y=>y.id==="a1whole").desc="\u539F\u6D77\u5E8F\u5854\u697C\u53CA\u65E2\u6709\u88D9\u697C\uFF0C100\u7C73\u300125\u5C42\uFF1B\u5404\u5C42\u529F\u80FD\u4E0E\u5BB6\u5177\u4FDD\u7559\u3002";let I=window.A2_PARKING_PLAN;for(let[y,R]of[["b1","B1"],["b2","B2"]]){let N=e.whole.getObjectByName("A2_"+R),K=N.clone(!0);K.visible=!0,h.add(N.clone(!0)),d("a2"+y,"A2 "+R+" \u505C\u8F66\u573A","A2 BASEMENT PARKING",K,[["\u8F66\u4F4D","44\u4F4D"],["\u6838\u5FC3\u7B52","\u4E94\u68AF / \u53CC\u697C\u68AF"],["\u697C\u9762\u6807\u9AD8",R==="B1"?"-4.20m":"-7.80m"]],[u("A2 \u505C\u8F66\u573A","A2 / 44 BAYS",[64,(R==="B1"?-4.2:-7.8)+1.6,0])]);let Z=e[y].getObjectByName("A2_"+R);Z||(Z=N.clone(!0),e[y].add(Z)),Z.visible=!0;let Q=e[y].getObjectByName("A2_"+(R==="B1"?"B2":"B1"));Q&&(Q.visible=!1),e[y].updateMatrixWorld(!0);let oe=e[y].getObjectByName("Parking_bay_"+R+"-001"),Be=Z.getObjectByName("Parking_bay_A2-"+R+"-001");if(!oe||!Be)throw Error("Parking alignment reference missing");let Me=new ce().setFromObject(oe).min.y-new ce().setFromObject(Be).min.y;Z.position.y+=Me;let ve=n.find(U=>U.id===y);Object.assign(ve,{cn:"\u53CC\u5854 "+R+" \u505C\u8F66\u573A",en:"A1 + A2 BASEMENT PARKING",sub:"A1 58\u4F4D\u4FDD\u7559 \xB7 A2 44\u4F4D\u65B0\u589E \xB7 \u5317\u4FA77m\u8FDE\u63A5",stats:[["A1 / A2\u8F66\u4F4D","58 / 44"],["\u672C\u5C42\u5408\u8BA1","102\u4F4D"],["A2\u897F\u4FA7\u8F66\u9053","3.6m / \u5355\u5411"]],note:"\u5171\u7528\u65E2\u6709R01/R12\u5761\u9053\u3001\u6536\u8D39\u6746\u4E0E\u673A\u5668\uFF1BA2\u6309\u539F\u5854\u98CE\u683C\u590D\u5236\uFF0C\u907F\u8BA9\u5761\u905314\u4F4D\u3002\u65B0\u589E\u57FA\u7840\u3001\u56F4\u62A4\u3001\u5206\u9694\u3001\u6392\u70DF\u53CA\u6392\u6C34\u5F85\u4E13\u9879\u590D\u6838\u3002"})}Ba({api:r,label:u}),Na({api:r,label:u}),Fa({api:r,label:u}),Da({api:r,label:u}),Ca({api:r,label:u}),Ta({api:r,label:u}),Aa({api:r,label:u}),Ma({api:r,label:u}),va({api:r,label:u}),xa({api:r,label:u}),ha({api:r,label:u}),pa({api:r,label:u}),ua({api:r,label:u}),Gi({api:r,label:u}),aa({api:r,label:u}),Wo({api:r,label:u}),Uo({api:r,label:u}),So({api:r,label:u}),Ro({api:r,label:u}),S.note=window.R8213_DATA?"R8.2.13\uFF1B\u4EC5A2 20F\u79D1\u6280\u827A\u672F\u9648\u8BBE\uFF1BR8.2.12\u529E\u516C\u914D\u5957\u548C\u516C\u5171\u536B\u751F\u95F4\u4FDD\u7559\uFF1B22\u201424F\u672A\u8986\u76D6\u3002\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002":window.R8212_DATA?"R8.2.12\uFF1B\u4EC5A2 20F\u9AD8\u7BA1\u529E\u516C\u5BA4\u4F18\u5316\uFF0C\u5176\u4ED6\u697C\u5C42\u548C\u516C\u5171\u536B\u751F\u95F4\u4FDD\u7559\u3002\u5F85\u5EFA\u7B51/\u5BA4\u5185/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002":window.R8211_DATA?"R8.2.11\uFF1BA2\u516C\u5171\u536B\u751F\u95F4\u6982\u5FF5\u8865\u5EFA\uFF1B22\u201424F\u672A\u8986\u76D6\u3002\u5F85\u5EFA\u7B51/\u7ED9\u6392\u6C34/\u673A\u7535/\u65E0\u969C\u788D\u4E13\u4E1A\u786E\u8BA4\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002":window.R828_DATA?"R8.2.8\uFF1B\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316\u3002SV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002":window.R827_DATA?"R8.2.7\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\u3002\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002":window.R826_DATA?"R8.2.6 P0\u6982\u5FF5\u5B9E\u65BD\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\uFF1BA2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002":window.R824_DATA?"R8.2.4\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\uFF0C\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R823_DATA?"R8.2.3\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\u3002\u5DE5\u7A0B\u53CA\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R822_DATA?"R8.2.2\uFF1A\u90E8\u95E8\u7A7A\u95F4\u3001\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u4E0E\u4E13\u6CE8\u914D\u5957\u4F18\u5316\uFF1B\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R821_DATA?"R8.2.1\uFF1A\u9152\u5E97\u88C5\u4FEE\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u793C\u5BBE\u5B8C\u5584\uFF1B\u5DE5\u7A0B\u53CA\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R82_DATA?"R8.2\uFF1A\u9910\u5385\u6D01\u6C61\u4E0E\u603B\u90E8\u58F0\u5B66\u6982\u5FF5\u4F18\u5316\uFF1B\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u670D\u52A1\u68AF\u5F85\u4E13\u4E1A\u590D\u6838\u3002":"R8.1\uFF1AA2\u5168\u7403\u603B\u90E8\u3001\u5185\u90E8\u9910\u5385\u4E0E\u9AD8\u7AEF\u9152\u5E97\uFF1BA1\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u5206\u90E8\u3002\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",S.desc+=" B1/B2\u4E0EA2\u8D2F\u901A\uFF0C\u5408\u8BA1204\u4E2A\u6982\u5FF5\u8F66\u4F4D\u3002";let A=document.createElement("style");A.textContent=Va,document.head.append(A),za({api:r,select:V});let P=document.createElement("div");P.id="r7-controls",P.innerHTML='<h3>\u53CC\u5854\u56FE\u5C42 / DISPLAY</h3><label>\u9694\u5899\u4E0E\u95E8\u6D1E<input data-r7="walls" type="checkbox" checked></label><label>\u5BA4\u5185\u5BB6\u5177<input data-r7="furniture" type="checkbox" checked></label><label>\u5916\u56F4\u73BB\u7483<input data-r7="glass" type="checkbox" checked></label><label>A2\u697C\u677F\u4E0E\u8FDE\u63A5\u5C4B\u76D6<input data-r7="slabs" type="checkbox" checked></label><label>A2\u6838\u5FC3\u7B52\u3001\u4E94\u68AF\u53CA\u53CC\u697C\u68AF<input data-r7="core" type="checkbox" checked></label><label>\u5929\u82B1<input data-r7="ceiling" type="checkbox"></label>'+(window.R828_DATA?'<label>\u706F\u5177\u4E0E\u5DE5\u4F5C\u7167\u660E<input data-r7="lighting" type="checkbox" checked></label>':"")+'<label>\u7535\u623F\u4E0E\u7AD6\u4E95\u9884\u7559<input data-r7="mep" type="checkbox" checked></label><label>\u516C\u5171\u6D41\u7EBF<input data-r7="routes" type="checkbox"></label><label>\u5BA4\u5916\u666F\u89C2<input data-r7="landscape" type="checkbox" checked></label><label>\u95E8\u6247\u5F00\u542F<input id="r7-doors" type="checkbox" checked></label><label>\u65E5\u95F4 / \u591C\u95F4<select id="r7-light"><option value="day">\u65E5\u95F4</option><option value="sunset">\u65E5\u843D</option><option value="night">\u591C\u95F4</option></select></label><label>A2\u697C\u5C42\u5256\u5207<select id="r7-cut">'+a.plans.map(y=>`<option value="${y.floor}">\u5256\u5207\u81F3${y.floor}F</option>`).join("")+'</select></label><p style="font-size:10px">\u8FDE\u63A5\u7ED3\u6784\u53CA\u5730\u4E0B\u63A5\u53E3\uFF1AUNRESOLVED\u3002\u95E8\u7981\u4E0E\u5F00\u95E8\u4EC5\u4E3A\u7A7A\u95F4\u6F14\u793A\u3002</p>',c("#viewControls").prepend(P);let k=!0;t.slabs=!0,t.mep=!0,t.coreCeiling=!1,t.landscape=!0;function O(y){let R=y;for(;R;){if(R.userData.ceiling)return"ceiling";if(R.userData.facadeGlass||R.userData.exteriorGlazing)return"glass";if(R.userData.category)return R.userData.category;if(["glass","walls","furniture","ceiling"].includes(R.name))return R.name;R=R.parent}return null}function z(){if(["b1","b2","a2b1","a2b2","underground"].includes(t.view)){let y=c("#detail");y.href="/special/\u6D77\u5E8F_R7.4_\u53CC\u5854\u505C\u8F66\u573A_\u4E13\u9879\u67E5\u770B\u5668.html",y.hidden=!1,y.style.display="",y.textContent="\u6253\u5F00\u53CC\u5854\u505C\u8F66\u573A\u4E13\u9879\u67E5\u770B\u5668"}for(let y of["b1","b2"]){let R=e[y],N=y.toUpperCase();for(let K of R.children)if(K.isMesh&&K.userData.r68SlabOriginalNode!==void 0){let Z=new ce().setFromObject(K).getCenter(new x).y<-6?"B2":"B1";K.visible=Z===N}}for(let y of window.R829_DATA?[e[t.view]].filter(Boolean):Object.values(e))y.traverse(R=>{let N=R,K=!1;for(;N;){if(N.userData.r7Twin||N.userData.r7Composite){K=!0;break}N=N.parent}if(!K)return;if(R.userData.campusLandscape){R.visible=t.landscape;return}let Z=O(R);if(Z==="ceiling"&&(R.visible=R.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.ceiling),Z==="lighting"&&(R.visible=window.R828_DATA?t.lighting:R.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.lighting),Z==="walls"&&(R.visible=t.walls),Z==="furniture"&&(R.visible=t.furniture),(Z==="core"||Z==="toilets")&&(R.visible=t.core),Z==="slabs"&&(R.visible=t.slabs!==!1),Z==="mep"&&(R.visible=t.mep),Z==="routes"&&(R.visible=t.routes),(Z==="risk"||Z==="clearances")&&(R.visible=!!R.userData.r826&&["p0overview","link22","link25"].includes(t.view)),Z==="glass"){R.visible=t.glass;let Be=R,Me=!1;for(;Be;){if(Be.userData.tower==="A2"){Me=!0;break}Be=Be.parent}Me&&R.isMesh&&!R.userData.r7GlassFinished&&(R.material=R.material.clone(),R.material.opacity=.42,R.material.roughness=.14,R.material.metalness=.18,"transmission"in R.material&&(R.material.transmission=.18),R.userData.r7GlassFinished=!0)}let Q=R.userData.liftDoor;Q&&Number.isFinite(Q.openX)&&Number.isFinite(Q.closedX)&&(R.position.x=k?Q.openX:Q.closedX);let oe=R.userData.door;oe&&Number.isFinite(oe.open)&&Number.isFinite(oe.closed)&&(R.rotation.y=k?oe.open:oe.closed)});document.body.dataset.r7Doors=String(k),P.querySelectorAll("[data-r7]").forEach(y=>{y.checked=!!t[y.dataset.r7]}),window.R828_DATA&&Nn({api:r})}function ee(y){y.updateWorldMatrix(!0,!0);let R=new ce;return y.traverse(N=>{if(!N.isMesh||!N.geometry)return;let K=N;for(;K;){if(!K.visible)return;K=K.parent}N.isInstancedMesh?(N.boundingBox||N.computeBoundingBox(),R.union(N.boundingBox.clone().applyMatrix4(N.matrixWorld))):(N.geometry.boundingBox||N.geometry.computeBoundingBox(),R.union(N.geometry.boundingBox.clone().applyMatrix4(N.matrixWorld)))}),R}function J(y="persp"){if(!["whole","a1whole","campus","a2whole","floorcut","underground","b1","b2"].includes(t.view)&&!t.view.startsWith("a2")&&!t.view.startsWith("link"))return;let R=e[t.view],N=ee(R);if(N.isEmpty())throw Error("Visible bounds missing for "+t.view);t.view==="floorcut"&&(N.max.y=r.horizontalCut.constant,N.min.y=-8);let K=N.getCenter(new x),Z=y==="top"?new x(0,1,.001):y==="north"?new x(0,.15,-1):y==="south"?new x(0,.15,1):new x(-.8,.48,-1);Z.normalize();let Q=new x().crossVectors(new x(0,1,0),Z).normalize(),oe=new x().crossVectors(Z,Q),Be=Math.tan(s.fov*Math.PI/360),Me=Be*s.aspect,ve=0;for(let U of[N.min.x,N.max.x])for(let G of[N.min.y,N.max.y])for(let W of[N.min.z,N.max.z]){let q=new x(U,G,W).sub(K);ve=Math.max(ve,q.dot(Z)+Math.max(Math.abs(q.dot(Q))/Me,Math.abs(q.dot(oe))/Be))}if(![...N.min.toArray(),...N.max.toArray(),ve].every(Number.isFinite))throw Error("Invalid visible camera bounds for "+t.view);s.near=Math.max(.05,ve/2e3),s.far=Math.max(700,ve*8),s.updateProjectionMatrix(),o.target.copy(K),s.position.copy(K).addScaledVector(Z,ve*1.13),s.lookAt(K),o.update(),s.updateMatrixWorld(!0)}function V(y){r.select(y),z(),P.hidden=!(y.startsWith("a2")||y.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(y)),(y.startsWith("a2")||y.startsWith("link"))&&(c("#ceilingRow").hidden=!1,c("#lightingRow").hidden=!1),J()}c("#r7-core").onclick=()=>V("a2core"),c("#r7-whole").onclick=()=>V("whole"),c("#r7-a2").onclick=()=>V("a2whole"),c("#r7-floor").onchange=y=>{y.target.value&&V("a2f"+y.target.value)},c("#r7-link").onchange=y=>{y.target.value&&V("link"+y.target.value)},c("#r7-basement").onclick=()=>{if(!e.underground){let y=e.b1.clone(!0);y.visible=!0,y.traverse(R=>{["B1","B2","A2_B1","A2_B2"].includes(R.name)&&(R.visible=!0)}),y.userData.r7Twin=!0,d("underground","\u53CC\u5854B1/B2\u7EDF\u4E00\u505C\u8F66\u573A","TWIN CONNECTED BASEMENTS",y,[["A1\u4FDD\u7559","116\u4F4D"],["A2\u65B0\u589E","88\u4F4D"],["\u5408\u8BA1","204\u4F4D"]],[],"\u5317\u4FA7\u6BCF\u5C427m\u5B9E\u9645\u697C\u677F\u8FDE\u63A5\uFF1B\u65B0\u589E\u5730\u4E0B\u7ED3\u6784\u3001\u56F4\u62A4\u3001\u9632\u6C34\u3001\u6D88\u9632\u53CA\u901A\u98CE\u4E3A\u6982\u5FF5\u9884\u7559\u3002")}V("underground")},P.querySelectorAll("[data-r7]").forEach(y=>y.onchange=()=>{t[y.dataset.r7]=y.checked,y.dataset.r7==="glass"&&(c("#glass").checked=y.checked,c("#glass").dispatchEvent(new Event("change",{bubbles:!0}))),y.dataset.r7==="ceiling"&&(t.coreCeiling=y.checked,c("#ceiling").checked=y.checked,c("#ceiling").dispatchEvent(new Event("change",{bubbles:!0})),window.R828_DATA||(t.lighting=y.checked,c("#lighting").checked=y.checked,c("#lighting").dispatchEvent(new Event("change",{bubbles:!0})))),y.dataset.r7==="lighting"&&(c("#lighting").checked=y.checked,c("#lighting").dispatchEvent(new Event("change",{bubbles:!0}))),z()}),c("#r7-doors").onchange=y=>{k=y.target.checked,z()},c("#r7-light").onchange=y=>{let R=y.target.value==="night",N=y.target.value==="sunset";l.traverse(K=>{K.isHemisphereLight&&(K.intensity=R?.55:N?.9:1.6),K.isDirectionalLight&&(K.intensity=R?.8:N?1.7:2.3)}),t.lighting=!0,z(),document.body.dataset.r7Light=y.target.value},c("#r7-cut").value="30",c("#r7-cut").onchange=y=>{r.select("floorcut");let R=a.plans.find(N=>N.floor===Number(y.target.value));r.horizontalCut.constant=R.elevation+R.height-.15,c("#cutReadout").textContent="\u53CC\u5854 / A2 "+R.floor+"F \xB7 \u5256\u5207 "+r.horizontalCut.constant.toFixed(2)+"m",document.body.dataset.cutElevation=r.horizontalCut.constant.toFixed(2),z(),J()};for(let y of["persp","top","north","south"])c("#"+y).addEventListener("click",()=>J(y));document.addEventListener("change",y=>{["glass","ceiling","lighting","labels"].includes(y.target.id)&&z()});let ie=t.view;new MutationObserver(()=>{t.view!==ie&&(ie=t.view,z(),P.hidden=!(ie.startsWith("a2")||ie.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(ie)),J())}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let L=()=>{let y=document.createTreeWalker(c("#nav"),NodeFilter.SHOW_TEXT),R;for(;R=y.nextNode();)/R6\.11\.1\s*整栋建筑/.test(R.data)&&(R.data=R.data.replace(/R6\.11\.1\s*整栋建筑/,"R7 \u53CC\u5854\u6574\u680B\u5EFA\u7B51"))};L(),new MutationObserver(L).observe(c("#nav"),{childList:!0,subtree:!0});let X=new Map;for(let y of Object.values(e))y.traverse(R=>{let N=R.userData.coreSign;if(!R.isMesh||!N)return;let K=X.get(N);if(!K){let Z=document.createElement("canvas");Z.width=768,Z.height=192;let Q=Z.getContext("2d");Q.fillStyle=/luckin|ORDER|PICKUP/i.test(N)?"#153a75":"#21453f",Q.fillRect(0,0,Z.width,Z.height),Q.fillStyle="#f5edda",Q.font=R.userData.r75Sign?"600 62px sans-serif":"500 46px sans-serif",Q.textAlign="center",Q.textBaseline="middle",Q.fillText(N,384,96,730);let oe=new Et(Z);oe.colorSpace=Ee,K=new Re({map:oe,roughness:.65,emissive:"#fff0d4",emissiveIntensity:.1,emissiveMap:oe}),X.set(N,K)}if(R.userData.r75Sign){if(R.geometry.groups.length!==6){let Q=R.geometry.clone();Q.clearGroups();for(let oe=0;oe<6;oe++)Q.addGroup(oe*6,6,oe);R.geometry=Q}let Z=new Re({color:/luckin|ORDER|PICKUP/i.test(N)?"#153a75":"#21453f",roughness:.7});R.material=[Z,Z,Z,Z,K,K]}else R.material=K});if(ka({api:r,select:V}),Oa({api:r,select:V,apply:z}),Ua({api:r,select:V,apply:z}),La({api:r,select:V,apply:z}),Ia({api:r,select:V,apply:z}),Ra({api:r,select:V,apply:z}),Ea({api:r,select:V,apply:z}),wa({api:r,select:V,apply:z}),ba({api:r,select:V,apply:z}),_a({api:r,select:V,apply:z}),fa({api:r,select:V,apply:z}),ma({api:r,select:V,apply:z}),da({api:r,select:V,apply:z}),Wi({api:r,select:V,apply:z}),la({api:r,select:V,apply:z}),window.HAIXU_R7={select:V,apply:z,models:e,data:a,refit:J},V("whole"),Xo({api:r,select:V,apply:z}),ta({api:r}),No({api:r,select:V,apply:z}),Mo({api:r,select:V,apply:z}),Co({api:r,select:V,apply:z}),vo({api:r,select:V}),window.R83_DATA){let y=mo({model:r.models.whole,scene:r.models.whole.parent});window.HAIXU_R83_FACADE=y,go({api:r,facade:y}),xo({api:r,facade:y}),_o({api:r,select:V,review:window.R83_BRIDGE_FIRE}),yo()}document.body.dataset.r7Ready="true"})().catch(r=>{document.body.dataset.r7Error=r.stack||String(r),console.error(r)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
