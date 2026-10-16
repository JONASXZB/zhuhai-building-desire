(()=>{var qn=0,gs=1,_n=2;var er=1;var tr=100;var nr=204,ir=205;var Mr=0,wr=1,Ar=2,nn=3,Er=4,Tr=5,Rr=6,Cr=7,_s=0;var Ir=300;var rr=1e3,jt=1001,sr=1002;var xs=1006;var vs=1008;var Pr=1009;var ys=1015;var bs=1023;var rn=2300,Yn=2301,Wn=2302,or=2400,ar=2401,lr=2402;var Ss=0;var Lr="",Se="srgb",cr="srgb-linear",ur="linear",Xn="srgb";var xt=7680;var hr=519;var dr=35044;var ct=2e3,$n=2001;var vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ei=Math.PI/180,fr=180/Math.PI;function Wt(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[a&255]+ye[a>>8&255]+ye[a>>16&255]+ye[a>>24&255]+"-"+ye[e&255]+ye[e>>8&255]+"-"+ye[e>>16&15|64]+ye[e>>24&255]+"-"+ye[t&63|128]+ye[t>>8&255]+"-"+ye[t>>16&255]+ye[t>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function j(a,e,t){return Math.max(e,Math.min(t,a))}function bo(a,e){return(a%e+e)%e}function Ti(a,e,t){return(1-t)*a+t*e}function qt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ee(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var C=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,s){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(s===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(h!==m||l!==f||c!==d||u!==p){let x=1-s,y=l*f+c*d+u*p+h*m,E=y>=0?1:-1,M=1-y*y;if(M>Number.EPSILON){let A=Math.sqrt(M),F=Math.atan2(A,y*E);x=Math.sin(x*F)/A,s=Math.sin(s*F)/A}let S=s*E;if(l=l*x+f*S,c=c*x+d*S,u=u*x+p*S,h=h*x+m*S,x===1-s){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let s=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=s*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-s*d,e[t+2]=c*p+u*d+s*f-l*h,e[t+3]=u*p-s*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(n/2),u=s(i/2),h=s(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+s+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>s&&n>h){let d=2*Math.sqrt(1+n-s-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(s>h){let d=2*Math.sqrt(1+s-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-s);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(j(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*s+i*c-r*l,this._y=i*u+o*l+r*s-n*c,this._z=r*u+o*c+n*l-i*s,this._w=o*u-n*s-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,s=o*e._w+n*e._x+i*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-s*s;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,s),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*i-s*n),u=2*(s*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-s*u,this.y=n+l*u+s*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=i*l-r*s,this.y=r*o-n*l,this.z=n*s-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ri.copy(this).projectOnVector(e),this.sub(Ri)}reflect(e){return this.sub(Ri.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ri=new _,qr=new et,Z=class a{constructor(e,t,n,i,r,o,s,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,s,l,c)}set(e,t,n,i,r,o,s,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=s,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=i[0],x=i[3],y=i[6],E=i[1],M=i[4],S=i[7],A=i[2],F=i[5],b=i[8];return r[0]=o*m+s*E+l*A,r[3]=o*x+s*M+l*F,r[6]=o*y+s*S+l*b,r[1]=c*m+u*E+h*A,r[4]=c*x+u*M+h*F,r[7]=c*y+u*S+h*b,r[2]=f*m+d*E+p*A,r[5]=f*x+d*M+p*F,r[8]=f*y+d*S+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*s*c-n*r*u+n*s*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=u*o-s*c,f=s*l-u*r,d=c*r-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*c-u*n)*m,e[2]=(s*n-i*o)*m,e[3]=f*m,e[4]=(u*t-i*l)*m,e[5]=(i*r-s*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,s){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*s)+o+e,-i*c,i*l,-i*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Ci.makeScale(e,t)),this}rotate(e){return this.premultiply(Ci.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ci=new Z;function Ms(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function pr(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Yr={};function mr(a){a in Yr||(Yr[a]=!0,console.warn(a))}var $r=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zr=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function So(){let a={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xn&&(i.r=je(i.r),i.g=je(i.g),i.b=je(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xn&&(i.r=zt(i.r),i.g=zt(i.g),i.b=zt(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Lr?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[cr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:$r,fromXYZ:Zr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:e,whitePoint:n,transfer:Xn,toXYZ:$r,fromXYZ:Zr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),a}var Be=So();function je(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function zt(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var It,Zn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{It===void 0&&(It=pr("canvas")),It.width=e.width,It.height=e.height;let i=It.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=It}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=je(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(je(t[n]/255)*255):t[n]=je(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mo=0,Jn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mo++}),this.uuid=Wt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,s=i.length;o<s;o++)i[o].isDataTexture?r.push(Ii(i[o].image)):r.push(Ii(i[o]))}else r=Ii(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ii(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Zn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wo=0,Pi=new _,yt=class a extends vt{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=jt,i=jt,r=xs,o=vs,s=bs,l=Pr,c=a.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=Wt(),this.name="",this.source=new Jn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new C(0,0),this.repeat=new C(1,1),this.center=new C(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pi).x}get height(){return this.source.getSize(Pi).y}get depth(){return this.source.getSize(Pi).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ir)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case jt:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case jt:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=Ir;yt.DEFAULT_ANISOTROPY=1;var Le=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],x=l[6],y=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(d+1)/2,A=(y+1)/2,F=(u+f)/4,b=(h+m)/4,T=(p+x)/4;return M>S&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=F/n,r=b/n):S>A?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=F/i,r=T/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=b/r,i=T/r),this.set(n,i,r,t),this}let E=Math.sqrt((x-p)*(x-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(x-p)/E,this.y=(h-m)/E,this.z=(f-u)/E,this.w=Math.acos((c+d+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this.w=j(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this.w=j(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var we=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ke.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ke.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ke.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,ke):ke.fromBufferAttribute(r,o),ke.applyMatrix4(e.matrixWorld),this.expandByPoint(ke);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mn.copy(n.boundingBox)),Mn.applyMatrix4(e.matrixWorld),this.union(Mn)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ke),ke.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yt),wn.subVectors(this.max,Yt),Pt.subVectors(e.a,Yt),Lt.subVectors(e.b,Yt),Dt.subVectors(e.c,Yt),nt.subVectors(Lt,Pt),it.subVectors(Dt,Lt),pt.subVectors(Pt,Dt);let t=[0,-nt.z,nt.y,0,-it.z,it.y,0,-pt.z,pt.y,nt.z,0,-nt.x,it.z,0,-it.x,pt.z,0,-pt.x,-nt.y,nt.x,0,-it.y,it.x,0,-pt.y,pt.x,0];return!Li(t,Pt,Lt,Dt,wn)||(t=[1,0,0,0,1,0,0,0,1],!Li(t,Pt,Lt,Dt,wn))?!1:(An.crossVectors(nt,it),t=[An.x,An.y,An.z],Li(t,Pt,Lt,Dt,wn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ke).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ke).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qe=[new _,new _,new _,new _,new _,new _,new _,new _],ke=new _,Mn=new we,Pt=new _,Lt=new _,Dt=new _,nt=new _,it=new _,pt=new _,Yt=new _,wn=new _,An=new _,mt=new _;function Li(a,e,t,n,i){for(let r=0,o=a.length-3;r<=o;r+=3){mt.fromArray(a,r);let s=i.x*Math.abs(mt.x)+i.y*Math.abs(mt.y)+i.z*Math.abs(mt.z),l=e.dot(mt),c=t.dot(mt),u=n.dot(mt);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var Ao=new we,$t=new _,Di=new _,Vt=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ao.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$t.subVectors(e,this.center);let t=$t.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($t,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Di.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($t.copy(e.center).add(Di)),this.expandByPoint($t.copy(e.center).sub(Di))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ye=new _,Ni=new _,En=new _,rt=new _,Ui=new _,Tn=new _,Fi=new _,Kn=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ye)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ye.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ye.copy(this.origin).addScaledVector(this.direction,t),Ye.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ni.copy(e).add(t).multiplyScalar(.5),En.copy(t).sub(e).normalize(),rt.copy(this.origin).sub(Ni);let r=e.distanceTo(t)*.5,o=-this.direction.dot(En),s=rt.dot(this.direction),l=-rt.dot(En),c=rt.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-s,f=o*s-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+o*f+2*s)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+s)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+s)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+s)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+s)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+s)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ni).addScaledVector(En,f),d}intersectSphere(e,t){Ye.subVectors(e.center,this.origin);let n=Ye.dot(this.direction),i=Ye.dot(Ye)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),s=n-o,l=n+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,s,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(s=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(s=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||s>i)||((s>n||n!==n)&&(n=s),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ye)!==null}intersectTriangle(e,t,n,i,r){Ui.subVectors(t,e),Tn.subVectors(n,e),Fi.crossVectors(Ui,Tn);let o=this.direction.dot(Fi),s;if(o>0){if(i)return null;s=1}else if(o<0)s=-1,o=-o;else return null;rt.subVectors(this.origin,e);let l=s*this.direction.dot(Tn.crossVectors(rt,Tn));if(l<0)return null;let c=s*this.direction.dot(Ui.cross(rt));if(c<0||l+c>o)return null;let u=-s*rt.dot(Fi);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class a{constructor(e,t,n,i,r,o,s,l,c,u,h,f,d,p,m,x){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,s,l,c,u,h,f,d,p,m,x)}set(e,t,n,i,r,o,s,l,c,u,h,f,d,p,m,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=r,y[5]=o,y[9]=s,y[13]=l,y[2]=c,y[6]=u,y[10]=h,y[14]=f,y[3]=d,y[7]=p,y[11]=m,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Nt.setFromMatrixColumn(e,0).length(),r=1/Nt.setFromMatrixColumn(e,1).length(),o=1/Nt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=s*u,m=s*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-m*c,t[9]=-s*l,t[2]=m-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,m=c*h;t[0]=f+m*s,t[4]=p*s-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-s,t[2]=d*s-p,t[6]=m+f*s,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,m=c*h;t[0]=f-m*s,t[4]=-o*h,t[8]=p+d*s,t[1]=d+p*s,t[5]=o*u,t[9]=m-f*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=s*u,m=s*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+m,t[1]=l*h,t[5]=m*c+f,t[9]=d*c-p,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=s*l,m=s*c;t[0]=l*u,t[4]=m-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-s*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-m*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=s*l,m=s*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+m,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=s*u,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eo,e,To)}lookAt(e,t,n){let i=this.elements;return Ie.subVectors(e,t),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),st.crossVectors(n,Ie),st.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),st.crossVectors(n,Ie)),st.normalize(),Rn.crossVectors(Ie,st),i[0]=st.x,i[4]=Rn.x,i[8]=Ie.x,i[1]=st.y,i[5]=Rn.y,i[9]=Ie.y,i[2]=st.z,i[6]=Rn.z,i[10]=Ie.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],x=n[10],y=n[14],E=n[3],M=n[7],S=n[11],A=n[15],F=i[0],b=i[4],T=i[8],P=i[12],N=i[1],k=i[5],J=i[9],Y=i[13],X=i[2],Q=i[6],ae=i[10],q=i[14],me=i[3],ie=i[7],G=i[11],re=i[15];return r[0]=o*F+s*N+l*X+c*me,r[4]=o*b+s*k+l*Q+c*ie,r[8]=o*T+s*J+l*ae+c*G,r[12]=o*P+s*Y+l*q+c*re,r[1]=u*F+h*N+f*X+d*me,r[5]=u*b+h*k+f*Q+d*ie,r[9]=u*T+h*J+f*ae+d*G,r[13]=u*P+h*Y+f*q+d*re,r[2]=p*F+m*N+x*X+y*me,r[6]=p*b+m*k+x*Q+y*ie,r[10]=p*T+m*J+x*ae+y*G,r[14]=p*P+m*Y+x*q+y*re,r[3]=E*F+M*N+S*X+A*me,r[7]=E*b+M*k+S*Q+A*ie,r[11]=E*T+M*J+S*ae+A*G,r[15]=E*P+M*Y+S*q+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],m=e[7],x=e[11],y=e[15];return p*(+r*l*h-i*c*h-r*s*f+n*c*f+i*s*d-n*l*d)+m*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+x*(+t*c*h-t*s*d-r*o*h+n*o*d+r*s*u-n*c*u)+y*(-i*s*u-t*l*h+t*s*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],m=e[13],x=e[14],y=e[15],E=h*x*c-m*f*c+m*l*d-s*x*d-h*l*y+s*f*y,M=p*f*c-u*x*c-p*l*d+o*x*d+u*l*y-o*f*y,S=u*m*c-p*h*c+p*s*d-o*m*d-u*s*y+o*h*y,A=p*h*l-u*m*l-p*s*f+o*m*f+u*s*x-o*h*x,F=t*E+n*M+i*S+r*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/F;return e[0]=E*b,e[1]=(m*f*r-h*x*r-m*i*d+n*x*d+h*i*y-n*f*y)*b,e[2]=(s*x*r-m*l*r+m*i*c-n*x*c-s*i*y+n*l*y)*b,e[3]=(h*l*r-s*f*r-h*i*c+n*f*c+s*i*d-n*l*d)*b,e[4]=M*b,e[5]=(u*x*r-p*f*r+p*i*d-t*x*d-u*i*y+t*f*y)*b,e[6]=(p*l*r-o*x*r-p*i*c+t*x*c+o*i*y-t*l*y)*b,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*b,e[8]=S*b,e[9]=(p*h*r-u*m*r-p*n*d+t*m*d+u*n*y-t*h*y)*b,e[10]=(o*m*r-p*s*r+p*n*c-t*m*c-o*n*y+t*s*y)*b,e[11]=(u*s*r-o*h*r-u*n*c+t*h*c+o*n*d-t*s*d)*b,e[12]=A*b,e[13]=(u*m*i-p*h*i+p*n*f-t*m*f-u*n*x+t*h*x)*b,e[14]=(p*s*i-o*m*i-p*n*l+t*m*l+o*n*x-t*s*x)*b,e[15]=(o*h*i-u*s*i+u*n*l-t*h*l-o*n*f+t*s*f)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,s=e.y,l=e.z,c=r*o,u=r*s;return this.set(c*o+n,c*s-i*l,c*l+i*s,0,c*s+i*l,u*s+n,u*l-i*o,0,c*l-i*s,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,u=o+o,h=s+s,f=r*c,d=r*u,p=r*h,m=o*u,x=o*h,y=s*h,E=l*c,M=l*u,S=l*h,A=n.x,F=n.y,b=n.z;return i[0]=(1-(m+y))*A,i[1]=(d+S)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(d-S)*F,i[5]=(1-(f+y))*F,i[6]=(x+E)*F,i[7]=0,i[8]=(p+M)*b,i[9]=(x-E)*b,i[10]=(1-(f+m))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Nt.set(i[0],i[1],i[2]).length(),o=Nt.set(i[4],i[5],i[6]).length(),s=Nt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ze.copy(this);let c=1/r,u=1/o,h=1/s;return ze.elements[0]*=c,ze.elements[1]*=c,ze.elements[2]*=c,ze.elements[4]*=u,ze.elements[5]*=u,ze.elements[6]*=u,ze.elements[8]*=h,ze.elements[9]*=h,ze.elements[10]*=h,t.setFromRotationMatrix(ze),n.x=r,n.y=o,n.z=s,this}makePerspective(e,t,n,i,r,o,s=ct,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(s===ct)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(s===$n)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,s=ct,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(s===ct)p=-2/(o-r),m=-(o+r)/(o-r);else if(s===$n)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nt=new _,ze=new xe,Eo=new _(0,0,0),To=new _(1,1,1),st=new _,Rn=new _,Ie=new _,Jr=new xe,Kr=new et,bt=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],s=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(j(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-j(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(j(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-j(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(j(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-j(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kr.setFromEuler(this),this.setFromQuaternion(Kr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bt.DEFAULT_ORDER="XYZ";var jn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ro=0,jr=new _,Ut=new et,$e=new xe,Cn=new _,Zt=new _,Co=new _,Io=new et,Qr=new _(1,0,0),es=new _(0,1,0),ts=new _(0,0,1),ns={type:"added"},Po={type:"removed"},Ft={type:"childadded",child:null},Oi={type:"childremoved",child:null},He=class a extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ro++}),this.uuid=Wt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new _,t=new bt,n=new et,i=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Z}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ut.setFromAxisAngle(e,t),this.quaternion.multiply(Ut),this}rotateOnWorldAxis(e,t){return Ut.setFromAxisAngle(e,t),this.quaternion.premultiply(Ut),this}rotateX(e){return this.rotateOnAxis(Qr,e)}rotateY(e){return this.rotateOnAxis(es,e)}rotateZ(e){return this.rotateOnAxis(ts,e)}translateOnAxis(e,t){return jr.copy(e).applyQuaternion(this.quaternion),this.position.add(jr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qr,e)}translateY(e){return this.translateOnAxis(es,e)}translateZ(e){return this.translateOnAxis(ts,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(Zt,Cn,this.up):$e.lookAt(Cn,Zt,this.up),this.quaternion.setFromRotationMatrix($e),i&&($e.extractRotation(i.matrixWorld),Ut.setFromRotationMatrix($e),this.quaternion.premultiply(Ut.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ns),Ft.child=e,this.dispatchEvent(Ft),Ft.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Po),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$e.multiply(e.parent.matrixWorld)),e.applyMatrix4($e),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ns),Ft.child=e,this.dispatchEvent(Ft),Ft.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,e,Co),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,Io,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(s=>({...s})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));i.material=s}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];i.animations.push(r(e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};He.DEFAULT_UP=new _(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=new _,Ze=new _,Bi=new _,Je=new _,Ot=new _,Bt=new _,is=new _,ki=new _,zi=new _,Vi=new _,Hi=new Le,Gi=new Le,Wi=new Le,lt=class a{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ve.subVectors(e,t),i.cross(Ve);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ve.subVectors(i,t),Ze.subVectors(n,t),Bi.subVectors(e,t);let o=Ve.dot(Ve),s=Ve.dot(Ze),l=Ve.dot(Bi),c=Ze.dot(Ze),u=Ze.dot(Bi),h=o*c-s*s;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-s*u)*f,p=(o*u-s*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Je)===null?!1:Je.x>=0&&Je.y>=0&&Je.x+Je.y<=1}static getInterpolation(e,t,n,i,r,o,s,l){return this.getBarycoord(e,t,n,i,Je)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Je.x),l.addScaledVector(o,Je.y),l.addScaledVector(s,Je.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Hi.setScalar(0),Gi.setScalar(0),Wi.setScalar(0),Hi.fromBufferAttribute(e,t),Gi.fromBufferAttribute(e,n),Wi.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Hi,r.x),o.addScaledVector(Gi,r.y),o.addScaledVector(Wi,r.z),o}static isFrontFacing(e,t,n,i){return Ve.subVectors(n,t),Ze.subVectors(e,t),Ve.cross(Ze).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ve.subVectors(this.c,this.b),Ze.subVectors(this.a,this.b),Ve.cross(Ze).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,s;Ot.subVectors(i,n),Bt.subVectors(r,n),ki.subVectors(e,n);let l=Ot.dot(ki),c=Bt.dot(ki);if(l<=0&&c<=0)return t.copy(n);zi.subVectors(e,i);let u=Ot.dot(zi),h=Bt.dot(zi);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ot,o);Vi.subVectors(e,r);let d=Ot.dot(Vi),p=Bt.dot(Vi);if(p>=0&&d<=p)return t.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return s=c/(c-p),t.copy(n).addScaledVector(Bt,s);let x=u*p-d*h;if(x<=0&&h-u>=0&&d-p>=0)return is.subVectors(r,i),s=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(is,s);let y=1/(x+m+f);return o=m*y,s=f*y,t.copy(n).addScaledVector(Ot,o).addScaledVector(Bt,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ws={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ot={h:0,s:0,l:0},In={h:0,s:0,l:0};function Xi(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Se){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Be.workingColorSpace){if(e=bo(e,1),t=j(t,0,1),n=j(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xi(o,r,e+1/3),this.g=Xi(o,r,e),this.b=Xi(o,r,e-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(e,t=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],s=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Se){let n=ws[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=je(e.r),this.g=je(e.g),this.b=je(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Se){return Be.workingToColorSpace(be.copy(this),e),Math.round(j(be.r*255,0,255))*65536+Math.round(j(be.g*255,0,255))*256+Math.round(j(be.b*255,0,255))}getHexString(e=Se){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.workingToColorSpace(be.copy(this),t);let n=be.r,i=be.g,r=be.b,o=Math.max(n,i,r),s=Math.min(n,i,r),l,c,u=(s+o)/2;if(s===o)l=0,c=0;else{let h=o-s;switch(c=u<=.5?h/(o+s):h/(2-o-s),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Be.workingColorSpace){return Be.workingToColorSpace(be.copy(this),t),e.r=be.r,e.g=be.g,e.b=be.b,e}getStyle(e=Se){Be.workingToColorSpace(be.copy(this),e);let t=be.r,n=be.g,i=be.b;return e!==Se?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ot),this.setHSL(ot.h+e,ot.s+t,ot.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ot),e.getHSL(In);let n=Ti(ot.h,In.h,t),i=Ti(ot.s,In.s,t),r=Ti(ot.l,In.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new de;de.NAMES=ws;var Lo=0,sn=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lo++}),this.uuid=Wt(),this.name="",this.type="Material",this.blending=er,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nr,this.blendDst=ir,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nr&&(n.blendSrc=this.blendSrc),this.blendDst!==ir&&(n.blendDst=this.blendDst),this.blendEquation!==tr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let s in r){let l=r[s];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},De=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.combine=_s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fe=new _,Pn=new C,Do=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Do++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dr,this.updateRanges=[],this.gpuType=ys,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXY(t,Pn.x,Pn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyMatrix3(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyMatrix4(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyNormalMatrix(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.transformDirection(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dr&&(e.usage=this.usage),e}};var Qn=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ei=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Me=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},No=0,Oe=new xe,qi=new He,kt=new _,Pe=new we,Jt=new we,_e=new _,ut=class a extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:No++}),this.uuid=Wt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ms(e)?ei:Qn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Z().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oe.makeRotationFromQuaternion(e),this.applyMatrix4(Oe),this}rotateX(e){return Oe.makeRotationX(e),this.applyMatrix4(Oe),this}rotateY(e){return Oe.makeRotationY(e),this.applyMatrix4(Oe),this}rotateZ(e){return Oe.makeRotationZ(e),this.applyMatrix4(Oe),this}translate(e,t,n){return Oe.makeTranslation(e,t,n),this.applyMatrix4(Oe),this}scale(e,t,n){return Oe.makeScale(e,t,n),this.applyMatrix4(Oe),this}lookAt(e){return qi.lookAt(e),qi.updateMatrix(),this.applyMatrix4(qi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kt).negate(),this.translate(kt.x,kt.y,kt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let s=t[r];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(Pe.min,Jt.min),Pe.expandByPoint(_e),_e.addVectors(Pe.max,Jt.max),Pe.expandByPoint(_e)):(Pe.expandByPoint(Jt.min),Pe.expandByPoint(Jt.max))}Pe.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)_e.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_e));if(t)for(let r=0,o=t.length;r<o;r++){let s=t[r],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)_e.fromBufferAttribute(s,c),l&&(kt.fromBufferAttribute(e,c),_e.add(kt)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),s=[],l=[];for(let T=0;T<n.count;T++)s[T]=new _,l[T]=new _;let c=new _,u=new _,h=new _,f=new C,d=new C,p=new C,m=new _,x=new _;function y(T,P,N){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,N),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let k=1/(d.x*p.y-p.x*d.y);isFinite(k)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(k),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(k),s[T].add(m),s[P].add(m),s[N].add(m),l[T].add(x),l[P].add(x),l[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let T=0,P=E.length;T<P;++T){let N=E[T],k=N.start,J=N.count;for(let Y=k,X=k+J;Y<X;Y+=3)y(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let M=new _,S=new _,A=new _,F=new _;function b(T){A.fromBufferAttribute(i,T),F.copy(A);let P=s[T];M.copy(P),M.sub(A.multiplyScalar(A.dot(P))).normalize(),S.crossVectors(F,P);let k=S.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,k)}for(let T=0,P=E.length;T<P;++T){let N=E[T],k=N.start,J=N.count;for(let Y=k,X=k+J;Y<X;Y+=3)b(e.getX(Y+0)),b(e.getX(Y+1)),b(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new _,r=new _,o=new _,s=new _,l=new _,c=new _,u=new _,h=new _;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),s.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),s.add(u),l.add(u),c.add(u),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_e.fromBufferAttribute(e,t),_e.normalize(),e.setXYZ(t,_e.x,_e.y,_e.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,h=s.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let m=0,x=l.length;m<x;m++){s.isInterleavedBufferAttribute?d=l[m]*s.data.stride+s.offset:d=l[m]*u;for(let y=0;y<u;y++)f[p++]=c[d++]}return new Qe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let s in i){let l=i[s],c=e(l,n);t.setAttribute(s,c)}let r=this.morphAttributes;for(let s in r){let l=[],c=r[s];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rs=new xe,gt=new Kn,Ln=new Vt,ss=new _,Dn=new _,Nn=new _,Un=new _,Yi=new _,Fn=new _,os=new _,On=new _,Te=class extends He{constructor(e=new ut,t=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(r&&s){Fn.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=s[l],h=r[l];u!==0&&(Yi.fromBufferAttribute(h,e),o?Fn.addScaledVector(Yi,u):Fn.addScaledVector(Yi.sub(t),u))}t.add(Fn)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ln.copy(n.boundingSphere),Ln.applyMatrix4(r),gt.copy(e.ray).recast(e.near),!(Ln.containsPoint(gt.origin)===!1&&(gt.intersectSphere(Ln,ss)===null||gt.origin.distanceToSquared(ss)>(e.far-e.near)**2))&&(rs.copy(r).invert(),gt.copy(e.ray).applyMatrix4(rs),!(n.boundingBox!==null&&gt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gt)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,s=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],y=o[x.materialIndex],E=Math.max(x.start,d.start),M=Math.min(s.count,Math.min(x.start+x.count,d.start+d.count));for(let S=E,A=M;S<A;S+=3){let F=s.getX(S),b=s.getX(S+1),T=s.getX(S+2);i=Bn(this,y,e,n,c,u,h,F,b,T),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(s.count,d.start+d.count);for(let x=p,y=m;x<y;x+=3){let E=s.getX(x),M=s.getX(x+1),S=s.getX(x+2);i=Bn(this,o,e,n,c,u,h,E,M,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],y=o[x.materialIndex],E=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=E,A=M;S<A;S+=3){let F=S,b=S+1,T=S+2;i=Bn(this,y,e,n,c,u,h,F,b,T),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=p,y=m;x<y;x+=3){let E=x,M=x+1,S=x+2;i=Bn(this,o,e,n,c,u,h,E,M,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function Uo(a,e,t,n,i,r,o,s){let l;if(e.side===gs?l=n.intersectTriangle(o,r,i,!0,s):l=n.intersectTriangle(i,r,o,e.side===qn,s),l===null)return null;On.copy(s),On.applyMatrix4(a.matrixWorld);let c=t.ray.origin.distanceTo(On);return c<t.near||c>t.far?null:{distance:c,point:On.clone(),object:a}}function Bn(a,e,t,n,i,r,o,s,l,c){a.getVertexPosition(s,Dn),a.getVertexPosition(l,Nn),a.getVertexPosition(c,Un);let u=Uo(a,e,t,n,Dn,Nn,Un,os);if(u){let h=new _;lt.getBarycoord(os,Dn,Nn,Un,h),i&&(u.uv=lt.getInterpolatedAttribute(i,s,l,c,h,new C)),r&&(u.uv1=lt.getInterpolatedAttribute(r,s,l,c,h,new C)),o&&(u.normal=lt.getInterpolatedAttribute(o,s,l,c,h,new _),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:s,b:l,c,normal:new _,materialIndex:0};lt.getNormal(Dn,Nn,Un,f.normal),u.face=f,u.barycoord=h}return u}var on=class a extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let s=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function p(m,x,y,E,M,S,A,F,b,T,P){let N=S/b,k=A/T,J=S/2,Y=A/2,X=F/2,Q=b+1,ae=T+1,q=0,me=0,ie=new _;for(let G=0;G<ae;G++){let re=G*k-Y;for(let w=0;w<Q;w++){let O=w*N-J;ie[m]=O*E,ie[x]=re*M,ie[y]=X,c.push(ie.x,ie.y,ie.z),ie[m]=0,ie[x]=0,ie[y]=F>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(w/b),h.push(1-G/T),q+=1}}for(let G=0;G<T;G++)for(let re=0;re<b;re++){let w=f+re+Q*G,O=f+re+Q*(G+1),g=f+(re+1)+Q*(G+1),v=f+(re+1)+Q*G;l.push(w,O,v),l.push(O,g,v),me+=6}s.addGroup(d,me,P),d+=me,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ae(a){let e={};for(let t=0;t<a.length;t++){let n=As(a[t]);for(let i in n)e[i]=n[i]}return e}var ti=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},at=new _,as=new C,ls=new C,ni=class extends ti{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ei*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Ei*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){at.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(at.x,at.y).multiplyScalar(-e/at.z),at.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(at.x,at.y).multiplyScalar(-e/at.z)}getViewSize(e,t){return this.getViewBounds(e,as,ls),t.subVectors(ls,as)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ei*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oe=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}};var $i=new _,Fo=new _,Oo=new Z,Ke=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$i.subVectors(n,t).cross(Fo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($i),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Oo.getNormalMatrix(e),i=this.coplanarPoint($i).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_t=new Vt,Bo=new C(.5,.5),kn=new _,ii=class{constructor(e=new Ke,t=new Ke,n=new Ke,i=new Ke,r=new Ke,o=new Ke){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(r),s[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ct,n=!1){let i=this.planes,r=e.elements,o=r[0],s=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],m=r[9],x=r[10],y=r[11],E=r[12],M=r[13],S=r[14],A=r[15];if(i[0].setComponents(c-o,d-u,y-p,A-E).normalize(),i[1].setComponents(c+o,d+u,y+p,A+E).normalize(),i[2].setComponents(c+s,d+h,y+m,A+M).normalize(),i[3].setComponents(c-s,d-h,y-m,A-M).normalize(),n)i[4].setComponents(l,f,x,S).normalize(),i[5].setComponents(c-l,d-f,y-x,A-S).normalize();else if(i[4].setComponents(c-l,d-f,y-x,A-S).normalize(),t===ct)i[5].setComponents(c+l,d+f,y+x,A+S).normalize();else if(t===$n)i[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_t.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_t.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_t)}intersectsSprite(e){_t.center.set(0,0,0);let t=Bo.distanceTo(e.center);return _t.radius=.7071067811865476+t,_t.applyMatrix4(e.matrixWorld),this.intersectsSphere(_t)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(kn.x=i.normal.x>0?e.max.x:e.min.x,kn.y=i.normal.y>0?e.max.y:e.min.y,kn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(kn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var St=class extends yt{constructor(e,t,n,i,r,o,s,l,c){super(e,t,n,i,r,o,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mt=class a extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,m=[],x=n/2,y=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function E(){let S=new _,A=new _,F=0,b=(t-e)/n;for(let T=0;T<=r;T++){let P=[],N=T/r,k=N*(t-e)+e;for(let J=0;J<=i;J++){let Y=J/i,X=Y*l+s,Q=Math.sin(X),ae=Math.cos(X);A.x=k*Q,A.y=-N*n+x,A.z=k*ae,h.push(A.x,A.y,A.z),S.set(Q,b,ae).normalize(),f.push(S.x,S.y,S.z),d.push(Y,1-N),P.push(p++)}m.push(P)}for(let T=0;T<i;T++)for(let P=0;P<r;P++){let N=m[P][T],k=m[P+1][T],J=m[P+1][T+1],Y=m[P][T+1];(e>0||P!==0)&&(u.push(N,k,Y),F+=3),(t>0||P!==r-1)&&(u.push(k,J,Y),F+=3)}c.addGroup(y,F,0),y+=F}function M(S){let A=p,F=new C,b=new _,T=0,P=S===!0?e:t,N=S===!0?1:-1;for(let J=1;J<=i;J++)h.push(0,x*N,0),f.push(0,N,0),d.push(.5,.5),p++;let k=p;for(let J=0;J<=i;J++){let X=J/i*l+s,Q=Math.cos(X),ae=Math.sin(X);b.x=P*ae,b.y=x*N,b.z=P*Q,h.push(b.x,b.y,b.z),f.push(0,N,0),F.x=Q*.5+.5,F.y=ae*.5*N+.5,d.push(F.x,F.y),p++}for(let J=0;J<i;J++){let Y=A+J,X=k+J;S===!0?u.push(X,X+1,Y):u.push(X+1,X,Y),T+=3}c.addGroup(y,T,S===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ne=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let s=0,l=r-1,c;for(;s<=l;)if(i=Math.floor(s+(l-s)/2),c=n[i]-o,c<0)s=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),s=this.getPoint(r),l=t||(o.isVector2?new C:new _);return l.copy(s).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new _,i=[],r=[],o=[],s=new _,l=new xe;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),s.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],s),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(j(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(s,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(j(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(s.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ht=class extends Ne{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new C){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let s=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ri=class extends Ht{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dr(){let a=0,e=0,t=0,n=0;function i(r,o,s,l){a=r,e=s,t=-3*r+3*o-2*s-l,n=2*r-2*o+s+l}return{initCatmullRom:function(r,o,s,l,c){i(o,s,c*(s-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,s,l,c,u,h){let f=(o-r)/c-(s-r)/(c+u)+(s-o)/u,d=(s-o)/u-(l-o)/(u+h)+(l-s)/h;f*=u,d*=u,i(o,s,f,d)},calc:function(r){let o=r*r,s=o*r;return a+e*r+t*o+n*s}}}var zn=new _,Zi=new Dr,Ji=new Dr,Ki=new Dr,si=class extends Ne{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new _){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,s=Math.floor(o),l=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:l===0&&s===r-1&&(s=r-2,l=1);let c,u;this.closed||s>0?c=i[(s-1)%r]:(zn.subVectors(i[0],i[1]).add(i[0]),c=zn);let h=i[s%r],f=i[(s+1)%r];if(this.closed||s+2<r?u=i[(s+2)%r]:(zn.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=zn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Zi.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,m,x),Ji.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,m,x),Ki.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,m,x)}else this.curveType==="catmullrom"&&(Zi.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ji.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ki.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zi.calc(l),Ji.calc(l),Ki.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cs(a,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,s=a*a,l=a*s;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*s+r*a+t}function ko(a,e){let t=1-a;return t*t*e}function zo(a,e){return 2*(1-a)*a*e}function Vo(a,e){return a*a*e}function en(a,e,t,n){return ko(a,e)+zo(a,t)+Vo(a,n)}function Ho(a,e){let t=1-a;return t*t*t*e}function Go(a,e){let t=1-a;return 3*t*t*a*e}function Wo(a,e){return 3*(1-a)*a*a*e}function Xo(a,e){return a*a*a*e}function tn(a,e,t,n,i){return Ho(a,e)+Go(a,t)+Wo(a,n)+Xo(a,i)}var an=class extends Ne{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(tn(e,i.x,r.x,o.x,s.x),tn(e,i.y,r.y,o.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oi=class extends Ne{constructor(e=new _,t=new _,n=new _,i=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _){let n=t,i=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(tn(e,i.x,r.x,o.x,s.x),tn(e,i.y,r.y,o.y,s.y),tn(e,i.z,r.z,o.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ln=class extends Ne{constructor(e=new C,t=new C){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ai=class extends Ne{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cn=class extends Ne{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(en(e,i.x,r.x,o.x),en(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},li=class extends Ne{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(en(e,i.x,r.x,o.x),en(e,i.y,r.y,o.y),en(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},un=class extends Ne{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new C){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),s=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(cs(s,l.x,c.x,u.x,h.x),cs(s,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this}},gr=Object.freeze({__proto__:null,ArcCurve:ri,CatmullRomCurve3:si,CubicBezierCurve:an,CubicBezierCurve3:oi,EllipseCurve:Ht,LineCurve:ln,LineCurve3:ai,QuadraticBezierCurve:cn,QuadraticBezierCurve3:li,SplineCurve:un}),ci=class extends Ne{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,s=this.curves[r],l=s.getLength(),c=l===0?0:1-o/l;return s.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],s=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(s);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new gr[i.type]().fromJSON(i))}return this}},wt=class extends ci{constructor(e){super(),this.type="Path",this.currentPoint=new C,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ln(this.currentPoint.clone(),new C(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new cn(this.currentPoint.clone(),new C(e,t),new C(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let s=new an(this.currentPoint.clone(),new C(e,t),new C(n,i),new C(r,o));return this.curves.push(s),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new un(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,s,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,s,l),this}absellipse(e,t,n,i,r,o,s,l){let c=new Ht(e,t,n,i,r,o,s,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ge=class extends wt{constructor(e){super(e),this.uuid=Wt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new wt().fromJSON(i))}return this}};function qo(a,e,t=2){let n=e&&e.length,i=n?e[0]*t:a.length,r=Es(a,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let s,l,c;if(n&&(r=Ko(a,e,r,t)),a.length>80*t){s=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=a[f],p=a[f+1];d<s&&(s=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-s,h-l),c=c!==0?32767/c:0}return hn(r,o,t,s,l,c,0),o}function Es(a,e,t,n,i){let r;if(i===la(a,e,t,n)>0)for(let o=e;o<t;o+=n)r=us(o/n|0,a[o],a[o+1],r);else for(let o=t-n;o>=e;o-=n)r=us(o/n|0,a[o],a[o+1],r);return r&&Gt(r,r.next)&&(fn(r),r=r.next),r}function At(a,e){if(!a)return a;e||(e=a);let t=a,n;do if(n=!1,!t.steiner&&(Gt(t,t.next)||he(t.prev,t,t.next)===0)){if(fn(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hn(a,e,t,n,i,r,o){if(!a)return;!o&&r&&na(a,n,i,r);let s=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(r?$o(a,n,i,r):Yo(a)){e.push(l.i,a.i,c.i),fn(a),a=c.next,s=c.next;continue}if(a=c,a===s){o?o===1?(a=Zo(At(a),e),hn(a,e,t,n,i,r,2)):o===2&&Jo(a,e,t,n,i,r):hn(At(a),e,t,n,i,r,1);break}}}function Yo(a){let e=a.prev,t=a,n=a.next;if(he(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,s=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(s,l,c),f=Math.max(i,r,o),d=Math.max(s,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Qt(i,s,r,l,o,c,p.x,p.y)&&he(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $o(a,e,t,n){let i=a.prev,r=a,o=a.next;if(he(i,r,o)>=0)return!1;let s=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(s,l,c),p=Math.min(u,h,f),m=Math.max(s,l,c),x=Math.max(u,h,f),y=_r(d,p,e,t,n),E=_r(m,x,e,t,n),M=a.prevZ,S=a.nextZ;for(;M&&M.z>=y&&S&&S.z<=E;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==i&&M!==o&&Qt(s,u,l,h,c,f,M.x,M.y)&&he(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=m&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&Qt(s,u,l,h,c,f,S.x,S.y)&&he(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=y;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==i&&M!==o&&Qt(s,u,l,h,c,f,M.x,M.y)&&he(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=E;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&Qt(s,u,l,h,c,f,S.x,S.y)&&he(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zo(a,e){let t=a;do{let n=t.prev,i=t.next.next;!Gt(n,i)&&Rs(n,t,t.next,i)&&dn(n,i)&&dn(i,n)&&(e.push(n.i,t.i,i.i),fn(t),fn(t.next),t=a=i),t=t.next}while(t!==a);return At(t)}function Jo(a,e,t,n,i,r){let o=a;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&sa(o,s)){let l=Cs(o,s);o=At(o,o.next),l=At(l,l.next),hn(o,e,t,n,i,r,0),hn(l,e,t,n,i,r,0);return}s=s.next}o=o.next}while(o!==a)}function Ko(a,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r]*n,l=r<o-1?e[r+1]*n:a.length,c=Es(a,s,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ra(c))}i.sort(jo);for(let r=0;r<i.length;r++)t=Qo(i[r],t);return t}function jo(a,e){let t=a.x-e.x;if(t===0&&(t=a.y-e.y,t===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Qo(a,e){let t=ea(a,e);if(!t)return e;let n=Cs(t,a);return At(n,n.next),At(t,t.next)}function ea(a,e){let t=e,n=a.x,i=a.y,r=-1/0,o;if(Gt(a,t))return t;do{if(Gt(a,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let s=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ts(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);dn(t,a)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&ta(o,t)))&&(o=t,u=h)}t=t.next}while(t!==s);return o}function ta(a,e){return he(a.prev,a,e.prev)<0&&he(e.next,a,a.next)<0}function na(a,e,t,n){let i=a;do i.z===0&&(i.z=_r(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,ia(i)}function ia(a){let e,t=1;do{let n=a,i;a=null;let r=null;for(e=0;n;){e++;let o=n,s=0;for(let c=0;c<t&&(s++,o=o.nextZ,!!o);c++);let l=t;for(;s>0||l>0&&o;)s!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,s--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:a=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return a}function _r(a,e,t,n,i){return a=(a-t)*i|0,e=(e-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function ra(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function Ts(a,e,t,n,i,r,o,s){return(i-o)*(e-s)>=(a-o)*(r-s)&&(a-o)*(n-s)>=(t-o)*(e-s)&&(t-o)*(r-s)>=(i-o)*(n-s)}function Qt(a,e,t,n,i,r,o,s){return!(a===o&&e===s)&&Ts(a,e,t,n,i,r,o,s)}function sa(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!oa(a,e)&&(dn(a,e)&&dn(e,a)&&aa(a,e)&&(he(a.prev,a,e.prev)||he(a,e.prev,e))||Gt(a,e)&&he(a.prev,a,a.next)>0&&he(e.prev,e,e.next)>0)}function he(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function Gt(a,e){return a.x===e.x&&a.y===e.y}function Rs(a,e,t,n){let i=Hn(he(a,e,t)),r=Hn(he(a,e,n)),o=Hn(he(t,n,a)),s=Hn(he(t,n,e));return!!(i!==r&&o!==s||i===0&&Vn(a,t,e)||r===0&&Vn(a,n,e)||o===0&&Vn(t,a,n)||s===0&&Vn(t,e,n))}function Vn(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Hn(a){return a>0?1:a<0?-1:0}function oa(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&Rs(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function dn(a,e){return he(a.prev,a,a.next)<0?he(a,e,a.next)>=0&&he(a,a.prev,e)>=0:he(a,e,a.prev)<0||he(a,a.next,e)<0}function aa(a,e){let t=a,n=!1,i=(a.x+e.x)/2,r=(a.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==a);return n}function Cs(a,e){let t=xr(a.i,a.x,a.y),n=xr(e.i,e.x,e.y),i=a.next,r=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function us(a,e,t,n){let i=xr(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fn(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function xr(a,e,t){return{i:a,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function la(a,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(a[o]-a[r])*(a[r+1]+a[o+1]),o=r;return i}var vr=class{static triangulate(e,t,n=2){return qo(e,t,n)}},We=class a{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];hs(e),ds(n,e);let o=e.length;t.forEach(hs);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ds(n,t[l]);let s=vr.triangulate(n,i);for(let l=0;l<s.length;l+=3)r.push(s.slice(l,l+3));return r}};function hs(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function ds(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var pn=class a extends ut{constructor(e=new Ge([new C(.5,.5),new C(-.5,.5),new C(-.5,-.5),new C(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let s=0,l=e.length;s<l;s++){let c=e[s];o(c)}this.setAttribute("position",new Me(i,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(s){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:ca,M,S=!1,A,F,b,T;y&&(M=y.getSpacedPoints(u),S=!0,f=!1,A=y.computeFrenetFrames(u,!1),F=new _,b=new _,T=new _),f||(x=0,d=0,p=0,m=0);let P=s.extractPoints(c),N=P.shape,k=P.holes;if(!We.isClockWise(N)){N=N.reverse();for(let R=0,D=k.length;R<D;R++){let U=k[R];We.isClockWise(U)&&(k[R]=U.reverse())}}function Y(R){let U=10000000000000001e-36,B=R[0];for(let z=1;z<=R.length;z++){let te=z%R.length,K=R[te],le=K.x-B.x,ue=K.y-B.y,pe=le*le+ue*ue,Re=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(B.x),Math.abs(B.y)),ft=U*Re*Re;if(pe<=ft){R.splice(te,1),z--;continue}B=K}}Y(N),k.forEach(Y);let X=k.length,Q=N;for(let R=0;R<X;R++){let D=k[R];N=N.concat(D)}function ae(R,D,U){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(D,U)}let q=N.length;function me(R,D,U){let B,z,te,K=R.x-D.x,le=R.y-D.y,ue=U.x-R.x,pe=U.y-R.y,Re=K*K+le*le,ft=K*pe-le*ue;if(Math.abs(ft)>Number.EPSILON){let Ce=Math.sqrt(Re),Vr=Math.sqrt(ue*ue+pe*pe),Hr=D.x-le/Ce,Gr=D.y+K/Ce,vo=U.x-pe/Vr,yo=U.y+ue/Vr,Wr=((vo-Hr)*pe-(yo-Gr)*ue)/(K*pe-le*ue);B=Hr+K*Wr-R.x,z=Gr+le*Wr-R.y;let Xr=B*B+z*z;if(Xr<=2)return new C(B,z);te=Math.sqrt(Xr/2)}else{let Ce=!1;K>Number.EPSILON?ue>Number.EPSILON&&(Ce=!0):K<-Number.EPSILON?ue<-Number.EPSILON&&(Ce=!0):Math.sign(le)===Math.sign(pe)&&(Ce=!0),Ce?(B=-le,z=K,te=Math.sqrt(Re)):(B=K,z=le,te=Math.sqrt(Re/2))}return new C(B/te,z/te)}let ie=[];for(let R=0,D=Q.length,U=D-1,B=R+1;R<D;R++,U++,B++)U===D&&(U=0),B===D&&(B=0),ie[R]=me(Q[R],Q[U],Q[B]);let G=[],re,w=ie.concat();for(let R=0,D=X;R<D;R++){let U=k[R];re=[];for(let B=0,z=U.length,te=z-1,K=B+1;B<z;B++,te++,K++)te===z&&(te=0),K===z&&(K=0),re[B]=me(U[B],U[te],U[K]);G.push(re),w=w.concat(re)}let O;if(x===0)O=We.triangulateShape(Q,k);else{let R=[],D=[];for(let U=0;U<x;U++){let B=U/x,z=d*Math.cos(B*Math.PI/2),te=p*Math.sin(B*Math.PI/2)+m;for(let K=0,le=Q.length;K<le;K++){let ue=ae(Q[K],ie[K],te);$(ue.x,ue.y,-z),B===0&&R.push(ue)}for(let K=0,le=X;K<le;K++){let ue=k[K];re=G[K];let pe=[];for(let Re=0,ft=ue.length;Re<ft;Re++){let Ce=ae(ue[Re],re[Re],te);$(Ce.x,Ce.y,-z),B===0&&pe.push(Ce)}B===0&&D.push(pe)}}O=We.triangulateShape(R,D)}let g=O.length,v=p+m;for(let R=0;R<q;R++){let D=f?ae(N[R],w[R],v):N[R];S?(b.copy(A.normals[0]).multiplyScalar(D.x),F.copy(A.binormals[0]).multiplyScalar(D.y),T.copy(M[0]).add(b).add(F),$(T.x,T.y,T.z)):$(D.x,D.y,0)}for(let R=1;R<=u;R++)for(let D=0;D<q;D++){let U=f?ae(N[D],w[D],v):N[D];S?(b.copy(A.normals[R]).multiplyScalar(U.x),F.copy(A.binormals[R]).multiplyScalar(U.y),T.copy(M[R]).add(b).add(F),$(T.x,T.y,T.z)):$(U.x,U.y,h/u*R)}for(let R=x-1;R>=0;R--){let D=R/x,U=d*Math.cos(D*Math.PI/2),B=p*Math.sin(D*Math.PI/2)+m;for(let z=0,te=Q.length;z<te;z++){let K=ae(Q[z],ie[z],B);$(K.x,K.y,h+U)}for(let z=0,te=k.length;z<te;z++){let K=k[z];re=G[z];for(let le=0,ue=K.length;le<ue;le++){let pe=ae(K[le],re[le],B);S?$(pe.x,pe.y+M[u-1].y,M[u-1].x+U):$(pe.x,pe.y,h+U)}}}I(),W();function I(){let R=i.length/3;if(f){let D=0,U=q*D;for(let B=0;B<g;B++){let z=O[B];se(z[2]+U,z[1]+U,z[0]+U)}D=u+x*2,U=q*D;for(let B=0;B<g;B++){let z=O[B];se(z[0]+U,z[1]+U,z[2]+U)}}else{for(let D=0;D<g;D++){let U=O[D];se(U[2],U[1],U[0])}for(let D=0;D<g;D++){let U=O[D];se(U[0]+q*u,U[1]+q*u,U[2]+q*u)}}n.addGroup(R,i.length/3-R,0)}function W(){let R=i.length/3,D=0;H(Q,D),D+=Q.length;for(let U=0,B=k.length;U<B;U++){let z=k[U];H(z,D),D+=z.length}n.addGroup(R,i.length/3-R,1)}function H(R,D){let U=R.length;for(;--U>=0;){let B=U,z=U-1;z<0&&(z=R.length-1);for(let te=0,K=u+x*2;te<K;te++){let le=q*te,ue=q*(te+1),pe=D+B+le,Re=D+z+le,ft=D+z+ue,Ce=D+B+ue;Fe(pe,Re,ft,Ce)}}}function $(R,D,U){l.push(R),l.push(D),l.push(U)}function se(R,D,U){ve(R),ve(D),ve(U);let B=i.length/3,z=E.generateTopUV(n,i,B-3,B-2,B-1);ge(z[0]),ge(z[1]),ge(z[2])}function Fe(R,D,U,B){ve(R),ve(D),ve(B),ve(D),ve(U),ve(B);let z=i.length/3,te=E.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);ge(te[0]),ge(te[1]),ge(te[3]),ge(te[1]),ge(te[2]),ge(te[3])}function ve(R){i.push(l[R*3+0]),i.push(l[R*3+1]),i.push(l[R*3+2])}function ge(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ua(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let s=t[e.shapes[r]];n.push(s)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gr[i.type]().fromJSON(i)),new a(n,e.options)}},ca={generateTopUV:function(a,e,t,n,i){let r=e[t*3],o=e[t*3+1],s=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new C(r,o),new C(s,l),new C(c,u)]},generateSideWallUV:function(a,e,t,n,i,r){let o=e[t*3],s=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],m=e[r*3],x=e[r*3+1],y=e[r*3+2];return Math.abs(s-u)<Math.abs(o-c)?[new C(o,1-l),new C(c,1-h),new C(f,1-p),new C(m,1-y)]:[new C(s,1-l),new C(u,1-h),new C(d,1-p),new C(x,1-y)]}};function ua(a,e,t){if(t.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){let r=a[n];t.shapes.push(r.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Et=class a extends ut{constructor(e=new Ge([new C(0,.5),new C(-.5,-.5),new C(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],s=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(s,l,u),s+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(i,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(o,2));function c(u){let h=i.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;We.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,y=p.length;x<y;x++){let E=p[x];We.isClockWise(E)===!0&&(p[x]=E.reverse())}let m=We.triangulateShape(d,p);for(let x=0,y=p.length;x<y;x++){let E=p[x];d=d.concat(E)}for(let x=0,y=d.length;x<y;x++){let E=d[x];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let x=0,y=m.length;x<y;x++){let E=m[x],M=E[0]+h,S=E[1]+h,A=E[2]+h;n.push(M,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ha(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new a(n,e.curveSegments)}};function ha(a,e){if(e.shapes=[],Array.isArray(a))for(let t=0,n=a.length;t<n;t++){let i=a[t];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e}var Xe=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Gn(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function da(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var Tt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let s=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(n=2,r=s);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let s=n+o>>>1;e<t[s]?o=s:n=s+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ui=class extends Tt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,s=i[r],l=i[o];if(s===void 0)switch(this.getSettings_().endingStart){case ar:r=e,s=2*t-n;break;case lr:r=i.length-2,s=t+i[r]-i[r+1];break;default:r=e,s=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ar:o=e,l=2*n-t;break;case lr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,x=m*p,y=-f*x+2*f*m-f*p,E=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,M=(-1-d)*x+(1.5+d)*m+.5*p,S=d*x-d*m;for(let A=0;A!==s;++A)r[A]=y*o[u+A]+E*o[c+A]+M*o[l+A]+S*o[h+A];return r}},hi=class extends Tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==s;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},di=class extends Tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ue=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gn(t,this.TimeBufferType),this.values=Gn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gn(e.times,Array),values:Gn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new di(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ui(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rn:t=this.InterpolantFactoryMethodDiscrete;break;case Yn:t=this.InterpolantFactoryMethodLinear;break;case Wn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rn;case this.InterpolantFactoryMethodLinear:return Yn;case this.InterpolantFactoryMethodSmooth:return Wn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let s=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==r;s++){let l=n[s];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,l,o),e=!1;break}o=l}if(i!==void 0&&da(i))for(let s=0,l=i.length;s!==l;++s){let c=i[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wn,r=e.length-1,o=1;for(let s=1;s<r;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(i)l=!0;else{let h=s*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[f+p]||m!==t[d+p]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let h=s*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let s=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ue.prototype.ValueTypeName="";Ue.prototype.TimeBufferType=Float32Array;Ue.prototype.ValueBufferType=Float32Array;Ue.prototype.DefaultInterpolation=Yn;var ht=class extends Ue{constructor(e,t,n){super(e,t,n)}};ht.prototype.ValueTypeName="bool";ht.prototype.ValueBufferType=Array;ht.prototype.DefaultInterpolation=rn;ht.prototype.InterpolantFactoryMethodLinear=void 0;ht.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Ue{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="color";var pi=class extends Ue{constructor(e,t,n,i){super(e,t,n,i)}};pi.prototype.ValueTypeName="number";var mi=class extends Tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=(n-t)/(i-t),c=e*s;for(let u=c+s;c!==u;c+=4)et.slerpFlat(r,0,o,c-s,o,c,l);return r}},mn=class extends Ue{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new mi(this.times,this.values,this.getValueSize(),e)}};mn.prototype.ValueTypeName="quaternion";mn.prototype.InterpolantFactoryMethodSmooth=void 0;var dt=class extends Ue{constructor(e,t,n){super(e,t,n)}};dt.prototype.ValueTypeName="string";dt.prototype.ValueBufferType=Array;dt.prototype.DefaultInterpolation=rn;dt.prototype.InterpolantFactoryMethodLinear=void 0;dt.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends Ue{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="vector";var _i=class{constructor(e,t,n){let i=this,r=!1,o=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){s++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,s),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,s),o===s&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Is=new _i,xi=class{constructor(e){this.manager=e!==void 0?e:Is,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi=class extends He{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ji=new xe,fs=new _,ps=new _,yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C(512,512),this.mapType=Pr,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new C(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fs.setFromMatrixPosition(e.matrixWorld),t.position.copy(fs),ps.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ps),t.updateMatrixWorld(),ji.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ji,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ji)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ms=new xe,Kt=new _,Qi=new _,br=class extends yr{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new C(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kt.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kt),Qi.copy(n.position),Qi.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qi),n.updateMatrixWorld(),i.makeTranslation(-Kt.x,-Kt.y,-Kt.z),ms.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ms,n.coordinateSystem,n.reversedDepth)}},gn=class extends vi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new br}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Nr="\\[\\]\\.:\\/",fa=new RegExp("["+Nr+"]","g"),Ur="[^"+Nr+"]",pa="[^"+Nr.replace("\\.","")+"]",ma=/((?:WC+[\/:])*)/.source.replace("WC",Ur),ga=/(WCOD+)?/.source.replace("WCOD",pa),_a=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ur),xa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ur),va=new RegExp("^"+ma+ga+_a+xa+"$"),ya=["material","materials","bones","map"],Sr=class{constructor(e,t,n){let i=n||ne.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ne=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fa,"")}static parseTrackName(e){let t=va.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ya.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let s=r[o];if(s.name===t||s.uuid===t)return s;let l=n(s.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Sr;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var au=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var ba=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sa=`#ifdef USE_ALPHAHASH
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
#endif`,Ma=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wa=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Aa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ea=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ta=`#ifdef USE_AOMAP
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
#endif`,Ra=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ca=`#ifdef USE_BATCHING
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
#endif`,Ia=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,La=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Da=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Na=`#ifdef USE_IRIDESCENCE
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
#endif`,Ua=`#ifdef USE_BUMPMAP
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
#endif`,Fa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ba=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ka=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,za=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Va=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ha=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ga=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wa=`#define PI 3.141592653589793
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
} // validated`,Xa=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qa=`vec3 transformedNormal = objectNormal;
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
#endif`,Ya=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$a=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Za=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ja=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ka="gl_FragColor = linearToOutputTexel( gl_FragColor );",ja=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qa=`#ifdef USE_ENVMAP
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
#endif`,el=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tl=`#ifdef USE_ENVMAP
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
#endif`,nl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,il=`#ifdef USE_ENVMAP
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
#endif`,rl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ol=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,al=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ll=`#ifdef USE_GRADIENTMAP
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
}`,cl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ul=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dl=`uniform bool receiveShadow;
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
#endif`,fl=`#ifdef USE_ENVMAP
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
#endif`,pl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_l=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xl=`PhysicalMaterial material;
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
#endif`,vl=`struct PhysicalMaterial {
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
}`,yl=`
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
#endif`,bl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Al=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,El=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Il=`#if defined( USE_POINTS_UV )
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
#endif`,Pl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ll=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ol=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gl=`#ifdef USE_NORMALMAP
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
#endif`,Wl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ql=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$l=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ql=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ec=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ic=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sc=`float getShadowMask() {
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
}`,oc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ac=`#ifdef USE_SKINNING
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
#endif`,lc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cc=`#ifdef USE_SKINNING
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
#endif`,uc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pc=`#ifdef USE_TRANSMISSION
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
#endif`,mc=`#ifdef USE_TRANSMISSION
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
#endif`,gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bc=`uniform sampler2D t2D;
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
}`,Sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ac=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ec=`#include <common>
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
}`,Tc=`#if DEPTH_PACKING == 3200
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
}`,Rc=`#define DISTANCE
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
}`,Cc=`#define DISTANCE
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
}`,Ic=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lc=`uniform float scale;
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
}`,Dc=`uniform vec3 diffuse;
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
}`,Nc=`#include <common>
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Fc=`#define LAMBERT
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
}`,Oc=`#define LAMBERT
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
}`,Bc=`#define MATCAP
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
}`,kc=`#define MATCAP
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
}`,zc=`#define NORMAL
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
}`,Vc=`#define NORMAL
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
}`,Hc=`#define PHONG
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
}`,Gc=`#define PHONG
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
}`,Wc=`#define STANDARD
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
}`,Xc=`#define STANDARD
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
}`,qc=`#define TOON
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
}`,Yc=`#define TOON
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
}`,$c=`uniform float size;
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
}`,Zc=`uniform vec3 diffuse;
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
}`,Jc=`#include <common>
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
}`,Kc=`uniform vec3 color;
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
}`,jc=`uniform float rotation;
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
}`,Qc=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ba,alphahash_pars_fragment:Sa,alphamap_fragment:Ma,alphamap_pars_fragment:wa,alphatest_fragment:Aa,alphatest_pars_fragment:Ea,aomap_fragment:Ta,aomap_pars_fragment:Ra,batching_pars_vertex:Ca,batching_vertex:Ia,begin_vertex:Pa,beginnormal_vertex:La,bsdfs:Da,iridescence_fragment:Na,bumpmap_pars_fragment:Ua,clipping_planes_fragment:Fa,clipping_planes_pars_fragment:Oa,clipping_planes_pars_vertex:Ba,clipping_planes_vertex:ka,color_fragment:za,color_pars_fragment:Va,color_pars_vertex:Ha,color_vertex:Ga,common:Wa,cube_uv_reflection_fragment:Xa,defaultnormal_vertex:qa,displacementmap_pars_vertex:Ya,displacementmap_vertex:$a,emissivemap_fragment:Za,emissivemap_pars_fragment:Ja,colorspace_fragment:Ka,colorspace_pars_fragment:ja,envmap_fragment:Qa,envmap_common_pars_fragment:el,envmap_pars_fragment:tl,envmap_pars_vertex:nl,envmap_physical_pars_fragment:fl,envmap_vertex:il,fog_vertex:rl,fog_pars_vertex:sl,fog_fragment:ol,fog_pars_fragment:al,gradientmap_pars_fragment:ll,lightmap_pars_fragment:cl,lights_lambert_fragment:ul,lights_lambert_pars_fragment:hl,lights_pars_begin:dl,lights_toon_fragment:pl,lights_toon_pars_fragment:ml,lights_phong_fragment:gl,lights_phong_pars_fragment:_l,lights_physical_fragment:xl,lights_physical_pars_fragment:vl,lights_fragment_begin:yl,lights_fragment_maps:bl,lights_fragment_end:Sl,logdepthbuf_fragment:Ml,logdepthbuf_pars_fragment:wl,logdepthbuf_pars_vertex:Al,logdepthbuf_vertex:El,map_fragment:Tl,map_pars_fragment:Rl,map_particle_fragment:Cl,map_particle_pars_fragment:Il,metalnessmap_fragment:Pl,metalnessmap_pars_fragment:Ll,morphinstance_vertex:Dl,morphcolor_vertex:Nl,morphnormal_vertex:Ul,morphtarget_pars_vertex:Fl,morphtarget_vertex:Ol,normal_fragment_begin:Bl,normal_fragment_maps:kl,normal_pars_fragment:zl,normal_pars_vertex:Vl,normal_vertex:Hl,normalmap_pars_fragment:Gl,clearcoat_normal_fragment_begin:Wl,clearcoat_normal_fragment_maps:Xl,clearcoat_pars_fragment:ql,iridescence_pars_fragment:Yl,opaque_fragment:$l,packing:Zl,premultiplied_alpha_fragment:Jl,project_vertex:Kl,dithering_fragment:jl,dithering_pars_fragment:Ql,roughnessmap_fragment:ec,roughnessmap_pars_fragment:tc,shadowmap_pars_fragment:nc,shadowmap_pars_vertex:ic,shadowmap_vertex:rc,shadowmask_pars_fragment:sc,skinbase_vertex:oc,skinning_pars_vertex:ac,skinning_vertex:lc,skinnormal_vertex:cc,specularmap_fragment:uc,specularmap_pars_fragment:hc,tonemapping_fragment:dc,tonemapping_pars_fragment:fc,transmission_fragment:pc,transmission_pars_fragment:mc,uv_pars_fragment:gc,uv_pars_vertex:_c,uv_vertex:xc,worldpos_vertex:vc,background_vert:yc,background_frag:bc,backgroundCube_vert:Sc,backgroundCube_frag:Mc,cube_vert:wc,cube_frag:Ac,depth_vert:Ec,depth_frag:Tc,distanceRGBA_vert:Rc,distanceRGBA_frag:Cc,equirect_vert:Ic,equirect_frag:Pc,linedashed_vert:Lc,linedashed_frag:Dc,meshbasic_vert:Nc,meshbasic_frag:Uc,meshlambert_vert:Fc,meshlambert_frag:Oc,meshmatcap_vert:Bc,meshmatcap_frag:kc,meshnormal_vert:zc,meshnormal_frag:Vc,meshphong_vert:Hc,meshphong_frag:Gc,meshphysical_vert:Wc,meshphysical_frag:Xc,meshtoon_vert:qc,meshtoon_frag:Yc,points_vert:$c,points_frag:Zc,shadow_vert:Jc,shadow_frag:Kc,sprite_vert:jc,sprite_frag:Qc},L={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new C(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new C(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},Ps={basic:{uniforms:Ae([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ae([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new de(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ae([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ae([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ae([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new de(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ae([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ae([L.points,L.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ae([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ae([L.common,L.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ae([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ae([L.sprite,L.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ae([L.common,L.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ae([L.lights,L.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ps.physical={uniforms:Ae([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new C(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new C},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new C},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Rt=(1+Math.sqrt(5))/2,Xt=1/Rt,Ym=[new _(-Rt,Xt,0),new _(Rt,Xt,0),new _(-Xt,0,Rt),new _(Xt,0,Rt),new _(0,Rt,-Xt),new _(0,Rt,Xt),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];var $m=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);var Km={[Mr]:wr,[Ar]:Rr,[Er]:Cr,[nn]:Tr,[wr]:Mr,[Rr]:Ar,[Cr]:Er,[Tr]:nn};var Ls=`/* Current viewer chrome. Existing model materials and geometry are untouched. */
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
`;function tu({updateControls:a,isAnimating:e=()=>!1,isBlocked:t=()=>!1,minFrameInterval:n=0,now:i=()=>globalThis.performance?.now?.()??Date.now()}={}){let r=!0,o=-1/0,s={rendered:0,skipped:0,updates:0,invalidations:0,lastReason:"initial"};function l(u="change"){r=!0,s.invalidations++,s.lastReason=u}function c(u=i()){if(t())return s.skipped++,!1;!r&&a&&(s.updates++,a()===!0&&l("controls-update"));let h=!!e();return!r&&!h||Number.isFinite(u)&&u-o<n?(s.skipped++,!1):(r=!1,o=u,s.rendered++,!0)}return{invalidate:l,shouldRender:c,stats:s,get dirty(){return r}}}function Ds({api:a,root:e,dialog:t}){let n=()=>JSON.stringify(Object.entries(a.state).filter(([,h])=>h===null||["boolean","number","string"].includes(typeof h))),i=()=>{let h=Number(window.LIFT611?.clock);return Number.isFinite(h)?Math.floor(h):null},r=n(),o=i(),s=tu({updateControls:()=>{let h=n(),f=i();return h!==r&&(r=h,s.invalidate("api-state")),f!==o&&(o=f,s.invalidate("lift-animation")),a.controls.update()},isAnimating:()=>!!a.state.rotate&&!a.state.paused,isBlocked:()=>!!t?.open||!!window.HAIXU_DRAWINGS?.dialog?.open||!!window.HAIXU_DRAWING_BATCH,minFrameInterval:40}),l=h=>s.invalidate(h);for(let h of["start","change","end"])a.controls.addEventListener(h,()=>l("controls-"+h));for(let h of["click","change","input","toggle","close","load"])document.addEventListener(h,()=>l("dom-"+h),!0);for(let h of["pointerdown","pointerup","wheel","touchstart","touchend"])e.addEventListener(h,()=>l("canvas-"+h),{passive:!0});window.addEventListener("resize",()=>l("window-resize")),document.addEventListener("visibilitychange",()=>{document.hidden||l("visible")});let c=["data-view","data-ready","data-r7-ready","data-r827-ready","data-ceiling","data-lighting","data-chandeliers","data-r7-doors","data-r7-light","data-cut-elevation","data-lift-mode","data-lift-calls","data-lift-suspended","data-lift-assigned","data-lift-flow","data-parking-layers","data-parking-found","data-ground-a-routes","data-core-level","data-podium610-mode","data-r6-layers"],u=new Map(c.map(h=>[h,document.body.getAttribute(h)]));return new MutationObserver(h=>{let f=!1;for(let d of h){let p=d.attributeName,m=document.body.getAttribute(p);u.get(p)!==m&&(u.set(p,m),f=!0)}f&&l("model-state")}).observe(document.body,{attributes:!0,attributeFilter:c}),s}var Ct="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",Ns="/special/\u6D77\u5E8F_R8.2.7_\u6865\u5ECA\u4E0E\u697C\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",V=a=>document.querySelector(a),bi=a=>a<0?"B"+Math.abs(a):a+"F",xn=(a,e)=>a.getObjectByName(e)||a.getObjectByName(ne.sanitizeNodeName(e));function yi(a){a.updateWorldMatrix(!0,!0);let e=a.clone(!0);return e.matrixAutoUpdate=!1,e.matrix.copy(a.matrixWorld),e}function Si({api:a,label:e}){let t=window.R827_DATA;if(!t)return;let n=a.models.whole.parent;for(let r of t.plans){let o=r.viewId||r.id,s=a.VIEWS.find(u=>u.id===o),l=xn(a.models.whole,r.rootName);if(!s||!l||o.startsWith("link"))continue;let c=new oe;if(c.name="R827_"+r.id,c.userData.r7Twin=!0,c.add(yi(l)),r.coreSource){let u=xn(a.models.whole,r.coreSource);u&&c.add(yi(u))}c.visible=!1,a.models[o]?.parent?.remove(a.models[o]),a.models[o]=c,n.add(c),s.cn=(r.tower||"A2")+" "+bi(r.floor)+" "+r.name[0],s.en=r.name[1]||"",s.sub=r.designTheme||r.name[0],s.desc=r.name[0]+"\u3002\u67E5\u770B\u4FDD\u7559\u7684\u697C\u5C42\u5E03\u5C40\u3001\u5BB6\u5177\u4E0E\u516C\u5171\u4EA4\u901A\u3002",s.note=Ct+"\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\uFF0C\u672C\u7248\u4E0D\u63D0\u4F9B\u53EF\u8FD0\u8425\u670D\u52A1\u68AF\u3002",r.labels?.length&&(a.LABELS[o]=r.labels.map(u=>e(u.cn,u.en,u.at)))}for(let r of t.bridge.bridges||[]){let o=a.models["link"+r.floor],s=xn(a.models.whole,r.rootName);o&&s&&!xn(o,r.rootName)&&o.add(yi(s));let l=a.VIEWS.find(c=>c.id==="link"+r.floor);l&&(l.cn=r.floor+"F \u53CC\u5854\u6865\u5ECA",l.sub="\u65B9\u6848A \xB7 2.4m\u901A\u884C\u5E26 \xB7 \u4E24\u7AEF\u6ED1\u52A8\u652F\u5EA7",l.note=Ct+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}let i=new oe;i.name="R827_BRIDGE_OVERVIEW",i.userData.r7Twin=!0;for(let r of t.overviewRootNames||[]){let o=xn(a.models.whole,r);o&&i.add(yi(o))}i.visible=!1,n.add(i),a.models.p0overview=i,a.VIEWS.push({id:"p0overview",group:"\u6865\u5ECA",cn:"\u6865\u5ECA\u7ED3\u6784\u603B\u89C8",en:"22F / 25F SCHEME A",sub:"22F\u4E0E25F \xB7 \u6841\u67B6\u3001\u652F\u5EA7\u53CA\u4F38\u7F29\u7F1D",desc:"\u4E24\u5904\u6865\u5ECA\u65B9\u6848A\u6982\u5FF5\u8868\u8FBE\uFF1B\u53EF\u5207\u6362\u81F322F\u621625F\u67E5\u770B\u4E24\u5854\u63A5\u5165\u3002",stats:[["\u6865\u5ECA\u8DE8\u8DDD","\u7EA630m"],["\u901A\u884C\u5E26","2.4m"],["\u5FC5\u8981\u758F\u6563\u51FA\u53E3","\u4E0D\u8BA1\u5165"]],legend:[["#ad8760","\u6865\u5ECA\u4E0E\u6ED1\u52A8\u652F\u5EA7"]],note:Ct+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002"}),a.LABELS.p0overview=[];for(let r of["whole","a1whole","a2whole"]){let o=a.VIEWS.find(s=>s.id===r);o&&(o.sub="\u53CC\u5854\u4E0E\u4FDD\u7559\u7684\u697C\u5C42\u5E03\u5C40 \xB7 R8.2.7",o.note=Ct+"\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}}function Mi({api:a,select:e,apply:t}){let n=window.R827_DATA;if(!n)return;document.body.dataset.r827Shell="true";let i=document.createElement("style");i.textContent=Ls,document.head.append(i);let r=document.createElement("div");r.className="r827-header-actions",r.innerHTML='<button id="r827Navigation" class="r827-button" aria-expanded="false" aria-controls="r827NavigationPanel">\u5BFC\u822A</button><button id="r827Layers" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">\u56FE\u5C42</button><button id="r827Info" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">\u8BE6\u60C5</button>',V("header").append(r);let o=document.createElement("section");o.className="r827-commandbar",o.setAttribute("aria-label","\u5F53\u524D\u89C6\u56FE\u4E0E\u697C\u5C42\u9009\u62E9"),o.innerHTML='<div class="r827-context" aria-live="polite"><small id="r827Breadcrumb">\u6D77\u5E8F \xB7 \u53CC\u5854\u5EFA\u7B51</small><strong id="r827CurrentTitle">\u53CC\u5854\u6574\u680B\u603B\u89C8</strong><p id="r827CurrentPurpose">\u9009\u62E9\u5854\u697C\u548C\u697C\u5C42\uFF0C\u67E5\u770B\u7A7A\u95F4\u5E03\u5C40\u3002</p></div><div class="r827-selectors"><label><span>\u67E5\u770B\u8303\u56F4</span><select id="r827Tower" aria-label="\u9009\u62E9\u5854\u697C\u6216\u6865\u5ECA"><option value="overview">\u5EFA\u7B51\u603B\u89C8</option><option value="a1">A1 \u539F\u5854</option><option value="a2">A2 \u672A\u6765\u6298\u5E06</option><option value="bridges">\u53CC\u5854\u6865\u5ECA</option></select></label><label><span>\u697C\u5C42\u4E0E\u7528\u9014</span><select id="r827Floor" aria-label="\u9009\u62E9\u697C\u5C42\u4E0E\u7528\u9014"></select></label></div>',V(".layout").before(o);let s=document.createElement("div");s.className="r827-view-tools",s.setAttribute("aria-label","\u67E5\u770B\u6A21\u578B"),s.innerHTML='<button id="r827Perspective" class="r827-button" aria-pressed="true">\u7ACB\u4F53</button><button id="r827Top" class="r827-button" aria-pressed="false">\u4FEF\u89C6</button><button id="r827Front" class="r827-button" aria-pressed="false">\u6B63\u9762</button><i class="r827-divider"></i><button id="r827Reset" class="r827-button">\u590D\u4F4D</button><button id="r827Plan" class="r827-button">\u5E73\u9762\u56FE</button>',V("#stage").append(s);let l=document.createElement("span");l.className="r827-hint",l.textContent="\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E",V("#stage").append(l);let c=V(".side.left"),u=V(".side.right");c.id="r827NavigationPanel",u.id="r827InformationPanel";function h(w,O,g){let v=document.createElement("div");return v.className="r827-panel-heading",v.innerHTML="<h2>"+O+'</h2><button id="'+g+'" class="r827-button" aria-label="\u5173\u95ED'+O+'">\xD7</button>',w.prepend(v),V("#"+g)}h(c,"\u697C\u5C42\u5BFC\u822A","r827NavigationClose").onclick=k,h(u,"\u7A7A\u95F4\u4E0E\u56FE\u5C42","r827InfoClose").onclick=k,c.querySelectorAll(":scope>h2,:scope>.eyebrow").forEach(w=>w.hidden=!0);let f=V("#viewDetails"),d=document.createElement("details");d.className="r827-detail-fold",d.id="r827LegacyDetails",d.innerHTML="<summary>\u7A7A\u95F4\u8D44\u6599\u4E0E\u4E13\u9879\u5165\u53E3</summary>";for(let w of[...f.children])d.append(w);f.append(d);let p=document.createElement("section");p.className="r827-summary",p.innerHTML='<strong id="r827InfoTitle"></strong><p id="r827InfoPurpose"></p>',f.prepend(p);let m=document.createElement("div");m.className="r827-panel-actions",m.innerHTML='<button id="r827InfoPlan" class="r827-button">\u6253\u5F00\u672C\u5C42\u5E73\u9762\u56FE</button><a id="r827Special" class="r827-button" target="_blank" rel="noopener" href="'+Ns+'">\u6253\u5F00\u6865\u5ECA\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668 \u2197</a>',p.after(m);let x=document.createElement("details");x.className="r827-detail-fold",x.id="r827Professional",x.innerHTML='<summary>\u65B9\u6848\u72B6\u6001\u4E0E\u4E13\u4E1A\u590D\u6838</summary><p id="r827Withdrawal">\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\u3002\u4FDD\u7559\u65E2\u6709\u5BA2\u68AF\u4E0E\u697C\u5C42\u5E03\u5C40\uFF1B\u8D2F\u901A\u670D\u52A1\u68AF\u53CA\u540E\u52E4\u95ED\u73AF\u9700\u8981\u91CD\u65B0\u63D0\u51FA\u65B9\u6848\u3002</p><p id="r827Pending">'+Ct+"\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002</p><p>22\u201424F\u7F3A\u5B8C\u6574\u5E73\u9762\u6570\u636E\uFF1A\u4E0D\u4F5C\u4E3A\u5DF2\u5B8C\u6210\u7684\u8D27\u68AF\u51C0\u7A7A\u68C0\u67E5\u3002\u672C\u7248\u4E0D\u63D0\u4F9B\u8D27\u68AF\u9A8C\u6536\u6216\u8FD0\u8425\u7ED3\u8BBA\u3002</p>",m.after(x);let y=[...document.querySelectorAll("[data-panel-tab]")];y.forEach(w=>{w.textContent=w.dataset.panelTab==="controls"?"\u56FE\u5C42":"\u7A7A\u95F4\u8BE6\u60C5"});let E=document.createElement("details");E.className="r827-detail-fold",E.id="r827AdvancedControls",E.innerHTML="<summary>\u66F4\u591A\u663E\u793A\u4E0E\u4E13\u9879\u63A7\u5236</summary>";for(let w of[...V("#viewControls").children])w.id!=="r7-controls"&&E.append(w);V("#viewControls").append(E);let M=V("#labels")?.closest("label");M&&(M.firstChild.textContent="\u7A7A\u95F4\u6807\u7B7E",V("#viewControls").prepend(M));let S=document.createElement("dialog");S.id="r827PlanDialog",S.innerHTML='<div class="r827-plan-heading"><strong id="r827PlanTitle">\u5E73\u9762\u56FE</strong><button id="r827PlanClose" class="r827-button">\u5173\u95ED</button></div><img id="r827PlanImage" alt="\u5F53\u524D\u697C\u5C42\u5E73\u9762\u56FE"><p class="r827-load-note">\u6982\u5FF5\u5E73\u9762 \xB7 '+Ct+"</p>",document.body.append(S),V("#r827PlanClose").onclick=()=>S.close(),S.addEventListener("click",w=>{w.target===S&&S.close()});let A=w=>n.plans.find(O=>(O.viewId||O.id)===w),F=w=>w==="a1whole"?"a1":w.startsWith("a2")&&w!=="a2core"?"a2":w.startsWith("link")||w==="p0overview"?"bridges":["whole","campus","section","floorcut","lifts","a2core","underground"].includes(w)?"overview":"a1",b=w=>{let O=A(w);return O?O.floor:{b2:-2,b1:-1,ground:1,restaurant2:2,conference3:3,wellness4:4,innovation5:5,innovation6:6,client7:7,research8:8,office:12,hotel21:21,hotel:22,hotel23:23,hotel24:24,bar:25,roof:26}[w]??Number(w.match(/(?:rental|a2f|link)(\d+)/)?.[1]||0)},T="overview";function P(w){let O=a.VIEWS.filter(g=>w==="overview"?["whole","a1whole","a2whole","campus","section","floorcut","a2core"].includes(g.id):w==="bridges"?["p0overview","link13","link22","link23","link24","link25"].includes(g.id):w==="a2"?g.id==="a2whole"||/^a2(?:f\d+|b[12])$/.test(g.id):F(g.id)==="a1"&&!["store","cafe","r6local","r6podium","r5ground"].includes(g.id));return w==="a1"&&O.unshift(a.VIEWS.find(g=>g.id==="a1whole")),(w==="a1"||w==="a2")&&O.sort((g,v)=>g.id.endsWith("whole")?-1:v.id.endsWith("whole")?1:b(g.id)-b(v.id)),O.filter(Boolean)}function N(w){V("#r827Floor").replaceChildren(...P(w).map(O=>{let g=document.createElement("option"),v=A(O.id);return g.value=O.id,g.textContent=v?bi(v.floor)+" \xB7 "+v.name[0]:O.cn,g}))}function k(){document.body.classList.remove("r827-navigation-open","r827-panel-open","drawer-open","panel-hidden","focus"),u.classList.remove("panel-open"),V("#r827Navigation").setAttribute("aria-expanded","false"),V("#r827Layers").setAttribute("aria-expanded","false"),V("#r827Info").setAttribute("aria-expanded","false")}function J(w){let O=V("#"+(w==="navigation"?"r827Navigation":w==="controls"?"r827Layers":"r827Info")),g=O.getAttribute("aria-expanded")!=="true";k(),g&&(document.body.classList.add(w==="navigation"?"r827-navigation-open":"r827-panel-open"),O.setAttribute("aria-expanded","true"),w!=="navigation"&&y.find(v=>v.dataset.panelTab===w).click())}V("#r827Navigation").onclick=()=>J("navigation"),V("#r827Layers").onclick=()=>J("controls"),V("#r827Info").onclick=()=>J("details");function Y(w){e(w),k(),me(),history.replaceState(null,"","#"+w)}V("#r827Tower").onchange=w=>{T=w.target.value,N(T),Y({overview:"whole",a1:"a1whole",a2:"a2whole",bridges:"p0overview"}[T])},V("#r827Floor").onchange=w=>Y(w.target.value);function X(w="persp"){a.state.view==="p0overview"?a.frame(w):a.state.view.startsWith("a2")||a.state.view.startsWith("link")||["whole","a1whole","campus","floorcut","underground","b1","b2"].includes(a.state.view)?window.HAIXU_R7?.refit(w):a.frame(w),document.body.dataset.r827Camera=w;for(let[O,g]of[["r827Perspective","persp"],["r827Top","top"],["r827Front","south"]])V("#"+O).setAttribute("aria-pressed",String(w===g))}V("#r827Perspective").onclick=()=>X("persp"),V("#r827Top").onclick=()=>X("top"),V("#r827Front").onclick=()=>X("south"),V("#r827Reset").onclick=()=>X("persp");function Q(){let w=a.state.view,O=A(w),g=O?(O.tower||"A2")+" "+bi(O.floor)+" \xB7 "+O.name[0]:a.VIEWS.find(I=>I.id===w)?.cn;return O?.drawingUrl?{url:O.drawingUrl,title:g}:w==="p0overview"?{url:"/drawings/R827/p0-overview.svg",title:g}:w==="whole"||w==="campus"?{url:"/drawings/campus-ground-r71.svg",title:g}:{url:window.FLOOR_DRAWINGS?.find(I=>I.id===w&&I.drawingVersion!=="R8.2.6"&&!I.url.includes("/R826/"))?.url||null,title:g}}function ae(){let w=Q();w.url&&(V("#r827PlanTitle").textContent=w.title||"\u5F53\u524D\u5E73\u9762",V("#r827PlanImage").src=w.url,S.showModal(),document.body.dataset.r827Drawing=a.state.view)}V("#r827Plan").onclick=ae,V("#r827InfoPlan").onclick=ae;let q=null;function me(){let w=a.state.view,O=A(w),g=a.VIEWS.find(se=>se.id===w),v=F(w);T=v,V("#r827Tower").value=v,N(v),V("#r827Floor").value=w,q!==w&&(q=w,V("#labels").checked=["whole","a1whole","a2whole","campus"].includes(w),V("#labels").dispatchEvent(new Event("change",{bubbles:!0})),X("persp"));let I=O?.tower||(/^a2/.test(w)?"A2":v==="a1"?"A1":v==="bridges"?"A1 \u21C4 A2":"\u53CC\u5854");V("#r827Breadcrumb").textContent=I+" / "+(O?bi(O.floor):v==="bridges"?"\u6865\u5ECA":"\u5EFA\u7B51\u603B\u89C8")+(v==="bridges"?" \xB7 "+Ct:""),V("#r827CurrentTitle").textContent=g?.cn||w,V("#r827CurrentPurpose").textContent=O?.designTheme||g?.sub||"\u67E5\u770B\u697C\u5C42\u5E03\u5C40",V("#r827InfoTitle").textContent=g?.cn||w,V("#r827InfoPurpose").textContent=O?.name[0]||g?.desc||"",V("#r827Special").href=Ns+"#"+(O?.id||(["link22","link25","p0overview"].includes(w)?w:"p0overview"));let W=V("#detail");W.href=V("#r827Special").href,W.textContent="\u6253\u5F00\u6865\u5ECA\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668",W.hidden=!1;let H=!!Q().url;V("#r827Plan").disabled=!H,V("#r827InfoPlan").disabled=!H,V("#r827Plan").title=H?"\u67E5\u770B\u5F53\u524D\u5E73\u9762\u56FE":"\u8BE5\u89C6\u56FE\u6682\u65E0\u5B8C\u6574\u5E73\u9762\u56FE";let $=V("#campusBreadcrumb");$&&($.textContent=V("#r827Breadcrumb").textContent)}V(".campus-summary").textContent="\u9009\u62E9\u5854\u697C\uFF0C\u518D\u6309\u697C\u5C42\u67E5\u770B";for(let w of["r82Review","r81Permissions"]){let O=V("#"+w);O&&(O.hidden=!0)}let ie=["panelToggle","layersButton","mobileFloors"];for(let w of ie)V("#"+w).onclick=()=>J(w==="mobileFloors"?"navigation":w==="layersButton"?"controls":"details");new MutationObserver(()=>{me()}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let G=0;new ResizeObserver(()=>{cancelAnimationFrame(G),G=requestAnimationFrame(()=>X(document.body.dataset.r827Camera||"persp"))}).observe(V("#stage")),document.addEventListener("keydown",w=>{w.key==="Escape"&&k()}),new MutationObserver(()=>{if(document.body.dataset.r7Error){let w=V("#loading");w.hidden=!1,w.classList.add("r827-error"),w.replaceChildren();let O=document.createElement("strong");O.textContent="\u6A21\u578B\u52A0\u8F7D\u672A\u5B8C\u6210";let g=document.createElement("p");g.className="r827-load-note",g.textContent="\u8BF7\u91CD\u65B0\u52A0\u8F7D\u9875\u9762\u3002\u82E5\u4ECD\u5931\u8D25\uFF0C\u53EF\u4F7F\u7528\u79BB\u7EBF\u67E5\u770B\u5668\u3002";let v=document.createElement("button");v.className="r827-button",v.textContent="\u91CD\u65B0\u52A0\u8F7D",v.onclick=()=>location.reload(),w.append(O,g,v)}}).observe(document.body,{attributes:!0,attributeFilter:["data-r7-error"]});let re=Ds({api:a,root:V("#stage"),dialog:S});t(),k(),me(),window.HAIXU_R827_UI={select:Y,fit:X,sync:me,closePanels:k,openPlan:ae,renderCadence:re},window.HAIXU_R827=n,document.body.dataset.r827Ready="true"}var nu=a=>document.querySelector(a);function wi(a){let e=a?.interiorUpdates||[],t=a?.interiorLighting||[];return{updates:e,lights:t,updated:e.length>0||t.length>0,text:e.length||t.length?`${e.length} \u7EC4\u5BB6\u5177\u6DF1\u5316 \xB7 ${t.length} \u7EC4\u706F\u5177\u7EC4\u4EF6`:"\u672C\u5C42\u672C\u7248\u672A\u4FEE\u6539\u5BA4\u5185\u73AF\u5883\uFF0C\u6CBF\u7528\u65E2\u6709\u5E03\u5C40\u3002"}}function Fr(a,e){let t=wi(e);a.dataset.updateCount=String(t.updates.length),a.dataset.lightingCount=String(t.lights.length),a.querySelector("[data-interior-summary]").textContent=t.text;let n=a.querySelector("[data-interior-list]");n.replaceChildren();for(let i of t.updates){let r=document.createElement("li");r.textContent=(i.name||i.type||i.id)+"\uFF1A"+(i.summary||i.description||"\u5BB6\u5177\u4E0E\u914D\u5957\u7EC6\u8282\u66F4\u65B0"),n.append(r)}if(t.lights.length){let i=document.createElement("li");i.textContent="\u706F\u5177\u72EC\u7ACB\u663E\u793A\uFF0C\u5173\u95ED\u5929\u82B1\u4ECD\u53EF\u67E5\u770B\uFF1B\u706F\u5177\u4F4D\u7F6E\u4E0E\u53D1\u5149\u6750\u8D28\u5C5E\u4E8E\u6982\u5FF5\u8868\u8FBE\uFF0C\u7167\u5EA6\u4E0E\u5B89\u88C5\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002",n.append(i)}return t}function vn({api:a}){for(let e of Object.values(a.models))e.traverse(t=>{t.userData.r828&&t.userData.role==="interiorLighting"&&(t.visible=!!a.state.lighting)});for(let e of["#r828Lighting","#lighting",'[data-r7="lighting"]']){let t=nu(e);t&&(t.checked=!!a.state.lighting)}}var Us="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",iu="/special/\u6D77\u5E8F_R8.2.8_\u529E\u516C\u5BA4\u5185\u73AF\u5883_\u4E13\u9879\u67E5\u770B\u5668.html",ce=a=>document.querySelector(a);function Fs(a,e){let t=window.R827_DATA;window.R827_DATA=a;try{return e()}finally{window.R827_DATA=t}}function Os({api:a,label:e}){let t=window.R828_DATA;if(t){Fs(t,()=>Si({api:a,label:e}));for(let n of t.plans){let i=n.viewId||n.id,r=a.VIEWS.find(s=>s.id===i);if(!r)continue;let o=wi(n);o.updated&&(r.cn=`${n.tower} ${n.floor}F ${n.designTheme||n.name[0]}`,r.sub=(n.interiorTheme||"\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316")+" \xB7 "+o.text,r.desc=n.name[0]+"\u3002\u672C\u7248\u6DF1\u5316\u65E2\u6709\u529F\u80FD\u5355\u5143\u7684\u5BB6\u5177\u3001\u706F\u5177\u548C\u914D\u5957\u7EC6\u8282\uFF1B\u56FA\u5B9A\u5DE5\u4F4D\u3001\u7ED3\u6784\u548C\u65E2\u6709\u901A\u9053\u4FDD\u6301\u539F\u5E03\u5C40\u3002",r.note=Us+"\uFF1B\u5B8C\u6574\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u7167\u5EA6\u3001\u58F0\u5B66\u53CA\u5B89\u88C5\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002")}for(let n of["whole","a1whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2.8 \xB7 \u53CC\u5854\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316",i.note=Us+"\uFF1BSV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\uFF0C\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002")}}}function Bs({api:a,select:e,apply:t}){let n=window.R828_DATA;if(!n)return;a.state.lighting=!0,Fs(n,()=>Mi({api:a,select:e,apply:t}));let i=window.HAIXU_R827_UI,r=()=>n.plans.find(p=>(p.viewId||p.id)===a.state.view);document.body.dataset.r828Shell="true";let o=document.createElement("style");o.textContent=".r828-interior-updates{margin:14px 0;padding:13px;border:1px solid #cbd8cb;border-radius:10px;background:#eff4e9}.r828-interior-updates h3{margin:0 0 8px;font-size:13px}.r828-interior-updates p,.r828-interior-updates li{font-size:12px;line-height:1.7;color:#526c5e}.r828-interior-updates ul{padding-left:18px;margin:8px 0}.r828-lighting-control{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;background:#edf3e7;border-radius:9px;margin:8px 0}.r828-lighting-control input{accent-color:#315b4d;width:17px;height:17px}",document.head.append(o);let s=document.createElement("section");s.id="r828InteriorUpdates",s.className="r828-interior-updates",s.innerHTML='<h3>\u672C\u7248\u5BA4\u5185\u66F4\u65B0</h3><p id="r828InteriorSummary" data-interior-summary></p><ul id="r828InteriorList" data-interior-list></ul><button id="r828InteriorFocus" class="r827-button">\u8FD1\u770B\u672C\u7248\u66F4\u65B0</button>',ce("#r827Professional").before(s);let l=document.createElement("label");l.className="r828-lighting-control",l.innerHTML='<span>\u706F\u5177\u4E0E\u5DE5\u4F5C\u7167\u660E</span><input id="r828Lighting" type="checkbox" checked>',ce("#viewControls").prepend(l);function c(p){a.state.lighting=p;let m=ce("#lighting");m&&(m.checked=p,m.dispatchEvent(new Event("change",{bubbles:!0})));let x=ce('[data-r7="lighting"]');x&&(x.checked=p),ce("#r828Lighting").checked=p,t(),vn({api:a}),i.renderCadence.invalidate("interior-lighting")}ce("#r828Lighting").onchange=p=>c(p.target.checked);function u(){let p=r(),m=p?.focusViews?.INTERIOR;m&&(a.state.ceiling=!1,ce("#ceiling").checked=!1,ce("#ceiling").dispatchEvent(new Event("change",{bubbles:!0})),c(!0),a.controls.target.fromArray(m.target),a.camera.position.fromArray(m.position),a.camera.lookAt(a.controls.target),a.controls.update(),a.camera.updateMatrixWorld(!0),document.body.dataset.r828Focus="INTERIOR",i.renderCadence.invalidate("interior-focus"))}ce("#r828InteriorFocus").onclick=u;function h(){let p=r(),m=Fr(s,p);ce("#r828InteriorFocus").hidden=!p?.focusViews?.INTERIOR,s.hidden=!p,ce("#r828Lighting").checked=!!a.state.lighting;let x=new Set;for(let M of[...ce("#r827Floor").options])x.has(M.value)?M.remove():x.add(M.value);let y=a.state.view,E=iu+"#"+(p?.id||(["link22","link25","p0overview"].includes(y)?y:"p0overview"));ce("#r827Special").href=E,ce("#r827Special").textContent="\u6253\u5F00\u529E\u516C\u5BA4\u5185\u73AF\u5883\u4E13\u9879\u67E5\u770B\u5668 \u2197",ce("#detail").href=E,ce("#detail").textContent="\u6253\u5F00\u672C\u7248\u5BA4\u5185\u4E0E\u697C\u5C42\u4E13\u9879\u67E5\u770B\u5668",ce("#r827Withdrawal").textContent="SV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\u3002\u672C\u7248\u66F4\u65B0\u53CC\u5854\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\uFF1B\u8D2F\u901A\u670D\u52A1\u68AF\u4E0E\u65E5\u5E38\u540E\u52E4\u95ED\u73AF\u4ECD\u5F85\u53E6\u63D0\u65B9\u6848\u3002",m.updated&&(ce("#r827CurrentPurpose").textContent=(p.interiorTheme||"\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316")+" \xB7 "+m.text)}function f(){i.sync(),h()}let d=()=>{if(a.state.view!=="p0overview")return i.openPlan();ce("#r827PlanTitle").textContent="R8.2.8 \xB7 \u6865\u5ECA\u7ED3\u6784\u603B\u89C8",ce("#r827PlanImage").src="/drawings/R828/p0-overview.svg",ce("#r827PlanDialog").showModal(),document.body.dataset.r827Drawing=a.state.view};ce("#r827Plan").onclick=d,ce("#r827InfoPlan").onclick=d,new MutationObserver(h).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-lighting"]}),document.addEventListener("change",p=>{(p.target.id==="lighting"||p.target.dataset.r7==="lighting")&&(ce("#r828Lighting").checked=!!a.state.lighting)}),c(!0),h(),window.HAIXU_R828_UI={...i,sync:f,openPlan:d,focusInterior:u},window.HAIXU_R828=n,document.body.dataset.r828Ready="true"}var Or="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",ks="/special/\u6D77\u5E8F_R8.2.6_P0\u5B9E\u65BD_\u4E13\u9879\u67E5\u770B\u5668.html",ru=(a,e)=>a.getObjectByName(e)||a.getObjectByName(ne.sanitizeNodeName(e));function yn(a){a.updateWorldMatrix(!0,!0);let e=a.clone(!0);return e.matrixAutoUpdate=!1,e.matrix.copy(a.matrixWorld),e}function zs({api:a,label:e}){let t=window.R826_DATA;if(!t)return;let n=a.models.whole.parent,i=new Map,r=new Set([...t.plans.flatMap(l=>[l.rootName,l.coreSource]),...t.overviewRootNames,...t.bridge.bridges.map(l=>l.rootName)].filter(Boolean).map(l=>ne.sanitizeNodeName(l)));a.models.whole.traverse(l=>{r.has(l.name)&&!i.has(l.name)&&i.set(l.name,l)});let o=l=>i.get(l)||i.get(ne.sanitizeNodeName(l));for(let l of t.plans){let c=a.VIEWS.find(d=>d.id===l.viewId),u=o(l.rootName);if(!c||!u)continue;let h=a.models[l.viewId],f="R826_SV1_"+(l.floor<0?"B"+Math.abs(l.floor):l.floor+"F");if(h?.getObjectByName(f))h.userData.r7Twin=!0;else{if(h=new oe,h.name="R826_"+l.id,h.userData.r7Twin=!0,h.add(yn(u)),l.coreSource){let d=o(l.coreSource);d&&!h.getObjectByName(l.coreSource)&&h.add(yn(d))}h.visible=!1,a.models[l.viewId]?.parent?.remove(a.models[l.viewId]),a.models[l.viewId]=h,n.add(h)}c.sub="R8.2.6 \xB7 SV1\u540E\u52E4\u4E95\u9053\u4E0E\u79FB\u4F4D\u68C0\u67E5",c.note="\u6982\u5FF5\u51E0\u4F55\u8868\u8FBE\uFF1B"+Or+"\u300222\u201424F\u4E95\u9053\u5360\u7528\u4E0E\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\uFF0C\u697C\u677F\u5F00\u6D1E\u3001\u5E95\u5751\u3001\u524D\u5BA4\u53CA\u5B9E\u9645\u8FD0\u8425\u4ECD\u5F85\u786E\u8BA4\u3002",l.labels?.length&&(a.LABELS[l.viewId]=l.labels.map(d=>e(d.cn,d.en,d.at)))}for(let l of["link22","link25","a2whole","floorcut","section","campus","b1","b2"]){let c=a.models[l];if(!c)continue;let u=new Map,h=new Set([...t.plans.map(f=>f.rootName),"LINK_22F","LINK_25F"]);c.traverse(f=>{h.has(f.name)&&!u.has(f.name)&&u.set(f.name,f)});for(let f of h){let d=u.get(f),p=o(f),m=Number(f.match(/^A2_(\d+)F$/)?.[1]),x=f.match(/^A2_(B[12])$/)?.[1],y=m?"R826_SV1_"+m+"F":x?"R826_SV1_"+x:null;if(d&&p&&d!==p&&!(y&&d.getObjectByName(y))){let E=d.parent;E&&(E.remove(d),E.add(yn(p)))}}}for(let l of t.bridge.bridges||[]){let c=a.models["link"+l.floor],u=o(l.rootName);c&&u&&!ru(c,l.rootName)&&c.add(yn(u))}let s=new oe;s.name="R826_P0_OVERVIEW",s.userData.r7Twin=!0;for(let l of t.overviewRootNames||[]){let c=o(l);c&&s.add(yn(c))}s.visible=!1,n.add(s),a.models.p0overview=s,a.VIEWS.push({id:"p0overview",group:"R8.2.6 P0",cn:"P0\u4E95\u9053\u4E0E\u6865\u5ECA\u4E13\u9879\u603B\u89C8",en:"SV1 & SCHEME A",sub:"3\xD73m\u4E95\u9053 \xB7 22F/25F\u4E24\u7AEF\u6ED1\u52A8\u652F\u5EA7",desc:"\u6982\u5FF5\u4E95\u9053\u3001\u5E95\u5751\u3001\u51B2\u9876\u3001\u5C42\u95E8\u3001\u540E\u52E4\u8DEF\u5F84\u4E0E\u6865\u5ECA\u652F\u627F\u8868\u8FBE\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002",stats:[["\u4E95\u9053\u5E73\u9762","3\xD73m"],["\u6865\u5185\u901A\u884C\u5E26","2.4m"],["A2 22\u201424F","\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6"]],legend:[["#5c9385","SV1\u6982\u5FF5\u4F53\u91CF"],["#ad8760","\u6865\u5ECA\u652F\u627F\u793A\u610F"]],note:Or+"\uFF1B\u672A\u53D6\u5F97\u5DE5\u7A0B\u786E\u8BA4\u6216\u8FD0\u8425\u8BB8\u53EF\u3002"}),a.LABELS.p0overview=[];for(let l of["whole","a1whole","a2whole","link22","link25"]){let c=a.VIEWS.find(u=>u.id===l);c&&(c.sub="R8.2.6 \xB7 SV1\u4E0E\u6865\u5ECA\u65B9\u6848A\u6982\u5FF5\u5B9E\u65BD",c.note=Or+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\u3002")}}function Vs({api:a,select:e,apply:t}){let n=window.R826_DATA;if(!n)return;let i=document.createElement("details");i.id="r826P0",i.open=!0,i.innerHTML='<summary>R8.2.6 / P0\u4E13\u9879</summary><p>\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><p>\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002</p><button id="r826Overview">\u67E5\u770B\u4E95\u9053\u4E0E\u6865\u5ECA\u603B\u89C8</button><button id="r826Landing">\u672C\u5C42SV1\u5385\u95E8\u8FD1\u770B</button><a id="r826Special" target="_blank">\u6253\u5F00P0\u4E13\u9879\u67E5\u770B\u5668</a><p><a id="r826Plan" target="_blank">\u67E5\u770B\u672C\u5C42P0\u5E73\u9762</a></p>',document.querySelector("#viewDetails").prepend(i),document.querySelector("#r826Special").href=ks,document.querySelector("#r826Overview").onclick=()=>{e("p0overview"),a.controls.target.set(60,55,-8),a.camera.position.set(-70,135,150),a.camera.lookAt(a.controls.target),a.controls.update()},document.querySelector("#r826Landing").onclick=()=>{let s=n.plans.find(c=>c.viewId===a.state.view);if(!s)return;a.state.ceiling=!1,a.state.lighting=!1,t();let l=s.p0?.landing?.door?.face==="NORTH";a.controls.target.set(70.5,s.elevation+1.5,l?-16:-14.5),a.camera.position.set(76,s.elevation+8,l?-21:-9),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r826Focus="SV1"};let r=document.createElement("dialog");r.id="r826PlanDialog",r.style.cssText="width:min(1100px,92vw);max-height:90vh;overflow:auto;border:1px solid #b8cec5;background:#fafbf6",r.innerHTML='<button id="r826PlanClose">\u5173\u95ED</button><p>R8.2.6 P0\u6982\u5FF5\u5E73\u9762 \xB7 \u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><img id="r826PlanImage" alt="R8.2.6 P0\u5E73\u9762" style="width:100%;height:auto">',document.body.append(r),document.querySelector("#r826PlanClose").onclick=()=>r.close(),document.querySelector("#r826Plan").onclick=s=>{s.preventDefault(),document.querySelector("#r826PlanImage").src=s.currentTarget.href,r.showModal()};function o(){let s=n.plans.find(u=>u.viewId===a.state.view),l=["link22","link25"].includes(a.state.view);document.querySelector("#r826Landing").hidden=!s||l,document.querySelector("#r826Plan").href=s?.drawingUrl||"/drawings/R826/"+(l?a.state.view:"p0-overview")+".svg";let c=document.querySelector("#detail");(s||l||a.state.view==="p0overview")&&(c.hidden=!1,c.style.display="",c.href=ks+"#"+(s?.id||(l?a.state.view:"p0overview")),c.textContent="\u6253\u5F00R8.2.6 P0\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R826=n,document.body.dataset.r826Ready="true",o()}function Hs({api:a,label:e}){let t=window.R823_DATA;if(t){for(let n of t.plans){let i=n.viewId,r=a.VIEWS.find(c=>c.id===i),o=a.models.whole.getObjectByName(n.rootName);if(!r||!o)throw Error("R823 office view missing "+i);let s=new oe;if(s.name="R823_"+n.id,s.userData.r7Twin=!0,s.add(o.clone(!0)),n.coreSource){let c=a.models.whole.getObjectByName(n.coreSource);if(c){let u=c.clone(!0);u.userData.category="core",s.add(u)}}s.visible=!1;let l=a.models[i];l?.parent?.remove(l),a.models[i]=s,a.models.whole.parent.add(s),Br(s,n),r.sub="R8.2.3 \xB7 \u79D1\u6280\u529E\u516C\u5BB6\u5177\u4E0E\u7EC6\u8282\u5347\u7EA7"+(n.sharedCollaborationSeatsAdded?" \xB7 \u56E2\u961F\u5DE5\u4F5C\u8231":""),r.desc+=" \u66F2\u7EBF\u684C\u9762\u3001\u7CBE\u4FEE\u5EA7\u6905\u3001\u4EFB\u52A1\u706F\u3001\u81EA\u7136\u6750\u6599\u4E0E\u529E\u516C\u914D\u5957\uFF1B\u4FDD\u7559\u65E2\u6709\u7528\u9014\u3001\u56FA\u5B9A\u7F16\u5236\u3001\u7ED3\u6784\u53CA\u516C\u5171\u4EA4\u901A\u3002",r.note="\u5BB6\u5177\u4E0E\u6240\u58F0\u660E\u7A7A\u95F4\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4EBA\u4F53\u5DE5\u5B66\u3001\u5382\u5BB6\u8C03\u6574\u8303\u56F4\u3001\u58F0\u5B66\u3001\u7167\u660E\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002",n.labels.length?a.LABELS[i]=n.labels.map(c=>e(c.cn,c.en,c.at)):a.LABELS[i]=(a.LABELS[i]||[]).map(c=>({...c,at:new _(c.at.x,c.at.y<5?c.at.y+n.elevation:c.at.y,c.at.z)}))}for(let n of["whole","a1whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2.3 \xB7 \u53CC\u5854\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7 \xB7 \u9152\u5E97\u4E0E\u5546\u4E1A\u4FDD\u7559")}}}function Gs({api:a}){if(!window.R823_DATA)return;let e=document.createElement("details");e.id="r823Office",e.innerHTML='<summary>\u79D1\u6280\u529E\u516C\u7A7A\u95F4 / WORKPLACE</summary><p id="r823Intro"></p><select id="r823Focus"></select><p style="font-size:11px">\u5171\u4EAB\u534F\u4F5C\u5E2D\u4E0D\u8BA1\u5165\u5458\u5DE5\u7F16\u5236\u3002\u72EC\u7ACB\u529E\u516C\u5BA4\u548C\u516C\u5171\u73AF\u5ECA\u4FDD\u6301\u539F\u6709\u8FB9\u754C\u3002</p>',document.querySelector("#viewDetails").prepend(e);let t={W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u53CC\u5E2D\u4E13\u6CE8",WORKSTATION:"\u529E\u516C\u5BB6\u5177\u7EC6\u8282"};function n(){let i=window.R823_DATA.plans.find(s=>s.viewId===a.state.view);if(e.hidden=!i,!i)return;document.querySelector("#r823Intro").textContent=i.sharedCollaborationSeatsAdded?"\u5F00\u653E\u56E2\u961F\u90BB\u91CC\uFF0B\u5B89\u9759\u4E13\u6CE8\uFF0B\u4E24\u4EBA\u5171\u4EAB\u534F\u4F5C\uFF0C\u914D\u5907\u5496\u5561\u3001\u9605\u8BFB\u548C\u4F11\u606F\u3002":"\u4FDD\u7559\u672C\u5C42\u72EC\u7ACB\u4F01\u4E1A\u5E03\u5C40\uFF0C\u63D0\u5347\u684C\u6905\u3001\u4EFB\u52A1\u7167\u660E\u53CA\u6750\u6599\u7EC6\u8282\u3002";let r=document.querySelector("#r823Focus");r.innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(i.focusViews||{}).map(s=>`<option value="${s}">${t[s]||s}</option>`).join("");let o=document.querySelector("#detail");o.hidden=!1,o.style.display="",o.href="/special/\u6D77\u5E8F_R8.2.3_\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7_\u4E13\u9879\u67E5\u770B\u5668.html#"+i.id,o.textContent="\u6253\u5F00\u672C\u5C42\u79D1\u6280\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r823Focus").onchange=i=>{let r=window.R823_DATA.plans.find(s=>s.viewId===a.state.view),o=r.focusViews[i.target.value];o&&(a.state.ceiling=!1,a.state.lighting=!1,window.HAIXU_R7?.apply(),a.controls.target.fromArray(o.target),a.camera.position.fromArray(o.position),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r823Focus=i.target.value)},new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R823=window.R823_DATA,document.body.dataset.r823Ready="true",n()}function Br(a,e){if(a.getObjectByName("R823_OFFICE_REVIEW"))return;a.updateWorldMatrix(!0,!1);let t=new oe;t.name="R823_OFFICE_REVIEW",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);let n=new oe;n.userData.category="routes",n.visible=!1;let i=new oe;i.userData.category="clearances",i.visible=!1,t.add(n,i);let r=(o,s,l)=>{let c=new Ge([[s[0],s[1]],[s[2],s[1]],[s[2],s[3]],[s[0],s[3]]].map(h=>new C(...h))),u=new Te(new Et(c),new De({color:l,transparent:!0,opacity:.23,side:_n,depthWrite:!1}));u.rotation.x=Math.PI/2,u.position.y=e.elevation+.045,o.add(u)};for(let o of e.items||[])for(let s of o.operationRects||o.operationRect?[...o.operationRects||[o.operationRect]]:[])r(i,s,"#b99a62");for(let o of(e.routes||[]).filter(s=>s.id==="TEAM_RETREAT_APPROACH"||e.executiveOffices))for(let s=1;s<o.points.length;s++){let l=o.points[s-1],c=o.points[s],u=Math.abs(l[0]-c[0])<1e-5,h=o.width/2,f=u?[l[0]-h,Math.min(l[1],c[1]),l[0]+h,Math.max(l[1],c[1])]:[Math.min(l[0],c[0]),l[1]-h,Math.max(l[0],c[0]),l[1]+h];r(n,f,"#549989")}}function Ws({api:a,label:e}){let t=window.R824_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(s=>s.id===n.viewId),r=a.models[n.viewId];if(!i||!r)throw Error("Office view unavailable "+n.viewId);let o=r.getObjectByName("R823_OFFICE_REVIEW");o?.parent.remove(o),Br(r,n),i.cn=`${n.tower} ${n.floor}F ${n.id==="a2f20"?n.name[0]:n.designTheme}`,i.en=n.id==="a2f20"?n.name[1]:"Distinct workplace / "+n.name[1],i.sub=n.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 \xB7 CEO / CTO \xB7 16\u5E2D\u8463\u4E8B\u4F1A \xB7 10\u4E2A\u56FA\u5B9A\u5C97\u4F4D":`${n.newFeatureCount}\u7EC4\u65B0\u589E\u5B9E\u7528\u8BBE\u65BD \xB7 ${n.teamLayoutChanges.length}\u7EC4\u56E2\u961F\u91CD\u6392 \xB7 ${n.designTheme}`,i.desc="\u672C\u5C42\u72EC\u7ACB\u7684\u5BB6\u5177\u4E0E\u914D\u5957\u5E03\u5C40\uFF1B\u4FDD\u7559\u5854\u697C\u3001\u6838\u5FC3\u7B52\u3001\u5916\u56F4\u5E55\u5899\u4E0E\u516C\u5171\u4EA4\u901A\u3002"+(n.id==="a2f20"?"\u603B\u90E8\u9AD8\u7BA1\u53CA\u7ECF\u6838\u9A8C\u7684\u53D7\u9080\u8BBF\u5BA2\uFF1B\u897F\u4FA7\u72EC\u7ACB\u5185\u90E8\u8D70\u5ECA\u901A\u8FBE\u516D\u95F4\u4E3B\u7BA1\u529E\u516C\u5BA4\uFF0C\u53E6\u8BBECEO\u3001CTO\u4E0E\u8463\u4E8B\u4F1A\u8BAE\u5BA4\u3002":"\u4E0D\u540C\u7684\u56E2\u961F\u6392\u5217\u3001\u9605\u8BFB\u3001\u534F\u4F5C\u3001\u8336\u6C34\u3001\u50A8\u7269\u548C\u4F11\u606F\u7EC4\u5408\u3002"),n.id==="a2f20"&&(i.stats=[["\u9AD8\u7BA1\u529E\u516C\u5BA4","8\u95F4"],["\u8463\u4E8B\u4F1A\u5E2D\u4F4D","16\u5E2D"],["\u9AD8\u7BA1\u4E0E\u79D8\u4E66\u56FA\u5B9A\u5C97\u4F4D","10"]]),i.note="\u5BB6\u5177\u4E0E\u95E8\u6D1E\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u5B8C\u6574\u758F\u6563\u3001\u65E0\u969C\u788D\u3001\u58F0\u5B66\u3001\u7167\u5EA6\u3001\u65B0\u98CE\u53CA\u8BBE\u5907\u5B89\u88C5\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",a.LABELS[n.viewId]=n.labels.map(s=>e(s.cn,s.en,s.at))}for(let n of["whole","a1whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2.4 \xB7 32\u5C42\u4E0D\u540C\u529E\u516C\u5E03\u5C40 \xB7 A2 20F\u9AD8\u7EA7\u7BA1\u7406\u5C42")}}}function Xs({api:a}){if(!window.R824_DATA)return;let e=document.querySelector("#r823Office");e&&(e.style.display="none");let t=document.createElement("details");t.id="r824Workplace",t.open=!0,t.innerHTML='<summary>\u5206\u5C42\u529E\u516C / DISTINCT WORKPLACES</summary><p id="r824Program"></p><select id="r824Focus"></select><p id="r824Capacity"></p><a id="r824Drawing" target="_blank">\u67E5\u770B\u672C\u5C42\u66F4\u65B0\u5E73\u9762 / FLOOR PLAN</a>',document.querySelector("#viewDetails").prepend(t);let n=document.createElement("dialog");n.id="r824PlanDialog",n.style.cssText="width:min(1100px,92vw);max-height:90vh;border:1px solid #b8cec5;border-radius:12px;background:#fafbf6;padding:18px",n.innerHTML='<button id="r824PlanClose" style="float:right">\u5173\u95ED / Close</button><p id="r824PlanTitle"></p><img id="r824PlanImage" alt="\u672C\u5C42\u7C73\u5236\u5BB6\u5177\u5E73\u9762 / Metric furniture plan" style="display:block;width:100%;height:auto">',document.body.append(n),document.querySelector("#r824PlanClose").onclick=()=>n.close();function i(s){document.querySelector("#r824PlanTitle").textContent=s.tower+" "+s.floor+"F \xB7 "+s.designTheme,document.querySelector("#r824PlanImage").src=s.drawingUrl,n.showModal()}document.addEventListener("click",s=>{if(s.target.closest("button")?.textContent.trim()!=="\u56FE\u7EB8")return;let c=window.R824_DATA.plans.find(u=>u.viewId===a.state.view);c&&(s.preventDefault(),s.stopImmediatePropagation(),i(c))},!0),document.querySelector("#r824Drawing").onclick=s=>{let l=window.R824_DATA.plans.find(c=>c.viewId===a.state.view);l&&(s.preventDefault(),i(l))};let r={NEW_AMENITY:"\u672C\u5C42\u65B0\u589E\u8BBE\u65BD",W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u5B89\u9759\u4E13\u6CE8",WORKSTATION:"\u5BB6\u5177\u7EC6\u8282",BOARD:"\u8463\u4E8B\u4F1A\u8BAE\u5BA4",CEO:"CEO\u529E\u516C\u5BA4",DIRECTORS:"\u4E3B\u7BA1\u529E\u516C\u5BA4",RECEPTION:"\u79D8\u4E66\u4E0E\u6838\u9A8C"};function o(){let s=window.R824_DATA.plans.find(c=>c.viewId===a.state.view);if(t.hidden=!s,!s)return;document.querySelector("#r824Program").textContent=s.designTheme+" \xB7 "+s.area.toFixed(0)+"\u33A1",document.querySelector("#r824Capacity").textContent=s.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D / \u8463\u4E8B\u4F1A16\u5E2D / \u7B56\u7565\u4F1A\u8BAE12\u5E2D":"\u56FA\u5B9A\u7F16\u5236\u4FDD\u7559\uFF1B\u65B0\u589E\u4F11\u606F\u4E0E\u534F\u4F5C\u5EA7\u4F4D\u5355\u72EC\u5206\u7C7B\u3002",document.querySelector("#r824Focus").innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(s.focusViews||{}).map(c=>`<option value="${c}">${r[c]||c}</option>`).join(""),document.querySelector("#r824Drawing").href=s.drawingUrl||"/drawings/R824/"+s.id+".svg";let l=document.querySelector("#detail");l.hidden=!1,l.style.display="",l.href="/special/\u6D77\u5E8F_R8.2.4_\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html#"+s.id,l.textContent="\u6253\u5F00\u672C\u5C42\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r824Focus").onchange=s=>{let l=window.R824_DATA.plans.find(u=>u.viewId===a.state.view),c=l.focusViews[s.target.value];c&&(a.state.ceiling=!1,a.state.lighting=!1,window.HAIXU_R7?.apply(),a.controls.target.fromArray(c.target),a.camera.position.fromArray(c.position),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r824Focus=s.target.value)},new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R824=window.R824_DATA,document.body.dataset.r824Ready="true",o()}function qs(a,e){if(!e.focusSharedSeats||a.getObjectByName("R822_APPROACH_ROUTES"))return;a.updateWorldMatrix(!0,!1);let t=new oe;t.name="R822_APPROACH_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);for(let n of e.routes.filter(i=>i.id==="FOCUS_SIDE_CLEARANCE"))for(let i=1;i<n.points.length;i++){let r=new _(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),o=new _(n.points[i][0],e.elevation+.08,n.points[i][1]),s=new Te(new Mt(.025,.025,r.distanceTo(o),8),new De({color:"#c39960"}));s.position.copy(r).add(o).multiplyScalar(.5),s.quaternion.setFromUnitVectors(new _(0,1,0),o.sub(r).normalize()),t.add(s)}t.visible=!1}function Ys({api:a,label:e}){let t=window.R822_DATA;if(t){for(let n of t.plans){let i=n.tower==="A1"?"rental"+n.floor:n.id,r=a.VIEWS.find(s=>s.id===i);if(!r)continue;r.note="R8.2.2\u7A7A\u95F4\u4F18\u5316\uFF1A\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u3001\u90E8\u95E8\u914D\u5957\u5DF2\u505A\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4E13\u4E1A\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002",r.sub=n.focusSharedSeats?`${n.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u53CC\u5E2D\u5171\u4EAB\u4E13\u6CE8 \xB7 \u90E8\u95E8\u50A8\u7269 \xB7 \u4F11\u606F\u4E0E\u8336\u5427`:n.restaurant?"48\u5E2D\u5458\u5DE5\u9910\u5385 \xB7 \u6E05\u9664\u91CD\u590D\u73BB\u7483":n.tower==="A1"?"\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA \xB7 \u5165\u53E3\u51C0\u7A7A\u4FEE\u590D \xB7 \u56FA\u5B9A\u5DE5\u4F4D\u4FDD\u7559":"\u5B66\u4E60\u4F1A\u8BAE \xB7 \u5171\u4EAB\u9694\u5899\u6574\u7406",r.desc+=" \u672C\u8F6E\u4FDD\u7559\u539F\u697C\u5C42\u8FB9\u754C\u4E0E\u7528\u9014\uFF0C\u53BB\u9664\u91CD\u590D\u73BB\u7483\u9694\u5899\u3002"+(n.focusSharedSeats?"\u4E13\u6CE8\u5BA4\u589E\u52A0\u5171\u4EAB\u5DE5\u4F5C\u4F4D\u548C\u5438\u58F0\u5C4F\uFF0C\u4FDD\u75591.2m\u4FA7\u9762\u901A\u884C\u63A2\u6D4B\u8303\u56F4\u3002":"")+(n.privacyIntent?"\u4EBA\u529B\u3001\u8D22\u52A1\u6CD5\u52A1\u79C1\u5BC6\u623F\u95F4\u91C7\u7528\u9690\u79C1\u73BB\u7483\u53CA\u5E26\u9501\u67DC\u3002":""),a.LABELS[i]=n.labels.map(s=>e(s.cn,s.en,s.at)),qs(a.models[i],n);let o=a.models.whole.getObjectByName(n.tower==="A1"?"Rental_"+n.floor+"F":"A2_"+String(n.floor).padStart(2,"0")+"F");o&&qs(o,n)}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2.2 \xB7 \u90E8\u95E8\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316\uFF1BR8.2.1\u9152\u5E97\u4FEE\u590D\u4FDD\u7559")}}}function $s({api:a}){if(!window.R822_DATA)return;function e(){let t=a.state.view,n=window.R822_DATA.plans.find(r=>r.id===t||r.tower==="A1"&&t==="rental"+r.floor);if(!n)return;let i=document.querySelector("#detail");i&&(i.hidden=!1,i.href="/special/\u6D77\u5E8F_R8.2.2_\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.2\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(e).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R822=window.R822_DATA,document.body.dataset.r822Ready="true",e()}function Zs(a,e){if(e.floor!==21||a.getObjectByName("R821_GUEST_ROUTES"))return;a.updateWorldMatrix(!0,!1);let t=new oe;t.name="R821_GUEST_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);for(let n of e.routes.filter(i=>i.id!=="PUBLIC_RING"))for(let i=1;i<n.points.length;i++){let r=new _(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),o=new _(n.points[i][0],e.elevation+.08,n.points[i][1]),s=new Te(new Mt(.025,.025,r.distanceTo(o),8),new De({color:n.id==="TEA_STAFF_AISLE"?"#b4926a":"#438b83"}));s.position.copy(r).add(o).multiplyScalar(.5),s.quaternion.setFromUnitVectors(new _(0,1,0),o.sub(r).normalize()),t.add(s)}t.visible=!1}function Js({api:a,label:e}){let t=window.R821_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(o=>o.id===n.id);i.note="R8.2.1\u5B9E\u9645\u51E0\u4F55\u4FEE\u590D\uFF1B\u539F\u6838\u5FC3\u7B52\u3001\u7ED3\u6784\u67F1\u3001\u5E55\u5899\u4E0E\u5176\u4ED6\u697C\u5C42\u4FDD\u7559\u3002\u5DE5\u7A0B\u3001\u8FD0\u8425\u53CA\u661F\u7EA7\u6761\u4EF6\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",i.sub=n.floor===21?"\u7A7A\u4E2D\u793C\u5BBE \xB7 \u8336\u5496\u5561\u5427 \xB7 \u827A\u672F\u9605\u8BFB \xB7 \u4F4F\u5BA2\u529E\u516C \xB7 \u884C\u674E\u5BC4\u5B58":"12\u95F4\u5BA2\u623F \xB7 2\u95F4\u5957\u623F \xB7 \u5BB6\u5177\u548C\u9694\u5899\u4F4D\u4E8E\u5E55\u5899\u5185",i.desc=n.floor===21?"\u4FDD\u7559\u539F\u5F00\u653E\u5206\u533A\uFF0C\u589E\u52A0\u5B8C\u6574\u8336\u5496\u5561\u8BBE\u5907\u3001\u9605\u8BFB\u4E66\u67B6\u3001\u6D3D\u8C08\u4F11\u606F\u3001\u4F4F\u5BA2\u5DE5\u4F5C\u684C\u4E0E\u884C\u674E\u67DC\uFF1B2m\u516C\u5171\u73AF\u5ECA\u4FDD\u7559\uFF0C\u8336\u5427\u5458\u5DE5\u901A\u9053\u63091.2m\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\u3002":"\u5DF2\u79FB\u9664\u65E7\u7684\u897F\u54112m\u5E73\u79FB\u77E9\u9635\uFF0C\u9010\u4EF6\u6838\u5BF9\u623F\u95F4\u8FB9\u754C\u3001\u67F1\u4F4D\u548C\u95E8\u6247\uFF1B12\u53F7\u5BA2\u623F\u8863\u67DC\u53CA\u5165\u53E3\u5C40\u90E8\u4FEE\u6B63\uFF0C\u95E8\u6D1E\u4FDD\u6301\u516C\u5171\u73AF\u5ECA\u76F4\u63A5\u8FDB\u5165\u3002",a.LABELS[n.id]=n.labels.map(o=>e(o.cn,o.en,o.at)),Zs(a.models[n.id],n);let r=a.models.whole.getObjectByName("A2_"+String(n.floor).padStart(2,"0")+"F");r&&Zs(r,n)}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2.1 \xB7 \u9152\u5E97\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u7A7A\u4E2D\u793C\u5BBE\u5B8C\u5584")}}}function Ks({api:a}){let e=window.R821_DATA;if(!e)return;function t(){let n=e.plans.find(i=>i.id===a.state.view);if(n){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2.1_\u9152\u5E97\u8FB9\u754C\u4E0E21F\u793C\u5BBE_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.1\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}}new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R821=e,document.body.dataset.r821Ready="true",t()}function js(a,e,t=48,n=24,i=120){if(a<0||e<0||e>1||t<=0||n<=0)throw Error("Invalid scenario");let r=Math.ceil(a*e),o=Math.floor(i/n),s=o*t,l=Math.ceil(r/t),c=o?Array.from({length:o},(u,h)=>Math.floor(r/o)+(h<r%o?1:0)):[];return{population:a,participation:e,demand:r,seats:t,slotMinutes:n,windowMinutes:i,slots:o,capacity:s,neededSlots:l,requiredWindowMinutes:l*n,unserved:Math.max(0,r-s),fits:r<=s,allocations:c,assumptionOnly:!0,kitchenThroughputVerified:!1}}function Qs({api:a,label:e}){let t=window.R82_DATA;if(t){for(let n of Object.keys(t.assetUpdates)){let i=t.plans.find(c=>c.id===n),r=a.models.whole.getObjectByName("A2_"+String(i.floor).padStart(2,"0")+"F");if(!r)throw Error("R82 active floor missing "+n);let o=r.clone(!0),s=a.models[n];o.visible=!1,o.userData.r7Twin=!0,s&&s!==r&&s.parent?.remove(s),a.models[n]=o,a.models.whole.parent.add(o);let l=a.VIEWS.find(c=>c.id===n);l.note="R8.2\u6982\u5FF5\u4FEE\u6539\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u7535\u68AF\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u4ECD\u5F85\u4E13\u4E1A\u6838\u9A8C\u3002",n==="a2f2"?(l.sub="64\u5E2D\u4E0E4\u95F4\u5305\u623F\u4FDD\u7559 \xB7 \u6D01\u51C0\u51FA\u9910\u548C\u9910\u5177\u56DE\u6536\u91C7\u7528\u72EC\u7ACB\u95E8\u6D1E",l.desc="\u65B0\u589E\u72EC\u7ACB\u56DE\u6536\u95E8\u548C\u53A8\u623F\u5C40\u90E8\u5206\u9694\uFF1B\u4E24\u95E8\u4E2D\u5FC3\u8DDD3.3m\u3002\u9910\u5385\u516C\u5171\u670D\u52A1\u533A\u57DF\u4ECD\u6709\u5171\u4EAB\u52A8\u7EBF\uFF0C\u670D\u52A1\u68AF\u53CA\u98DF\u54C1\u7ECF\u8425\u6761\u4EF6\u5C1A\u672A\u89E3\u51B3\u3002",a.LABELS[n]=i.labels.map(c=>e(c.cn,c.en,c.at))):l.sub+=i.acousticIntent?.panels.length?" \xB7 \u5438\u58F0\u4E91\u677F\u610F\u56FE":""}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.sub="R8.2 \xB7 futureAI\u603B\u90E8 + \u9759\u6F9C\u9152\u5E97 \xB7 \u540E\u52E4\u4E0E\u58F0\u5B66\u6982\u5FF5\u4F18\u5316",i.note="\u670D\u52A1\u68AF\u5019\u9009\u5B58\u5728\u5360\u7528\u51B2\u7A81\uFF1B\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u672A\u89E3\u51B3\uFF1B\u6A21\u578B\u4E0D\u4EE3\u8868\u4E13\u4E1A\u8BA4\u8BC1\u3002")}}}var zr=a=>[[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]];function bn(a,e,t,n,i=.3){let r=new Ge(e.map(c=>new C(...c))),o=new Et(r),s=new De({color:n,transparent:!0,opacity:i,side:_n,depthWrite:!1}),l=new Te(o,s);return l.rotation.x=Math.PI/2,l.position.y=t,a.add(l),l}function kr(a,e,t,n){for(let i=1;i<e.points.length;i++){let r=e.points[i-1],o=e.points[i],s=Math.abs(r[0]-o[0])<1e-5,l=e.width||1.2,c=s?[r[0]-l/2,Math.min(r[1],o[1]),r[0]+l/2,Math.max(r[1],o[1])]:[Math.min(r[0],o[0]),r[1]-l/2,Math.max(r[0],o[0]),r[1]+l/2];bn(a,zr(c),t,n,.36)}}function su({root:a,getId:e,getModel:t,onSelect:n}){let i=window.R82_DATA;if(!i)return;let r=document.createElement("details");r.id="r82Review",r.innerHTML=`<summary>R8.2 \u540E\u52E4\u3001\u901A\u884C\u4E0E\u5BB9\u91CF\u68C0\u67E5</summary><p id="r82FloorStatus"></p><label><input id="r82Shafts" type="checkbox"> \u670D\u52A1\u68AF\u5019\u9009\u4F53\u79EF\uFF08\u672A\u5EFA\u6210\uFF09</label><label><input id="r82Acoustic" type="checkbox"> \u5B89\u9759 / \u534F\u4F5C\u5206\u533A</label><label><input id="r82Routes" type="checkbox"> \u901A\u9053\u4E0E\u64CD\u4F5C\u7A7A\u95F4</label><p id="r82ShaftStatus"></p><details><summary>\u5458\u5DE5\u9910\u5385\u9884\u7EA6\u6D4B\u8BD5</summary><label>\u5230\u9910\u6BD4\u4F8B <input id="r82Participation" type="number" min="0" max="100" step="5" value="40">%</label><label><input id="r82Domestic" type="checkbox"> \u5305\u542BA1\u56FD\u5185\u90E8\u95E848\u4EBA</label><p id="r82Lunch"></p><small>48\u5E2D\u300111:30\u201413:30\u30015\u8F6E\uFF0C\u6BCF\u8F6E24\u5206\u949F\uFF1B\u7528\u991020\u5206\u949F\u53CA\u590D\u4F4D4\u5206\u949F\u5747\u4E3A\u6D4B\u8BD5\u5047\u8BBE\uFF0C\u53A8\u623F\u4EA7\u80FD\u5C1A\u672A\u786E\u8BA4\u3002</small></details><details><summary>\u4E94\u68AF\u8FD0\u529B\u654F\u611F\u6027</summary><p>3\u603B\u90E8\u68AF\uFF0B2\u9152\u5E97\u68AF\u4E3A\u6743\u9650\u65B9\u6848\uFF0C\u975E\u8FD0\u529B\u8BA4\u8BC1\u3002\u603B\u90E8\u5047\u8BBE\u6BCF\u68AF\u6709\u654812\u4EBA\u30015\u5206\u949F\u5230\u8FBE78\u4EBA\u3002</p><table><thead><tr><th>\u603B\u90E8\u68AF</th><th>\u5F80\u8FD4\u79D2</th><th>5\u5206\u949F\u4EBA\u6570</th></tr></thead><tbody>${i.lifts.cases.map(f=>`<tr><td>${f.cars}</td><td>${f.assumedRTTSeconds}</td><td>${f.handling5min}${f.arithmeticDemandCovered?"":" \u26A0"}</td></tr>`).join("")}</tbody></table><p>150\u79D2\u5F80\u8FD4\u6216\u505C\u7528\u4E00\u68AF\u7684\u90E8\u5206\u60C5\u5F62\u5B58\u5728\u7B97\u672F\u7F3A\u53E3\u3002\u5B9E\u9645\u5019\u68AF\u65F6\u95F4\u3001\u9152\u5E97\u5CF0\u503C\u53CA\u5382\u5546\u53C2\u6570\u672A\u77E5\u3002</p></details><details><summary>\u672A\u89E3\u51B3\u7684\u4E13\u4E1A\u4E8B\u9879</summary><ul>${i.engineering.items.map(f=>`<li>${f.topic} \u2014 ${f.status}</li>`).join("")}</ul></details><p><a id="r82Special" target="_blank">\u6253\u5F00R8.2\u4E13\u9879\u67E5\u770B\u5668</a></p>`,a.append(r);let o=document.createElement("style");o.textContent="#r82Review{margin:12px 0;padding:10px;border:1px solid #cad8d2;border-radius:8px;font-size:12px;line-height:1.6}#r82Review label{display:flex;align-items:center;gap:6px;margin:8px 0}#r82Review input[type=number]{width:65px}#r82Review table{width:100%;border-collapse:collapse}#r82Review td,#r82Review th{padding:4px;border-bottom:1px solid #d9e2dc;text-align:left}#r82Review small{display:block}#r82Review ul{padding-left:16px}",document.head.append(o);let s=new Map,l="";function c(f,d){f.updateWorldMatrix(!0,!1);let p=new oe;p.name="R82_REVIEW_OVERLAYS",p.matrixAutoUpdate=!1,p.matrix.copy(f.matrixWorld).invert(),f.add(p);let m=new oe,x=new oe,y=new oe;p.add(m,x,y);let E=d.elevation+.065;if(d.tower==="A2")for(let S of i.shafts.candidates){bn(m,zr(S.rect),E,"#c26753",.45);let A=S.rect,F=new Te(new on(A[2]-A[0],2.8,A[3]-A[1]),new De({color:"#c26753",transparent:!0,opacity:.14,depthWrite:!1}));F.position.set((A[0]+A[2])/2,d.elevation+1.4,(A[1]+A[3])/2),F.userData={r82Study:!0,built:!1},m.add(F)}for(let S of d.zones||[])["FOCUS","MEET","PROJECT"].includes(S.id)?bn(x,S.poly,E,"#7595b0",.36):["PANTRY","CREATIVE","LOUNGE"].includes(S.id)&&bn(x,S.poly,E,"#b89655",.36);let M=i.publicRoutes.routeAudits.find(S=>S.floor===d.id);if(M&&kr(y,M.route,E,"#509888"),d.id==="link13"&&kr(y,{points:[[16,4],[46,4]],width:2.4},E,"#509888"),d.id==="a2f2")for(let S of d.routes.filter(A=>["CLEAN_FOOD_PASS","DIRTY_DISH_RETURN"].includes(A.id)))kr(y,S,E,S.id==="CLEAN_FOOD_PASS"?"#3b9488":"#c67850");for(let S of d.items||[])S.operationRect&&bn(y,zr(S.operationRect),E+.006,"#78a795",.18);return{g:p,shaft:m,acoustic:x,routes:y}}function u(){let f=Number(r.querySelector("#r82Participation").value),d=js(r.querySelector("#r82Domestic").checked?568:520,Math.max(0,Math.min(100,f))/100);r.querySelector("#r82Lunch").textContent=`\u5047\u8BBE${d.population}\u4EBA \xD7 ${Math.round(d.participation*100)}% = ${d.demand}\u4EBA\uFF1B\u7A97\u53E3\u6700\u591A${d.capacity}\u5E2D\u3002${d.fits?"\u9884\u7EA6\u6570\u91CF\u53EF\u5BB9\u7EB3":"\u8D85\u8FC7"+d.unserved+"\u4EBA\uFF0C\u9700\u51CF\u5C11\u9884\u7EA6\u6216\u53E6\u884C\u6269\u5BB9"}\u3002`,r.dataset.lunchFits=String(d.fits)}function h(){let f=e(),d=i.plans.find(m=>m.id===f||m.tower==="A1"&&f==="rental"+m.floor),p=t(f);for(let m of s.values())m.g.visible=!1;if(r.querySelector("#r82FloorStatus").textContent=d?`${d.tower} ${d.floor}F\uFF1A${d.id==="a2f2"?"\u72EC\u7ACB\u6D01\u51C0\u51FA\u9910\u4E0E\u56DE\u6536\u95E8\u5DF2\u5EFA\u6A21":d.acousticIntent?.panels.length?"\u65B0\u589E"+d.acousticIntent.panels.length+"\u5757\u5438\u58F0\u4E91\u677F\u610F\u56FE\uFF0C\u6307\u6807\u672A\u8BA1\u7B97":"\u65E2\u6709\u8BBE\u8BA1\u4FDD\u7559\uFF1B\u590D\u6838\u4FE1\u606F\u53EF\u67E5\u770B"}`:"\u6574\u680B\u53CA\u672A\u4FEE\u6539\u697C\u5C42\u4FDD\u7559\uFF1B\u9009\u62E9A2\u697C\u5C42\u67E5\u770B\u540E\u52E4\u5019\u9009\u4E0E\u68C0\u67E5\u56FE\u5C42\u3002",d&&p){let m=s.get(f);m||(m=c(p,d),s.set(f,m)),m.g.visible=!0,m.shaft.visible=r.querySelector("#r82Shafts").checked,m.acoustic.visible=r.querySelector("#r82Acoustic").checked,m.routes.visible=r.querySelector("#r82Routes").checked;let x=i.shafts.floors.filter(y=>y.floor===d.floor&&y.status==="CONFLICT");r.querySelector("#r82ShaftStatus").textContent=d.tower==="A2"?`\u672C\u5C42\u5019\u9009\u51B2\u7A81\uFF1A${x.map(y=>y.candidate+" "+(y.coreConflict?"\u65E2\u6709\u6838\u5FC3\u7B52":y.conflicts.join("/"))).join("\uFF1B")||"\u5E73\u9762\u672A\u53D1\u73B0\u5BB6\u5177\u5360\u7528\uFF0C\u4ECD\u4E0D\u4EE3\u8868\u53EF\u5EFA"}\u3002\u5019\u9009\u4E95\u9053\u4E0E\u5730\u4E0B\u5E95\u5751\u3001\u677F\u6D1E\u5747\u672A\u6279\u51C6\u3002`:"",r.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+d.id}else r.querySelector("#r82ShaftStatus").textContent="\u4E95\u9053\u3001\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u6807\u8BB0UNRESOLVED\u3002",r.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#a2f2";d&&window.HAIXU_R82_SPECIAL&&(document.querySelector("#info").textContent=d.name[0]+" / "+d.name[1]+" \xB7 "+d.area.toFixed(2)+"\u33A1 \xB7 +"+d.elevation.toFixed(2)+"m"+(d.diningSeats?" \xB7 "+d.diningSeats+"\u9910\u5E2D":d.fixedWorkstations?" \xB7 "+d.fixedWorkstations+"\u5DE5\u4F4D":"")),l=f,u(),document.body.dataset.r82Ready="true"}return r.querySelectorAll("input").forEach(f=>f.addEventListener("change",h)),new MutationObserver(()=>h()).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-floor","data-ready"]}),window.HAIXU_R82_REVIEW={update:h,overlays:s,get current(){return l}},h(),h}function eo({api:a}){if(!window.R82_DATA)return;let e=su({root:document.querySelector("#viewDetails")||document.querySelector("#infoPanel")||document.body,getId:()=>a.state.view,getModel:n=>a.models[n]});window.HAIXU_R82=window.R82_DATA;let t=()=>{let n=a.state.view;if(window.R82_DATA.assetUpdates[n]){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+n,i.textContent="\u6253\u5F00\u672C\u5C42R8.2\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}};new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),e(),t()}function to({api:a,label:e}){let t=window.R81_DATA;if(!t)return;for(let i of t.plans){let r=i.tower==="A1"?"rental"+i.floor:i.id,o=a.VIEWS.find(s=>s.id===r);if(o){if(i.tower==="A1"){let s=a.models.whole.getObjectByName("Rental_"+i.floor+"F").clone(!0);s.visible=!1,s.userData.r7Twin=!0;let l=a.models[r];l.parent?.remove(l),a.models[r]=s,a.models.whole.parent.add(s)}Object.assign(o,{cn:(i.tower==="LINK"?"":i.tower+" ")+i.floor+"F "+i.name[0],en:i.name[1],sub:i.restaurant?"48\u5E2D\u5185\u90E8\u5458\u5DE5\u9910\u5385 \xB7 \u4E0D\u5BF9\u5916\u7ECF\u8425":i.roomCount?"12\u95F4\u5BA2\u623F \xB7 \u542B2\u95F4\u5957\u623F":i.fixedWorkstations?`${i.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u82B1\u74E3\u5DE5\u4F5C\u5C9B \xB7 \u5496\u5561\u996E\u6599\u5427\u4E0E\u5458\u5DE5\u4F11\u606F`:i.reservationOnly?"\u8BBE\u5907\u7EF4\u62A4\u7814\u7A76\u9884\u7559 \xB7 \u975E\u9152\u5E97\u8425\u4E1A\u9762\u79EF":"\u5171\u4EAB\u670D\u52A1\u4E0E\u516C\u5171\u4F11\u606F",desc:i.tower==="LINK"?"futureAI\u56FD\u5185\u4E0E\u5168\u7403\u603B\u90E8\u6388\u6743\u4EA4\u6D41\uFF1B\u827A\u672F\u53CA\u6C99\u53D1\u516C\u5171\u4F11\u606F\u4F4D\u4E8E\u4E24\u4FA7\uFF0C2.4m\u8FDE\u7EED\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u516C\u5171\u5019\u68AF\u533A\u3002\u6865\u5ECA\u652F\u627F\u4E0E\u6D88\u9632\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002":i.tower==="A1"?"futureAI\u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u90E8\u95E8\uFF1B\u66F2\u7EBF\u5DE5\u4F5C\u5C9B\u3001ESD\u7535\u5B50\u5DE5\u4F5C\u53F0\u53CA\u9759\u6001\u673A\u5668\u4EBA\u539F\u578B\u3002\u4EC5\u8F7B\u578B\u6982\u5FF5\u6D4B\u8BD5\uFF0C\u4E0D\u8BBE\u91CD\u578B\u8BD5\u9A8C\u3002":i.restaurant?"futureAI\u5185\u90E8\u5458\u5DE5\u9910\u5385\uFF0C48\u5E2D\u3001\u8F7B\u9910\u5907\u9910\u3001\u6D17\u6D88\u3001\u51B7\u85CF\u4E0E\u6E05\u6D01\u50A8\u5B58\uFF0C\u5F00\u653E\u5496\u5561\u5427\u3001\u9605\u8BFB\u4F11\u606F\u4E0E\u5458\u5DE5\u4EA4\u6D41\u3002":i.amenities?"futureAI\u5168\u7403\u603B\u90E8\u5F00\u653E\u529E\u516C\uFF1B\u4FDD\u7559\u73AF\u5ECA\uFF0C\u72EC\u7ACB\u73BB\u7483\u9879\u76EE/\u4F1A\u8BAE/\u4E13\u6CE8\u7A7A\u95F4\uFF0C\u914D\u5907\u5F00\u653E\u5496\u5561\u996E\u6599\u5427\u3001\u4F11\u606F\u3001\u6309\u6469\u4E0E\u521B\u610F\u534F\u4F5C\u3002":"\u9759\u6F9C\u9AD8\u7AEFhospitality\u6982\u5FF5\u5BA4\u5185\uFF1B\u7ECF\u8425\u3001\u540E\u52E4\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],[i.roomCount?"\u5BA2\u623F":i.restaurant?"\u5185\u90E8\u9910\u5E2D":"\u56FA\u5B9A\u5DE5\u4F4D",i.roomCount||i.diningSeats||i.fixedWorkstations||"\u2014"],["\u697C\u9762\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.1\u5DF2\u5EFA\u6982\u5FF5\u6A21\u578B\u3002\u7ED3\u6784\u652F\u627F\u3001\u6865\u5ECA\u6D88\u9632\u3001\u670D\u52A1\u7535\u68AF\u3001\u4E94\u68AF\u8FD0\u529B\u53CA\u6B63\u5F0F\u661F\u7EA7\u8BC4\u5B9A\u672A\u83B7\u8BA4\u8BC1\u3002"}),a.LABELS[r]=i.labels.map(s=>e(s.cn,s.en,s.at))}}let n=a.models.link13;if(n){let i=n.children[0];n.remove(i);let r=a.models.rental13.clone(!0);r.visible=!0,n.add(r)}for(let i of["whole","a2whole"]){let r=a.VIEWS.find(o=>o.id===i);r.sub="R8.1 \xB7 A2 futureAI\u5168\u7403\u603B\u90E8 + \u9AD8\u7AEFhospitality / A1 \u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u5206\u90E8",r.desc="A2 3\u201320F\u603B\u90E8\u53CA\u5458\u5DE5\u914D\u5957\u5B8C\u6210\u6982\u5FF5\u5185\u88C5\uFF1B4F\u5185\u90E8\u9910\u538548\u5E2D\uFF1B26\u201329F\u540412\u95F4\u9AD8\u7AEF\u5BA2\u623F\u3002A1 13\u201315F\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u7814\u53D1\uFF0C13F\u8DE8\u5854\u6388\u6743\u4EA4\u6D41\u3002\u65E2\u670922\u201324F\u9152\u5E97\u4E0E\u5546\u4E1A\u5C42\u4FDD\u7559\u3002",r.note="\u6A21\u578B\u51E0\u4F55\u68C0\u67E5\u4E0D\u4EE3\u8868\u7ED3\u6784\u3001\u6D88\u9632\u3001\u7535\u68AF\u3001\u9152\u5E97\u661F\u7EA7\u6216\u65BD\u5DE5\u8BA4\u8BC1\u3002"}}function no({api:a}){let e=window.R81_DATA;if(!e)return;document.querySelector("#r80Permissions")?.remove();let t=document.createElement("details");t.id="r81Permissions",t.innerHTML="<summary>futureAI\u603B\u90E8 / \u9152\u5E97\u6743\u9650\u4E0E\u540E\u52E4</summary><p>L1\u2013L3 \u603B\u90E8\u5458\u5DE5\u53CA\u53D7\u9080\u8BBF\u5BA2\uFF1BL4\u2013L5 \u9152\u5E97\u4E0E\u9910\u996E\u300213F\u8DE8\u5854\u540C\u516C\u53F8\u6388\u6743\uFF0C22\u201323F\u4F4F\u5BA2\u300124F\u9884\u7EA6\u300125F\u591C\u95F4\u58F0\u5B66\u7F13\u51B2\u3002</p><p>\u670D\u52A1\u68AF\u672A\u8D2F\u901A\uFF0C\u5E03\u8349\u4E0E\u5783\u573E\u8FD0\u8F93\u4ECD\u4E3AUNRESOLVED\u3002\u4E94\u68AF\u8FD0\u529B\u5F85\u5B9E\u9645\u5382\u5BB6\u53C2\u6570\u53CA\u4EBA\u6D41\u4E13\u9879\u8BA1\u7B97\u3002</p><p>A2 4F\u4E3AfutureAI\u5185\u90E8\u9910\u5385\uFF1A48\u5E2D\uFF1B\u5458\u5DE5\u914D\u5957\u5EA7\u4F4D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\u3002</p>",document.querySelector("#viewDetails")?.append(t);let n=()=>{let i=a.state.view,r=e.plans.find(s=>s.id===i||s.tower==="A1"&&i==="rental"+s.floor);if(!r)return;let o=document.querySelector("#detail");o&&(o.hidden=!1,o.style.display="",o.href="/special/\u6D77\u5E8F_R8.1_\u603B\u90E8\u9910\u5385\u4E0E\u9152\u5E97_\u4E13\u9879\u67E5\u770B\u5668.html#"+r.id,o.textContent="\u6253\u5F00\u672C\u5C42R8.1\u4E13\u9879\u67E5\u770B\u5668")};new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R81=e,document.body.dataset.r81Ready="true",n()}function io({api:a,label:e}){let t=window.R80_DATA;if(t){for(let n of[14,26]){let i=t.plans.find(o=>o.floor===n),r=a.VIEWS.find(o=>o.id==="a2f"+n);Object.assign(r,{cn:n===14?"A2 14F futureAI\u7814\u53D1\u603B\u90E8":"A2 26F \u9759\u6F9C\u9AD8\u7AEF\u9152\u5E97\u6837\u677F",en:n===14?"futureAI / GROUP ENGINEERING HQ":"STILLWAVE / BOUTIQUE HOTEL SAMPLE",sub:n===14?"\u56DB\u4E2A16\u4EBA\u56E2\u961F \xB7 64\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u9879\u76EE\u4E0E\u4E13\u6CE8\u7A7A\u95F4":"10\u95F4\u7CBE\u54C1\u5BA2\u623F + 2\u95F4\u8F6C\u89D2\u5957\u623F \xB7 1\u95F4\u65E0\u969C\u788D\u9700\u6C42\u8868\u8FBE",desc:n===14?"\u4EE5\u56DB\u4E2A\u7814\u53D1\u56E2\u961F\u7EC4\u7EC7\u5F00\u653E\u529E\u516C\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\uFF0C\u914D\u7F6E\u4E24\u4E2A\u9879\u76EE\u5BA4\u300112\u4EBA\u5185\u90E8\u4F1A\u8BAE\u3001\u4E13\u6CE8\u7535\u8BDD\u3001\u8336\u6C34\u53CA\u666E\u901A\u7F51\u7EDC\u914D\u5957\u3002\u4E0D\u8BBE\u5BA2\u6237\u5C55\u793A\u3002":"12\u95F4\u72EC\u7ACB\u5BA2\u623F\uFF0C\u542B\u4E24\u95F4\u8F6C\u89D2\u5957\u623F\u4E0E\u4E00\u95F4\u65E0\u969C\u788D\u9700\u6C42\u5BA2\u623F\uFF1B\u8FDE\u7EED\u516C\u5171\u73AF\u5ECA\u3001\u6D01\u51C0\u5E03\u8349\u53CA\u4F7F\u7528\u540E\u5E03\u8349\u4F4D\u7F6E\u72EC\u7ACB\u3002\u827A\u672F\u54C1\u91C7\u7528\u975E\u53D1\u5149\u6750\u8D28\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area+"\u33A1"],[n===14?"\u56FA\u5B9A\u5DE5\u4F4D":"\u5BA2\u623F",n===14?"64\u5E2D":"12\u95F4"],["\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.0\u6837\u677F\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),a.LABELS[r.id]=i.labels.map(o=>e(o.cn,o.en,o.at))}for(let n of t.program){let i=a.VIEWS.find(r=>r.id==="a2f"+n.floor);i&&n.status==="PLANNED"&&(i.cn="A2 "+n.floor+"F "+n.name+" [\u89C4\u5212]",i.sub="\u7528\u9014\u89C4\u5212 \xB7 \u73B0\u6709\u5916\u58F3\u4E0E\u6838\u5FC3\u7B52\u4FDD\u7559",i.desc="\u672C\u8F6E\u4EC5\u89C4\u5212\u8BE5\u7528\u9014\uFF1B\u4E0D\u5C06\u5DF2\u6709\u5916\u58F3\u8868\u793A\u4E3A\u5B8C\u6210\u7684\u5BA4\u5185\u8BBE\u8BA1\u3002"+n.notes,i.stats=[["\u89C4\u5212\u6BDB\u9762\u79EF\uFF08\u5F85\u590D\u6838\uFF09",window.R7_DATA.plans.find(r=>r.floor===n.floor).area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5B8C\u6210\u72B6\u6001","\u89C4\u5212"],["\u7528\u9014",n.name]],i.note="\u672A\u6DF1\u5316\uFF1B\u540E\u7EED\u6309\u72EC\u7ACB\u5E73\u9762\u5206\u6279\u8BBE\u8BA1\u3002")}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i.sub="R8.0 \xB7 A2\u603B\u90E8\u4E0E\u9AD8\u7AEFhospitality / A1\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97",i.desc="A2\u4E3AfutureAI\u96C6\u56E2\u603B\u90E8\u53CA\u9AD8\u7AEF\u9152\u5E97\u9910\u996E\uFF1BA1\u4FDD\u7559\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97\uFF0C15\u201416F\u4E3AfutureAI\u4E1A\u52A1\u5206\u90E8\u3002\u672C\u8F6E\u4EC5\u65B0\u589EA2 14F\u300126F\u6837\u677F\uFF0C\u5176\u4ED6\u5DF2\u5EFA\u697C\u5C42\u4FDD\u7559\uFF0C\u672A\u6DF1\u5316\u697C\u5C42\u660E\u786E\u4E3A\u89C4\u5212\u3002",i.note=t.permissions.unresolved.join("\uFF1B"),n==="whole"&&(i.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u672C\u671F\u6837\u677F\u9762\u79EF","1456 / 1279\u33A1"],["A2\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]]),n==="a2whole"&&(i.stats=[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u89C4\u5212\u6BDB\u9762\u79EF","42,276.69\u33A1\uFF08\u672A\u9010\u5C42\u590D\u6838\uFF09"],["\u672C\u671F\u6837\u677F","14F 1456\u33A1 / 26F 1279\u33A1"]])}for(let n of["rental15","rental16"]){let i=a.VIEWS.find(r=>r.id===n);i&&(i.cn=i.cn.replace("futureAI","futureAI\u4E1A\u52A1\u5206\u90E8"),i.sub+=" \xB7 A1\u4E1A\u52A1\u5206\u90E8\uFF0C\u539F\u8BBE\u8BA1\u4FDD\u7559")}}}function ro({api:a}){let e=window.R80_DATA;if(!e)return;let t=window.HAIXU_R75,n=document.querySelector("#r75Focus"),i=[{id:"r80research",view:"a2f14",at:[47.8,53,-9],eye:[50.5,54.3,-5.5],name:"R8 14F \u603B\u90E8\u7814\u53D1\u56E2\u961F"},{id:"r80project",view:"a2f14",at:[62,53,-15.5],eye:[65,54.2,-11.8],name:"R8 14F \u5185\u90E8\u4F1A\u8BAE"},{id:"r80room",view:"a2f26",at:[46.4,99.8,-4.3],eye:[46.8,100.3,-7.6],name:"R8 26F \u7CBE\u54C1\u5BA2\u623F"},{id:"r80suite",view:"a2f26",at:[46.5,99.15,-14.7],eye:[45.2,100.5,-17.4],name:"R8 26F \u8F6C\u89D2\u5957\u623F"}];t&&n&&(t.spaces.push(...i),i.forEach(s=>{let l=document.createElement("option");l.value=s.id,l.textContent=s.name,n.append(l)}));let r=()=>{if(!["a2f14","a2f26"].includes(a.state.view))return;let s=document.querySelector("#detail");s.href="/special/\u6D77\u5E8F_R8.0_A2\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F_\u4E13\u9879\u67E5\u770B\u5668.html",s.hidden=!1,s.style.display="",s.textContent="\u6253\u5F00R8.0\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F\u4E13\u9879"};new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let o=document.createElement("details");o.id="r80Permissions",o.innerHTML="<summary>R8 \u53CC\u5854\u5B9A\u4F4D\u4E0E\u4E94\u68AF\u6743\u9650</summary><p>A2\uFF1AfutureAI\u96C6\u56E2\u603B\u90E8\uFF0B\u9AD8\u7AEFhospitality<br>A1\uFF1A\u5546\u52A1\u529E\u516C\uFF0B\u5546\u52A1\u9152\u5E97\uFF1B15\u201416F\u4E1A\u52A1\u5206\u90E8</p><p>L1\u2013L3\uFF1A\u603B\u90E8\u5458\u5DE5\u4E0E\u53D7\u9080\u8BBF\u5BA2<br>L4\u2013L5\uFF1A\u9152\u5E97\u4F4F\u5BA2\u4E0E\u9910\u996E\u9884\u7EA6\u5BA2\u4EBA<br>\u95E8\u7981\u4E0D\u963B\u65AD\u758F\u6563\uFF1B\u8FD0\u529B\u3001\u6D88\u9632\u53CA\u8C03\u5EA6\u5F85\u4E13\u9879\u8BA1\u7B97\u3002</p><p>"+e.permissions.bridges.map(s=>s.floor+"F\uFF1A"+s.rule).join("<br>")+"</p>",document.querySelector("#viewDetails")?.append(o),window.HAIXU_R80={plans:e.plans,program:e.program,permissions:e.permissions,spaces:i},document.body.dataset.r80Ready="true"}function so({api:a,label:e}){let t=window.R79_DATA?.plans;if(!t)return;let n=t.find(s=>s.floor===1),i=t.find(s=>s.floor===2),r=a.VIEWS.find(s=>s.id==="a2f1"),o=a.VIEWS.find(s=>s.id==="a2f2");Object.assign(r,{cn:"A2 1F HAI YU A2\u793C\u5BBE\u4E0E\u516C\u5171\u5BA2\u5385",sub:"\u793C\u5BBE\u5C45\u4E2D\u5BF9\u9F50\u6807\u8BC6\u80CC\u666F\u5899 \xB7 \u745E\u5E7820\u5E2D\u4FDD\u7559",desc:"\u9152\u5E97\u793C\u5BBE\u53F0\u4E0EHAI YU A2\u5899\u4E2D\u7EBF\u5BF9\u9F50\uFF0C\u4FDD\u75591.74m\u5458\u5DE5\u5DE5\u4F5C\u7A7A\u95F4\u4E0E3.1m\u5357\u4FA7\u5230\u8FBE\u7A7A\u95F4\u3002\u4EC5\u8C03\u6574\u793C\u5BBE\u3001\u884C\u674E\u67DC\u548C\u6807\u8BC6\uFF0C\u745E\u5E78\u3001\u4F1A\u5BA2\u3001\u5171\u4EAB\u534F\u4F5C\u53CA\u539F\u6838\u5FC3\u7B52\u4E0D\u53D8\u3002",note:"R7.9\u5C40\u90E8\u5BA4\u5185\u6982\u5FF5\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),a.LABELS.a2f1=n.labels.map(s=>e(s.cn,s.en,s.at)),Object.assign(o,{cn:"A2 2F HAI YU TABLE \u7CBE\u81F4\u9910\u996E",en:"HAI YU TABLE / FINE DINING",sub:"64\u4E2A\u9910\u5EA7 \xB7 4\u95F48\u5E2D\u5305\u623F \xB7 241.2\u33A1\u53A8\u623F\u4E0E\u5904\u7406\u533A",desc:"\u4EE5\u65F6\u4EE4\u54C1\u9274\u4E0E\u5B89\u9759\u5546\u52A1\u9910\u996E\u4E3A\u65B9\u5411\uFF0C\u5B8C\u6574\u914D\u7F6E\u8FCE\u5BBE\u3001\u666F\u89C2\u6563\u5EA7\u3001\u79C1\u5BC6\u5305\u623F\u3001\u8336\u9152\u5BA2\u5385\u3001\u70ED\u53A8\u3001\u5206\u7C7B\u5904\u7406\u3001\u6D17\u6D88\u53CA\u5458\u5DE5\u914D\u5957\u3002\u4F7F\u7528\u539F\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u516C\u5171\u73AF\u5ECA\u3002",stats:[["\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],["\u5B9E\u9645\u9910\u5EA7","64\u5E2D"],["\u72EC\u7ACB\u5305\u623F","4\u95F4 \xD7 8\u5E2D"]],legend:[["#d9d2c4","\u8FCE\u5BBE\u4E0E\u6563\u5EA7"],["#856a50","\u79C1\u5BC6\u5305\u623F\u4E0E\u8336\u9152"],["#abb2af","\u53A8\u623F\u4E0E\u670D\u52A1"]],note:"\u7CBE\u81F4\u9910\u996E\u8BBE\u8BA1\u65B9\u5411\uFF1B\u672A\u83B7\u7C73\u5176\u6797\u661F\u7EA7\u3002\u4E94\u90E8\u516C\u5171\u5BA2\u68AF\u4E0D\u662F\u5DF2\u786E\u8BA4\u7684\u540E\u52E4\u8FD0\u8F93\u65B9\u6848\uFF1B\u53A8\u623F\u673A\u7535\u3001\u98DF\u54C1\u7ECF\u8425\u3001\u758F\u6563\u53CA\u9694\u58F0\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),a.LABELS.a2f2=i.labels.map(s=>e(s.cn,s.en,s.at));for(let s of["whole","a2whole","campus"]){let l=a.VIEWS.find(c=>c.id===s);l&&(l.sub="R7.9 \xB7 A2\u5C45\u4E2D\u793C\u5BBE\u4E0E\u4E8C\u5C42\u54C1\u9274\u9910\u5385",l.note="A1\u4E0E\u5176\u4ED6A2\u697C\u5C42\u4FDD\u7559\u3002\u9AD8\u7A7A\u8FDE\u63A5\u7ED3\u6784\u53CA\u4E13\u4E1A\u5DE5\u7A0B\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002")}}function oo({api:a,select:e,apply:t}){let n=window.HAIXU_R75,i=document.querySelector("#r75Focus"),r=[{id:"r79concierge",view:"a2f1",at:[70.1,1.4,13],eye:[68,2.5,17.8],name:"HAI YU A2 \u5C45\u4E2D\u793C\u5BBE"},{id:"r79dining",view:"a2f2",at:[76.9,5.75,4],eye:[79.6,7.2,8],name:"2F \u666F\u89C2\u6563\u5EA7\u9910\u5385"},{id:"r79private",view:"a2f2",at:[49.65,5.9,-5.5],eye:[52.1,7,-3.8],name:"2F 8\u5E2D\u5305\u623F"},{id:"r79kitchen",view:"a2f2",at:[65,5.9,-15],eye:[70,8.2,-11],name:"2F \u70ED\u53A8\u4E0E\u88C5\u76D8"}];if(n&&i){n.spaces.push(...r);for(let s of r){let l=document.createElement("option");l.value=s.id,l.textContent=s.name,i.append(l)}}let o=()=>{if(!["a2f1","a2f2"].includes(a.state.view))return;let s=document.querySelector("#detail");s.href="/special/\u6D77\u5E8F_R7.9_A2\u793C\u5BBE\u4E0E\u54C1\u9274\u9910\u5385_\u4E13\u9879\u67E5\u770B\u5668.html",s.hidden=!1,s.style.display="",s.textContent="\u6253\u5F00R7.9\u793C\u5BBE\u4E0E\u9910\u5385\u4E13\u9879"};new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R79={plans:window.R79_DATA.plans,spaces:r},document.body.dataset.r79Ready="true"}var Ai,Sn;function ao(a){if(!Ai){let e=document.createElement("canvas");e.width=768,e.height=448;let t=e.getContext("2d");t.fillStyle="#101f2c",t.fillRect(0,0,768,448),t.fillStyle="#bddce6",t.font="24px sans-serif",t.fillText("AI WORKSPACE / CONCEPT UI",28,40),t.fillStyle="#263c4a",t.fillRect(24,62,440,342),t.fillRect(484,62,260,342),t.font="17px monospace",t.fillStyle="#8faebc",["# internal research environment","model = pipeline(config)","dataset.validate()","run.evaluate(batch)","metrics.compare(baseline)","deploy.review_required()"].forEach((i,r)=>t.fillText(i,40,105+r*42)),t.strokeStyle="#82cfcb",t.lineWidth=3,t.beginPath();for(let i=0;i<12;i++){let r=506+i*19,o=255-Math.log(i+1)*58;i===0?t.moveTo(r,o):t.lineTo(r,o)}t.stroke(),t.fillStyle="#cadbe4",t.fillText("EVALUATION",506,106),t.fillText("ILLUSTRATIVE DATA",506,355);let n=new St(e);n.colorSpace=Se,Ai=new Xe({map:n,roughness:.45,emissive:"#527985",emissiveMap:n,emissiveIntensity:.18}),Sn=new Xe({color:"#223642",roughness:.5})}a.traverse(e=>{if(!(!e.isMesh||!/^(?:Display|Secondary_AI_development_display)(?:_|$)/.test(e.name))){if(e.geometry.groups.length!==6){let t=e.geometry.clone();t.clearGroups();for(let n=0;n<6;n++)t.addGroup(n*6,6,n);e.geometry=t}e.material=[Sn,Sn,Sn,Sn,Ai,Ai]}})}function lo({api:a,label:e}){for(let n of new Set(Object.values(a.models)))n.traverse(i=>{if(!(!i.userData.r78Fitout||i.userData.r78LightAdded)){i.userData.r78LightAdded=!0,ao(i);for(let[r,o]of[[50,0],[80,0],[64,-14.6]]){let s=new gn("#eaf3ff",12,14,2);s.position.set(r,2.8,o),s.userData.category="lighting",i.add(s)}}});for(let n of window.R78_DATA?.plans||[]){let i=a.VIEWS.find(r=>r.id==="a2f"+n.floor);Object.assign(i,{cn:"A2 "+n.floor+"F "+(n.floor===11?"AI\u7814\u53D1\u4E0E\u5E73\u53F0\u5DE5\u7A0B":n.floor===12?"\u7B97\u6CD5\u4E0E\u4EA7\u54C1\u534F\u4F5C":"\u603B\u90E8\u7BA1\u7406\u4E0E\u6218\u7565\u529E\u516C"),en:"AI COMPANY HEADQUARTERS",sub:"\u8FDE\u7EED\u5206\u533A / \u5171\u4EAB\u9694\u5899 \xB7 "+n.fixedWorkstations+"\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u672A\u6765\u79D1\u6280\u4E3B\u4E49",desc:"\u73CD\u73E0\u767D\u77FF\u7269\u53F0\u9762\u3001\u94F6\u8272\u91D1\u5C5E\u3001\u70DF\u84DD\u73BB\u7483\u3001\u5438\u58F0\u7070\u4E0E\u6D45\u6728\u6750\u3002\u4E09\u5C42\u7EDF\u4E00\u4F01\u4E1A\u603B\u90E8\uFF0C\u65E0\u5BA2\u6237\u5C55\u793A\u533A\uFF1B\u623F\u95F4\u8FDE\u7EED\u8986\u76D6\u771F\u5B9E\u697C\u9762\uFF0C\u8FB9\u89D2\u8865\u5165\u6253\u5370\u50A8\u85CF\u548C\u5185\u90E8\u534F\u4F5C\uFF0C\u516C\u5171\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u73AF\u5ECA\u4FDD\u7559\u3002",stats:[["\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],["\u56FA\u5B9A\u5DE5\u4F4D",n.fixedWorkstations+"\u5E2D"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],legend:[["#406b76","AI\u7814\u53D1 / \u603B\u90E8\u529E\u516C"],["#aebbc2","\u672A\u6765\u79D1\u6280\u91D1\u5C5E\u7EC6\u8282"],["#edf0ef","\u4F1A\u8BAE / \u534F\u4F5C"]],note:"\u5DE5\u4F4D\u6570\u91CF\u4E3A\u8212\u9002\u6392\u5E03\u5047\u8BBE\u3002\u4E34\u65F6\u534F\u4F5C\u4E0E\u4F1A\u8BAE\u5E2D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),a.LABELS[i.id]=n.labels.map(r=>e(r.cn,r.en,r.at))}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i.sub="R7.8 \xB7 A2 11\u201413F AI\u79D1\u6280\u516C\u53F8\u603B\u90E8",i.desc+=" A2 11\u201413F\u65B0\u589E\u672A\u6765\u79D1\u6280\u98CE\u683C\u7814\u53D1\u3001\u534F\u4F5C\u4E0E\u7BA1\u7406\u529E\u516C\uFF0C\u6CA1\u6709\u5BA2\u6237\u5C55\u793A\u533A\u3002"}let t=a.VIEWS.find(n=>n.id==="link13");t.sub="A1\u603B\u90E8\u5C42\u4FDD\u7559 \xB7 A2 AI\u516C\u53F8\u603B\u90E8 \xB7 2.4m\u516C\u5171\u8FDE\u63A5",a.LABELS.link13=(a.LABELS.link13||[]).filter(n=>n.at.x<46).concat(a.LABELS.a2f13)}function co({api:a,select:e,apply:t}){let n=[{id:"ai11",view:"a2f11",at:[77,40.9,0],eye:[79.7,42.1,4.2],name:"11F AI\u7814\u53D1\u5DE5\u4F4D / AI ENGINEERING"},{id:"ai12",view:"a2f12",at:[64,44.8,-14.6],eye:[68.5,46,-12.8],name:"12F \u5185\u90E8\u9879\u76EE\u534F\u4F5C / INTERNAL SPRINT"},{id:"ai13",view:"a2f13",at:[64,48.8,-14.6],eye:[68,49.9,-12.8],name:"13F \u7BA1\u7406\u8463\u4E8B\u4F1A\u8BAE / BOARDROOM"},{id:"ai13bridge",view:"a2f13",at:[51,48.7,4],eye:[54.8,49.8,6.5],name:"13F \u53CC\u5854\u8FDE\u63A5\u5230\u8FBE / TWIN ARRIVAL"}],i=window.HAIXU_R75;i.spaces.push(...n);let r=document.querySelector("#r75Focus");for(let s of n){let l=document.createElement("option");l.value=s.id,l.textContent=s.name,r.append(l)}for(let s of[11,12,13]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r78-a2-"+s+"f-plan.svg",l.target="_blank",l.textContent="A2 "+s+"F \u603B\u90E8\u5E73\u9762 / HQ PLAN",document.querySelector("#r75-space-focus").append(l)}let o=()=>{if(!["a2f11","a2f12","a2f13","link13"].includes(a.state.view))return;let s=document.querySelector("#detail");s.href="/special/\u6D77\u5E8F_R7.8_A2\u603B\u90E8\u8FDE\u7EED\u7A7A\u95F4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html",s.hidden=!1,s.style.display="",s.textContent="\u6253\u5F00AI\u603B\u90E8\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(o).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R78={focus:i.focus,spaces:n,plans:window.R78_DATA.plans},document.body.dataset.r78Ready="true"}function uo({api:a,label:e}){let t=window.R76_DATA?.plan;if(!t)return;let n=a.VIEWS.find(i=>i.id==="a2f1");Object.assign(n,{cn:"A2 1F \u516C\u5171\u534F\u4F5C\u4E0E\u57CE\u5E02\u5BA2\u5385",en:"A2 PUBLIC COMMONS / CITY LOUNGE",sub:"\u745E\u5E7820\u5E2D \xB7 \u534F\u4F5C14\u5E2D \xB7 \u9605\u8BFB14\u5E2D \xB7 \u4E24\u95F4\u9884\u7EA6\u4F1A\u5BA2",desc:"\u5728\u539F\u9996\u5C42\u5185\u8865\u9F50\u5F00\u653E\u534F\u4F5C\u3001\u9605\u8BFB\u5BA2\u5385\u30016\u5E2D\u9884\u7EA6\u4F1A\u8BAE\u3001\u9152\u5E97\u793C\u5BBE\u3001\u5305\u88F9\u4EA4\u63A5\u3001\u5458\u5DE5\u53CA\u4FDD\u6D01\u50A8\u7269\u3001\u827A\u672F\u5C55\u793A\u3002\u5357\u5317\u5165\u53E3\u548C5\u68AF\u5019\u5385\u4FDD\u6301\u901A\u7545\uFF1B\u745E\u5E7820\u5E2D\u4E0E\u539F8\u5E2D\u4F1A\u5BA2\u5385\u4FDD\u7559\u3002",stats:[["\u9996\u5C42\u6BDB\u9762\u79EF","1514.24\u33A1"],["\u8865\u5145\u529F\u80FD\u5206\u533A",t.addedFunctionalArea.toFixed(2)+"\u33A1"],["\u516C\u5171\u73AF\u5ECA\u4E0E\u5916\u4FA7\u4EA4\u901A",t.zones.filter(i=>["RING","PUBLIC"].includes(i.id)).reduce((i,r)=>i+r.area,0).toFixed(2)+"\u33A1"]],legend:[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u5BA2"],["#95765a","\u793C\u5BBE\u4E0E\u540E\u52E4\u670D\u52A1"]],note:"R7.6\u4EC5\u4FEE\u6539A2 1F\u5BA4\u5185\u3002\u5DE5\u4F4D\u4E3A\u4E34\u65F6\u534F\u4F5C\u5EA7\uFF0C\u4E0D\u4EE3\u8868\u4F01\u4E1A\u7F16\u5236\uFF1B\u5404\u7C7B\u5EA7\u4F4D\u4E0D\u53EF\u76F8\u52A0\u4F5C\u4E3A\u6838\u5B9A\u63A5\u5F85\u4EBA\u6570\u3002\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u548C\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),a.LABELS[n.id]=t.labels.map(i=>e(i.cn,i.en,i.at));for(let i of["whole","a2whole"]){let r=a.VIEWS.find(o=>o.id===i);r.sub="R7.6 \xB7 A2\u9996\u5C42\u516C\u5171\u534F\u4F5C / \u57CE\u5E02\u5BA2\u5385",r.desc="A2\u9996\u5C42\u5229\u7528\u539F\u7A7A\u4F59\u533A\u57DF\u589E\u52A0\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u8BAE\u3001\u8BBF\u5BA2\u670D\u52A1\u548C\u540E\u52E4\u50A8\u7269\uFF1B\u745E\u5E78\u53CA\u5357\u5317\u95E8\u4FDD\u7559\u3002A1\u3001\u5176\u4ED6\u697C\u5C42\u3001\u53CC\u5854\u8FDE\u63A5\u548C\u5730\u4E0B\u505C\u8F66\u573A\u7EF4\u6301\u539F\u6A21\u578B\u3002"}a.VIEWS.find(i=>i.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u6D3B\u529B\u516C\u5171\u9996\u5C42 \xB7 \u5171\u4EAB\u666F\u89C2"}function ho({api:a,select:e,apply:t}){let n=window.HAIXU_R75;if(!n)return;let i=document.querySelector("#r75Focus"),r=[{id:"commons",view:"a2f1",at:[50.4,1,-4.6],eye:[52.8,2.2,-6.8],name:"14\u5E2D\u5F00\u653E\u534F\u4F5C / BUSINESS COMMONS"},{id:"reading",view:"a2f1",at:[54,1.1,15],eye:[59.3,2.6,11.4],name:"\u9605\u8BFB\u4E0E\u57CE\u5E02\u5BA2\u5385 / READING LOUNGE"},{id:"meeting2",view:"a2f1",at:[57.3,1.15,-15.7],eye:[59.2,2.35,-13.35],name:"6\u5E2D\u9884\u7EA6\u4F1A\u8BAE / BOOKABLE MEETING"},{id:"services",view:"a2f1",at:[69.6,1,-15.4],eye:[71.15,2.1,-13.4],name:"\u8BBF\u5BA2\u4E0E\u5305\u88F9\u4EA4\u63A5 / VISITOR SERVICES"},{id:"gallery",view:"a2f1",at:[80.5,1.2,16.6],eye:[78,2.5,14.5],name:"\u827A\u672F\u4E0E\u521B\u65B0\u5C55\u793A / ART GALLERY"}];n.spaces.push(...r);for(let c of r){let u=document.createElement("option");u.value=c.id,u.textContent=c.name,i.append(u)}let o=document.querySelector("#r75-space-focus");o.querySelector("h3").textContent="\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS",o.querySelector("p").textContent="\u516C\u5171\u9996\u5C42\u4E0E\u9152\u5E97\u7A7A\u95F4\u5747\u53EF\u72EC\u7ACB\u67E5\u770B\uFF1B\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002";let s=o.querySelector('a[href="/drawings/r75-a2-1f-plan.svg"]');s&&(s.href="/drawings/r76-a2-1f-plan.svg");let l=()=>{if(a.state.view!=="a2f1")return;let c=document.querySelector("#detail");c.href="/special/\u6D77\u5E8F_R7.6_A2\u9996\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",c.hidden=!1,c.style.display="",c.textContent="\u6253\u5F00R7.6\u9996\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(l).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R76={focus:n.focus,spaces:r,plan:window.R76_DATA.plan},document.body.dataset.r76Ready="true"}function fo({api:a,label:e}){let t=window.R75_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(r=>r.id==="a2f"+n.floor);Object.assign(i,{cn:n.floor===1?"A2 1F \u745E\u5E78\u6982\u5FF5\u5E97\u4E0E\u5171\u4EAB\u5927\u5802":n.floor===23?"A2 23F \u9759\u6F9C\u5178\u85CF\u5957\u623F":"A2 24F \u9759\u6F9C\u9AD8\u7EA7\u4F1A\u6240",en:n.floor===1?"LUCKIN CONCEPT / SHARED ARRIVAL":n.floor===23?"STILLWAVE SIGNATURE SUITES":"STILLWAVE PRIVATE HOTEL CLUB",sub:n.floor===1?"20\u5E2D\u5496\u5561\u5E97 \xB7 8\u5E2D\u4F1A\u5BA2\u5385 \xB7 A1\u540C\u6B3E\u5357\u5317\u95E8":n.floor===23?"6\u95F4110\u2014160\u33A1\u5B8C\u6574\u5957\u623F \xB7 \u516C\u5171\u73AF\u5ECA\u4FDD\u7559":"\u827A\u672F\u85CF\u4E66 \xB7 \u79C1\u5BB4\u54C1\u9274 \xB7 \u72EC\u7ACB\u4F1A\u5BA2 \xB7 \u4F1A\u5458\u9152\u5ECA",desc:n.floor===1?"\u84DD\u767D\u4E0E\u81EA\u7136\u6728\u6750\u7684\u745E\u5E78\u6982\u5FF5\u5E97\uFF0C\u70B9\u5355\u3001\u5236\u4F5C\u3001\u53D6\u9910\u3001\u5802\u98DF\u53CA\u540E\u573A\u5206\u522B\u7EC4\u7EC7\u3002\u72EC\u7ACB\u4F1A\u5BA2\u5385\u4F4D\u4E8E\u897F\u5317\uFF0C\u5357\u5317\u95E8\u590D\u7528A1\u77F3\u6750\u95E8\u6846\u3001\u73BB\u7483\u95E8\u5385\u4E0E\u96E8\u68DA\u3002":n.floor===23?"\u516D\u95F4\u5957\u623F\u5B8C\u6574\u5212\u5206\u5367\u5BA4\u3001\u8D77\u5C45\u3001\u8863\u67DC\u3001\u53CC\u76C6\u6D74\u5BA4\u3001\u6D74\u7F38\u548C\u6DCB\u6D74\uFF1B\u4F7F\u7528\u5916\u56F4\u4F59\u91CF\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u548C\u827A\u672F\u8FDE\u63A5\u63A5\u53E3\u3002":"\u6CBF\u5E55\u5899\u5E03\u7F6E\u85CF\u4E66\u827A\u672F\u5385\u300112\u5E2D\u79C1\u5BB4\u3001\u4E24\u95F4\u72EC\u7ACB\u4F1A\u5BA2\u5385\u3001\u4F1A\u5458\u4F11\u606F\u9152\u5ECA\u4E0E\u827A\u672F\u5427\u53F0\uFF1B\u5907\u9910\u3001\u5E03\u8349\u4E0E\u6838\u5FC3\u7B52\u536B\u751F\u95F4\u5206\u5F00\u7EC4\u7EC7\u3002",legend:n.floor===1?[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u4F1A\u5BA2\u4E0E\u5171\u4EAB\u5927\u5802"]]:n.floor===23?[["#c6bdaa","\u5178\u85CF\u5957\u623F"],["#b8b4aa","\u5957\u5185\u6E7F\u533A"]]:[["#95765a","\u79C1\u5BB4\u4E0E\u827A\u672F\u54C1\u996E"],["#c6bdaa","\u4F1A\u5458\u4F11\u606F\u4E0E\u4F1A\u5BA2"]],stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],n.floor===1?["\u5496\u5561 / \u4F1A\u5BA2","20\u5E2D / 8\u5E2D"]:n.floor===23?["\u5B8C\u6574\u5957\u623F","6\u95F4"]:["\u79C1\u5BB4 / \u4F1A\u5BA2","12\u5E2D / 2\u95F4"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],note:"R7.5\u6982\u5FF5\u8BBE\u8BA1\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u54C1\u724C\u7ECF\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),a.LABELS[i.id]=n.labels.map(r=>e(r.cn,r.en,r.at))}for(let n of[23,24]){let i=a.VIEWS.find(r=>r.id==="link"+n);i.cn=n===23?"23F \u53CC\u5854\u827A\u672F\u5ECA\u4E0E\u5178\u85CF\u5957\u623F":"24F \u53CC\u5854\u5496\u5561\u5ECA\u4E0E\u9AD8\u7EA7\u4F1A\u6240",i.sub=n===23?"A1\u9152\u5E97\u4FDD\u7559 \xB7 A2\u516D\u95F4\u5178\u85CF\u5957\u623F":"A1\u9152\u5E97\u4FDD\u7559 \xB7 \u8FDE\u63A5\u5496\u5561\u5427 \xB7 A2\u9AD8\u7EA7\u4F1A\u6240",i.desc+=" A2\u672C\u5C42\u91C7\u7528R7.5\u72EC\u7ACB\u8BBE\u8BA1\u3002",a.LABELS[i.id]=a.LABELS[i.id].filter(r=>r.at.x<46).concat(a.LABELS["a2f"+n])}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(r=>r.id===n);i.sub="R7.5 \xB7 A2\u745E\u5E78\u6982\u5FF5\u5E97 / \u5178\u85CF\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",i.desc="A2\u9996\u5C4220\u5E2D\u745E\u5E78\u6982\u5FF5\u5E97\u3001\u5171\u4EAB\u4F1A\u5BA2\u5385\u548CA1\u540C\u6B3E\u5357\u5317\u95E8\uFF1B23F\u516D\u95F4\u5178\u85CF\u5957\u623F\uFF0C24F\u9AD8\u7EA7\u9152\u5E97\u4F1A\u6240\u3002A1\u3001A2\u5176\u4ED6\u697C\u5C42\u3001\u827A\u672F\u8FDE\u63A5\u5ECA\u548C204\u4F4D\u5730\u4E0B\u505C\u8F66\u573A\u4FDD\u7559\u3002",i.note="\u5C40\u90E8\u6982\u5FF5\u51E0\u4F55\u5DF2\u68C0\u67E5\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u5DE5\u7A0B\u6761\u4EF6\u53CA\u8FD0\u8425\u8BB8\u53EF\u4ECD\u5F85\u4E13\u4E1A\u786E\u8BA4\u3002"}a.VIEWS.find(n=>n.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u745E\u5E78\u4E0E\u5357\u5317\u5165\u53E3 \xB7 \u516C\u5171\u666F\u89C2"}}function po({api:a,select:e,apply:t}){let n=document.createElement("div");n.id="r75-space-focus",n.innerHTML='<h3>R7.5 \u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="r75Focus"><option value="">\u9009\u62E9\u745E\u5E78\u3001\u5957\u623F\u6216\u4F1A\u6240\u2026</option></select><p style="font-size:10px">\u5957\u623F\u6BDB\u9762\u79EF\u5305\u542B\u5899\u4F53\u4E0E\u67F1\u4F4D\uFF1B\u8BC4\u7EA7\u548C\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002</p>';let i=[{id:"luckin",view:"a2f1",at:[79.6,1.55,-7.3],eye:[78.8,2.25,.2],name:"\u745E\u5E78\u5236\u4F5C\u5427\u53F0 / LUCKIN BAR"},{id:"meeting",view:"a2f1",at:[50,-0,-12],eye:[52,3.6,-8.5],name:"\u9996\u5C42\u4F1A\u5BA2\u5385 / MEETING LOUNGE"},...window.R75_DATA.plans.find(s=>s.floor===23).rooms.map(s=>({id:s.id,view:"a2f23",at:[s.bed[0],87.9,s.bed[1]],eye:[s.bed[0]+.6,88.7,s.bed[1]+(s.bed[2]===0?3.1:-Math.min(3.1,s.bed[1]-10.5))],name:s.id+" "+s.name+" / "+s.area+"\u33A1"})),{id:"club",view:"a2f24",at:[73,91.95,14.2],eye:[67.4,92.9,10.9],name:"\u4F1A\u6240\u827A\u672F\u5427\u53F0 / CLUB ART BAR"},{id:"dining",view:"a2f24",at:[72,91.8,-13.7],eye:[68,94.2,-9],name:"12\u5E2D\u79C1\u5BB4 / PRIVATE DINING"},{id:"library",view:"a2f24",at:[53,91.8,-14],eye:[58,94.1,-9],name:"\u827A\u672F\u85CF\u4E66\u5385 / ART LIBRARY"}],r=n.querySelector("select");for(let s of i){let l=document.createElement("option");l.value=s.id,l.textContent=s.name,r.append(l)}let o=s=>{let l=i.find(c=>c.id===s);l&&(e(l.view),a.state.ceiling=!1,a.state.lighting=!0,t(),requestAnimationFrame(()=>{a.camera.fov=65,a.camera.near=.05,a.camera.far=800,a.camera.updateProjectionMatrix(),a.controls.minDistance=.35,a.controls.target.set(...l.at),a.camera.position.set(...l.eye),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r75Focus=s}))};r.onchange=()=>o(r.value);for(let s of[1,23,24]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r75-a2-"+s+"f-plan.svg",l.target="_blank",l.textContent="A2 "+s+"F \u771F\u5B9E\u6BD4\u4F8B\u5E73\u9762 / PLAN",n.append(l)}document.querySelector("#viewControls").append(n),new MutationObserver(()=>{let s=a.state.view;if(["a2f1","a2f23","a2f24","link23","link24"].includes(s)){let l=document.querySelector("#detail");l.href="/special/\u6D77\u5E8F_R7.5_A2\u4E09\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",l.hidden=!1,l.style.display="",l.textContent="\u6253\u5F00R7.5\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"}}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R75={focus:o,spaces:i},document.body.dataset.r75Ready="true"}function mo({api:a,label:e}){let t=window.R72_DATA;if(!t)return;if(t.lobby){let r=t.lobby,o=a.VIEWS.find(s=>s.id==="a2f1");o.cn="A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385",o.en="MINIMAL FUTURIST LOBBY",o.sub="\u6D41\u7EBF\u793C\u5BBE \xB7 \u6F6E\u6C50\u96D5\u5851 \xB7 \u516C\u5171\u4F11\u606F",o.desc="\u6D45\u8272\u77FF\u7269\u9970\u9762\u3001\u73E0\u5149\u91D1\u5C5E\u548C\u67D4\u548C\u7EBF\u6027\u7167\u660E\u3002\u5357\u5165\u53E3\u7ECF\u4E1C\u4FA7\u516C\u5171\u73AF\u5ECA\u8FDE\u63A5\u4E94\u68AF\u5019\u68AF\u5385\uFF0C\u793C\u5BBE\u53CA\u4F11\u606F\u5BB6\u5177\u907F\u5F00\u901A\u9053\u3002",o.stats=[["A2\u5B9E\u9645\u9996\u5C42\u9762\u79EF",r.area.toFixed(2)+"\u33A1"],["\u516C\u5171\u4F11\u606F",r.seatCount+"\u5E2D"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]],o.note="A1\u9996\u5C42\u5546\u4E1A\u4E0E\u5927\u5802\u4FDD\u7559\uFF1BA2\u6269\u5927\u5EFA\u7B51\u5916\u6846\uFF0C\u6838\u5FC3\u7B52\u6574\u4F53\u4E1C\u79FB2m\uFF1B\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u6301\u3002\u673A\u7535\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u96D5\u5851\u56FA\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",a.LABELS.a2f1=r.labels.map(s=>e(s.cn,s.en,s.at))}for(let r of t.plans){let o=a.VIEWS.find(s=>s.id==="a2f"+r.floor);o.cn="A2 "+r.floor+"F "+(r.floor===22?"\u9759\u6F9C\u7CBE\u54C1\u9152\u5E97":"\u9759\u6F9C\u5178\u85CF\u9876\u7EA7\u5957\u623F"),o.en=r.floor===22?"STILLWAVE / PREMIER GUEST ROOMS":"STILLWAVE / SIGNATURE SUITES",o.sub="A2 "+r.floor+"F \xB7 "+r.rooms.length+"\u95F4 \xB7 \u4E0EA1\u9152\u5E97\u8FDE\u63A5",o.desc=r.floor===22?"\u5EF6\u7EEDA1\u9759\u6F9C\u7684\u6D77\u7EFF\u3001\u6696\u7070\u3001\u6728\u9970\u9762\u4E0E\u827A\u672F\u9648\u8BBE\uFF1B\u5BA2\u623F\u6CBF\u5E55\u5899\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u3002":"\u56DB\u95F4\u8F83\u5927\u7684\u5178\u85CF\u5957\u623F\uFF0C\u72EC\u7ACB\u8D77\u5C45\u3001\u77F3\u6750\u6D74\u5BA4\u3001\u827A\u672F\u9648\u8BBE\u548C2700K\u6696\u5149\uFF1B\u5EF6\u7EED\u9759\u6F9C\u5B89\u9759\u514B\u5236\u7684\u98CE\u683C\u3002",o.stats=[["\u5BA2\u623F / \u5957\u623F",r.rooms.length+"\u95F4"],["A2\u5B9E\u9645\u6BDB\u9762\u79EF",r.area+"\u33A1"],["\u6807\u9AD8","+"+r.elevation.toFixed(2)+"m"]],o.note="\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u7559\uFF0C\u5916\u56F4\u652F\u627F\u53CA\u5E55\u5899\u6309\u6269\u5BB9\u8F6E\u5ED3\u91CD\u65B0\u7EC4\u7EC7\u3002\u9152\u5E97\u8BC4\u7EA7\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u6E7F\u533A\u673A\u7535\u4E0E\u670D\u52A1\u8FD0\u8425\u987B\u4E13\u4E1A\u590D\u6838\u3002",a.LABELS[o.id]=r.labels.map(s=>e(s.cn,s.en,s.at))}for(let r of t.bridges){let o=a.VIEWS.find(s=>s.id==="link"+r.floor);o.cn=r.floor+"F "+(r.floor===24?"\u53CC\u5854\u9152\u5E97\u5496\u5561\u5427":r.floor===23?"\u53CC\u5854\u5178\u85CF\u89C2\u666F\u5ECA":"\u53CC\u5854\u827A\u672F\u89C2\u666F\u5ECA"),o.en=r.floor===24?"HOTEL CAFE / CONNECTED FLOOR":"ART GALLERY / CONNECTED FLOOR",o.sub="A1 + \u8FDE\u5ECA + A2 \xB7 2.4m\u8D2F\u901A\u901A\u9053",o.desc=r.floor===24?"\u9152\u5E97\u5496\u5561\u5236\u4F5C\u3001\u70B9\u5355\u4E0E\u53D6\u9910\u4F4D\u4E8E\u5317\u4FA7\uFF1B\u4E24\u4FA7\u4FDD\u7559\u516C\u5171\u89C2\u666F\u5EA7\u4F4D\uFF0C\u6392\u961F\u533A\u72EC\u7ACB\u4E8E\u4E2D\u592E\u901A\u9053\u3002":"\u89C2\u666F\u73BB\u7483\u3001\u539F\u521B\u6F6E\u6C50\u827A\u672F\u88C5\u7F6E\u4E0E\u6C99\u53D1\u4F11\u606F\u533A\u5206\u5E03\u4E24\u4FA7\u3002\u4E2D\u592E\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u9152\u5E97\u516C\u5171\u73AF\u5ECA\u3002",o.stats=[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u4F11\u606F\u5EA7\u4F4D",r.seats+"\u5E2D\uFF08\u6982\u5FF5\uFF09"],["\u8FDE\u7EED\u901A\u9053","2.4m"]],o.note="\u4FDD\u7559\u539F\u8FDE\u63A5\u697C\u677F\u548C\u63A5\u53E3\uFF1B30m\u8DE8\u5EA6\u652F\u627F\u3001\u9644\u52A0\u8377\u8F7D\u3001\u53D8\u5F62\u7F1D\u3001\u6D88\u9632\u548C\u673A\u7535\u4ECD\u672A\u4E13\u9879\u9A8C\u8BC1\u3002",a.LABELS[o.id]=a.LABELS[o.id].slice(0,3).concat(r.labels.map(s=>e(s.cn,s.en,s.at)));for(let s of t.plans)s.floor===r.floor&&a.LABELS[o.id].push(...s.labels.map(l=>e(l.cn,l.en,l.at)))}let n=a.VIEWS.find(r=>r.id==="whole");n.sub="A1\u4FDD\u7559 \xB7 A2 22F\u9152\u5E97 / 23F\u5178\u85CF\u5957\u623F \xB7 \u827A\u672F\u8FDE\u5ECA\u53CA\u9152\u5E97\u5496\u5561\u5427",n.desc="A2 22F\u65B0\u589E7\u95F4\u5BA2\u623F\u300123F\u65B0\u589E4\u95F4\u9876\u7EA7\u5957\u623F\uFF1B22\u201423F\u8FDE\u63A5\u827A\u672F\u4F11\u606F\u533A\u300124F\u9152\u5E97\u5496\u5561\u5427\u3002A2\u9996\u5C42\u65B0\u589E\u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385\uFF1BA1\u539F\u6709\u7A7A\u95F4\u53CA\u9996\u5C42\u666F\u89C2\u4FDD\u7559\u3002",n.note="R7.3 A2\u6269\u5BB9\u6982\u5FF5\u7248\u672C\uFF1B\u7ED3\u6784\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u65E0\u969C\u788D\u4E0E\u8FD0\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002",n.sub="A1\u4FDD\u7559 \xB7 A2\u6BCF\u5C421279\u20141514\u33A1 \xB7 120m / 30F",n.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"],["\u7535\u68AF / \u697C\u68AF","A2 5\u90E8 / 2\u5904"]];let i=a.VIEWS.find(r=>r.id==="a2whole");i.sub="120m / 30F \xB7 22F\u9152\u5E97 / 23F\u5957\u623F",i.desc="\u9996\u5C42\u672A\u6765\u4E3B\u4E49\u5927\u5385\u300122F\u7CBE\u54C1\u9152\u5E97\u4E0E23F\u5178\u85CF\u5957\u623F\u5DF2\u6DF1\u5316\uFF0C\u5176\u4ED6A2\u697C\u5C42\u5BA4\u5185\u4ECD\u672A\u8BBE\u8BA1\u3002"}function go({api:a,select:e}){let t=window.R72_DATA;if(!t)return;let n=document.createElement("div");n.id="hotelR72Focus",n.innerHTML='<h3>\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="hotelRoomFocus"><option value="">\u9009\u62E9\u5BA2\u623F\u6216\u516C\u5171\u7A7A\u95F4\u2026</option></select><p style="font-size:10px">\u623F\u95F4\u9762\u79EF\u4E3A\u6982\u5FF5\u6BDB\u9762\u79EF\uFF1B\u8BC4\u7EA7\u4E0E\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002</p>';let i=n.querySelector("select"),r=[],o=a.camera.fov;for(let s of t.plans.filter(l=>l.floor!==23))for(let l of s.rooms){let c=l.entry,u=[l.bed[0],s.elevation+.9,l.bed[1]];r.push({id:l.id,view:"a2f"+s.floor,at:u,eye:[(c[0][0]+c[1][0])/2-2.4,s.elevation+3.5,(c[0][1]+c[1][1])/2+3.4],label:l.id+" \xB7 "+l.area.toFixed(1)+"\u33A1 \xB7 "+l.type})}t.lobby&&t.version!=="R7.5"&&r.push({id:"lobby1",view:"a2f1",at:[74,1.3,14],eye:[74,3.8,23],fov:68,label:"A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385 / LOBBY"}),r.push({id:"gallery22",view:"link22",at:[29,84,-7],eye:[23,87,-2],label:"22F \u827A\u672F\u89C2\u666F\u4F11\u606F\u5ECA / ART GALLERY"},{id:"gallery23",view:"link23",at:[31,88,-7],eye:[24,91,-2],label:"23F \u5178\u85CF\u827A\u672F\u4F11\u606F\u5ECA / SIGNATURE GALLERY"},{id:"cafe24",view:"link24",at:[22,91.8,-7.5],eye:[28,94.5,-3],label:"24F \u9152\u5E97\u5496\u5561\u5427 / HOTEL CAFE"});for(let s of r){let l=document.createElement("option");l.value=s.id,l.textContent=s.label,i.append(l)}i.onchange=()=>{let s=r.find(l=>l.id===i.value);s&&(e(s.view),requestAnimationFrame(()=>{a.state.view===s.view&&(a.camera.fov=s.fov||o,a.camera.near=.05,a.camera.far=700,a.camera.updateProjectionMatrix(),a.controls.target.set(...s.at),a.camera.position.set(...s.eye),a.camera.lookAt(a.controls.target),a.controls.update(),a.camera.updateMatrixWorld(!0),document.body.dataset.hotelFocus=s.id)}))},n.insertAdjacentHTML("beforeend",'<a class="primary" href="/drawings/r73-a2-lobby-plan.svg" target="_blank">A2\u5927\u5385\u5E73\u9762 / LOBBY PLAN</a><a class="primary" href="/drawings/r73-a2-22f-plan.svg" target="_blank">A2\u9152\u5E97\u5E73\u9762 / HOTEL PLANS</a><a class="primary" href="/drawings/r73-a2-23f-plan.svg" target="_blank">A2 23F\u5957\u623F\u5E73\u9762 / SUITES PLAN</a><a class="primary" href="/drawings/r72-hotel-cafe-bridge.svg" target="_blank">24F\u5496\u5561\u8FDE\u5ECA\u5E73\u9762 / CAFE PLAN</a>'),document.querySelector("#viewControls").append(n),window.HAIXU_HOTEL_R72={focus:s=>{i.value=s,i.dispatchEvent(new Event("change"))},spaces:r}}function _o({api:a,select:e}){let t=b=>document.querySelector(b),n=t(".side.left"),i=t("#floorSearch");t("#nav").hidden=!0,t("#jumpFloor").hidden=!0,t(".nav-tabs").hidden=!0,t("#navCount").hidden=!0,t("#emptyNav").hidden=!0,n.querySelector("h2").textContent="\u53CC\u5854\u5BFC\u822A",i.placeholder="\u641C\u7D22\u697C\u5C42\u3001\u7A7A\u95F4\u6216\u4E13\u9879\u2026";let r=document.createElement("div");r.className="campus-tabs",r.setAttribute("role","tablist");let o=[["overview","\u603B\u89C8"],["a1","A1"],["a2","A2"],["links","\u8FDE\u63A5"],["special","\u4E13\u9879"]];r.innerHTML=o.map(([b,T])=>`<button role="tab" data-campus-tab="${b}" aria-selected="${b==="overview"}">${T}</button>`).join(""),i.after(r);let s=document.createElement("p");s.className="campus-summary";let l=document.createElement("div");l.id="campusNav",r.after(s,l);let c=document.createElement("div");c.hidden=!0,c.innerHTML='<button id="r7-whole"></button><button id="r7-a2"></button><button id="r7-core"></button><button id="r7-basement"></button><select id="r7-floor"><option value=""></option>'+a.VIEWS.filter(b=>/^a2f\d+$/.test(b.id)).map(b=>`<option value="${b.id.slice(3)}">${b.id.slice(3)}</option>`).join("")+'</select><select id="r7-link"><option value=""></option>'+[13,22,23,24,25].map(b=>`<option>${b}</option>`).join("")+"</select>",n.append(c);let u=t("#groundAControls");u&&t("#viewControls").append(u);let h="overview",f=new Set(["store","cafe","r6local","r6podium","r5ground","p0overview"]),d=b=>["whole","a1whole","a2whole","campus","section","floorcut","lifts"].includes(b)?"overview":b==="underground"||b.startsWith("link")||b==="a2core"?"links":b.startsWith("a2f")||/^a2b[12]$/.test(b)?"a2":f.has(b)||b.startsWith("special-file-")?"special":"a1",p=b=>["b2","a2b2"].includes(b)?-2:["b1","a2b1"].includes(b)?-1:b==="ground"?1:b==="roof"?26:b==="office"?12:b==="hotel"?22:b==="bar"?25:Number(b.match(/(?:rental|a2f|link)(\d+)/)?.[1]||b.match(/(\d+)$/)?.[1]||0),m=[{id:"whole",cn:"\u53CC\u5854\u6574\u680B\u603B\u89C8",en:"A1 + A2 / CAMPUS"},{id:"a1whole",cn:"A1 \u6D77\u5E8F\u539F\u5854",en:"100m / 25 FLOORS"},{id:"a2whole",cn:"A2 \u672A\u6765\u6298\u5E06",en:"120m / 30 FLOORS"},{id:"campus",cn:"\u9996\u5C42\u4E0E\u5BA4\u5916\u666F\u89C2",en:"GROUND / LANDSCAPE"},{id:"section",cn:"\u53CC\u5854\u5206\u5C42\u5256\u9762",en:"EXPLODED VIEW"},{id:"floorcut",cn:"\u6309\u697C\u5C42\u5256\u5207",en:"FLOOR SECTION"},{id:"lifts",cn:"\u7535\u68AF\u4E0E\u6743\u9650",en:"LIFT STRATEGY"}],x=(window.CAMPUS_SPECIAL||[]).map((b,T)=>({...b,id:"special-file-"+T,en:"INDEPENDENT SPECIALIST VIEWER"}));function y(){return[...m,...x,...a.VIEWS.filter(b=>!m.some(T=>T.id===b.id)),{id:"underground",cn:"\u53CC\u5854B1/B2\u505C\u8F66\u573A",en:"204 BAYS / CONNECTED"}].filter((b,T,P)=>P.findIndex(N=>N.id===b.id)===T)}let E=b=>b.startsWith("special-file-")?"\u2197":/^a2b[12]$/.test(b)?"A2 \xB7 B"+b.slice(-1):b.startsWith("a2f")?"A2 \xB7 "+p(b)+"F":b.startsWith("link")?p(b)+"F":b==="b1"?"B1":b==="b2"?"B2":p(b)?p(b)===26?"RF":p(b)+"F":{whole:"\u53CC\u5854",a1whole:"A1",a2whole:"A2",campus:"1F",a2core:"CORE",underground:"B1/2",section:"\u5256\u9762",floorcut:"\u5256\u5207",lifts:"\u7535\u68AF"}[b]||"\u4E13\u9879";function M(){let b=i.value.trim().toLowerCase(),T=y().filter(P=>(b||d(P.id)===h)&&(!b||(P.cn+" "+P.en+" "+E(P.id)).toLowerCase().includes(b)));if(!b&&["a1","a2","links"].includes(h)&&T.sort((P,N)=>p(P.id)-p(N.id)),s.textContent=b?`${T.length} \u4E2A\u7ED3\u679C \xB7 \u8DE8\u5854\u641C\u7D22`:{overview:"\u4ECE\u6574\u4F53\u3001\u5854\u697C\u5230\u9996\u5C42\u666F\u89C2",a1:"A1 \xB7 \u5730\u4E0B2\u5C42 / \u5730\u4E0A25\u5C42",a2:window.R828_DATA||window.R827_DATA?"A2 \xB7 \u5546\u4E1A\u9910\u996E / \u96C6\u56E2\u603B\u90E8 / \u9AD8\u7BA1 / \u9152\u5E97":"A2 \xB7 \u745E\u5E78 / \u9152\u5E97 / \u9876\u7EA7\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",links:"13F\u53CA22\u201425F \xB7 \u6838\u5FC3\u7B52 / \u53CC\u5854\u505C\u8F66\u573A",special:x.length+"\u4E2A\u72EC\u7ACB\u4E13\u9879\u67E5\u770B\u5668\u53CA\u5C40\u90E8\u89C6\u56FE"}[h],l.replaceChildren(),!T.length){let P=document.createElement("p");P.className="campus-summary",P.textContent="\u6CA1\u6709\u627E\u5230\u5339\u914D\u9879",l.append(P)}for(let P of T){let N=document.createElement("button");N.className="campus-view",N.dataset.campusView=P.id,N.classList.toggle("active",a.state.view===P.id),N.setAttribute("aria-current",a.state.view===P.id?"page":"false");let k=document.createElement("span");k.className="campus-number",k.textContent=E(P.id);let J=document.createElement("span");J.className="campus-name";let Y=document.createElement("strong");Y.textContent=P.cn;let X=document.createElement("small");X.textContent=P.en,J.append(Y,X),N.append(k,J),P.url&&(N.dataset.specialUrl=P.url),N.onclick=()=>{if(P.url){window.open(P.url,"_blank","noopener");return}P.id==="underground"?t("#r7-basement").click():e(P.id),document.body.classList.remove("drawer-open"),t("#mobileFloors").setAttribute("aria-expanded","false")},l.append(N)}r.querySelectorAll("button").forEach(P=>P.setAttribute("aria-selected",String(P.dataset.campusTab===h)))}r.querySelectorAll("button").forEach(b=>b.onclick=()=>{h=b.dataset.campusTab,i.value="",M()}),i.oninput=M,i.onkeydown=b=>{b.key==="Enter"&&l.querySelector("button")?.click()};let S=document.createElement("span");S.id="campusBreadcrumb",t(".badge").prepend(S);function A(){let b=a.state.view;u&&(u.hidden=!["ground","r6local"].includes(b)),h=d(b),i.value="",S.textContent=b.startsWith("a2")?"A2 / \u9759\u6F9C\u9152\u5E97\u4E0E\u672A\u6765\u6298\u5E06":b.startsWith("link")?"A1 \u21C4 A2 / \u8FDE\u63A5\u5C42":h==="a1"?"A1 / \u6D77\u5E8F\u539F\u5854":b==="campus"?"\u53CC\u5854 / \u9996\u5C42\u666F\u89C2":b==="whole"?"\u53CC\u5854 / \u5EFA\u7B51\u603B\u89C8":"\u6D77\u5E8F / "+(h==="special"?"\u4E13\u9879\u67E5\u770B":"\u5EFA\u7B51\u7814\u7A76"),M();let T=t("#campusPlanLink");T&&(T.hidden=!["whole","campus"].includes(b))}new MutationObserver(A).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),t("#homeView").onclick=()=>{e("whole"),A(),document.body.classList.remove("drawer-open")},t("#resetView").addEventListener("click",()=>window.HAIXU_R7?.refit("persp"));let F=document.createElement("a");return F.id="campusPlanLink",F.className="primary",F.href="/drawings/campus-ground-r71.svg",F.target="_blank",F.textContent="\u9996\u5C42\u53CC\u5854\u666F\u89C2\u5E73\u9762 / SITE PLAN",t("#viewDetails").append(F),A(),{render:M,sync:A}}var xo=`.campus-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;background:#edf2ef;border-radius:9px;padding:4px;margin:12px 0 8px}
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
`;(async()=>{for(;!window.HAI_XU_MASTER||document.body.dataset.ready!=="true"||document.querySelector("#panelToggle").disabled;)await new Promise(g=>setTimeout(g,150));let a=window.HAI_XU_MASTER,{models:e,state:t,VIEWS:n,LABELS:i,camera:r,controls:o}=a,s=window.R7_DATA,l=e.whole.parent,c=g=>document.querySelector(g),u=(g,v,I)=>({cn:g,en:v,at:new _(...I)});function h(g,v,I,W,H,$=[],se="\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u632F\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"){e[g]=W,W.visible=!1,l.add(W),n.push({id:g,group:"R7 \u53CC\u5854",cn:v,en:I,sub:"A1\u4FDD\u7559 / A2 120m\u672A\u6765\u6298\u5E06 / \u5EFA\u7B51\u5916\u5F62\u53CA\u6838\u5FC3\u7B52\u9636\u6BB5",desc:"\u672C\u8F6E\u4EC5\u6DF1\u5316A2\u5EFA\u7B51\u5916\u5F62\u3001\u697C\u677F\u3001\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u53CC\u697C\u68AF\u53CA\u8FDE\u63A5\u4F53\u3002A2\u5BA4\u5185\u4E0E\u529E\u516C\u5E03\u5C40\u6682\u4E0D\u8BBE\u8BA1\u3002",stats:H,legend:[["#56737a","\u516C\u5171\u53CA\u529E\u516C"],["#9cbdbb","\u4F4E\u53CD\u5C04\u73BB\u7483"],["#aa9771","\u8FDE\u63A5\u7A7A\u95F4"]],note:se}),i[g]=$}let f=new oe;f.name="A2_120m_VIEW",f.userData.r7Twin=!0;for(let g of s.plans){let v=e.whole.getObjectByName("A2_"+String(g.floor).padStart(2,"0")+"F");if(!v)throw Error("A2 floor missing "+g.floor);f.add(v.clone(!0)),h("a2f"+g.floor,"A2 "+g.floor+"F "+g.name[0],g.name[1],v.clone(!0),[["\u6BDB\u9762\u79EF",g.area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5E03\u5C40","\u6682\u4E0D\u8BBE\u8BA1"],["\u6807\u9AD8","+"+g.elevation.toFixed(2)+"m"]],g.labels.map(I=>u(I.cn,I.en,I.at)))}let d;e.whole.getObjectByName("A2_13F").traverse(g=>{g.userData.a2CoreRoot&&(d=g)});let p=d,m=new oe;m.userData.r7Twin=!0,m.userData.tower="A2";let x=d.clone(!0);x.position.y=47.7,m.add(x);let y=new Ge([[56,-8],[72,-8],[72,8],[56,8]].map(g=>new C(...g)));for(let g of s.plans[12].coreLayout.slabOpenings)y.holes.push(new wt([[g[0],g[1]],[g[0],g[3]],[g[2],g[3]],[g[2],g[1]]].map(v=>new C(...v))));let E=new pn(y,{depth:.18,bevelEnabled:!1,curveSegments:1});E.rotateX(Math.PI/2);let M=new Te(E,new Xe({color:"#c7c6b9",roughness:.72}));M.name="A2 core floor with aligned shaft openings",M.position.y=47.7,M.userData.category="slabs",m.add(M),h("a2core","A2 \u4E94\u68AF\u6838\u5FC3\u7B52","A2 / FIVE LIFT CORE",m,[["\u6838\u5FC3\u7B52","16m \xD7 16m"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"],["\u5019\u68AF\u5385\u51C0\u6DF1","3.05m"]],s.plans[12].labels.map(g=>u(g.cn,g.en,g.at)),"A1\u6D77\u7EFF\u77F3\u6750\u3001\u9999\u69DF\u91D1\u5C5E\u53CA\u6696\u7070\u98CE\u683C\u3002\u8FD0\u529B\u3001\u9876\u5C42\u673A\u623F\u3001\u524D\u5BA4\u3001\u6392\u70DF\u548C\u7ED3\u6784\u6761\u4EF6\u5747\u5F85\u4E13\u9879\u590D\u6838\u3002");let S=e.whole.getObjectByName("A2_120m_FACETED_CROWN");S&&f.add(S.clone(!0));let A=e.whole.getObjectByName("A2_FUTURE_FACADE_RIBBONS");A&&f.add(A.clone(!0)),h("a2whole","A2 \u672A\u6765\u6298\u5E06\u5854","FUTURE SAIL / A2",f,[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u6BDB\u9762\u79EF","42,276.69\u33A1"],["\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"]],[u("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL 120",[64,84,0])]);let F={13:"rental13",22:"hotel",23:"hotel23",24:"hotel24",25:"bar"};for(let g of s.links){let v=new oe;v.name="R7_CONNECTED_"+g.floor,v.userData.r7Composite=!0;let I=e[F[g.floor]].clone(!0);I.visible=!0;let W=e.whole.getObjectByName({13:"Rental_13F",22:"22F_STILLWAVE__\u9759\u6F9C",23:"HAIXU_HOTEL_23F_REPAIRED",24:"HAIXU_HOTEL_24F_REPAIRED",25:"25F_TIDE_100__\u6F6E\u5E8F"}[g.floor]);if(!W)throw Error("A1 reference floor absent "+g.floor);W.updateWorldMatrix(!0,!0),I.updateMatrixWorld(!0);let H=new we().setFromObject(W).min.y,$=H-new we().setFromObject(I).min.y;I.position.y+=$,I.userData.r7FloorAlignment={referenceY:H,shift:$},v.add(I),v.add(e.whole.getObjectByName("A2_"+String(g.floor).padStart(2,"0")+"F").clone(!0));let se=e.whole.getObjectByName("LINK_"+g.floor+"F");v.add(se.clone(!0)),h("link"+g.floor,g.floor+"F \u53CC\u5854\u8FDE\u7EED\u8FDE\u63A5","TWIN CONNECTED FLOOR",v,[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u8FDE\u7EED\u901A\u9053","2.4m"],["\u8FDE\u63A5\u6807\u9AD8","+"+g.elevation.toFixed(2)+"m"]],[u("A1 \u63A5\u5165\u524D\u5385","A1 ARRIVAL",[13,g.elevation+1.4,g.floor===13?4:-5]),u("\u53CC\u5854\u8FDE\u63A5","TWIN CONNECTION",[31,g.elevation+1.4,g.floor===13?4:-5]),u("A2 \u516C\u5171\u73AF\u5ECA","A2 PUBLIC RING",[55,g.elevation+1.4,g.floor===13?4:-5])],g.floor===13?"\u4E3B\u7BA1\u529E\u516C\u5BA4\u79FB\u5165\u539F\u4EA4\u4ED8\u533A\uFF1B\u4EA4\u4ED8\u533A\u6539\u4E3A\u4E24\u4E2A\u534F\u4F5C\u5DE5\u4F4D\u300230m\u8DE8\u8D8A\u652F\u627F\u3001\u53D8\u5F62\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002":"23F\u7ECF\u516C\u5171\u7BA1\u5BB6\u6C99\u9F99\u63A5\u5165\uFF0C8\u95F4\u9152\u5E97\u5957\u623F\u4FDD\u7559\uFF1B25F\u5427\u53F0\u7F29\u77ED\u5E76\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\u3002\u56DB\u5C42\u8FDE\u63A5\u4F53\u652F\u627F\u3001\u58F0\u632F\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002")}let b=n.find(g=>g.id==="whole");Object.assign(b,{cn:"R7 \u53CC\u5854\u6574\u680B\u603B\u89C8",en:"HAIXU TWIN FUTURE SAIL",sub:"A1 100m\u4FDD\u7559 \xB7 A2 120m / 30\u5C42 \xB7 13F\u53CA22\u201425F\u8FDE\u63A5",desc:"A2\u4EE5\u672A\u6765\u6298\u5E06\u4F53\u91CF\u3001\u91D1\u5C5E\u808B\u7EBF\u53CA\u9000\u53F0\u51A0\u90E8\u5F62\u6210\u8F83\u9AD8\u4E3B\u5854\u3002\u4FDD\u7559A1\u3001\u88D9\u697C\u53CA\u4E0A\u90E8\u8BBE\u8BA1\uFF0C\u5730\u4E0B\u505C\u8F66\u573A\u6CBF\u7528A1\u7EC4\u4EF6\u5EF6\u4F38\u81F3A2\u3002",stats:[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u8FDE\u63A5\u5C42","13F / 22\u201425F"]],note:"\u672C\u8F6E\u4E3A\u5EFA\u7B51\u5916\u5F62\u5DE5\u4F5C\u7248\u672C\uFF1BA2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002\u9AD8\u7A7A\u8FDE\u63A5\u652F\u627F\u3001\u72EC\u7ACB\u57FA\u7840\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u987B\u4E13\u9879\u8BBE\u8BA1\uFF1B\u5730\u4E0B\u505C\u8F66\u573A\u5EF6\u4F38\u81F3A2\uFF0C\u7ED3\u6784\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),Object.assign(b,{cn:"\u6D77\u5E8F\u53CC\u5854\u6574\u680B\u603B\u89C8",sub:"A1\u6D77\u5E8F\u539F\u5854 \xB7 A2\u672A\u6765\u6298\u5E06 \xB7 \u9996\u5C42\u516C\u5171\u666F\u89C2",desc:"\u4ECE\u53CC\u5854\u603B\u89C8\u8FDB\u5165A1\u3001A2\u3001\u8FDE\u63A5\u5C42\u6216\u9996\u5C42\u666F\u89C2\u3002\u539F\u5854\u5404\u5C42\u8BBE\u8BA1\u4FDD\u7559\uFF0CA2\u5BA4\u5185\u6682\u672A\u8BBE\u8BA1\u3002"}),i.whole=[u("A1 \u6D77\u5E8F","HAI XU / 100m",[0,103,0]),u("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL / 120m",[64,123,0])],i.rental13=(i.rental13||[]).filter(g=>g.at.x<10).concat([u("\u4E3B\u7BA1\u529E\u516C\u5BA4","DIRECTOR OFFICE",[13,49.2,-6]),u("\u4EA4\u4ED8\u534F\u4F5C","DELIVERY / 2 DESKS",[13,49.2,0]),u("\u53CC\u5854\u63A5\u5165","TWIN ARRIVAL",[13,49.2,7])]);let T=n.find(g=>g.id==="bar");T.stats=[["A1\u9152\u5427\u4FDD\u7559\u5EA7\u4F4D","49\u5E2D"],["\u8FDE\u63A5\u901A\u9053","2.4m"],["\u821E\u6C60\u53CA\u536B\u751F\u95F4","\u4FDD\u7559"]],T.note="\u4E3B\u5427\u53F0\u7F29\u77ED\u81F3\u8FDE\u63A5\u901A\u9053\u5357\u4FA7\uFF0C\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\uFF1B\u8FDE\u63A5\u9152\u5ECA\u5EA7\u4F4D\u4E0D\u4F5C\u4E3A\u6574\u5C42\u6838\u5B9A\u5BB9\u91CF\u3002";let P=new oe;P.name="A1_ISOLATED_TOWER",P.userData.r7Twin=!0;for(let g of e.whole.children)g.userData.tower==="A2"||g.name.startsWith("A2_")||g.name.startsWith("LINK_")||g.userData.campusLandscape||P.add(g.clone(!0));h("a1whole","A1 \u6D77\u5E8F\u539F\u5854","A1 / 100m",P,[["\u6700\u9AD8\u70B9","100m"],["\u5730\u4E0A\u697C\u5C42","25\u5C42"],["\u73B0\u6709\u8BBE\u8BA1","\u4FDD\u7559"]],[u("A1 \u6D77\u5E8F","HAI XU",[0,103,0])]);let N=new oe;N.name="GROUND_CAMPUS_OVERVIEW",N.userData.r7Composite=!0;let k=e.ground.clone(!0);k.visible=!0,N.add(k),N.add(e.whole.getObjectByName("A2_01F").clone(!0));for(let g of["Illustrative_site__not_surveyed","HAIXU_CAMPUS_LANDSCAPE_R71"]){let v=e.whole.getObjectByName(g);if(!v)throw Error("Outdoor group missing "+g);N.add(v.clone(!0))}h("campus","\u9996\u5C42\u53CC\u5854\u4E0E\u5BA4\u5916\u666F\u89C2","GROUND / CAMPUS LANDSCAPE",N,[["\u6811\u6728","\u539F4\u68F5 + \u65B015\u68F5"],["\u56ED\u533A\u5EA7\u6905","\u65B0\u589E6\u7EC4"],["\u4E3B\u8981\u6B65\u9053","3.5\u20144m"]],[u("A1 \u9996\u5C42","A1 GROUND",[0,4,16]),u("\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5","NORTH PEDESTRIAN LINK",[31,1.2,-29]),u("A2 \u72EC\u7ACB\u5165\u53E3","A2 ENTRY",[64,2.8,23])],"\u6B65\u9053\u7ED5\u5F00\u73B0\u6709\u5761\u9053\u53CA\u8F66\u9053\uFF1B\u573A\u5730\u7EA2\u7EBF\u3001\u6D88\u9632\u8F66\u9053\u3001\u79CD\u690D\u8377\u8F7D\u548C\u6392\u6C34\u5F85\u4E13\u9879\u786E\u8BA4\u3002A2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002"),n.find(g=>g.id==="campus").sub="\u4FDD\u7559\u539F\u9996\u5C42 \xB7 \u5317\u4FA7\u6B65\u9053\u8FDE\u63A5 \xB7 \u666F\u89C2\u5EF6\u4F38\u81F3A2",n.find(g=>g.id==="campus").legend=[["#42694c","\u7EFF\u5316\u4E0E\u82B1\u6C60"],["#cacabd","\u6B65\u9053\u4E0E\u4F11\u606F"],["#b78c62","\u4FDD\u7559\u8F66\u8F86\u901A\u9053"]],n.find(g=>g.id==="a1whole").sub="100m / 25F \xB7 \u539F\u5854\u4E0E\u65E2\u6709\u88D9\u697C",n.find(g=>g.id==="campus").desc="\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5\u4E24\u5854\uFF1B\u6811\u6728\u3001\u82B1\u6C60\u4E0E\u516C\u5171\u5EA7\u6905\u5EF6\u4F38\u81F3A2\u3002\u8F66\u5E93\u5761\u9053\u53CA\u8F66\u9053\u4FDD\u6301\u7545\u901A\u3002",n.find(g=>g.id==="a1whole").desc="\u539F\u6D77\u5E8F\u5854\u697C\u53CA\u65E2\u6709\u88D9\u697C\uFF0C100\u7C73\u300125\u5C42\uFF1B\u5404\u5C42\u529F\u80FD\u4E0E\u5BB6\u5177\u4FDD\u7559\u3002";let J=window.A2_PARKING_PLAN;for(let[g,v]of[["b1","B1"],["b2","B2"]]){let I=e.whole.getObjectByName("A2_"+v),W=I.clone(!0);W.visible=!0,f.add(I.clone(!0)),h("a2"+g,"A2 "+v+" \u505C\u8F66\u573A","A2 BASEMENT PARKING",W,[["\u8F66\u4F4D","44\u4F4D"],["\u6838\u5FC3\u7B52","\u4E94\u68AF / \u53CC\u697C\u68AF"],["\u697C\u9762\u6807\u9AD8",v==="B1"?"-4.20m":"-7.80m"]],[u("A2 \u505C\u8F66\u573A","A2 / 44 BAYS",[64,(v==="B1"?-4.2:-7.8)+1.6,0])]);let H=e[g].getObjectByName("A2_"+v);H||(H=I.clone(!0),e[g].add(H)),H.visible=!0;let $=e[g].getObjectByName("A2_"+(v==="B1"?"B2":"B1"));$&&($.visible=!1),e[g].updateMatrixWorld(!0);let se=e[g].getObjectByName("Parking_bay_"+v+"-001"),Fe=H.getObjectByName("Parking_bay_A2-"+v+"-001");if(!se||!Fe)throw Error("Parking alignment reference missing");let ve=new we().setFromObject(se).min.y-new we().setFromObject(Fe).min.y;H.position.y+=ve;let ge=n.find(R=>R.id===g);Object.assign(ge,{cn:"\u53CC\u5854 "+v+" \u505C\u8F66\u573A",en:"A1 + A2 BASEMENT PARKING",sub:"A1 58\u4F4D\u4FDD\u7559 \xB7 A2 44\u4F4D\u65B0\u589E \xB7 \u5317\u4FA77m\u8FDE\u63A5",stats:[["A1 / A2\u8F66\u4F4D","58 / 44"],["\u672C\u5C42\u5408\u8BA1","102\u4F4D"],["A2\u897F\u4FA7\u8F66\u9053","3.6m / \u5355\u5411"]],note:"\u5171\u7528\u65E2\u6709R01/R12\u5761\u9053\u3001\u6536\u8D39\u6746\u4E0E\u673A\u5668\uFF1BA2\u6309\u539F\u5854\u98CE\u683C\u590D\u5236\uFF0C\u907F\u8BA9\u5761\u905314\u4F4D\u3002\u65B0\u589E\u57FA\u7840\u3001\u56F4\u62A4\u3001\u5206\u9694\u3001\u6392\u70DF\u53CA\u6392\u6C34\u5F85\u4E13\u9879\u590D\u6838\u3002"})}mo({api:a,label:u}),fo({api:a,label:u}),uo({api:a,label:u}),lo({api:a,label:u}),so({api:a,label:u}),io({api:a,label:u}),to({api:a,label:u}),Qs({api:a,label:u}),Js({api:a,label:u}),Ys({api:a,label:u}),Hs({api:a,label:u}),Ws({api:a,label:u}),zs({api:a,label:u}),Si({api:a,label:u}),Os({api:a,label:u}),b.note=window.R828_DATA?"R8.2.8\uFF1B\u529E\u516C\u5BB6\u5177\u3001\u7167\u660E\u4E0E\u914D\u5957\u6DF1\u5316\u3002SV1\u8D27\u68AF\u65B9\u6848\u4FDD\u6301\u64A4\u56DE\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002":window.R827_DATA?"R8.2.7\uFF1B\u8D27\u68AF\u65B9\u6848\u5DF2\u64A4\u56DE\u3002\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002":window.R826_DATA?"R8.2.6 P0\u6982\u5FF5\u5B9E\u65BD\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\uFF1BA2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002":window.R824_DATA?"R8.2.4\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\uFF0C\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R823_DATA?"R8.2.3\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\u3002\u5DE5\u7A0B\u53CA\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R822_DATA?"R8.2.2\uFF1A\u90E8\u95E8\u7A7A\u95F4\u3001\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u4E0E\u4E13\u6CE8\u914D\u5957\u4F18\u5316\uFF1B\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R821_DATA?"R8.2.1\uFF1A\u9152\u5E97\u88C5\u4FEE\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u793C\u5BBE\u5B8C\u5584\uFF1B\u5DE5\u7A0B\u53CA\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R82_DATA?"R8.2\uFF1A\u9910\u5385\u6D01\u6C61\u4E0E\u603B\u90E8\u58F0\u5B66\u6982\u5FF5\u4F18\u5316\uFF1B\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u670D\u52A1\u68AF\u5F85\u4E13\u4E1A\u590D\u6838\u3002":"R8.1\uFF1AA2\u5168\u7403\u603B\u90E8\u3001\u5185\u90E8\u9910\u5385\u4E0E\u9AD8\u7AEF\u9152\u5E97\uFF1BA1\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u5206\u90E8\u3002\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",b.desc+=" B1/B2\u4E0EA2\u8D2F\u901A\uFF0C\u5408\u8BA1204\u4E2A\u6982\u5FF5\u8F66\u4F4D\u3002";let Y=document.createElement("style");Y.textContent=xo,document.head.append(Y),_o({api:a,select:G});let X=document.createElement("div");X.id="r7-controls",X.innerHTML='<h3>\u53CC\u5854\u56FE\u5C42 / DISPLAY</h3><label>\u9694\u5899\u4E0E\u95E8\u6D1E<input data-r7="walls" type="checkbox" checked></label><label>\u5BA4\u5185\u5BB6\u5177<input data-r7="furniture" type="checkbox" checked></label><label>\u5916\u56F4\u73BB\u7483<input data-r7="glass" type="checkbox" checked></label><label>A2\u697C\u677F\u4E0E\u8FDE\u63A5\u5C4B\u76D6<input data-r7="slabs" type="checkbox" checked></label><label>A2\u6838\u5FC3\u7B52\u3001\u4E94\u68AF\u53CA\u53CC\u697C\u68AF<input data-r7="core" type="checkbox" checked></label><label>\u5929\u82B1<input data-r7="ceiling" type="checkbox"></label>'+(window.R828_DATA?'<label>\u706F\u5177\u4E0E\u5DE5\u4F5C\u7167\u660E<input data-r7="lighting" type="checkbox" checked></label>':"")+'<label>\u7535\u623F\u4E0E\u7AD6\u4E95\u9884\u7559<input data-r7="mep" type="checkbox" checked></label><label>\u516C\u5171\u6D41\u7EBF<input data-r7="routes" type="checkbox"></label><label>\u5BA4\u5916\u666F\u89C2<input data-r7="landscape" type="checkbox" checked></label><label>\u95E8\u6247\u5F00\u542F<input id="r7-doors" type="checkbox" checked></label><label>\u65E5\u95F4 / \u591C\u95F4<select id="r7-light"><option value="day">\u65E5\u95F4</option><option value="sunset">\u65E5\u843D</option><option value="night">\u591C\u95F4</option></select></label><label>A2\u697C\u5C42\u5256\u5207<select id="r7-cut">'+s.plans.map(g=>`<option value="${g.floor}">\u5256\u5207\u81F3${g.floor}F</option>`).join("")+'</select></label><p style="font-size:10px">\u8FDE\u63A5\u7ED3\u6784\u53CA\u5730\u4E0B\u63A5\u53E3\uFF1AUNRESOLVED\u3002\u95E8\u7981\u4E0E\u5F00\u95E8\u4EC5\u4E3A\u7A7A\u95F4\u6F14\u793A\u3002</p>',c("#viewControls").prepend(X);let Q=!0;t.slabs=!0,t.mep=!0,t.coreCeiling=!1,t.landscape=!0;function ae(g){let v=g;for(;v;){if(v.userData.ceiling)return"ceiling";if(v.userData.facadeGlass||v.userData.exteriorGlazing)return"glass";if(v.userData.category)return v.userData.category;if(["glass","walls","furniture","ceiling"].includes(v.name))return v.name;v=v.parent}return null}function q(){if(["b1","b2","a2b1","a2b2","underground"].includes(t.view)){let g=c("#detail");g.href="/special/\u6D77\u5E8F_R7.4_\u53CC\u5854\u505C\u8F66\u573A_\u4E13\u9879\u67E5\u770B\u5668.html",g.hidden=!1,g.style.display="",g.textContent="\u6253\u5F00\u53CC\u5854\u505C\u8F66\u573A\u4E13\u9879\u67E5\u770B\u5668"}for(let g of["b1","b2"]){let v=e[g],I=g.toUpperCase();for(let W of v.children)if(W.isMesh&&W.userData.r68SlabOriginalNode!==void 0){let H=new we().setFromObject(W).getCenter(new _).y<-6?"B2":"B1";W.visible=H===I}}for(let g of Object.values(e))g.traverse(v=>{let I=v,W=!1;for(;I;){if(I.userData.r7Twin||I.userData.r7Composite){W=!0;break}I=I.parent}if(!W)return;if(v.userData.campusLandscape){v.visible=t.landscape;return}let H=ae(v);if(H==="ceiling"&&(v.visible=v.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.ceiling),H==="lighting"&&(v.visible=window.R828_DATA?t.lighting:v.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.lighting),H==="walls"&&(v.visible=t.walls),H==="furniture"&&(v.visible=t.furniture),(H==="core"||H==="toilets")&&(v.visible=t.core),H==="slabs"&&(v.visible=t.slabs!==!1),H==="mep"&&(v.visible=t.mep),H==="routes"&&(v.visible=t.routes),(H==="risk"||H==="clearances")&&(v.visible=!!v.userData.r826&&["p0overview","link22","link25"].includes(t.view)),H==="glass"){v.visible=t.glass;let Fe=v,ve=!1;for(;Fe;){if(Fe.userData.tower==="A2"){ve=!0;break}Fe=Fe.parent}ve&&v.isMesh&&!v.userData.r7GlassFinished&&(v.material=v.material.clone(),v.material.opacity=.42,v.material.roughness=.14,v.material.metalness=.18,"transmission"in v.material&&(v.material.transmission=.18),v.userData.r7GlassFinished=!0)}let $=v.userData.liftDoor;$&&Number.isFinite($.openX)&&Number.isFinite($.closedX)&&(v.position.x=Q?$.openX:$.closedX);let se=v.userData.door;se&&Number.isFinite(se.open)&&Number.isFinite(se.closed)&&(v.rotation.y=Q?se.open:se.closed)});document.body.dataset.r7Doors=String(Q),X.querySelectorAll("[data-r7]").forEach(g=>{g.checked=!!t[g.dataset.r7]}),window.R828_DATA&&vn({api:a})}function me(g){g.updateWorldMatrix(!0,!0);let v=new we;return g.traverse(I=>{if(!I.isMesh||!I.geometry)return;let W=I;for(;W;){if(!W.visible)return;W=W.parent}I.isInstancedMesh?(I.boundingBox||I.computeBoundingBox(),v.union(I.boundingBox.clone().applyMatrix4(I.matrixWorld))):(I.geometry.boundingBox||I.geometry.computeBoundingBox(),v.union(I.geometry.boundingBox.clone().applyMatrix4(I.matrixWorld)))}),v}function ie(g="persp"){if(!["whole","a1whole","campus","a2whole","floorcut","underground","b1","b2"].includes(t.view)&&!t.view.startsWith("a2")&&!t.view.startsWith("link"))return;let v=e[t.view],I=me(v);if(I.isEmpty())throw Error("Visible bounds missing for "+t.view);t.view==="floorcut"&&(I.max.y=a.horizontalCut.constant,I.min.y=-8);let W=I.getCenter(new _),H=g==="top"?new _(0,1,.001):g==="north"?new _(0,.15,-1):g==="south"?new _(0,.15,1):new _(-.8,.48,-1);H.normalize();let $=new _().crossVectors(new _(0,1,0),H).normalize(),se=new _().crossVectors(H,$),Fe=Math.tan(r.fov*Math.PI/360),ve=Fe*r.aspect,ge=0;for(let R of[I.min.x,I.max.x])for(let D of[I.min.y,I.max.y])for(let U of[I.min.z,I.max.z]){let B=new _(R,D,U).sub(W);ge=Math.max(ge,B.dot(H)+Math.max(Math.abs(B.dot($))/ve,Math.abs(B.dot(se))/Fe))}if(![...I.min.toArray(),...I.max.toArray(),ge].every(Number.isFinite))throw Error("Invalid visible camera bounds for "+t.view);r.near=Math.max(.05,ge/2e3),r.far=Math.max(700,ge*8),r.updateProjectionMatrix(),o.target.copy(W),r.position.copy(W).addScaledVector(H,ge*1.13),r.lookAt(W),o.update(),r.updateMatrixWorld(!0)}function G(g){a.select(g),q(),X.hidden=!(g.startsWith("a2")||g.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(g)),(g.startsWith("a2")||g.startsWith("link"))&&(c("#ceilingRow").hidden=!1,c("#lightingRow").hidden=!1),ie()}c("#r7-core").onclick=()=>G("a2core"),c("#r7-whole").onclick=()=>G("whole"),c("#r7-a2").onclick=()=>G("a2whole"),c("#r7-floor").onchange=g=>{g.target.value&&G("a2f"+g.target.value)},c("#r7-link").onchange=g=>{g.target.value&&G("link"+g.target.value)},c("#r7-basement").onclick=()=>{if(!e.underground){let g=e.b1.clone(!0);g.visible=!0,g.traverse(v=>{["B1","B2","A2_B1","A2_B2"].includes(v.name)&&(v.visible=!0)}),g.userData.r7Twin=!0,h("underground","\u53CC\u5854B1/B2\u7EDF\u4E00\u505C\u8F66\u573A","TWIN CONNECTED BASEMENTS",g,[["A1\u4FDD\u7559","116\u4F4D"],["A2\u65B0\u589E","88\u4F4D"],["\u5408\u8BA1","204\u4F4D"]],[],"\u5317\u4FA7\u6BCF\u5C427m\u5B9E\u9645\u697C\u677F\u8FDE\u63A5\uFF1B\u65B0\u589E\u5730\u4E0B\u7ED3\u6784\u3001\u56F4\u62A4\u3001\u9632\u6C34\u3001\u6D88\u9632\u53CA\u901A\u98CE\u4E3A\u6982\u5FF5\u9884\u7559\u3002")}G("underground")},X.querySelectorAll("[data-r7]").forEach(g=>g.onchange=()=>{t[g.dataset.r7]=g.checked,g.dataset.r7==="glass"&&(c("#glass").checked=g.checked,c("#glass").dispatchEvent(new Event("change",{bubbles:!0}))),g.dataset.r7==="ceiling"&&(t.coreCeiling=g.checked,c("#ceiling").checked=g.checked,c("#ceiling").dispatchEvent(new Event("change",{bubbles:!0})),window.R828_DATA||(t.lighting=g.checked,c("#lighting").checked=g.checked,c("#lighting").dispatchEvent(new Event("change",{bubbles:!0})))),g.dataset.r7==="lighting"&&(c("#lighting").checked=g.checked,c("#lighting").dispatchEvent(new Event("change",{bubbles:!0}))),q()}),c("#r7-doors").onchange=g=>{Q=g.target.checked,q()},c("#r7-light").onchange=g=>{let v=g.target.value==="night",I=g.target.value==="sunset";l.traverse(W=>{W.isHemisphereLight&&(W.intensity=v?.55:I?.9:1.6),W.isDirectionalLight&&(W.intensity=v?.8:I?1.7:2.3)}),t.lighting=!0,q(),document.body.dataset.r7Light=g.target.value},c("#r7-cut").value="30",c("#r7-cut").onchange=g=>{a.select("floorcut");let v=s.plans.find(I=>I.floor===Number(g.target.value));a.horizontalCut.constant=v.elevation+v.height-.15,c("#cutReadout").textContent="\u53CC\u5854 / A2 "+v.floor+"F \xB7 \u5256\u5207 "+a.horizontalCut.constant.toFixed(2)+"m",document.body.dataset.cutElevation=a.horizontalCut.constant.toFixed(2),q(),ie()};for(let g of["persp","top","north","south"])c("#"+g).addEventListener("click",()=>ie(g));document.addEventListener("change",g=>{["glass","ceiling","lighting","labels"].includes(g.target.id)&&q()});let re=t.view;new MutationObserver(()=>{t.view!==re&&(re=t.view,q(),X.hidden=!(re.startsWith("a2")||re.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(re)),ie())}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let w=()=>{let g=document.createTreeWalker(c("#nav"),NodeFilter.SHOW_TEXT),v;for(;v=g.nextNode();)/R6\.11\.1\s*整栋建筑/.test(v.data)&&(v.data=v.data.replace(/R6\.11\.1\s*整栋建筑/,"R7 \u53CC\u5854\u6574\u680B\u5EFA\u7B51"))};w(),new MutationObserver(w).observe(c("#nav"),{childList:!0,subtree:!0});let O=new Map;for(let g of Object.values(e))g.traverse(v=>{let I=v.userData.coreSign;if(!v.isMesh||!I)return;let W=O.get(I);if(!W){let H=document.createElement("canvas");H.width=768,H.height=192;let $=H.getContext("2d");$.fillStyle=/luckin|ORDER|PICKUP/i.test(I)?"#153a75":"#21453f",$.fillRect(0,0,H.width,H.height),$.fillStyle="#f5edda",$.font=v.userData.r75Sign?"600 62px sans-serif":"500 46px sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText(I,384,96,730);let se=new St(H);se.colorSpace=Se,W=new Xe({map:se,roughness:.65,emissive:"#fff0d4",emissiveIntensity:.1,emissiveMap:se}),O.set(I,W)}if(v.userData.r75Sign){if(v.geometry.groups.length!==6){let $=v.geometry.clone();$.clearGroups();for(let se=0;se<6;se++)$.addGroup(se*6,6,se);v.geometry=$}let H=new Xe({color:/luckin|ORDER|PICKUP/i.test(I)?"#153a75":"#21453f",roughness:.7});v.material=[H,H,H,H,W,W]}else v.material=W});go({api:a,select:G}),po({api:a,select:G,apply:q}),ho({api:a,select:G,apply:q}),co({api:a,select:G,apply:q}),oo({api:a,select:G,apply:q}),ro({api:a,select:G,apply:q}),no({api:a,select:G,apply:q}),eo({api:a,select:G,apply:q}),Ks({api:a,select:G,apply:q}),$s({api:a,select:G,apply:q}),Gs({api:a,select:G,apply:q}),Xs({api:a,select:G,apply:q}),Vs({api:a,select:G,apply:q}),Mi({api:a,select:G,apply:q}),Bs({api:a,select:G,apply:q}),window.HAIXU_R7={select:G,apply:q,models:e,data:s,refit:ie},G("whole"),document.body.dataset.r7Ready="true"})().catch(a=>{document.body.dataset.r7Error=a.stack||String(a),console.error(a)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
