(()=>{var Vn=0,rr=1,pn=2;var Wi=1;var Xi=100;var qi=204,Yi=205;var fs=0,ps=1,ms=2,Qt=3,gs=4,_s=5,xs=6,vs=7,or=0;var ys=300;var Zi=1e3,$t=1001,$i=1002;var ar=1006;var lr=1008;var Ss=1009;var cr=1015;var hr=1023;var en=2300,Hn=2301,zn=2302,Ji=2400,Ki=2401,ji=2402;var ur=0;var Ms="",_e="srgb",Qi="srgb-linear",es="linear",kn="srgb";var gt=7680;var ts=519;var ns=35044;var ot=2e3,Gn=2001;var _t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gi=Math.PI/180,is=180/Math.PI;function Vt(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(me[a&255]+me[a>>8&255]+me[a>>16&255]+me[a>>24&255]+"-"+me[e&255]+me[e>>8&255]+"-"+me[e>>16&15|64]+me[e>>24&255]+"-"+me[t&63|128]+me[t>>8&255]+"-"+me[t>>16&255]+me[t>>24&255]+me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]).toLowerCase()}function Y(a,e,t){return Math.max(e,Math.min(t,a))}function no(a,e){return(a%e+e)%e}function _i(a,e,t){return(1-t)*a+t*e}function Gt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function be(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var R=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let _=1-o,y=l*f+c*d+h*p+u*m,w=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){let A=Math.sqrt(b),F=Math.atan2(A,y*w);_=Math.sin(_*F)/A,o=Math.sin(o*F)/A}let S=o*w;if(l=l*_+f*S,c=c*_+d*S,h=h*_+p*S,u=u*_+m*S,_===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Y(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},g=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xi.copy(this).projectOnVector(e),this.sub(xi)}reflect(e){return this.sub(xi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xi=new g,Fs=new je,H=class a{constructor(e,t,n,i,s,r,o,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c)}set(e,t,n,i,s,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],_=i[3],y=i[6],w=i[1],b=i[4],S=i[7],A=i[2],F=i[5],v=i[8];return s[0]=r*m+o*w+l*A,s[3]=r*_+o*b+l*F,s[6]=r*y+o*S+l*v,s[1]=c*m+h*w+u*A,s[4]=c*_+h*b+u*F,s[7]=c*y+h*S+u*v,s[2]=f*m+d*w+p*A,s[5]=f*_+d*b+p*F,s[8]=f*y+d*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,f=o*l-h*s,d=c*s-r*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(i*c-h*n)*m,e[2]=(o*n-i*r)*m,e[3]=f*m,e[4]=(h*t-i*l)*m,e[5]=(i*s-o*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vi.makeScale(e,t)),this}rotate(e){return this.premultiply(vi.makeRotation(-e)),this}translate(e,t){return this.premultiply(vi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vi=new H;function dr(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function ss(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Ns={};function rs(a){a in Ns||(Ns[a]=!0,console.warn(a))}var Os=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bs=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function io(){let a={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===kn&&(i.r=Je(i.r),i.g=Je(i.g),i.b=Je(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===kn&&(i.r=Ot(i.r),i.g=Ot(i.g),i.b=Ot(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ms?es:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Qi]:{primaries:e,whitePoint:n,transfer:es,toXYZ:Os,fromXYZ:Bs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:e,whitePoint:n,transfer:kn,toXYZ:Os,fromXYZ:Bs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),a}var Ne=io();function Je(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ot(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Tt,Wn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tt===void 0&&(Tt=ss("canvas")),Tt.width=e.width,Tt.height=e.height;let i=Tt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Je(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Je(t[n]/255)*255):t[n]=Je(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},so=0,Xn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=Vt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(yi(i[r].image)):s.push(yi(i[r]))}else s=yi(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function yi(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Wn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ro=0,Si=new g,xt=class a extends _t{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=$t,i=$t,s=ar,r=lr,o=hr,l=Ss,c=a.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=Vt(),this.name="",this.source=new Xn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Si).x}get height(){return this.source.getSize(Si).y}get depth(){return this.source.getSize(Si).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ys)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case $t:e.x=e.x<0?0:1;break;case $i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case $t:e.y=e.y<0?0:1;break;case $i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=ys;xt.DEFAULT_ANISOTROPY=1;var Ie=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],_=l[6],y=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+_)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,A=(y+1)/2,F=(h+f)/4,v=(u+m)/4,E=(p+_)/4;return b>S&&b>A?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=F/n,s=v/n):S>A?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=F/i,s=E/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=v/s,i=E/s),this.set(n,i,s,t),this}let w=Math.sqrt((_-p)*(_-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(_-p)/w,this.y=(u-m)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this.w=Y(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this.w=Y(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ye=class{constructor(e=new g(1/0,1/0,1/0),t=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Oe):Oe.fromBufferAttribute(s,r),Oe.applyMatrix4(e.matrixWorld),this.expandByPoint(Oe);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xn.copy(n.boundingBox)),xn.applyMatrix4(e.matrixWorld),this.union(xn)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oe),Oe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wt),vn.subVectors(this.max,Wt),Rt.subVectors(e.a,Wt),Ct.subVectors(e.b,Wt),It.subVectors(e.c,Wt),Qe.subVectors(Ct,Rt),et.subVectors(It,Ct),dt.subVectors(Rt,It);let t=[0,-Qe.z,Qe.y,0,-et.z,et.y,0,-dt.z,dt.y,Qe.z,0,-Qe.x,et.z,0,-et.x,dt.z,0,-dt.x,-Qe.y,Qe.x,0,-et.y,et.x,0,-dt.y,dt.x,0];return!Mi(t,Rt,Ct,It,vn)||(t=[1,0,0,0,1,0,0,0,1],!Mi(t,Rt,Ct,It,vn))?!1:(yn.crossVectors(Qe,et),t=[yn.x,yn.y,yn.z],Mi(t,Rt,Ct,It,vn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(We[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),We[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),We[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),We[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),We[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),We[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),We[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),We[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(We),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},We=[new g,new g,new g,new g,new g,new g,new g,new g],Oe=new g,xn=new ye,Rt=new g,Ct=new g,It=new g,Qe=new g,et=new g,dt=new g,Wt=new g,vn=new g,yn=new g,ft=new g;function Mi(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){ft.fromArray(a,s);let o=i.x*Math.abs(ft.x)+i.y*Math.abs(ft.y)+i.z*Math.abs(ft.z),l=e.dot(ft),c=t.dot(ft),h=n.dot(ft);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var oo=new ye,Xt=new g,bi=new g,Bt=class{constructor(e=new g,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):oo.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xt.subVectors(e,this.center);let t=Xt.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Xt,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xt.copy(e.center).add(bi)),this.expandByPoint(Xt.copy(e.center).sub(bi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xe=new g,Ai=new g,Sn=new g,tt=new g,wi=new g,Mn=new g,Ei=new g,qn=class{constructor(e=new g,t=new g(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xe)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xe.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xe.copy(this.origin).addScaledVector(this.direction,t),Xe.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ai.copy(e).add(t).multiplyScalar(.5),Sn.copy(t).sub(e).normalize(),tt.copy(this.origin).sub(Ai);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Sn),o=tt.dot(this.direction),l=-tt.dot(Sn),c=tt.lengthSq(),h=Math.abs(1-r*r),u,f,d,p;if(h>0)if(u=r*l-o,f=r*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-r*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(r*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ai).addScaledVector(Sn,f),d}intersectSphere(e,t){Xe.subVectors(e.center,this.origin);let n=Xe.dot(this.direction),i=Xe.dot(Xe)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xe)!==null}intersectTriangle(e,t,n,i,s){wi.subVectors(t,e),Mn.subVectors(n,e),Ei.crossVectors(wi,Mn);let r=this.direction.dot(Ei),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;tt.subVectors(this.origin,e);let l=o*this.direction.dot(Mn.crossVectors(tt,Mn));if(l<0)return null;let c=o*this.direction.dot(wi.cross(tt));if(c<0||l+c>r)return null;let h=-o*tt.dot(Ei);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class a{constructor(e,t,n,i,s,r,o,l,c,h,u,f,d,p,m,_){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c,h,u,f,d,p,m,_)}set(e,t,n,i,s,r,o,l,c,h,u,f,d,p,m,_){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=r,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=f,y[3]=d,y[7]=p,y[11]=m,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Pt.setFromMatrixColumn(e,0).length(),s=1/Pt.setFromMatrixColumn(e,1).length(),r=1/Pt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*h,d=r*u,p=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=p+d*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f+m*o,t[4]=p*o-d,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=d*o-p,t[6]=m+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f-m*o,t[4]=-r*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=r*h,t[9]=m-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*h,d=r*u,p=o*h,m=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,d=r*c,p=o*l,m=o*c;t[0]=l*h,t[4]=m-f*u,t[8]=p*u+d,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-m*u}else if(e.order==="XZY"){let f=r*l,d=r*c,p=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=r*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ao,e,lo)}lookAt(e,t,n){let i=this.elements;return Re.subVectors(e,t),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),nt.crossVectors(n,Re),nt.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),nt.crossVectors(n,Re)),nt.normalize(),bn.crossVectors(Re,nt),i[0]=nt.x,i[4]=bn.x,i[8]=Re.x,i[1]=nt.y,i[5]=bn.y,i[9]=Re.y,i[2]=nt.z,i[6]=bn.z,i[10]=Re.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],_=n[10],y=n[14],w=n[3],b=n[7],S=n[11],A=n[15],F=i[0],v=i[4],E=i[8],C=i[12],U=i[1],B=i[5],J=i[9],q=i[13],Z=i[2],K=i[6],le=i[10],W=i[14],we=i[3],ee=i[7],k=i[11],te=i[15];return s[0]=r*F+o*U+l*Z+c*we,s[4]=r*v+o*B+l*K+c*ee,s[8]=r*E+o*J+l*le+c*k,s[12]=r*C+o*q+l*W+c*te,s[1]=h*F+u*U+f*Z+d*we,s[5]=h*v+u*B+f*K+d*ee,s[9]=h*E+u*J+f*le+d*k,s[13]=h*C+u*q+f*W+d*te,s[2]=p*F+m*U+_*Z+y*we,s[6]=p*v+m*B+_*K+y*ee,s[10]=p*E+m*J+_*le+y*k,s[14]=p*C+m*q+_*W+y*te,s[3]=w*F+b*U+S*Z+A*we,s[7]=w*v+b*B+S*K+A*ee,s[11]=w*E+b*J+S*le+A*k,s[15]=w*C+b*q+S*W+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],m=e[7],_=e[11],y=e[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+m*(+t*l*d-t*c*f+s*r*f-i*r*d+i*c*h-s*l*h)+_*(+t*c*u-t*o*d-s*r*u+n*r*d+s*o*h-n*c*h)+y*(-i*o*h-t*l*u+t*o*f+i*r*u-n*r*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],m=e[13],_=e[14],y=e[15],w=u*_*c-m*f*c+m*l*d-o*_*d-u*l*y+o*f*y,b=p*f*c-h*_*c-p*l*d+r*_*d+h*l*y-r*f*y,S=h*m*c-p*u*c+p*o*d-r*m*d-h*o*y+r*u*y,A=p*u*l-h*m*l-p*o*f+r*m*f+h*o*_-r*u*_,F=t*w+n*b+i*S+s*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/F;return e[0]=w*v,e[1]=(m*f*s-u*_*s-m*i*d+n*_*d+u*i*y-n*f*y)*v,e[2]=(o*_*s-m*l*s+m*i*c-n*_*c-o*i*y+n*l*y)*v,e[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*v,e[4]=b*v,e[5]=(h*_*s-p*f*s+p*i*d-t*_*d-h*i*y+t*f*y)*v,e[6]=(p*l*s-r*_*s-p*i*c+t*_*c+r*i*y-t*l*y)*v,e[7]=(r*f*s-h*l*s+h*i*c-t*f*c-r*i*d+t*l*d)*v,e[8]=S*v,e[9]=(p*u*s-h*m*s-p*n*d+t*m*d+h*n*y-t*u*y)*v,e[10]=(r*m*s-p*o*s+p*n*c-t*m*c-r*n*y+t*o*y)*v,e[11]=(h*o*s-r*u*s-h*n*c+t*u*c+r*n*d-t*o*d)*v,e[12]=A*v,e[13]=(h*m*i-p*u*i+p*n*f-t*m*f-h*n*_+t*u*_)*v,e[14]=(p*o*i-r*m*i-p*n*l+t*m*l+r*n*_-t*o*_)*v,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*f+t*o*f)*v,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,u=o+o,f=s*c,d=s*h,p=s*u,m=r*h,_=r*u,y=o*u,w=l*c,b=l*h,S=l*u,A=n.x,F=n.y,v=n.z;return i[0]=(1-(m+y))*A,i[1]=(d+S)*A,i[2]=(p-b)*A,i[3]=0,i[4]=(d-S)*F,i[5]=(1-(f+y))*F,i[6]=(_+w)*F,i[7]=0,i[8]=(p+b)*v,i[9]=(_-w)*v,i[10]=(1-(f+m))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Pt.set(i[0],i[1],i[2]).length(),r=Pt.set(i[4],i[5],i[6]).length(),o=Pt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Be.copy(this);let c=1/s,h=1/r,u=1/o;return Be.elements[0]*=c,Be.elements[1]*=c,Be.elements[2]*=c,Be.elements[4]*=h,Be.elements[5]*=h,Be.elements[6]*=h,Be.elements[8]*=u,Be.elements[9]*=u,Be.elements[10]*=u,t.setFromRotationMatrix(Be),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=ot,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===ot)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Gn)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=ot,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===ot)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===Gn)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pt=new g,Be=new fe,ao=new g(0,0,0),lo=new g(1,1,1),nt=new g,bn=new g,Re=new g,zs=new fe,ks=new je,vt=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Y(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Y(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Y(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Y(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Y(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Y(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ks.setFromEuler(this),this.setFromQuaternion(ks,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vt.DEFAULT_ORDER="XYZ";var Yn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},co=0,Vs=new g,Lt=new je,qe=new fe,An=new g,qt=new g,ho=new g,uo=new je,Hs=new g(1,0,0),Gs=new g(0,1,0),Ws=new g(0,0,1),Xs={type:"added"},fo={type:"removed"},Dt={type:"childadded",child:null},Ti={type:"childremoved",child:null},ke=class a extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=Vt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new g,t=new vt,n=new je,i=new g(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new H}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lt.setFromAxisAngle(e,t),this.quaternion.multiply(Lt),this}rotateOnWorldAxis(e,t){return Lt.setFromAxisAngle(e,t),this.quaternion.premultiply(Lt),this}rotateX(e){return this.rotateOnAxis(Hs,e)}rotateY(e){return this.rotateOnAxis(Gs,e)}rotateZ(e){return this.rotateOnAxis(Ws,e)}translateOnAxis(e,t){return Vs.copy(e).applyQuaternion(this.quaternion),this.position.add(Vs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hs,e)}translateY(e){return this.translateOnAxis(Gs,e)}translateZ(e){return this.translateOnAxis(Ws,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qe.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?An.copy(e):An.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qe.lookAt(qt,An,this.up):qe.lookAt(An,qt,this.up),this.quaternion.setFromRotationMatrix(qe),i&&(qe.extractRotation(i.matrixWorld),Lt.setFromRotationMatrix(qe),this.quaternion.premultiply(Lt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xs),Dt.child=e,this.dispatchEvent(Dt),Dt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fo),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qe.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qe.multiply(e.parent.matrixWorld)),e.applyMatrix4(qe),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xs),Dt.child=e,this.dispatchEvent(Dt),Dt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,e,ho),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,uo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ke.DEFAULT_UP=new g(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=new g,Ye=new g,Ri=new g,Ze=new g,Ut=new g,Ft=new g,qs=new g,Ci=new g,Ii=new g,Pi=new g,Li=new Ie,Di=new Ie,Ui=new Ie,rt=class a{constructor(e=new g,t=new g,n=new g){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ze.subVectors(e,t),i.cross(ze);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ze.subVectors(i,t),Ye.subVectors(n,t),Ri.subVectors(e,t);let r=ze.dot(ze),o=ze.dot(Ye),l=ze.dot(Ri),c=Ye.dot(Ye),h=Ye.dot(Ri),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(r*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ze)===null?!1:Ze.x>=0&&Ze.y>=0&&Ze.x+Ze.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){return this.getBarycoord(e,t,n,i,Ze)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ze.x),l.addScaledVector(r,Ze.y),l.addScaledVector(o,Ze.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return Li.setScalar(0),Di.setScalar(0),Ui.setScalar(0),Li.fromBufferAttribute(e,t),Di.fromBufferAttribute(e,n),Ui.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Li,s.x),r.addScaledVector(Di,s.y),r.addScaledVector(Ui,s.z),r}static isFrontFacing(e,t,n,i){return ze.subVectors(n,t),Ye.subVectors(e,t),ze.cross(Ye).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ze.subVectors(this.c,this.b),Ye.subVectors(this.a,this.b),ze.cross(Ye).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Ut.subVectors(i,n),Ft.subVectors(s,n),Ci.subVectors(e,n);let l=Ut.dot(Ci),c=Ft.dot(Ci);if(l<=0&&c<=0)return t.copy(n);Ii.subVectors(e,i);let h=Ut.dot(Ii),u=Ft.dot(Ii);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ut,r);Pi.subVectors(e,s);let d=Ut.dot(Pi),p=Ft.dot(Pi);if(p>=0&&d<=p)return t.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ft,o);let _=h*p-d*u;if(_<=0&&u-h>=0&&d-p>=0)return qs.subVectors(s,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(qs,o);let y=1/(_+m+f);return r=m*y,o=f*y,t.copy(n).addScaledVector(Ut,r).addScaledVector(Ft,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},it={h:0,s:0,l:0},wn={h:0,s:0,l:0};function Fi(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ne.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ne.workingColorSpace){if(e=no(e,1),t=Y(t,0,1),n=Y(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Fi(r,s,e+1/3),this.g=Fi(r,s,e),this.b=Fi(r,s,e-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(e,t=_e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_e){let n=fr[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Je(e.r),this.g=Je(e.g),this.b=Je(e.b),this}copyLinearToSRGB(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_e){return Ne.workingToColorSpace(ge.copy(this),e),Math.round(Y(ge.r*255,0,255))*65536+Math.round(Y(ge.g*255,0,255))*256+Math.round(Y(ge.b*255,0,255))}getHexString(e=_e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ne.workingColorSpace){Ne.workingToColorSpace(ge.copy(this),t);let n=ge.r,i=ge.g,s=ge.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ne.workingColorSpace){return Ne.workingToColorSpace(ge.copy(this),t),e.r=ge.r,e.g=ge.g,e.b=ge.b,e}getStyle(e=_e){Ne.workingToColorSpace(ge.copy(this),e);let t=ge.r,n=ge.g,i=ge.b;return e!==_e?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(it),this.setHSL(it.h+e,it.s+t,it.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(it),e.getHSL(wn);let n=_i(it.h,wn.h,t),i=_i(it.s,wn.s,t),s=_i(it.l,wn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ge=new ae;ae.NAMES=fr;var po=0,tn=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=Vt(),this.name="",this.type="Material",this.blending=Wi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qi,this.blendDst=Yi,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Qt,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ts,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qi&&(n.blendSrc=this.blendSrc),this.blendDst!==Yi&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qt&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ts&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pe=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ce=new g,En=new R,mo=0,Ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mo++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ns,this.updateRanges=[],this.gpuType=cr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXY(t,En.x,En.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyMatrix3(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyMatrix4(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyNormalMatrix(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.transformDirection(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=be(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=be(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=be(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=be(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=be(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=be(t,this.array),n=be(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=be(t,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=be(t,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ns&&(e.usage=this.usage),e}};var Zn=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $n=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ve=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},go=0,Fe=new fe,Ni=new ke,Nt=new g,Ce=new ye,Yt=new ye,de=new g,at=class a extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=Vt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dr(e)?$n:Zn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new H().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fe.makeRotationFromQuaternion(e),this.applyMatrix4(Fe),this}rotateX(e){return Fe.makeRotationX(e),this.applyMatrix4(Fe),this}rotateY(e){return Fe.makeRotationY(e),this.applyMatrix4(Fe),this}rotateZ(e){return Fe.makeRotationZ(e),this.applyMatrix4(Fe),this}translate(e,t,n){return Fe.makeTranslation(e,t,n),this.applyMatrix4(Fe),this}scale(e,t,n){return Fe.makeScale(e,t,n),this.applyMatrix4(Fe),this}lookAt(e){return Ni.lookAt(e),Ni.updateMatrix(),this.applyMatrix4(Ni.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nt).negate(),this.translate(Nt.x,Nt.y,Nt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ce.setFromBufferAttribute(s),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(e){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Yt.setFromBufferAttribute(o),this.morphTargetsRelative?(de.addVectors(Ce.min,Yt.min),Ce.expandByPoint(de),de.addVectors(Ce.max,Yt.max),Ce.expandByPoint(de)):(Ce.expandByPoint(Yt.min),Ce.expandByPoint(Yt.max))}Ce.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)de.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(de));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)de.fromBufferAttribute(o,c),l&&(Nt.fromBufferAttribute(e,c),de.add(Nt)),i=Math.max(i,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new g,l[E]=new g;let c=new g,h=new g,u=new g,f=new R,d=new R,p=new R,m=new g,_=new g;function y(E,C,U){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,U),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let B=1/(d.x*p.y-p.x*d.y);isFinite(B)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(B),_.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(B),o[E].add(m),o[C].add(m),o[U].add(m),l[E].add(_),l[C].add(_),l[U].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,C=w.length;E<C;++E){let U=w[E],B=U.start,J=U.count;for(let q=B,Z=B+J;q<Z;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let b=new g,S=new g,A=new g,F=new g;function v(E){A.fromBufferAttribute(i,E),F.copy(A);let C=o[E];b.copy(C),b.sub(A.multiplyScalar(A.dot(C))).normalize(),S.crossVectors(F,C);let B=S.dot(l[E])<0?-1:1;r.setXYZW(E,b.x,b.y,b.z,B)}for(let E=0,C=w.length;E<C;++E){let U=w[E],B=U.start,J=U.count;for(let q=B,Z=B+J;q<Z;q+=3)v(e.getX(q+0)),v(e.getX(q+1)),v(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new g,s=new g,r=new g,o=new g,l=new g,c=new g,h=new g,u=new g;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),_=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)de.fromBufferAttribute(e,t),de.normalize(),e.setXYZ(t,de.x,de.y,de.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let y=0;y<h;y++)f[p++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=new fe,pt=new qn,Tn=new Bt,Zs=new g,Rn=new g,Cn=new g,In=new g,Oi=new g,Pn=new g,$s=new g,Ln=new g,Ae=class extends ke{constructor(e=new at,t=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Pn.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Oi.fromBufferAttribute(u,e),r?Pn.addScaledVector(Oi,h):Pn.addScaledVector(Oi.sub(t),h))}t.add(Pn)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tn.copy(n.boundingSphere),Tn.applyMatrix4(s),pt.copy(e.ray).recast(e.near),!(Tn.containsPoint(pt.origin)===!1&&(pt.intersectSphere(Tn,Zs)===null||pt.origin.distanceToSquared(Zs)>(e.far-e.near)**2))&&(Ys.copy(s).invert(),pt.copy(e.ray).applyMatrix4(Ys),!(n.boundingBox!==null&&pt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pt)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let _=f[p],y=r[_.materialIndex],w=Math.max(_.start,d.start),b=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let S=w,A=b;S<A;S+=3){let F=o.getX(S),v=o.getX(S+1),E=o.getX(S+2);i=Dn(this,y,e,n,c,h,u,F,v,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let _=p,y=m;_<y;_+=3){let w=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);i=Dn(this,r,e,n,c,h,u,w,b,S),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let _=f[p],y=r[_.materialIndex],w=Math.max(_.start,d.start),b=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let S=w,A=b;S<A;S+=3){let F=S,v=S+1,E=S+2;i=Dn(this,y,e,n,c,h,u,F,v,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let _=p,y=m;_<y;_+=3){let w=_,b=_+1,S=_+2;i=Dn(this,r,e,n,c,h,u,w,b,S),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function _o(a,e,t,n,i,s,r,o){let l;if(e.side===rr?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Vn,o),l===null)return null;Ln.copy(o),Ln.applyMatrix4(a.matrixWorld);let c=t.ray.origin.distanceTo(Ln);return c<t.near||c>t.far?null:{distance:c,point:Ln.clone(),object:a}}function Dn(a,e,t,n,i,s,r,o,l,c){a.getVertexPosition(o,Rn),a.getVertexPosition(l,Cn),a.getVertexPosition(c,In);let h=_o(a,e,t,n,Rn,Cn,In,$s);if(h){let u=new g;rt.getBarycoord($s,Rn,Cn,In,u),i&&(h.uv=rt.getInterpolatedAttribute(i,o,l,c,u,new R)),s&&(h.uv1=rt.getInterpolatedAttribute(s,o,l,c,u,new R)),r&&(h.normal=rt.getInterpolatedAttribute(r,o,l,c,u,new g),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new g,materialIndex:0};rt.getNormal(Rn,Cn,In,f.normal),h.face=f,h.barycoord=u}return h}var nn=class a extends at{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(m,_,y,w,b,S,A,F,v,E,C){let U=S/v,B=A/E,J=S/2,q=A/2,Z=F/2,K=v+1,le=E+1,W=0,we=0,ee=new g;for(let k=0;k<le;k++){let te=k*B-q;for(let Me=0;Me<K;Me++){let xe=Me*U-J;ee[m]=xe*w,ee[_]=te*b,ee[y]=Z,c.push(ee.x,ee.y,ee.z),ee[m]=0,ee[_]=0,ee[y]=F>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Me/v),u.push(1-k/E),W+=1}}for(let k=0;k<E;k++)for(let te=0;te<v;te++){let Me=f+te+K*k,xe=f+te+K*(k+1),x=f+(te+1)+K*(k+1),M=f+(te+1)+K*k;l.push(Me,xe,M),l.push(xe,x,M),we+=6}o.addGroup(d,we,C),d+=we,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Se(a){let e={};for(let t=0;t<a.length;t++){let n=pr(a[t]);for(let i in n)e[i]=n[i]}return e}var Jn=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ot,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},st=new g,Js=new R,Ks=new R,Kn=class extends Jn{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(gi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){st.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(st.x,st.y).multiplyScalar(-e/st.z),st.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(st.x,st.y).multiplyScalar(-e/st.z)}getViewSize(e,t){return this.getViewBounds(e,Js,Ks),t.subVectors(Ks,Js)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ie=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bi=new g,xo=new g,vo=new H,$e=class{constructor(e=new g(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bi.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bi),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),i=this.coplanarPoint(Bi).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mt=new Bt,yo=new R(.5,.5),Un=new g,jn=class{constructor(e=new $e,t=new $e,n=new $e,i=new $e,s=new $e,r=new $e){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ot,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],_=s[10],y=s[11],w=s[12],b=s[13],S=s[14],A=s[15];if(i[0].setComponents(c-r,d-h,y-p,A-w).normalize(),i[1].setComponents(c+r,d+h,y+p,A+w).normalize(),i[2].setComponents(c+o,d+u,y+m,A+b).normalize(),i[3].setComponents(c-o,d-u,y-m,A-b).normalize(),n)i[4].setComponents(l,f,_,S).normalize(),i[5].setComponents(c-l,d-f,y-_,A-S).normalize();else if(i[4].setComponents(c-l,d-f,y-_,A-S).normalize(),t===ot)i[5].setComponents(c+l,d+f,y+_,A+S).normalize();else if(t===Gn)i[5].setComponents(l,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mt.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mt)}intersectsSprite(e){mt.center.set(0,0,0);let t=yo.distanceTo(e.center);return mt.radius=.7071067811865476+t,mt.applyMatrix4(e.matrixWorld),this.intersectsSphere(mt)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Un.x=i.normal.x>0?e.max.x:e.min.x,Un.y=i.normal.y>0?e.max.y:e.min.y,Un.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Un)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yt=class extends xt{constructor(e,t,n,i,s,r,o,l,c){super(e,t,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var St=class a extends at{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,m=[],_=n/2,y=0;w(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function w(){let S=new g,A=new g,F=0,v=(t-e)/n;for(let E=0;E<=s;E++){let C=[],U=E/s,B=U*(t-e)+e;for(let J=0;J<=i;J++){let q=J/i,Z=q*l+o,K=Math.sin(Z),le=Math.cos(Z);A.x=B*K,A.y=-U*n+_,A.z=B*le,u.push(A.x,A.y,A.z),S.set(K,v,le).normalize(),f.push(S.x,S.y,S.z),d.push(q,1-U),C.push(p++)}m.push(C)}for(let E=0;E<i;E++)for(let C=0;C<s;C++){let U=m[C][E],B=m[C+1][E],J=m[C+1][E+1],q=m[C][E+1];(e>0||C!==0)&&(h.push(U,B,q),F+=3),(t>0||C!==s-1)&&(h.push(B,J,q),F+=3)}c.addGroup(y,F,0),y+=F}function b(S){let A=p,F=new R,v=new g,E=0,C=S===!0?e:t,U=S===!0?1:-1;for(let J=1;J<=i;J++)u.push(0,_*U,0),f.push(0,U,0),d.push(.5,.5),p++;let B=p;for(let J=0;J<=i;J++){let Z=J/i*l+o,K=Math.cos(Z),le=Math.sin(Z);v.x=C*le,v.y=_*U,v.z=C*K,u.push(v.x,v.y,v.z),f.push(0,U,0),F.x=K*.5+.5,F.y=le*.5*U+.5,d.push(F.x,F.y),p++}for(let J=0;J<i;J++){let q=A+J,Z=B+J;S===!0?h.push(Z,Z+1,q):h.push(Z+1,Z,q),E+=3}c.addGroup(y,E,S===!0?1:2),y+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Le=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new R:new g);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new g,i=[],s=[],r=[],o=new g,l=new fe;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new g)}s[0]=new g,r[0]=new g;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Y(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Y(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zt=class extends Le{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new R){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qn=class extends zt{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function bs(){let a=0,e=0,t=0,n=0;function i(s,r,o,l){a=s,e=o,t=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,u){let f=(r-s)/c-(o-s)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+u)+(l-o)/u;f*=h,d*=h,i(r,o,f,d)},calc:function(s){let r=s*s,o=r*s;return a+e*s+t*r+n*o}}}var Fn=new g,zi=new bs,ki=new bs,Vi=new bs,ei=class extends Le{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new g){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Fn.subVectors(i[0],i[1]).add(i[0]),c=Fn);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Fn.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Fn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),_<1e-4&&(_=m),zi.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,m,_),ki.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,m,_),Vi.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,m,_)}else this.curveType==="catmullrom"&&(zi.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ki.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vi.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(zi.calc(l),ki.calc(l),Vi.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new g().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function js(a,e,t,n,i){let s=(n-e)*.5,r=(i-t)*.5,o=a*a,l=a*o;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*o+s*a+t}function So(a,e){let t=1-a;return t*t*e}function Mo(a,e){return 2*(1-a)*a*e}function bo(a,e){return a*a*e}function Kt(a,e,t,n){return So(a,e)+Mo(a,t)+bo(a,n)}function Ao(a,e){let t=1-a;return t*t*t*e}function wo(a,e){let t=1-a;return 3*t*t*a*e}function Eo(a,e){return 3*(1-a)*a*a*e}function To(a,e){return a*a*a*e}function jt(a,e,t,n,i){return Ao(a,e)+wo(a,t)+Eo(a,n)+To(a,i)}var sn=class extends Le{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(jt(e,i.x,s.x,r.x,o.x),jt(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ti=class extends Le{constructor(e=new g,t=new g,n=new g,i=new g){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new g){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(jt(e,i.x,s.x,r.x,o.x),jt(e,i.y,s.y,r.y,o.y),jt(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rn=class extends Le{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ni=class extends Le{constructor(e=new g,t=new g){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new g){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new g){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},on=class extends Le{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Kt(e,i.x,s.x,r.x),Kt(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ii=class extends Le{constructor(e=new g,t=new g,n=new g){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new g){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Kt(e,i.x,s.x,r.x),Kt(e,i.y,s.y,r.y),Kt(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},an=class extends Le{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new R){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(js(o,l.x,c.x,h.x,u.x),js(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this}},os=Object.freeze({__proto__:null,ArcCurve:Qn,CatmullRomCurve3:ei,CubicBezierCurve:sn,CubicBezierCurve3:ti,EllipseCurve:zt,LineCurve:rn,LineCurve3:ni,QuadraticBezierCurve:on,QuadraticBezierCurve3:ii,SplineCurve:an}),si=class extends Le{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new os[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new os[i.type]().fromJSON(i))}return this}},Mt=class extends si{constructor(e){super(),this.type="Path",this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rn(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new on(this.currentPoint.clone(),new R(e,t),new R(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new sn(this.currentPoint.clone(),new R(e,t),new R(n,i),new R(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new an(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,o,l),this}absellipse(e,t,n,i,s,r,o,l){let c=new zt(e,t,n,i,s,r,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ve=class extends Mt{constructor(e){super(e),this.uuid=Vt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Mt().fromJSON(i))}return this}};function Ro(a,e,t=2){let n=e&&e.length,i=n?e[0]*t:a.length,s=mr(a,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=Do(a,e,s,t)),a.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=a[f],p=a[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ln(s,r,t,o,l,c,0),r}function mr(a,e,t,n,i){let s;if(i===Wo(a,e,t,n)>0)for(let r=e;r<t;r+=n)s=Qs(r/n|0,a[r],a[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Qs(r/n|0,a[r],a[r+1],s);return s&&kt(s,s.next)&&(hn(s),s=s.next),s}function bt(a,e){if(!a)return a;e||(e=a);let t=a,n;do if(n=!1,!t.steiner&&(kt(t,t.next)||oe(t.prev,t,t.next)===0)){if(hn(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ln(a,e,t,n,i,s,r){if(!a)return;!r&&s&&Bo(a,n,i,s);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(s?Io(a,n,i,s):Co(a)){e.push(l.i,a.i,c.i),hn(a),a=c.next,o=c.next;continue}if(a=c,a===o){r?r===1?(a=Po(bt(a),e),ln(a,e,t,n,i,s,2)):r===2&&Lo(a,e,t,n,i,s):ln(bt(a),e,t,n,i,s,1);break}}}function Co(a){let e=a.prev,t=a,n=a.next;if(oe(e,t,n)>=0)return!1;let i=e.x,s=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,r),u=Math.min(o,l,c),f=Math.max(i,s,r),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Jt(i,o,s,l,r,c,p.x,p.y)&&oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Io(a,e,t,n){let i=a.prev,s=a,r=a.next;if(oe(i,s,r)>=0)return!1;let o=i.x,l=s.x,c=r.x,h=i.y,u=s.y,f=r.y,d=Math.min(o,l,c),p=Math.min(h,u,f),m=Math.max(o,l,c),_=Math.max(h,u,f),y=as(d,p,e,t,n),w=as(m,_,e,t,n),b=a.prevZ,S=a.nextZ;for(;b&&b.z>=y&&S&&S.z<=w;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=_&&b!==i&&b!==r&&Jt(o,h,l,u,c,f,b.x,b.y)&&oe(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=m&&S.y>=p&&S.y<=_&&S!==i&&S!==r&&Jt(o,h,l,u,c,f,S.x,S.y)&&oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=y;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=_&&b!==i&&b!==r&&Jt(o,h,l,u,c,f,b.x,b.y)&&oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=w;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=_&&S!==i&&S!==r&&Jt(o,h,l,u,c,f,S.x,S.y)&&oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Po(a,e){let t=a;do{let n=t.prev,i=t.next.next;!kt(n,i)&&_r(n,t,t.next,i)&&cn(n,i)&&cn(i,n)&&(e.push(n.i,t.i,i.i),hn(t),hn(t.next),t=a=i),t=t.next}while(t!==a);return bt(t)}function Lo(a,e,t,n,i,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Vo(r,o)){let l=xr(r,o);r=bt(r,r.next),l=bt(l,l.next),ln(r,e,t,n,i,s,0),ln(l,e,t,n,i,s,0);return}o=o.next}r=r.next}while(r!==a)}function Do(a,e,t,n){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,l=s<r-1?e[s+1]*n:a.length,c=mr(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ko(c))}i.sort(Uo);for(let s=0;s<i.length;s++)t=Fo(i[s],t);return t}function Uo(a,e){let t=a.x-e.x;if(t===0&&(t=a.y-e.y,t===0)){let n=(a.next.y-a.y)/(a.next.x-a.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Fo(a,e){let t=No(a,e);if(!t)return e;let n=xr(t,a);return bt(n,n.next),bt(t,t.next)}function No(a,e){let t=e,n=a.x,i=a.y,s=-1/0,r;if(kt(a,t))return t;do{if(kt(a,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gr(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);cn(t,a)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Oo(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Oo(a,e){return oe(a.prev,a,e.prev)<0&&oe(e.next,a,a.next)<0}function Bo(a,e,t,n){let i=a;do i.z===0&&(i.z=as(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,zo(i)}function zo(a){let e,t=1;do{let n=a,i;a=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:a=i,i.prevZ=s,s=i;n=r}s.nextZ=null,t*=2}while(e>1);return a}function as(a,e,t,n,i){return a=(a-t)*i|0,e=(e-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function ko(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function gr(a,e,t,n,i,s,r,o){return(i-r)*(e-o)>=(a-r)*(s-o)&&(a-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(n-o)}function Jt(a,e,t,n,i,s,r,o){return!(a===r&&e===o)&&gr(a,e,t,n,i,s,r,o)}function Vo(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!Ho(a,e)&&(cn(a,e)&&cn(e,a)&&Go(a,e)&&(oe(a.prev,a,e.prev)||oe(a,e.prev,e))||kt(a,e)&&oe(a.prev,a,a.next)>0&&oe(e.prev,e,e.next)>0)}function oe(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function kt(a,e){return a.x===e.x&&a.y===e.y}function _r(a,e,t,n){let i=On(oe(a,e,t)),s=On(oe(a,e,n)),r=On(oe(t,n,a)),o=On(oe(t,n,e));return!!(i!==s&&r!==o||i===0&&Nn(a,t,e)||s===0&&Nn(a,n,e)||r===0&&Nn(t,a,n)||o===0&&Nn(t,e,n))}function Nn(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function On(a){return a>0?1:a<0?-1:0}function Ho(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&_r(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function cn(a,e){return oe(a.prev,a,a.next)<0?oe(a,e,a.next)>=0&&oe(a,a.prev,e)>=0:oe(a,e,a.prev)<0||oe(a,a.next,e)<0}function Go(a,e){let t=a,n=!1,i=(a.x+e.x)/2,s=(a.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==a);return n}function xr(a,e){let t=ls(a.i,a.x,a.y),n=ls(e.i,e.x,e.y),i=a.next,s=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qs(a,e,t,n){let i=ls(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function hn(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function ls(a,e,t){return{i:a,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wo(a,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return i}var cs=class{static triangulate(e,t,n=2){return Ro(e,t,n)}},He=class a{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];er(e),tr(n,e);let r=e.length;t.forEach(er);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,tr(n,t[l]);let o=cs.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function er(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function tr(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var un=class a extends at{constructor(e=new Ve([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Xo,b,S=!1,A,F,v,E;y&&(b=y.getSpacedPoints(h),S=!0,f=!1,A=y.computeFrenetFrames(h,!1),F=new g,v=new g,E=new g),f||(_=0,d=0,p=0,m=0);let C=o.extractPoints(c),U=C.shape,B=C.holes;if(!He.isClockWise(U)){U=U.reverse();for(let T=0,P=B.length;T<P;T++){let D=B[T];He.isClockWise(D)&&(B[T]=D.reverse())}}function q(T){let D=10000000000000001e-36,N=T[0];for(let O=1;O<=T.length;O++){let j=O%T.length,G=T[j],se=G.x-N.x,re=G.y-N.y,he=se*se+re*re,Ee=Math.max(Math.abs(G.x),Math.abs(G.y),Math.abs(N.x),Math.abs(N.y)),ut=D*Ee*Ee;if(he<=ut){T.splice(j,1),O--;continue}N=G}}q(U),B.forEach(q);let Z=B.length,K=U;for(let T=0;T<Z;T++){let P=B[T];U=U.concat(P)}function le(T,P,D){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(P,D)}let W=U.length;function we(T,P,D){let N,O,j,G=T.x-P.x,se=T.y-P.y,re=D.x-T.x,he=D.y-T.y,Ee=G*G+se*se,ut=G*he-se*re;if(Math.abs(ut)>Number.EPSILON){let Te=Math.sqrt(Ee),Is=Math.sqrt(re*re+he*he),Ps=P.x-se/Te,Ls=P.y+G/Te,eo=D.x-he/Is,to=D.y+re/Is,Ds=((eo-Ps)*he-(to-Ls)*re)/(G*he-se*re);N=Ps+G*Ds-T.x,O=Ls+se*Ds-T.y;let Us=N*N+O*O;if(Us<=2)return new R(N,O);j=Math.sqrt(Us/2)}else{let Te=!1;G>Number.EPSILON?re>Number.EPSILON&&(Te=!0):G<-Number.EPSILON?re<-Number.EPSILON&&(Te=!0):Math.sign(se)===Math.sign(he)&&(Te=!0),Te?(N=-se,O=G,j=Math.sqrt(Ee)):(N=G,O=se,j=Math.sqrt(Ee/2))}return new R(N/j,O/j)}let ee=[];for(let T=0,P=K.length,D=P-1,N=T+1;T<P;T++,D++,N++)D===P&&(D=0),N===P&&(N=0),ee[T]=we(K[T],K[D],K[N]);let k=[],te,Me=ee.concat();for(let T=0,P=Z;T<P;T++){let D=B[T];te=[];for(let N=0,O=D.length,j=O-1,G=N+1;N<O;N++,j++,G++)j===O&&(j=0),G===O&&(G=0),te[N]=we(D[N],D[j],D[G]);k.push(te),Me=Me.concat(te)}let xe;if(_===0)xe=He.triangulateShape(K,B);else{let T=[],P=[];for(let D=0;D<_;D++){let N=D/_,O=d*Math.cos(N*Math.PI/2),j=p*Math.sin(N*Math.PI/2)+m;for(let G=0,se=K.length;G<se;G++){let re=le(K[G],ee[G],j);X(re.x,re.y,-O),N===0&&T.push(re)}for(let G=0,se=Z;G<se;G++){let re=B[G];te=k[G];let he=[];for(let Ee=0,ut=re.length;Ee<ut;Ee++){let Te=le(re[Ee],te[Ee],j);X(Te.x,Te.y,-O),N===0&&he.push(Te)}N===0&&P.push(he)}}xe=He.triangulateShape(T,P)}let x=xe.length,M=p+m;for(let T=0;T<W;T++){let P=f?le(U[T],Me[T],M):U[T];S?(v.copy(A.normals[0]).multiplyScalar(P.x),F.copy(A.binormals[0]).multiplyScalar(P.y),E.copy(b[0]).add(v).add(F),X(E.x,E.y,E.z)):X(P.x,P.y,0)}for(let T=1;T<=h;T++)for(let P=0;P<W;P++){let D=f?le(U[P],Me[P],M):U[P];S?(v.copy(A.normals[T]).multiplyScalar(D.x),F.copy(A.binormals[T]).multiplyScalar(D.y),E.copy(b[T]).add(v).add(F),X(E.x,E.y,E.z)):X(D.x,D.y,u/h*T)}for(let T=_-1;T>=0;T--){let P=T/_,D=d*Math.cos(P*Math.PI/2),N=p*Math.sin(P*Math.PI/2)+m;for(let O=0,j=K.length;O<j;O++){let G=le(K[O],ee[O],N);X(G.x,G.y,u+D)}for(let O=0,j=B.length;O<j;O++){let G=B[O];te=k[O];for(let se=0,re=G.length;se<re;se++){let he=le(G[se],te[se],N);S?X(he.x,he.y+b[h-1].y,b[h-1].x+D):X(he.x,he.y,u+D)}}}L(),V();function L(){let T=i.length/3;if(f){let P=0,D=W*P;for(let N=0;N<x;N++){let O=xe[N];ne(O[2]+D,O[1]+D,O[0]+D)}P=h+_*2,D=W*P;for(let N=0;N<x;N++){let O=xe[N];ne(O[0]+D,O[1]+D,O[2]+D)}}else{for(let P=0;P<x;P++){let D=xe[P];ne(D[2],D[1],D[0])}for(let P=0;P<x;P++){let D=xe[P];ne(D[0]+W*h,D[1]+W*h,D[2]+W*h)}}n.addGroup(T,i.length/3-T,0)}function V(){let T=i.length/3,P=0;z(K,P),P+=K.length;for(let D=0,N=B.length;D<N;D++){let O=B[D];z(O,P),P+=O.length}n.addGroup(T,i.length/3-T,1)}function z(T,P){let D=T.length;for(;--D>=0;){let N=D,O=D-1;O<0&&(O=T.length-1);for(let j=0,G=h+_*2;j<G;j++){let se=W*j,re=W*(j+1),he=P+N+se,Ee=P+O+se,ut=P+O+re,Te=P+N+re;Ue(he,Ee,ut,Te)}}}function X(T,P,D){l.push(T),l.push(P),l.push(D)}function ne(T,P,D){pe(T),pe(P),pe(D);let N=i.length/3,O=w.generateTopUV(n,i,N-3,N-2,N-1);ue(O[0]),ue(O[1]),ue(O[2])}function Ue(T,P,D,N){pe(T),pe(P),pe(N),pe(P),pe(D),pe(N);let O=i.length/3,j=w.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);ue(j[0]),ue(j[1]),ue(j[3]),ue(j[1]),ue(j[2]),ue(j[3])}function pe(T){i.push(l[T*3+0]),i.push(l[T*3+1]),i.push(l[T*3+2])}function ue(T){s.push(T.x),s.push(T.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qo(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new os[i.type]().fromJSON(i)),new a(n,e.options)}},Xo={generateTopUV:function(a,e,t,n,i){let s=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new R(s,r),new R(o,l),new R(c,h)]},generateSideWallUV:function(a,e,t,n,i,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],m=e[s*3],_=e[s*3+1],y=e[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new R(r,1-l),new R(c,1-u),new R(f,1-p),new R(m,1-y)]:[new R(o,1-l),new R(h,1-u),new R(d,1-p),new R(_,1-y)]}};function qo(a,e,t){if(t.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){let s=a[n];t.shapes.push(s.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var At=class a extends at{constructor(e=new Ve([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ve(i,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute("uv",new ve(r,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;He.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,y=p.length;_<y;_++){let w=p[_];He.isClockWise(w)===!0&&(p[_]=w.reverse())}let m=He.triangulateShape(d,p);for(let _=0,y=p.length;_<y;_++){let w=p[_];d=d.concat(w)}for(let _=0,y=d.length;_<y;_++){let w=d[_];i.push(w.x,w.y,0),s.push(0,0,1),r.push(w.x,w.y)}for(let _=0,y=m.length;_<y;_++){let w=m[_],b=w[0]+u,S=w[1]+u,A=w[2]+u;n.push(b,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Yo(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new a(n,e.curveSegments)}};function Yo(a,e){if(e.shapes=[],Array.isArray(a))for(let t=0,n=a.length;t<n;t++){let i=a[t];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e}var Ge=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Bn(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Zo(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var wt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ri=class extends wt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ji,endingEnd:Ji}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ki:s=e,o=2*t-n;break;case ji:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ki:r=e,l=2*n-t;break;case ji:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,_=m*p,y=-f*_+2*f*m-f*p,w=(1+f)*_+(-1.5-2*f)*m+(-.5+f)*p+1,b=(-1-d)*_+(1.5+d)*m+.5*p,S=d*_-d*m;for(let A=0;A!==o;++A)s[A]=y*r[h+A]+w*r[c+A]+b*r[l+A]+S*r[u+A];return s}},oi=class extends wt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=r[c+f]*u+r[l+f]*h;return s}},ai=class extends wt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},De=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bn(t,this.TimeBufferType),this.values=Bn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bn(e.times,Array),values:Bn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ai(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ri(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case en:t=this.InterpolantFactoryMethodDiscrete;break;case Hn:t=this.InterpolantFactoryMethodLinear;break;case zn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return en;case this.InterpolantFactoryMethodLinear:return Hn;case this.InterpolantFactoryMethodSmooth:return zn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&Zo(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zn,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[f+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let u=o*n,f=r*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};De.prototype.ValueTypeName="";De.prototype.TimeBufferType=Float32Array;De.prototype.ValueBufferType=Float32Array;De.prototype.DefaultInterpolation=Hn;var lt=class extends De{constructor(e,t,n){super(e,t,n)}};lt.prototype.ValueTypeName="bool";lt.prototype.ValueBufferType=Array;lt.prototype.DefaultInterpolation=en;lt.prototype.InterpolantFactoryMethodLinear=void 0;lt.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends De{constructor(e,t,n,i){super(e,t,n,i)}};li.prototype.ValueTypeName="color";var ci=class extends De{constructor(e,t,n,i){super(e,t,n,i)}};ci.prototype.ValueTypeName="number";var hi=class extends wt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)je.slerpFlat(s,0,r,c-o,r,c,l);return s}},dn=class extends De{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hi(this.times,this.values,this.getValueSize(),e)}};dn.prototype.ValueTypeName="quaternion";dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ct=class extends De{constructor(e,t,n){super(e,t,n)}};ct.prototype.ValueTypeName="string";ct.prototype.ValueBufferType=Array;ct.prototype.DefaultInterpolation=en;ct.prototype.InterpolantFactoryMethodLinear=void 0;ct.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends De{constructor(e,t,n,i){super(e,t,n,i)}};ui.prototype.ValueTypeName="vector";var di=class{constructor(e,t,n){let i=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vr=new di,fi=class{constructor(e){this.manager=e!==void 0?e:vr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi=class extends ke{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Hi=new fe,nr=new g,ir=new g,hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=Ss,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nr.setFromMatrixPosition(e.matrixWorld),t.position.copy(nr),ir.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ir),t.updateMatrixWorld(),Hi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hi,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hi)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sr=new fe,Zt=new g,Gi=new g,us=class extends hs{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new R(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new g(1,0,0),new g(-1,0,0),new g(0,0,1),new g(0,0,-1),new g(0,1,0),new g(0,-1,0)],this._cubeUps=[new g(0,1,0),new g(0,1,0),new g(0,1,0),new g(0,1,0),new g(0,0,1),new g(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Zt.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zt),Gi.copy(n.position),Gi.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gi),n.updateMatrixWorld(),i.makeTranslation(-Zt.x,-Zt.y,-Zt.z),sr.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sr,n.coordinateSystem,n.reversedDepth)}},fn=class extends pi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new us}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var As="\\[\\]\\.:\\/",$o=new RegExp("["+As+"]","g"),ws="[^"+As+"]",Jo="[^"+As.replace("\\.","")+"]",Ko=/((?:WC+[\/:])*)/.source.replace("WC",ws),jo=/(WCOD+)?/.source.replace("WCOD",Jo),Qo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ws),ea=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ws),ta=new RegExp("^"+Ko+jo+Qo+ea+"$"),na=["material","materials","bones","map"],ds=class{constructor(e,t,n){let i=n||Q.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Q=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($o,"")}static parseTrackName(e){let t=ta.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);na.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Q.Composite=ds;Q.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Q.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Q.prototype.GetterByBindingType=[Q.prototype._getValue_direct,Q.prototype._getValue_array,Q.prototype._getValue_arrayElement,Q.prototype._getValue_toArray];Q.prototype.SetterByBindingTypeAndVersioning=[[Q.prototype._setValue_direct,Q.prototype._setValue_direct_setNeedsUpdate,Q.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_array,Q.prototype._setValue_array_setNeedsUpdate,Q.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_arrayElement,Q.prototype._setValue_arrayElement_setNeedsUpdate,Q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_fromArray,Q.prototype._setValue_fromArray_setNeedsUpdate,Q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zc=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var ia=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sa=`#ifdef USE_ALPHAHASH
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
#endif`,ra=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oa=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,la=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ca=`#ifdef USE_AOMAP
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
#endif`,ha=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ua=`#ifdef USE_BATCHING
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
#endif`,da=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ma=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ga=`#ifdef USE_IRIDESCENCE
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
#endif`,_a=`#ifdef USE_BUMPMAP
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
#endif`,xa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,va=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ya=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ma=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ba=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Aa=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wa=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ea=`#define PI 3.141592653589793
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
} // validated`,Ta=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ra=`vec3 transformedNormal = objectNormal;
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
#endif`,Ca=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ia=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pa=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,La=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Da="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ua=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fa=`#ifdef USE_ENVMAP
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
#endif`,Na=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oa=`#ifdef USE_ENVMAP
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
#endif`,Ba=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,za=`#ifdef USE_ENVMAP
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
#endif`,ka=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Va=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ha=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ga=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wa=`#ifdef USE_GRADIENTMAP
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
}`,Xa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qa=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ya=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Za=`uniform bool receiveShadow;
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
#endif`,$a=`#ifdef USE_ENVMAP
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
#endif`,Ja=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ka=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ja=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,el=`PhysicalMaterial material;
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
#endif`,tl=`struct PhysicalMaterial {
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
}`,nl=`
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
#endif`,il=`#if defined( RE_IndirectDiffuse )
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
#endif`,sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,al=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ll=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ul=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dl=`#if defined( USE_POINTS_UV )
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
#endif`,fl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ml=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xl=`#ifdef USE_MORPHTARGETS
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
#endif`,vl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Al=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wl=`#ifdef USE_NORMALMAP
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
#endif`,El=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ll=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ul=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vl=`float getShadowMask() {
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
}`,Hl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gl=`#ifdef USE_SKINNING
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
#endif`,Wl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xl=`#ifdef USE_SKINNING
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
#endif`,ql=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$l=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jl=`#ifdef USE_TRANSMISSION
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
#endif`,Kl=`#ifdef USE_TRANSMISSION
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
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ic=`uniform sampler2D t2D;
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
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ac=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lc=`#include <common>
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
}`,cc=`#if DEPTH_PACKING == 3200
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
}`,hc=`#define DISTANCE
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
}`,uc=`#define DISTANCE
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
}`,dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pc=`uniform float scale;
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
}`,mc=`uniform vec3 diffuse;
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
}`,gc=`#include <common>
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
}`,_c=`uniform vec3 diffuse;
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
}`,xc=`#define LAMBERT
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
}`,vc=`#define LAMBERT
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
}`,yc=`#define MATCAP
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
}`,Sc=`#define MATCAP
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
}`,Mc=`#define NORMAL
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
}`,bc=`#define NORMAL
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
}`,Ac=`#define PHONG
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
}`,wc=`#define PHONG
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
}`,Ec=`#define STANDARD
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
}`,Tc=`#define STANDARD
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
}`,Rc=`#define TOON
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
}`,Cc=`#define TOON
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
}`,Ic=`uniform float size;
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
}`,Pc=`uniform vec3 diffuse;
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
}`,Lc=`#include <common>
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
}`,Dc=`uniform vec3 color;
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
}`,Uc=`uniform float rotation;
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
}`,Fc=`uniform vec3 diffuse;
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
}`,$={alphahash_fragment:ia,alphahash_pars_fragment:sa,alphamap_fragment:ra,alphamap_pars_fragment:oa,alphatest_fragment:aa,alphatest_pars_fragment:la,aomap_fragment:ca,aomap_pars_fragment:ha,batching_pars_vertex:ua,batching_vertex:da,begin_vertex:fa,beginnormal_vertex:pa,bsdfs:ma,iridescence_fragment:ga,bumpmap_pars_fragment:_a,clipping_planes_fragment:xa,clipping_planes_pars_fragment:va,clipping_planes_pars_vertex:ya,clipping_planes_vertex:Sa,color_fragment:Ma,color_pars_fragment:ba,color_pars_vertex:Aa,color_vertex:wa,common:Ea,cube_uv_reflection_fragment:Ta,defaultnormal_vertex:Ra,displacementmap_pars_vertex:Ca,displacementmap_vertex:Ia,emissivemap_fragment:Pa,emissivemap_pars_fragment:La,colorspace_fragment:Da,colorspace_pars_fragment:Ua,envmap_fragment:Fa,envmap_common_pars_fragment:Na,envmap_pars_fragment:Oa,envmap_pars_vertex:Ba,envmap_physical_pars_fragment:$a,envmap_vertex:za,fog_vertex:ka,fog_pars_vertex:Va,fog_fragment:Ha,fog_pars_fragment:Ga,gradientmap_pars_fragment:Wa,lightmap_pars_fragment:Xa,lights_lambert_fragment:qa,lights_lambert_pars_fragment:Ya,lights_pars_begin:Za,lights_toon_fragment:Ja,lights_toon_pars_fragment:Ka,lights_phong_fragment:ja,lights_phong_pars_fragment:Qa,lights_physical_fragment:el,lights_physical_pars_fragment:tl,lights_fragment_begin:nl,lights_fragment_maps:il,lights_fragment_end:sl,logdepthbuf_fragment:rl,logdepthbuf_pars_fragment:ol,logdepthbuf_pars_vertex:al,logdepthbuf_vertex:ll,map_fragment:cl,map_pars_fragment:hl,map_particle_fragment:ul,map_particle_pars_fragment:dl,metalnessmap_fragment:fl,metalnessmap_pars_fragment:pl,morphinstance_vertex:ml,morphcolor_vertex:gl,morphnormal_vertex:_l,morphtarget_pars_vertex:xl,morphtarget_vertex:vl,normal_fragment_begin:yl,normal_fragment_maps:Sl,normal_pars_fragment:Ml,normal_pars_vertex:bl,normal_vertex:Al,normalmap_pars_fragment:wl,clearcoat_normal_fragment_begin:El,clearcoat_normal_fragment_maps:Tl,clearcoat_pars_fragment:Rl,iridescence_pars_fragment:Cl,opaque_fragment:Il,packing:Pl,premultiplied_alpha_fragment:Ll,project_vertex:Dl,dithering_fragment:Ul,dithering_pars_fragment:Fl,roughnessmap_fragment:Nl,roughnessmap_pars_fragment:Ol,shadowmap_pars_fragment:Bl,shadowmap_pars_vertex:zl,shadowmap_vertex:kl,shadowmask_pars_fragment:Vl,skinbase_vertex:Hl,skinning_pars_vertex:Gl,skinning_vertex:Wl,skinnormal_vertex:Xl,specularmap_fragment:ql,specularmap_pars_fragment:Yl,tonemapping_fragment:Zl,tonemapping_pars_fragment:$l,transmission_fragment:Jl,transmission_pars_fragment:Kl,uv_pars_fragment:jl,uv_pars_vertex:Ql,uv_vertex:ec,worldpos_vertex:tc,background_vert:nc,background_frag:ic,backgroundCube_vert:sc,backgroundCube_frag:rc,cube_vert:oc,cube_frag:ac,depth_vert:lc,depth_frag:cc,distanceRGBA_vert:hc,distanceRGBA_frag:uc,equirect_vert:dc,equirect_frag:fc,linedashed_vert:pc,linedashed_frag:mc,meshbasic_vert:gc,meshbasic_frag:_c,meshlambert_vert:xc,meshlambert_frag:vc,meshmatcap_vert:yc,meshmatcap_frag:Sc,meshnormal_vert:Mc,meshnormal_frag:bc,meshphong_vert:Ac,meshphong_frag:wc,meshphysical_vert:Ec,meshphysical_frag:Tc,meshtoon_vert:Rc,meshtoon_frag:Cc,points_vert:Ic,points_frag:Pc,shadow_vert:Lc,shadow_frag:Dc,sprite_vert:Uc,sprite_frag:Fc},I={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},yr={basic:{uniforms:Se([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:$.meshbasic_vert,fragmentShader:$.meshbasic_frag},lambert:{uniforms:Se([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new ae(0)}}]),vertexShader:$.meshlambert_vert,fragmentShader:$.meshlambert_frag},phong:{uniforms:Se([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:$.meshphong_vert,fragmentShader:$.meshphong_frag},standard:{uniforms:Se([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$.meshphysical_vert,fragmentShader:$.meshphysical_frag},toon:{uniforms:Se([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new ae(0)}}]),vertexShader:$.meshtoon_vert,fragmentShader:$.meshtoon_frag},matcap:{uniforms:Se([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:$.meshmatcap_vert,fragmentShader:$.meshmatcap_frag},points:{uniforms:Se([I.points,I.fog]),vertexShader:$.points_vert,fragmentShader:$.points_frag},dashed:{uniforms:Se([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$.linedashed_vert,fragmentShader:$.linedashed_frag},depth:{uniforms:Se([I.common,I.displacementmap]),vertexShader:$.depth_vert,fragmentShader:$.depth_frag},normal:{uniforms:Se([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:$.meshnormal_vert,fragmentShader:$.meshnormal_frag},sprite:{uniforms:Se([I.sprite,I.fog]),vertexShader:$.sprite_vert,fragmentShader:$.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$.background_vert,fragmentShader:$.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:$.backgroundCube_vert,fragmentShader:$.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$.cube_vert,fragmentShader:$.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$.equirect_vert,fragmentShader:$.equirect_frag},distanceRGBA:{uniforms:Se([I.common,I.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$.distanceRGBA_vert,fragmentShader:$.distanceRGBA_frag},shadow:{uniforms:Se([I.lights,I.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:$.shadow_vert,fragmentShader:$.shadow_frag}};yr.physical={uniforms:Se([yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:$.meshphysical_vert,fragmentShader:$.meshphysical_frag};var Et=(1+Math.sqrt(5))/2,Ht=1/Et,wm=[new g(-Et,Ht,0),new g(Et,Ht,0),new g(-Ht,0,Et),new g(Ht,0,Et),new g(0,Et,-Ht),new g(0,Et,Ht),new g(-1,1,-1),new g(1,1,-1),new g(-1,1,1),new g(1,1,1)];var Em=new Float32Array(16),Tm=new Float32Array(9),Rm=new Float32Array(4);var Cm={[fs]:ps,[ms]:xs,[gs]:vs,[Qt]:_s,[ps]:fs,[xs]:ms,[vs]:gs,[_s]:Qt};var Es="\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4",Sr="/special/\u6D77\u5E8F_R8.2.6_P0\u5B9E\u65BD_\u4E13\u9879\u67E5\u770B\u5668.html",Nc=(a,e)=>a.getObjectByName(e)||a.getObjectByName(Q.sanitizeNodeName(e));function mn(a){a.updateWorldMatrix(!0,!0);let e=a.clone(!0);return e.matrixAutoUpdate=!1,e.matrix.copy(a.matrixWorld),e}function Mr({api:a,label:e}){let t=window.R826_DATA;if(!t)return;let n=a.models.whole.parent,i=new Map,s=new Set([...t.plans.flatMap(l=>[l.rootName,l.coreSource]),...t.overviewRootNames,...t.bridge.bridges.map(l=>l.rootName)].filter(Boolean).map(l=>Q.sanitizeNodeName(l)));a.models.whole.traverse(l=>{s.has(l.name)&&!i.has(l.name)&&i.set(l.name,l)});let r=l=>i.get(l)||i.get(Q.sanitizeNodeName(l));for(let l of t.plans){let c=a.VIEWS.find(d=>d.id===l.viewId),h=r(l.rootName);if(!c||!h)continue;let u=a.models[l.viewId],f="R826_SV1_"+(l.floor<0?"B"+Math.abs(l.floor):l.floor+"F");if(u?.getObjectByName(f))u.userData.r7Twin=!0;else{if(u=new ie,u.name="R826_"+l.id,u.userData.r7Twin=!0,u.add(mn(h)),l.coreSource){let d=r(l.coreSource);d&&!u.getObjectByName(l.coreSource)&&u.add(mn(d))}u.visible=!1,a.models[l.viewId]?.parent?.remove(a.models[l.viewId]),a.models[l.viewId]=u,n.add(u)}c.sub="R8.2.6 \xB7 SV1\u540E\u52E4\u4E95\u9053\u4E0E\u79FB\u4F4D\u68C0\u67E5",c.note="\u6982\u5FF5\u51E0\u4F55\u8868\u8FBE\uFF1B"+Es+"\u300222\u201424F\u4E95\u9053\u5360\u7528\u4E0E\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\uFF0C\u697C\u677F\u5F00\u6D1E\u3001\u5E95\u5751\u3001\u524D\u5BA4\u53CA\u5B9E\u9645\u8FD0\u8425\u4ECD\u5F85\u786E\u8BA4\u3002",l.labels?.length&&(a.LABELS[l.viewId]=l.labels.map(d=>e(d.cn,d.en,d.at)))}for(let l of["link22","link25","a2whole","floorcut","section","campus","b1","b2"]){let c=a.models[l];if(!c)continue;let h=new Map,u=new Set([...t.plans.map(f=>f.rootName),"LINK_22F","LINK_25F"]);c.traverse(f=>{u.has(f.name)&&!h.has(f.name)&&h.set(f.name,f)});for(let f of u){let d=h.get(f),p=r(f),m=Number(f.match(/^A2_(\d+)F$/)?.[1]),_=f.match(/^A2_(B[12])$/)?.[1],y=m?"R826_SV1_"+m+"F":_?"R826_SV1_"+_:null;if(d&&p&&d!==p&&!(y&&d.getObjectByName(y))){let w=d.parent;w&&(w.remove(d),w.add(mn(p)))}}}for(let l of t.bridge.bridges||[]){let c=a.models["link"+l.floor],h=r(l.rootName);c&&h&&!Nc(c,l.rootName)&&c.add(mn(h))}let o=new ie;o.name="R826_P0_OVERVIEW",o.userData.r7Twin=!0;for(let l of t.overviewRootNames||[]){let c=r(l);c&&o.add(mn(c))}o.visible=!1,n.add(o),a.models.p0overview=o,a.VIEWS.push({id:"p0overview",group:"R8.2.6 P0",cn:"P0\u4E95\u9053\u4E0E\u6865\u5ECA\u4E13\u9879\u603B\u89C8",en:"SV1 & SCHEME A",sub:"3\xD73m\u4E95\u9053 \xB7 22F/25F\u4E24\u7AEF\u6ED1\u52A8\u652F\u5EA7",desc:"\u6982\u5FF5\u4E95\u9053\u3001\u5E95\u5751\u3001\u51B2\u9876\u3001\u5C42\u95E8\u3001\u540E\u52E4\u8DEF\u5F84\u4E0E\u6865\u5ECA\u652F\u627F\u8868\u8FBE\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002",stats:[["\u4E95\u9053\u5E73\u9762","3\xD73m"],["\u6865\u5185\u901A\u884C\u5E26","2.4m"],["A2 22\u201424F","\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6"]],legend:[["#5c9385","SV1\u6982\u5FF5\u4F53\u91CF"],["#ad8760","\u6865\u5ECA\u652F\u627F\u793A\u610F"]],note:Es+"\uFF1B\u672A\u53D6\u5F97\u5DE5\u7A0B\u786E\u8BA4\u6216\u8FD0\u8425\u8BB8\u53EF\u3002"}),a.LABELS.p0overview=[];for(let l of["whole","a1whole","a2whole","link22","link25"]){let c=a.VIEWS.find(h=>h.id===l);c&&(c.sub="R8.2.6 \xB7 SV1\u4E0E\u6865\u5ECA\u65B9\u6848A\u6982\u5FF5\u5B9E\u65BD",c.note=Es+"\uFF1B\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u79FB\u4F4D\u68C0\u67E5\u672A\u8986\u76D6\u3002")}}function br({api:a,select:e,apply:t}){let n=window.R826_DATA;if(!n)return;let i=document.createElement("details");i.id="r826P0",i.open=!0,i.innerHTML='<summary>R8.2.6 / P0\u4E13\u9879</summary><p>\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><p>\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\u3002A2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002</p><button id="r826Overview">\u67E5\u770B\u4E95\u9053\u4E0E\u6865\u5ECA\u603B\u89C8</button><button id="r826Landing">\u672C\u5C42SV1\u5385\u95E8\u8FD1\u770B</button><a id="r826Special" target="_blank">\u6253\u5F00P0\u4E13\u9879\u67E5\u770B\u5668</a><p><a id="r826Plan" target="_blank">\u67E5\u770B\u672C\u5C42P0\u5E73\u9762</a></p>',document.querySelector("#viewDetails").prepend(i),document.querySelector("#r826Special").href=Sr,document.querySelector("#r826Overview").onclick=()=>{e("p0overview"),a.controls.target.set(60,55,-8),a.camera.position.set(-70,135,150),a.camera.lookAt(a.controls.target),a.controls.update()},document.querySelector("#r826Landing").onclick=()=>{let o=n.plans.find(c=>c.viewId===a.state.view);if(!o)return;a.state.ceiling=!1,a.state.lighting=!1,t();let l=o.p0?.landing?.door?.face==="NORTH";a.controls.target.set(70.5,o.elevation+1.5,l?-16:-14.5),a.camera.position.set(76,o.elevation+8,l?-21:-9),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r826Focus="SV1"};let s=document.createElement("dialog");s.id="r826PlanDialog",s.style.cssText="width:min(1100px,92vw);max-height:90vh;overflow:auto;border:1px solid #b8cec5;background:#fafbf6",s.innerHTML='<button id="r826PlanClose">\u5173\u95ED</button><p>R8.2.6 P0\u6982\u5FF5\u5E73\u9762 \xB7 \u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4</p><img id="r826PlanImage" alt="R8.2.6 P0\u5E73\u9762" style="width:100%;height:auto">',document.body.append(s),document.querySelector("#r826PlanClose").onclick=()=>s.close(),document.querySelector("#r826Plan").onclick=o=>{o.preventDefault(),document.querySelector("#r826PlanImage").src=o.currentTarget.href,s.showModal()};function r(){let o=n.plans.find(h=>h.viewId===a.state.view),l=["link22","link25"].includes(a.state.view);document.querySelector("#r826Landing").hidden=!o||l,document.querySelector("#r826Plan").href=o?.drawingUrl||"/drawings/R826/"+(l?a.state.view:"p0-overview")+".svg";let c=document.querySelector("#detail");(o||l||a.state.view==="p0overview")&&(c.hidden=!1,c.style.display="",c.href=Sr+"#"+(o?.id||(l?a.state.view:"p0overview")),c.textContent="\u6253\u5F00R8.2.6 P0\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R826=n,document.body.dataset.r826Ready="true",r()}function Ar({api:a,label:e}){let t=window.R823_DATA;if(t){for(let n of t.plans){let i=n.viewId,s=a.VIEWS.find(c=>c.id===i),r=a.models.whole.getObjectByName(n.rootName);if(!s||!r)throw Error("R823 office view missing "+i);let o=new ie;if(o.name="R823_"+n.id,o.userData.r7Twin=!0,o.add(r.clone(!0)),n.coreSource){let c=a.models.whole.getObjectByName(n.coreSource);if(c){let h=c.clone(!0);h.userData.category="core",o.add(h)}}o.visible=!1;let l=a.models[i];l?.parent?.remove(l),a.models[i]=o,a.models.whole.parent.add(o),Ts(o,n),s.sub="R8.2.3 \xB7 \u79D1\u6280\u529E\u516C\u5BB6\u5177\u4E0E\u7EC6\u8282\u5347\u7EA7"+(n.sharedCollaborationSeatsAdded?" \xB7 \u56E2\u961F\u5DE5\u4F5C\u8231":""),s.desc+=" \u66F2\u7EBF\u684C\u9762\u3001\u7CBE\u4FEE\u5EA7\u6905\u3001\u4EFB\u52A1\u706F\u3001\u81EA\u7136\u6750\u6599\u4E0E\u529E\u516C\u914D\u5957\uFF1B\u4FDD\u7559\u65E2\u6709\u7528\u9014\u3001\u56FA\u5B9A\u7F16\u5236\u3001\u7ED3\u6784\u53CA\u516C\u5171\u4EA4\u901A\u3002",s.note="\u5BB6\u5177\u4E0E\u6240\u58F0\u660E\u7A7A\u95F4\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4EBA\u4F53\u5DE5\u5B66\u3001\u5382\u5BB6\u8C03\u6574\u8303\u56F4\u3001\u58F0\u5B66\u3001\u7167\u660E\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002",n.labels.length?a.LABELS[i]=n.labels.map(c=>e(c.cn,c.en,c.at)):a.LABELS[i]=(a.LABELS[i]||[]).map(c=>({...c,at:new g(c.at.x,c.at.y<5?c.at.y+n.elevation:c.at.y,c.at.z)}))}for(let n of["whole","a1whole","a2whole"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.3 \xB7 \u53CC\u5854\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7 \xB7 \u9152\u5E97\u4E0E\u5546\u4E1A\u4FDD\u7559")}}}function wr({api:a}){if(!window.R823_DATA)return;let e=document.createElement("details");e.id="r823Office",e.innerHTML='<summary>\u79D1\u6280\u529E\u516C\u7A7A\u95F4 / WORKPLACE</summary><p id="r823Intro"></p><select id="r823Focus"></select><p style="font-size:11px">\u5171\u4EAB\u534F\u4F5C\u5E2D\u4E0D\u8BA1\u5165\u5458\u5DE5\u7F16\u5236\u3002\u72EC\u7ACB\u529E\u516C\u5BA4\u548C\u516C\u5171\u73AF\u5ECA\u4FDD\u6301\u539F\u6709\u8FB9\u754C\u3002</p>',document.querySelector("#viewDetails").prepend(e);let t={W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u53CC\u5E2D\u4E13\u6CE8",WORKSTATION:"\u529E\u516C\u5BB6\u5177\u7EC6\u8282"};function n(){let i=window.R823_DATA.plans.find(o=>o.viewId===a.state.view);if(e.hidden=!i,!i)return;document.querySelector("#r823Intro").textContent=i.sharedCollaborationSeatsAdded?"\u5F00\u653E\u56E2\u961F\u90BB\u91CC\uFF0B\u5B89\u9759\u4E13\u6CE8\uFF0B\u4E24\u4EBA\u5171\u4EAB\u534F\u4F5C\uFF0C\u914D\u5907\u5496\u5561\u3001\u9605\u8BFB\u548C\u4F11\u606F\u3002":"\u4FDD\u7559\u672C\u5C42\u72EC\u7ACB\u4F01\u4E1A\u5E03\u5C40\uFF0C\u63D0\u5347\u684C\u6905\u3001\u4EFB\u52A1\u7167\u660E\u53CA\u6750\u6599\u7EC6\u8282\u3002";let s=document.querySelector("#r823Focus");s.innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(i.focusViews||{}).map(o=>`<option value="${o}">${t[o]||o}</option>`).join("");let r=document.querySelector("#detail");r.hidden=!1,r.style.display="",r.href="/special/\u6D77\u5E8F_R8.2.3_\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7_\u4E13\u9879\u67E5\u770B\u5668.html#"+i.id,r.textContent="\u6253\u5F00\u672C\u5C42\u79D1\u6280\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r823Focus").onchange=i=>{let s=window.R823_DATA.plans.find(o=>o.viewId===a.state.view),r=s.focusViews[i.target.value];r&&(a.state.ceiling=!1,a.state.lighting=!1,window.HAIXU_R7?.apply(),a.controls.target.fromArray(r.target),a.camera.position.fromArray(r.position),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r823Focus=i.target.value)},new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R823=window.R823_DATA,document.body.dataset.r823Ready="true",n()}function Ts(a,e){if(a.getObjectByName("R823_OFFICE_REVIEW"))return;a.updateWorldMatrix(!0,!1);let t=new ie;t.name="R823_OFFICE_REVIEW",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);let n=new ie;n.userData.category="routes",n.visible=!1;let i=new ie;i.userData.category="clearances",i.visible=!1,t.add(n,i);let s=(r,o,l)=>{let c=new Ve([[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]].map(u=>new R(...u))),h=new Ae(new At(c),new Pe({color:l,transparent:!0,opacity:.23,side:pn,depthWrite:!1}));h.rotation.x=Math.PI/2,h.position.y=e.elevation+.045,r.add(h)};for(let r of e.items||[])for(let o of r.operationRects||r.operationRect?[...r.operationRects||[r.operationRect]]:[])s(i,o,"#b99a62");for(let r of(e.routes||[]).filter(o=>o.id==="TEAM_RETREAT_APPROACH"||e.executiveOffices))for(let o=1;o<r.points.length;o++){let l=r.points[o-1],c=r.points[o],h=Math.abs(l[0]-c[0])<1e-5,u=r.width/2,f=h?[l[0]-u,Math.min(l[1],c[1]),l[0]+u,Math.max(l[1],c[1])]:[Math.min(l[0],c[0]),l[1]-u,Math.max(l[0],c[0]),l[1]+u];s(n,f,"#549989")}}function Er({api:a,label:e}){let t=window.R824_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(o=>o.id===n.viewId),s=a.models[n.viewId];if(!i||!s)throw Error("Office view unavailable "+n.viewId);let r=s.getObjectByName("R823_OFFICE_REVIEW");r?.parent.remove(r),Ts(s,n),i.cn=`${n.tower} ${n.floor}F ${n.id==="a2f20"?n.name[0]:n.designTheme}`,i.en=n.id==="a2f20"?n.name[1]:"Distinct workplace / "+n.name[1],i.sub=n.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 \xB7 CEO / CTO \xB7 16\u5E2D\u8463\u4E8B\u4F1A \xB7 10\u4E2A\u56FA\u5B9A\u5C97\u4F4D":`${n.newFeatureCount}\u7EC4\u65B0\u589E\u5B9E\u7528\u8BBE\u65BD \xB7 ${n.teamLayoutChanges.length}\u7EC4\u56E2\u961F\u91CD\u6392 \xB7 ${n.designTheme}`,i.desc="\u672C\u5C42\u72EC\u7ACB\u7684\u5BB6\u5177\u4E0E\u914D\u5957\u5E03\u5C40\uFF1B\u4FDD\u7559\u5854\u697C\u3001\u6838\u5FC3\u7B52\u3001\u5916\u56F4\u5E55\u5899\u4E0E\u516C\u5171\u4EA4\u901A\u3002"+(n.id==="a2f20"?"\u603B\u90E8\u9AD8\u7BA1\u53CA\u7ECF\u6838\u9A8C\u7684\u53D7\u9080\u8BBF\u5BA2\uFF1B\u897F\u4FA7\u72EC\u7ACB\u5185\u90E8\u8D70\u5ECA\u901A\u8FBE\u516D\u95F4\u4E3B\u7BA1\u529E\u516C\u5BA4\uFF0C\u53E6\u8BBECEO\u3001CTO\u4E0E\u8463\u4E8B\u4F1A\u8BAE\u5BA4\u3002":"\u4E0D\u540C\u7684\u56E2\u961F\u6392\u5217\u3001\u9605\u8BFB\u3001\u534F\u4F5C\u3001\u8336\u6C34\u3001\u50A8\u7269\u548C\u4F11\u606F\u7EC4\u5408\u3002"),n.id==="a2f20"&&(i.stats=[["\u9AD8\u7BA1\u529E\u516C\u5BA4","8\u95F4"],["\u8463\u4E8B\u4F1A\u5E2D\u4F4D","16\u5E2D"],["\u9AD8\u7BA1\u4E0E\u79D8\u4E66\u56FA\u5B9A\u5C97\u4F4D","10"]]),i.note="\u5BB6\u5177\u4E0E\u95E8\u6D1E\u8FDB\u884C\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u5B8C\u6574\u758F\u6563\u3001\u65E0\u969C\u788D\u3001\u58F0\u5B66\u3001\u7167\u5EA6\u3001\u65B0\u98CE\u53CA\u8BBE\u5907\u5B89\u88C5\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",a.LABELS[n.viewId]=n.labels.map(o=>e(o.cn,o.en,o.at))}for(let n of["whole","a1whole","a2whole"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.4 \xB7 32\u5C42\u4E0D\u540C\u529E\u516C\u5E03\u5C40 \xB7 A2 20F\u9AD8\u7EA7\u7BA1\u7406\u5C42")}}}function Tr({api:a}){if(!window.R824_DATA)return;let e=document.querySelector("#r823Office");e&&(e.style.display="none");let t=document.createElement("details");t.id="r824Workplace",t.open=!0,t.innerHTML='<summary>\u5206\u5C42\u529E\u516C / DISTINCT WORKPLACES</summary><p id="r824Program"></p><select id="r824Focus"></select><p id="r824Capacity"></p><a id="r824Drawing" target="_blank">\u67E5\u770B\u672C\u5C42\u66F4\u65B0\u5E73\u9762 / FLOOR PLAN</a>',document.querySelector("#viewDetails").prepend(t);let n=document.createElement("dialog");n.id="r824PlanDialog",n.style.cssText="width:min(1100px,92vw);max-height:90vh;border:1px solid #b8cec5;border-radius:12px;background:#fafbf6;padding:18px",n.innerHTML='<button id="r824PlanClose" style="float:right">\u5173\u95ED / Close</button><p id="r824PlanTitle"></p><img id="r824PlanImage" alt="\u672C\u5C42\u7C73\u5236\u5BB6\u5177\u5E73\u9762 / Metric furniture plan" style="display:block;width:100%;height:auto">',document.body.append(n),document.querySelector("#r824PlanClose").onclick=()=>n.close();function i(o){document.querySelector("#r824PlanTitle").textContent=o.tower+" "+o.floor+"F \xB7 "+o.designTheme,document.querySelector("#r824PlanImage").src=o.drawingUrl,n.showModal()}document.addEventListener("click",o=>{if(o.target.closest("button")?.textContent.trim()!=="\u56FE\u7EB8")return;let c=window.R824_DATA.plans.find(h=>h.viewId===a.state.view);c&&(o.preventDefault(),o.stopImmediatePropagation(),i(c))},!0),document.querySelector("#r824Drawing").onclick=o=>{let l=window.R824_DATA.plans.find(c=>c.viewId===a.state.view);l&&(o.preventDefault(),i(l))};let s={NEW_AMENITY:"\u672C\u5C42\u65B0\u589E\u8BBE\u65BD",W1:"\u56E2\u961F\u5DE5\u4F5C\u5C9B",RETREAT:"\u4E24\u4EBA\u5DE5\u4F5C\u8231",CREATIVE:"\u9605\u8BFB\u4E0E\u521B\u610F",MEET:"\u89C6\u9891\u4F1A\u8BAE",FOCUS:"\u5B89\u9759\u4E13\u6CE8",WORKSTATION:"\u5BB6\u5177\u7EC6\u8282",BOARD:"\u8463\u4E8B\u4F1A\u8BAE\u5BA4",CEO:"CEO\u529E\u516C\u5BA4",DIRECTORS:"\u4E3B\u7BA1\u529E\u516C\u5BA4",RECEPTION:"\u79D8\u4E66\u4E0E\u6838\u9A8C"};function r(){let o=window.R824_DATA.plans.find(c=>c.viewId===a.state.view);if(t.hidden=!o,!o)return;document.querySelector("#r824Program").textContent=o.designTheme+" \xB7 "+o.area.toFixed(0)+"\u33A1",document.querySelector("#r824Capacity").textContent=o.id==="a2f20"?"8\u95F4\u9AD8\u7BA1\u529E\u516C\u5BA4 / 10\u56FA\u5B9A\u5C97\u4F4D / \u8463\u4E8B\u4F1A16\u5E2D / \u7B56\u7565\u4F1A\u8BAE12\u5E2D":"\u56FA\u5B9A\u7F16\u5236\u4FDD\u7559\uFF1B\u65B0\u589E\u4F11\u606F\u4E0E\u534F\u4F5C\u5EA7\u4F4D\u5355\u72EC\u5206\u7C7B\u3002",document.querySelector("#r824Focus").innerHTML='<option value="">\u7A7A\u95F4\u8FD1\u770B</option>'+Object.keys(o.focusViews||{}).map(c=>`<option value="${c}">${s[c]||c}</option>`).join(""),document.querySelector("#r824Drawing").href=o.drawingUrl||"/drawings/R824/"+o.id+".svg";let l=document.querySelector("#detail");l.hidden=!1,l.style.display="",l.href="/special/\u6D77\u5E8F_R8.2.4_\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html#"+o.id,l.textContent="\u6253\u5F00\u672C\u5C42\u529E\u516C\u4E13\u9879\u67E5\u770B\u5668"}document.querySelector("#r824Focus").onchange=o=>{let l=window.R824_DATA.plans.find(h=>h.viewId===a.state.view),c=l.focusViews[o.target.value];c&&(a.state.ceiling=!1,a.state.lighting=!1,window.HAIXU_R7?.apply(),a.controls.target.fromArray(c.target),a.camera.position.fromArray(c.position),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r824Focus=o.target.value)},new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R824=window.R824_DATA,document.body.dataset.r824Ready="true",r()}function Rr(a,e){if(!e.focusSharedSeats||a.getObjectByName("R822_APPROACH_ROUTES"))return;a.updateWorldMatrix(!0,!1);let t=new ie;t.name="R822_APPROACH_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);for(let n of e.routes.filter(i=>i.id==="FOCUS_SIDE_CLEARANCE"))for(let i=1;i<n.points.length;i++){let s=new g(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),r=new g(n.points[i][0],e.elevation+.08,n.points[i][1]),o=new Ae(new St(.025,.025,s.distanceTo(r),8),new Pe({color:"#c39960"}));o.position.copy(s).add(r).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new g(0,1,0),r.sub(s).normalize()),t.add(o)}t.visible=!1}function Cr({api:a,label:e}){let t=window.R822_DATA;if(t){for(let n of t.plans){let i=n.tower==="A1"?"rental"+n.floor:n.id,s=a.VIEWS.find(o=>o.id===i);if(!s)continue;s.note="R8.2.2\u7A7A\u95F4\u4F18\u5316\uFF1A\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u3001\u90E8\u95E8\u914D\u5957\u5DF2\u505A\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\uFF1B\u4E13\u4E1A\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002",s.sub=n.focusSharedSeats?`${n.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u53CC\u5E2D\u5171\u4EAB\u4E13\u6CE8 \xB7 \u90E8\u95E8\u50A8\u7269 \xB7 \u4F11\u606F\u4E0E\u8336\u5427`:n.restaurant?"48\u5E2D\u5458\u5DE5\u9910\u5385 \xB7 \u6E05\u9664\u91CD\u590D\u73BB\u7483":n.tower==="A1"?"\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA \xB7 \u5165\u53E3\u51C0\u7A7A\u4FEE\u590D \xB7 \u56FA\u5B9A\u5DE5\u4F4D\u4FDD\u7559":"\u5B66\u4E60\u4F1A\u8BAE \xB7 \u5171\u4EAB\u9694\u5899\u6574\u7406",s.desc+=" \u672C\u8F6E\u4FDD\u7559\u539F\u697C\u5C42\u8FB9\u754C\u4E0E\u7528\u9014\uFF0C\u53BB\u9664\u91CD\u590D\u73BB\u7483\u9694\u5899\u3002"+(n.focusSharedSeats?"\u4E13\u6CE8\u5BA4\u589E\u52A0\u5171\u4EAB\u5DE5\u4F5C\u4F4D\u548C\u5438\u58F0\u5C4F\uFF0C\u4FDD\u75591.2m\u4FA7\u9762\u901A\u884C\u63A2\u6D4B\u8303\u56F4\u3002":"")+(n.privacyIntent?"\u4EBA\u529B\u3001\u8D22\u52A1\u6CD5\u52A1\u79C1\u5BC6\u623F\u95F4\u91C7\u7528\u9690\u79C1\u73BB\u7483\u53CA\u5E26\u9501\u67DC\u3002":""),a.LABELS[i]=n.labels.map(o=>e(o.cn,o.en,o.at)),Rr(a.models[i],n);let r=a.models.whole.getObjectByName(n.tower==="A1"?"Rental_"+n.floor+"F":"A2_"+String(n.floor).padStart(2,"0")+"F");r&&Rr(r,n)}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.2 \xB7 \u90E8\u95E8\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316\uFF1BR8.2.1\u9152\u5E97\u4FEE\u590D\u4FDD\u7559")}}}function Ir({api:a}){if(!window.R822_DATA)return;function e(){let t=a.state.view,n=window.R822_DATA.plans.find(s=>s.id===t||s.tower==="A1"&&t==="rental"+s.floor);if(!n)return;let i=document.querySelector("#detail");i&&(i.hidden=!1,i.href="/special/\u6D77\u5E8F_R8.2.2_\u7A7A\u95F4\u68C0\u67E5\u4E0E\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.2\u4E13\u9879\u67E5\u770B\u5668")}new MutationObserver(e).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R822=window.R822_DATA,document.body.dataset.r822Ready="true",e()}function Pr(a,e){if(e.floor!==21||a.getObjectByName("R821_GUEST_ROUTES"))return;a.updateWorldMatrix(!0,!1);let t=new ie;t.name="R821_GUEST_ROUTES",t.userData.category="routes",t.matrixAutoUpdate=!1,t.matrix.copy(a.matrixWorld).invert(),a.add(t);for(let n of e.routes.filter(i=>i.id!=="PUBLIC_RING"))for(let i=1;i<n.points.length;i++){let s=new g(n.points[i-1][0],e.elevation+.08,n.points[i-1][1]),r=new g(n.points[i][0],e.elevation+.08,n.points[i][1]),o=new Ae(new St(.025,.025,s.distanceTo(r),8),new Pe({color:n.id==="TEA_STAFF_AISLE"?"#b4926a":"#438b83"}));o.position.copy(s).add(r).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new g(0,1,0),r.sub(s).normalize()),t.add(o)}t.visible=!1}function Lr({api:a,label:e}){let t=window.R821_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(r=>r.id===n.id);i.note="R8.2.1\u5B9E\u9645\u51E0\u4F55\u4FEE\u590D\uFF1B\u539F\u6838\u5FC3\u7B52\u3001\u7ED3\u6784\u67F1\u3001\u5E55\u5899\u4E0E\u5176\u4ED6\u697C\u5C42\u4FDD\u7559\u3002\u5DE5\u7A0B\u3001\u8FD0\u8425\u53CA\u661F\u7EA7\u6761\u4EF6\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",i.sub=n.floor===21?"\u7A7A\u4E2D\u793C\u5BBE \xB7 \u8336\u5496\u5561\u5427 \xB7 \u827A\u672F\u9605\u8BFB \xB7 \u4F4F\u5BA2\u529E\u516C \xB7 \u884C\u674E\u5BC4\u5B58":"12\u95F4\u5BA2\u623F \xB7 2\u95F4\u5957\u623F \xB7 \u5BB6\u5177\u548C\u9694\u5899\u4F4D\u4E8E\u5E55\u5899\u5185",i.desc=n.floor===21?"\u4FDD\u7559\u539F\u5F00\u653E\u5206\u533A\uFF0C\u589E\u52A0\u5B8C\u6574\u8336\u5496\u5561\u8BBE\u5907\u3001\u9605\u8BFB\u4E66\u67B6\u3001\u6D3D\u8C08\u4F11\u606F\u3001\u4F4F\u5BA2\u5DE5\u4F5C\u684C\u4E0E\u884C\u674E\u67DC\uFF1B2m\u516C\u5171\u73AF\u5ECA\u4FDD\u7559\uFF0C\u8336\u5427\u5458\u5DE5\u901A\u9053\u63091.2m\u6982\u5FF5\u51E0\u4F55\u68C0\u67E5\u3002":"\u5DF2\u79FB\u9664\u65E7\u7684\u897F\u54112m\u5E73\u79FB\u77E9\u9635\uFF0C\u9010\u4EF6\u6838\u5BF9\u623F\u95F4\u8FB9\u754C\u3001\u67F1\u4F4D\u548C\u95E8\u6247\uFF1B12\u53F7\u5BA2\u623F\u8863\u67DC\u53CA\u5165\u53E3\u5C40\u90E8\u4FEE\u6B63\uFF0C\u95E8\u6D1E\u4FDD\u6301\u516C\u5171\u73AF\u5ECA\u76F4\u63A5\u8FDB\u5165\u3002",a.LABELS[n.id]=n.labels.map(r=>e(r.cn,r.en,r.at)),Pr(a.models[n.id],n);let s=a.models.whole.getObjectByName("A2_"+String(n.floor).padStart(2,"0")+"F");s&&Pr(s,n)}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2.1 \xB7 \u9152\u5E97\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u7A7A\u4E2D\u793C\u5BBE\u5B8C\u5584")}}}function Dr({api:a}){let e=window.R821_DATA;if(!e)return;function t(){let n=e.plans.find(i=>i.id===a.state.view);if(n){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2.1_\u9152\u5E97\u8FB9\u754C\u4E0E21F\u793C\u5BBE_\u4E13\u9879\u67E5\u770B\u5668.html#"+n.id,i.textContent="\u6253\u5F00\u672C\u5C42R8.2.1\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}}new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R821=e,document.body.dataset.r821Ready="true",t()}function Ur(a,e,t=48,n=24,i=120){if(a<0||e<0||e>1||t<=0||n<=0)throw Error("Invalid scenario");let s=Math.ceil(a*e),r=Math.floor(i/n),o=r*t,l=Math.ceil(s/t),c=r?Array.from({length:r},(h,u)=>Math.floor(s/r)+(u<s%r?1:0)):[];return{population:a,participation:e,demand:s,seats:t,slotMinutes:n,windowMinutes:i,slots:r,capacity:o,neededSlots:l,requiredWindowMinutes:l*n,unserved:Math.max(0,s-o),fits:s<=o,allocations:c,assumptionOnly:!0,kitchenThroughputVerified:!1}}function Fr({api:a,label:e}){let t=window.R82_DATA;if(t){for(let n of Object.keys(t.assetUpdates)){let i=t.plans.find(c=>c.id===n),s=a.models.whole.getObjectByName("A2_"+String(i.floor).padStart(2,"0")+"F");if(!s)throw Error("R82 active floor missing "+n);let r=s.clone(!0),o=a.models[n];r.visible=!1,r.userData.r7Twin=!0,o&&o!==s&&o.parent?.remove(o),a.models[n]=r,a.models.whole.parent.add(r);let l=a.VIEWS.find(c=>c.id===n);l.note="R8.2\u6982\u5FF5\u4FEE\u6539\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u7535\u68AF\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u4ECD\u5F85\u4E13\u4E1A\u6838\u9A8C\u3002",n==="a2f2"?(l.sub="64\u5E2D\u4E0E4\u95F4\u5305\u623F\u4FDD\u7559 \xB7 \u6D01\u51C0\u51FA\u9910\u548C\u9910\u5177\u56DE\u6536\u91C7\u7528\u72EC\u7ACB\u95E8\u6D1E",l.desc="\u65B0\u589E\u72EC\u7ACB\u56DE\u6536\u95E8\u548C\u53A8\u623F\u5C40\u90E8\u5206\u9694\uFF1B\u4E24\u95E8\u4E2D\u5FC3\u8DDD3.3m\u3002\u9910\u5385\u516C\u5171\u670D\u52A1\u533A\u57DF\u4ECD\u6709\u5171\u4EAB\u52A8\u7EBF\uFF0C\u670D\u52A1\u68AF\u53CA\u98DF\u54C1\u7ECF\u8425\u6761\u4EF6\u5C1A\u672A\u89E3\u51B3\u3002",a.LABELS[n]=i.labels.map(c=>e(c.cn,c.en,c.at))):l.sub+=i.acousticIntent?.panels.length?" \xB7 \u5438\u58F0\u4E91\u677F\u610F\u56FE":""}for(let n of["whole","a2whole","campus"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.sub="R8.2 \xB7 futureAI\u603B\u90E8 + \u9759\u6F9C\u9152\u5E97 \xB7 \u540E\u52E4\u4E0E\u58F0\u5B66\u6982\u5FF5\u4F18\u5316",i.note="\u670D\u52A1\u68AF\u5019\u9009\u5B58\u5728\u5360\u7528\u51B2\u7A81\uFF1B\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u672A\u89E3\u51B3\uFF1B\u6A21\u578B\u4E0D\u4EE3\u8868\u4E13\u4E1A\u8BA4\u8BC1\u3002")}}}var Cs=a=>[[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]];function gn(a,e,t,n,i=.3){let s=new Ve(e.map(c=>new R(...c))),r=new At(s),o=new Pe({color:n,transparent:!0,opacity:i,side:pn,depthWrite:!1}),l=new Ae(r,o);return l.rotation.x=Math.PI/2,l.position.y=t,a.add(l),l}function Rs(a,e,t,n){for(let i=1;i<e.points.length;i++){let s=e.points[i-1],r=e.points[i],o=Math.abs(s[0]-r[0])<1e-5,l=e.width||1.2,c=o?[s[0]-l/2,Math.min(s[1],r[1]),s[0]+l/2,Math.max(s[1],r[1])]:[Math.min(s[0],r[0]),s[1]-l/2,Math.max(s[0],r[0]),s[1]+l/2];gn(a,Cs(c),t,n,.36)}}function Oc({root:a,getId:e,getModel:t,onSelect:n}){let i=window.R82_DATA;if(!i)return;let s=document.createElement("details");s.id="r82Review",s.innerHTML=`<summary>R8.2 \u540E\u52E4\u3001\u901A\u884C\u4E0E\u5BB9\u91CF\u68C0\u67E5</summary><p id="r82FloorStatus"></p><label><input id="r82Shafts" type="checkbox"> \u670D\u52A1\u68AF\u5019\u9009\u4F53\u79EF\uFF08\u672A\u5EFA\u6210\uFF09</label><label><input id="r82Acoustic" type="checkbox"> \u5B89\u9759 / \u534F\u4F5C\u5206\u533A</label><label><input id="r82Routes" type="checkbox"> \u901A\u9053\u4E0E\u64CD\u4F5C\u7A7A\u95F4</label><p id="r82ShaftStatus"></p><details><summary>\u5458\u5DE5\u9910\u5385\u9884\u7EA6\u6D4B\u8BD5</summary><label>\u5230\u9910\u6BD4\u4F8B <input id="r82Participation" type="number" min="0" max="100" step="5" value="40">%</label><label><input id="r82Domestic" type="checkbox"> \u5305\u542BA1\u56FD\u5185\u90E8\u95E848\u4EBA</label><p id="r82Lunch"></p><small>48\u5E2D\u300111:30\u201413:30\u30015\u8F6E\uFF0C\u6BCF\u8F6E24\u5206\u949F\uFF1B\u7528\u991020\u5206\u949F\u53CA\u590D\u4F4D4\u5206\u949F\u5747\u4E3A\u6D4B\u8BD5\u5047\u8BBE\uFF0C\u53A8\u623F\u4EA7\u80FD\u5C1A\u672A\u786E\u8BA4\u3002</small></details><details><summary>\u4E94\u68AF\u8FD0\u529B\u654F\u611F\u6027</summary><p>3\u603B\u90E8\u68AF\uFF0B2\u9152\u5E97\u68AF\u4E3A\u6743\u9650\u65B9\u6848\uFF0C\u975E\u8FD0\u529B\u8BA4\u8BC1\u3002\u603B\u90E8\u5047\u8BBE\u6BCF\u68AF\u6709\u654812\u4EBA\u30015\u5206\u949F\u5230\u8FBE78\u4EBA\u3002</p><table><thead><tr><th>\u603B\u90E8\u68AF</th><th>\u5F80\u8FD4\u79D2</th><th>5\u5206\u949F\u4EBA\u6570</th></tr></thead><tbody>${i.lifts.cases.map(f=>`<tr><td>${f.cars}</td><td>${f.assumedRTTSeconds}</td><td>${f.handling5min}${f.arithmeticDemandCovered?"":" \u26A0"}</td></tr>`).join("")}</tbody></table><p>150\u79D2\u5F80\u8FD4\u6216\u505C\u7528\u4E00\u68AF\u7684\u90E8\u5206\u60C5\u5F62\u5B58\u5728\u7B97\u672F\u7F3A\u53E3\u3002\u5B9E\u9645\u5019\u68AF\u65F6\u95F4\u3001\u9152\u5E97\u5CF0\u503C\u53CA\u5382\u5546\u53C2\u6570\u672A\u77E5\u3002</p></details><details><summary>\u672A\u89E3\u51B3\u7684\u4E13\u4E1A\u4E8B\u9879</summary><ul>${i.engineering.items.map(f=>`<li>${f.topic} \u2014 ${f.status}</li>`).join("")}</ul></details><p><a id="r82Special" target="_blank">\u6253\u5F00R8.2\u4E13\u9879\u67E5\u770B\u5668</a></p>`,a.append(s);let r=document.createElement("style");r.textContent="#r82Review{margin:12px 0;padding:10px;border:1px solid #cad8d2;border-radius:8px;font-size:12px;line-height:1.6}#r82Review label{display:flex;align-items:center;gap:6px;margin:8px 0}#r82Review input[type=number]{width:65px}#r82Review table{width:100%;border-collapse:collapse}#r82Review td,#r82Review th{padding:4px;border-bottom:1px solid #d9e2dc;text-align:left}#r82Review small{display:block}#r82Review ul{padding-left:16px}",document.head.append(r);let o=new Map,l="";function c(f,d){f.updateWorldMatrix(!0,!1);let p=new ie;p.name="R82_REVIEW_OVERLAYS",p.matrixAutoUpdate=!1,p.matrix.copy(f.matrixWorld).invert(),f.add(p);let m=new ie,_=new ie,y=new ie;p.add(m,_,y);let w=d.elevation+.065;if(d.tower==="A2")for(let S of i.shafts.candidates){gn(m,Cs(S.rect),w,"#c26753",.45);let A=S.rect,F=new Ae(new nn(A[2]-A[0],2.8,A[3]-A[1]),new Pe({color:"#c26753",transparent:!0,opacity:.14,depthWrite:!1}));F.position.set((A[0]+A[2])/2,d.elevation+1.4,(A[1]+A[3])/2),F.userData={r82Study:!0,built:!1},m.add(F)}for(let S of d.zones||[])["FOCUS","MEET","PROJECT"].includes(S.id)?gn(_,S.poly,w,"#7595b0",.36):["PANTRY","CREATIVE","LOUNGE"].includes(S.id)&&gn(_,S.poly,w,"#b89655",.36);let b=i.publicRoutes.routeAudits.find(S=>S.floor===d.id);if(b&&Rs(y,b.route,w,"#509888"),d.id==="link13"&&Rs(y,{points:[[16,4],[46,4]],width:2.4},w,"#509888"),d.id==="a2f2")for(let S of d.routes.filter(A=>["CLEAN_FOOD_PASS","DIRTY_DISH_RETURN"].includes(A.id)))Rs(y,S,w,S.id==="CLEAN_FOOD_PASS"?"#3b9488":"#c67850");for(let S of d.items||[])S.operationRect&&gn(y,Cs(S.operationRect),w+.006,"#78a795",.18);return{g:p,shaft:m,acoustic:_,routes:y}}function h(){let f=Number(s.querySelector("#r82Participation").value),d=Ur(s.querySelector("#r82Domestic").checked?568:520,Math.max(0,Math.min(100,f))/100);s.querySelector("#r82Lunch").textContent=`\u5047\u8BBE${d.population}\u4EBA \xD7 ${Math.round(d.participation*100)}% = ${d.demand}\u4EBA\uFF1B\u7A97\u53E3\u6700\u591A${d.capacity}\u5E2D\u3002${d.fits?"\u9884\u7EA6\u6570\u91CF\u53EF\u5BB9\u7EB3":"\u8D85\u8FC7"+d.unserved+"\u4EBA\uFF0C\u9700\u51CF\u5C11\u9884\u7EA6\u6216\u53E6\u884C\u6269\u5BB9"}\u3002`,s.dataset.lunchFits=String(d.fits)}function u(){let f=e(),d=i.plans.find(m=>m.id===f||m.tower==="A1"&&f==="rental"+m.floor),p=t(f);for(let m of o.values())m.g.visible=!1;if(s.querySelector("#r82FloorStatus").textContent=d?`${d.tower} ${d.floor}F\uFF1A${d.id==="a2f2"?"\u72EC\u7ACB\u6D01\u51C0\u51FA\u9910\u4E0E\u56DE\u6536\u95E8\u5DF2\u5EFA\u6A21":d.acousticIntent?.panels.length?"\u65B0\u589E"+d.acousticIntent.panels.length+"\u5757\u5438\u58F0\u4E91\u677F\u610F\u56FE\uFF0C\u6307\u6807\u672A\u8BA1\u7B97":"\u65E2\u6709\u8BBE\u8BA1\u4FDD\u7559\uFF1B\u590D\u6838\u4FE1\u606F\u53EF\u67E5\u770B"}`:"\u6574\u680B\u53CA\u672A\u4FEE\u6539\u697C\u5C42\u4FDD\u7559\uFF1B\u9009\u62E9A2\u697C\u5C42\u67E5\u770B\u540E\u52E4\u5019\u9009\u4E0E\u68C0\u67E5\u56FE\u5C42\u3002",d&&p){let m=o.get(f);m||(m=c(p,d),o.set(f,m)),m.g.visible=!0,m.shaft.visible=s.querySelector("#r82Shafts").checked,m.acoustic.visible=s.querySelector("#r82Acoustic").checked,m.routes.visible=s.querySelector("#r82Routes").checked;let _=i.shafts.floors.filter(y=>y.floor===d.floor&&y.status==="CONFLICT");s.querySelector("#r82ShaftStatus").textContent=d.tower==="A2"?`\u672C\u5C42\u5019\u9009\u51B2\u7A81\uFF1A${_.map(y=>y.candidate+" "+(y.coreConflict?"\u65E2\u6709\u6838\u5FC3\u7B52":y.conflicts.join("/"))).join("\uFF1B")||"\u5E73\u9762\u672A\u53D1\u73B0\u5BB6\u5177\u5360\u7528\uFF0C\u4ECD\u4E0D\u4EE3\u8868\u53EF\u5EFA"}\u3002\u5019\u9009\u4E95\u9053\u4E0E\u5730\u4E0B\u5E95\u5751\u3001\u677F\u6D1E\u5747\u672A\u6279\u51C6\u3002`:"",s.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+d.id}else s.querySelector("#r82ShaftStatus").textContent="\u4E95\u9053\u3001\u6865\u5ECA\u7ED3\u6784\u4E0E\u6D88\u9632\u6807\u8BB0UNRESOLVED\u3002",s.querySelector("#r82Special").href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#a2f2";d&&window.HAIXU_R82_SPECIAL&&(document.querySelector("#info").textContent=d.name[0]+" / "+d.name[1]+" \xB7 "+d.area.toFixed(2)+"\u33A1 \xB7 +"+d.elevation.toFixed(2)+"m"+(d.diningSeats?" \xB7 "+d.diningSeats+"\u9910\u5E2D":d.fixedWorkstations?" \xB7 "+d.fixedWorkstations+"\u5DE5\u4F4D":"")),l=f,h(),document.body.dataset.r82Ready="true"}return s.querySelectorAll("input").forEach(f=>f.addEventListener("change",u)),new MutationObserver(()=>u()).observe(document.body,{attributes:!0,attributeFilter:["data-view","data-floor","data-ready"]}),window.HAIXU_R82_REVIEW={update:u,overlays:o,get current(){return l}},u(),u}function Nr({api:a}){if(!window.R82_DATA)return;let e=Oc({root:document.querySelector("#viewDetails")||document.querySelector("#infoPanel")||document.body,getId:()=>a.state.view,getModel:n=>a.models[n]});window.HAIXU_R82=window.R82_DATA;let t=()=>{let n=a.state.view;if(window.R82_DATA.assetUpdates[n]){let i=document.querySelector("#detail");i&&(i.href="/special/\u6D77\u5E8F_R8.2_\u4EA4\u901A\u540E\u52E4\u4E0E\u58F0\u5B66_\u4E13\u9879\u67E5\u770B\u5668.html#"+n,i.textContent="\u6253\u5F00\u672C\u5C42R8.2\u4E13\u9879\u67E5\u770B\u5668",i.hidden=!1)}};new MutationObserver(t).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),e(),t()}function Or({api:a,label:e}){let t=window.R81_DATA;if(!t)return;for(let i of t.plans){let s=i.tower==="A1"?"rental"+i.floor:i.id,r=a.VIEWS.find(o=>o.id===s);if(r){if(i.tower==="A1"){let o=a.models.whole.getObjectByName("Rental_"+i.floor+"F").clone(!0);o.visible=!1,o.userData.r7Twin=!0;let l=a.models[s];l.parent?.remove(l),a.models[s]=o,a.models.whole.parent.add(o)}Object.assign(r,{cn:(i.tower==="LINK"?"":i.tower+" ")+i.floor+"F "+i.name[0],en:i.name[1],sub:i.restaurant?"48\u5E2D\u5185\u90E8\u5458\u5DE5\u9910\u5385 \xB7 \u4E0D\u5BF9\u5916\u7ECF\u8425":i.roomCount?"12\u95F4\u5BA2\u623F \xB7 \u542B2\u95F4\u5957\u623F":i.fixedWorkstations?`${i.fixedWorkstations}\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u82B1\u74E3\u5DE5\u4F5C\u5C9B \xB7 \u5496\u5561\u996E\u6599\u5427\u4E0E\u5458\u5DE5\u4F11\u606F`:i.reservationOnly?"\u8BBE\u5907\u7EF4\u62A4\u7814\u7A76\u9884\u7559 \xB7 \u975E\u9152\u5E97\u8425\u4E1A\u9762\u79EF":"\u5171\u4EAB\u670D\u52A1\u4E0E\u516C\u5171\u4F11\u606F",desc:i.tower==="LINK"?"futureAI\u56FD\u5185\u4E0E\u5168\u7403\u603B\u90E8\u6388\u6743\u4EA4\u6D41\uFF1B\u827A\u672F\u53CA\u6C99\u53D1\u516C\u5171\u4F11\u606F\u4F4D\u4E8E\u4E24\u4FA7\uFF0C2.4m\u8FDE\u7EED\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u516C\u5171\u5019\u68AF\u533A\u3002\u6865\u5ECA\u652F\u627F\u4E0E\u6D88\u9632\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002":i.tower==="A1"?"futureAI\u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u90E8\u95E8\uFF1B\u66F2\u7EBF\u5DE5\u4F5C\u5C9B\u3001ESD\u7535\u5B50\u5DE5\u4F5C\u53F0\u53CA\u9759\u6001\u673A\u5668\u4EBA\u539F\u578B\u3002\u4EC5\u8F7B\u578B\u6982\u5FF5\u6D4B\u8BD5\uFF0C\u4E0D\u8BBE\u91CD\u578B\u8BD5\u9A8C\u3002":i.restaurant?"futureAI\u5185\u90E8\u5458\u5DE5\u9910\u5385\uFF0C48\u5E2D\u3001\u8F7B\u9910\u5907\u9910\u3001\u6D17\u6D88\u3001\u51B7\u85CF\u4E0E\u6E05\u6D01\u50A8\u5B58\uFF0C\u5F00\u653E\u5496\u5561\u5427\u3001\u9605\u8BFB\u4F11\u606F\u4E0E\u5458\u5DE5\u4EA4\u6D41\u3002":i.amenities?"futureAI\u5168\u7403\u603B\u90E8\u5F00\u653E\u529E\u516C\uFF1B\u4FDD\u7559\u73AF\u5ECA\uFF0C\u72EC\u7ACB\u73BB\u7483\u9879\u76EE/\u4F1A\u8BAE/\u4E13\u6CE8\u7A7A\u95F4\uFF0C\u914D\u5907\u5F00\u653E\u5496\u5561\u996E\u6599\u5427\u3001\u4F11\u606F\u3001\u6309\u6469\u4E0E\u521B\u610F\u534F\u4F5C\u3002":"\u9759\u6F9C\u9AD8\u7AEFhospitality\u6982\u5FF5\u5BA4\u5185\uFF1B\u7ECF\u8425\u3001\u540E\u52E4\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],[i.roomCount?"\u5BA2\u623F":i.restaurant?"\u5185\u90E8\u9910\u5E2D":"\u56FA\u5B9A\u5DE5\u4F4D",i.roomCount||i.diningSeats||i.fixedWorkstations||"\u2014"],["\u697C\u9762\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.1\u5DF2\u5EFA\u6982\u5FF5\u6A21\u578B\u3002\u7ED3\u6784\u652F\u627F\u3001\u6865\u5ECA\u6D88\u9632\u3001\u670D\u52A1\u7535\u68AF\u3001\u4E94\u68AF\u8FD0\u529B\u53CA\u6B63\u5F0F\u661F\u7EA7\u8BC4\u5B9A\u672A\u83B7\u8BA4\u8BC1\u3002"}),a.LABELS[s]=i.labels.map(o=>e(o.cn,o.en,o.at))}}let n=a.models.link13;if(n){let i=n.children[0];n.remove(i);let s=a.models.rental13.clone(!0);s.visible=!0,n.add(s)}for(let i of["whole","a2whole"]){let s=a.VIEWS.find(r=>r.id===i);s.sub="R8.1 \xB7 A2 futureAI\u5168\u7403\u603B\u90E8 + \u9AD8\u7AEFhospitality / A1 \u56FD\u5185\u786C\u4EF6\u4E0E\u673A\u5668\u4EBA\u5206\u90E8",s.desc="A2 3\u201320F\u603B\u90E8\u53CA\u5458\u5DE5\u914D\u5957\u5B8C\u6210\u6982\u5FF5\u5185\u88C5\uFF1B4F\u5185\u90E8\u9910\u538548\u5E2D\uFF1B26\u201329F\u540412\u95F4\u9AD8\u7AEF\u5BA2\u623F\u3002A1 13\u201315F\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u7814\u53D1\uFF0C13F\u8DE8\u5854\u6388\u6743\u4EA4\u6D41\u3002\u65E2\u670922\u201324F\u9152\u5E97\u4E0E\u5546\u4E1A\u5C42\u4FDD\u7559\u3002",s.note="\u6A21\u578B\u51E0\u4F55\u68C0\u67E5\u4E0D\u4EE3\u8868\u7ED3\u6784\u3001\u6D88\u9632\u3001\u7535\u68AF\u3001\u9152\u5E97\u661F\u7EA7\u6216\u65BD\u5DE5\u8BA4\u8BC1\u3002"}}function Br({api:a}){let e=window.R81_DATA;if(!e)return;document.querySelector("#r80Permissions")?.remove();let t=document.createElement("details");t.id="r81Permissions",t.innerHTML="<summary>futureAI\u603B\u90E8 / \u9152\u5E97\u6743\u9650\u4E0E\u540E\u52E4</summary><p>L1\u2013L3 \u603B\u90E8\u5458\u5DE5\u53CA\u53D7\u9080\u8BBF\u5BA2\uFF1BL4\u2013L5 \u9152\u5E97\u4E0E\u9910\u996E\u300213F\u8DE8\u5854\u540C\u516C\u53F8\u6388\u6743\uFF0C22\u201323F\u4F4F\u5BA2\u300124F\u9884\u7EA6\u300125F\u591C\u95F4\u58F0\u5B66\u7F13\u51B2\u3002</p><p>\u670D\u52A1\u68AF\u672A\u8D2F\u901A\uFF0C\u5E03\u8349\u4E0E\u5783\u573E\u8FD0\u8F93\u4ECD\u4E3AUNRESOLVED\u3002\u4E94\u68AF\u8FD0\u529B\u5F85\u5B9E\u9645\u5382\u5BB6\u53C2\u6570\u53CA\u4EBA\u6D41\u4E13\u9879\u8BA1\u7B97\u3002</p><p>A2 4F\u4E3AfutureAI\u5185\u90E8\u9910\u5385\uFF1A48\u5E2D\uFF1B\u5458\u5DE5\u914D\u5957\u5EA7\u4F4D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\u3002</p>",document.querySelector("#viewDetails")?.append(t);let n=()=>{let i=a.state.view,s=e.plans.find(o=>o.id===i||o.tower==="A1"&&i==="rental"+o.floor);if(!s)return;let r=document.querySelector("#detail");r&&(r.hidden=!1,r.style.display="",r.href="/special/\u6D77\u5E8F_R8.1_\u603B\u90E8\u9910\u5385\u4E0E\u9152\u5E97_\u4E13\u9879\u67E5\u770B\u5668.html#"+s.id,r.textContent="\u6253\u5F00\u672C\u5C42R8.1\u4E13\u9879\u67E5\u770B\u5668")};new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R81=e,document.body.dataset.r81Ready="true",n()}function zr({api:a,label:e}){let t=window.R80_DATA;if(t){for(let n of[14,26]){let i=t.plans.find(r=>r.floor===n),s=a.VIEWS.find(r=>r.id==="a2f"+n);Object.assign(s,{cn:n===14?"A2 14F futureAI\u7814\u53D1\u603B\u90E8":"A2 26F \u9759\u6F9C\u9AD8\u7AEF\u9152\u5E97\u6837\u677F",en:n===14?"futureAI / GROUP ENGINEERING HQ":"STILLWAVE / BOUTIQUE HOTEL SAMPLE",sub:n===14?"\u56DB\u4E2A16\u4EBA\u56E2\u961F \xB7 64\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u9879\u76EE\u4E0E\u4E13\u6CE8\u7A7A\u95F4":"10\u95F4\u7CBE\u54C1\u5BA2\u623F + 2\u95F4\u8F6C\u89D2\u5957\u623F \xB7 1\u95F4\u65E0\u969C\u788D\u9700\u6C42\u8868\u8FBE",desc:n===14?"\u4EE5\u56DB\u4E2A\u7814\u53D1\u56E2\u961F\u7EC4\u7EC7\u5F00\u653E\u529E\u516C\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\uFF0C\u914D\u7F6E\u4E24\u4E2A\u9879\u76EE\u5BA4\u300112\u4EBA\u5185\u90E8\u4F1A\u8BAE\u3001\u4E13\u6CE8\u7535\u8BDD\u3001\u8336\u6C34\u53CA\u666E\u901A\u7F51\u7EDC\u914D\u5957\u3002\u4E0D\u8BBE\u5BA2\u6237\u5C55\u793A\u3002":"12\u95F4\u72EC\u7ACB\u5BA2\u623F\uFF0C\u542B\u4E24\u95F4\u8F6C\u89D2\u5957\u623F\u4E0E\u4E00\u95F4\u65E0\u969C\u788D\u9700\u6C42\u5BA2\u623F\uFF1B\u8FDE\u7EED\u516C\u5171\u73AF\u5ECA\u3001\u6D01\u51C0\u5E03\u8349\u53CA\u4F7F\u7528\u540E\u5E03\u8349\u4F4D\u7F6E\u72EC\u7ACB\u3002\u827A\u672F\u54C1\u91C7\u7528\u975E\u53D1\u5149\u6750\u8D28\u3002",stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",i.area+"\u33A1"],[n===14?"\u56FA\u5B9A\u5DE5\u4F4D":"\u5BA2\u623F",n===14?"64\u5E2D":"12\u95F4"],["\u6807\u9AD8","+"+i.elevation.toFixed(2)+"m"]],note:"R8.0\u6837\u677F\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),a.LABELS[s.id]=i.labels.map(r=>e(r.cn,r.en,r.at))}for(let n of t.program){let i=a.VIEWS.find(s=>s.id==="a2f"+n.floor);i&&n.status==="PLANNED"&&(i.cn="A2 "+n.floor+"F "+n.name+" [\u89C4\u5212]",i.sub="\u7528\u9014\u89C4\u5212 \xB7 \u73B0\u6709\u5916\u58F3\u4E0E\u6838\u5FC3\u7B52\u4FDD\u7559",i.desc="\u672C\u8F6E\u4EC5\u89C4\u5212\u8BE5\u7528\u9014\uFF1B\u4E0D\u5C06\u5DF2\u6709\u5916\u58F3\u8868\u793A\u4E3A\u5B8C\u6210\u7684\u5BA4\u5185\u8BBE\u8BA1\u3002"+n.notes,i.stats=[["\u89C4\u5212\u6BDB\u9762\u79EF\uFF08\u5F85\u590D\u6838\uFF09",window.R7_DATA.plans.find(s=>s.floor===n.floor).area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5B8C\u6210\u72B6\u6001","\u89C4\u5212"],["\u7528\u9014",n.name]],i.note="\u672A\u6DF1\u5316\uFF1B\u540E\u7EED\u6309\u72EC\u7ACB\u5E73\u9762\u5206\u6279\u8BBE\u8BA1\u3002")}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(s=>s.id===n);i.sub="R8.0 \xB7 A2\u603B\u90E8\u4E0E\u9AD8\u7AEFhospitality / A1\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97",i.desc="A2\u4E3AfutureAI\u96C6\u56E2\u603B\u90E8\u53CA\u9AD8\u7AEF\u9152\u5E97\u9910\u996E\uFF1BA1\u4FDD\u7559\u5546\u52A1\u529E\u516C\u4E0E\u9152\u5E97\uFF0C15\u201416F\u4E3AfutureAI\u4E1A\u52A1\u5206\u90E8\u3002\u672C\u8F6E\u4EC5\u65B0\u589EA2 14F\u300126F\u6837\u677F\uFF0C\u5176\u4ED6\u5DF2\u5EFA\u697C\u5C42\u4FDD\u7559\uFF0C\u672A\u6DF1\u5316\u697C\u5C42\u660E\u786E\u4E3A\u89C4\u5212\u3002",i.note=t.permissions.unresolved.join("\uFF1B"),n==="whole"&&(i.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u672C\u671F\u6837\u677F\u9762\u79EF","1456 / 1279\u33A1"],["A2\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]]),n==="a2whole"&&(i.stats=[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u89C4\u5212\u6BDB\u9762\u79EF","42,276.69\u33A1\uFF08\u672A\u9010\u5C42\u590D\u6838\uFF09"],["\u672C\u671F\u6837\u677F","14F 1456\u33A1 / 26F 1279\u33A1"]])}for(let n of["rental15","rental16"]){let i=a.VIEWS.find(s=>s.id===n);i&&(i.cn=i.cn.replace("futureAI","futureAI\u4E1A\u52A1\u5206\u90E8"),i.sub+=" \xB7 A1\u4E1A\u52A1\u5206\u90E8\uFF0C\u539F\u8BBE\u8BA1\u4FDD\u7559")}}}function kr({api:a}){let e=window.R80_DATA;if(!e)return;let t=window.HAIXU_R75,n=document.querySelector("#r75Focus"),i=[{id:"r80research",view:"a2f14",at:[47.8,53,-9],eye:[50.5,54.3,-5.5],name:"R8 14F \u603B\u90E8\u7814\u53D1\u56E2\u961F"},{id:"r80project",view:"a2f14",at:[62,53,-15.5],eye:[65,54.2,-11.8],name:"R8 14F \u5185\u90E8\u4F1A\u8BAE"},{id:"r80room",view:"a2f26",at:[46.4,99.8,-4.3],eye:[46.8,100.3,-7.6],name:"R8 26F \u7CBE\u54C1\u5BA2\u623F"},{id:"r80suite",view:"a2f26",at:[46.5,99.15,-14.7],eye:[45.2,100.5,-17.4],name:"R8 26F \u8F6C\u89D2\u5957\u623F"}];t&&n&&(t.spaces.push(...i),i.forEach(o=>{let l=document.createElement("option");l.value=o.id,l.textContent=o.name,n.append(l)}));let s=()=>{if(!["a2f14","a2f26"].includes(a.state.view))return;let o=document.querySelector("#detail");o.href="/special/\u6D77\u5E8F_R8.0_A2\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F_\u4E13\u9879\u67E5\u770B\u5668.html",o.hidden=!1,o.style.display="",o.textContent="\u6253\u5F00R8.0\u603B\u90E8\u4E0E\u9152\u5E97\u6837\u677F\u4E13\u9879"};new MutationObserver(s).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let r=document.createElement("details");r.id="r80Permissions",r.innerHTML="<summary>R8 \u53CC\u5854\u5B9A\u4F4D\u4E0E\u4E94\u68AF\u6743\u9650</summary><p>A2\uFF1AfutureAI\u96C6\u56E2\u603B\u90E8\uFF0B\u9AD8\u7AEFhospitality<br>A1\uFF1A\u5546\u52A1\u529E\u516C\uFF0B\u5546\u52A1\u9152\u5E97\uFF1B15\u201416F\u4E1A\u52A1\u5206\u90E8</p><p>L1\u2013L3\uFF1A\u603B\u90E8\u5458\u5DE5\u4E0E\u53D7\u9080\u8BBF\u5BA2<br>L4\u2013L5\uFF1A\u9152\u5E97\u4F4F\u5BA2\u4E0E\u9910\u996E\u9884\u7EA6\u5BA2\u4EBA<br>\u95E8\u7981\u4E0D\u963B\u65AD\u758F\u6563\uFF1B\u8FD0\u529B\u3001\u6D88\u9632\u53CA\u8C03\u5EA6\u5F85\u4E13\u9879\u8BA1\u7B97\u3002</p><p>"+e.permissions.bridges.map(o=>o.floor+"F\uFF1A"+o.rule).join("<br>")+"</p>",document.querySelector("#viewDetails")?.append(r),window.HAIXU_R80={plans:e.plans,program:e.program,permissions:e.permissions,spaces:i},document.body.dataset.r80Ready="true"}function Vr({api:a,label:e}){let t=window.R79_DATA?.plans;if(!t)return;let n=t.find(o=>o.floor===1),i=t.find(o=>o.floor===2),s=a.VIEWS.find(o=>o.id==="a2f1"),r=a.VIEWS.find(o=>o.id==="a2f2");Object.assign(s,{cn:"A2 1F HAI YU A2\u793C\u5BBE\u4E0E\u516C\u5171\u5BA2\u5385",sub:"\u793C\u5BBE\u5C45\u4E2D\u5BF9\u9F50\u6807\u8BC6\u80CC\u666F\u5899 \xB7 \u745E\u5E7820\u5E2D\u4FDD\u7559",desc:"\u9152\u5E97\u793C\u5BBE\u53F0\u4E0EHAI YU A2\u5899\u4E2D\u7EBF\u5BF9\u9F50\uFF0C\u4FDD\u75591.74m\u5458\u5DE5\u5DE5\u4F5C\u7A7A\u95F4\u4E0E3.1m\u5357\u4FA7\u5230\u8FBE\u7A7A\u95F4\u3002\u4EC5\u8C03\u6574\u793C\u5BBE\u3001\u884C\u674E\u67DC\u548C\u6807\u8BC6\uFF0C\u745E\u5E78\u3001\u4F1A\u5BA2\u3001\u5171\u4EAB\u534F\u4F5C\u53CA\u539F\u6838\u5FC3\u7B52\u4E0D\u53D8\u3002",note:"R7.9\u5C40\u90E8\u5BA4\u5185\u6982\u5FF5\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),a.LABELS.a2f1=n.labels.map(o=>e(o.cn,o.en,o.at)),Object.assign(r,{cn:"A2 2F HAI YU TABLE \u7CBE\u81F4\u9910\u996E",en:"HAI YU TABLE / FINE DINING",sub:"64\u4E2A\u9910\u5EA7 \xB7 4\u95F48\u5E2D\u5305\u623F \xB7 241.2\u33A1\u53A8\u623F\u4E0E\u5904\u7406\u533A",desc:"\u4EE5\u65F6\u4EE4\u54C1\u9274\u4E0E\u5B89\u9759\u5546\u52A1\u9910\u996E\u4E3A\u65B9\u5411\uFF0C\u5B8C\u6574\u914D\u7F6E\u8FCE\u5BBE\u3001\u666F\u89C2\u6563\u5EA7\u3001\u79C1\u5BC6\u5305\u623F\u3001\u8336\u9152\u5BA2\u5385\u3001\u70ED\u53A8\u3001\u5206\u7C7B\u5904\u7406\u3001\u6D17\u6D88\u53CA\u5458\u5DE5\u914D\u5957\u3002\u4F7F\u7528\u539F\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u516C\u5171\u73AF\u5ECA\u3002",stats:[["\u6BDB\u9762\u79EF",i.area.toFixed(2)+"\u33A1"],["\u5B9E\u9645\u9910\u5EA7","64\u5E2D"],["\u72EC\u7ACB\u5305\u623F","4\u95F4 \xD7 8\u5E2D"]],legend:[["#d9d2c4","\u8FCE\u5BBE\u4E0E\u6563\u5EA7"],["#856a50","\u79C1\u5BC6\u5305\u623F\u4E0E\u8336\u9152"],["#abb2af","\u53A8\u623F\u4E0E\u670D\u52A1"]],note:"\u7CBE\u81F4\u9910\u996E\u8BBE\u8BA1\u65B9\u5411\uFF1B\u672A\u83B7\u7C73\u5176\u6797\u661F\u7EA7\u3002\u4E94\u90E8\u516C\u5171\u5BA2\u68AF\u4E0D\u662F\u5DF2\u786E\u8BA4\u7684\u540E\u52E4\u8FD0\u8F93\u65B9\u6848\uFF1B\u53A8\u623F\u673A\u7535\u3001\u98DF\u54C1\u7ECF\u8425\u3001\u758F\u6563\u53CA\u9694\u58F0\u5F85\u4E13\u9879\u6838\u67E5\u3002"}),a.LABELS.a2f2=i.labels.map(o=>e(o.cn,o.en,o.at));for(let o of["whole","a2whole","campus"]){let l=a.VIEWS.find(c=>c.id===o);l&&(l.sub="R7.9 \xB7 A2\u5C45\u4E2D\u793C\u5BBE\u4E0E\u4E8C\u5C42\u54C1\u9274\u9910\u5385",l.note="A1\u4E0E\u5176\u4ED6A2\u697C\u5C42\u4FDD\u7559\u3002\u9AD8\u7A7A\u8FDE\u63A5\u7ED3\u6784\u53CA\u4E13\u4E1A\u5DE5\u7A0B\u6761\u4EF6\u4ECD\u5F85\u590D\u6838\u3002")}}function Hr({api:a,select:e,apply:t}){let n=window.HAIXU_R75,i=document.querySelector("#r75Focus"),s=[{id:"r79concierge",view:"a2f1",at:[70.1,1.4,13],eye:[68,2.5,17.8],name:"HAI YU A2 \u5C45\u4E2D\u793C\u5BBE"},{id:"r79dining",view:"a2f2",at:[76.9,5.75,4],eye:[79.6,7.2,8],name:"2F \u666F\u89C2\u6563\u5EA7\u9910\u5385"},{id:"r79private",view:"a2f2",at:[49.65,5.9,-5.5],eye:[52.1,7,-3.8],name:"2F 8\u5E2D\u5305\u623F"},{id:"r79kitchen",view:"a2f2",at:[65,5.9,-15],eye:[70,8.2,-11],name:"2F \u70ED\u53A8\u4E0E\u88C5\u76D8"}];if(n&&i){n.spaces.push(...s);for(let o of s){let l=document.createElement("option");l.value=o.id,l.textContent=o.name,i.append(l)}}let r=()=>{if(!["a2f1","a2f2"].includes(a.state.view))return;let o=document.querySelector("#detail");o.href="/special/\u6D77\u5E8F_R7.9_A2\u793C\u5BBE\u4E0E\u54C1\u9274\u9910\u5385_\u4E13\u9879\u67E5\u770B\u5668.html",o.hidden=!1,o.style.display="",o.textContent="\u6253\u5F00R7.9\u793C\u5BBE\u4E0E\u9910\u5385\u4E13\u9879"};new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R79={plans:window.R79_DATA.plans,spaces:s},document.body.dataset.r79Ready="true"}var mi,_n;function Gr(a){if(!mi){let e=document.createElement("canvas");e.width=768,e.height=448;let t=e.getContext("2d");t.fillStyle="#101f2c",t.fillRect(0,0,768,448),t.fillStyle="#bddce6",t.font="24px sans-serif",t.fillText("AI WORKSPACE / CONCEPT UI",28,40),t.fillStyle="#263c4a",t.fillRect(24,62,440,342),t.fillRect(484,62,260,342),t.font="17px monospace",t.fillStyle="#8faebc",["# internal research environment","model = pipeline(config)","dataset.validate()","run.evaluate(batch)","metrics.compare(baseline)","deploy.review_required()"].forEach((i,s)=>t.fillText(i,40,105+s*42)),t.strokeStyle="#82cfcb",t.lineWidth=3,t.beginPath();for(let i=0;i<12;i++){let s=506+i*19,r=255-Math.log(i+1)*58;i===0?t.moveTo(s,r):t.lineTo(s,r)}t.stroke(),t.fillStyle="#cadbe4",t.fillText("EVALUATION",506,106),t.fillText("ILLUSTRATIVE DATA",506,355);let n=new yt(e);n.colorSpace=_e,mi=new Ge({map:n,roughness:.45,emissive:"#527985",emissiveMap:n,emissiveIntensity:.18}),_n=new Ge({color:"#223642",roughness:.5})}a.traverse(e=>{if(!(!e.isMesh||!/^(?:Display|Secondary_AI_development_display)(?:_|$)/.test(e.name))){if(e.geometry.groups.length!==6){let t=e.geometry.clone();t.clearGroups();for(let n=0;n<6;n++)t.addGroup(n*6,6,n);e.geometry=t}e.material=[_n,_n,_n,_n,mi,mi]}})}function Wr({api:a,label:e}){for(let n of new Set(Object.values(a.models)))n.traverse(i=>{if(!(!i.userData.r78Fitout||i.userData.r78LightAdded)){i.userData.r78LightAdded=!0,Gr(i);for(let[s,r]of[[50,0],[80,0],[64,-14.6]]){let o=new fn("#eaf3ff",12,14,2);o.position.set(s,2.8,r),o.userData.category="lighting",i.add(o)}}});for(let n of window.R78_DATA?.plans||[]){let i=a.VIEWS.find(s=>s.id==="a2f"+n.floor);Object.assign(i,{cn:"A2 "+n.floor+"F "+(n.floor===11?"AI\u7814\u53D1\u4E0E\u5E73\u53F0\u5DE5\u7A0B":n.floor===12?"\u7B97\u6CD5\u4E0E\u4EA7\u54C1\u534F\u4F5C":"\u603B\u90E8\u7BA1\u7406\u4E0E\u6218\u7565\u529E\u516C"),en:"AI COMPANY HEADQUARTERS",sub:"\u8FDE\u7EED\u5206\u533A / \u5171\u4EAB\u9694\u5899 \xB7 "+n.fixedWorkstations+"\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u672A\u6765\u79D1\u6280\u4E3B\u4E49",desc:"\u73CD\u73E0\u767D\u77FF\u7269\u53F0\u9762\u3001\u94F6\u8272\u91D1\u5C5E\u3001\u70DF\u84DD\u73BB\u7483\u3001\u5438\u58F0\u7070\u4E0E\u6D45\u6728\u6750\u3002\u4E09\u5C42\u7EDF\u4E00\u4F01\u4E1A\u603B\u90E8\uFF0C\u65E0\u5BA2\u6237\u5C55\u793A\u533A\uFF1B\u623F\u95F4\u8FDE\u7EED\u8986\u76D6\u771F\u5B9E\u697C\u9762\uFF0C\u8FB9\u89D2\u8865\u5165\u6253\u5370\u50A8\u85CF\u548C\u5185\u90E8\u534F\u4F5C\uFF0C\u516C\u5171\u6838\u5FC3\u7B52\u3001\u536B\u751F\u95F4\u4E0E\u73AF\u5ECA\u4FDD\u7559\u3002",stats:[["\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],["\u56FA\u5B9A\u5DE5\u4F4D",n.fixedWorkstations+"\u5E2D"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],legend:[["#406b76","AI\u7814\u53D1 / \u603B\u90E8\u529E\u516C"],["#aebbc2","\u672A\u6765\u79D1\u6280\u91D1\u5C5E\u7EC6\u8282"],["#edf0ef","\u4F1A\u8BAE / \u534F\u4F5C"]],note:"\u5DE5\u4F4D\u6570\u91CF\u4E3A\u8212\u9002\u6392\u5E03\u5047\u8BBE\u3002\u4E34\u65F6\u534F\u4F5C\u4E0E\u4F1A\u8BAE\u5E2D\u4E0D\u8BA1\u5165\u56FA\u5B9A\u7F16\u5236\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),a.LABELS[i.id]=n.labels.map(s=>e(s.cn,s.en,s.at))}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(s=>s.id===n);i.sub="R7.8 \xB7 A2 11\u201413F AI\u79D1\u6280\u516C\u53F8\u603B\u90E8",i.desc+=" A2 11\u201413F\u65B0\u589E\u672A\u6765\u79D1\u6280\u98CE\u683C\u7814\u53D1\u3001\u534F\u4F5C\u4E0E\u7BA1\u7406\u529E\u516C\uFF0C\u6CA1\u6709\u5BA2\u6237\u5C55\u793A\u533A\u3002"}let t=a.VIEWS.find(n=>n.id==="link13");t.sub="A1\u603B\u90E8\u5C42\u4FDD\u7559 \xB7 A2 AI\u516C\u53F8\u603B\u90E8 \xB7 2.4m\u516C\u5171\u8FDE\u63A5",a.LABELS.link13=(a.LABELS.link13||[]).filter(n=>n.at.x<46).concat(a.LABELS.a2f13)}function Xr({api:a,select:e,apply:t}){let n=[{id:"ai11",view:"a2f11",at:[77,40.9,0],eye:[79.7,42.1,4.2],name:"11F AI\u7814\u53D1\u5DE5\u4F4D / AI ENGINEERING"},{id:"ai12",view:"a2f12",at:[64,44.8,-14.6],eye:[68.5,46,-12.8],name:"12F \u5185\u90E8\u9879\u76EE\u534F\u4F5C / INTERNAL SPRINT"},{id:"ai13",view:"a2f13",at:[64,48.8,-14.6],eye:[68,49.9,-12.8],name:"13F \u7BA1\u7406\u8463\u4E8B\u4F1A\u8BAE / BOARDROOM"},{id:"ai13bridge",view:"a2f13",at:[51,48.7,4],eye:[54.8,49.8,6.5],name:"13F \u53CC\u5854\u8FDE\u63A5\u5230\u8FBE / TWIN ARRIVAL"}],i=window.HAIXU_R75;i.spaces.push(...n);let s=document.querySelector("#r75Focus");for(let o of n){let l=document.createElement("option");l.value=o.id,l.textContent=o.name,s.append(l)}for(let o of[11,12,13]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r78-a2-"+o+"f-plan.svg",l.target="_blank",l.textContent="A2 "+o+"F \u603B\u90E8\u5E73\u9762 / HQ PLAN",document.querySelector("#r75-space-focus").append(l)}let r=()=>{if(!["a2f11","a2f12","a2f13","link13"].includes(a.state.view))return;let o=document.querySelector("#detail");o.href="/special/\u6D77\u5E8F_R7.8_A2\u603B\u90E8\u8FDE\u7EED\u7A7A\u95F4\u4F18\u5316_\u4E13\u9879\u67E5\u770B\u5668.html",o.hidden=!1,o.style.display="",o.textContent="\u6253\u5F00AI\u603B\u90E8\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(r).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R78={focus:i.focus,spaces:n,plans:window.R78_DATA.plans},document.body.dataset.r78Ready="true"}function qr({api:a,label:e}){let t=window.R76_DATA?.plan;if(!t)return;let n=a.VIEWS.find(i=>i.id==="a2f1");Object.assign(n,{cn:"A2 1F \u516C\u5171\u534F\u4F5C\u4E0E\u57CE\u5E02\u5BA2\u5385",en:"A2 PUBLIC COMMONS / CITY LOUNGE",sub:"\u745E\u5E7820\u5E2D \xB7 \u534F\u4F5C14\u5E2D \xB7 \u9605\u8BFB14\u5E2D \xB7 \u4E24\u95F4\u9884\u7EA6\u4F1A\u5BA2",desc:"\u5728\u539F\u9996\u5C42\u5185\u8865\u9F50\u5F00\u653E\u534F\u4F5C\u3001\u9605\u8BFB\u5BA2\u5385\u30016\u5E2D\u9884\u7EA6\u4F1A\u8BAE\u3001\u9152\u5E97\u793C\u5BBE\u3001\u5305\u88F9\u4EA4\u63A5\u3001\u5458\u5DE5\u53CA\u4FDD\u6D01\u50A8\u7269\u3001\u827A\u672F\u5C55\u793A\u3002\u5357\u5317\u5165\u53E3\u548C5\u68AF\u5019\u5385\u4FDD\u6301\u901A\u7545\uFF1B\u745E\u5E7820\u5E2D\u4E0E\u539F8\u5E2D\u4F1A\u5BA2\u5385\u4FDD\u7559\u3002",stats:[["\u9996\u5C42\u6BDB\u9762\u79EF","1514.24\u33A1"],["\u8865\u5145\u529F\u80FD\u5206\u533A",t.addedFunctionalArea.toFixed(2)+"\u33A1"],["\u516C\u5171\u73AF\u5ECA\u4E0E\u5916\u4FA7\u4EA4\u901A",t.zones.filter(i=>["RING","PUBLIC"].includes(i.id)).reduce((i,s)=>i+s.area,0).toFixed(2)+"\u33A1"]],legend:[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u5BA2"],["#95765a","\u793C\u5BBE\u4E0E\u540E\u52E4\u670D\u52A1"]],note:"R7.6\u4EC5\u4FEE\u6539A2 1F\u5BA4\u5185\u3002\u5DE5\u4F4D\u4E3A\u4E34\u65F6\u534F\u4F5C\u5EA7\uFF0C\u4E0D\u4EE3\u8868\u4F01\u4E1A\u7F16\u5236\uFF1B\u5404\u7C7B\u5EA7\u4F4D\u4E0D\u53EF\u76F8\u52A0\u4F5C\u4E3A\u6838\u5B9A\u63A5\u5F85\u4EBA\u6570\u3002\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u548C\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002"}),a.LABELS[n.id]=t.labels.map(i=>e(i.cn,i.en,i.at));for(let i of["whole","a2whole"]){let s=a.VIEWS.find(r=>r.id===i);s.sub="R7.6 \xB7 A2\u9996\u5C42\u516C\u5171\u534F\u4F5C / \u57CE\u5E02\u5BA2\u5385",s.desc="A2\u9996\u5C42\u5229\u7528\u539F\u7A7A\u4F59\u533A\u57DF\u589E\u52A0\u534F\u4F5C\u3001\u9605\u8BFB\u3001\u9884\u7EA6\u4F1A\u8BAE\u3001\u8BBF\u5BA2\u670D\u52A1\u548C\u540E\u52E4\u50A8\u7269\uFF1B\u745E\u5E78\u53CA\u5357\u5317\u95E8\u4FDD\u7559\u3002A1\u3001\u5176\u4ED6\u697C\u5C42\u3001\u53CC\u5854\u8FDE\u63A5\u548C\u5730\u4E0B\u505C\u8F66\u573A\u7EF4\u6301\u539F\u6A21\u578B\u3002"}a.VIEWS.find(i=>i.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u6D3B\u529B\u516C\u5171\u9996\u5C42 \xB7 \u5171\u4EAB\u666F\u89C2"}function Yr({api:a,select:e,apply:t}){let n=window.HAIXU_R75;if(!n)return;let i=document.querySelector("#r75Focus"),s=[{id:"commons",view:"a2f1",at:[50.4,1,-4.6],eye:[52.8,2.2,-6.8],name:"14\u5E2D\u5F00\u653E\u534F\u4F5C / BUSINESS COMMONS"},{id:"reading",view:"a2f1",at:[54,1.1,15],eye:[59.3,2.6,11.4],name:"\u9605\u8BFB\u4E0E\u57CE\u5E02\u5BA2\u5385 / READING LOUNGE"},{id:"meeting2",view:"a2f1",at:[57.3,1.15,-15.7],eye:[59.2,2.35,-13.35],name:"6\u5E2D\u9884\u7EA6\u4F1A\u8BAE / BOOKABLE MEETING"},{id:"services",view:"a2f1",at:[69.6,1,-15.4],eye:[71.15,2.1,-13.4],name:"\u8BBF\u5BA2\u4E0E\u5305\u88F9\u4EA4\u63A5 / VISITOR SERVICES"},{id:"gallery",view:"a2f1",at:[80.5,1.2,16.6],eye:[78,2.5,14.5],name:"\u827A\u672F\u4E0E\u521B\u65B0\u5C55\u793A / ART GALLERY"}];n.spaces.push(...s);for(let c of s){let h=document.createElement("option");h.value=c.id,h.textContent=c.name,i.append(h)}let r=document.querySelector("#r75-space-focus");r.querySelector("h3").textContent="\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS",r.querySelector("p").textContent="\u516C\u5171\u9996\u5C42\u4E0E\u9152\u5E97\u7A7A\u95F4\u5747\u53EF\u72EC\u7ACB\u67E5\u770B\uFF1B\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002";let o=r.querySelector('a[href="/drawings/r75-a2-1f-plan.svg"]');o&&(o.href="/drawings/r76-a2-1f-plan.svg");let l=()=>{if(a.state.view!=="a2f1")return;let c=document.querySelector("#detail");c.href="/special/\u6D77\u5E8F_R7.6_A2\u9996\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",c.hidden=!1,c.style.display="",c.textContent="\u6253\u5F00R7.6\u9996\u5C42\u4E13\u9879\u67E5\u770B\u5668"};new MutationObserver(l).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R76={focus:n.focus,spaces:s,plan:window.R76_DATA.plan},document.body.dataset.r76Ready="true"}function Zr({api:a,label:e}){let t=window.R75_DATA;if(t){for(let n of t.plans){let i=a.VIEWS.find(s=>s.id==="a2f"+n.floor);Object.assign(i,{cn:n.floor===1?"A2 1F \u745E\u5E78\u6982\u5FF5\u5E97\u4E0E\u5171\u4EAB\u5927\u5802":n.floor===23?"A2 23F \u9759\u6F9C\u5178\u85CF\u5957\u623F":"A2 24F \u9759\u6F9C\u9AD8\u7EA7\u4F1A\u6240",en:n.floor===1?"LUCKIN CONCEPT / SHARED ARRIVAL":n.floor===23?"STILLWAVE SIGNATURE SUITES":"STILLWAVE PRIVATE HOTEL CLUB",sub:n.floor===1?"20\u5E2D\u5496\u5561\u5E97 \xB7 8\u5E2D\u4F1A\u5BA2\u5385 \xB7 A1\u540C\u6B3E\u5357\u5317\u95E8":n.floor===23?"6\u95F4110\u2014160\u33A1\u5B8C\u6574\u5957\u623F \xB7 \u516C\u5171\u73AF\u5ECA\u4FDD\u7559":"\u827A\u672F\u85CF\u4E66 \xB7 \u79C1\u5BB4\u54C1\u9274 \xB7 \u72EC\u7ACB\u4F1A\u5BA2 \xB7 \u4F1A\u5458\u9152\u5ECA",desc:n.floor===1?"\u84DD\u767D\u4E0E\u81EA\u7136\u6728\u6750\u7684\u745E\u5E78\u6982\u5FF5\u5E97\uFF0C\u70B9\u5355\u3001\u5236\u4F5C\u3001\u53D6\u9910\u3001\u5802\u98DF\u53CA\u540E\u573A\u5206\u522B\u7EC4\u7EC7\u3002\u72EC\u7ACB\u4F1A\u5BA2\u5385\u4F4D\u4E8E\u897F\u5317\uFF0C\u5357\u5317\u95E8\u590D\u7528A1\u77F3\u6750\u95E8\u6846\u3001\u73BB\u7483\u95E8\u5385\u4E0E\u96E8\u68DA\u3002":n.floor===23?"\u516D\u95F4\u5957\u623F\u5B8C\u6574\u5212\u5206\u5367\u5BA4\u3001\u8D77\u5C45\u3001\u8863\u67DC\u3001\u53CC\u76C6\u6D74\u5BA4\u3001\u6D74\u7F38\u548C\u6DCB\u6D74\uFF1B\u4F7F\u7528\u5916\u56F4\u4F59\u91CF\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u548C\u827A\u672F\u8FDE\u63A5\u63A5\u53E3\u3002":"\u6CBF\u5E55\u5899\u5E03\u7F6E\u85CF\u4E66\u827A\u672F\u5385\u300112\u5E2D\u79C1\u5BB4\u3001\u4E24\u95F4\u72EC\u7ACB\u4F1A\u5BA2\u5385\u3001\u4F1A\u5458\u4F11\u606F\u9152\u5ECA\u4E0E\u827A\u672F\u5427\u53F0\uFF1B\u5907\u9910\u3001\u5E03\u8349\u4E0E\u6838\u5FC3\u7B52\u536B\u751F\u95F4\u5206\u5F00\u7EC4\u7EC7\u3002",legend:n.floor===1?[["#153a75","\u745E\u5E78\u6982\u5FF5\u5E97"],["#c6bdaa","\u4F1A\u5BA2\u4E0E\u5171\u4EAB\u5927\u5802"]]:n.floor===23?[["#c6bdaa","\u5178\u85CF\u5957\u623F"],["#b8b4aa","\u5957\u5185\u6E7F\u533A"]]:[["#95765a","\u79C1\u5BB4\u4E0E\u827A\u672F\u54C1\u996E"],["#c6bdaa","\u4F1A\u5458\u4F11\u606F\u4E0E\u4F1A\u5BA2"]],stats:[["\u5B9E\u9645\u6BDB\u9762\u79EF",n.area.toFixed(2)+"\u33A1"],n.floor===1?["\u5496\u5561 / \u4F1A\u5BA2","20\u5E2D / 8\u5E2D"]:n.floor===23?["\u5B8C\u6574\u5957\u623F","6\u95F4"]:["\u79C1\u5BB4 / \u4F1A\u5BA2","12\u5E2D / 2\u95F4"],["\u6807\u9AD8","+"+n.elevation.toFixed(2)+"m"]],note:"R7.5\u6982\u5FF5\u8BBE\u8BA1\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u5B66\u3001\u65E0\u969C\u788D\u53CA\u54C1\u724C\u7ECF\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),a.LABELS[i.id]=n.labels.map(s=>e(s.cn,s.en,s.at))}for(let n of[23,24]){let i=a.VIEWS.find(s=>s.id==="link"+n);i.cn=n===23?"23F \u53CC\u5854\u827A\u672F\u5ECA\u4E0E\u5178\u85CF\u5957\u623F":"24F \u53CC\u5854\u5496\u5561\u5ECA\u4E0E\u9AD8\u7EA7\u4F1A\u6240",i.sub=n===23?"A1\u9152\u5E97\u4FDD\u7559 \xB7 A2\u516D\u95F4\u5178\u85CF\u5957\u623F":"A1\u9152\u5E97\u4FDD\u7559 \xB7 \u8FDE\u63A5\u5496\u5561\u5427 \xB7 A2\u9AD8\u7EA7\u4F1A\u6240",i.desc+=" A2\u672C\u5C42\u91C7\u7528R7.5\u72EC\u7ACB\u8BBE\u8BA1\u3002",a.LABELS[i.id]=a.LABELS[i.id].filter(s=>s.at.x<46).concat(a.LABELS["a2f"+n])}for(let n of["whole","a2whole"]){let i=a.VIEWS.find(s=>s.id===n);i.sub="R7.5 \xB7 A2\u745E\u5E78\u6982\u5FF5\u5E97 / \u5178\u85CF\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",i.desc="A2\u9996\u5C4220\u5E2D\u745E\u5E78\u6982\u5FF5\u5E97\u3001\u5171\u4EAB\u4F1A\u5BA2\u5385\u548CA1\u540C\u6B3E\u5357\u5317\u95E8\uFF1B23F\u516D\u95F4\u5178\u85CF\u5957\u623F\uFF0C24F\u9AD8\u7EA7\u9152\u5E97\u4F1A\u6240\u3002A1\u3001A2\u5176\u4ED6\u697C\u5C42\u3001\u827A\u672F\u8FDE\u63A5\u5ECA\u548C204\u4F4D\u5730\u4E0B\u505C\u8F66\u573A\u4FDD\u7559\u3002",i.note="\u5C40\u90E8\u6982\u5FF5\u51E0\u4F55\u5DF2\u68C0\u67E5\uFF1B\u9152\u5E97\u8BC4\u7EA7\u3001\u5DE5\u7A0B\u6761\u4EF6\u53CA\u8FD0\u8425\u8BB8\u53EF\u4ECD\u5F85\u4E13\u4E1A\u786E\u8BA4\u3002"}a.VIEWS.find(n=>n.id==="campus").sub="A1\u9996\u5C42\u4FDD\u7559 \xB7 A2\u745E\u5E78\u4E0E\u5357\u5317\u5165\u53E3 \xB7 \u516C\u5171\u666F\u89C2"}}function $r({api:a,select:e,apply:t}){let n=document.createElement("div");n.id="r75-space-focus",n.innerHTML='<h3>R7.5 \u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="r75Focus"><option value="">\u9009\u62E9\u745E\u5E78\u3001\u5957\u623F\u6216\u4F1A\u6240\u2026</option></select><p style="font-size:10px">\u5957\u623F\u6BDB\u9762\u79EF\u5305\u542B\u5899\u4F53\u4E0E\u67F1\u4F4D\uFF1B\u8BC4\u7EA7\u548C\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002</p>';let i=[{id:"luckin",view:"a2f1",at:[79.6,1.55,-7.3],eye:[78.8,2.25,.2],name:"\u745E\u5E78\u5236\u4F5C\u5427\u53F0 / LUCKIN BAR"},{id:"meeting",view:"a2f1",at:[50,-0,-12],eye:[52,3.6,-8.5],name:"\u9996\u5C42\u4F1A\u5BA2\u5385 / MEETING LOUNGE"},...window.R75_DATA.plans.find(o=>o.floor===23).rooms.map(o=>({id:o.id,view:"a2f23",at:[o.bed[0],87.9,o.bed[1]],eye:[o.bed[0]+.6,88.7,o.bed[1]+(o.bed[2]===0?3.1:-Math.min(3.1,o.bed[1]-10.5))],name:o.id+" "+o.name+" / "+o.area+"\u33A1"})),{id:"club",view:"a2f24",at:[73,91.95,14.2],eye:[67.4,92.9,10.9],name:"\u4F1A\u6240\u827A\u672F\u5427\u53F0 / CLUB ART BAR"},{id:"dining",view:"a2f24",at:[72,91.8,-13.7],eye:[68,94.2,-9],name:"12\u5E2D\u79C1\u5BB4 / PRIVATE DINING"},{id:"library",view:"a2f24",at:[53,91.8,-14],eye:[58,94.1,-9],name:"\u827A\u672F\u85CF\u4E66\u5385 / ART LIBRARY"}],s=n.querySelector("select");for(let o of i){let l=document.createElement("option");l.value=o.id,l.textContent=o.name,s.append(l)}let r=o=>{let l=i.find(c=>c.id===o);l&&(e(l.view),a.state.ceiling=!1,a.state.lighting=!0,t(),requestAnimationFrame(()=>{a.camera.fov=65,a.camera.near=.05,a.camera.far=800,a.camera.updateProjectionMatrix(),a.controls.minDistance=.35,a.controls.target.set(...l.at),a.camera.position.set(...l.eye),a.camera.lookAt(a.controls.target),a.controls.update(),document.body.dataset.r75Focus=o}))};s.onchange=()=>r(s.value);for(let o of[1,23,24]){let l=document.createElement("a");l.className="primary",l.href="/drawings/r75-a2-"+o+"f-plan.svg",l.target="_blank",l.textContent="A2 "+o+"F \u771F\u5B9E\u6BD4\u4F8B\u5E73\u9762 / PLAN",n.append(l)}document.querySelector("#viewControls").append(n),new MutationObserver(()=>{let o=a.state.view;if(["a2f1","a2f23","a2f24","link23","link24"].includes(o)){let l=document.querySelector("#detail");l.href="/special/\u6D77\u5E8F_R7.5_A2\u4E09\u5C42_\u4E13\u9879\u67E5\u770B\u5668.html",l.hidden=!1,l.style.display="",l.textContent="\u6253\u5F00R7.5\u4E09\u5C42\u4E13\u9879\u67E5\u770B\u5668"}}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),window.HAIXU_R75={focus:r,spaces:i},document.body.dataset.r75Ready="true"}function Jr({api:a,label:e}){let t=window.R72_DATA;if(!t)return;if(t.lobby){let s=t.lobby,r=a.VIEWS.find(o=>o.id==="a2f1");r.cn="A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385",r.en="MINIMAL FUTURIST LOBBY",r.sub="\u6D41\u7EBF\u793C\u5BBE \xB7 \u6F6E\u6C50\u96D5\u5851 \xB7 \u516C\u5171\u4F11\u606F",r.desc="\u6D45\u8272\u77FF\u7269\u9970\u9762\u3001\u73E0\u5149\u91D1\u5C5E\u548C\u67D4\u548C\u7EBF\u6027\u7167\u660E\u3002\u5357\u5165\u53E3\u7ECF\u4E1C\u4FA7\u516C\u5171\u73AF\u5ECA\u8FDE\u63A5\u4E94\u68AF\u5019\u68AF\u5385\uFF0C\u793C\u5BBE\u53CA\u4F11\u606F\u5BB6\u5177\u907F\u5F00\u901A\u9053\u3002",r.stats=[["A2\u5B9E\u9645\u9996\u5C42\u9762\u79EF",s.area.toFixed(2)+"\u33A1"],["\u516C\u5171\u4F11\u606F",s.seatCount+"\u5E2D"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"]],r.note="A1\u9996\u5C42\u5546\u4E1A\u4E0E\u5927\u5802\u4FDD\u7559\uFF1BA2\u6269\u5927\u5EFA\u7B51\u5916\u6846\uFF0C\u6838\u5FC3\u7B52\u6574\u4F53\u4E1C\u79FB2m\uFF1B\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u6301\u3002\u673A\u7535\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u96D5\u5851\u56FA\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",a.LABELS.a2f1=s.labels.map(o=>e(o.cn,o.en,o.at))}for(let s of t.plans){let r=a.VIEWS.find(o=>o.id==="a2f"+s.floor);r.cn="A2 "+s.floor+"F "+(s.floor===22?"\u9759\u6F9C\u7CBE\u54C1\u9152\u5E97":"\u9759\u6F9C\u5178\u85CF\u9876\u7EA7\u5957\u623F"),r.en=s.floor===22?"STILLWAVE / PREMIER GUEST ROOMS":"STILLWAVE / SIGNATURE SUITES",r.sub="A2 "+s.floor+"F \xB7 "+s.rooms.length+"\u95F4 \xB7 \u4E0EA1\u9152\u5E97\u8FDE\u63A5",r.desc=s.floor===22?"\u5EF6\u7EEDA1\u9759\u6F9C\u7684\u6D77\u7EFF\u3001\u6696\u7070\u3001\u6728\u9970\u9762\u4E0E\u827A\u672F\u9648\u8BBE\uFF1B\u5BA2\u623F\u6CBF\u5E55\u5899\uFF0C\u4FDD\u7559\u516C\u5171\u73AF\u5ECA\u3002":"\u56DB\u95F4\u8F83\u5927\u7684\u5178\u85CF\u5957\u623F\uFF0C\u72EC\u7ACB\u8D77\u5C45\u3001\u77F3\u6750\u6D74\u5BA4\u3001\u827A\u672F\u9648\u8BBE\u548C2700K\u6696\u5149\uFF1B\u5EF6\u7EED\u9759\u6F9C\u5B89\u9759\u514B\u5236\u7684\u98CE\u683C\u3002",r.stats=[["\u5BA2\u623F / \u5957\u623F",s.rooms.length+"\u95F4"],["A2\u5B9E\u9645\u6BDB\u9762\u79EF",s.area+"\u33A1"],["\u6807\u9AD8","+"+s.elevation.toFixed(2)+"m"]],r.note="\u4E94\u68AF\u53CA\u53CC\u697C\u68AF\u4FDD\u7559\uFF0C\u5916\u56F4\u652F\u627F\u53CA\u5E55\u5899\u6309\u6269\u5BB9\u8F6E\u5ED3\u91CD\u65B0\u7EC4\u7EC7\u3002\u9152\u5E97\u8BC4\u7EA7\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u6E7F\u533A\u673A\u7535\u4E0E\u670D\u52A1\u8FD0\u8425\u987B\u4E13\u4E1A\u590D\u6838\u3002",a.LABELS[r.id]=s.labels.map(o=>e(o.cn,o.en,o.at))}for(let s of t.bridges){let r=a.VIEWS.find(o=>o.id==="link"+s.floor);r.cn=s.floor+"F "+(s.floor===24?"\u53CC\u5854\u9152\u5E97\u5496\u5561\u5427":s.floor===23?"\u53CC\u5854\u5178\u85CF\u89C2\u666F\u5ECA":"\u53CC\u5854\u827A\u672F\u89C2\u666F\u5ECA"),r.en=s.floor===24?"HOTEL CAFE / CONNECTED FLOOR":"ART GALLERY / CONNECTED FLOOR",r.sub="A1 + \u8FDE\u5ECA + A2 \xB7 2.4m\u8D2F\u901A\u901A\u9053",r.desc=s.floor===24?"\u9152\u5E97\u5496\u5561\u5236\u4F5C\u3001\u70B9\u5355\u4E0E\u53D6\u9910\u4F4D\u4E8E\u5317\u4FA7\uFF1B\u4E24\u4FA7\u4FDD\u7559\u516C\u5171\u89C2\u666F\u5EA7\u4F4D\uFF0C\u6392\u961F\u533A\u72EC\u7ACB\u4E8E\u4E2D\u592E\u901A\u9053\u3002":"\u89C2\u666F\u73BB\u7483\u3001\u539F\u521B\u6F6E\u6C50\u827A\u672F\u88C5\u7F6E\u4E0E\u6C99\u53D1\u4F11\u606F\u533A\u5206\u5E03\u4E24\u4FA7\u3002\u4E2D\u592E\u901A\u9053\u8FDE\u63A5\u4E24\u5854\u9152\u5E97\u516C\u5171\u73AF\u5ECA\u3002",r.stats=[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u4F11\u606F\u5EA7\u4F4D",s.seats+"\u5E2D\uFF08\u6982\u5FF5\uFF09"],["\u8FDE\u7EED\u901A\u9053","2.4m"]],r.note="\u4FDD\u7559\u539F\u8FDE\u63A5\u697C\u677F\u548C\u63A5\u53E3\uFF1B30m\u8DE8\u5EA6\u652F\u627F\u3001\u9644\u52A0\u8377\u8F7D\u3001\u53D8\u5F62\u7F1D\u3001\u6D88\u9632\u548C\u673A\u7535\u4ECD\u672A\u4E13\u9879\u9A8C\u8BC1\u3002",a.LABELS[r.id]=a.LABELS[r.id].slice(0,3).concat(s.labels.map(o=>e(o.cn,o.en,o.at)));for(let o of t.plans)o.floor===s.floor&&a.LABELS[r.id].push(...o.labels.map(l=>e(l.cn,l.en,l.at)))}let n=a.VIEWS.find(s=>s.id==="whole");n.sub="A1\u4FDD\u7559 \xB7 A2 22F\u9152\u5E97 / 23F\u5178\u85CF\u5957\u623F \xB7 \u827A\u672F\u8FDE\u5ECA\u53CA\u9152\u5E97\u5496\u5561\u5427",n.desc="A2 22F\u65B0\u589E7\u95F4\u5BA2\u623F\u300123F\u65B0\u589E4\u95F4\u9876\u7EA7\u5957\u623F\uFF1B22\u201423F\u8FDE\u63A5\u827A\u672F\u4F11\u606F\u533A\u300124F\u9152\u5E97\u5496\u5561\u5427\u3002A2\u9996\u5C42\u65B0\u589E\u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385\uFF1BA1\u539F\u6709\u7A7A\u95F4\u53CA\u9996\u5C42\u666F\u89C2\u4FDD\u7559\u3002",n.note="R7.3 A2\u6269\u5BB9\u6982\u5FF5\u7248\u672C\uFF1B\u7ED3\u6784\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u65E0\u969C\u788D\u4E0E\u8FD0\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002",n.sub="A1\u4FDD\u7559 \xB7 A2\u6BCF\u5C421279\u20141514\u33A1 \xB7 120m / 30F",n.stats=[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"],["\u7535\u68AF / \u697C\u68AF","A2 5\u90E8 / 2\u5904"]];let i=a.VIEWS.find(s=>s.id==="a2whole");i.sub="120m / 30F \xB7 22F\u9152\u5E97 / 23F\u5957\u623F",i.desc="\u9996\u5C42\u672A\u6765\u4E3B\u4E49\u5927\u5385\u300122F\u7CBE\u54C1\u9152\u5E97\u4E0E23F\u5178\u85CF\u5957\u623F\u5DF2\u6DF1\u5316\uFF0C\u5176\u4ED6A2\u697C\u5C42\u5BA4\u5185\u4ECD\u672A\u8BBE\u8BA1\u3002"}function Kr({api:a,select:e}){let t=window.R72_DATA;if(!t)return;let n=document.createElement("div");n.id="hotelR72Focus",n.innerHTML='<h3>\u7A7A\u95F4\u8FD1\u770B / SPACE FOCUS</h3><select id="hotelRoomFocus"><option value="">\u9009\u62E9\u5BA2\u623F\u6216\u516C\u5171\u7A7A\u95F4\u2026</option></select><p style="font-size:10px">\u623F\u95F4\u9762\u79EF\u4E3A\u6982\u5FF5\u6BDB\u9762\u79EF\uFF1B\u8BC4\u7EA7\u4E0E\u5DE5\u7A0B\u6761\u4EF6\u5F85\u4E13\u4E1A\u590D\u6838\u3002</p>';let i=n.querySelector("select"),s=[],r=a.camera.fov;for(let o of t.plans.filter(l=>l.floor!==23))for(let l of o.rooms){let c=l.entry,h=[l.bed[0],o.elevation+.9,l.bed[1]];s.push({id:l.id,view:"a2f"+o.floor,at:h,eye:[(c[0][0]+c[1][0])/2-2.4,o.elevation+3.5,(c[0][1]+c[1][1])/2+3.4],label:l.id+" \xB7 "+l.area.toFixed(1)+"\u33A1 \xB7 "+l.type})}t.lobby&&t.version!=="R7.5"&&s.push({id:"lobby1",view:"a2f1",at:[74,1.3,14],eye:[74,3.8,23],fov:68,label:"A2 1F \u6781\u7B80\u672A\u6765\u4E3B\u4E49\u5927\u5385 / LOBBY"}),s.push({id:"gallery22",view:"link22",at:[29,84,-7],eye:[23,87,-2],label:"22F \u827A\u672F\u89C2\u666F\u4F11\u606F\u5ECA / ART GALLERY"},{id:"gallery23",view:"link23",at:[31,88,-7],eye:[24,91,-2],label:"23F \u5178\u85CF\u827A\u672F\u4F11\u606F\u5ECA / SIGNATURE GALLERY"},{id:"cafe24",view:"link24",at:[22,91.8,-7.5],eye:[28,94.5,-3],label:"24F \u9152\u5E97\u5496\u5561\u5427 / HOTEL CAFE"});for(let o of s){let l=document.createElement("option");l.value=o.id,l.textContent=o.label,i.append(l)}i.onchange=()=>{let o=s.find(l=>l.id===i.value);o&&(e(o.view),requestAnimationFrame(()=>{a.state.view===o.view&&(a.camera.fov=o.fov||r,a.camera.near=.05,a.camera.far=700,a.camera.updateProjectionMatrix(),a.controls.target.set(...o.at),a.camera.position.set(...o.eye),a.camera.lookAt(a.controls.target),a.controls.update(),a.camera.updateMatrixWorld(!0),document.body.dataset.hotelFocus=o.id)}))},n.insertAdjacentHTML("beforeend",'<a class="primary" href="/drawings/r73-a2-lobby-plan.svg" target="_blank">A2\u5927\u5385\u5E73\u9762 / LOBBY PLAN</a><a class="primary" href="/drawings/r73-a2-22f-plan.svg" target="_blank">A2\u9152\u5E97\u5E73\u9762 / HOTEL PLANS</a><a class="primary" href="/drawings/r73-a2-23f-plan.svg" target="_blank">A2 23F\u5957\u623F\u5E73\u9762 / SUITES PLAN</a><a class="primary" href="/drawings/r72-hotel-cafe-bridge.svg" target="_blank">24F\u5496\u5561\u8FDE\u5ECA\u5E73\u9762 / CAFE PLAN</a>'),document.querySelector("#viewControls").append(n),window.HAIXU_HOTEL_R72={focus:o=>{i.value=o,i.dispatchEvent(new Event("change"))},spaces:s}}function jr({api:a,select:e}){let t=v=>document.querySelector(v),n=t(".side.left"),i=t("#floorSearch");t("#nav").hidden=!0,t("#jumpFloor").hidden=!0,t(".nav-tabs").hidden=!0,t("#navCount").hidden=!0,t("#emptyNav").hidden=!0,n.querySelector("h2").textContent="\u53CC\u5854\u5BFC\u822A",i.placeholder="\u641C\u7D22\u697C\u5C42\u3001\u7A7A\u95F4\u6216\u4E13\u9879\u2026";let s=document.createElement("div");s.className="campus-tabs",s.setAttribute("role","tablist");let r=[["overview","\u603B\u89C8"],["a1","A1"],["a2","A2"],["links","\u8FDE\u63A5"],["special","\u4E13\u9879"]];s.innerHTML=r.map(([v,E])=>`<button role="tab" data-campus-tab="${v}" aria-selected="${v==="overview"}">${E}</button>`).join(""),i.after(s);let o=document.createElement("p");o.className="campus-summary";let l=document.createElement("div");l.id="campusNav",s.after(o,l);let c=document.createElement("div");c.hidden=!0,c.innerHTML='<button id="r7-whole"></button><button id="r7-a2"></button><button id="r7-core"></button><button id="r7-basement"></button><select id="r7-floor"><option value=""></option>'+a.VIEWS.filter(v=>/^a2f\d+$/.test(v.id)).map(v=>`<option value="${v.id.slice(3)}">${v.id.slice(3)}</option>`).join("")+'</select><select id="r7-link"><option value=""></option>'+[13,22,23,24,25].map(v=>`<option>${v}</option>`).join("")+"</select>",n.append(c);let h=t("#groundAControls");h&&t("#viewControls").append(h);let u="overview",f=new Set(["store","cafe","r6local","r6podium","r5ground","p0overview"]),d=v=>["whole","a1whole","a2whole","campus","section","floorcut","lifts"].includes(v)?"overview":v==="underground"||v.startsWith("link")||v==="a2core"?"links":v.startsWith("a2f")||/^a2b[12]$/.test(v)?"a2":f.has(v)||v.startsWith("special-file-")?"special":"a1",p=v=>["b2","a2b2"].includes(v)?-2:["b1","a2b1"].includes(v)?-1:v==="ground"?1:v==="roof"?26:v==="office"?12:v==="hotel"?22:v==="bar"?25:Number(v.match(/(?:rental|a2f|link)(\d+)/)?.[1]||v.match(/(\d+)$/)?.[1]||0),m=[{id:"whole",cn:"\u53CC\u5854\u6574\u680B\u603B\u89C8",en:"A1 + A2 / CAMPUS"},{id:"a1whole",cn:"A1 \u6D77\u5E8F\u539F\u5854",en:"100m / 25 FLOORS"},{id:"a2whole",cn:"A2 \u672A\u6765\u6298\u5E06",en:"120m / 30 FLOORS"},{id:"campus",cn:"\u9996\u5C42\u4E0E\u5BA4\u5916\u666F\u89C2",en:"GROUND / LANDSCAPE"},{id:"section",cn:"\u53CC\u5854\u5206\u5C42\u5256\u9762",en:"EXPLODED VIEW"},{id:"floorcut",cn:"\u6309\u697C\u5C42\u5256\u5207",en:"FLOOR SECTION"},{id:"lifts",cn:"\u7535\u68AF\u4E0E\u6743\u9650",en:"LIFT STRATEGY"}],_=(window.CAMPUS_SPECIAL||[]).map((v,E)=>({...v,id:"special-file-"+E,en:"INDEPENDENT SPECIALIST VIEWER"}));function y(){return[...m,..._,...a.VIEWS.filter(v=>!m.some(E=>E.id===v.id)),{id:"underground",cn:"\u53CC\u5854B1/B2\u505C\u8F66\u573A",en:"204 BAYS / CONNECTED"}].filter((v,E,C)=>C.findIndex(U=>U.id===v.id)===E)}let w=v=>v.startsWith("special-file-")?"\u2197":/^a2b[12]$/.test(v)?"A2 \xB7 B"+v.slice(-1):v.startsWith("a2f")?"A2 \xB7 "+p(v)+"F":v.startsWith("link")?p(v)+"F":v==="b1"?"B1":v==="b2"?"B2":p(v)?p(v)===26?"RF":p(v)+"F":{whole:"\u53CC\u5854",a1whole:"A1",a2whole:"A2",campus:"1F",a2core:"CORE",underground:"B1/2",section:"\u5256\u9762",floorcut:"\u5256\u5207",lifts:"\u7535\u68AF"}[v]||"\u4E13\u9879";function b(){let v=i.value.trim().toLowerCase(),E=y().filter(C=>(v||d(C.id)===u)&&(!v||(C.cn+" "+C.en+" "+w(C.id)).toLowerCase().includes(v)));if(!v&&["a1","a2","links"].includes(u)&&E.sort((C,U)=>p(C.id)-p(U.id)),o.textContent=v?`${E.length} \u4E2A\u7ED3\u679C \xB7 \u8DE8\u5854\u641C\u7D22`:{overview:"\u4ECE\u6574\u4F53\u3001\u5854\u697C\u5230\u9996\u5C42\u666F\u89C2",a1:"A1 \xB7 \u5730\u4E0B2\u5C42 / \u5730\u4E0A25\u5C42",a2:"A2 \xB7 \u745E\u5E78 / \u9152\u5E97 / \u9876\u7EA7\u5957\u623F / \u9AD8\u7EA7\u4F1A\u6240",links:"13F\u53CA22\u201425F \xB7 \u6838\u5FC3\u7B52 / \u53CC\u5854\u505C\u8F66\u573A",special:_.length+"\u4E2A\u72EC\u7ACB\u4E13\u9879\u67E5\u770B\u5668\u53CA\u5C40\u90E8\u89C6\u56FE"}[u],l.replaceChildren(),!E.length){let C=document.createElement("p");C.className="campus-summary",C.textContent="\u6CA1\u6709\u627E\u5230\u5339\u914D\u9879",l.append(C)}for(let C of E){let U=document.createElement("button");U.className="campus-view",U.dataset.campusView=C.id,U.classList.toggle("active",a.state.view===C.id),U.setAttribute("aria-current",a.state.view===C.id?"page":"false");let B=document.createElement("span");B.className="campus-number",B.textContent=w(C.id);let J=document.createElement("span");J.className="campus-name";let q=document.createElement("strong");q.textContent=C.cn;let Z=document.createElement("small");Z.textContent=C.en,J.append(q,Z),U.append(B,J),C.url&&(U.dataset.specialUrl=C.url),U.onclick=()=>{if(C.url){window.open(C.url,"_blank","noopener");return}C.id==="underground"?t("#r7-basement").click():e(C.id),document.body.classList.remove("drawer-open"),t("#mobileFloors").setAttribute("aria-expanded","false")},l.append(U)}s.querySelectorAll("button").forEach(C=>C.setAttribute("aria-selected",String(C.dataset.campusTab===u)))}s.querySelectorAll("button").forEach(v=>v.onclick=()=>{u=v.dataset.campusTab,i.value="",b()}),i.oninput=b,i.onkeydown=v=>{v.key==="Enter"&&l.querySelector("button")?.click()};let S=document.createElement("span");S.id="campusBreadcrumb",t(".badge").prepend(S);function A(){let v=a.state.view;h&&(h.hidden=!["ground","r6local"].includes(v)),u=d(v),i.value="",S.textContent=v.startsWith("a2")?"A2 / \u9759\u6F9C\u9152\u5E97\u4E0E\u672A\u6765\u6298\u5E06":v.startsWith("link")?"A1 \u21C4 A2 / \u8FDE\u63A5\u5C42":u==="a1"?"A1 / \u6D77\u5E8F\u539F\u5854":v==="campus"?"\u53CC\u5854 / \u9996\u5C42\u666F\u89C2":v==="whole"?"\u53CC\u5854 / \u5EFA\u7B51\u603B\u89C8":"\u6D77\u5E8F / "+(u==="special"?"\u4E13\u9879\u67E5\u770B":"\u5EFA\u7B51\u7814\u7A76"),b();let E=t("#campusPlanLink");E&&(E.hidden=!["whole","campus"].includes(v))}new MutationObserver(A).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),t("#homeView").onclick=()=>{e("whole"),A(),document.body.classList.remove("drawer-open")},t("#resetView").addEventListener("click",()=>window.HAIXU_R7?.refit("persp"));let F=document.createElement("a");return F.id="campusPlanLink",F.className="primary",F.href="/drawings/campus-ground-r71.svg",F.target="_blank",F.textContent="\u9996\u5C42\u53CC\u5854\u666F\u89C2\u5E73\u9762 / SITE PLAN",t("#viewDetails").append(F),A(),{render:b,sync:A}}var Qr=`.campus-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;background:#edf2ef;border-radius:9px;padding:4px;margin:12px 0 8px}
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
`;(async()=>{for(;!window.HAI_XU_MASTER||document.body.dataset.ready!=="true"||document.querySelector("#panelToggle").disabled;)await new Promise(x=>setTimeout(x,150));let a=window.HAI_XU_MASTER,{models:e,state:t,VIEWS:n,LABELS:i,camera:s,controls:r}=a,o=window.R7_DATA,l=e.whole.parent,c=x=>document.querySelector(x),h=(x,M,L)=>({cn:x,en:M,at:new g(...L)});function u(x,M,L,V,z,X=[],ne="\u6982\u5FF5\u6A21\u578B\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u58F0\u632F\u53CA\u7535\u68AF\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"){e[x]=V,V.visible=!1,l.add(V),n.push({id:x,group:"R7 \u53CC\u5854",cn:M,en:L,sub:"A1\u4FDD\u7559 / A2 120m\u672A\u6765\u6298\u5E06 / \u5EFA\u7B51\u5916\u5F62\u53CA\u6838\u5FC3\u7B52\u9636\u6BB5",desc:"\u672C\u8F6E\u4EC5\u6DF1\u5316A2\u5EFA\u7B51\u5916\u5F62\u3001\u697C\u677F\u3001\u4E94\u68AF\u6838\u5FC3\u7B52\u3001\u53CC\u697C\u68AF\u53CA\u8FDE\u63A5\u4F53\u3002A2\u5BA4\u5185\u4E0E\u529E\u516C\u5E03\u5C40\u6682\u4E0D\u8BBE\u8BA1\u3002",stats:z,legend:[["#56737a","\u516C\u5171\u53CA\u529E\u516C"],["#9cbdbb","\u4F4E\u53CD\u5C04\u73BB\u7483"],["#aa9771","\u8FDE\u63A5\u7A7A\u95F4"]],note:ne}),i[x]=X}let f=new ie;f.name="A2_120m_VIEW",f.userData.r7Twin=!0;for(let x of o.plans){let M=e.whole.getObjectByName("A2_"+String(x.floor).padStart(2,"0")+"F");if(!M)throw Error("A2 floor missing "+x.floor);f.add(M.clone(!0)),u("a2f"+x.floor,"A2 "+x.floor+"F "+x.name[0],x.name[1],M.clone(!0),[["\u6BDB\u9762\u79EF",x.area.toFixed(2)+"\u33A1"],["\u5BA4\u5185\u5E03\u5C40","\u6682\u4E0D\u8BBE\u8BA1"],["\u6807\u9AD8","+"+x.elevation.toFixed(2)+"m"]],x.labels.map(L=>h(L.cn,L.en,L.at)))}let d;e.whole.getObjectByName("A2_13F").traverse(x=>{x.userData.a2CoreRoot&&(d=x)});let p=d,m=new ie;m.userData.r7Twin=!0,m.userData.tower="A2";let _=d.clone(!0);_.position.y=47.7,m.add(_);let y=new Ve([[56,-8],[72,-8],[72,8],[56,8]].map(x=>new R(...x)));for(let x of o.plans[12].coreLayout.slabOpenings)y.holes.push(new Mt([[x[0],x[1]],[x[0],x[3]],[x[2],x[3]],[x[2],x[1]]].map(M=>new R(...M))));let w=new un(y,{depth:.18,bevelEnabled:!1,curveSegments:1});w.rotateX(Math.PI/2);let b=new Ae(w,new Ge({color:"#c7c6b9",roughness:.72}));b.name="A2 core floor with aligned shaft openings",b.position.y=47.7,b.userData.category="slabs",m.add(b),u("a2core","A2 \u4E94\u68AF\u6838\u5FC3\u7B52","A2 / FIVE LIFT CORE",m,[["\u6838\u5FC3\u7B52","16m \xD7 16m"],["\u7535\u68AF / \u697C\u68AF","5\u90E8 / 2\u5904"],["\u5019\u68AF\u5385\u51C0\u6DF1","3.05m"]],o.plans[12].labels.map(x=>h(x.cn,x.en,x.at)),"A1\u6D77\u7EFF\u77F3\u6750\u3001\u9999\u69DF\u91D1\u5C5E\u53CA\u6696\u7070\u98CE\u683C\u3002\u8FD0\u529B\u3001\u9876\u5C42\u673A\u623F\u3001\u524D\u5BA4\u3001\u6392\u70DF\u548C\u7ED3\u6784\u6761\u4EF6\u5747\u5F85\u4E13\u9879\u590D\u6838\u3002");let S=e.whole.getObjectByName("A2_120m_FACETED_CROWN");S&&f.add(S.clone(!0));let A=e.whole.getObjectByName("A2_FUTURE_FACADE_RIBBONS");A&&f.add(A.clone(!0)),u("a2whole","A2 \u672A\u6765\u6298\u5E06\u5854","FUTURE SAIL / A2",f,[["\u6700\u9AD8\u70B9","120m"],["\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u6BDB\u9762\u79EF","42,276.69\u33A1"],["\u5355\u5C42\u5EFA\u7B51\u9762\u79EF","1279\u20141514\u33A1"]],[h("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL 120",[64,84,0])]);let F={13:"rental13",22:"hotel",23:"hotel23",24:"hotel24",25:"bar"};for(let x of o.links){let M=new ie;M.name="R7_CONNECTED_"+x.floor,M.userData.r7Composite=!0;let L=e[F[x.floor]].clone(!0);L.visible=!0;let V=e.whole.getObjectByName({13:"Rental_13F",22:"22F_STILLWAVE__\u9759\u6F9C",23:"HAIXU_HOTEL_23F_REPAIRED",24:"HAIXU_HOTEL_24F_REPAIRED",25:"25F_TIDE_100__\u6F6E\u5E8F"}[x.floor]);if(!V)throw Error("A1 reference floor absent "+x.floor);V.updateWorldMatrix(!0,!0),L.updateMatrixWorld(!0);let z=new ye().setFromObject(V).min.y,X=z-new ye().setFromObject(L).min.y;L.position.y+=X,L.userData.r7FloorAlignment={referenceY:z,shift:X},M.add(L),M.add(e.whole.getObjectByName("A2_"+String(x.floor).padStart(2,"0")+"F").clone(!0));let ne=e.whole.getObjectByName("LINK_"+x.floor+"F");M.add(ne.clone(!0)),u("link"+x.floor,x.floor+"F \u53CC\u5854\u8FDE\u7EED\u8FDE\u63A5","TWIN CONNECTED FLOOR",M,[["\u8FDE\u63A5\u9762\u79EF","240\u33A1"],["\u8FDE\u7EED\u901A\u9053","2.4m"],["\u8FDE\u63A5\u6807\u9AD8","+"+x.elevation.toFixed(2)+"m"]],[h("A1 \u63A5\u5165\u524D\u5385","A1 ARRIVAL",[13,x.elevation+1.4,x.floor===13?4:-5]),h("\u53CC\u5854\u8FDE\u63A5","TWIN CONNECTION",[31,x.elevation+1.4,x.floor===13?4:-5]),h("A2 \u516C\u5171\u73AF\u5ECA","A2 PUBLIC RING",[55,x.elevation+1.4,x.floor===13?4:-5])],x.floor===13?"\u4E3B\u7BA1\u529E\u516C\u5BA4\u79FB\u5165\u539F\u4EA4\u4ED8\u533A\uFF1B\u4EA4\u4ED8\u533A\u6539\u4E3A\u4E24\u4E2A\u534F\u4F5C\u5DE5\u4F4D\u300230m\u8DE8\u8D8A\u652F\u627F\u3001\u53D8\u5F62\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002":"23F\u7ECF\u516C\u5171\u7BA1\u5BB6\u6C99\u9F99\u63A5\u5165\uFF0C8\u95F4\u9152\u5E97\u5957\u623F\u4FDD\u7559\uFF1B25F\u5427\u53F0\u7F29\u77ED\u5E76\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\u3002\u56DB\u5C42\u8FDE\u63A5\u4F53\u652F\u627F\u3001\u58F0\u632F\u4E0E\u6D88\u9632\u6761\u4EF6\u672A\u89E3\u51B3\u3002")}let v=n.find(x=>x.id==="whole");Object.assign(v,{cn:"R7 \u53CC\u5854\u6574\u680B\u603B\u89C8",en:"HAIXU TWIN FUTURE SAIL",sub:"A1 100m\u4FDD\u7559 \xB7 A2 120m / 30\u5C42 \xB7 13F\u53CA22\u201425F\u8FDE\u63A5",desc:"A2\u4EE5\u672A\u6765\u6298\u5E06\u4F53\u91CF\u3001\u91D1\u5C5E\u808B\u7EBF\u53CA\u9000\u53F0\u51A0\u90E8\u5F62\u6210\u8F83\u9AD8\u4E3B\u5854\u3002\u4FDD\u7559A1\u3001\u88D9\u697C\u53CA\u4E0A\u90E8\u8BBE\u8BA1\uFF0C\u5730\u4E0B\u505C\u8F66\u573A\u6CBF\u7528A1\u7EC4\u4EF6\u5EF6\u4F38\u81F3A2\u3002",stats:[["A1 / A2\u9AD8\u5EA6","100m / 120m"],["A2\u5730\u4E0A\u697C\u5C42","30\u5C42"],["\u8FDE\u63A5\u5C42","13F / 22\u201425F"]],note:"\u672C\u8F6E\u4E3A\u5EFA\u7B51\u5916\u5F62\u5DE5\u4F5C\u7248\u672C\uFF1BA2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002\u9AD8\u7A7A\u8FDE\u63A5\u652F\u627F\u3001\u72EC\u7ACB\u57FA\u7840\u3001\u98CE\u9707\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u53CA\u7535\u68AF\u987B\u4E13\u9879\u8BBE\u8BA1\uFF1B\u5730\u4E0B\u505C\u8F66\u573A\u5EF6\u4F38\u81F3A2\uFF0C\u7ED3\u6784\u6761\u4EF6\u5F85\u4E13\u9879\u590D\u6838\u3002"}),Object.assign(v,{cn:"\u6D77\u5E8F\u53CC\u5854\u6574\u680B\u603B\u89C8",sub:"A1\u6D77\u5E8F\u539F\u5854 \xB7 A2\u672A\u6765\u6298\u5E06 \xB7 \u9996\u5C42\u516C\u5171\u666F\u89C2",desc:"\u4ECE\u53CC\u5854\u603B\u89C8\u8FDB\u5165A1\u3001A2\u3001\u8FDE\u63A5\u5C42\u6216\u9996\u5C42\u666F\u89C2\u3002\u539F\u5854\u5404\u5C42\u8BBE\u8BA1\u4FDD\u7559\uFF0CA2\u5BA4\u5185\u6682\u672A\u8BBE\u8BA1\u3002"}),i.whole=[h("A1 \u6D77\u5E8F","HAI XU / 100m",[0,103,0]),h("A2 \u672A\u6765\u6298\u5E06","FUTURE SAIL / 120m",[64,123,0])],i.rental13=(i.rental13||[]).filter(x=>x.at.x<10).concat([h("\u4E3B\u7BA1\u529E\u516C\u5BA4","DIRECTOR OFFICE",[13,49.2,-6]),h("\u4EA4\u4ED8\u534F\u4F5C","DELIVERY / 2 DESKS",[13,49.2,0]),h("\u53CC\u5854\u63A5\u5165","TWIN ARRIVAL",[13,49.2,7])]);let E=n.find(x=>x.id==="bar");E.stats=[["A1\u9152\u5427\u4FDD\u7559\u5EA7\u4F4D","49\u5E2D"],["\u8FDE\u63A5\u901A\u9053","2.4m"],["\u821E\u6C60\u53CA\u536B\u751F\u95F4","\u4FDD\u7559"]],E.note="\u4E3B\u5427\u53F0\u7F29\u77ED\u81F3\u8FDE\u63A5\u901A\u9053\u5357\u4FA7\uFF0C\u79FB\u96647\u4E2A\u51B2\u7A81\u5EA7\u4F4D\uFF1B\u8FDE\u63A5\u9152\u5ECA\u5EA7\u4F4D\u4E0D\u4F5C\u4E3A\u6574\u5C42\u6838\u5B9A\u5BB9\u91CF\u3002";let C=new ie;C.name="A1_ISOLATED_TOWER",C.userData.r7Twin=!0;for(let x of e.whole.children)x.userData.tower==="A2"||x.name.startsWith("A2_")||x.name.startsWith("LINK_")||x.userData.campusLandscape||C.add(x.clone(!0));u("a1whole","A1 \u6D77\u5E8F\u539F\u5854","A1 / 100m",C,[["\u6700\u9AD8\u70B9","100m"],["\u5730\u4E0A\u697C\u5C42","25\u5C42"],["\u73B0\u6709\u8BBE\u8BA1","\u4FDD\u7559"]],[h("A1 \u6D77\u5E8F","HAI XU",[0,103,0])]);let U=new ie;U.name="GROUND_CAMPUS_OVERVIEW",U.userData.r7Composite=!0;let B=e.ground.clone(!0);B.visible=!0,U.add(B),U.add(e.whole.getObjectByName("A2_01F").clone(!0));for(let x of["Illustrative_site__not_surveyed","HAIXU_CAMPUS_LANDSCAPE_R71"]){let M=e.whole.getObjectByName(x);if(!M)throw Error("Outdoor group missing "+x);U.add(M.clone(!0))}u("campus","\u9996\u5C42\u53CC\u5854\u4E0E\u5BA4\u5916\u666F\u89C2","GROUND / CAMPUS LANDSCAPE",U,[["\u6811\u6728","\u539F4\u68F5 + \u65B015\u68F5"],["\u56ED\u533A\u5EA7\u6905","\u65B0\u589E6\u7EC4"],["\u4E3B\u8981\u6B65\u9053","3.5\u20144m"]],[h("A1 \u9996\u5C42","A1 GROUND",[0,4,16]),h("\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5","NORTH PEDESTRIAN LINK",[31,1.2,-29]),h("A2 \u72EC\u7ACB\u5165\u53E3","A2 ENTRY",[64,2.8,23])],"\u6B65\u9053\u7ED5\u5F00\u73B0\u6709\u5761\u9053\u53CA\u8F66\u9053\uFF1B\u573A\u5730\u7EA2\u7EBF\u3001\u6D88\u9632\u8F66\u9053\u3001\u79CD\u690D\u8377\u8F7D\u548C\u6392\u6C34\u5F85\u4E13\u9879\u786E\u8BA4\u3002A2\u5BA4\u5185\u6682\u4E0D\u8BBE\u8BA1\u3002"),n.find(x=>x.id==="campus").sub="\u4FDD\u7559\u539F\u9996\u5C42 \xB7 \u5317\u4FA7\u6B65\u9053\u8FDE\u63A5 \xB7 \u666F\u89C2\u5EF6\u4F38\u81F3A2",n.find(x=>x.id==="campus").legend=[["#42694c","\u7EFF\u5316\u4E0E\u82B1\u6C60"],["#cacabd","\u6B65\u9053\u4E0E\u4F11\u606F"],["#b78c62","\u4FDD\u7559\u8F66\u8F86\u901A\u9053"]],n.find(x=>x.id==="a1whole").sub="100m / 25F \xB7 \u539F\u5854\u4E0E\u65E2\u6709\u88D9\u697C",n.find(x=>x.id==="campus").desc="\u5317\u4FA7\u6B65\u9053\u8FDE\u63A5\u4E24\u5854\uFF1B\u6811\u6728\u3001\u82B1\u6C60\u4E0E\u516C\u5171\u5EA7\u6905\u5EF6\u4F38\u81F3A2\u3002\u8F66\u5E93\u5761\u9053\u53CA\u8F66\u9053\u4FDD\u6301\u7545\u901A\u3002",n.find(x=>x.id==="a1whole").desc="\u539F\u6D77\u5E8F\u5854\u697C\u53CA\u65E2\u6709\u88D9\u697C\uFF0C100\u7C73\u300125\u5C42\uFF1B\u5404\u5C42\u529F\u80FD\u4E0E\u5BB6\u5177\u4FDD\u7559\u3002";let J=window.A2_PARKING_PLAN;for(let[x,M]of[["b1","B1"],["b2","B2"]]){let L=e.whole.getObjectByName("A2_"+M),V=L.clone(!0);V.visible=!0,f.add(L.clone(!0)),u("a2"+x,"A2 "+M+" \u505C\u8F66\u573A","A2 BASEMENT PARKING",V,[["\u8F66\u4F4D","44\u4F4D"],["\u6838\u5FC3\u7B52","\u4E94\u68AF / \u53CC\u697C\u68AF"],["\u697C\u9762\u6807\u9AD8",M==="B1"?"-4.20m":"-7.80m"]],[h("A2 \u505C\u8F66\u573A","A2 / 44 BAYS",[64,(M==="B1"?-4.2:-7.8)+1.6,0])]);let z=e[x].getObjectByName("A2_"+M);z||(z=L.clone(!0),e[x].add(z)),z.visible=!0;let X=e[x].getObjectByName("A2_"+(M==="B1"?"B2":"B1"));X&&(X.visible=!1),e[x].updateMatrixWorld(!0);let ne=e[x].getObjectByName("Parking_bay_"+M+"-001"),Ue=z.getObjectByName("Parking_bay_A2-"+M+"-001");if(!ne||!Ue)throw Error("Parking alignment reference missing");let pe=new ye().setFromObject(ne).min.y-new ye().setFromObject(Ue).min.y;z.position.y+=pe;let ue=n.find(T=>T.id===x);Object.assign(ue,{cn:"\u53CC\u5854 "+M+" \u505C\u8F66\u573A",en:"A1 + A2 BASEMENT PARKING",sub:"A1 58\u4F4D\u4FDD\u7559 \xB7 A2 44\u4F4D\u65B0\u589E \xB7 \u5317\u4FA77m\u8FDE\u63A5",stats:[["A1 / A2\u8F66\u4F4D","58 / 44"],["\u672C\u5C42\u5408\u8BA1","102\u4F4D"],["A2\u897F\u4FA7\u8F66\u9053","3.6m / \u5355\u5411"]],note:"\u5171\u7528\u65E2\u6709R01/R12\u5761\u9053\u3001\u6536\u8D39\u6746\u4E0E\u673A\u5668\uFF1BA2\u6309\u539F\u5854\u98CE\u683C\u590D\u5236\uFF0C\u907F\u8BA9\u5761\u905314\u4F4D\u3002\u65B0\u589E\u57FA\u7840\u3001\u56F4\u62A4\u3001\u5206\u9694\u3001\u6392\u70DF\u53CA\u6392\u6C34\u5F85\u4E13\u9879\u590D\u6838\u3002"})}Jr({api:a,label:h}),Zr({api:a,label:h}),qr({api:a,label:h}),Wr({api:a,label:h}),Vr({api:a,label:h}),zr({api:a,label:h}),Or({api:a,label:h}),Fr({api:a,label:h}),Lr({api:a,label:h}),Cr({api:a,label:h}),Ar({api:a,label:h}),Er({api:a,label:h}),Mr({api:a,label:h}),v.note=window.R826_DATA?"R8.2.6 P0\u6982\u5FF5\u5B9E\u65BD\uFF1B\u5F85\u7ED3\u6784/\u6D88\u9632/\u7535\u68AF\u4E13\u4E1A\u786E\u8BA4\u3002\u6865\u5ECA\u4E0D\u8BA1\u4E3A\u5FC5\u8981\u758F\u6563\u51FA\u53E3\uFF1BA2 22\u201424F\u4E95\u9053\u51B2\u7A81\u68C0\u67E5\u672A\u8986\u76D6\u3002":window.R824_DATA?"R8.2.4\u5206\u5C42\u529E\u516C\u4E0E\u9AD8\u7BA1\u5C42\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\uFF0C\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R823_DATA?"R8.2.3\u79D1\u6280\u529E\u516C\u8BBE\u8BA1\u5347\u7EA7\uFF1B\u539F\u9152\u5E97\u3001\u5546\u4E1A\u548C\u7ED3\u6784\u4FDD\u7559\u3002\u5DE5\u7A0B\u53CA\u8FD0\u8425\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R822_DATA?"R8.2.2\uFF1A\u90E8\u95E8\u7A7A\u95F4\u3001\u5171\u4EAB\u9694\u5899\u3001\u9879\u76EE\u5165\u53E3\u4E0E\u4E13\u6CE8\u914D\u5957\u4F18\u5316\uFF1B\u5DE5\u7A0B\u4E0E\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R821_DATA?"R8.2.1\uFF1A\u9152\u5E97\u88C5\u4FEE\u8FB9\u754C\u4FEE\u590D\u4E0E21F\u793C\u5BBE\u5B8C\u5584\uFF1B\u5DE5\u7A0B\u53CA\u8FD0\u8425\u4ECD\u5F85\u4E13\u4E1A\u590D\u6838\u3002":window.R82_DATA?"R8.2\uFF1A\u9910\u5385\u6D01\u6C61\u4E0E\u603B\u90E8\u58F0\u5B66\u6982\u5FF5\u4F18\u5316\uFF1B\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u670D\u52A1\u68AF\u5F85\u4E13\u4E1A\u590D\u6838\u3002":"R8.1\uFF1AA2\u5168\u7403\u603B\u90E8\u3001\u5185\u90E8\u9910\u5385\u4E0E\u9AD8\u7AEF\u9152\u5E97\uFF1BA1\u56FD\u5185\u786C\u4EF6\u673A\u5668\u4EBA\u5206\u90E8\u3002\u5DE5\u7A0B\u8BA4\u8BC1\u4E0E\u661F\u7EA7\u8BC4\u5B9A\u5F85\u4E13\u4E1A\u590D\u6838\u3002",v.desc+=" B1/B2\u4E0EA2\u8D2F\u901A\uFF0C\u5408\u8BA1204\u4E2A\u6982\u5FF5\u8F66\u4F4D\u3002";let q=document.createElement("style");q.textContent=Qr,document.head.append(q),jr({api:a,select:k});let Z=document.createElement("div");Z.id="r7-controls",Z.innerHTML='<h3>\u53CC\u5854\u56FE\u5C42 / DISPLAY</h3><label>\u9694\u5899\u4E0E\u95E8\u6D1E<input data-r7="walls" type="checkbox" checked></label><label>\u5BA4\u5185\u5BB6\u5177<input data-r7="furniture" type="checkbox" checked></label><label>\u5916\u56F4\u73BB\u7483<input data-r7="glass" type="checkbox" checked></label><label>A2\u697C\u677F\u4E0E\u8FDE\u63A5\u5C4B\u76D6<input data-r7="slabs" type="checkbox" checked></label><label>A2\u6838\u5FC3\u7B52\u3001\u4E94\u68AF\u53CA\u53CC\u697C\u68AF<input data-r7="core" type="checkbox" checked></label><label>\u5929\u82B1\u4E0E\u7167\u660E<input data-r7="ceiling" type="checkbox"></label><label>\u7535\u623F\u4E0E\u7AD6\u4E95\u9884\u7559<input data-r7="mep" type="checkbox" checked></label><label>\u516C\u5171\u6D41\u7EBF<input data-r7="routes" type="checkbox"></label><label>\u5BA4\u5916\u666F\u89C2<input data-r7="landscape" type="checkbox" checked></label><label>\u95E8\u6247\u5F00\u542F<input id="r7-doors" type="checkbox" checked></label><label>\u65E5\u95F4 / \u591C\u95F4<select id="r7-light"><option value="day">\u65E5\u95F4</option><option value="sunset">\u65E5\u843D</option><option value="night">\u591C\u95F4</option></select></label><label>A2\u697C\u5C42\u5256\u5207<select id="r7-cut">'+o.plans.map(x=>`<option value="${x.floor}">\u5256\u5207\u81F3${x.floor}F</option>`).join("")+'</select></label><p style="font-size:10px">\u8FDE\u63A5\u7ED3\u6784\u53CA\u5730\u4E0B\u63A5\u53E3\uFF1AUNRESOLVED\u3002\u95E8\u7981\u4E0E\u5F00\u95E8\u4EC5\u4E3A\u7A7A\u95F4\u6F14\u793A\u3002</p>',c("#viewControls").prepend(Z);let K=!0;t.slabs=!0,t.mep=!0,t.coreCeiling=!1,t.landscape=!0;function le(x){let M=x;for(;M;){if(M.userData.ceiling)return"ceiling";if(M.userData.facadeGlass||M.userData.exteriorGlazing)return"glass";if(M.userData.category)return M.userData.category;if(["glass","walls","furniture","ceiling"].includes(M.name))return M.name;M=M.parent}return null}function W(){if(["b1","b2","a2b1","a2b2","underground"].includes(t.view)){let x=c("#detail");x.href="/special/\u6D77\u5E8F_R7.4_\u53CC\u5854\u505C\u8F66\u573A_\u4E13\u9879\u67E5\u770B\u5668.html",x.hidden=!1,x.style.display="",x.textContent="\u6253\u5F00\u53CC\u5854\u505C\u8F66\u573A\u4E13\u9879\u67E5\u770B\u5668"}for(let x of["b1","b2"]){let M=e[x],L=x.toUpperCase();for(let V of M.children)if(V.isMesh&&V.userData.r68SlabOriginalNode!==void 0){let z=new ye().setFromObject(V).getCenter(new g).y<-6?"B2":"B1";V.visible=z===L}}for(let x of Object.values(e))x.traverse(M=>{let L=M,V=!1;for(;L;){if(L.userData.r7Twin||L.userData.r7Composite){V=!0;break}L=L.parent}if(!V)return;if(M.userData.campusLandscape){M.visible=t.landscape;return}let z=le(M);if(z==="ceiling"&&(M.visible=M.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.ceiling),z==="lighting"&&(M.visible=M.parent?.userData.a2CoreRoot===!0?t.coreCeiling:t.lighting),z==="walls"&&(M.visible=t.walls),z==="furniture"&&(M.visible=t.furniture),(z==="core"||z==="toilets")&&(M.visible=t.core),z==="slabs"&&(M.visible=t.slabs!==!1),z==="mep"&&(M.visible=t.mep),z==="routes"&&(M.visible=t.routes),(z==="risk"||z==="clearances")&&(M.visible=!!M.userData.r826&&["p0overview","link22","link25"].includes(t.view)),z==="glass"){M.visible=t.glass;let Ue=M,pe=!1;for(;Ue;){if(Ue.userData.tower==="A2"){pe=!0;break}Ue=Ue.parent}pe&&M.isMesh&&!M.userData.r7GlassFinished&&(M.material=M.material.clone(),M.material.opacity=.42,M.material.roughness=.14,M.material.metalness=.18,"transmission"in M.material&&(M.material.transmission=.18),M.userData.r7GlassFinished=!0)}let X=M.userData.liftDoor;X&&Number.isFinite(X.openX)&&Number.isFinite(X.closedX)&&(M.position.x=K?X.openX:X.closedX);let ne=M.userData.door;ne&&Number.isFinite(ne.open)&&Number.isFinite(ne.closed)&&(M.rotation.y=K?ne.open:ne.closed)});document.body.dataset.r7Doors=String(K),Z.querySelectorAll("[data-r7]").forEach(x=>{x.checked=!!t[x.dataset.r7]})}function we(x){x.updateWorldMatrix(!0,!0);let M=new ye;return x.traverse(L=>{if(!L.isMesh||!L.geometry)return;let V=L;for(;V;){if(!V.visible)return;V=V.parent}L.isInstancedMesh?(L.boundingBox||L.computeBoundingBox(),M.union(L.boundingBox.clone().applyMatrix4(L.matrixWorld))):(L.geometry.boundingBox||L.geometry.computeBoundingBox(),M.union(L.geometry.boundingBox.clone().applyMatrix4(L.matrixWorld)))}),M}function ee(x="persp"){if(!["whole","a1whole","campus","a2whole","floorcut","underground","b1","b2"].includes(t.view)&&!t.view.startsWith("a2")&&!t.view.startsWith("link"))return;let M=e[t.view],L=we(M);if(L.isEmpty())throw Error("Visible bounds missing for "+t.view);t.view==="floorcut"&&(L.max.y=a.horizontalCut.constant,L.min.y=-8);let V=L.getCenter(new g),z=x==="top"?new g(0,1,.001):x==="north"?new g(0,.15,-1):x==="south"?new g(0,.15,1):new g(-.8,.48,-1);z.normalize();let X=new g().crossVectors(new g(0,1,0),z).normalize(),ne=new g().crossVectors(z,X),Ue=Math.tan(s.fov*Math.PI/360),pe=Ue*s.aspect,ue=0;for(let T of[L.min.x,L.max.x])for(let P of[L.min.y,L.max.y])for(let D of[L.min.z,L.max.z]){let N=new g(T,P,D).sub(V);ue=Math.max(ue,N.dot(z)+Math.max(Math.abs(N.dot(X))/pe,Math.abs(N.dot(ne))/Ue))}if(![...L.min.toArray(),...L.max.toArray(),ue].every(Number.isFinite))throw Error("Invalid visible camera bounds for "+t.view);s.near=Math.max(.05,ue/2e3),s.far=Math.max(700,ue*8),s.updateProjectionMatrix(),r.target.copy(V),s.position.copy(V).addScaledVector(z,ue*1.13),s.lookAt(V),r.update(),s.updateMatrixWorld(!0)}function k(x){a.select(x),W(),Z.hidden=!(x.startsWith("a2")||x.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(x)),(x.startsWith("a2")||x.startsWith("link"))&&(c("#ceilingRow").hidden=!1,c("#lightingRow").hidden=!1),ee()}c("#r7-core").onclick=()=>k("a2core"),c("#r7-whole").onclick=()=>k("whole"),c("#r7-a2").onclick=()=>k("a2whole"),c("#r7-floor").onchange=x=>{x.target.value&&k("a2f"+x.target.value)},c("#r7-link").onchange=x=>{x.target.value&&k("link"+x.target.value)},c("#r7-basement").onclick=()=>{if(!e.underground){let x=e.b1.clone(!0);x.visible=!0,x.traverse(M=>{["B1","B2","A2_B1","A2_B2"].includes(M.name)&&(M.visible=!0)}),x.userData.r7Twin=!0,u("underground","\u53CC\u5854B1/B2\u7EDF\u4E00\u505C\u8F66\u573A","TWIN CONNECTED BASEMENTS",x,[["A1\u4FDD\u7559","116\u4F4D"],["A2\u65B0\u589E","88\u4F4D"],["\u5408\u8BA1","204\u4F4D"]],[],"\u5317\u4FA7\u6BCF\u5C427m\u5B9E\u9645\u697C\u677F\u8FDE\u63A5\uFF1B\u65B0\u589E\u5730\u4E0B\u7ED3\u6784\u3001\u56F4\u62A4\u3001\u9632\u6C34\u3001\u6D88\u9632\u53CA\u901A\u98CE\u4E3A\u6982\u5FF5\u9884\u7559\u3002")}k("underground")},Z.querySelectorAll("[data-r7]").forEach(x=>x.onchange=()=>{t[x.dataset.r7]=x.checked,x.dataset.r7==="glass"&&(c("#glass").checked=x.checked,c("#glass").dispatchEvent(new Event("change",{bubbles:!0}))),x.dataset.r7==="ceiling"&&(t.coreCeiling=x.checked,t.lighting=x.checked,c("#ceiling").checked=x.checked,c("#lighting").checked=x.checked,c("#ceiling").dispatchEvent(new Event("change",{bubbles:!0})),c("#lighting").dispatchEvent(new Event("change",{bubbles:!0}))),W()}),c("#r7-doors").onchange=x=>{K=x.target.checked,W()},c("#r7-light").onchange=x=>{let M=x.target.value==="night",L=x.target.value==="sunset";l.traverse(V=>{V.isHemisphereLight&&(V.intensity=M?.55:L?.9:1.6),V.isDirectionalLight&&(V.intensity=M?.8:L?1.7:2.3)}),t.lighting=!0,W(),document.body.dataset.r7Light=x.target.value},c("#r7-cut").value="30",c("#r7-cut").onchange=x=>{a.select("floorcut");let M=o.plans.find(L=>L.floor===Number(x.target.value));a.horizontalCut.constant=M.elevation+M.height-.15,c("#cutReadout").textContent="\u53CC\u5854 / A2 "+M.floor+"F \xB7 \u5256\u5207 "+a.horizontalCut.constant.toFixed(2)+"m",document.body.dataset.cutElevation=a.horizontalCut.constant.toFixed(2),W(),ee()};for(let x of["persp","top","north","south"])c("#"+x).addEventListener("click",()=>ee(x));document.addEventListener("change",x=>{["glass","ceiling","lighting","labels"].includes(x.target.id)&&W()});let te=t.view;new MutationObserver(()=>{t.view!==te&&(te=t.view,W(),Z.hidden=!(te.startsWith("a2")||te.startsWith("link")||["whole","a1whole","campus","section","floorcut","underground"].includes(te)),ee())}).observe(document.body,{attributes:!0,attributeFilter:["data-view"]});let Me=()=>{let x=document.createTreeWalker(c("#nav"),NodeFilter.SHOW_TEXT),M;for(;M=x.nextNode();)/R6\.11\.1\s*整栋建筑/.test(M.data)&&(M.data=M.data.replace(/R6\.11\.1\s*整栋建筑/,"R7 \u53CC\u5854\u6574\u680B\u5EFA\u7B51"))};Me(),new MutationObserver(Me).observe(c("#nav"),{childList:!0,subtree:!0});let xe=new Map;for(let x of Object.values(e))x.traverse(M=>{let L=M.userData.coreSign;if(!M.isMesh||!L)return;let V=xe.get(L);if(!V){let z=document.createElement("canvas");z.width=768,z.height=192;let X=z.getContext("2d");X.fillStyle=/luckin|ORDER|PICKUP/i.test(L)?"#153a75":"#21453f",X.fillRect(0,0,z.width,z.height),X.fillStyle="#f5edda",X.font=M.userData.r75Sign?"600 62px sans-serif":"500 46px sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText(L,384,96,730);let ne=new yt(z);ne.colorSpace=_e,V=new Ge({map:ne,roughness:.65,emissive:"#fff0d4",emissiveIntensity:.1,emissiveMap:ne}),xe.set(L,V)}if(M.userData.r75Sign){if(M.geometry.groups.length!==6){let X=M.geometry.clone();X.clearGroups();for(let ne=0;ne<6;ne++)X.addGroup(ne*6,6,ne);M.geometry=X}let z=new Ge({color:/luckin|ORDER|PICKUP/i.test(L)?"#153a75":"#21453f",roughness:.7});M.material=[z,z,z,z,V,V]}else M.material=V});Kr({api:a,select:k}),$r({api:a,select:k,apply:W}),Yr({api:a,select:k,apply:W}),Xr({api:a,select:k,apply:W}),Hr({api:a,select:k,apply:W}),kr({api:a,select:k,apply:W}),Br({api:a,select:k,apply:W}),Nr({api:a,select:k,apply:W}),Dr({api:a,select:k,apply:W}),Ir({api:a,select:k,apply:W}),wr({api:a,select:k,apply:W}),Tr({api:a,select:k,apply:W}),br({api:a,select:k,apply:W}),window.HAIXU_R7={select:k,apply:W,models:e,data:o,refit:ee},k("whole"),document.body.dataset.r7Ready="true"})().catch(a=>{document.body.dataset.r7Error=a.stack||String(a),console.error(a)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
