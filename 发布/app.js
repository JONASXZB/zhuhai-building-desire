(()=>{var yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,ml=1,Tu=2;var gl=1,wu=2,Hn=3,Jt=0,jt=1,Lt=2,si=0,Ii=1,_l=2,yl=3,xl=4,Au=5,mi=100,Ru=101,Cu=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Fu=203,oo=204,ao=205,Uu=206,Ou=207,Bu=208,ku=209,zu=210,Vu=211,Hu=212,Gu=213,Wu=214,wo=0,Ao=1,Ro=2,Pi=3,Co=4,Io=5,Po=6,Lo=7,vl=0,Xu=1,qu=2,ri=0,Yu=1,Ku=2,Zu=3,Do=4,ju=5,$u=6,Ju=7,sl="attached",Qu="detached",bl=300,ki=301,zi=302,No=303,Fo=304,Sr=306,gi=1e3,Dn=1001,ds=1002,kt=1003,Uo=1004;var Vi=1005;var Kt=1006,Ts=1007;var Pn=1008;var Ln=1009,Sl=1010,Ml=1011,ws=1012,Oo=1013,vi=1014,vn=1015,As=1016,Bo=1017,ko=1018,Rs=1020,El=35902,Tl=35899,wl=1021,Al=1022,fn=1023,fs=1026,Cs=1027,zo=1028,Vo=1029,Rl=1030,Ho=1031;var Go=1033,Mr=33776,Er=33777,Tr=33778,wr=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Ko=36196,Zo=37492,jo=37496,$o=37808,Jo=37809,Qo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ua=37821,ha=36492,da=36494,fa=36495,pa=36283,ma=36284,ga=36285,_a=36286;var Li=2300,Di=2301,ro=2302,rl=2400,ol=2401,al=2402,eh=2500;var Cl=0,Ar=1,Is=2,th=3200,nh=3201;var Il=0,ih=1,oi="",wt="srgb",zt="srgb-linear",js="linear",ot="srgb";var Ci=7680;var ll=519,sh=512,rh=513,oh=514,Pl=515,ah=516,lh=517,ch=518,uh=519,lo=35044;var Ll="300 es",wn=2e3,$s=2001;var Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,Ks=Math.PI/180,Ni=180/Math.PI;function An(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[s&255]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Dl(s,e){return(s%e+e)%e}function Ud(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Od(s,e,t){return s!==e?(t-s)/(e-s):0}function Zs(s,e,t){return(1-t)*s+t*e}function Bd(s,e,t,n){return Zs(s,e,1-Math.exp(-t*n))}function kd(s,e=1){return e-Math.abs(Dl(s,e*2)-e)}function zd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Vd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Gd(s,e){return s+Math.random()*(e-s)}function Wd(s){return s*(.5-Math.random())}function Xd(s){s!==void 0&&(Hc=s);let e=Hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(s){return s*Ks}function Yd(s){return s*Ni}function Kd(s){return(s&s-1)===0&&s!==0}function Zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function jd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $d(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*_,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*_,a*c);break;case"ZYZ":s.set(l*_,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ai={DEG2RAD:Ks,RAD2DEG:Ni,generateUUID:An,clamp:$e,euclideanModulo:Dl,mapLinear:Ud,inverseLerp:Od,lerp:Zs,damp:Bd,pingpong:kd,smoothstep:zd,smootherstep:Vd,randInt:Hd,randFloat:Gd,randFloatSpread:Wd,seededRandom:Xd,degToRad:qd,radToDeg:Yd,isPowerOfTwo:Kd,ceilPowerOfTwo:Zd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:$d,normalize:rt,denormalize:Tn},Be=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let m=1-a,p=l*d+c*f+u*_+h*g,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let C=Math.sqrt(S),w=Math.atan2(C,p*T);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}let x=a*T;if(l=l*m+d*x,c=c*m+f*x,u=u*m+_*x,h=h*m+g*x,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new I,Gc=new Zt,Ye=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],T=i[1],S=i[4],x=i[7],C=i[2],w=i[5],L=i[8];return r[0]=o*g+a*T+l*C,r[3]=o*m+a*S+l*w,r[6]=o*p+a*x+l*L,r[1]=c*g+u*T+h*C,r[4]=c*m+u*S+h*w,r[7]=c*p+u*x+h*L,r[2]=d*g+f*T+_*C,r[5]=d*m+f*S+_*w,r[8]=d*p+f*x+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},La=new Ye;function Nl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hh(){let s=ps("canvas");return s.style.display="block",s}var Wc={};function ms(s){s in Wc||(Wc[s]=!0,console.warn(s))}function dh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}var et=Jd();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $i,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=ps("canvas")),$i.width=e.width,$i.height=e.height;let i=$i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Da(i[o].image)):r.push(Da(i[o]))}else r=Da(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ef=0,Na=new I,Dt=class s extends Fn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=Kt,o=Pn,a=fn,l=Ln,c=s.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=An(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=bl;Dt.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(f+1)/2,C=(p+1)/2,w=(u+d)/4,L=(h+g)/4,N=(_+m)/4;return S>x&&S>C?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=L/n):x>C?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=w/i,r=N/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=L/r,i=N/r),this.set(n,i,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(h-g)/T,this.z=(d-u)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Dt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var It=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Ur.subVectors(this.max,zs),Ji.subVectors(e.a,zs),Qi.subVectors(e.b,zs),es.subVectors(e.c,zs),li.subVectors(Qi,Ji),ci.subVectors(es,Qi),Ti.subVectors(Ji,es);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ti.z,Ti.y,li.z,0,-li.x,ci.z,0,-ci.x,Ti.z,0,-Ti.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ti.y,Ti.x,0];return!Fa(t,Ji,Qi,es,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Ji,Qi,es,Ur))?!1:(Or.crossVectors(li,ci),t=[Or.x,Or.y,Or.z],Fa(t,Ji,Qi,es,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,Fr=new It,Ji=new I,Qi=new I,es=new I,li=new I,ci=new I,Ti=new I,zs=new I,Ur=new I,Or=new I,wi=new I;function Fa(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wi.fromArray(s,r);let a=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var tf=new It,Vs=new I,Ua=new I,Qt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Ua)),this.expandByPoint(Vs.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new I,Oa=new I,Br=new I,ui=new I,Ba=new I,kr=new I,ka=new I,Jn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oa.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Br),a=ui.dot(this.direction),l=-ui.dot(Br),c=ui.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Oa).addScaledVector(Br,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,r){Ba.subVectors(t,e),kr.subVectors(n,e),ka.crossVectors(Ba,kr);let o=this.direction.dot(ka),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let l=a*this.direction.dot(kr.crossVectors(ui,kr));if(l<0)return null;let c=a*this.direction.dot(Ba.cross(ui));if(c<0||l+c>o)return null;let u=-a*ui.dot(ka);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),hi.crossVectors(n,an),hi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),hi.crossVectors(n,an)),hi.normalize(),zr.crossVectors(an,hi),i[0]=hi.x,i[4]=zr.x,i[8]=an.x,i[1]=hi.y,i[5]=zr.y,i[9]=an.y,i[2]=hi.z,i[6]=zr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],T=n[3],S=n[7],x=n[11],C=n[15],w=i[0],L=i[4],N=i[8],E=i[12],v=i[1],P=i[5],U=i[9],V=i[13],Y=i[2],$=i[6],Z=i[10],se=i[14],G=i[3],de=i[7],me=i[11],Ee=i[15];return r[0]=o*w+a*v+l*Y+c*G,r[4]=o*L+a*P+l*$+c*de,r[8]=o*N+a*U+l*Z+c*me,r[12]=o*E+a*V+l*se+c*Ee,r[1]=u*w+h*v+d*Y+f*G,r[5]=u*L+h*P+d*$+f*de,r[9]=u*N+h*U+d*Z+f*me,r[13]=u*E+h*V+d*se+f*Ee,r[2]=_*w+g*v+m*Y+p*G,r[6]=_*L+g*P+m*$+p*de,r[10]=_*N+g*U+m*Z+p*me,r[14]=_*E+g*V+m*se+p*Ee,r[3]=T*w+S*v+x*Y+C*G,r[7]=T*L+S*P+x*$+C*de,r[11]=T*N+S*U+x*Z+C*me,r[15]=T*E+S*V+x*se+C*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],T=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,S=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,x=u*g*c-_*h*c+_*a*f-o*g*f-u*a*p+o*h*p,C=_*h*l-u*g*l-_*a*d+o*g*d+u*a*m-o*h*m,w=t*T+n*S+i*x+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/w;return e[0]=T*L,e[1]=(g*d*r-h*m*r-g*i*f+n*m*f+h*i*p-n*d*p)*L,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*L,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*L,e[4]=S*L,e[5]=(u*m*r-_*d*r+_*i*f-t*m*f-u*i*p+t*d*p)*L,e[6]=(_*l*r-o*m*r-_*i*c+t*m*c+o*i*p-t*l*p)*L,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*L,e[8]=x*L,e[9]=(_*h*r-u*g*r-_*n*f+t*g*f+u*n*p-t*h*p)*L,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*p+t*a*p)*L,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*L,e[12]=C*L,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*m+t*h*m)*L,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*L,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,g=o*u,m=o*h,p=a*h,T=l*c,S=l*u,x=l*h,C=n.x,w=n.y,L=n.z;return i[0]=(1-(g+p))*C,i[1]=(f+x)*C,i[2]=(_-S)*C,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+p))*w,i[6]=(m+T)*w,i[7]=0,i[8]=(_+S)*L,i[9]=(m-T)*L,i[10]=(1-(d+g))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),a=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mn.copy(this);let c=1/r,u=1/o,h=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=wn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===wn)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$s)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=wn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===wn)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===$s)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new I,Mn=new Ke,nf=new I(0,0,0),sf=new I(1,1,1),hi=new I,zr=new I,an=new I,Yc=new Ke,Kc=new Zt,Rn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,Zc=new I,ns=new Zt,Yn=new Ke,Vr=new I,Hs=new I,of=new I,af=new Zt,jc=new I(1,0,0),$c=new I(0,1,0),Jc=new I(0,0,1),Qc={type:"added"},lf={type:"removed"},is={type:"childadded",child:null},za={type:"childremoved",child:null},gt=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Rn,n=new Zt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ye}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Jc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Hs,Vr,this.up):Yn.lookAt(Vr,Hs,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new I(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new I,Kn=new I,Va=new I,Zn=new I,ss=new I,rs=new I,eu=new I,Ha=new I,Ga=new I,Wa=new I,Xa=new it,qa=new it,Ya=new it,pi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),Kn.subVectors(n,t),Va.subVectors(e,t);let o=En.dot(En),a=En.dot(Kn),l=En.dot(Va),c=Kn.dot(Kn),u=Kn.dot(Va),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Kn.subVectors(e,t),En.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ss.subVectors(i,n),rs.subVectors(r,n),Ha.subVectors(e,n);let l=ss.dot(Ha),c=rs.dot(Ha);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,i);let u=ss.dot(Ga),h=rs.dot(Ga);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ss,o);Wa.subVectors(e,r);let f=ss.dot(Wa),_=rs.dot(Wa);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(rs,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return eu.subVectors(r,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(eu,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Ka(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Dl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ka(o,r,e+1/3),this.g=Ka(o,r,e),this.b=Ka(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return et.workingToColorSpace(Ht.copy(this),e),Math.round($e(Ht.r*255,0,255))*65536+Math.round($e(Ht.g*255,0,255))*256+Math.round($e(Ht.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,i=Ht.g,r=Ht.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=wt){et.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,i=Ht.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Hr);let n=Zs(di.h,Hr.h,t),i=Zs(di.s,Hr.s,t),r=Zs(di.l,Hr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new ke;ke.NAMES=fh;var cf=0,en=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Ii,this.side=Jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=ao,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Jt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new I,Gr=new Be,uf=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lo&&(e.usage=this.usage),e}};var er=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},hf=0,yn=new Ke,Za=new gt,os=new I,ln=new It,Gs=new It,Bt=new I,Pt=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nl(e)?tr:er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,Gs.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Gs.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Gs.min),ln.expandByPoint(Gs.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),Bt.add(os)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new I,l[N]=new I;let c=new I,u=new I,h=new I,d=new Be,f=new Be,_=new Be,g=new I,m=new I;function p(N,E,v){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(P),a[N].add(g),a[E].add(g),a[v].add(g),l[N].add(m),l[E].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,E=T.length;N<E;++N){let v=T[N],P=v.start,U=v.count;for(let V=P,Y=P+U;V<Y;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new I,x=new I,C=new I,w=new I;function L(N){C.fromBufferAttribute(i,N),w.copy(C);let E=a[N];S.copy(E),S.sub(C.multiplyScalar(C.dot(E))).normalize(),x.crossVectors(w,E);let P=x.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,P)}for(let N=0,E=T.length;N<E;++N){let v=T[N],P=v.start,U=v.count;for(let V=P,Y=P+U;V<Y;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Ct(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new Ke,Ai=new Jn,Wr=new Qt,nu=new I,Xr=new I,qr=new I,Yr=new I,ja=new I,Kr=new I,iu=new I,Zr=new I,bt=class extends gt{constructor(e=new Pt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ja.fromBufferAttribute(h,e),o?Kr.addScaledVector(ja,u):Kr.addScaledVector(ja.sub(t),u))}t.add(Kr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Wr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Wr,nu)===null||Ai.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,C=S;x<C;x+=3){let w=a.getX(x),L=a.getX(x+1),N=a.getX(x+2);i=jr(this,p,e,n,c,u,h,w,L,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let T=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);i=jr(this,o,e,n,c,u,h,T,S,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,C=S;x<C;x+=3){let w=x,L=x+1,N=x+2;i=jr(this,p,e,n,c,u,h,w,L,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let T=m,S=m+1,x=m+2;i=jr(this,o,e,n,c,u,h,T,S,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function df(s,e,t,n,i,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Jt,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:s}}function jr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Xr),s.getVertexPosition(l,qr),s.getVertexPosition(c,Yr);let u=df(s,e,t,n,Xr,qr,Yr,iu);if(u){let h=new I;pi.getBarycoord(iu,Xr,qr,Yr,h),i&&(u.uv=pi.getInterpolatedAttribute(i,a,l,c,h,new Be)),r&&(u.uv1=pi.getInterpolatedAttribute(r,a,l,c,h,new Be)),o&&(u.normal=pi.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};pi.getNormal(Xr,qr,Yr,d.normal),u.face=d,u.barycoord=h}return u}var Cn=class s extends Pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(h,2));function _(g,m,p,T,S,x,C,w,L,N,E){let v=x/L,P=C/N,U=x/2,V=C/2,Y=w/2,$=L+1,Z=N+1,se=0,G=0,de=new I;for(let me=0;me<Z;me++){let Ee=me*P-V;for(let J=0;J<$;J++){let ue=J*v-U;de[g]=ue*T,de[m]=Ee*S,de[p]=Y,c.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[p]=w>0?1:-1,u.push(de.x,de.y,de.z),h.push(J/L),h.push(1-me/N),se+=1}}for(let me=0;me<N;me++)for(let Ee=0;Ee<L;Ee++){let J=d+Ee+$*me,ue=d+Ee+$*(me+1),Ne=d+(Ee+1)+$*(me+1),Ae=d+(Ee+1)+$*me;l.push(J,ue,Ae),l.push(ue,Ne,Ae),G+=6}a.addGroup(f,G,E),f+=G,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wt(s){let e={};for(let t=0;t<s.length;t++){let n=Hi(s[t]);for(let i in n)e[i]=n[i]}return e}function ff(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var ph={clone:Hi,merge:Wt},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new I,su=new Be,ru=new Be,Rt=class extends nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ni*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ni*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,su,ru),t.subVectors(ru,su)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,ls=1,fo=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(as,ls,e,t);i.layers=this.layers,this.add(i);let r=new Rt(as,ls,e,t);r.layers=this.layers,this.add(r);let o=new Rt(as,ls,e,t);o.layers=this.layers,this.add(o);let a=new Rt(as,ls,e,t);a.layers=this.layers,this.add(a);let l=new Rt(as,ls,e,t);l.layers=this.layers,this.add(l);let c=new Rt(as,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ir=class extends Dt{constructor(e=[],t=ki,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},po=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ir(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:si});r.uniforms.tEquirect.value=t;let o=new bt(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Kt),new fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Tt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var sr=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new I,xs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ou=new I,au=new it,lu=new it,_f=new I,cu=new Ke,$r=new I,$a=new Qt,uu=new Ke,Ja=new Jn,rr=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sl,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingBox.expandByPoint($r)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingSphere.expandByPoint($r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1&&(uu.copy(i).invert(),Ja.copy(e.ray).applyMatrix4(uu),!(this.boundingBox!==null&&Ja.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ja)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;au.fromBufferAttribute(i.attributes.skinIndex,e),lu.fromBufferAttribute(i.attributes.skinWeight,e),ou.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lu.getComponent(r);if(o!==0){let a=au.getComponent(r);cu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_f.copy(ou).applyMatrix4(cu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vs=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},or=class extends Dt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=kt,u=kt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hu=new Ke,yf=new Ke,ar=class s{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yf;hu.multiplyMatrices(a,t[r]),hu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new or(t,e,e,fn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vs),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},_i=class extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Ke,du=new Ke,Jr=[],fu=new It,xf=new Ke,Ws=new bt,Xs=new Qt,lr=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),fu.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Xs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),du.multiplyMatrices(n,cs),Ws.matrixWorld=du,Ws.raycast(e,Jr);for(let o=0,a=Jr.length;o<a;o++){let l=Jr[o];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(i*this.count),i,this.count,zo,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qa=new I,vf=new I,bf=new Ye,Et=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qa.subVectors(n,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bf.getNormalMatrix(e),i=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Qt,Sf=new Be(.5,.5),Qr=new I,bs=class{constructor(e=new Et,t=new Et,n=new Et,i=new Et,r=new Et,o=new Et){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],T=r[12],S=r[13],x=r[14],C=r[15];if(i[0].setComponents(c-o,f-u,p-_,C-T).normalize(),i[1].setComponents(c+o,f+u,p+_,C+T).normalize(),i[2].setComponents(c+a,f+h,p+g,C+S).normalize(),i[3].setComponents(c-a,f-h,p-g,C-S).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,p-m,C-x).normalize();else if(i[4].setComponents(c-l,f-d,p-m,C-x).normalize(),t===wn)i[5].setComponents(c+l,f+d,p+m,C+x).normalize();else if(t===$s)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=Sf.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qr.x=i.normal.x>0?e.max.x:e.min.x,Qr.y=i.normal.y>0?e.max.y:e.min.y,Qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hn=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mo=new I,go=new I,pu=new Ke,qs=new Jn,eo=new Qt,el=new I,mu=new I,dn=class extends gt{constructor(e=new Pt,t=new hn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)mo.fromBufferAttribute(t,i-1),go.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=mo.distanceTo(go);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;pu.copy(i).invert(),qs.copy(e.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=u.getX(g),T=u.getX(g+1),S=to(this,e,qs,l,p,T,g);S&&t.push(S)}if(this.isLineLoop){let g=u.getX(_-1),m=u.getX(f),p=to(this,e,qs,l,g,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=to(this,e,qs,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=to(this,e,qs,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function to(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(mo.fromBufferAttribute(a,i),go.fromBufferAttribute(a,r),t.distanceSqToSegment(mo,go,el,mu)>n)return;el.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(el);if(!(c<e.near||c>e.far))return{distance:c,point:mu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var gu=new I,_u=new I,Fi=class extends dn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gu.fromBufferAttribute(t,i),_u.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gu.distanceTo(_u);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cr=class extends dn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ss=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new Ke,cl=new Jn,no=new Qt,io=new I,ur=class extends gt{constructor(e=new Pt,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;yu.copy(i).invert(),cl.copy(e.ray).applyMatrix4(yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){let m=c.getX(_);io.fromBufferAttribute(h,m),xu(io,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)io.fromBufferAttribute(h,_),xu(io,_,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xu(s,e,t,n,i,r,o){let a=cl.distanceSqToPoint(s);if(a<t){let l=new I;cl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class extends Dt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends Dt{constructor(e,t,n=vi,i,r,o,a=kt,l=kt,c,u=fs,h=1){if(u!==fs&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fr=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ui=class s extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let T=p*d-o;for(let S=0;S<c;S++){let x=S*h-r;_.push(x,-T,0),g.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let S=T+c*p,x=T+c*(p+1),C=T+1+c*(p+1),w=T+1+c*p;f.push(S,x,w),f.push(x,C,w)}this.setIndex(f),this.setAttribute("position",new cn(_,3)),this.setAttribute("normal",new cn(g,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var xn=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function so(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ef(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function mh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Qn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ol:r=e,a=2*t-n;break;case al:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:o=e,l=2*n-t;break;case al:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,T=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,S=(-1-f)*m+(1.5+f)*g+.5*_,x=f*m-f*g;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+T*o[c+C]+S*o[l+C]+x*o[h+C];return r}},vo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},bo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Li:t=this.InterpolantFactoryMethodDiscrete;break;case Di:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Li;case this.InterpolantFactoryMethodLinear:return Di;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Mf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Di;var ei=class extends tn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Li;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};pr.prototype.ValueTypeName="color";var On=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};On.prototype.ValueTypeName="number";var So=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bn=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends tn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Li;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};kn.prototype.ValueTypeName="vector";var mr=class{constructor(e="",t=-1,n=[],i=eh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(wf(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Ef(l);l=vu(l,1,u),c=vu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new On(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,_,g){if(f.length!==0){let m=[],p=[];mh(f,m,p,_),m.length!==0&&g.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},_;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let g=0;g<d[_].morphTargets.length;g++)f[d[_].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let T=0;T!==d[_].morphTargets.length;++T){let S=d[_];m.push(S.time),p.push(S.morphTarget===g?1:0)}i.push(new On(".morphTargetInfluence["+g+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(kn,f+".position",d,"pos",i),n(Bn,f+".quaternion",d,"rot",i),n(kn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return On;case"vector":case"vector2":case"vector3":case"vector4":return kn;case"color":return pr;case"quaternion":return Bn;case"bool":case"boolean":return ei;case"string":return ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tf(s.type);if(s.times===void 0){let t=[],n=[];mh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Nn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Mo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gh=new Mo,zn=class{constructor(e){this.manager=e!==void 0?e:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},ul=class extends Error{constructor(e,t){super(e),this.response=t}},Ms=class extends zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Nn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=jn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0,g=0,m=new ReadableStream({start(p){T();function T(){h.read().then(({done:S,value:x})=>{if(S)p.close();else{g+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let w=0,L=u.length;w<L;w++){let N=u[w];N.onProgress&&N.onProgress(C)}p.enqueue(x),T()}},S=>{p.error(S)})}}});return new Response(m)}else throw new ul(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{Nn.add(`file:${e}`,c);let u=jn[e];delete jn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=jn[e];if(u===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var us=new WeakMap,Eo=class extends zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Nn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=us.get(o);h===void 0&&(h=[],us.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ps("img");function l(){u(),t&&t(this);let h=us.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}us.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Nn.remove(`image:${e}`);let d=us.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(h)}us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Nn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var gr=class extends zn{constructor(e){super(e)}load(e,t,n,i){let r=new Dt,o=new Eo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Oi=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_r=class extends Oi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tl=new Ke,bu=new I,Su=new I,yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(bu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=class extends yr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ni*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xr=class extends Oi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mu=new Ke,Ys=new I,nl=new I,dl=class extends yr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ys),nl.copy(n.position),nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nl),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,n.coordinateSystem,n.reversedDepth)}},Vn=class extends Oi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ni=class extends nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends yr{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Oi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var il=new WeakMap,vr=class extends zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Nn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(il.has(o)===!0)i&&i(il.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Nn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),il.set(l,c),Nn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Nn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var To=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ul="\\[\\]\\.:\\/",Af=new RegExp("["+Ul+"]","g"),Ol="[^"+Ul+"]",Rf="[^"+Ul.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Ol),If=/(WCOD+)?/.source.replace("WCOD",Rf),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),Df=new RegExp("^"+Cf+If+Pf+Lf+"$"),Nf=["material","materials","bones","map"],pl=class{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Df.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=pl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G0=new Float32Array(1);var Es=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var br=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Bl(s,e,t,n){let i=Ff(n);switch(t){case wl:return s*e;case zo:return s*e/i.components*i.byteLength;case Vo:return s*e/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case Al:return s*e*3/i.components*i.byteLength;case fn:return s*e*4/i.components*i.byteLength;case Go:return s*e*4/i.components*i.byteLength;case Mr:case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tr:case wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(s,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(s,8)*Math.max(e,8)/2;case Ko:case Zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case la:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ca:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ha:case da:case fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pa:case ma:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ga:case _a:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ff(s){switch(s){case Ln:case Sl:return{byteLength:1,components:1};case ws:case Ml:case As:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case vi:case Oo:case vn:return{byteLength:4,components:1};case El:case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Of(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let g=h[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Op=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,og=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,ug=`#define TOON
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
}`,hg=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bf,alphahash_pars_fragment:kf,alphamap_fragment:zf,alphamap_pars_fragment:Vf,alphatest_fragment:Hf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Kf,beginnormal_vertex:Zf,bsdfs:jf,iridescence_fragment:$f,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:op,common:ap,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:up,displacementmap_vertex:hp,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:_p,envmap_pars_fragment:yp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Ip,envmap_vertex:vp,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:Mp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:wp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Up,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:kp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:jp,morphcolor_vertex:$p,morphnormal_vertex:Jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:um,opaque_fragment:hm,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:Mm,skinning_pars_vertex:Em,skinning_vertex:Tm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Im,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Um,background_vert:Om,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Hm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:Ym,equirect_frag:Km,linedashed_vert:Zm,linedashed_frag:jm,meshbasic_vert:$m,meshbasic_frag:Jm,meshlambert_vert:Qm,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:ug,points_vert:hg,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},ge={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Gn={basic:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Wt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Wt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Wt([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Wt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Wt([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Wt([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Wt([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Wt([ge.lights,ge.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Gn.physical={uniforms:Wt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ya={r:0,b:0,g:0},Gi=new Rn,_g=new Ke;function yg(s,e,t,n,i,r,o){let a=new ke(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function _(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function g(S){let x=!1,C=_(S);C===null?p(a,l):C&&C.isColor&&(p(C,1),x=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,x){let C=_(x);C&&(C.isCubeTexture||C.mapping===Sr)?(u===void 0&&(u=new bt(new Cn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Hi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Gi)),u.material.toneMapped=et.getTransfer(C.colorSpace)!==ot,(h!==C||d!==C.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new bt(new Ui(2,2),new In({name:"BackgroundMaterial",uniforms:Hi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=et.getTransfer(C.colorSpace)!==ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(ya,Fl(s)),n.buffers.color.setClear(ya.r,ya.g,ya.b,x,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m,dispose:T}}function xg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,P,U,V,Y){let $=!1,Z=h(V,U,P);r!==Z&&(r=Z,c(r.object)),$=f(v,V,U,Y),$&&_(v,V,U,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(v,P,U,V),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function h(v,P,U){let V=U.wireframe===!0,Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let Z=$[V];return Z===void 0&&(Z=d(l()),$[V]=Z),Z}function d(v){let P=[],U=[],V=[];for(let Y=0;Y<t;Y++)P[Y]=0,U[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:V,object:v,attributes:{},index:null}}function f(v,P,U,V){let Y=r.attributes,$=P.attributes,Z=0,se=U.getAttributes();for(let G in se)if(se[G].location>=0){let me=Y[G],Ee=$[G];if(Ee===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor)),me===void 0||me.attribute!==Ee||Ee&&me.data!==Ee.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function _(v,P,U,V){let Y={},$=P.attributes,Z=0,se=U.getAttributes();for(let G in se)if(se[G].location>=0){let me=$[G];me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let Ee={};Ee.attribute=me,me&&me.data&&(Ee.data=me.data),Y[G]=Ee,Z++}r.attributes=Y,r.attributesNum=Z,r.index=V}function g(){let v=r.newAttributes;for(let P=0,U=v.length;P<U;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let U=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;U[v]=1,V[v]===0&&(s.enableVertexAttribArray(v),V[v]=1),Y[v]!==P&&(s.vertexAttribDivisor(v,P),Y[v]=P)}function T(){let v=r.newAttributes,P=r.enabledAttributes;for(let U=0,V=P.length;U<V;U++)P[U]!==v[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function S(v,P,U,V,Y,$,Z){Z===!0?s.vertexAttribIPointer(v,P,U,Y,$):s.vertexAttribPointer(v,P,U,V,Y,$)}function x(v,P,U,V){g();let Y=V.attributes,$=U.getAttributes(),Z=P.defaultAttributeValues;for(let se in $){let G=$[se];if(G.location>=0){let de=Y[se];if(de===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),de!==void 0){let me=de.normalized,Ee=de.itemSize,J=e.get(de);if(J===void 0)continue;let ue=J.buffer,Ne=J.type,Ae=J.bytesPerElement,K=Ne===s.INT||Ne===s.UNSIGNED_INT||de.gpuType===Oo;if(de.isInterleavedBufferAttribute){let j=de.data,le=j.stride,Ue=de.offset;if(j.isInstancedInterleavedBuffer){for(let De=0;De<G.locationSize;De++)p(G.location+De,j.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let De=0;De<G.locationSize;De++)m(G.location+De);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let De=0;De<G.locationSize;De++)S(G.location+De,Ee/G.locationSize,Ne,me,le*Ae,(Ue+Ee/G.locationSize*De)*Ae,K)}else{if(de.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,de.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let j=0;j<G.locationSize;j++)m(G.location+j);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let j=0;j<G.locationSize;j++)S(G.location+j,Ee/G.locationSize,Ne,me,Ee*Ae,Ee/G.locationSize*j*Ae,K)}}else if(Z!==void 0){let me=Z[se];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(G.location,me);break;case 3:s.vertexAttrib3fv(G.location,me);break;case 4:s.vertexAttrib4fv(G.location,me);break;default:s.vertexAttrib1fv(G.location,me)}}}}T()}function C(){N();for(let v in n){let P=n[v];for(let U in P){let V=P[U];for(let Y in V)u(V[Y].object),delete V[Y];delete P[U]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let U in P){let V=P[U];for(let Y in V)u(V[Y].object),delete V[Y];delete P[U]}delete n[v.id]}function L(v){for(let P in n){let U=n[P];if(U[v.id]===void 0)continue;let V=U[v.id];for(let Y in V)u(V[Y].object),delete V[Y];delete U[v.id]}}function N(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function vg(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==fn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let N=L===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ln&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==vn&&!N)}function l(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:w}}function Sg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Et,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||_===null||_.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,S=T*4,x=p.clippingState||null;l.value=x,x=u(_,d,S,f);for(let C=0;C!==S;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==g;++S,x+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Mg(s){let e=new WeakMap;function t(o,a){return a===No?o.mapping=ki:a===Fo&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===No||a===Fo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new po(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ls=4,_h=[.125,.215,.35,.446,.526,.582],qi=20,kl=new ni,yh=new ke,zl=null,Vl=0,Hl=0,Gl=!1,Xi=(1+Math.sqrt(5))/2,Ps=1/Xi,xh=[new I(-Xi,Ps,0),new I(Xi,Ps,0),new I(-Ps,0,Xi),new I(Ps,0,Xi),new I(0,Xi,-Ps),new I(0,Xi,Ps),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Eg=new I,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Eg}=r;zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,Vl,Hl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:As,format:fn,colorSpace:zt,depthBuffer:!1},i=vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(r)),this._blurMaterial=wg(r,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,n,i,r){let l=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(yh),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new un({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new bt(new Cn,g),p=!1,T=e.background;T?T.isColor&&(g.color.copy(T),e.background=null,p=!0):(g.color.copy(yh),p=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let C=this._cubeSize;xa(i,x*C,S>2?C:0,C,C),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ki||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;xa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xh[(i-r-1)%xh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new bt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qi-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);let p=[],T=0;for(let L=0;L<qi;++L){let N=L/g,E=Math.exp(-N*N/2);p.push(E),L===0?T+=E:L<m&&(T+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;let x=this._sizeLods[i],C=3*x*(i>S-Ls?i-S+Ls:0),w=4*(this._cubeSize-x);xa(t,C,w,3*x,2*x),l.setRenderTarget(t),l.render(h,kl)}};function Tg(s){let e=[],t=[],n=[],i=s,r=s-Ls+1+_h.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Ls?l=_h[o-s+Ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,m=2,p=1,T=new Float32Array(g*_*f),S=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let w=0;w<f;w++){let L=w%3*2/3-1,N=w>2?0:-1,E=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];T.set(E,g*_*w),S.set(d,m*_*w);let v=[w,w,w,w,w,w];x.set(v,p*_*w)}let C=new Pt;C.setAttribute("position",new Ct(T,g)),C.setAttribute("uv",new Ct(S,m)),C.setAttribute("faceIndex",new Ct(x,p)),e.push(C),i>Ls&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vh(s,e,t){let n=new Un(s,e,t);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function wg(s,e,t){let n=new Float32Array(qi),i=new I(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function bh(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Sh(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Ag(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===No||l===Fo,u=l===ki||l===zi;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ba(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new ba(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cg(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,_=h.attributes.position,g=0;if(f!==null){let T=f.array;g=f.version;for(let S=0,x=T.length;S<x;S+=3){let C=T[S+0],w=T[S+1],L=T[S+2];d.push(C,w,w,L,L,C)}}else if(_!==void 0){let T=_.array;g=_.version;for(let S=0,x=T.length/3-1;S<x;S+=3){let C=S+0,w=S+1,L=S+2;d.push(C,w,w,L,L,C)}}else return;let m=new(Nl(d)?tr:er)(d,1);m.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ig(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,_);let p=0;for(let T=0;T<_;T++)p+=f[T]*g[T];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Pg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Lg(s,e,t){let n=new WeakMap,i=new it;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;f===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let x=a.attributes.position.count*S,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*C*4*h),L=new Js(w,x,C,h);L.type=vn,L.needsUpdate=!0;let N=S*4;for(let v=0;v<h;v++){let P=m[v],U=p[v],V=T[v],Y=x*C*4*v;for(let $=0;$<P.count;$++){let Z=$*N;f===!0&&(i.fromBufferAttribute(P,$),w[Y+Z+0]=i.x,w[Y+Z+1]=i.y,w[Y+Z+2]=i.z,w[Y+Z+3]=0),_===!0&&(i.fromBufferAttribute(U,$),w[Y+Z+4]=i.x,w[Y+Z+5]=i.y,w[Y+Z+6]=i.z,w[Y+Z+7]=0),g===!0&&(i.fromBufferAttribute(V,$),w[Y+Z+8]=i.x,w[Y+Z+9]=i.y,w[Y+Z+10]=i.z,w[Y+Z+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:L,size:new Be(x,C)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Dg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Vh=new Dt,Mh=new dr(1,1),Hh=new Js,Gh=new ho,Wh=new ir,Eh=[],Th=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function Ns(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Eh[i];if(r===void 0&&(r=new Float32Array(i),Eh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ma(s,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ng(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function Ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function Og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function Bg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Rh.set(n),s.uniformMatrix2fv(this.addr,!1,Rh),Ft(t,n)}}function kg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Ah.set(n),s.uniformMatrix3fv(this.addr,!1,Ah),Ft(t,n)}}function zg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;wh.set(n),s.uniformMatrix4fv(this.addr,!1,wh),Ft(t,n)}}function Vg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function Gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function Xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function Kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function Zg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Mh.compareFunction=Pl,r=Mh):r=Vh,t.setTexture2D(e||r,i)}function jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gh,i)}function $g(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wh,i)}function Jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hh,i)}function Qg(s){switch(s){case 5126:return Ng;case 35664:return Fg;case 35665:return Ug;case 35666:return Og;case 35674:return Bg;case 35675:return kg;case 35676:return zg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function e_(s,e){s.uniform1fv(this.addr,e)}function t_(s,e){let t=Ns(e,this.size,2);s.uniform2fv(this.addr,t)}function n_(s,e){let t=Ns(e,this.size,3);s.uniform3fv(this.addr,t)}function i_(s,e){let t=Ns(e,this.size,4);s.uniform4fv(this.addr,t)}function s_(s,e){let t=Ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function r_(s,e){let t=Ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function o_(s,e){let t=Ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function a_(s,e){s.uniform1iv(this.addr,e)}function l_(s,e){s.uniform2iv(this.addr,e)}function c_(s,e){s.uniform3iv(this.addr,e)}function u_(s,e){s.uniform4iv(this.addr,e)}function h_(s,e){s.uniform1uiv(this.addr,e)}function d_(s,e){s.uniform2uiv(this.addr,e)}function f_(s,e){s.uniform3uiv(this.addr,e)}function p_(s,e){s.uniform4uiv(this.addr,e)}function m_(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Vh,r[o])}function g_(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gh,r[o])}function __(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Wh,r[o])}function y_(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Hh,r[o])}function x_(s){switch(s){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qg(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Ch(s,e){s.seq.push(e),s.map[e.id]=e}function v_(s,e,t){let n=s.name,i=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ch(t,c===void 0?new Xl(a,s,e):new ql(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Yl(a),Ch(t,h)),t=h}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);v_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ih(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var b_=37297,S_=0;function M_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ph=new Ye;function E_(s){et._getMatrix(Ph,et.workingColorSpace,s);let e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case js:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Lh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M_(s.getShaderSource(e),a)}else return r}function T_(s,e){let t=E_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(s,e){let t;switch(e){case Yu:t="Linear";break;case Ku:t="Reinhard";break;case Zu:t="Cineon";break;case Do:t="ACESFilmic";break;case $u:t="AgX";break;case Ju:t="Neutral";break;case ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new I;function A_(){et.getLuminanceCoefficients(va);let s=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function C_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Rr(s){return s!==""}function Dh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(s){return s.replace(P_,D_)}var L_=new Map;function D_(s,e){let t=je[e];if(t===void 0){let n=L_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(s){return s.replace(N_,F_)}function F_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function O_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ki:case zi:e="ENVMAP_TYPE_CUBE";break;case Sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zi:e="ENVMAP_MODE_REFRACTION";break}return e}function k_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function z_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=U_(t),c=O_(t),u=B_(t),h=k_(t),d=z_(t),f=R_(t),_=C_(r),g=i.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(m=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?je.tonemapping_pars_fragment:"",t.toneMapping!==ri?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Kl(o),o=Dh(o,t),o=Nh(o,t),a=Kl(a),a=Dh(a,t),a=Nh(a,t),o=Fh(o),a=Fh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=T+m+o,x=T+p+a,C=Ih(i,i.VERTEX_SHADER,S),w=Ih(i,i.FRAGMENT_SHADER,x);i.attachShader(g,C),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function L(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",V=i.getShaderInfoLog(C)||"",Y=i.getShaderInfoLog(w)||"",$=U.trim(),Z=V.trim(),se=Y.trim(),G=!0,de=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,w);else{let me=Lh(i,C,"vertex"),Ee=Lh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+me+`
`+Ee)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Z===""||se==="")&&(de=!1);de&&(P.diagnostics={runnable:G,programLog:$,vertexShader:{log:Z,prefix:m},fragmentShader:{log:se,prefix:p}})}i.deleteShader(C),i.deleteShader(w),N=new Ds(i,g),E=I_(i,g)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,b_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}var H_=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jl(e),t.set(e,n)),n}},jl=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function G_(s,e,t,n,i,r,o){let a=new Qs,l=new Zl,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,v,P,U,V){let Y=U.fog,$=V.geometry,Z=E.isMeshStandardMaterial?U.environment:null,se=(E.isMeshStandardMaterial?t:e).get(E.envMap||Z),G=se&&se.mapping===Sr?se.image.height:null,de=_[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=me!==void 0?me.length:0,J=0;$.morphAttributes.position!==void 0&&(J=1),$.morphAttributes.normal!==void 0&&(J=2),$.morphAttributes.color!==void 0&&(J=3);let ue,Ne,Ae,K;if(de){let Xe=Gn[de];ue=Xe.vertexShader,Ne=Xe.fragmentShader}else ue=E.vertexShader,Ne=E.fragmentShader,l.update(E),Ae=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);let j=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Ue=V.isInstancedMesh===!0,De=V.isBatchedMesh===!0,Ze=!!E.map,_t=!!E.matcap,R=!!se,dt=!!E.aoMap,ne=!!E.lightMap,Ve=!!E.bumpMap,Se=!!E.normalMap,Q=!!E.displacementMap,Re=!!E.emissiveMap,_e=!!E.metalnessMap,yt=!!E.roughnessMap,pt=E.anisotropy>0,A=E.clearcoat>0,y=E.dispersion>0,F=E.iridescence>0,W=E.sheen>0,te=E.transmission>0,q=pt&&!!E.anisotropyMap,k=A&&!!E.clearcoatMap,ce=A&&!!E.clearcoatNormalMap,Te=A&&!!E.clearcoatRoughnessMap,we=F&&!!E.iridescenceMap,re=F&&!!E.iridescenceThicknessMap,ye=W&&!!E.sheenColorMap,Fe=W&&!!E.sheenRoughnessMap,Ce=!!E.specularMap,pe=!!E.specularColorMap,qe=!!E.specularIntensityMap,D=te&&!!E.transmissionMap,oe=te&&!!E.thicknessMap,he=!!E.gradientMap,be=!!E.alphaMap,ie=E.alphaTest>0,ee=!!E.alphaHash,ve=!!E.extensions,Ge=ri;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=s.toneMapping);let at={shaderID:de,shaderType:E.type,shaderName:E.name,vertexShader:ue,fragmentShader:Ne,defines:E.defines,customVertexShaderID:Ae,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:De,batchingColor:De&&V._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&V.instanceColor!==null,instancingMorph:Ue&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:zt,alphaToCoverage:!!E.alphaToCoverage,map:Ze,matcap:_t,envMap:R,envMapMode:R&&se.mapping,envMapCubeUVHeight:G,aoMap:dt,lightMap:ne,bumpMap:Ve,normalMap:Se,displacementMap:d&&Q,emissiveMap:Re,normalMapObjectSpace:Se&&E.normalMapType===ih,normalMapTangentSpace:Se&&E.normalMapType===Il,metalnessMap:_e,roughnessMap:yt,anisotropy:pt,anisotropyMap:q,clearcoat:A,clearcoatMap:k,clearcoatNormalMap:ce,clearcoatRoughnessMap:Te,dispersion:y,iridescence:F,iridescenceMap:we,iridescenceThicknessMap:re,sheen:W,sheenColorMap:ye,sheenRoughnessMap:Fe,specularMap:Ce,specularColorMap:pe,specularIntensityMap:qe,transmission:te,transmissionMap:D,thicknessMap:oe,gradientMap:he,opaque:E.transparent===!1&&E.blending===Ii&&E.alphaToCoverage===!1,alphaMap:be,alphaTest:ie,alphaHash:ee,combine:E.combine,mapUv:Ze&&g(E.map.channel),aoMapUv:dt&&g(E.aoMap.channel),lightMapUv:ne&&g(E.lightMap.channel),bumpMapUv:Ve&&g(E.bumpMap.channel),normalMapUv:Se&&g(E.normalMap.channel),displacementMapUv:Q&&g(E.displacementMap.channel),emissiveMapUv:Re&&g(E.emissiveMap.channel),metalnessMapUv:_e&&g(E.metalnessMap.channel),roughnessMapUv:yt&&g(E.roughnessMap.channel),anisotropyMapUv:q&&g(E.anisotropyMap.channel),clearcoatMapUv:k&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&g(E.sheenRoughnessMap.channel),specularMapUv:Ce&&g(E.specularMap.channel),specularColorMapUv:pe&&g(E.specularColorMap.channel),specularIntensityMapUv:qe&&g(E.specularIntensityMap.channel),transmissionMapUv:D&&g(E.transmissionMap.channel),thicknessMapUv:oe&&g(E.thicknessMap.channel),alphaMapUv:be&&g(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Se||pt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(Ze||be),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:V.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ze&&E.map.isVideoTexture===!0&&et.getTransfer(E.map.colorSpace)===ot,decodeVideoTextureEmissive:Re&&E.emissiveMap.isVideoTexture===!0&&et.getTransfer(E.emissiveMap.colorSpace)===ot,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Lt,flipSided:E.side===jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ve&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)v.push(P),v.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(T(v,E),S(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function T(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function S(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let v=_[E.type],P;if(v){let U=Gn[v];P=ph.clone(U.uniforms)}else P=E.uniforms;return P}function C(E,v){let P;for(let U=0,V=u.length;U<V;U++){let Y=u[U];if(Y.cacheKey===v){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new V_(s,v,E,r),u.push(P)),P}function w(E){if(--E.usedTimes===0){let v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function L(E){l.remove(E)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:L,programs:u,dispose:N}}function W_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function X_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,_,g,m){let p=o(h,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,_,g,m){let p=o(h,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||X_),n.length>1&&n.sort(d||Oh),i.length>1&&i.sort(d||Oh)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function q_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Bh,s.set(n,[o])):i>=r.length?(o=new Bh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Y_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function K_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Z_=0;function j_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $_(s){let e=new Y_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Ke,o=new Ke;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,T=0,S=0,x=0,C=0,w=0,L=0;c.sort(j_);for(let E=0,v=c.length;E<v;E++){let P=c[E],U=P.color,V=P.intensity,Y=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*V,h+=U.g*V,d+=U.b*V;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],V);L++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,G=t.get(P);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=Z,f++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(V),Z.distance=Y,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[g]=Z;let se=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,se.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=se.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=$,x++}g++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(U).multiplyScalar(V),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Z,m++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let se=P.shadow,G=t.get(P);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,G.shadowCameraNear=se.camera.near,G.shadowCameraFar=se.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=P.shadow.matrix,S++}n.point[_]=Z,_++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(V),Z.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[p]=Z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==_||N.spotLength!==g||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==T||N.numPointShadows!==S||N.numSpotShadows!==x||N.numSpotMaps!==C||N.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=L,N.directionalLength=f,N.pointLength=_,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=T,N.numPointShadows=S,N.numSpotShadows=x,N.numSpotMaps=C,N.numLightProbes=L,n.version=Z_++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0,m=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let S=c[p];if(S.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(S.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function kh(s){let e=new $_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function J_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new kh(s),e.set(i,[a])):r>=o.length?(a=new kh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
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
}`;function t0(s,e,t){let n=new bs,i=new Be,r=new Be,o=new it,a=new _o({depthPacking:nh}),l=new yo,c={},u=t.maxTextureSize,h={[Jt]:jt,[jt]:Jt,[Lt]:Lt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Q_,fragmentShader:e0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Pt;_.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new bt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(w,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let E=s.getRenderTarget(),v=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(si),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==Hn&&this.type===Hn,Y=p===Hn&&this.type!==Hn;for(let $=0,Z=w.length;$<Z;$++){let se=w[$],G=se.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let de=G.getFrameExtents();if(i.multiply(de),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/de.x),i.x=r.x*de.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/de.y),i.y=r.y*de.y,G.mapSize.y=r.y)),G.map===null||V===!0||Y===!0){let Ee=this.type!==Hn?{minFilter:kt,magFilter:kt}:{};G.map!==null&&G.map.dispose(),G.map=new Un(i.x,i.y,Ee),G.map.texture.name=se.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let me=G.getViewportCount();for(let Ee=0;Ee<me;Ee++){let J=G.getViewport(Ee);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(o),G.updateMatrices(se,Ee),n=G.getFrustum(),x(L,N,G.camera,se,this.type)}G.isPointLightShadow!==!0&&this.type===Hn&&T(G,N),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,v,P)};function T(w,L){let N=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Un(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(L,null,N,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(L,null,N,f,g,null)}function S(w,L,N,E){let v=null,P=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)v=P;else if(v=N.isPointLight===!0?l:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let U=v.uuid,V=L.uuid,Y=c[U];Y===void 0&&(Y={},c[U]=Y);let $=Y[V];$===void 0&&($=v.clone(),Y[V]=$,L.addEventListener("dispose",C)),v=$}if(v.visible=L.visible,v.wireframe=L.wireframe,E===Hn?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:h[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=N}return v}function x(w,L,N,E,v){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let V=e.update(w),Y=w.material;if(Array.isArray(Y)){let $=V.groups;for(let Z=0,se=$.length;Z<se;Z++){let G=$[Z],de=Y[G.materialIndex];if(de&&de.visible){let me=S(w,de,E,v);w.onBeforeShadow(s,w,L,N,V,me,G),s.renderBufferDirect(N,null,V,me,w,G),w.onAfterShadow(s,w,L,N,V,me,G)}}}else if(Y.visible){let $=S(w,Y,E,v);w.onBeforeShadow(s,w,L,N,V,$,null),s.renderBufferDirect(N,null,V,$,w,null),w.onAfterShadow(s,w,L,N,V,$,null)}}let U=w.children;for(let V=0,Y=U.length;V<Y;V++)x(U[V],L,N,E,v)}function C(w){w.target.removeEventListener("dispose",C);for(let N in c){let E=c[N],v=w.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var n0={[wo]:Ao,[Ro]:Po,[Co]:Lo,[Pi]:Io,[Ao]:wo,[Po]:Ro,[Lo]:Co,[Io]:Pi};function i0(s,e){function t(){let D=!1,oe=new it,he=null,be=new it(0,0,0,0);return{setMask:function(ie){he!==ie&&!D&&(s.colorMask(ie,ie,ie,ie),he=ie)},setLocked:function(ie){D=ie},setClear:function(ie,ee,ve,Ge,at){at===!0&&(ie*=Ge,ee*=Ge,ve*=Ge),oe.set(ie,ee,ve,Ge),be.equals(oe)===!1&&(s.clearColor(ie,ee,ve,Ge),be.copy(oe))},reset:function(){D=!1,he=null,be.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,he=null,be=null,ie=null;return{setReversed:function(ee){if(oe!==ee){let ve=e.get("EXT_clip_control");ee?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let Ge=ie;ie=null,this.setClear(Ge)}},getReversed:function(){return oe},setTest:function(ee){ee?j(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ee){he!==ee&&!D&&(s.depthMask(ee),he=ee)},setFunc:function(ee){if(oe&&(ee=n0[ee]),be!==ee){switch(ee){case wo:s.depthFunc(s.NEVER);break;case Ao:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case Pi:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Io:s.depthFunc(s.GEQUAL);break;case Po:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=ee}},setLocked:function(ee){D=ee},setClear:function(ee){ie!==ee&&(oe&&(ee=1-ee),s.clearDepth(ee),ie=ee)},reset:function(){D=!1,he=null,be=null,ie=null,oe=!1}}}function i(){let D=!1,oe=null,he=null,be=null,ie=null,ee=null,ve=null,Ge=null,at=null;return{setTest:function(Xe){D||(Xe?j(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!D&&(s.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,mn,sn){(he!==Xe||be!==mn||ie!==sn)&&(s.stencilFunc(Xe,mn,sn),he=Xe,be=mn,ie=sn)},setOp:function(Xe,mn,sn){(ee!==Xe||ve!==mn||Ge!==sn)&&(s.stencilOp(Xe,mn,sn),ee=Xe,ve=mn,Ge=sn)},setLocked:function(Xe){D=Xe},setClear:function(Xe){at!==Xe&&(s.clearStencil(Xe),at=Xe)},reset:function(){D=!1,oe=null,he=null,be=null,ie=null,ee=null,ve=null,Ge=null,at=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,S=null,x=null,C=null,w=null,L=new ke(0,0,0),N=0,E=!1,v=null,P=null,U=null,V=null,Y=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,se=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=se>=1):G.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=se>=2);let de=null,me={},Ee=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),ue=new it().fromArray(Ee),Ne=new it().fromArray(J);function Ae(D,oe,he,be){let ie=new Uint8Array(4),ee=s.createTexture();s.bindTexture(D,ee),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ve=0;ve<he;ve++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,ie):s.texImage2D(oe+ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ie);return ee}let K={};K[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(Pi),Ve(!1),Se(ml),j(s.CULL_FACE),dt(si);function j(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function le(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Ue(D,oe){return h[D]!==oe?(s.bindFramebuffer(D,oe),h[D]=oe,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function De(D,oe){let he=f,be=!1;if(D){he=d.get(oe),he===void 0&&(he=[],d.set(oe,he));let ie=D.textures;if(he.length!==ie.length||he[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,ve=ie.length;ee<ve;ee++)he[ee]=s.COLOR_ATTACHMENT0+ee;he.length=ie.length,be=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,be=!0);be&&s.drawBuffers(he)}function Ze(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let _t={[mi]:s.FUNC_ADD,[Ru]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};_t[Iu]=s.MIN,_t[Pu]=s.MAX;let R={[Lu]:s.ZERO,[Du]:s.ONE,[Nu]:s.SRC_COLOR,[oo]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Bu]:s.DST_COLOR,[Uu]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[ao]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[Vu]:s.CONSTANT_COLOR,[Hu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,oe,he,be,ie,ee,ve,Ge,at,Xe){if(D===si){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(j(s.BLEND),g=!0),D!==Au){if(D!==m||Xe!==E){if((p!==mi||x!==mi)&&(s.blendEquation(s.FUNC_ADD),p=mi,x=mi),Xe)switch(D){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _l:s.blendFunc(s.ONE,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _l:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,S=null,C=null,w=null,L.set(0,0,0),N=0,m=D,E=Xe}return}ie=ie||oe,ee=ee||he,ve=ve||be,(oe!==p||ie!==x)&&(s.blendEquationSeparate(_t[oe],_t[ie]),p=oe,x=ie),(he!==T||be!==S||ee!==C||ve!==w)&&(s.blendFuncSeparate(R[he],R[be],R[ee],R[ve]),T=he,S=be,C=ee,w=ve),(Ge.equals(L)===!1||at!==N)&&(s.blendColor(Ge.r,Ge.g,Ge.b,at),L.copy(Ge),N=at),m=D,E=!1}function ne(D,oe){D.side===Lt?le(s.CULL_FACE):j(s.CULL_FACE);let he=D.side===jt;oe&&(he=!he),Ve(he),D.blending===Ii&&D.transparent===!1?dt(si):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let be=D.stencilWrite;a.setTest(be),be&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(D){v!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),v=D)}function Se(D){D!==Eu?(j(s.CULL_FACE),D!==P&&(D===ml?s.cullFace(s.BACK):D===Tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),P=D}function Q(D){D!==U&&(Z&&s.lineWidth(D),U=D)}function Re(D,oe,he){D?(j(s.POLYGON_OFFSET_FILL),(V!==oe||Y!==he)&&(s.polygonOffset(oe,he),V=oe,Y=he)):le(s.POLYGON_OFFSET_FILL)}function _e(D){D?j(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function yt(D){D===void 0&&(D=s.TEXTURE0+$-1),de!==D&&(s.activeTexture(D),de=D)}function pt(D,oe,he){he===void 0&&(de===null?he=s.TEXTURE0+$-1:he=de);let be=me[he];be===void 0&&(be={type:void 0,texture:void 0},me[he]=be),(be.type!==D||be.texture!==oe)&&(de!==he&&(s.activeTexture(he),de=he),s.bindTexture(D,oe||K[D]),be.type=D,be.texture=oe)}function A(){let D=me[de];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(D){ue.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ue.copy(D))}function Fe(D){Ne.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ne.copy(D))}function Ce(D,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let be=he.get(D);be===void 0&&(be=s.getUniformBlockIndex(oe,D.name),he.set(D,be))}function pe(D,oe){let be=c.get(oe).get(D);l.get(oe)!==be&&(s.uniformBlockBinding(oe,be,D.__bindingPointIndex),l.set(oe,be))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},de=null,me={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,S=null,x=null,C=null,w=null,L=new ke(0,0,0),N=0,E=!1,v=null,P=null,U=null,V=null,Y=null,ue.set(0,0,s.canvas.width,s.canvas.height),Ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:le,bindFramebuffer:Ue,drawBuffers:De,useProgram:Ze,setBlending:dt,setMaterial:ne,setFlipSided:Ve,setCullFace:Se,setLineWidth:Q,setPolygonOffset:Re,setScissorTest:_e,activeTexture:yt,bindTexture:pt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:we,texImage3D:re,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:ce,texStorage3D:Te,texSubImage2D:W,texSubImage3D:te,compressedTexSubImage2D:q,compressedTexSubImage3D:k,scissor:ye,viewport:Fe,reset:qe}}function s0(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,y){return f?new OffscreenCanvas(A,y):ps("canvas")}function g(A,y,F){let W=1,te=pt(A);if((te.width>F||te.height>F)&&(W=F/Math.max(te.width,te.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(W*te.width),k=Math.floor(W*te.height);h===void 0&&(h=_(q,k));let ce=y?_(q,k):h;return ce.width=q,ce.height=k,ce.getContext("2d").drawImage(A,0,0,q,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+q+"x"+k+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,y,F,W,te=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=y;if(y===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),y===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),y===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),y===s.RGBA){let k=te?js:et.getTransfer(W);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=k===ot?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(A,y){let F;return A?y===null||y===vi||y===Rs?F=s.DEPTH24_STENCIL8:y===vn?F=s.DEPTH32F_STENCIL8:y===ws&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===Rs?F=s.DEPTH_COMPONENT24:y===vn?F=s.DEPTH_COMPONENT32F:y===ws&&(F=s.DEPTH_COMPONENT16),F}function C(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Kt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),N(y),y.isVideoTexture&&u.delete(y)}function L(A){let y=A.target;y.removeEventListener("dispose",L),v(y)}function N(A){let y=n.get(A);if(y.__webglInit===void 0)return;let F=A.source,W=d.get(F);if(W){let te=W[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(A),Object.keys(W).length===0&&d.delete(F)}n.remove(A)}function E(A){let y=n.get(A);s.deleteTexture(y.__webglTexture);let F=A.source,W=d.get(F);delete W[y.__cacheKey],o.memory.textures--}function v(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let te=0;te<y.__webglFramebuffer[W].length;te++)s.deleteFramebuffer(y.__webglFramebuffer[W][te]);else s.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)s.deleteFramebuffer(y.__webglFramebuffer[W]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=A.textures;for(let W=0,te=F.length;W<te;W++){let q=n.get(F[W]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[W])}n.remove(A)}let P=0;function U(){P=0}function V(){let A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function Y(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function $(A,y){let F=n.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,A,y);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function Z(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){K(F,A,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function se(A,y){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){K(F,A,y);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function G(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){j(F,A,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}let de={[gi]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[ds]:s.MIRRORED_REPEAT},me={[kt]:s.NEAREST,[Uo]:s.NEAREST_MIPMAP_NEAREST,[Vi]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[Ts]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},Ee={[sh]:s.NEVER,[uh]:s.ALWAYS,[rh]:s.LESS,[Pl]:s.LEQUAL,[oh]:s.EQUAL,[ch]:s.GEQUAL,[ah]:s.GREATER,[lh]:s.NOTEQUAL};function J(A,y){if(y.type===vn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Kt||y.magFilter===Ts||y.magFilter===Vi||y.magFilter===Pn||y.minFilter===Kt||y.minFilter===Ts||y.minFilter===Vi||y.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,de[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,de[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,de[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,me[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===kt||y.minFilter!==Vi&&y.minFilter!==Pn||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ue(A,y){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let W=y.source,te=d.get(W);te===void 0&&(te={},d.set(W,te));let q=Y(y);if(q!==A.__cacheKey){te[q]===void 0&&(te[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[q].usedTimes++;let k=te[A.__cacheKey];k!==void 0&&(te[A.__cacheKey].usedTimes--,k.usedTimes===0&&E(y)),A.__cacheKey=q,A.__webglTexture=te[q].texture}return F}function Ne(A,y,F){return Math.floor(Math.floor(A/F)/y)}function Ae(A,y,F,W){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,F,W,y.data);else{q.sort((re,ye)=>re.start-ye.start);let k=0;for(let re=1;re<q.length;re++){let ye=q[k],Fe=q[re],Ce=ye.start+ye.count,pe=Ne(Fe.start,y.width,4),qe=Ne(ye.start,y.width,4);Fe.start<=Ce+1&&pe===qe&&Ne(Fe.start+Fe.count-1,y.width,4)===pe?ye.count=Math.max(ye.count,Fe.start+Fe.count-ye.start):(++k,q[k]=Fe)}q.length=k+1;let ce=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let re=0,ye=q.length;re<ye;re++){let Fe=q[re],Ce=Math.floor(Fe.start/4),pe=Math.ceil(Fe.count/4),qe=Ce%y.width,D=Math.floor(Ce/y.width),oe=pe,he=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,qe,D,oe,he,F,W,y.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function K(A,y,F){let W=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=s.TEXTURE_3D);let te=ue(A,y),q=y.source;t.bindTexture(W,A.__webglTexture,s.TEXTURE0+F);let k=n.get(q);if(q.version!==k.__version||te===!0){t.activeTexture(s.TEXTURE0+F);let ce=et.getPrimaries(et.workingColorSpace),Te=y.colorSpace===oi?null:et.getPrimaries(y.colorSpace),we=y.colorSpace===oi||ce===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let re=g(y.image,!1,i.maxTextureSize);re=yt(y,re);let ye=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),Ce=S(y.internalFormat,ye,Fe,y.colorSpace,y.isVideoTexture);J(W,y);let pe,qe=y.mipmaps,D=y.isVideoTexture!==!0,oe=k.__version===void 0||te===!0,he=q.dataReady,be=C(y,re);if(y.isDepthTexture)Ce=x(y.format===Cs,y.type),oe&&(D?t.texStorage2D(s.TEXTURE_2D,1,Ce,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,Ce,re.width,re.height,0,ye,Fe,null));else if(y.isDataTexture)if(qe.length>0){D&&oe&&t.texStorage2D(s.TEXTURE_2D,be,Ce,qe[0].width,qe[0].height);for(let ie=0,ee=qe.length;ie<ee;ie++)pe=qe[ie],D?he&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,pe.width,pe.height,ye,Fe,pe.data):t.texImage2D(s.TEXTURE_2D,ie,Ce,pe.width,pe.height,0,ye,Fe,pe.data);y.generateMipmaps=!1}else D?(oe&&t.texStorage2D(s.TEXTURE_2D,be,Ce,re.width,re.height),he&&Ae(y,re,ye,Fe)):t.texImage2D(s.TEXTURE_2D,0,Ce,re.width,re.height,0,ye,Fe,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Ce,qe[0].width,qe[0].height,re.depth);for(let ie=0,ee=qe.length;ie<ee;ie++)if(pe=qe[ie],y.format!==fn)if(ye!==null)if(D){if(he)if(y.layerUpdates.size>0){let ve=Bl(pe.width,pe.height,y.format,y.type);for(let Ge of y.layerUpdates){let at=pe.data.subarray(Ge*ve/pe.data.BYTES_PER_ELEMENT,(Ge+1)*ve/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,Ge,pe.width,pe.height,1,ye,at)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,re.depth,ye,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,Ce,pe.width,pe.height,re.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,re.depth,ye,Fe,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,Ce,pe.width,pe.height,re.depth,0,ye,Fe,pe.data)}else{D&&oe&&t.texStorage2D(s.TEXTURE_2D,be,Ce,qe[0].width,qe[0].height);for(let ie=0,ee=qe.length;ie<ee;ie++)pe=qe[ie],y.format!==fn?ye!==null?D?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,pe.width,pe.height,ye,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,pe.width,pe.height,ye,Fe,pe.data):t.texImage2D(s.TEXTURE_2D,ie,Ce,pe.width,pe.height,0,ye,Fe,pe.data)}else if(y.isDataArrayTexture)if(D){if(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Ce,re.width,re.height,re.depth),he)if(y.layerUpdates.size>0){let ie=Bl(re.width,re.height,y.format,y.type);for(let ee of y.layerUpdates){let ve=re.data.subarray(ee*ie/re.data.BYTES_PER_ELEMENT,(ee+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,ye,Fe,ve)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(y.isData3DTexture)D?(oe&&t.texStorage3D(s.TEXTURE_3D,be,Ce,re.width,re.height,re.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(y.isFramebufferTexture){if(oe)if(D)t.texStorage2D(s.TEXTURE_2D,be,Ce,re.width,re.height);else{let ie=re.width,ee=re.height;for(let ve=0;ve<be;ve++)t.texImage2D(s.TEXTURE_2D,ve,Ce,ie,ee,0,ye,Fe,null),ie>>=1,ee>>=1}}else if(qe.length>0){if(D&&oe){let ie=pt(qe[0]);t.texStorage2D(s.TEXTURE_2D,be,Ce,ie.width,ie.height)}for(let ie=0,ee=qe.length;ie<ee;ie++)pe=qe[ie],D?he&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ye,Fe,pe):t.texImage2D(s.TEXTURE_2D,ie,Ce,ye,Fe,pe);y.generateMipmaps=!1}else if(D){if(oe){let ie=pt(re);t.texStorage2D(s.TEXTURE_2D,be,Ce,ie.width,ie.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Fe,re)}else t.texImage2D(s.TEXTURE_2D,0,Ce,ye,Fe,re);m(y)&&p(W),k.__version=q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,F){if(y.image.length!==6)return;let W=ue(A,y),te=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);let q=n.get(te);if(te.version!==q.__version||W===!0){t.activeTexture(s.TEXTURE0+F);let k=et.getPrimaries(et.workingColorSpace),ce=y.colorSpace===oi?null:et.getPrimaries(y.colorSpace),Te=y.colorSpace===oi||k===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!we&&!re?ye[ee]=g(y.image[ee],!0,i.maxCubemapSize):ye[ee]=re?y.image[ee].image:y.image[ee],ye[ee]=yt(y,ye[ee]);let Fe=ye[0],Ce=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),qe=S(y.internalFormat,Ce,pe,y.colorSpace),D=y.isVideoTexture!==!0,oe=q.__version===void 0||W===!0,he=te.dataReady,be=C(y,Fe);J(s.TEXTURE_CUBE_MAP,y);let ie;if(we){D&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,qe,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){ie=ye[ee].mipmaps;for(let ve=0;ve<ie.length;ve++){let Ge=ie[ve];y.format!==fn?Ce!==null?D?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,qe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,Ge.width,Ge.height,Ce,pe,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,qe,Ge.width,Ge.height,0,Ce,pe,Ge.data)}}}else{if(ie=y.mipmaps,D&&oe){ie.length>0&&be++;let ee=pt(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){D?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,Ce,pe,ye[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ye[ee].width,ye[ee].height,0,Ce,pe,ye[ee].data);for(let ve=0;ve<ie.length;ve++){let at=ie[ve].image[ee].image;D?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,at.width,at.height,Ce,pe,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,qe,at.width,at.height,0,Ce,pe,at.data)}}else{D?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,pe,ye[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Ce,pe,ye[ee]);for(let ve=0;ve<ie.length;ve++){let Ge=ie[ve];D?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,Ce,pe,Ge.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,qe,Ce,pe,Ge.image[ee])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),q.__version=te.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function le(A,y,F,W,te,q){let k=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),Te=S(F.internalFormat,k,ce,F.colorSpace),we=n.get(y),re=n.get(F);if(re.__renderTarget=y,!we.__hasExternalTextures){let ye=Math.max(1,y.width>>q),Fe=Math.max(1,y.height>>q);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,q,Te,ye,Fe,y.depth,0,k,ce,null):t.texImage2D(te,q,Te,ye,Fe,0,k,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Re(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,te,re.__webglTexture,0,Q(y)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,te,re.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(A,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let W=y.depthTexture,te=W&&W.isDepthTexture?W.type:null,q=x(y.stencilBuffer,te),k=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Q(y);Re(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,q,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,A)}else{let W=y.textures;for(let te=0;te<W.length;te++){let q=W[te],k=r.convert(q.format,q.colorSpace),ce=r.convert(q.type),Te=S(q.internalFormat,k,ce,q.colorSpace),we=Q(y);F&&Re(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Te,y.width,y.height):Re(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Te,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Te,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let te=W.__webglTexture,q=Q(y);if(y.depthTexture.format===fs)Re(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(y.depthTexture.format===Cs)Re(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ze(A){let y=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",te)};W.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=W}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?De(y.__webglFramebuffer[0],A):De(y.__webglFramebuffer,A)}else if(F){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=s.createRenderbuffer(),Ue(y.__webglDepthbuffer[W],A,!1);else{let te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,q)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ue(y.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(A,y,F){let W=n.get(A);y!==void 0&&le(W.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ze(A)}function R(A){let y=A.texture,F=n.get(A),W=n.get(y);A.addEventListener("dispose",L);let te=A.textures,q=A.isWebGLCubeRenderTarget===!0,k=te.length>1;if(k||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=y.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let Te=0;Te<y.mipmaps.length;Te++)F.__webglFramebuffer[ce][Te]=s.createFramebuffer()}else F.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)F.__webglFramebuffer[ce]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(k)for(let ce=0,Te=te.length;ce<Te;ce++){let we=n.get(te[ce]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Re(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){let Te=te[ce];F.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);let we=r.convert(Te.format,Te.colorSpace),re=r.convert(Te.type),ye=S(Te.internalFormat,we,re,Te.colorSpace,A.isXRRenderTarget===!0),Fe=Q(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,ye,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,F.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),J(s.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)le(F.__webglFramebuffer[ce][Te],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te);else le(F.__webglFramebuffer[ce],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){for(let ce=0,Te=te.length;ce<Te;ce++){let we=te[ce],re=n.get(we),ye=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,re.__webglTexture),J(ye,we),le(F.__webglFramebuffer,A,we,s.COLOR_ATTACHMENT0+ce,ye,0),m(we)&&p(ye)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,W.__webglTexture),J(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)le(F.__webglFramebuffer[Te],A,y,s.COLOR_ATTACHMENT0,ce,Te);else le(F.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,ce,0);m(y)&&p(ce),t.unbindTexture()}A.depthBuffer&&Ze(A)}function dt(A){let y=A.textures;for(let F=0,W=y.length;F<W;F++){let te=y[F];if(m(te)){let q=T(A),k=n.get(te).__webglTexture;t.bindTexture(q,k),p(q),t.unbindTexture()}}}let ne=[],Ve=[];function Se(A){if(A.samples>0){if(Re(A)===!1){let y=A.textures,F=A.width,W=A.height,te=s.COLOR_BUFFER_BIT,q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=n.get(A),ce=y.length>1;if(ce)for(let we=0;we<y.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let Te=A.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let we=0;we<y.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,k.__webglColorRenderbuffer[we]);let re=n.get(y[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,re,0)}s.blitFramebuffer(0,0,F,W,0,0,F,W,te,s.NEAREST),l===!0&&(ne.length=0,Ve.length=0,ne.push(s.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ne.push(q),Ve.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let we=0;we<y.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,k.__webglColorRenderbuffer[we]);let re=n.get(y[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Q(A){return Math.min(i.maxSamples,A.samples)}function Re(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function yt(A,y){let F=A.colorSpace,W=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==zt&&F!==oi&&(et.getTransfer(F)===ot?(W!==fn||te!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=se,this.setTextureCube=G,this.rebindTextures=_t,this.setupRenderTarget=R,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Re}function r0(s,e){function t(n,i=oi){let r,o=et.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===El)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return s.BYTE;if(n===Ml)return s.SHORT;if(n===ws)return s.UNSIGNED_SHORT;if(n===Oo)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===As)return s.HALF_FLOAT;if(n===wl)return s.ALPHA;if(n===Al)return s.RGB;if(n===fn)return s.RGBA;if(n===fs)return s.DEPTH_COMPONENT;if(n===Cs)return s.DEPTH_STENCIL;if(n===zo)return s.RED;if(n===Vo)return s.RED_INTEGER;if(n===Rl)return s.RG;if(n===Ho)return s.RG_INTEGER;if(n===Go)return s.RGBA_INTEGER;if(n===Mr||n===Er||n===Tr||n===wr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Zo||n===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===Zo)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===la)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===da||n===fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:o0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Fn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,g=typeof XRWebGLBinding<"u",m=new $l,p={},T=t.getContextAttributes(),S=null,x=null,C=[],w=[],L=new Be,N=null,E=new Rt;E.viewport=new it;let v=new Rt;v.viewport=new it;let P=[E,v],U=new To,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=C[K];return j===void 0&&(j=new _s,C[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=C[K];return j===void 0&&(j=new _s,C[K]=j),j.getGripSpace()},this.getHand=function(K){let j=C[K];return j===void 0&&(j=new _s,C[K]=j),j.getHandSpace()};function $(K){let j=w.indexOf(K.inputSource);if(j===-1)return;let le=C[j];le!==void 0&&(le.update(K.inputSource,K.frame,c||o),le.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",se);for(let K=0;K<C.length;K++){let j=w[K];j!==null&&(w[K]=null,C[K].disconnect(j))}V=null,Y=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(S),f=null,d=null,h=null,i=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",se),T.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ue=null,De=null;T.depth&&(De=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=T.stencil?Cs:fs,Ue=T.stencil?Rs:vi);let Ze={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Un(d.textureWidth,d.textureHeight,{format:fn,type:Ln,depthTexture:new dr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Un(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let j=0;j<K.removed.length;j++){let le=K.removed[j],Ue=w.indexOf(le);Ue>=0&&(w[Ue]=null,C[Ue].disconnect(le))}for(let j=0;j<K.added.length;j++){let le=K.added[j],Ue=w.indexOf(le);if(Ue===-1){for(let Ze=0;Ze<C.length;Ze++)if(Ze>=w.length){w.push(le),Ue=Ze;break}else if(w[Ze]===null){w[Ze]=le,Ue=Ze;break}if(Ue===-1)break}let De=C[Ue];De&&De.connect(le)}}let G=new I,de=new I;function me(K,j,le){G.setFromMatrixPosition(j.matrixWorld),de.setFromMatrixPosition(le.matrixWorld);let Ue=G.distanceTo(de),De=j.projectionMatrix.elements,Ze=le.projectionMatrix.elements,_t=De[14]/(De[10]-1),R=De[14]/(De[10]+1),dt=(De[9]+1)/De[5],ne=(De[9]-1)/De[5],Ve=(De[8]-1)/De[0],Se=(Ze[8]+1)/Ze[0],Q=_t*Ve,Re=_t*Se,_e=Ue/(-Ve+Se),yt=_e*-Ve;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(_e),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),De[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let pt=_t+_e,A=R+_e,y=Q-yt,F=Re+(Ue-yt),W=dt*R/A*pt,te=ne*R/A*pt;K.projectionMatrix.makePerspective(y,F,W,te,pt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ee(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let j=K.near,le=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(le=m.depthFar)),U.near=v.near=E.near=j,U.far=v.far=E.far=le,(V!==U.near||Y!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,Y=U.far),U.layers.mask=K.layers.mask|6,E.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let Ue=K.parent,De=U.cameras;Ee(U,Ue);for(let Ze=0;Ze<De.length;Ze++)Ee(De[Ze],Ue);De.length===2?me(U,E,v):U.projectionMatrix.copy(E.projectionMatrix),J(K,U,Ue)};function J(K,j,le){le===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(le.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ni*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let ue=null;function Ne(K,j){if(u=j.getViewerPose(c||o),_=j,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ue=!1;le.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let R=0;R<le.length;R++){let dt=le[R],ne=null;if(f!==null)ne=f.getViewport(dt);else{let Se=h.getViewSubImage(d,dt);ne=Se.viewport,R===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let Ve=P[R];Ve===void 0&&(Ve=new Rt,Ve.layers.enable(R),Ve.viewport=new it,P[R]=Ve),Ve.matrix.fromArray(dt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(dt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ne.x,ne.y,ne.width,ne.height),R===0&&(U.matrix.copy(Ve.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(Ve)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let R=h.getDepthInformation(le[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(De&&De.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<le.length;R++){let dt=le[R].camera;if(dt){let ne=p[dt];ne||(ne=new fr,p[dt]=ne);let Ve=h.getCameraImage(dt);ne.sourceTexture=Ve}}}}for(let le=0;le<C.length;le++){let Ue=w[le],De=C[le];Ue!==null&&De!==void 0&&De.update(Ue,j,c||o)}ue&&ue(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let Ae=new zh;Ae.setAnimationLoop(Ne),this.setAnimationLoop=function(K){ue=K},this.dispose=function(){}}},Wi=new Rn,l0=new Ke;function c0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,T,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),S=T.envMap,x=T.envMapRotation;S&&(m.envMap.value=S,Wi.copy(x),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(l0.makeRotationFromEuler(Wi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u0(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let x=S.program;n.uniformBlockBinding(T,x)}function c(T,S){let x=i[T.id];x===void 0&&(_(T),x=u(T),i[T.id]=x,T.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(T,C);let w=e.render.frame;r[T.id]!==w&&(d(T),r[T.id]=w)}function u(T){let S=h();T.__bindingPointIndex=S;let x=s.createBuffer(),C=T.__size,w=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=i[T.id],x=T.uniforms,C=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,L=x.length;w<L;w++){let N=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,v=N.length;E<v;E++){let P=N[E];if(f(P,w,E,C)===!0){let U=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let $=0;$<V.length;$++){let Z=V[$],se=g(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,U+Y,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,Y),Y+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(T,S,x,C){let w=T.value,L=S+"_"+x;if(C[L]===void 0)return typeof w=="number"||typeof w=="boolean"?C[L]=w:C[L]=w.clone(),!0;{let N=C[L];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return C[L]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function _(T){let S=T.uniforms,x=0,C=16;for(let L=0,N=S.length;L<N;L++){let E=Array.isArray(S[L])?S[L]:[S[L]];for(let v=0,P=E.length;v<P;v++){let U=E[v],V=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,$=V.length;Y<$;Y++){let Z=V[Y],se=g(Z),G=x%C,de=G%se.boundary,me=G+de;x+=de,me!==0&&C-me<se.storage&&(x+=C-me),U.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=se.storage}}}let w=x%C;return w>0&&(x+=C-w),T.__size=x,T.__cache={},this}function g(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Sa=class{constructor(e={}){let{canvas:t=hh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=wt;let w=0,L=0,N=null,E=-1,v=null,P=new it,U=new it,V=null,Y=new ke(0),$=0,Z=t.width,se=t.height,G=1,de=null,me=null,Ee=new it(0,0,Z,se),J=new it(0,0,Z,se),ue=!1,Ne=new bs,Ae=!1,K=!1,j=new Ke,le=new I,Ue=new it,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function _t(){return N===null?G:1}let R=n;function dt(M,O){return t.getContext(M,O)}try{let M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ie,!1),R===null){let O="webgl2";if(R=dt(O,M),R===null)throw dt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ne,Ve,Se,Q,Re,_e,yt,pt,A,y,F,W,te,q,k,ce,Te,we,re,ye,Fe,Ce,pe,qe;function D(){ne=new Rg(R),ne.init(),Ce=new r0(R,ne),Ve=new bg(R,ne,e,Ce),Se=new i0(R,ne),Ve.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),Q=new Pg(R),Re=new W_,_e=new s0(R,ne,Se,Re,Ve,Ce,Q),yt=new Mg(x),pt=new Ag(x),A=new Of(R),pe=new xg(R,A),y=new Cg(R,A,Q,pe),F=new Dg(R,y,A,Q),re=new Lg(R,Ve,_e),ce=new Sg(Re),W=new G_(x,yt,pt,ne,Ve,pe,ce),te=new c0(x,Re),q=new q_,k=new J_(ne),we=new yg(x,yt,pt,Se,F,f,l),Te=new t0(x,F,Ve),qe=new u0(R,Q,Ve,Se),ye=new vg(R,ne,Q),Fe=new Ig(R,ne,Q),Q.programs=W.programs,x.capabilities=Ve,x.extensions=ne,x.properties=Re,x.renderLists=q,x.shadowMap=Te,x.state=Se,x.info=Q}D();let oe=new Jl(x,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=ne.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ne.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(Z,se,!1))},this.getSize=function(M){return M.set(Z,se)},this.setSize=function(M,O,H=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,se=O,t.width=Math.floor(M*G),t.height=Math.floor(O*G),H===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Z*G,se*G).floor()},this.setDrawingBufferSize=function(M,O,H){Z=M,se=O,G=H,t.width=Math.floor(M*H),t.height=Math.floor(O*H),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Ee)},this.setViewport=function(M,O,H,X){M.isVector4?Ee.set(M.x,M.y,M.z,M.w):Ee.set(M,O,H,X),Se.viewport(P.copy(Ee).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(J)},this.setScissor=function(M,O,H,X){M.isVector4?J.set(M.x,M.y,M.z,M.w):J.set(M,O,H,X),Se.scissor(U.copy(J).multiplyScalar(G).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(M){Se.setScissorTest(ue=M)},this.setOpaqueSort=function(M){de=M},this.setTransparentSort=function(M){me=M},this.getClearColor=function(M){return M.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,H=!0){let X=0;if(M){let B=!1;if(N!==null){let ae=N.texture.format;B=ae===Go||ae===Ho||ae===Vo}if(B){let ae=N.texture.type,xe=ae===Ln||ae===vi||ae===ws||ae===Rs||ae===Bo||ae===ko,Le=we.getClearColor(),Me=we.getClearAlpha(),He=Le.r,We=Le.g,Oe=Le.b;xe?(_[0]=He,_[1]=We,_[2]=Oe,_[3]=Me,R.clearBufferuiv(R.COLOR,0,_)):(g[0]=He,g[1]=We,g[2]=Oe,g[3]=Me,R.clearBufferiv(R.COLOR,0,g))}else X|=R.COLOR_BUFFER_BIT}O&&(X|=R.DEPTH_BUFFER_BIT),H&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),we.dispose(),q.dispose(),k.dispose(),Re.dispose(),yt.dispose(),pt.dispose(),F.dispose(),pe.dispose(),qe.dispose(),W.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",sn),oe.removeEventListener("sessionend",Bs),b.stop()};function he(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=Q.autoReset,O=Te.enabled,H=Te.autoUpdate,X=Te.needsUpdate,B=Te.type;D(),Q.autoReset=M,Te.enabled=O,Te.autoUpdate=H,Te.needsUpdate=X,Te.type=B}function ie(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ee(M){let O=M.target;O.removeEventListener("dispose",ee),ve(O)}function ve(M){Ge(M),Re.remove(M)}function Ge(M){let O=Re.get(M).programs;O!==void 0&&(O.forEach(function(H){W.releaseProgram(H)}),M.isShaderMaterial&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,H,X,B,ae){O===null&&(O=De);let xe=B.isMesh&&B.matrixWorld.determinant()<0,Le=Ot(M,O,H,X,B);Se.setMaterial(X,xe);let Me=H.index,He=1;if(X.wireframe===!0){if(Me=y.getWireframeAttribute(H),Me===void 0)return;He=2}let We=H.drawRange,Oe=H.attributes.position,Qe=We.start*He,lt=(We.start+We.count)*He;ae!==null&&(Qe=Math.max(Qe,ae.start*He),lt=Math.min(lt,(ae.start+ae.count)*He)),Me!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,Me.count)):Oe!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,Oe.count));let Mt=lt-Qe;if(Mt<0||Mt===1/0)return;pe.setup(B,X,Le,H,Me);let mt,ut=ye;if(Me!==null&&(mt=A.get(Me),ut=Fe,ut.setIndex(mt)),B.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*_t()),ut.setMode(R.LINES)):ut.setMode(R.TRIANGLES);else if(B.isLine){let ze=X.linewidth;ze===void 0&&(ze=1),Se.setLineWidth(ze*_t()),B.isLineSegments?ut.setMode(R.LINES):B.isLineLoop?ut.setMode(R.LINE_LOOP):ut.setMode(R.LINE_STRIP)}else B.isPoints?ut.setMode(R.POINTS):B.isSprite&&ut.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ze=B._multiDrawStarts,xt=B._multiDrawCounts,nt=B._multiDrawCount,rn=Me?A.get(Me).bytesPerElement:1,ji=Re.get(X).currentProgram.getUniforms();for(let on=0;on<nt;on++)ji.setValue(R,"_gl_DrawID",on),ut.render(ze[on]/rn,xt[on])}else if(B.isInstancedMesh)ut.renderInstances(Qe,Mt,B.count);else if(H.isInstancedBufferGeometry){let ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xt=Math.min(H.instanceCount,ze);ut.renderInstances(Qe,Mt,xt)}else ut.render(Qe,Mt)};function at(M,O,H){M.transparent===!0&&M.side===Lt&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,Xt(M,O,H),M.side=Jt,M.needsUpdate=!0,Xt(M,O,H),M.side=Lt):Xt(M,O,H)}this.compile=function(M,O,H=null){H===null&&(H=M),p=k.get(H),p.init(O),S.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),M!==H&&M.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Le=ae[xe];at(Le,H,B),X.add(Le)}else at(ae,H,B),X.add(ae)}),p=S.pop(),X},this.compileAsync=function(M,O,H=null){let X=this.compile(M,O,H);return new Promise(B=>{function ae(){if(X.forEach(function(xe){Re.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){B(M);return}setTimeout(ae,10)}ne.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Xe=null;function mn(M){Xe&&Xe(M)}function sn(){b.stop()}function Bs(){b.start()}let b=new zh;b.setAnimationLoop(mn),typeof self<"u"&&b.setContext(self),this.setAnimationLoop=function(M){Xe=M,oe.setAnimationLoop(M),M===null?b.stop():b.start()},oe.addEventListener("sessionstart",sn),oe.addEventListener("sessionend",Bs),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,O,N),p=k.get(M,S.length),p.init(O),S.push(p),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ne.setFromProjectionMatrix(j,wn,O.reversedDepth),K=this.localClippingEnabled,Ae=ce.init(this.clippingPlanes,K),m=q.get(M,T.length),m.init(),T.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ae=x.xr.getDepthSensingMesh();ae!==null&&z(ae,O,-1/0,x.sortObjects)}z(M,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(de,me),Ze=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ze&&we.addToRenderList(m,M),this.info.render.frame++,Ae===!0&&ce.beginShadows();let H=p.state.shadowsArray;Te.render(H,M,O),Ae===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ae=O.cameras;if(B.length>0)for(let xe=0,Le=ae.length;xe<Le;xe++){let Me=ae[xe];Ie(X,B,M,Me)}Ze&&we.render(M);for(let xe=0,Le=ae.length;xe<Le;xe++){let Me=ae[xe];fe(m,M,Me,Me.viewport)}}else B.length>0&&Ie(X,B,M,O),Ze&&we.render(M),fe(m,M,O);N!==null&&L===0&&(_e.updateMultisampleRenderTarget(N),_e.updateRenderTargetMipmap(N)),M.isScene===!0&&M.onAfterRender(x,M,O),pe.resetDefaultState(),E=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Ae===!0&&ce.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function z(M,O,H,X){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ne.intersectsSprite(M)){X&&Ue.setFromMatrixPosition(M.matrixWorld).applyMatrix4(j);let xe=F.update(M),Le=M.material;Le.visible&&m.push(M,xe,Le,H,Ue.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ne.intersectsObject(M))){let xe=F.update(M),Le=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ue.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ue.copy(xe.boundingSphere.center)),Ue.applyMatrix4(M.matrixWorld).applyMatrix4(j)),Array.isArray(Le)){let Me=xe.groups;for(let He=0,We=Me.length;He<We;He++){let Oe=Me[He],Qe=Le[Oe.materialIndex];Qe&&Qe.visible&&m.push(M,xe,Qe,H,Ue.z,Oe)}}else Le.visible&&m.push(M,xe,Le,H,Ue.z,null)}}let ae=M.children;for(let xe=0,Le=ae.length;xe<Le;xe++)z(ae[xe],O,H,X)}function fe(M,O,H,X){let B=M.opaque,ae=M.transmissive,xe=M.transparent;p.setupLightsView(H),Ae===!0&&ce.setGlobalState(x.clippingPlanes,H),X&&Se.viewport(P.copy(X)),B.length>0&&Pe(B,O,H),ae.length>0&&Pe(ae,O,H),xe.length>0&&Pe(xe,O,H),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ie(M,O,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Un(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?As:Ln,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ae=p.state.transmissionRenderTarget[X.id],xe=X.viewport||P;ae.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let Le=x.getRenderTarget(),Me=x.getActiveCubeFace(),He=x.getActiveMipmapLevel();x.setRenderTarget(ae),x.getClearColor(Y),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Ze&&we.render(H);let We=x.toneMapping;x.toneMapping=ri;let Oe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Ae===!0&&ce.setGlobalState(x.clippingPlanes,X),Pe(M,H,X),_e.updateMultisampleRenderTarget(ae),_e.updateRenderTargetMipmap(ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let lt=0,Mt=O.length;lt<Mt;lt++){let mt=O[lt],ut=mt.object,ze=mt.geometry,xt=mt.material,nt=mt.group;if(xt.side===Lt&&ut.layers.test(X.layers)){let rn=xt.side;xt.side=jt,xt.needsUpdate=!0,tt(ut,H,X,ze,xt,nt),xt.side=rn,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(_e.updateMultisampleRenderTarget(ae),_e.updateRenderTargetMipmap(ae))}x.setRenderTarget(Le,Me,He),x.setClearColor(Y,$),Oe!==void 0&&(X.viewport=Oe),x.toneMapping=We}function Pe(M,O,H){let X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ae=M.length;B<ae;B++){let xe=M[B],Le=xe.object,Me=xe.geometry,He=xe.group,We=xe.material;We.allowOverride===!0&&X!==null&&(We=X),Le.layers.test(H.layers)&&tt(Le,O,H,Me,We,He)}}function tt(M,O,H,X,B,ae){M.onBeforeRender(x,O,H,X,B,ae),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(x,O,H,X,M,ae),B.transparent===!0&&B.side===Lt&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,x.renderBufferDirect(H,O,X,B,M,ae),B.side=Jt,B.needsUpdate=!0,x.renderBufferDirect(H,O,X,B,M,ae),B.side=Lt):x.renderBufferDirect(H,O,X,B,M,ae),M.onAfterRender(x,O,H,X,B,ae)}function Xt(M,O,H){O.isScene!==!0&&(O=De);let X=Re.get(M),B=p.state.lights,ae=p.state.shadowsArray,xe=B.state.version,Le=W.getParameters(M,B.state,ae,O,H),Me=W.getProgramCacheKey(Le),He=X.programs;X.environment=M.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(M.isMeshStandardMaterial?pt:yt).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",ee),He=new Map,X.programs=He);let We=He.get(Me);if(We!==void 0){if(X.currentProgram===We&&X.lightsStateVersion===xe)return St(M,Le),We}else Le.uniforms=W.getUniforms(M),M.onBeforeCompile(Le,x),We=W.acquireProgram(Le,Me),He.set(Me,We),X.uniforms=Le.uniforms;let Oe=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Oe.clippingPlanes=ce.uniform),St(M,Le),X.needsLights=Dr(M),X.lightsStateVersion=xe,X.needsLights&&(Oe.ambientLightColor.value=B.state.ambient,Oe.lightProbe.value=B.state.probe,Oe.directionalLights.value=B.state.directional,Oe.directionalLightShadows.value=B.state.directionalShadow,Oe.spotLights.value=B.state.spot,Oe.spotLightShadows.value=B.state.spotShadow,Oe.rectAreaLights.value=B.state.rectArea,Oe.ltc_1.value=B.state.rectAreaLTC1,Oe.ltc_2.value=B.state.rectAreaLTC2,Oe.pointLights.value=B.state.point,Oe.pointLightShadows.value=B.state.pointShadow,Oe.hemisphereLights.value=B.state.hemi,Oe.directionalShadowMap.value=B.state.directionalShadowMap,Oe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Oe.spotShadowMap.value=B.state.spotShadowMap,Oe.spotLightMatrix.value=B.state.spotLightMatrix,Oe.spotLightMap.value=B.state.spotLightMap,Oe.pointShadowMap.value=B.state.pointShadowMap,Oe.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=We,X.uniformsList=null,We}function st(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=Ds.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function St(M,O){let H=Re.get(M);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Ot(M,O,H,X,B){O.isScene!==!0&&(O=De),_e.resetTextureUnits();let ae=O.fog,xe=X.isMeshStandardMaterial?O.environment:null,Le=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:zt,Me=(X.isMeshStandardMaterial?pt:yt).get(X.envMap||xe),He=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,We=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,lt=!!H.morphAttributes.color,Mt=ri;X.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ut=mt!==void 0?mt.length:0,ze=Re.get(X),xt=p.state.lights;if(Ae===!0&&(K===!0||M!==v)){let qt=M===v&&X.id===E;ce.setState(X,M,qt)}let nt=!1;X.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==xt.state.version||ze.outputColorSpace!==Le||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==Me||X.fog===!0&&ze.fog!==ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==Qe||ze.morphColors!==lt||ze.toneMapping!==Mt||ze.morphTargetsCount!==ut)&&(nt=!0):(nt=!0,ze.__version=X.version);let rn=ze.currentProgram;nt===!0&&(rn=Xt(X,O,B));let ji=!1,on=!1,ks=!1,vt=rn.getUniforms(),gn=ze.uniforms;if(Se.useProgram(rn.program)&&(ji=!0,on=!0,ks=!0),X.id!==E&&(E=X.id,on=!0),ji||v!==M){Se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",M.projectionMatrix),vt.setValue(R,"viewMatrix",M.matrixWorldInverse);let $t=vt.map.cameraPosition;$t!==void 0&&$t.setValue(R,le.setFromMatrixPosition(M.matrixWorld)),Ve.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,on=!0,ks=!0)}if(B.isSkinnedMesh){vt.setOptional(R,B,"bindMatrix"),vt.setOptional(R,B,"bindMatrixInverse");let qt=B.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),vt.setValue(R,"boneTexture",qt.boneTexture,_e))}B.isBatchedMesh&&(vt.setOptional(R,B,"batchingTexture"),vt.setValue(R,"batchingTexture",B._matricesTexture,_e),vt.setOptional(R,B,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",B._indirectTexture,_e),vt.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",B._colorsTexture,_e));let _n=H.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&re.update(B,H,rn),(on||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,vt.setValue(R,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gn.envMap.value=Me,gn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(gn.envMapIntensity.value=O.environmentIntensity),on&&(vt.setValue(R,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&ft(gn,ks),ae&&X.fog===!0&&te.refreshFogUniforms(gn,ae),te.refreshMaterialUniforms(gn,X,G,se,p.state.transmissionRenderTarget[M.id]),Ds.upload(R,st(ze),gn,_e)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ds.upload(R,st(ze),gn,_e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(R,"center",B.center),vt.setValue(R,"modelViewMatrix",B.modelViewMatrix),vt.setValue(R,"normalMatrix",B.normalMatrix),vt.setValue(R,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qt=X.uniformsGroups;for(let $t=0,Ia=qt.length;$t<Ia;$t++){let Ei=qt[$t];qe.update(Ei,rn),qe.bind(Ei,rn)}}return rn}function ft(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Dr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,O,H){let X=Re.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Re.get(M.texture).__webglTexture=O,Re.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let H=Re.get(M);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let Nr=R.createFramebuffer();this.setRenderTarget=function(M,O=0,H=0){N=M,w=O,L=H;let X=!0,B=null,ae=!1,xe=!1;if(M){let Me=Re.get(M);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)_e.setupRenderTarget(M);else if(Me.__hasExternalTextures)_e.rebindTextures(M,Re.get(M.texture).__webglTexture,Re.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(Me.__boundDepthTexture!==Oe){if(Oe!==null&&Re.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(M)}}let He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let We=Re.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(We[O])?B=We[O][H]:B=We[O],ae=!0):M.samples>0&&_e.useMultisampledRTT(M)===!1?B=Re.get(M).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[H]:B=We,P.copy(M.viewport),U.copy(M.scissor),V=M.scissorTest}else P.copy(Ee).multiplyScalar(G).floor(),U.copy(J).multiplyScalar(G).floor(),V=ue;if(H!==0&&(B=Nr),Se.bindFramebuffer(R.FRAMEBUFFER,B)&&X&&Se.drawBuffers(M,B),Se.viewport(P),Se.scissor(U),Se.setScissorTest(V),ae){let Me=Re.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,H)}else if(xe){let Me=O;for(let He=0;He<M.textures.length;He++){let We=Re.get(M.textures[He]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+He,We.__webglTexture,H,Me)}}else if(M!==null&&H!==0){let Me=Re.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Me.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(M,O,H,X,B,ae,xe,Le=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){Se.bindFramebuffer(R.FRAMEBUFFER,Me);try{let He=M.textures[Le],We=He.format,Oe=He.type;if(!Ve.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-X&&H>=0&&H<=M.height-B&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(O,H,X,B,Ce.convert(We),Ce.convert(Oe),ae))}finally{let He=N!==null?Re.get(N).__webglFramebuffer:null;Se.bindFramebuffer(R.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,O,H,X,B,ae,xe,Le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(O>=0&&O<=M.width-X&&H>=0&&H<=M.height-B){Se.bindFramebuffer(R.FRAMEBUFFER,Me);let He=M.textures[Le],We=He.format,Oe=He.type;if(!Ve.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(O,H,X,B,Ce.convert(We),Ce.convert(Oe),0);let lt=N!==null?Re.get(N).__webglFramebuffer:null;Se.bindFramebuffer(R.FRAMEBUFFER,lt);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await dh(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Qe),R.deleteSync(Mt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,H=0){let X=Math.pow(2,-H),B=Math.floor(M.image.width*X),ae=Math.floor(M.image.height*X),xe=O!==null?O.x:0,Le=O!==null?O.y:0;_e.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,xe,Le,B,ae),Se.unbindTexture()};let Zi=R.createFramebuffer(),Fd=R.createFramebuffer();this.copyTextureToTexture=function(M,O,H=null,X=null,B=0,ae=null){ae===null&&(B!==0?(ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let xe,Le,Me,He,We,Oe,Qe,lt,Mt,mt=M.isCompressedTexture?M.mipmaps[ae]:M.image;if(H!==null)xe=H.max.x-H.min.x,Le=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,He=H.min.x,We=H.min.y,Oe=H.isBox3?H.min.z:0;else{let _n=Math.pow(2,-B);xe=Math.floor(mt.width*_n),Le=Math.floor(mt.height*_n),M.isDataArrayTexture?Me=mt.depth:M.isData3DTexture?Me=Math.floor(mt.depth*_n):Me=1,He=0,We=0,Oe=0}X!==null?(Qe=X.x,lt=X.y,Mt=X.z):(Qe=0,lt=0,Mt=0);let ut=Ce.convert(O.format),ze=Ce.convert(O.type),xt;O.isData3DTexture?(_e.setTexture3D(O,0),xt=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(_e.setTexture2DArray(O,0),xt=R.TEXTURE_2D_ARRAY):(_e.setTexture2D(O,0),xt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let nt=R.getParameter(R.UNPACK_ROW_LENGTH),rn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ji=R.getParameter(R.UNPACK_SKIP_PIXELS),on=R.getParameter(R.UNPACK_SKIP_ROWS),ks=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,He),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);let vt=M.isDataArrayTexture||M.isData3DTexture,gn=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let _n=Re.get(M),qt=Re.get(O),$t=Re.get(_n.__renderTarget),Ia=Re.get(qt.__renderTarget);Se.bindFramebuffer(R.READ_FRAMEBUFFER,$t.__webglFramebuffer),Se.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ia.__webglFramebuffer);for(let Ei=0;Ei<Me;Ei++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(M).__webglTexture,B,Oe+Ei),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,ae,Mt+Ei)),R.blitFramebuffer(He,We,xe,Le,Qe,lt,xe,Le,R.DEPTH_BUFFER_BIT,R.NEAREST);Se.bindFramebuffer(R.READ_FRAMEBUFFER,null),Se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||Re.has(M)){let _n=Re.get(M),qt=Re.get(O);Se.bindFramebuffer(R.READ_FRAMEBUFFER,Zi),Se.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fd);for(let $t=0;$t<Me;$t++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_n.__webglTexture,B,Oe+$t):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_n.__webglTexture,B),gn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,qt.__webglTexture,ae,Mt+$t):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,qt.__webglTexture,ae),B!==0?R.blitFramebuffer(He,We,xe,Le,Qe,lt,xe,Le,R.COLOR_BUFFER_BIT,R.NEAREST):gn?R.copyTexSubImage3D(xt,ae,Qe,lt,Mt+$t,He,We,xe,Le):R.copyTexSubImage2D(xt,ae,Qe,lt,He,We,xe,Le);Se.bindFramebuffer(R.READ_FRAMEBUFFER,null),Se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else gn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(xt,ae,Qe,lt,Mt,xe,Le,Me,ut,ze,mt.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(xt,ae,Qe,lt,Mt,xe,Le,Me,ut,mt.data):R.texSubImage3D(xt,ae,Qe,lt,Mt,xe,Le,Me,ut,ze,mt):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,Qe,lt,xe,Le,ut,ze,mt.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,Qe,lt,mt.width,mt.height,ut,mt.data):R.texSubImage2D(R.TEXTURE_2D,ae,Qe,lt,xe,Le,ut,ze,mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ji),R.pixelStorei(R.UNPACK_SKIP_ROWS,on),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ks),ae===0&&O.generateMipmaps&&R.generateMipmap(xt),Se.unbindTexture()},this.initRenderTarget=function(M){Re.get(M).__webglFramebuffer===void 0&&_e.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?_e.setTextureCube(M,0):M.isData3DTexture?_e.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?_e.setTexture2DArray(M,0):_e.setTexture2D(M,0),Se.unbindTexture()},this.resetState=function(){w=0,L=0,N=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Cr=s=>s===1?0:4.8+(s-2)*3.9,ec=[1,2,3,4].map((s,e)=>({id:"E"+s,x:-4.5+3*e,doorZ:1.425,doorWidth:1.45})),Yi=Array.from({length:25},(s,e)=>e+1),bi=Yi.filter(s=>s>=5&&s<=20),Fs=[2,3,4],tc=[21,22,23,24],Us={morning:{cn:"\u529E\u516C\u65E9\u9AD8\u5CF0",en:"OFFICE AM",roles:["office","office","shared","shared"],people:160,officeShare:.82},midday:{cn:"\u5546\u4E1A\u5348\u95F4",en:"PUBLIC MIDDAY",roles:["office","office","public","shared"],people:110,officeShare:.3},night:{cn:"\u9152\u5E97\u4E0E\u9152\u5427\u591C\u95F4",en:"HOSPITALITY PM",roles:["office","flex","hospitality","hospitality"],people:100,officeShare:.12}},qh={office:"\u529E\u516C\u4F18\u5148 / OFFICE",shared:"\u5171\u4EAB\u6D3E\u68AF / SHARED",public:"\u5546\u4E1A\u4F18\u5148 / PUBLIC",flex:"\u5F39\u6027\u589E\u63F4 / FLEX",hospitality:"\u9152\u5E97\u9152\u5427 / HOTEL + BAR"},Si={durationSeconds:600,capacityPeople:12,speedMps:3,accelerationMps2:1,doorCycleSeconds:8,boardingSecondsPerPerson:.8,dispatchHoldSeconds:4,seed:611,description:"\u5168\u90E8\u4E3A\u654F\u611F\u6027\u6D4B\u8BD5\u5047\u8BBE\uFF1B\u672A\u53D6\u5F97\u5382\u5BB6\u8F7D\u91CD\u3001\u901F\u5EA6\u3001\u63A7\u5236\u5668\u3001\u771F\u5B9E\u5BA2\u6D41\u6216\u8C03\u5EA6\u63A5\u53E3\u3002\u5BB9\u91CF12\u4EBA\u4EC5\u4E3A\u6A21\u578B\u9650\u5236\uFF0C\u4E0D\u662F\u6838\u5B9A\u8F7F\u53A2\u5BB9\u91CF\u3002"},Xh=s=>[7,8].includes(s)?[7,8]:[15,16].includes(s)?[15,16]:[s];function Yh({credential:s,destination:e,grantFloor:t=16,grantRoomFloor:n=22,verified:i=!1}){return!Number.isInteger(e)||!Yi.includes(e)?{ok:!1,reason:"B1/B2\u5B9E\u9645\u505C\u9760\u4E0E\u4E95\u9053\u8D2F\u901A\u5C1A\u672A\u786E\u8BA4\uFF1B\u5C4B\u9762\u4E0D\u5F00\u653E\uFF0C\u76EE\u7684\u697C\u5C42\u4E0D\u53EF\u6D3E\u68AF\u3002"}:e===1?{ok:!0,reason:"\u9996\u5C42\u8FD4\u56DE / RETURN TO LOBBY"}:s==="public"?{ok:Fs.includes(e),reason:Fs.includes(e)?"\u516C\u5171\u5546\u4E1A\u697C\u5C42":"\u9700\u5458\u5DE5\u6743\u9650\u3001\u63A5\u5F85\u6388\u6743\u3001\u623F\u5361\u6216\u9152\u5427\u9884\u7EA6"}:s==="employee"?{ok:bi.includes(t)&&Xh(t).includes(e),reason:Xh(t).includes(e)?"\u5458\u5DE5\u53EF\u5230\u79DF\u6237\u5DF2\u6388\u6743\u529E\u516C\u697C\u5C42":"\u5458\u5DE5\u6743\u9650\u4EC5\u8986\u76D6\u672C\u4EBA\u7684\u6388\u6743\u697C\u5C42"}:s==="visitor"?{ok:i&&bi.includes(t)&&e===t,reason:i?"\u529E\u516C\u8BBF\u5BA2\u53EA\u53EF\u5230\u9884\u7EA6\u697C\u5C42":"\u8BF7\u5148\u5B8C\u6210\u793C\u5BBE\u9884\u7EA6\u6838\u9A8C"}:s==="hotel"?{ok:i&&(e===21||e===24||[22,23].includes(n)&&e===n),reason:i?"\u623F\u5361\u4EC5\u5F00\u653E\u7A7A\u4E2D\u63A5\u5F85\u53CA\u672C\u4EBA\u7684\u5BA2\u623F\u697C\u5C42":"\u8BF7\u5148\u5B8C\u6210\u623F\u5361\u6838\u9A8C"}:s==="bar"?{ok:i&&e===25,reason:i?"\u9152\u5427\u9884\u7EA6\u53EA\u5F00\u653E25F":"\u8BF7\u5148\u5B8C\u6210\u9152\u5427\u9884\u7EA6\u6838\u9A8C"}:{ok:!1,reason:"\u65E0\u6709\u6548\u6388\u6743\uFF1B\u4F9B\u5E94\u5546\u3001\u5783\u573E\u548C\u5E03\u8349\u4E0D\u9ED8\u8BA4\u4F7F\u7528\u5BA2\u68AF"}}function nc(s,e,t){let n=Us[t].roles[s];return n==="flex"||n==="shared"?1:n==="office"?bi.includes(e)?t==="morning"&&(s===0&&e>=13||s===1&&e<13)?1:0:2:n==="public"?Fs.includes(e)?0:2:e>=21?0:2}function Kh(s,e,t){return Number.isInteger(e)&&Yi.includes(e)}function Ir(s,e,t=Si){let n=Math.abs(Cr(e)-Cr(s)),i=t.speedMps,r=t.accelerationMps2;return n===0?0:n<i*i/r?2*Math.sqrt(n/r):n/i+i/r}function h0(s,e,t,n=0,i=Si){let r=Yh(e);if(!r.ok)return{...r};if(e.suspended)return{ok:!1,reason:"\u666E\u901A\u6D3E\u68AF\u5DF2\u6682\u505C\uFF1B\u672C\u754C\u9762\u4E0D\u80FD\u63A7\u5236\u6D88\u9632\u6216\u5B9E\u9645\u7535\u68AF\u3002"};let o=s.map((l,c)=>({id:l.id,i:c,pickup:Math.max(n,l.ready)+Ir(l.floor,e.origin||1,i)+i.dispatchHoldSeconds,priority:nc(c,e.destination,t)})).filter(l=>Kh(l.i,e.destination,t));o.sort((l,c)=>l.pickup+l.priority*4-(c.pickup+c.priority*4)||l.i-c.i);let a=o[0];return{ok:!0,car:a.id,waitSeconds:Math.max(0,a.pickup-n),pickup:a.pickup,reason:r.reason,priority:a.priority}}var Ea=()=>Array.from({length:4},(s,e)=>({id:"E"+(e+1),floor:1,ready:0}));function Zh(s,e,t,n=0,i=Si){let r=h0(s,e,t,n,i);if(!r.ok)return r;let o=s.find(l=>l.id===r.car),a=e.luggage?2:1;return o.ready=r.pickup+i.doorCycleSeconds+i.boardingSecondsPerPerson*a+Ir(e.origin||1,e.destination,i)+i.doorCycleSeconds,o.floor=e.destination,{...r,ready:o.ready}}function d0(s){let e=s>>>0;return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function f0(s,e=Si){let t=Us[s],n=d0(e.seed),i=[];for(let r=0;r<t.people;r++){let o=n(),a=o<t.officeShare?bi[Math.floor(n()*bi.length)]:o<t.officeShare+(1-t.officeShare)*.6?Fs[Math.floor(n()*Fs.length)]:n()<.65?tc[Math.floor(n()*tc.length)]:25,l=s==="midday"&&n()<.35||s==="night"&&n()<.25?a:1;i.push({id:r,at:Math.floor(n()*e.durationSeconds),origin:l,destination:l===1?a:1,luggage:a>=21&&n()<.2})}return i.sort((r,o)=>r.at-o.at||r.id-o.id)}function ic(s,e=!0,t=Si){let n=f0(s,t),i=Ea(),r=[],o=[],a=[],l=0,c=0,u=0;for(let f=0;f<3600&&(l<n.length||r.length);f++){for(;l<n.length&&n[l].at<=f;)r.push(n[l++]);c=Math.max(c,r.length);let _=i.map((g,m)=>({c:g,i:m})).filter(g=>g.c.ready<=f);for(e||_.sort((g,m)=>(g.i-u+4)%4-(m.i-u+4)%4);_.length;){let g=r.filter(U=>U.at+t.dispatchHoldSeconds<=f);if(!g.length)break;let m=g[0],p=0;e&&(p=_.map((U,V)=>({k:V,cost:Ir(U.c.floor,m.origin,t)+nc(U.i,m.destination,s)*4})).sort((U,V)=>U.cost-V.cost||U.k-V.k)[0].k);let{c:T,i:S}=_.splice(p,1)[0],x=Math.sign(m.destination-m.origin),C=0,w=new Set,L=g.filter(U=>U.origin===m.origin&&Math.sign(U.destination-U.origin)===x).filter(U=>{let V=U.luggage?2:1;return C+V>t.capacityPeople?!1:(C+=V,w.add(U.destination),!0)}),N=f+Ir(T.floor,m.origin,t),E=[...w].sort((U,V)=>x>0?U-V:V-U),v=N+t.doorCycleSeconds+L.length*t.boardingSecondsPerPerson,P=m.origin;for(let U of E)v+=Ir(P,U,t)+t.doorCycleSeconds,P=U;for(let U of L)o.push({...U,car:T.id,board:N,wait:N-U.at}),r.splice(r.indexOf(U),1);a.push({car:T.id,pickup:N,finish:v,people:L.length,loadUnits:C,stops:E}),T.floor=P,T.ready=v,u=(S+1)%4}}let h=o.map(f=>f.wait).sort((f,_)=>f-_),d=f=>h.length?h[Math.min(h.length-1,Math.ceil(f*h.length)-1)]:null;return{mode:s,optimized:e,assumptions:t,people:n.length,served:o.length,unserved:n.length-o.length,meanWaitSeconds:h.reduce((f,_)=>f+_,0)/Math.max(1,h.length),p95WaitSeconds:d(.95),maxWaitSeconds:d(1),peakQueue:c,trips:a,passengers:o,boundary:"Sensitivity simulation only; no measured waiting time, certified handling capacity or actual equipment control."}}function jh(s,e){let t=s.clone(!0);return t.position.y-=Cr(e),t.updateMatrix(),t}function Ta(s,e,t,n=!1){let i;if(s.traverse(o=>{o.userData.liftFloor===e&&(i=o)}),!i)return null;s.updateWorldMatrix(!0,!0);let r=i.localToWorld(new I(...t));return n?r:s.worldToLocal(r)}var sc=s=>({1:"ground",2:"restaurant2",3:"conference3",4:"wellness4",5:"innovation5",6:"innovation6",7:"client7",8:"research8",12:"office",21:"hotel21",22:"hotel",23:"hotel23",24:"hotel24",25:"bar"})[s]||"rental"+s;function $h(s){s.models.lifts=s.models.ground.clone(!0),s.models.lifts.name="R611_Lift_Operations_View";let e=new Et(new I(0,0,-1),3.6),t=new Map;s.models.lifts.traverse(i=>{if(!i.isMesh)return;let r=o=>{if(!t.has(o)){let a=o.clone();a.clippingPlanes=[e],t.set(o,a)}return t.get(o)};i.material=Array.isArray(i.material)?i.material.map(r):r(i.material)}),s.models.lifts.visible=!1,s.models.whole.parent.add(s.models.lifts),s.VIEWS.push({id:"lifts",group:"\u5EFA\u7B51\u603B\u89C8",cn:"\u7535\u68AF\u5206\u7EC4\u4E0E\u5019\u68AF",en:"LIFT GROUPING + ACCESS",sub:"\u5019\u68AF\u5256\u9762 \xB7 \u56DB\u90E8\u5BA2\u68AF \xB7 \u5206\u65F6\u7FA4\u63A7\u4E0E\u76EE\u7684\u697C\u5C42\u6838\u9A8C",desc:"\u529E\u516C\u3001\u5546\u4E1A\u4E0E\u9152\u5E97\u9152\u5427\u91C7\u7528\u5206\u65F6\u4F18\u5148\u53CA\u5171\u4EAB\u589E\u63F4\u3002\u4FDD\u7559\u4E95\u9053\u4E0E\u5C42\u95E8\uFF0C\u5728\u539F\u5019\u68AF\u5385\u589E\u52A0\u95E8\u5934\u7F16\u53F7\u3001\u5230\u68AF\u63D0\u793A\u53CA\u76EE\u7684\u697C\u5C42\u9762\u677F\u3002",stats:[["\u5BA2\u68AF","E1\u2014E4 / 4\u90E8"],["\u5206\u65F6\u6A21\u5F0F","\u65E9\u9AD8\u5CF0 / \u5348\u95F4 / \u591C\u95F4"],["\u72B6\u6001","\u6982\u5FF5\u8C03\u5EA6"]],legend:[["#315d59","\u529E\u516C\u4F18\u5148"],["#bd9655","\u516C\u5171\u4E0E\u9152\u5E97"]],note:"\u771F\u5B9E\u901F\u5EA6\u3001\u8F7D\u91CD\u3001\u8FD0\u529B\u3001\u5730\u4E0B\u505C\u9760\u53CA\u6D88\u9632\u8054\u52A8\u5F85\u4E13\u9879\u786E\u8BA4\u3002\u6A21\u62DF\u7B49\u5F85\u4E0D\u7B49\u4E8E\u5B9E\u9645\u8FD0\u884C\u6570\u636E\u3002\u524D\u65B9\u7A7A\u95F4\u4EC5\u4F5C\u5256\u5207\u9690\u85CF\uFF0C\u539F\u5E03\u5C40\u4FDD\u7559\u3002"}),s.LABELS.lifts=[];let n=s.VIEWS.find(i=>i.id==="whole");n.cn="R6.11.1 \u6574\u680B\u5EFA\u7B51",n.sub="\u4FDD\u7559R6.10\u8BBE\u8BA1 \xB7 \u65B0\u589E\u7535\u68AF\u5206\u7EC4\u3001\u6743\u9650\u53CA\u5019\u68AF\u6F14\u793A"}function Jh(s){let{models:e,state:t,camera:n,controls:i,select:r}=s,o=s.VIEWS.find(J=>J.id==="whole");o.cn="R6.11.1 \u6574\u680B\u5EFA\u7B51",o.sub="\u4FDD\u7559R6.10\u8BBE\u8BA1 \xB7 \u65B0\u589E\u7535\u68AF\u5206\u7EC4\u3001\u6743\u9650\u4E0E\u5019\u68AF";let a=document.querySelector('#nav button[data-view="whole"] .nav-title')||document.querySelector('#nav button[data-view="whole"] span');a&&(a.innerHTML="R6.11.1 \u6574\u680B\u5EFA\u7B51<small><br>WHOLE BUILDING</small>"),t.view==="whole"&&(document.querySelector("#title").textContent=o.cn,document.querySelector("#subtitle").textContent=o.sub,document.querySelector("#infoTitle").textContent=o.cn+" / "+o.en);let l=new Map;e.whole.traverse(J=>{J.userData.liftFloor&&l.set(J.userData.liftFloor,J)});for(let J of Yi){let ue=e[sc(J)];if(!ue)continue;let Ne=!1;ue.traverse(Ae=>{Ae.userData.liftFloor===J&&(Ne=!0)}),Ne||ue.add(jh(l.get(J),J))}for(let J of["r6local"]){let ue=!1;e[J].traverse(Ne=>{Ne.userData.liftFloor===1&&(ue=!0)}),ue||e[J].add(l.get(1).clone(!0))}let c=document.createElement("details");c.id="liftControls",c.className="lift-controls",c.innerHTML=`<summary>\u7535\u68AF\u5206\u7EC4\u3001\u6743\u9650\u4E0E\u5019\u68AF / LIFTS</summary><label>\u8FD0\u8425\u65F6\u6BB5<select id="liftMode">${Object.entries(Us).map(([J,ue])=>`<option value="${J}">${ue.cn}</option>`).join("")}</select></label><div id="liftCarStatus" class="lift-car-status"></div><label>\u5019\u68AF\u697C\u5C42<select id="liftOrigin">${Yi.map(J=>`<option value="${J}">${J}F</option>`).join("")}</select></label><div class="actions"><button id="liftFocus">\u67E5\u770B\u5019\u68AF\u5385</button><button id="liftOverview">\u6574\u680B\u5EFA\u7B51</button></div><label>\u8EAB\u4EFD / ACCESS<select id="liftCredential"><option value="public">\u516C\u5171\u5546\u4E1A\u8BBF\u5BA2</option><option value="employee">\u529E\u516C\u5458\u5DE5</option><option value="visitor">\u9884\u7EA6\u529E\u516C\u8BBF\u5BA2</option><option value="hotel">\u9152\u5E97\u623F\u5361</option><option value="bar">\u9152\u5427\u9884\u7EA6</option></select></label><div id="liftOfficeGrant"><label>\u6388\u6743\u79DF\u6237\u529E\u516C\u5C42<select id="liftGrant">${bi.map(J=>`<option value="${J}" ${J===16?"selected":""}>${J}F${[7,8].includes(J)?" \xB7 \u534E\u5357\u5206\u90E87/8F":[15,16].includes(J)?" \xB7 futureAI 15/16F":""}</option>`).join("")}</select></label></div><label id="liftHotelGrant" hidden>\u623F\u5361\u5BA2\u623F\u697C\u5C42<select id="liftRoomFloor"><option value="22">22F</option><option value="23">23F</option></select></label><label class="check">\u9884\u7EA6 / \u623F\u5361\u5DF2\u6838\u9A8C<input id="liftVerified" type="checkbox"></label><label>\u76EE\u7684\u697C\u5C42<select id="liftDestination">${Yi.map(J=>`<option value="${J}" ${J===2?"selected":""}>${J}F</option>`).join("")}</select></label><label class="check">\u884C\u674E\u6216\u65E0\u969C\u788D\u5019\u68AF<input id="liftLuggage" type="checkbox"></label><div class="actions"><button id="liftCall">\u6838\u9A8C\u5E76\u6D3E\u68AF</button><button id="liftReset">\u6E05\u7A7A\u6F14\u793A</button></div><output id="liftResult" aria-live="polite">\u8BF7\u9009\u62E9\u8EAB\u4EFD\u548C\u76EE\u7684\u697C\u5C42\u3002\u5206\u7EC4\u4E3A\u8FD0\u8425\u6A21\u62DF\uFF0C\u4E0D\u662F\u5B9E\u4F53\u9694\u65AD\u3002</output><div class="actions"><button id="liftPlay">\u64AD\u653E\u5019\u68AF\u6F14\u793A</button><button id="liftFlow">\u663E\u793A\u5230\u68AF\u6307\u5F15</button><button id="liftSignToggle">\u9690\u85CF\u95E8\u5934\u6307\u5F15</button></div><label class="check">\u6682\u505C\u666E\u901A\u6D3E\u68AF \xB7 \u8054\u52A8\u793A\u610F<input id="liftSuspend" type="checkbox"></label><details id="liftTest"><summary>\u5BA2\u6D41\u654F\u611F\u6027\u6D4B\u8BD5</summary><p id="liftAssumptions">10\u5206\u949F\u6982\u5FF5\u5BA2\u6D41\uFF1B\u5BB9\u91CF12\u4EBA\u30013m/s\u53CA\u5F00\u5173\u95E8\u5468\u671F\u5747\u4E3A\u672A\u786E\u8BA4\u5047\u8BBE\u3002</p><label>\u6A21\u578B\u8F7D\u5BA2\u4E0A\u9650<select id="liftTestCapacity"><option value="12">12\u4EBA\uFF08\u5047\u8BBE\uFF09</option><option value="8">8\u4EBA\uFF08\u654F\u611F\u6027\uFF09</option></select></label><button id="liftPeakTest">\u8FD0\u884C\u672C\u65F6\u6BB5\u6D4B\u8BD5</button><output id="liftPeakResult"></output></details><p class="info">\u95E8\u524D\u4FDD\u6301\u901A\u884C\uFF1B\u5927\u7EC4\u7B49\u5019\u7559\u5728\u5171\u4EAB\u5927\u5802\u3002\u884C\u674E\u4E0E\u65E0\u969C\u788D\u6807\u8BB0\u4E0D\u7ED5\u8FC7\u6743\u9650\u3002\u4E0D\u5B89\u6392\u672A\u8D2F\u901A\u7684\u670D\u52A1\u68AF\uFF1BB1/B2\u505C\u9760\u3001\u6B63\u5F0F\u8FD0\u529B\u53CA\u6D88\u9632\u8054\u52A8\u5F85\u4E13\u9879\u590D\u6838\u3002</p>`,document.querySelector("#stats").after(c);let u="morning",h=Ea(),d=0,f=!1,_=!1,g=!1,m=!0,p=null,T=[],S,x=Object.fromEntries(ec.map(J=>[J.id,[]])),C=[],w=J=>c.querySelector(J),L=w("#liftCarStatus"),N=w("#liftResult"),E=new Map,v=[];for(let J of new Set(Object.values(e)))J.traverse(ue=>{ue.userData.liftUpgrade&&C.push(ue),(ue.userData.liftSign||ue.userData.liftIndicator)&&(ue.material=ue.material.clone(),x[ue.userData.liftCar||ue.userData.liftIndicator].push(ue))});function P(J,ue,Ne){let Ae=J+"|"+ue+"|"+Ne;if(E.has(Ae))return E.get(Ae);let K=document.createElement("canvas");K.width=640,K.height=180;let j=K.getContext("2d");j.fillStyle=Ne?"#9b713a":"#193733",j.fillRect(0,0,640,180),j.fillStyle="#fff9e9",j.font="bold 50px sans-serif",j.fillText(J+"  "+ue.split(" / ")[0],24,66),j.font="28px sans-serif",j.fillText(ue.split(" / ")[1],24,118),j.font="22px sans-serif",j.fillText(Ne?"\u6309\u6307\u5F15\u5019\u68AF / ASSIGNED":"\u8BF7\u5728\u95E8\u4FA7\u5019\u68AF / KEEP DOOR CLEAR",24,157);let le=new hr(K);return le.colorSpace=wt,E.set(Ae,le),le}function U(){L.replaceChildren();for(let J=0;J<4;J++){let ue=h[J],Ne=p?.ok&&p.car===ue.id&&d<p.pickup+8,Ae=qh[Us[u].roles[J]],K=document.createElement("div");K.className="lift-car"+(Ne?" assigned":""),K.textContent=ue.id+" \xB7 "+Ae.split(" / ")[0]+" \xB7 "+(ue.ready>d?"\u5DF2\u6392\u4EFB\u52A1":"\u53EF\u6D3E\u68AF"),L.append(K);let j=P(ue.id,Ae,Ne);for(let le of x[ue.id])le.userData.liftSign&&le.userData.liftCar===ue.id&&(le.material.map=j,le.material.emissiveMap=j,le.material.needsUpdate=!0,le.visible=m),le.userData.liftIndicator===ue.id&&(le.material.color.set(Ne?"#edc775":"#d5e4de"),le.material.emissive.set(Ne?"#b78130":"#31413f"))}document.body.dataset.liftMode=u,document.body.dataset.liftCalls=T.length,document.body.dataset.liftSuspended=String(_)}function V(){for(let J of v)J.removeFromParent(),J.geometry.dispose(),J.material.dispose();v.length=0}function Y(){if(V(),!g||!p?.ok)return;let J=e[t.view],ue=ec.find(Ue=>Ue.id===p.car),Ne=p.origin,Ae=t.view==="whole"||t.view===sc(Ne)||Ne===1&&t.view==="lifts";if(!J||!Ae)return;let K=[[ue.x,.05,2.9],[ue.x,.05,1.62]].map(Ue=>Ta(J,Ne,Ue));if(K.some(Ue=>!Ue))return;let j=new Pt().setFromPoints(K),le=new dn(j,new hn({color:"#c69b50",depthTest:!1}));le.name="R611_assigned_lift_route",le.renderOrder=9,J.add(le),v.push(le)}function $(){let J=Number(w("#liftOrigin").value);r(J===1?"lifts":sc(J));let ue=e[t.view],Ne=Ta(ue,J,[0,J===1?2.2:9,12],!0),Ae=Ta(ue,J,[.2,1.7,1.42],!0);!Ne||!Ae||(n.fov=60,n.updateProjectionMatrix(),i.minDistance=.4,n.position.copy(Ne),i.target.copy(Ae),i.update(),c.open=!0,Y())}function Z(){return{origin:Number(w("#liftOrigin").value),destination:Number(w("#liftDestination").value),credential:w("#liftCredential").value,grantFloor:Number(w("#liftGrant").value),grantRoomFloor:Number(w("#liftRoomFloor").value),verified:w("#liftVerified").checked,luggage:w("#liftLuggage").checked,suspended:_}}function se(){let J=Z(),ue=Zh(h,J,u,d);return p={...ue,...J},ue.ok?(T.push(p),N.textContent=`\u8BF7\u524D\u5F80 ${ue.car} \xB7 \u6A21\u62DF\u5019\u68AF\u7EA6 ${Math.ceil(ue.waitSeconds)} \u79D2\u3002${ue.reason}\u3002${J.luggage?"\u884C\u674E\u4E0E\u65E0\u969C\u788D\u6807\u8BB0\u5DF2\u4FDD\u7559\uFF1B\u8BBE\u5907\u5C3A\u5BF8\u5F85\u786E\u8BA4\u3002":""}`):N.textContent="\u6682\u4E0D\u6D3E\u68AF\uFF1A"+ue.reason,N.dataset.allowed=String(ue.ok),document.body.dataset.liftAssigned=ue.car||"",U(),Y(),p}function G(){h=Ea(),d=0,f=!1,p=null,T=[],V(),N.textContent="\u6F14\u793A\u5DF2\u6E05\u7A7A\uFF0C\u9009\u62E9\u76EE\u7684\u697C\u5C42\u540E\u6838\u9A8C\u3002",N.removeAttribute("data-allowed"),w("#liftPlay").textContent="\u64AD\u653E\u5019\u68AF\u6F14\u793A",U()}function de(){c.hidden=!1,U(),Y()}w("#liftMode").onchange=()=>{u=w("#liftMode").value,G()},w("#liftCall").onclick=se,w("#liftFocus").onclick=$,w("#liftOverview").onclick=()=>r("whole"),w("#liftReset").onclick=G,w("#liftCredential").onchange=()=>{let J=w("#liftCredential").value;w("#liftOfficeGrant").hidden=!["employee","visitor"].includes(J),w("#liftHotelGrant").hidden=J!=="hotel"},w("#liftCredential").dispatchEvent(new Event("change")),w("#liftFlow").onclick=()=>{g=!g,w("#liftFlow").textContent=g?"\u9690\u85CF\u5230\u68AF\u6307\u5F15":"\u663E\u793A\u5230\u68AF\u6307\u5F15",Y(),document.body.dataset.liftFlow=String(g)},w("#liftSignToggle").onclick=()=>{m=!m,w("#liftSignToggle").textContent=m?"\u9690\u85CF\u95E8\u5934\u6307\u5F15":"\u663E\u793A\u95E8\u5934\u6307\u5F15";for(let J of C)J.visible=m;U()},w("#liftSuspend").onchange=()=>{_=w("#liftSuspend").checked,_&&(f=!1,N.textContent="\u666E\u901A\u6D3E\u68AF\u6682\u505C\u3002\u5B9E\u9645\u8FD4\u57FA\u7AD9\u3001\u6D88\u9632\u548C\u758F\u6563\u7531\u4E13\u9879\u5B89\u5168\u7CFB\u7EDF\u51B3\u5B9A\u3002"),U()},w("#liftPeakTest").onclick=()=>{let J=Number(w("#liftTestCapacity").value),ue={...Si,capacityPeople:J},Ne=ic(u,!1,ue),Ae=ic(u,!0,ue);w("#liftPeakResult").textContent=`\u5047\u8BBE ${Ae.people} \u4EBA/10\u5206\u949F\uFF0C${J} \u4EBA\u6A21\u578B\u4E0A\u9650\u3002\u5171\u4EAB\u57FA\u7EBF\u5E73\u5747 ${Ne.meanWaitSeconds.toFixed(1)}s / P95 ${Ne.p95WaitSeconds.toFixed(1)}s\uFF1B\u5206\u65F6\u65B9\u6848\u5E73\u5747 ${Ae.meanWaitSeconds.toFixed(1)}s / P95 ${Ae.p95WaitSeconds.toFixed(1)}s\u3002\u6392\u961F\u5CF0\u503C ${Ae.peakQueue} \u4EBA\uFF0C\u672A\u670D\u52A1 ${Ae.unserved} \u4EBA\u3002${Ae.p95WaitSeconds>Ne.p95WaitSeconds?"\u672C\u6837\u672C\u5206\u65F6P95\u66F4\u9AD8\uFF0C\u9700\u4FDD\u7559\u5F39\u6027\u589E\u63F4\u53CA\u590D\u6838\u771F\u5B9E\u5BA2\u6D41\u3002":""}\u4EE5\u4E0A\u4E0D\u662F\u5B9E\u6D4B\u6216\u8FD0\u529B\u9A8C\u6536\u3002`,window.LIFT611.lastPeak={baseline:Ne,proposed:Ae}},w("#liftPlay").onclick=()=>{f=!f&&!_,w("#liftPlay").textContent=f?"\u6682\u505C\u5019\u68AF\u6F14\u793A":"\u64AD\u653E\u5019\u68AF\u6F14\u793A"};let me=-1;function Ee(J){S===void 0&&(S=J);let ue=Math.min(.1,(J-S)/1e3);if(S=J,f&&(d+=ue*5,Math.floor(d)!==me&&(me=Math.floor(d),U()),p?.ok)){let Ne=Math.max(0,p.pickup-d);N.textContent=Ne>0?`${p.car} \xB7 \u6A21\u62DF\u5269\u4F59 ${Math.ceil(Ne)}s`:`${p.car} \xB7 \u6A21\u62DF\u5230\u68AF\u65F6\u95F4\u5DF2\u5230\uFF0C\u8BF7\u4F9D\u6307\u5F15\u5019\u68AF\u3002\u4E0D\u662F\u8BBE\u5907\u5B9E\u65F6\u72B6\u6001\u3002`}requestAnimationFrame(Ee)}requestAnimationFrame(Ee),window.LIFT611={call:se,reset:G,focus:$,onSelect:de,get mode(){return u},get cars(){return h},get history(){return T},get clock(){return d},get signs(){return m},lastPeak:null},U()}var p0="HAIXU R6.10",Qh={version:p0,units:"m",up:"Y",north:"-Z",bounds:[-30,-10,-18,10],groundElevation:0,terraceElevation:4.8,unchanged:{tower:[32,32],height:100,core:[16,16],indoorRestaurantSeats:76,privateDiningRooms:4,storeArea:120,cafeArea:210,cafeSeats:20,stairRisers:32,liftReservation:[-22.2,6,-19.6,8.8],stairOpening:[-29.2,-2.5,-25.4,4.1],restaurantDoor:[-15.73,.8,-15.73,2.6]},diningZones:[{id:"north",cn:"\u5317\u4FA7\u9732\u5929\u9910\u996E",rect:[-29.1,-9,-21.2,-3.1]},{id:"middle",cn:"\u4E2D\u6BB5\u9732\u5929\u9910\u996E",rect:[-25.2,-3.1,-21.2,3.8]}],diningBaseline:{area:41.76,areaBasis:"R6 dining pergola 7.2 x 5.8 m, including service margins; not a surveyed net dining area",seats:8},groundZones:[{id:"lounge",cn:"\u5171\u4EAB\u5019\u9910\u4E0E\u5546\u52A1\u4F11\u606F",rects:[[-30,-10,-21.4,-2.5]]},{id:"service",cn:"\u5206\u67DC\u50A8\u7269\u3001\u5E03\u8349\u4E0E\u6E05\u6D01",rects:[[-21.4,-10,-18,-7.2]]},{id:"north_passage",cn:"\u4FA7\u95E8\u5230\u8FBE\u4E0E\u540E\u52E4\u901A\u884C",rects:[[-21.4,-7.2,-18,-2.5]]},{id:"light_drinks",cn:"\u8F7B\u996E\u670D\u52A1\u4E0E\u5458\u5DE5\u64CD\u4F5C",rects:[[-25.4,-2.5,-21.4,4.1]]},{id:"east_passage",cn:"\u8FDE\u7EED\u516C\u5171\u901A\u884C",rects:[[-21.4,-2.5,-18,4.1]]},{id:"arrival",cn:"\u897F\u5165\u53E3\u3001\u8FCE\u5BBE\u548C\u5782\u76F4\u4EA4\u901A\u524D\u5385",rects:[[-30,4.1,-18,6],[-30,6,-22.2,8.8],[-19.6,6,-18,8.8],[-30,8.8,-18,10]]},{id:"stair_lift",cn:"\u65E2\u6709\u697C\u68AF\u4E0E\u7535\u68AF\u9884\u7559",rects:[[-29.2,-2.5,-25.4,4.1],[-22.2,6,-19.6,8.8]]},{id:"edge_clearance",cn:"\u697C\u68AF\u897F\u4FA7\u8FB9\u5E26",rects:[[-30,-2.5,-29.2,4.1]]}],mainRoutes:[{id:"Ground stair access",level:0,width:1.6,points:[[-30,7.1],[-28.2,7.1],[-28.2,4.25]]},{id:"Ground lift access",level:0,width:1.2,points:[[-30,7.1],[-23.05,7.1],[-23.05,4.9],[-20.9,4.9],[-20.9,6]]},{id:"Ground lounge access",level:0,width:1.2,points:[[-30,7.1],[-23.05,7.1],[-23.05,4.7],[-24.55,4.7],[-24.55,-2.7],[-24.55,-6.2],[-26,-6.2]]},{id:"Ground side door",level:0,width:1.6,points:[[-23.05,4.9],[-20.2,4.9],[-20.2,-5.9],[-18,-5.9]]},{id:"Terrace restaurant access",level:4.8,width:1.6,points:[[-26.4,4.9],[-20.2,4.9],[-20.2,1.7],[-15.5,1.7]]},{id:"Terrace lift access",level:4.8,width:1.2,points:[[-20.9,6],[-20.9,4.9],[-20.2,4.9]]},{id:"Terrace dining access",level:4.8,width:1.6,points:[[-20.2,4.9],[-20.2,-6.25],[-22.1,-6.25],[-25.45,-6.25]]}],tables:[...[-27.3,-23.65].flatMap(s=>[-7.85,-4.55].map(e=>({x:s,z:e,seats:4,w:1.2,d:1.45,kind:"four",envelope:[s-1.65,e-.8,s+1.65,e+.8]}))),...[-2.05,-.35,1.35,3.05].map(s=>({x:-23.6,z:s,seats:2,w:.76,d:.76,kind:"two",envelope:[-24.9,s-.58,-22.3,s+.58]}))],clearanceAssumptions:{fourSeatEnvelope:"1.20 x 1.45 m table, four 0.60 m chairs on east/west sides; 3.30 x 1.60 m pullback envelope",twoSeatEnvelope:"0.76 m table, two 0.60 m concept chairs; 2.60 x 1.16 m pullback envelope; shared eastern approach",mainPath:1.6,entry:2.4,sideDoor:1.9,restaurantDoor:1.8,barStaffAisle:1.175},unresolved:["UNRESOLVED: eight R6 podium columns and two R6.1 link supports project onto the basement structure; no new supports or deck extensions proposed","UNRESOLVED: public lift pit, foundations and through-building goods lift are not verified or operational","Dining increase requires crowd/planting load, wind, drainage/waterproofing, fire egress and accessible route review","Nonphysical goods-lift reservation overlaps a portion of the conceptual northern terrace circulation; must be resolved before operation","Light-drinks equipment supply, wastewater, electrical capacity, waste storage and food-service conditions require review"],labels:[{cn:"\u9732\u5929\u9910\u996E24\u5E2D \xB7 74.21\u33A1",en:"OUTDOOR DINING / 24 SEATS",at:[-25.8,6.35,-6.35]},{cn:"\u4E2D\u6BB5\u53CC\u4EBA\u9910\u684C8\u5E2D",en:"PAIR DINING / 8 SEATS",at:[-23.6,6.35,1.2]},{cn:"1.6\u7C73\u8FDE\u7EED\u4E3B\u6B65\u9053",en:"1.6m MAIN WALK",at:[-20.2,5.9,-.3]},{cn:"\u5171\u4EAB\u5019\u9910\u4E0E\u5546\u52A1\u4F11\u606F",en:"WAITING + PUBLIC LOUNGE",at:[-26.6,2.4,-6]},{cn:"\u8F7B\u996E\u670D\u52A1 \xB7 \u4E0D\u8BBE\u91CD\u9910\u996E\u53A8\u623F",en:"LIGHT DRINKS / NO HOT KITCHEN",at:[-23.45,2.4,.8]},{cn:"\u9910\u5385\u8FCE\u5BBE\u4E0E\u9884\u7EA6\u6838\u9A8C",en:"LANXI ARRIVAL + RESERVATIONS",at:[-24,2.3,8.7]},{cn:"\u5206\u67DC\u50A8\u7269\u4E0E\u8865\u7ED9",en:"SEPARATE STORAGE",at:[-19.7,2.4,-8.6]}]};function ed(s,e){for(let i of["r6local","r6podium"])Object.assign(s.find(r=>r.id===i),{cn:i==="r6local"?"R6.10 \u4E00\u4E8C\u5C42\u8FDE\u63A5":"R6.10 \u88D9\u697C\u9910\u996E\u4E0E\u4F11\u606F",group:"\u5546\u4E1A\u88D9\u697C / PODIUM",sub:"\u9732\u5929\u9910\u996E24\u5E2D\u3001\u7EA674.21\u33A1\uFF1B\u9996\u5C4218\u4E2A\u5019\u9910\u4E0E\u4F11\u606F\u4F4D\u7F6E\u3002",desc:"\u590D\u752812\xD720m\u88D9\u697C\u300132\u7EA7\u697C\u68AF\u3001\u7535\u68AF\u9884\u7559\u3001\u65E2\u6709\u5E73\u53F0\u548C\u9910\u53851.8m\u95E8\u6D1E\u3002\u5317\u4FA7\u4E0E\u4E2D\u6BB5\u589E\u52A0\u9910\u996E\uFF0C\u4E1C\u4FA71.6m\u4E3B\u6B65\u9053\u4FDD\u7559\uFF1B\u9996\u5C42\u8BBE\u7F6E\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u8F7B\u996E\u53CA\u5206\u67DC\u50A8\u7269\u3002",stats:[["\u9732\u5929\u9910\u996E","24\u5E2D / 74.21\u33A1"],["\u9996\u5C42","240\u33A1 / 18\u5E2D"],["\u5BA4\u5185\u6F9C\u5E2D","76\u5E2D\u4FDD\u7559"]],note:"\u5EA7\u4F4D\u4E3A\u6982\u5FF5\u6392\u5E03\uFF1B\u88D9\u697C\u57FA\u7840\u548C\u652F\u627F\u3001\u7535\u68AF\u5E95\u5751\u3001\u8377\u8F7D\u3001\u906E\u9633\u9632\u98CE\u3001\u6D88\u9632\u3001\u9632\u6C34\u6392\u6C34\u53CA\u540E\u52E4\u5C1A\u5F85\u4E13\u9879\u590D\u6838\u3002"});Object.assign(s.find(i=>i.id==="restaurant2"),{sub:"\u5BA4\u518576\u5E2D\u4E0E\u56DB\u95F4\u5305\u623F\u4FDD\u7559\uFF1B\u82B1\u56ED\u9732\u5929\u9910\u996E\u6269\u81F324\u5E2D\u3002",stats:[["\u5BA4\u5185","76\u5E2D / \u56DB\u95F4\u5305\u623F"],["\u9732\u5929","24\u5E2D"],["\u5BA4\u5916\u9910\u996E\u533A","74.21\u33A1"]],desc:"\u5BA4\u5185\u9910\u5385\u4FDD\u6301\u539F\u6837\uFF1B\u5317\u4FA716\u5E2D\u4E0E\u4E2D\u6BB58\u5E2D\u7EC4\u6210\u65B0\u7684\u9732\u5929\u9910\u996E\u533A\u3002\u4FDD\u7559\u5357\u4FA7\u516C\u5171\u4F11\u606F\u3001\u5916\u56F4\u82B1\u6C60\u548C\u697C\u68AF\u3001\u7535\u68AF\u3001\u9910\u5385\u4E4B\u95F4\u76841.6m\u4E3B\u6B65\u9053\u3002"}),Object.assign(s.find(i=>i.id==="ground"),{sub:"\u5171\u4EAB\u5927\u5802\u53CA\u53CC\u5E97\u4FDD\u7559\uFF1B\u5C0F\u697C\u9996\u5C42\u5B8C\u5584\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u8F7B\u996E\u4E0E\u50A8\u7269\u3002",stats:[["\u5854\u697C / \u88D9\u697C","1024 / 240\u33A1"],["\u5496\u5561\u5385","20\u5E2D\u4FDD\u7559"],["\u5C0F\u697C\u4F11\u606F","18\u5E2D"]]});let t=s.find(i=>i.id==="whole");t.cn="R6.10 \u6574\u680B\u5EFA\u7B51",t.sub="\u88D9\u697C\u9996\u5C42\u529F\u80FD\u4F18\u5316 \xB7 \u4E8C\u697C\u9732\u5929\u9910\u996E24\u5E2D \xB7 \u5168\u697C\u56FE\u7EB8\u4FDD\u7559";let n=i=>({cn:i.cn,en:i.en,at:new I(...i.at)});e.ground=e.ground.filter(i=>!["\u897F\u4FA7\u5546\u4E1A\u4F11\u95F2","\u9910\u5385\u8FCE\u5BBE\u4E0E\u5019\u9910","\u7075\u6D3B\u5C55\u793A\u4E0E\u6E05\u6D01\u50A8\u7269"].some(r=>i.cn.includes(r))),e.ground.push(...Qh.labels.filter(i=>i.at[1]<4).map(n))}function td(s){let{models:e,state:t,camera:n,controls:i,select:r}=s,o=document.createElement("details");o.id="podium610Controls",o.innerHTML='<summary>\u88D9\u697C 1F / \u82B1\u56ED 2F</summary><div class="actions"><button id="pod610-ground">\u5C0F\u697C\u9996\u5C42</button><button id="pod610-terrace">\u4E8C\u697C\u9732\u5929\u9910\u996E</button><button id="pod610-section">\u4E00\u4E8C\u5C42\u8FDE\u63A5</button><button id="pod610-envelopes">\u663E\u793A\u62C9\u6905\u8303\u56F4</button><button id="pod610-routes">\u663E\u793A\u516C\u5171\u6B65\u9053</button></div><p class="info">24\u4E2A\u9732\u5929\u9910\u5EA7\uFF1B18\u4E2A\u9996\u5C42\u5019\u9910\u4E0E\u4F11\u606F\u4F4D\u7F6E\u3002\u672A\u63A5\u901A\u7684\u540E\u52E4\u68AF\u53CA\u7ED3\u6784\u98CE\u9669\u4FDD\u7559\u4E3A\u6982\u5FF5\u6807\u8BB0\u3002</p>',document.querySelector("#stats").after(o);let a="both",l=!1;function c(){let f=a==="ground"?[new Et(new I(0,-1,0),4.35)]:a==="terrace"?[new Et(new I(0,1,0),-4.52)]:[];e.r6podium.traverse(_=>{if(_.isMesh)for(let g of Array.isArray(_.material)?_.material:[_.material])g.clippingPlanes=f}),document.body.dataset.podium610Mode=a}function u(f,_){n.position.fromArray(f),i.target.fromArray(_),i.update()}function h(f){r("r6podium"),a=f,c(),window.R6.config.ceiling=!1,document.querySelector("#r6-ceiling").checked=!1,window.R6.config.glass=f==="both",document.querySelector("#r6-glass").checked=window.R6.config.glass,window.R6.apply(),f==="ground"?u([-42,24,22],[-24,.7,0]):f==="terrace"?u([-41,25,-22],[-24,5.3,0]):u([-43,15,22],[-24,3,0]),o.open=!0}document.querySelector("#pod610-ground").onclick=()=>h("ground"),document.querySelector("#pod610-terrace").onclick=()=>h("terrace"),document.querySelector("#pod610-section").onclick=()=>h("both"),document.querySelector("#pod610-envelopes").onclick=()=>{l=!l,window.R6.config.clearances=l,document.querySelector("#r6-clearances").checked=l,window.R6.apply(),document.querySelector("#pod610-envelopes").textContent=l?"\u9690\u85CF\u62C9\u6905\u8303\u56F4":"\u663E\u793A\u62C9\u6905\u8303\u56F4",document.body.dataset.podium610Envelopes=String(l)},document.querySelector("#pod610-routes").onclick=()=>{window.R6.config.routes=!window.R6.config.routes,document.querySelector("#r6-routes").checked=window.R6.config.routes,window.R6.apply(),document.body.dataset.podium610Routes=String(window.R6.config.routes)};let d=window.R6.onSelect;window.R6.onSelect=f=>{a="both",c(),o.hidden=!["whole","ground","restaurant2","r6local","r6podium"].includes(f),d(f)},window.PODIUM610={go:h,clip:c,onSelect:window.R6.onSelect}}var nd=[["b2","B2"],["b1","B1"],["ground","1F"],["restaurant2","2F"],["conference3","3F"],["wellness4","4F"],["innovation5","5F"],["innovation6","6F"],["client7","7F"],["research8","8F"],...Array.from({length:3},(s,e)=>["rental"+(e+9),e+9+"F"]),["office","12F"],...Array.from({length:8},(s,e)=>["rental"+(e+13),e+13+"F"]),["hotel21","21F"],["hotel","22F"],["hotel23","23F"],["hotel24","24F"],["bar","25F"],["roof","\u5C4B\u9762"]];function id(s,e){let t=nd.find(l=>l[0]===e),n=s.VIEWS.find(l=>l.id===e),i=e==="roof"?s.cutLevels.at(-1):s.cutLevels.find(l=>l.name===t[1]),r=e==="b1"||e==="b2",o=e==="ground"||e==="restaurant2",a=0;return s.models[e].traverseVisible(l=>{l.isMesh&&a++}),{id:e,floor:t[1],title:n.cn,elevation:i.y,height:i.h,extent:r?[-48,-48,48,48]:o?[-36,-24,20,24]:[-18,-18,18,18],scale:r?400:o?250:150,visibleMeshes:a,labels:(s.LABELS[e]||[]).map(l=>({cn:l.cn,en:l.en,x:l.at.x,z:l.at.z})),stats:n.stats,modelVersion:["ground","restaurant2"].includes(e)?"R6.10":"R6.9",drawingVersion:["ground","restaurant2"].includes(e)?"R6.10":"R6.9.1",projection:"Orthographic; metres; north=-Z",type:"Model-derived concept plan; not a construction drawing"}}function m0(s,e){if(!nd.find(u=>u[0]===e))throw Error("No floor "+e);let n={view:s.state.view,state:{...s.state},parking:{...window.PARKING?.settings}},i=s.models[e].parent,r=s.renderer,o=i.background?.clone(),a=r.getSize(new Be),l=r.getPixelRatio(),c=[];try{Object.assign(s.state,{glass:!0,ceiling:!1,lighting:!1,chandeliers:!1,labels:!1,rotate:!1,night:!1,routes:!1,mep:!1,clearances:!1}),s.select(e),(e==="b1"||e==="b2")&&(window.PARKING.settings.cover=!1,window.PARKING.settings.night=!1,window.PARKING.settings.lights=!1,window.PARKING.apply?.()),i.background=new ke("#ffffff"),i.children.forEach(w=>{w.isMesh&&w.geometry.type==="PlaneGeometry"&&w.geometry.parameters.width===550&&(c.push([w,w.visible]),w.visible=!1)});let u=s.models[e];u.updateMatrixWorld(!0),e==="roof"&&u.traverse(w=>{w.isMesh&&new It().setFromObject(w).max.y<98.25&&(c.push([w,w.visible]),w.visible=!1)});let f=e==="b1"||e==="b2"?[-48,-48,48,48]:e==="ground"||e==="restaurant2"?[-36,-24,20,24]:[-18,-18,18,18],_=f[2]-f[0],g=f[3]-f[1],m=(f[0]+f[2])/2,p=(f[1]+f[3])/2,T=new It().setFromObject(u),S=T.max.y,x=new ni(-_/2,_/2,g/2,-g/2,.01,1e3);x.up.set(0,0,-1),x.position.set(m,S+180,p),x.lookAt(m,S,p),x.updateMatrixWorld(),r.setPixelRatio(1),r.setSize(1800,Math.round(1800*g/_),!1),r.render(i,x);let C=r.domElement.toDataURL("image/png");return{...id(s,e),image:C}}finally{for(let[u,h]of c)u.visible=h;i.background=o,window.HAIXU_DRAWING_BATCH||(r.setPixelRatio(l),r.setSize(a.x,a.y,!1),Object.assign(s.state,n.state),window.PARKING?.settings&&Object.assign(window.PARKING.settings,n.parking),s.select(n.view))}}function sd(s){s.captureFloorDrawing=S=>m0(s,S),s.describeFloorDrawing=S=>id(s,S);let e=window.FLOOR_DRAWINGS||[];if(!e.length)return;let t=document.querySelector("#viewDetails"),n=document.createElement("section");n.className="floor-drawing-entry",n.innerHTML='<h3>\u8BBE\u8BA1\u56FE\u7EB8 / FLOOR DRAWINGS</h3><p class="drawing-current"></p><button id="openFloorDrawing">\u67E5\u770B\u672C\u5C42\u5E73\u9762\u56FE</button><small>\u5F53\u524D\u6A21\u578B\u6D3E\u751F\u5E73\u9762 \xB7 1F/2F\u5DF2\u66F4\u65B0\u81F3R6.10</small>',t.append(n);let i=document.createElement("button");i.id="drawingsCatalog",i.textContent="\u56FE\u7EB8",document.querySelector(".header-actions").append(i);let r=document.createElement("dialog");r.id="floorDrawingsDialog",r.innerHTML='<div class="drawing-toolbar"><div><b>\u6D77\u5E8F \xB7 \u5168\u697C\u8BBE\u8BA1\u56FE\u7EB8</b><small>B2\u201425F\u53CA\u5C4B\u9762 \xB7 CURRENT FLOOR PLANS</small></div><label>\u697C\u5C42<select id="drawingFloor"></select></label><label>\u56FE\u7EB8<select id="drawingSheet"></select></label><button id="drawingFit">\u9002\u5E94</button><button id="drawingZoomOut" aria-label="\u7F29\u5C0F\u56FE\u7EB8">\u2212</button><button id="drawingZoomIn" aria-label="\u653E\u5927\u56FE\u7EB8">\uFF0B</button><a id="drawingDownload" download>\u4E0B\u8F7D\u56FE\u7EB8</a><button id="drawingGo3D">\u8FDB\u5165\u672C\u5C423D</button><button id="drawingClose" aria-label="\u5173\u95ED\u56FE\u7EB8">\u5173\u95ED</button></div><div class="drawing-scroll"><img id="drawingImage" alt="\u697C\u5C42\u8BBE\u8BA1\u5E73\u9762\u56FE"></div><div class="drawing-status" role="status" aria-live="polite"></div>',document.body.append(r);let o=S=>r.querySelector(S),a=o("#drawingFloor"),l=o("#drawingImage");for(let S of e){let x=document.createElement("option");x.value=S.id,x.textContent=S.floor+" \xB7 "+S.title.replace(/^\S+\s*/,""),a.append(x)}let c=e[0],u=1,h,d=S=>e.find(x=>x.id===S)||e.find(x=>x.id==={store:"ground",cafe:"ground",r6local:"ground",r6podium:"restaurant2"}[S]);function f(S){u=Math.max(.5,Math.min(3,S)),l.style.width=u*100+"%",r.dataset.zoom=String(u)}function _(){let S=Number(o("#drawingSheet").value),x=S?c.references[S-1]:null,C=x?.url||c.url;l.src=C,l.alt=c.floor+" "+(x?.title||c.title+" \u6700\u65B0\u6982\u5FF5\u5E73\u9762\u56FE"),l.dataset.floor=c.floor,l.dataset.sheet=x?"reference":"current";let w=o("#drawingDownload");w.href=C,w.download=x?"HAIXU_"+c.floor+"_reference.png":"HAIXU_"+c.floor+"_"+c.drawingVersion+".svg",f(1),o(".drawing-scroll").scrollTo(0,0),o(".drawing-status").textContent=x?c.floor+" \xB7 \u539F\u8BBE\u8BA1\u53C2\u8003\uFF1A"+x.version+"\u3002\u65E9\u4E8E\u8FD1\u671F\u6539\u9020\uFF0C\u6700\u65B0\u5E03\u5C40\u8BF7\u9009\u62E9\u5F53\u524D\u6A21\u578B\u5E73\u9762\u3002":c.floor+" \xB7 \u697C\u9762 "+(c.elevation>=0?"+":"")+c.elevation.toFixed(2)+"m \xB7 \u5317\u5411\u2212Z \xB7 \u6A21\u578B\u7248\u672C "+c.modelVersion+"\uFF0C\u672A\u4F5C\u65BD\u5DE5\u6DF1\u5316\u3002"}function g(S){c=e.find(C=>C.id===S)||e[0],a.value=c.id;let x=o("#drawingSheet");x.replaceChildren();for(let[C,w]of["\u5F53\u524D\u6A21\u578B\u5E73\u9762 / CURRENT",...(c.references||[]).map(L=>L.title)].entries()){let L=document.createElement("option");L.value=C,L.textContent=w,x.append(L)}x.value="0",_(),document.body.dataset.drawingFloor=c.floor}function m(){h=document.activeElement,g(d(s.state.view)?.id||"ground"),r.showModal(),document.body.dataset.drawings="open",a.focus()}function p(){let S=d(s.state.view);n.querySelector(".drawing-current").textContent=S?S.title+" \xB7 "+S.floor:"28\u5F20\u56FE\u7EB8 \xB7 \u6309\u697C\u5C42\u67E5\u9605",document.querySelector("#openFloorDrawing").textContent=S?"\u67E5\u770B\u672C\u5C42\u5E73\u9762\u56FE":"\u6253\u5F00\u5168\u697C\u56FE\u7EB8\u76EE\u5F55"}l.onerror=()=>{o(".drawing-status").textContent="\u56FE\u7EB8\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4drawings\u6587\u4EF6\u5939\u4E0E\u67E5\u770B\u5668\u4E00\u8D77\u4E0A\u4F20\u3002",r.dataset.imageError="true"},l.onload=()=>{r.dataset.imageError="false"},i.onclick=m,document.querySelector("#openFloorDrawing").onclick=m,a.onchange=()=>g(a.value),o("#drawingSheet").onchange=_;function T(){document.body.dataset.drawings="closed",r.close()}o("#drawingFit").onclick=()=>f(1),o("#drawingZoomIn").onclick=()=>f(u+.25),o("#drawingZoomOut").onclick=()=>f(u-.25),o("#drawingClose").onclick=T,o("#drawingGo3D").onclick=()=>{s.select(c.id),T()},r.onclose=()=>{document.body.dataset.drawings="closed",h?.focus()},r.addEventListener("keydown",S=>{S.stopPropagation(),S.key==="Escape"&&(S.preventDefault(),T())}),r.addEventListener("cancel",S=>{S.preventDefault(),T()}),r.addEventListener("click",S=>{if(S.target===r){let x=r.getBoundingClientRect();(S.clientX<x.left||S.clientX>x.right||S.clientY<x.top||S.clientY>x.bottom)&&T()}}),new MutationObserver(p).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),p(),window.HAIXU_DRAWINGS={records:e,open:m,show:g,dialog:r}}var rc=s=>Math.abs(s.z)>26?s.z<0?"N":"S":s.x<0?"W":"E";var Qv={N:{at:[-10,2.36,-31.9],rot:0},S:{at:[10,2.36,31.9],rot:Math.PI},W:{at:[-31.9,2.36,-7],rot:Math.PI/2},E:{at:[31.9,2.36,7],rot:-Math.PI/2}},eb=[...[-11,11].flatMap(s=>[-22,22].map(e=>[s,e,"ring"])),...[-22,22].flatMap(s=>[-11,11].map(e=>[s,e,"ring"])),...[-29,29].flatMap(s=>[-14,-7,0,7,14].map(e=>[s,e,"bay"])),...[-29,29].flatMap(s=>[-15,-7,0,7,15].map(e=>[e,s,"bay"])),[1.35,-14,"walk"],[1.35,14,"walk"],[0,-9.6,"portal"],[0,9.6,"portal"]];var rd=["B1-038","B1-040","B1-043","B1-045"];var od="\u6D77\u5E8F_R6.9_B1B2\u516C\u5171\u7A7A\u95F4_\u4E13\u9879\u67E5\u770B\u5668.html";function oc(s,e){s.updateMatrixWorld(!0),e.updateMatrixWorld(!0);for(let t of["B1","B2"]){let n=s.getObjectByName(t),i=e.getObjectByName(t+"_R69_PUBLIC_SPACE");if(!n||!i||n.getObjectByName(i.name))continue;let r=i.clone(!0);n.matrixWorld.clone().invert().multiply(i.matrixWorld).decompose(r.position,r.quaternion,r.scale),n.add(r)}s.updateMatrixWorld(!0)}function ac(s,e="both",t=!1,n=!1){s.updateMatrixWorld(!0),s.traverse(i=>{if(!i.isMesh||!/^(Parking_structural_slab|Central_pedestrian_island)/i.test(i.name))return;if(!i.userData.parkingDisplaySlab){let a=new It().setFromObject(i),l=a.max.y,c=Math.abs(l+7.8)<.4?"B2":Math.abs(l+4.2)<.4?"B1":null;if(!c)return;i.userData.parkingDisplaySlab={level:c,base:i.position.toArray()}}let r=i.userData.parkingDisplaySlab,o=!1;for(let a=i.parent;a;a=a.parent)a.name===r.level&&(o=!0);i.position.fromArray(r.base),r.level==="B2"&&n&&!o&&(i.position.y-=10),i.visible=e==="both"||r.level===e||t}),s.updateMatrixWorld(!0)}function ad(s,e){for(let t of s){t.userData.parkingDisplayedLevel&&ac(t,t.userData.parkingDisplayedLevel,e.cover===!0,t.userData.parkingExploded);let n=!!(t.getObjectByName("B1_R69_PUBLIC_SPACE")||t.getObjectByName("B2_R69_PUBLIC_SPACE"));t.traverse(i=>{if(n&&/^(Wayfinding_panel|V2_SIGN)_LIFTS__WALK(?:_\d+)?$/.test(i.name)&&(i.visible=!1),!i.userData.parkingUpgrade)return;i.userData.faceFrontOnly&&i.material&&i.material.side!==Jt&&(i.material.side=Jt,i.material.needsUpdate=!0);let r=i.userData.layer;r==="parkingUpgradeSigns"&&(i.visible=e.wayfinding!==!1&&e.signs!==!1),r==="parkingUpgradePaint"&&(i.visible=e.wayfinding!==!1&&e.paint!==!1),r==="parkingUpgradeLighting"&&(i.visible=e.lights!==!1),r==="parkingUpgradeRisks"&&(i.visible=e.risks===!0),i.userData.parkingUpgradePoint&&(i.visible=e.lights!==!1)})}}function ld(s){if(s.getObjectByName("B1_R69_Lighting"))for(let t of["B1","B2"]){let n=s.getObjectByName(t),i=n?.getObjectByName(t+"_R69_Lighting");if(!i||i.getObjectByName("R69_Preview_Lights"))continue;let r=new Tt;r.name="R69_Preview_Lights",r.userData={parkingUpgrade:!0,layer:"parkingUpgradeLighting"};for(let[o,a]of[[-11,-22],[11,-22],[-11,22],[11,22],[-29,0],[29,0],[0,-9.6],[0,9.6]]){let l=new Vn("#f2f4ed",12,13,2);l.position.set(o,2.68,a),l.userData.parkingUpgradePoint=!0,r.add(l)}i.add(r)}}function cd({parent:s,models:e,state:t,plan:n,camera:i,controls:r,select:o,apply:a,settings:l=t}){let c=document.createElement("section");c.className="parkingFinder",c.innerHTML='<h4>\u5206\u533A\u627E\u8F66 / FIND YOUR BAY</h4><label>\u5206\u533A<select class="parking-zone"><option value="ALL">\u5168\u90E8 / ALL</option><option value="N">\u5317\u533A / NORTH</option><option value="S">\u5357\u533A / SOUTH</option><option value="W">\u897F\u533A / WEST</option><option value="E">\u4E1C\u533A / EAST</option></select></label><label>\u8F66\u4F4D\u7F16\u53F7<input class="parking-search" placeholder="\u4F8B\u5982 B2-038 / 038" inputmode="text" style="width:125px"></label><div class="actions"><button class="parking-find">\u5B9A\u4F4D\u8F66\u4F4D</button><button class="parking-lobby">\u8FD4\u56DE\u7535\u68AF\u5385\u89C6\u89D2</button><button class="parking-overview">\u5206\u533A\u603B\u89C8</button></div><label class="check">\u5206\u533A\u5BFC\u89C6\u4E0E\u6B65\u884C\u5F15\u5BFC<input class="parking-wayfinding" type="checkbox" checked></label><label class="check">\u4E0A\u5C42\u697C\u677F\u663E\u793A<input class="parking-cover" type="checkbox"></label><p class="info parking-find-status" aria-live="polite"></p>',s.prepend(c);let u=T=>c.querySelector(T),h=new Map,d=null;function f(){return t.view==="b2"||t.level==="B2"?"B2":"B1"}function _(T){return e[T.toLowerCase()]?.getObjectByName(T)||e.optimized?.getObjectByName(T)}function g(){for(let T of h.values())T.visible=!1;d=null}function m(T){let S=f(),x=T?.trim().toUpperCase()||u(".parking-search").value.trim().toUpperCase(),C=x.match(/^(B[12])[- ]?(\d{1,3})$/),w=C?.[1]||S,L=C?.[2]||x.replace(/^0+/,""),N=w+"-"+String(Number(L)).padStart(3,"0"),E=n.bays.find($=>$.id===N);if(!E)return g(),document.body.dataset.parkingFound="",u(".parking-find-status").textContent="\u672A\u627E\u5230\u8F66\u4F4D\u3002027\u4E3A\u539F\u6B65\u884C\u8FC7\u6E21\u533A\uFF0C\u4E0D\u662F\u8F66\u4F4D\u3002",null;w!==S&&o(t.view!==void 0?w.toLowerCase():w),g();let v=_(w),P=h.get(w);P||(P=new Tt,P.name=w+"_R69_Find_Bay_Highlight",P.userData.parkingFinder=!0,v.add(P),h.set(w,P));for(let $ of[...P.children])$.geometry?.dispose(),$.material?.dispose(),P.remove($);let U=E.polygon.map(([$,Z])=>new I($,E.y+.13,Z));U.push(U[0].clone());let V=new dn(new Pt().setFromPoints(U),new hn({color:"#ffc65b",depthTest:!1}));V.renderOrder=20,P.add(V),P.visible=!0,d=E,i.position.set(E.x+8,E.y+11,E.z+8),r.target.set(E.x,E.y+.15,E.z),r.update(),u(".parking-search").value=N;let Y=document.querySelector("#parking-bay")||document.querySelector("#bay");return Y&&(Y.value=N),u(".parking-find-status").textContent=N+" \xB7 "+rc(E)+"\u533A"+(rd.includes(N)?" \xB7 \u539F\u5019\u9009\u652F\u627F\u6295\u5F71\u5F85\u7ED3\u6784\u590D\u6838":" \xB7 \u4EC5\u6A21\u578B\u5B9A\u4F4D\uFF0C\u65E0\u5B9E\u65F6\u7A7A\u4F4D\u6570\u636E"),document.body.dataset.parkingFound=N,E}function p(){g();let T=f();u(".parking-find-status").textContent=T+" \xB7 "+(T==="B1"?"\u6D77\u7EFF\u5C42 \xB7 58\u6392\u5E03\u8F66\u4F4D\uFF0C4\u4F4D\u6709\u539F\u7ED3\u6784\u5F85\u590D\u6838\u6295\u5F71":"\u70DF\u84DD\u5C42 \xB7 58\u6392\u5E03\u8F66\u4F4D")+"\u3002\u6B65\u884C\u5E261.5m\uFF0C\u539F\u6838\u5FC3\u5165\u53E31.4m\u3002",document.body.dataset.parkingFound=""}return u(".parking-cover").onchange=T=>{l.cover=T.target.checked,a(),document.body.dataset.parkingCover=String(l.cover)},u(".parking-find").onclick=()=>m(),u(".parking-search").onkeydown=T=>{T.key==="Enter"&&m()},u(".parking-zone").onchange=()=>{let T=u(".parking-zone").value,S=n.bays.find(x=>x.level===f()&&(T==="ALL"||rc(x)===T));S&&(u(".parking-search").value=S.id,m(S.id))},u(".parking-lobby").onclick=()=>{g();let T=f(),S=n.levels.find(x=>x.id===T).y;i.position.set(5,S+3.2,15),r.target.set(-1,S+1.65,8),r.update(),document.body.dataset.parkingCamera="lobby"},u(".parking-overview").onclick=()=>{g();let T=n.levels.find(S=>S.id===f()).y;i.position.set(0,T+88,.01),r.target.set(0,T,0),r.update(),document.body.dataset.parkingCamera="zones"},u(".parking-wayfinding").onchange=T=>{l.wayfinding=T.target.checked,a(),document.body.dataset.parkingWayfinding=String(l.wayfinding)},p(),{find:m,update:p,clear:g,panel:c,get active(){return d}}}function Pr(s,e){for(let t of new Set(Object.values(s)))t.traverse(n=>{if(!n.isMesh)return;let i=!1,r=[];for(let o=n;o;o=o.parent)o.userData.haixuCoreUpgrade&&(i=!0),o.userData.category&&r.push(o.userData.category);i&&(n.visible=e.core!==!1&&r.every(o=>o==="walls"?e.walls!==!1&&e.coreWalls!==!1:o==="stairs"?e.coreStairs!==!1:o==="equipment"?e.coreElectrical!==!1:o==="ceiling"?e.ceiling:o==="lighting"?e.lighting:o==="routes"?e.coreRoutes||e.routes:o==="clearances"?e.coreClearances||e.clearances:o==="risk"?e.coreRisk:o==="signage"?e.labels:!0),n.userData.lightingEmitter&&n.material?.emissive&&(n.material.emissiveIntensity=e.lighting?.65:0))})}function ud({models:s,state:e,camera:t,controls:n,select:i,apply:r,views:o,labels:a}){Object.assign(e,{coreStairs:!0,coreElectrical:!0,coreWalls:!0,coreRisk:!1,coreRoutes:!1,coreClearances:!1,coreDoors:!1,coreLevel:"all"});let l=window.CORE_R68_PLAN,c=document.createElement("div");c.id="coreControls",c.className="panel-block",c.innerHTML='<p>R6.8.1 \u6838\u5FC3\u7B52\u4E0E\u7535\u623F / CORE + POWER</p><select id="coreLevel"><option value="all">\u6574\u680B\u8D2F\u901A \xB7 27\u5C42</option>'+l.floors.map(g=>`<option value="${g.id}">${g.id} \xB7 ${g.elevation.toFixed(2)}m</option>`).join("")+'</select><button id="coreFocus">\u6838\u5FC3\u7B52\u4E13\u9879</button><button id="corePowerView">\u672C\u5C42\u7535\u623F</button><button id="coreTop">\u6838\u5FC3\u7B52\u4FEF\u89C6</button><button id="coreDoors">\u5F00\u542F\u95E8\u6247</button><label><span>\u697C\u68AF\u4E0E\u5E73\u53F0</span><input id="coreStairs" type="checkbox" checked></label><label><span>\u914D\u7535\u623F\u4E0E\u8BBE\u5907</span><input id="coreElectrical" type="checkbox" checked></label><label><span>\u6838\u5FC3\u7B52\u56F4\u62A4</span><input id="coreWalls" type="checkbox" checked></label><label><span>\u68C0\u4FEE\u8303\u56F4</span><input id="coreClearances" type="checkbox"></label><label><span>\u5230\u8FBE\u6D41\u7EBF</span><input id="coreRoutes" type="checkbox"></label><label><span>\u7ED3\u6784\u672A\u51B3\u6807\u8BB0</span><input id="coreRisk" type="checkbox"></label><small>\u6BCF\u5C423.22\u33A1\u914D\u7535\u67DC\u95F4\uFF1B\u673A\u7535\u3001\u7ED3\u6784\u548C\u6D88\u9632\u5F85\u4E13\u9879\u590D\u6838\u3002</small>',document.querySelector("#innovationControls").parentElement.append(c),o.push({id:"corestack",group:"\u5EFA\u7B51\u603B\u89C8",cn:"\u6838\u5FC3\u7B52\u4E0E\u5206\u5C42\u7535\u623F",en:"CORE + ELECTRICAL ROOMS",sub:"27\u5C42\u914D\u7535\u67DC\u95F4 \xB7 \u53CC\u72EC\u7ACB\u697C\u68AF \xB7 \u6982\u5FF5\u7ED3\u6784\u5F00\u6D1E",desc:"R6.8.1\u72EC\u7ACB\u6982\u5FF5\u6539\u9020\uFF0C\u4FDD\u7559\u56DB\u90E8\u5BA2\u68AF\u4E0E\u73B0\u6709\u536B\u751F\u95F4\u3002\u4E3B\u68AF1.50m\u3001\u526F\u68AF1.35m\u4E3A\u5F85\u6838\u5B9A\u51C0\u5BBD\u5047\u8BBE\uFF1B\u9996\u5C42\u91C7\u7528\u56DB\u8DD1\u5019\u9009\u3002",stats:[["\u5206\u5C42\u7535\u623F","27\u95F4"],["\u6BCF\u5C42\u6BDB\u9762\u79EF","3.22\u33A1"],["\u72EC\u7ACB\u697C\u68AF","2\u5904"]],legend:[["#315b56","\u53CC\u68AF\u4E0E\u95E8"],["#cad4d0","\u914D\u7535\u67DC\u95F4"],["#b88252","\u7ED3\u6784\u672A\u51B3\u6807\u8BB0"]],note:"\u697C\u677F\u5F00\u6D1E\u3001\u526A\u529B\u5899\u95E8\u6D1E\u3001\u627F\u91CD\u6784\u4EF6\u3001\u6D88\u9632\u548C\u4F9B\u914D\u7535\u5C1A\u672A\u4E13\u4E1A\u786E\u8BA4\u3002",detail:"/special/\u6D77\u5E8F_R6.8.1_\u6838\u5FC3\u7B52\u4E0E\u7535\u623F_\u4E13\u9879\u67E5\u770B\u5668.html"});let u=o.find(g=>g.id==="whole");u.sub="R6.8.1 \xB7 \u4FDD\u7559\u65E2\u6709\u5EFA\u7B51 \xB7 \u5168\u697C\u53CC\u68AF\u4E0E27\u4E2A\u914D\u7535\u67DC\u95F4",u.note="\u672C\u7248\u4EC5\u901A\u8FC7\u6982\u5FF5\u51E0\u4F55\u4E0E\u8D44\u6E90\u4FDD\u7559\u68C0\u67E5\uFF1B\u7ED3\u6784\u3001\u6D88\u9632\u3001\u4F9B\u914D\u7535\u4E0E\u5B9E\u9645\u65BD\u5DE5\u6761\u4EF6\u5C1A\u672A\u786E\u8BA4\u3002";function h(){let g=e.coreLevel==="all"?l.floors:l.floors.filter(m=>m.id===e.coreLevel);a.corestack=g.flatMap(m=>e.coreLevel==="all"?[{cn:m.id+" \xB7 "+m.elevation.toFixed(2)+"m",en:"CORE LEVEL",at:new I(8.5,m.elevation+1,0)}]:[{cn:m.id+" \u914D\u7535\u67DC\u95F4 3.22\u33A1",en:"ELECTRICAL ROOM",at:new I(-7.025,m.elevation+2.9,.65)},{cn:"\u4E3B\u697C\u68AF\u4E0E\u72EC\u7ACB\u524D\u5BA4",en:"STAIR S1",at:new I(-3.7,m.elevation+2.4,-4.8)},{cn:"\u72EC\u7ACB\u7B2C\u4E8C\u697C\u68AF",en:"STAIR S2",at:new I(3.7,m.elevation+2.4,-4.8)}])}function d(){for(let g of new Set(Object.values(s)))g.traverse(m=>{m.userData.coreDoor&&(m.rotation.y=e.coreDoors?m.userData.coreDoor.open:m.userData.coreDoor.closed)});document.body.dataset.coreDoors=String(e.coreDoors)}function f(g="axon"){if(e.view!=="corestack")return;let m=l.floors.find(T=>T.id===e.coreLevel),p=m?m.elevation:45;t.fov=40,t.updateProjectionMatrix(),n.minDistance=.25,n.target.set(g==="power"?-7.025:0,g==="power"?p+1.1:p+(m?1.6:0),g==="power"?-.05:0),g==="power"?(t.fov=55,t.updateProjectionMatrix(),t.position.set(-7.025,p+1.6,3.1)):g==="top"?t.position.set(0,p+(m?29:155),.01):t.position.set(m?24:64,p+(m?19:40),m?29:78),n.update(),document.body.dataset.coreCamera=g}function _(){let g=[];s[e.view]?.traverse(m=>{m.userData.haixuCoreUpgrade&&g.push(m)}),c.hidden=!g.length;for(let m of s.corestack.children)m.visible=e.coreLevel==="all"||m.userData.level===e.coreLevel;Pr(s,e),e.view==="corestack"&&(document.querySelector("#ceilingRow").hidden=!1,document.querySelector("#lightingRow").hidden=!1,f()),document.body.dataset.coreLevel=e.coreLevel}for(let g of["coreStairs","coreElectrical","coreWalls","coreClearances","coreRoutes","coreRisk"])document.querySelector("#"+g).onchange=m=>{e[g]=m.target.checked,r()};document.querySelector("#coreLevel").onchange=g=>{e.coreLevel=g.target.value,h(),i("corestack")},document.querySelector("#coreFocus").onclick=()=>{h(),i("corestack")},document.querySelector("#corePowerView").onclick=()=>{e.coreLevel==="all"&&(e.coreLevel="15F"),document.querySelector("#coreLevel").value=e.coreLevel,h(),i("corestack"),e.coreDoors=!0,d(),f("power")},document.querySelector("#coreTop").onclick=()=>{e.coreLevel==="all"&&(e.coreLevel="15F"),document.querySelector("#coreLevel").value=e.coreLevel,h(),i("corestack"),f("top")},document.querySelector("#coreDoors").onclick=()=>{e.coreDoors=!e.coreDoors,d(),document.querySelector("#coreDoors").textContent=e.coreDoors?"\u5173\u95ED\u95E8\u6247":"\u5F00\u542F\u95E8\u6247"},h(),window.CORE_UPGRADE={onSelect:_,focus:f,doors:d}}var g0={research:{eye:[-3,63,-6.8],target:[-3,56.6,-13]},brand:{eye:[-11,57.5,7.2],target:[-11,57.15,14.65]},review:{eye:[-8.2,62,0],target:[-13,56.5,-6.4]},demo:{eye:[3.5,61.5,8.6],target:[7,56.6,13.4]},toilets:{eye:[0,65,9],target:[0,56.6,2.5]}};function hd({state:s,camera:e,controls:t,VIEWS:n}){let i=document.createElement("div");i.id="ai15Extras",i.hidden=!0,i.innerHTML='<p>futureAI company \xB7 AI\u7814\u53D1\u90E8\u95E8</p><button data-ai15-view="research">\u5F00\u653E\u7814\u53D1\u56E2\u961F</button><button data-ai15-view="brand">\u516C\u53F8\u5165\u53E3\u4E0E\u54C1\u724C\u5899</button><button data-ai15-view="review">\u7814\u53D1\u8BC4\u5BA1\u4F1A\u8BAE\u5BA4</button><button data-ai15-view="demo">\u6A21\u578B\u8BC4\u6D4B\u4E0E\u6F14\u793A</button><button data-ai15-view="toilets">\u4FDD\u7559\u6838\u5FC3\u7B52\u4E0E\u536B\u751F\u95F4</button><p>15F\u7814\u53D1 / 16F\u516C\u53F8\u529E\u516C\u3002\u7ECF\u73B0\u6709\u516C\u5171\u7535\u68AF\u8054\u7CFB\uFF0C\u4E0D\u65B0\u589E\u697C\u677F\u5F00\u6D1E\u3002</p>',document.querySelector("#rentalExtras").append(i);for(let o of i.querySelectorAll("button"))o.onclick=()=>{if(s.view!=="rental15")return;let a=g0[o.dataset.ai15View];e.position.fromArray(a.eye),t.target.fromArray(a.target),t.update(),document.body.dataset.ai15View=o.dataset.ai15View};let r=window.RENTAL_OFFICES.onSelect;window.RENTAL_OFFICES.onSelect=o=>{r(o),i.hidden=o!=="rental15"},Object.assign(n.find(o=>o.id==="rental15"),{cn:"15F futureAI \xB7 AI\u7814\u53D1",en:"FUTUREAI / AI RESEARCH",sub:"\u6574\u5C42\u540C\u4E00\u5BB6\u516C\u53F8 \xB7 40\u4E2A\u56FA\u5B9A\u7814\u53D1\u5DE5\u4F4D \xB7 \u5F00\u653E\u9879\u76EE\u534F\u4F5C",desc:"\u5317\u4FA724\u5E2DAI\u7814\u7A76\u3001\u4E1C\u4FA716\u5E2D\u6A21\u578B\u5DE5\u7A0B\uFF1B\u897F\u4FA7\u73BB\u7483\u7814\u53D1\u8BC4\u5BA1\u4F1A\u8BAE\u5BA4\u4E0E\u4E24\u4E2A\u5B89\u9759\u4E13\u6CE8\u8231\uFF0C\u5357\u4FA7\u5165\u53E3\u54C1\u724C\u3001\u9879\u76EE\u5171\u521B\u3001\u8BC4\u6D4B\u6F14\u793A\u53CA\u8336\u6C34\u3002\u6D45\u6728\u3001\u6696\u7070\u53CA\u6DF1\u6D77\u7EFF\uFF0C\u6838\u5FC3\u7B52\u4E0E\u5F53\u524D\u516C\u5171\u536B\u751F\u95F4\u4FDD\u7559\u3002",stats:[["\u56FA\u5B9A\u7814\u53D1\u5DE5\u4F4D","40"],["\u8BC4\u5BA1\u4F1A\u8BAE / \u4E13\u6CE8","8\u5E2D / 2\u5904"],["\u697C\u9762\u6807\u9AD8 / \u6BDB\u9762\u79EF","+55.50m / 1024\u33A1"]],detail:"/special/\u6D77\u5E8F_R6.7_15F_FutureAI\u7814\u53D1_\u4E13\u9879\u67E5\u770B\u5668.html",note:"\u4EBA\u6570\u4E3A\u6392\u5E03\u5047\u8BBE\uFF1B\u73BB\u7483\u9694\u58F0\u3001\u65B0\u98CE\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u3001\u7535\u6E90\u53CA\u95E8\u7981\u91CA\u653E\u5F85\u4E13\u9879\u786E\u8BA4\u3002GPU\u8BA1\u7B97\u4E3A\u8FDC\u7A0B\u670D\u52A1\u5047\u8BBE\u3002"}),Object.assign(n.find(o=>o.id==="whole"),{cn:"R6.7 \u6574\u680B\u5EFA\u7B51",sub:"\u4FDD\u7559\u65E2\u6709\u8BBE\u8BA1 \xB7 15F futureAI company AI\u7814\u53D1\u5DF2\u6574\u5408"})}function dd(s){let{models:e,state:t,camera:n,controls:i,select:r,VIEWS:o,LABELS:a}=s,l=document.createElement("details");l.id="groundAControls",l.innerHTML='<summary>1F \u5019\u9009A \xB7 \u5230\u8FBE\u4E0E\u827A\u672F / ARRIVAL + ART</summary><label class="check">\u9996\u5C42\u6D41\u7EBF / ROUTES<input id="groundA-routes" type="checkbox"></label><div class="actions"><button id="groundA-top">\u9996\u5C42\u4FEF\u89C6 / PLAN</button><button id="groundA-lobby">\u5927\u5802\u4E0E\u96D5\u5851 / LOBBY</button><button id="groundA-bar">\u5496\u5561\u524D\u573A / COFFEE</button><button id="groundA-west">\u9910\u5385\u8FCE\u5BBE / WELCOME</button></div><p class="info">\u5357\u5165\u53E3\u4FDD\u7559\u4E2D\u592E\u539F\u67F1\u3001\u4E24\u4FA7\u8FDB\u51FA\u3002\u5927\u5802\u5185\u7559\u7A7A\u5E26\u7EA63.6m\uFF1B\u5496\u5561\u5458\u5DE5\u5E261.35m\u3002\u96D5\u5851\u4E3A\u6982\u5FF5\u8BBE\u8BA1\uFF1B\u4F9B\u6392\u6C34\u3001\u7535\u529B\u548C\u88D9\u697C\u7ED3\u6784\u5F85\u4E13\u9879\u590D\u6838\u3002</p>',document.querySelector("#nav").after(l);let c=!1,u=["ground","whole","section","floorcut","r6local","r6podium","cafe"];function h(){for(let g of (window.R829_DATA?[t.view]:u)){let m=e[g];m&&m.traverse(p=>{(p.name==="A_First_Floor_Circulation"||p.name==="Customer_and_staff_routes")&&(p.visible=c),p.name?.startsWith("R62_route_")&&(p.visible=c)})}document.body.dataset.groundARoutes=String(c)}l.querySelector("#groundA-routes").onchange=g=>{c=g.target.checked,h()};function d(g,m){n.position.fromArray(g),i.target.fromArray(m),i.update()}let f=(g,m,p)=>{r(g),d(m,p)};l.querySelector("#groundA-top").onclick=()=>f("ground",[-8,64,1],[-8,0,0]),l.querySelector("#groundA-lobby").onclick=()=>f("ground",[-.5,3.3,14.6],[5.7,1.15,10.65]),l.querySelector("#groundA-bar").onclick=()=>f("cafe",[10.6,2.95,13.8],[12.75,1.5,8.25]),l.querySelector("#groundA-west").onclick=()=>f("ground",[-32,3.1,7.9],[-24.3,1.2,4.4]);let _=g=>{l.hidden=!u.includes(g),l.open=["ground","cafe"].includes(g),h()};return window.GROUND_A={apply:h,onSelect:_,look:d},window.GROUND_A}function fd({models:s,state:e,camera:t,controls:n}){let i=document.createElement("div");i.className="panel-block",i.id="hotelRepairControls",i.innerHTML='<p>\u9152\u5E97\u5C40\u90E8\u4FEE\u590D / HOTEL REPAIRS</p><div id="bath2205Controls"><button id="bath2205View">2205 \u536B\u751F\u95F4\u95E8</button><button id="bath2205Door">\u5173\u95ED\u536B\u751F\u95F4\u63A8\u62C9\u95E8</button></div><div id="art23Controls"><button id="art23View">23F \u827A\u672F\u54C1\u8FD1\u666F</button></div><small>\u63A8\u62C9\u95E8\u6CBF\u5899\u9762\u5F00\u5408\uFF1B23F\u753B\u5E03\u4E0E\u56FE\u6848\u5DF2\u5206\u79BB\u6DF1\u5EA6\u3002</small>',document.querySelector("#innovationControls").parentElement.append(i);let r=!0;i.querySelector("#bath2205Door").onclick=()=>{r=!r;for(let l of new Set(Object.values(s)))l.traverse(c=>{let u=c.userData;!u.bathroomRepair||!u.sliding||(c.position.fromArray(u.slideClosed),r&&c.position.add(new I(...u.slideDirection).multiplyScalar(u.slideDistance)))});i.querySelector("#bath2205Door").textContent=r?"\u5173\u95ED\u536B\u751F\u95F4\u63A8\u62C9\u95E8":"\u5F00\u542F\u536B\u751F\u95F4\u63A8\u62C9\u95E8",document.body.dataset.bath2205Open=String(r)};function o(l,c,u,h){l.updateWorldMatrix(!0,!0),n.minDistance=.1,t.fov=h,t.updateProjectionMatrix(),t.position.copy(l.localToWorld(new I(...c))),n.target.copy(l.localToWorld(new I(...u))),n.update()}i.querySelector("#bath2205View").onclick=()=>o(s.hotel,[-8.85,1.45,14.3],[-8.85,1.12,12.45],70),i.querySelector("#art23View").onclick=()=>o(s.hotel23,[7.25,1.6,-12.85],[5.12,1.6,-13.2],48);let a=()=>{i.hidden=!["hotel","hotel23"].includes(e.view),i.querySelector("#bath2205Controls").hidden=e.view!=="hotel",i.querySelector("#art23Controls").hidden=e.view!=="hotel23"};new MutationObserver(a).observe(document.body,{attributes:!0,attributeFilter:["data-view"]}),a(),document.body.dataset.bath2205Open="true"}function pd(s,e){let t=["hotel","bar"].includes(e.view);for(let n of new Set(Object.values(s)))n.traverse(i=>{var a;if(!i.isMesh)return;let r=!1,o=[];for(let l=i;l;l=l.parent)(l.userData.hospitalityUpgrade||["22F STILLWAVE / \u9759\u6F9C","25F TIDE 100 / \u6F6E\u5E8F"].includes(l.userData.name)||/^(22F_STILLWAVE|25F_TIDE_100)/.test(l.name)||["22F STILLWAVE / \u9759\u6F9C","25F TIDE 100 / \u6F6E\u5E8F"].includes(l.name))&&(r=!0),l.userData.category&&o.push(l.userData.category),l.userData.layer&&o.push(l.userData.layer);r&&(i.visible=o.every(l=>l==="risk"?t&&!!e.hospitalityRisk:l==="art"?e.hospitalityArt!==!1:l==="routes"?t&&e.routes:l==="clearances"?t&&(e.clearances||e.wcClearances):l==="mep"?t&&e.mep:l==="ceiling"?t?e.ceiling:!0:l==="lights"||l==="lighting"?e.lighting:l==="walls"||l==="doors"?e.walls:l==="furniture"?e.furniture:l==="core"?e.core!==!1:l==="equipment"?e.equipment!==!1:!0),i.userData.ceiling&&t&&(i.visible=i.visible&&e.ceiling),i.userData.lightingEmitter&&i.material?.emissive&&(i.material.emissiveIntensity=e.lighting?(a=i.material.userData).hospitalityIntensity??(a.hospitalityIntensity=i.material.emissiveIntensity||1.4):0))})}function md({models:s,state:e,camera:t,controls:n,apply:i,labels:r,views:o}){let a=document.createElement("div");a.id="hospitalityControls",a.className="panel-block",a.hidden=!0,a.innerHTML='<p>\u6F6E\u6C50\u827A\u672F / TIDAL HOSPITALITY</p><div id="hotelArtViews"><button data-hospitality-camera="room">2201 \u827A\u672F\u5BA2\u623F</button><button data-hospitality-camera="suite">2213 \u8F6C\u89D2\u5957\u623F</button><button data-hospitality-camera="lounge">\u7A7A\u4E2D\u827A\u672F\u5BA2\u5385</button><button id="r65-roomDoors">\u5F00\u542F\u5BA2\u623F\u95E8</button></div><div id="barArtViews"><button data-hospitality-camera="dance">\u821E\u6C60\u4E0EDJ\u53F0</button><button data-hospitality-camera="bar">\u827A\u672F\u5427\u53F0</button><button data-hospitality-camera="wc">\u65B0\u589E\u536B\u751F\u95F4\u5165\u53E3</button></div><div><button data-hospitality-light="day">\u65E5\u95F4</button><button data-hospitality-light="sunset">\u65E5\u843D</button><button data-hospitality-light="night">\u591C\u95F4</button><button data-hospitality-light="dance">\u821E\u6C60\u706F\u5149</button></div><label><span>\u539F\u521B\u827A\u672F\u9648\u8BBE</span><input id="r65-art" type="checkbox" checked></label><label><span>\u4E13\u4E1A\u5F85\u590D\u6838\u533A\u57DF</span><input id="r65-risk" type="checkbox"></label><small id="r65-summary"></small>',document.querySelector("#innovationControls").parentElement.append(a),e.hospitalityArt=!0,e.hospitalityRisk=!1;let l=o.find(_=>_.id==="hotel"),c=o.find(_=>_.id==="bar");Object.assign(l,{cn:"22F \u9759\u6F9C\u827A\u672F\u9152\u5E97",sub:"16\u95F4\u5BA2\u623F \xB7 \u539F\u521B\u827A\u672F\u4E0E\u5206\u5C42\u6696\u5149 \xB7 \u4E94\u661F\u7EA7\u8BBE\u8BA1\u5B9A\u4F4D",desc:"\u4FDD\u755916\u95F4\u5BA2\u623F\u3001\u539F\u95E8\u4F4D\u548C\u536B\u6D74\uFF0C\u65B0\u589E\u5E8A\u4FA7\u5BB6\u5177\u3001\u5C42\u53E0\u5E8A\u54C1\u3001\u539F\u521B\u6F6E\u7EBF\u827A\u672F\u4E0E\u7A7A\u4E2D\u5BA2\u5385\u96D5\u5851\u3002\u4E94\u661F\u7EA7\u4E3A\u8BBE\u8BA1\u76EE\u6807\uFF0C\u670D\u52A1\u8FD0\u8425\u4E0E\u5B9E\u9645\u8BC4\u7EA7\u53E6\u884C\u5BA1\u6838\u3002",note:"\u65E2\u6709\u5BA2\u623F\u51C0\u5C3A\u5EA6\u3001\u670D\u52A1\u6761\u4EF6\u53CA\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u65E0\u969C\u788D\u5F85\u4E13\u9879\u590D\u6838\u3002",detail:"/special/\u6D77\u5E8F_R6.5_22F\u4E0E25F_\u4E13\u9879\u67E5\u770B\u5668.html#hotel"}),Object.assign(c,{cn:"25F \u6F6E\u5E8F\u827A\u672F\u9152\u5427\u4E0E\u821E\u6C60",sub:"35.04\u33A1\u4E13\u7528\u821E\u6C60 \xB7 56\u4E2A\u56FA\u5B9A\u9910\u9152\u5EA7 \xB7 \u65B0\u589E\u7537\u5973\u536B\u751F\u95F4",desc:"\u897F\u4FA7\u97F3\u4E50\u533A\u79FB\u9664\u684C\u6905\u5F62\u6210\u4E13\u7528\u821E\u6C60\uFF0C\u4FDD\u7559DJ\u53F0\u53CA\u539F\u9694\u632F\u6982\u5FF5\uFF1B\u5357\u4FA7\u6C99\u9F99\u90E8\u5206\u6539\u4E3A31.75\u33A1\u516C\u5171\u536B\u751F\u95F4\uFF0C\u4E1C\u4FA7\u5427\u53F0\u52A0\u5165\u6F6E\u7EBF\u91D1\u5C5E\u827A\u672F\u754C\u9762\u3002",stats:[["\u56FA\u5B9A\u9910\u9152\u5EA7\u4F4D","56\u5E2D"],["\u821E\u6C60\u5B9E\u9645\u8FB9\u754C","35.04\u33A1"],["\u516C\u5171\u536B\u751F\u95F4","31.75\u33A1"]],note:"\u821E\u6C6018\u4EBA\u4EC5\u8FD0\u8425\u5047\u8BBE\uFF1B\u4EBA\u6570\u3001\u7ED3\u6784\u58F0\u632F\u3001\u6392\u6C34\u6392\u98CE\u53CA\u7ECF\u8425\u6761\u4EF6\u5F85\u4E13\u9879\u6838\u5B9A\u3002",detail:"/special/\u6D77\u5E8F_R6.5_22F\u4E0E25F_\u4E13\u9879\u67E5\u770B\u5668.html#bar"}),r.bar=r.bar.filter(_=>!/音乐|沙龙/.test(_.cn)),r.bar.push({cn:"\u4E13\u7528\u821E\u6C60 35.04\u33A1",en:"DANCE FLOOR",at:new I(-12.8,96.7,.4)},{cn:"\u7537 / \u5973\u536B\u751F\u95F4",en:"PUBLIC RESTROOMS",at:new I(-11.3,96.8,12.8)},{cn:"\u79C1\u4EAB\u6C99\u9F99 4\u5E2D",en:"SALON / 4 SEATS",at:new I(-3.7,96.5,13.1)}),r.hotel.push({cn:"\u6F6E\u7EBF\u539F\u521B\u827A\u672F",en:"TIDAL ART COLLECTION",at:new I(13,84.6,-5.55)});let u={room:{f:"hotel",eye:[-9.3,1.65,-10.85],at:[-8.05,1.1,-14.15],fov:68},suite:{f:"hotel",eye:[-12.8,1.65,-12.4],at:[-13.65,1.1,-14.6],fov:72},lounge:{f:"hotel",eye:[15.05,1.65,-2.5],at:[11.35,1.25,-6.6],fov:70},dance:{f:"bar",eye:[-11.2,1.75,4.65],at:[-13,1.45,-5.9],fov:66},bar:{f:"bar",eye:[14.75,1.8,4.3],at:[10.3,1.15,-1.4],fov:70},wc:{f:"bar",eye:[-9.8,1.65,8.5],at:[-11.2,1.45,11.5],fov:70}};function h(_){let g=u[_];!g||e.view!==g.f||(s[g.f].updateWorldMatrix(!0,!0),t.fov=g.fov,t.updateProjectionMatrix(),n.minDistance=.15,t.position.copy(s[g.f].localToWorld(new I(...g.eye))),n.target.copy(s[g.f].localToWorld(new I(...g.at))),n.update(),document.body.dataset.hospitalityCamera=_)}function d(_){e.night=_==="night"||_==="dance";let g=document.querySelector("#innovation-night");g&&(g.checked=e.night);for(let m of[s[e.view]])m.traverse(p=>{!p.isPointLight||!["hotel","bar"].includes(e.view)||(_==="dance"&&e.view==="bar"?p.color.set(p.position.x<-9?"#8194dd":"#ffbf7a"):p.color.set(_==="day"?"#ffe6c0":_==="sunset"?"#ffba75":"#ffcf97"))});i(),document.body.dataset.hospitalityLight=_}a.querySelectorAll("[data-hospitality-camera]").forEach(_=>_.onclick=()=>h(_.dataset.hospitalityCamera)),a.querySelectorAll("[data-hospitality-light]").forEach(_=>_.onclick=()=>d(_.dataset.hospitalityLight)),document.querySelector("#r65-art").onchange=_=>{e.hospitalityArt=_.target.checked,i()},document.querySelector("#r65-risk").onchange=_=>{e.hospitalityRisk=_.target.checked,i()},document.querySelector("#r65-roomDoors").onclick=()=>{e.r65RoomDoors=!e.r65RoomDoors;for(let _ of new Set(Object.values(s)))_.traverse(g=>{let m=g.userData;m.door===!0&&/^22\d\d (straight suite )?entrance$/.test(m.id||"")&&(g.rotation.y=e.r65RoomDoors?m.open:m.closed)});document.querySelector("#r65-roomDoors").textContent=e.r65RoomDoors?"\u5173\u95ED\u5BA2\u623F\u95E8":"\u5F00\u542F\u5BA2\u623F\u95E8"};let f=()=>{a.hidden=!["hotel","bar"].includes(e.view),document.querySelector("#hotelArtViews").hidden=e.view!=="hotel",document.querySelector("#barArtViews").hidden=e.view!=="bar",document.querySelector("#r65-summary").textContent=e.view==="hotel"?"\u827A\u672F\u9648\u8BBE\u4E0E\u5E8A\u4FA7\u8BBE\u5907\u5DF2\u5EFA\u6A21\uFF1B\u4E94\u661F\u7EA7\u670D\u52A1\u548C\u8BC4\u7EA7\u672A\u8BA4\u8BC1\u3002":"\u821E\u6C6035.04\u33A1\uFF0C56\u4E2A\u56FA\u5B9A\u5EA7\uFF1B\u7537\u5973\u5395\u54041\u4E2A\u65E0\u969C\u788D\u5395\u4F4D\uFF0C\u7537\u5395\u53E6\u67091\u4E2A\u5C0F\u4FBF\u5668\u3002\u5BB9\u91CF\u4E0E\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002"};window.HOSPITALITY={onSelect:f,view:h,light:d},f()}function gd(s,e){let t=!["whole","section","floorcut"].includes(e.view);for(let n of new Set(Object.values(s)))n.traverse(i=>{i.userData.publicWC&&(i.visible=e.publicWC!==!1&&e.toilets!==!1&&(i.userData.washroomVariant==="bar25"||e.core!==!1),i.traverse(r=>{if(!r.isMesh)return;let o=[];for(let a=r;a&&a!==i;a=a.parent)a.userData.category&&o.push(a.userData.category);r.visible=o.every(a=>a==="ceiling"?t?e.ceiling:!0:a==="routes"?t&&e.routes:a==="clearances"?t&&(e.wcClearances||e.clearances):a==="lighting"?e.lighting:a==="walls"?e.walls!==!1:a==="furniture"?e.furniture!==!1:!0)}))})}function _d({models:s,state:e,camera:t,controls:n,apply:i,labels:r}){for(let[d,f,_]of[["ground","ground1",0],["office","compact12",43.8]])r?.[d]&&(r[d]=r[d].filter(g=>!/WC|toilets?|卫生间|男厕|女厕/i.test(g.cn+" "+g.en)),r[d].push(...window.PUBLIC_WC_PLANS[f].labels.map(g=>({...g,at:new I(g.at[0],g.at[1]+_,g.at[2])}))));let o=document.createElement("div");o.id="wcControls",o.className="panel-block",o.innerHTML='<p>\u516C\u5171\u536B\u751F\u95F4 / PUBLIC WASHROOMS</p><button id="wcArrival">\u7535\u68AF\u5230\u8FBE\u89C6\u89D2</button><button id="wcTop">\u536B\u751F\u95F4\u4FEF\u89C6</button><button id="wcDoors">\u5F00\u542F\u5395\u4F4D\u95E8</button><label><span>\u536B\u751F\u95F4\u8BBE\u65BD</span><input id="wcVisible" type="checkbox" checked></label><label><span>\u65E0\u969C\u788D\u56DE\u8F6C\u8303\u56F4</span><input id="wcClearances" type="checkbox"></label><small id="wcSummary"></small>',document.querySelector("#innovationControls").parentElement.append(o),e.publicWC=!0,e.wcClearances=!1,e.wcDoors=!1;let l=()=>{let d=[];return s[e.view]?.traverse(f=>{f.userData.publicWC&&d.push(f)}),d};function c(){let d=l();o.hidden=!d.length||["whole","section","floorcut","r6local"].includes(e.view);let f=d[0];if(f){let _=f.userData.wcPlan;document.querySelector("#wcSummary").textContent=`${_.area.toFixed(2)}\u33A1\u516C\u5171\u536B\u751F\u95F4\uFF1B\u7537\u5973\u5395\u5206\u522B\u4FDD\u7559\u65E0\u969C\u788D\u8BBE\u65BD\u3002\u6982\u5FF5\u68C0\u67E5\uFF0C\u5BB9\u91CF\u53CA\u5DE5\u7A0B\u6761\u4EF6\u5F85\u590D\u6838\u3002`}}function u(d){let f=l()[0];if(!f)return;f.updateWorldMatrix(!0,!0);let _=window.PUBLIC_WC_PLANS[f.userData.washroomVariant],g=_.bounds,m=[(g[0]+g[2])/2,(g[1]+g[3])/2];e.rotate=!1;let p,T;if(d==="top"){t.fov=40;let S=Math.max((g[2]-g[0])/t.aspect,g[3]-g[1])*1.18/(2*Math.tan(ai.degToRad(t.fov/2)))+3.6;p=[m[0],S,m[1]+.01],T=[m[0],0,m[1]],e.ceiling=!1;let x=document.querySelector("#ceiling");x&&(x.checked=!1)}else{let S=f.userData.washroomVariant==="ground1";t.fov=65;let x=f.userData.washroomVariant==="bar25";p=[S||x?m[0]:-4.5,1.65,S?-9.5:x?g[1]-2:1.76],T=[S||x?m[0]:Math.max(g[0]+1.4,-6.1),1.65,S?-11.4:g[1]+.05]}n.minDistance=.3,t.updateProjectionMatrix(),t.position.copy(f.localToWorld(new I(...p))),n.target.copy(f.localToWorld(new I(...T))),n.update(),i(),document.body.dataset.wcView=d}function h(){for(let d of new Set(Object.values(s)))d.traverse(f=>{let _=f.userData.wcDoor;if(_){if(_.type==="hinged")f.rotation.y=e.wcDoors?_.openRotation:_.closedRotation;else for(let g of f.children){let m=g.userData.wcSliding;m&&(g.position.x=m.closed+(e.wcDoors?m.delta:0))}_.opened=e.wcDoors}})}document.querySelector("#wcArrival").onclick=()=>u("arrival"),document.querySelector("#wcTop").onclick=()=>u("top"),document.querySelector("#wcDoors").onclick=()=>{e.wcDoors=!e.wcDoors,h(),document.querySelector("#wcDoors").textContent=e.wcDoors?"\u5173\u95ED\u5395\u4F4D\u95E8":"\u5F00\u542F\u5395\u4F4D\u95E8",document.body.dataset.wcDoors=String(e.wcDoors)},document.querySelector("#wcVisible").onchange=d=>{e.publicWC=d.target.checked,i()},document.querySelector("#wcClearances").onchange=d=>{e.wcClearances=d.target.checked,i()},window.PUBLIC_WC={roots:l,view:u,onSelect:c,doors:h,resetCamera:()=>{t.fov=40,t.updateProjectionMatrix(),n.minDistance=4}},c()}function yd(s){let e=0;return s.traverse(t=>{if(!(!t.isMesh||!t.userData.haixuExteriorGlazing)){t.userData.facadeGlass=!0;for(let n of Array.isArray(t.material)?t.material:[t.material])n.depthWrite=!1;e++}}),e}function lc(s,e){let t=e.view.startsWith("rental");for(let n of new Set(s))n.traverse(i=>{let r=null,o=[];for(let l=i;l;l=l.parent)l.userData.officeFitout&&(r=l),l.userData.category&&o.push(l.userData.category);if(!r)return;let a=t&&String(r.userData.floor)===e.view.slice(6);i.isMesh&&(i.visible=o.every(l=>l==="facade"?e.glass:l==="glass"?e.walls:l==="ceiling"?t?e.ceiling:!0:l==="routes"?a&&e.routes:l==="clearances"?a&&e.clearances:l==="mep"?a&&e.mep:l==="doors"?!t||e.walls:!t||e[l]!==!1),o.includes("lighting")&&i.material?.emissive&&(i.material.emissiveIntensity=e.lighting?e.night?1.2:.5:0,i.visible=e.lighting&&(e.ceiling||a))),i.isPointLight&&(i.visible=a&&e.lighting)})}function xd({models:s,state:e,select:t,frame:n,apply:i,labels:r,views:o}){let a=document.createElement("div");a.id="rentalExtras",a.hidden=!0,a.innerHTML='<p>\u672C\u5C42\u5DEE\u5F02\u5316\u529E\u516C / RENTAL OFFICE</p><button id="rentalDoors">\u5F00\u542F\u672C\u5C42\u529E\u516C\u5BA4\u95E8</button><label class="check">\u5EA7\u6905\u64CD\u4F5C\u5305\u7EDC<input id="rentalClearances" type="checkbox"></label><p id="rentalCounts"></p><p>\u79FB\u95E8\u5899\u888B\u53CA\u95E8\u7981\u5931\u7535\u91CA\u653E\u5F85\u4E13\u9879\u590D\u6838\u3002\u4F1A\u8BAE\u3001\u534F\u4F5C\u4E0E\u8BBF\u5BA2\u5E2D\u4E0D\u8BA1\u4F5C\u56FA\u5B9A\u5DE5\u4F4D\u3002</p>',document.querySelector("#innovationControls").append(a);let l=document.createElement("div");l.id="futureAIViews",l.hidden=!0,l.innerHTML='<p>futureAI company \xB7 \u4F01\u4E1A\u6574\u5C42</p><button data-future-view="research">\u7814\u53D1\u56E2\u961F</button><button data-future-view="brand">\u63A5\u5F85\u4E0E\u54C1\u724C\u5899</button><button data-future-view="collaboration">\u4F1A\u8BAE\u4E0E\u5171\u521B</button><button data-future-view="product">\u4EA7\u54C1\u5DE5\u7A0B\u533A</button>',a.append(l);let c={research:{eye:[-4,68,-8.8],target:[-4,60.7,-13]},brand:{eye:[-9,61.8,9],target:[-10,61.35,14.73]},collaboration:{eye:[1,66,7],target:[2,60.4,13]},product:{eye:[7,65,-2],target:[13,60.4,-4]}};for(let u of l.querySelectorAll("button"))u.onclick=()=>{let h=window.HAI_XU_MASTER,d=c[u.dataset.futureView];!h||h.state.view!=="rental16"||(h.camera.position.fromArray(d.eye),h.controls.target.fromArray(d.target),h.controls.update(),document.body.dataset.futureView=u.dataset.futureView)};document.querySelector("#rentalDoors").onclick=()=>{e.rentalDoors=!e.rentalDoors,s[e.view]?.traverse(h=>{let d=h.userData.rentalDoor;d&&(h.position.fromArray(d.closed),e.rentalDoors&&(h.position[d.axis]+=d.shift))}),document.querySelector("#rentalDoors").textContent=e.rentalDoors?"\u5173\u95ED\u672C\u5C42\u529E\u516C\u5BA4\u95E8":"\u5F00\u542F\u672C\u5C42\u529E\u516C\u5BA4\u95E8",document.body.dataset.rentalDoors=String(e.rentalDoors)},document.querySelector("#rentalClearances").onchange=u=>{e.clearances=u.target.checked,i(),document.body.dataset.rentalClearances=String(e.clearances)},window.RENTAL_OFFICES={onSelect(u){if(a.hidden=!u.startsWith("rental"),l.hidden=u!=="rental16",e.rentalDoors=!1,document.querySelector("#rentalDoors").textContent="\u5F00\u542F\u672C\u5C42\u529E\u516C\u5BA4\u95E8",u.startsWith("rental")){let h=window.OFFICE_PLANS.find(d=>d.floor===Number(u.slice(6)));document.querySelector("#rentalCounts").textContent=`\u56FA\u5B9A\u5DE5\u4F4D ${h.counts.fixed} / \u4F1A\u8BAE ${h.counts.meeting} / \u4E34\u65F6\u4E13\u6CE8 ${h.counts.temporary} / \u534F\u4F5C ${h.counts.collaboration}`,s[u].traverse(d=>{d.userData.rentalDoor&&d.position.fromArray(d.userData.rentalDoor.closed)})}},apply:()=>lc(Object.values(s),e)}}function vd(s,e){for(let t of s.filter(Boolean))t.traverse(n=>{if(n.userData.feeGates&&(n.visible=e.enabled),n.userData.feeBarrier&&(n.rotation.z=e.open?n.userData.direction*Math.PI/2:0),n.isMesh&&n.name.startsWith("Ground_access_road_to_conceptual_boundary")){let i=r=>{if(r.userData.feeRoadDepthOffset)return r;let o=r.clone();return o.polygonOffset=!0,o.polygonOffsetFactor=0,o.polygonOffsetUnits=-4,o.userData.feeRoadDepthOffset=!0,o};n.material=Array.isArray(n.material)?n.material.map(i):i(n.material)}})}function bd(s,e){s.position.set(50,9,48),e.target.set(38.5,1.2,37.5),s.updateProjectionMatrix(),e.update()}var _0=()=>({paint:!0,signs:!0,protection:!0,cars:!0,lights:!0,routes:!1,risks:!1,envelope:!1,night:!1});function y0(s,e="both",t=!1){s.userData.parkingDisplayedLevel=e,s.userData.parkingExploded=t,ac(s,e,!1,t);for(let n of["B1","B2"]){let i=s.getObjectByName(n);i&&(i.visible=e==="both"||e===n,i.position.y=n==="B2"&&t?-10:0)}s.traverse(n=>{n.userData.ramp&&(n.visible=!t&&(n.userData.ramp!=="R01"||e!=="B2")),/B1_(east|west)_ramp_landing|Surface_vehicle_approach/.test(n.name)&&(n.visible=!t&&e!=="B2"),/B2_west_ramp_landing/.test(n.name)&&(n.visible=!t&&e!=="B1"),(n.userData.parkingRaft||/Raft_placeholder/.test(n.name))&&(n.visible=!1)})}function x0(s,e){let t={parkingPaint:e.paint,parkingSigns:e.signs,parkingEquipment:e.protection,parkingLighting:e.lights,parkingRoutes:e.routes,parkingRisks:e.risks,parkingSimulation:!1};ad(s,e);for(let n of s)n.traverse(i=>{i.userData.parkingV2&&i.userData.layer in t&&(i.visible=t[i.userData.layer]),i.userData.parkingParkedVehicle&&(i.visible=e.cars),(i.userData.parkingRaft||/Raft_placeholder/.test(i.name))&&(i.visible=!1)})}function Sd(s,e,t,n){let i=s.getObjectByName(e);if(!i)return null;let r=i.getObjectByName(e+"_V2_Simulation"),o=i.getObjectByName(e+"_Moving_Vehicle");if(!o||!r)return null;let a=new Tt;a.name=e+"_Selected_vehicle_path",i.add(a);let l=null,c=0,u=!1,h=!1,d=!1,f=t.levels.find(x=>x.id===e).y,_=new hn({color:"#e9b752"}),g=new hn({color:"#d9875c",transparent:!0,opacity:.38}),m=()=>{for(let x of[...a.children])x.geometry?.dispose(),x.removeFromParent()};function p(x,C="SEDAN",w="parking"){m(),c=0;let L=w==="ring"?n.ring.find(V=>V.vehicle===C&&V.radius===9.25):n.parking.find(V=>V.bay===x&&V.vehicle===C);if(!L)throw Error("Vehicle trajectory not found");l=L;let N=t.vehicleAssumptions.find(V=>V.id===C);o.scale.set(N.width/1.9,N.height/1.6,N.length/4.8);let E=L.poses.map(V=>new I(V.x,f+.12,V.z)),v=new dn(new Pt().setFromPoints(E),_);v.name="Rear axle sampled path",a.add(v);let P=[];for(let V=0;V<L.poses.length;V+=4){let Y=L.poses[V],$=Y.heading,Z=[Math.sin($),Math.cos($)],se=[Math.cos($),-Math.sin($)],G=N.width/2,de=N.wheelbase+N.frontOverhang,me=N.rearOverhang,Ee=[[-G,-me],[G,-me],[G,de],[-G,de]].map(([J,ue])=>new I(Y.x+se[0]*J+Z[0]*ue,f+.13,Y.z+se[1]*J+Z[1]*ue));for(let J=0;J<4;J++)P.push(Ee[J],Ee[(J+1)%4])}let U=new Fi(new Pt().setFromPoints(P),g);return U.name="Sampled vehicle body envelopes",U.visible=d,a.add(U),a.visible=!0,T(0),L}function T(x){if(!l)return;u&&(c=(c+x*.18)%1);let C=l.poses,w=Math.min(C.length-1,Math.floor(c*(C.length-1))),L=C[w];o.position.set(L.x,f,L.z),o.rotation.y=L.heading,r.visible=h}let S={choose:p,update:T,show:x=>{h=x,r.visible=x},run:x=>u=x,setEnvelope:x=>{d=x;for(let C of a.children)C.name.includes("envelopes")&&(C.visible=x)},hide:()=>{u=!1,h=!1,r.visible=!1,a.visible=!1},dispose:()=>{m(),a.removeFromParent()},get trajectory(){return l},get running(){return u}};return p(t.bays.find(x=>x.level===e).id),S.hide(),S}function Md(s){let{models:e,state:t,scene:n,camera:i,controls:r,VIEWS:o,plan:a=window.PARKING_PLAN,paths:l=window.PARKING_PATHS}=s,c=v=>document.querySelector(v),u=_0();for(let[v,P]of[["b1","B1"],["b2","B2"]])y0(e[v],P);for(let v of[e.b1,e.b2])ld(v);let h=[e.b1,e.b2,e.whole,e.section,e.floorcut,e.roof].filter(Boolean),d={enabled:!0,open:!1},f=document.createElement("details");f.id="feeGateControls",f.open=!0,f.innerHTML='<summary>\u505C\u8F66\u51FA\u5165\u53E3 / ENTRY & EXIT</summary><label class="check">\u6536\u8D39\u8BBE\u5907\u4E0E\u9053\u95F8<input id="fee-visible" type="checkbox" checked></label><label class="check">\u53CC\u5411\u9053\u95F8\u62AC\u6746<input id="fee-open" type="checkbox"></label><button id="fee-view">\u67E5\u770B\u6536\u8D39\u8BBE\u5907\u4E0E\u51FA\u5165\u53E3</button><p class="info">\u5165\u53E3\u53D6\u7968/\u8BC6\u522B\u3001\u51FA\u53E3\u7F34\u8D39\uFF1B3.2m\u51C0\u5BBD/\u8F66\u9053\u3002\u8BBE\u5907\u548C\u6536\u8D39\u4EC5\u4E3A\u6982\u5FF5\u6F14\u793A\u3002</p>',c("#nav").after(f);function _(){vd(h,d),document.body.dataset.feeGateOpen=String(d.open)}c("#fee-visible").onchange=v=>{d.enabled=v.target.checked,_()},c("#fee-open").onchange=v=>{d.open=v.target.checked,_()},c("#fee-view").onclick=()=>{t.view!=="whole"&&t.view!=="b1"&&s.select("whole"),bd(i,r)},_();let g=document.createElement("details");g.id="parkingControls",g.hidden=!0,g.open=!0,g.innerHTML="<summary>B1/B2 \u505C\u8F66\u4E13\u9879 / PARKING</summary>"+Object.entries({paint:"\u8F66\u4F4D\u4E0E\u4EBA\u884C\u6807\u7EBF",signs:"\u5165\u53E3\u4E0E\u697C\u5C42\u5BFC\u5411",protection:"\u9632\u649E\u4E0E\u8FC7\u8857\u7AEF\u90E8\u8BBE\u65BD",cars:"\u505C\u653E\u8F66\u8F86",lights:"\u6982\u5FF5\u706F\u5177",routes:"\u6B65\u884C\u8DEF\u7EBF",risks:"\u88D9\u697C\u652F\u627F\u53CA\u5E95\u5751\u672A\u51B3\u6295\u5F71",envelope:"\u8F66\u8F86\u62BD\u6837\u5305\u7EDC",night:"\u591C\u95F4\u706F\u5149"}).map(([v,P])=>`<label class="check">${P}<input id="parking-${v}" type="checkbox" ${u[v]?"checked":""}></label>`).join("")+'<label>\u8F66\u4F4D / BAY<select id="parking-bay" style="width:100%;padding:7px"></select></label><label>\u6982\u5FF5\u8F66\u578B<select id="parking-type" style="width:100%;padding:7px"><option value="SEDAN">\u8F7F\u8F66 4.8\xD71.9m</option><option value="SUV">SUV 4.9\xD72.0m</option></select></label><div class="actions"><button id="parking-play">\u64AD\u653E\u5012\u8F66\u5165\u4F4D\u793A\u610F</button><button id="parking-ring">\u64AD\u653E\u73AF\u9053\u793A\u610F</button><button id="parking-stop">\u505C\u6B62\u8F66\u8F86\u793A\u610F</button><button id="parking-entry">\u5761\u9053\u63A5\u9A73\u89C6\u89D2</button><a id="parking-special" class="primary" target="_blank" rel="noopener" href="/special/\u6D77\u5E8F_R6.9_B1B2\u516C\u5171\u7A7A\u95F4_\u4E13\u9879\u67E5\u770B\u5668.html">\u6253\u5F00\u505C\u8F66\u573A\u4E13\u9879\u67E5\u770B\u5668</a></div><p class="info">58\u6392\u5E03\u4F4D/\u5C42\uFF0C\u542B2\u65E0\u969C\u788D\u4F4D\u30016\u5145\u7535\u9884\u7559\uFF1BB1\u539F4\u4E2A\u652F\u627F\u6295\u5F71\u8F66\u4F4D\u4ECD\u5F85\u590D\u6838\u3002\u8F68\u8FF9\u4E3A\u6982\u5FF5\u8F66\u578B\u62BD\u6837\uFF0C\u975E\u5B9E\u8F66\u9A8C\u6536\u3002\u4EBA\u884C\u8FC7\u8857\u9700\u8981\u8F66\u8F86\u8BA9\u884C\u3002</p>',c("#nav").after(g);let m=cd({parent:g,models:e,state:t,settings:u,plan:a,camera:i,controls:r,select:s.select,apply:T}),p={b1:Sd(e.b1,"B1",a,l),b2:Sd(e.b2,"B2",a,l)};function T(){x0(h,u);for(let v of Object.values(p))v?.setEnvelope(u.envelope),v?.running&&v.show(!0);["b1","b2"].includes(t.view)&&(n.background.set(u.night?"#243533":"#e9ede7"),n.traverse(v=>{v.isHemisphereLight&&(v.intensity=u.night?.65:2.2),v.isDirectionalLight&&(v.intensity=u.night?.45:2.4)})),document.body.dataset.parkingLayers=JSON.stringify(u)}for(let v of Object.keys(u))c("#parking-"+v).onchange=P=>{u[v]=P.target.checked,T()};function S(){return p[t.view]}function x(v="parking"){let P=S();P&&(P.choose(c("#parking-bay").value,c("#parking-type").value,v),P.setEnvelope(u.envelope),P.show(!0),P.run(!0),document.body.dataset.parkingTrajectory=v)}c("#parking-play").onclick=()=>x(),c("#parking-ring").onclick=()=>x("ring"),c("#parking-stop").onclick=()=>{for(let v of Object.values(p))v?.hide();document.body.dataset.parkingTrajectory="stopped"},c("#parking-bay").onchange=()=>{x()},c("#parking-type").onchange=()=>x(),c("#parking-entry").onclick=()=>{let v=t.view==="b2"?-7.8:-4.2;i.position.set(t.view==="b2"?-57:57,v+17,-36),r.target.set(t.view==="b2"?-33:33,v,-19),r.update()};function C(v){m.update(),f.hidden=!["whole","b1"].includes(v),_(),g.hidden=!["b1","b2"].includes(v);for(let P of Object.values(p))P?.hide();if(!g.hidden){let P=v.toUpperCase();c("#parking-bay").innerHTML=a.bays.filter(U=>U.level===P).map(U=>`<option value="${U.id}">${U.id}${U.accessible?" / \u65E0\u969C\u788D":""}${U.evReady?" / EV\u9884\u7559":""}</option>`).join(""),c("#parking-special").href="/special/\u6D77\u5E8F_R6.9_B1B2\u516C\u5171\u7A7A\u95F4_\u4E13\u9879\u67E5\u770B\u5668.html#"+v}T()}let w=0;function L(v){let P=Math.min(.05,(v-w)/1e3||0);w=v,S()?.update(P),requestAnimationFrame(L)}requestAnimationFrame(L);for(let v of["b1","b2"]){let P=o.find(U=>U.id===v);P&&(P.detail="/special/"+od+"#"+v,P.note="58\u4E3A\u6A21\u578B\u6392\u5E03\u6570\uFF1BB1\u539F4\u4E2A\u897F\u4FA7\u5019\u9009\u652F\u627F\u6295\u5F71\u8F66\u4F4D\u5F85\u7ED3\u6784\u590D\u6838\u3002\u4EBA\u8F66\u540C\u5E73\u9762\u8FC7\u8857\u30011.4m\u6838\u5FC3\u5165\u53E3\u53CA\u673A\u7535\u6761\u4EF6\u5C1A\u5F85\u4E13\u9879\u786E\u8BA4\u3002",P.sub=(v==="b1"?"\u6D77\u7EFF":"\u70DF\u84DD")+"\u5206\u533A \xB7 \u627E\u8F66\u5B9A\u4F4D \xB7 \u8FD4\u56DE\u7535\u68AF\u5385 \xB7 \u8865\u5145\u6982\u5FF5\u7167\u660E")}let N=o.find(v=>v.id==="whole");N&&(N.cn="R6.9 \u6574\u680B\u5EFA\u7B51",N.sub="\u4FDD\u7559R6.8.1\u5EFA\u7B51\uFF1B\u5730\u4E0B\u505C\u8F66\u5206\u533A\u5BFC\u89C6\u4E0E\u7167\u660E\u5DF2\u66F4\u65B0\u3002");let E=document.querySelector('[data-view="whole"] span');return E&&(E.innerHTML="R6.9 \u6574\u680B\u5EFA\u7B51<small><br>WHOLE BUILDING</small>"),window.PARKING={settings:u,apply:T,onSelect:C,players:p,plan:a,gates:d,gateApply:_},window.PARKING.finder=m,window.PARKING}function Ed(s,e){for(let t of s)t.traverse(n=>{let i=n.userData;i.door===!0&&(i.sliding?(n.position.fromArray(i.slideClosed),e&&n.position.add(new I(...i.slideDirection).multiplyScalar(i.slideDistance))):n.rotation.y=e?i.open:i.closed)})}function Td(s,e,t=!0){let n={core:e.core,base:!0,walls:e.walls,doors:e.walls,glass:e.walls,furniture:e.furniture,fixtures:e.toilets,equipment:e.equipment,mep:e.mep,acoustic:e.mep,routes:e.routes,ceiling:e.ceiling,lights:e.lighting,chandeliers:e.chandeliers&&e.lighting,setout:e.clearances};for(let i of s)i.traverse(r=>{if(!r.isMesh)return;let o,a=!t;for(let l=r;l;l=l.parent)!o&&l.userData.layer&&(o=l.userData.layer),l.userData.version==="V3.3_SPATIAL_REPAIR"&&(a=!0);o==="acoustic"&&/baffle|ceiling/i.test(r.name+" "+r.parent?.name)&&(o="ceiling"),a&&o in n&&(r.visible=n[o]!==!1)})}function cc(s,e){let t=s.clone(!0);return t.traverse(n=>{if(n.isMesh){let i=r=>{let o=r.clone();return o.clippingPlanes=e,o.side=Lt,o};n.material=Array.isArray(n.material)?n.material.map(i):i(n.material)}}),t}function wd(s){let{models:e,state:t,camera:n,controls:i,scene:r}=s,o=g=>document.querySelector(g),a={clearances:!1,platform:!0,ceiling:!1,glass:!0,furniture:!0,transport:!0,garden:!0,structure:!0,reservations:!1,routes:!1},l=document.createElement("details");l.id="r6Controls",l.innerHTML="<summary>R6.10 \u88D9\u697C\u663E\u793A\u4E0E\u4EA4\u901A</summary>"+Object.entries({clearances:"\u9910\u684C\u62C9\u6905\u8303\u56F4 / CLEARANCES",platform:"\u4E8C\u697C\u5E73\u53F0 / DECK",ceiling:"\u906E\u9633\u96E8\u68DA / CANOPY",glass:"\u88D9\u697C\u73BB\u7483 / GLASS",furniture:"\u5BA4\u5916\u5BB6\u5177 / FURNITURE",transport:"\u697C\u68AF\u4E0E\u7535\u68AF / TRANSPORT",garden:"\u82B1\u6C60\u7EFF\u690D / GARDEN",structure:"\u6982\u5FF5\u652F\u627F / SUPPORTS",reservations:"\u672A\u51B3\u51B2\u7A81 / RESERVATIONS",routes:"\u4E0A\u4E0B\u5C42\u6D41\u7EBF / ROUTES"}).map(([g,m])=>`<label class="check">${m}<input id="r6-${g}" type="checkbox" ${a[g]?"checked":""}></label>`).join("")+'<div class="actions"><button id="r6-west">\u88D9\u697C\u897F\u4FA7 / WEST</button><button id="r61-gap">\u5F00\u653E\u5F0F\u8FDE\u5ECA / PASSAGE</button><button id="r61-garden">\u4E8C\u697C\u82B1\u56ED / GARDEN</button><button id="r6-link">\u8FDE\u6865\u95E8\u6D1E / INTERFACE</button><button id="r6-stair">\u4E0A\u4E0B\u5C42\u5256\u9762 / STAIR</button><button id="r6-door">\u5173\u95ED\u65B0\u5165\u53E3\u95E8 / CLOSE</button><button id="r6-lift">\u7535\u68AF\u793A\u610F \u2192 2F</button><button id="r6-night">\u591C\u95F4 / NIGHT</button></div><p class="info">\u6A59\u8272\u4F53\u79EF\u4E3A\u672A\u9A8C\u8BC1\u4F4D\u7F6E\u3002\u7535\u68AF\u4E0E\u652F\u627F\u4EC5\u4F5C\u6982\u5FF5\uFF0C\u540E\u52E4\u5C1A\u672A\u63A5\u901A\u53A8\u623F\u3002</p>',o("#nav").after(l);function c(){for(let g of (window.R829_DATA?[e[t.view]].filter(Boolean):Object.values(e)))g.traverse(m=>{if(!m.isMesh&&!m.isLine)return;let p=null,T=!1;for(let S=m;S;S=S.parent)S.userData.r6&&(T=!0,S.userData.category&&(p=S.userData.category));T&&(m.visible=a[p]!==!1)});document.body.dataset.r6Layers=JSON.stringify(a)}for(let g of Object.keys(a))o("#r6-"+g).onchange=m=>{a[g]=m.target.checked,c()};let u=(g,m)=>{n.position.fromArray(g),i.target.fromArray(m),i.update()};o("#r61-gap").onclick=()=>{s.select("r6local"),a.glass=!1,o("#r6-glass").checked=!1,c(),u([-53,17,-28],[-18,3,0])},o("#r61-garden").onclick=()=>{s.select("restaurant2"),a.ceiling=!1,o("#r6-ceiling").checked=!1,c(),u([-35,24,-21],[-23,5,1])},o("#r6-west").onclick=()=>t.view==="whole"?u([-165,100,155],[-6,43,0]):u([-62,32,41],[-15,3,0]),o("#r6-link").onclick=()=>{s.select("r6local"),a.ceiling=!1,a.glass=!0,c(),u([-22.6,8.5,.5],[-15.8,6.1,1.7])},o("#r6-stair").onclick=()=>{s.select("r6podium"),a.ceiling=!1,a.glass=!1,a.platform=!1;for(let g of["ceiling","glass","platform"])o("#r6-"+g).checked=!1;c(),u([-44,12,4],[-27.3,2.7,.8])};let h=!1,d=!1,f=!1;o("#r6-door").onclick=()=>{h=!h;for(let g of Object.values(e))g.traverse(m=>{let p=m.userData.slidingDoor||m.userData.r6Door;p&&(m.position[p.axis]=h?p.closed:p.open)});o("#r6-door").textContent=h?"\u5F00\u542F\u65B0\u5165\u53E3\u95E8 / OPEN":"\u5173\u95ED\u65B0\u5165\u53E3\u95E8 / CLOSE",document.body.dataset.r6Doors=h?"closed":"open"},o("#r6-lift").onclick=()=>{d=!d;for(let g of Object.values(e))g.traverse(m=>{m.userData.r6LiftCabin&&(m.position.y=d?4.8:0)});o("#r6-lift").textContent=d?"\u7535\u68AF\u793A\u610F \u2192 1F":"\u7535\u68AF\u793A\u610F \u2192 2F",document.body.dataset.r6Lift=d?"2F":"1F"},o("#r6-night").onclick=()=>{f=!f,t.night=f,r.background.set(f?"#223330":"#e9ede7"),r.traverse(g=>{g.isHemisphereLight&&(g.intensity=f?.8:2.2),g.isDirectionalLight&&(g.intensity=f?.45:2.4)}),o("#r6-night").textContent=f?"\u65E5\u95F4 / DAY":"\u591C\u95F4 / NIGHT",document.body.dataset.r6Night=String(f)};let _=g=>{l.open=["r6local","r6podium"].includes(g),["ground","restaurant2","r6local","r6podium"].includes(g)&&(a.ceiling=!1,o("#r6-ceiling").checked=!1),l.hidden=!["whole","ground","restaurant2","r6local","r6podium","r5ground","section","floorcut"].includes(g),c(),g==="whole"&&(a.ceiling=!0,o("#r6-ceiling").checked=!0,c(),u([-165,100,155],[-6,43,0])),["r6local","r6podium"].includes(g)&&u(g==="r6local"?[-62,32,41]:[-48,22,27],g==="r6local"?[-12,3,0]:[-24,3,0])};return window.R6={config:a,apply:c,onSelect:_,look:u},window.R6}function uc(s,e){if(e===Cl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Is||e===Ar){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Is)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var wa=class extends zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _c(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new Pc(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ii.extractUrlBase(e);o=ii.resolveURL(c,this.path)}else o=ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ms(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pd){try{o[Je.KHR_BINARY_GLTF]=new Lc(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new mc;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dc(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new Nc;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new Fc;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function v0(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pc=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ke(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],zt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vn(u),c.distance=h;break;case"spot":c=new xr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},mc=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(i)}},gc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_c=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},vc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],zt),Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ec=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},Tc=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},wc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ac=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Rc=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Cc=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ic=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Pc=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let _ of h){let g=new Ke,m=new I,p=new Zt,T=new I(1,1,1),S=new lr(_.geometry,_.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&T.fromBufferAttribute(l.SCALE,x),S.setMatrixAt(x,g.compose(m,p,T));for(let x in l)if(x==="_COLOR_0"){let C=l[x];S.instanceColor=new _i(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,l[x]);gt.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Pd="glTF",Lr=12,Ad={JSON:1313821514,BIN:5130562},Lc=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Lr,r=new DataView(e,Lr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ad.JSON){let c=new Uint8Array(e,Lr+o,a);this.content=n.decode(c)}else if(l===Ad.BIN){let c=Lr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Oc[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Oc[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Os[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let _ in f.attributes){let g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(f)},a,c,zt,d)})})}},Nc=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fc=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Aa=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,g=_-c,m=-2*f+3*d,p=f-d,T=1-m,S=p-d+h;for(let x=0;x!==a;x++){let C=o[g+x+a],w=o[g+x+l]*u,L=o[_+x+a],N=o[_+x]*u;r[x]=T*C+S*w+m*L+p*N}return r}},b0=new Zt,Uc=class extends Aa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return b0.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Os={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rd={9728:kt,9729:Kt,9984:Uo,9985:Ts,9986:Vi,9987:Pn},Cd={33071:Dn,33648:ds,10497:gi},hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S0={CUBICSPLINE:void 0,LINEAR:Di,STEP:Li},dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M0(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jt})),s.DefaultMaterial}function Ki(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E0(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function T0(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w0(s){let e,t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fc(t.attributes):e=s.indices+":"+fc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+fc(s.targets[n]);return e}function fc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A0(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var R0=new Ke,kc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new gr(this.options.manager):this.textureLoader=new vr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ms(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ki(r,a,i),Wn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ii.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=hc[i.type],a=Os[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ct(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=hc[i.type],c=Os[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,m;if(f&&f!==h){let p=Math.floor(d/f),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(T);S||(g=new c(a,p*f,i.count*f/u),S=new ys(g,f/u),t.cache.add(T,S)),m=new xs(S,l,d%f/u,_)}else a===null?g=new c(i.count*l):g=new c(a,d,i.count*l),m=new Ct(g,l,_);if(i.sparse!==void 0){let p=hc.SCALAR,T=Os[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new T(o[1],S,i.sparse.count*p),w=new c(o[2],x,i.sparse.count*l);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,N=C.length;L<N;L++){let E=C[L];if(m.setX(E,w[L*l]),l>=2&&m.setY(E,w[L*l+1]),l>=3&&m.setZ(E,w[L*l+2]),l>=4&&m.setW(E,w[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Rd[d.magFilter]||Kt,u.minFilter=Rd[d.minFilter]||Pn,u.wrapS=Cd[d.wrapS]||gi,u.wrapT=Cd[d.wrapT]||gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Kt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Dt(g);m.needsUpdate=!0,d(m)}),t.load(ii.resolveURL(h,r.path),_,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Wn(h,o),h.userData.mimeType=o.mimeType||A0(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ss,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new hn,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let h=i[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let u=r.alphaMode||dc.OPAQUE;if(u===dc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===dc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==un&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==un&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==un){let h=r.emissiveFactor;a.emissive=new ke().setRGB(h[0],h[1],h[2],zt)}return r.emissiveTexture!==void 0&&o!==un&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Wn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ki(i,h,r),h})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Id(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=w0(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Id(new Pt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?M0(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){let g=u[f],m=o[f],p,T=c[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new rr(g,T):new bt(g,T),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?p.geometry=uc(p.geometry,Ar):m.mode===bn.TRIANGLE_FAN&&(p.geometry=uc(p.geometry,Is));else if(m.mode===bn.LINES)p=new Fi(g,T);else if(m.mode===bn.LINE_STRIP)p=new dn(g,T);else if(m.mode===bn.LINE_LOOP)p=new cr(g,T);else if(m.mode===bn.POINTS)p=new ur(g,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&T0(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wn(p,r),m.extensions&&Ki(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ki(i,h[0],r),h[0];let d=new Tt;r.extensions&&Ki(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(ai.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ni(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ar(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],_=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,T=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",T)),c.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let S=0,x=d.length;S<x;S++){let C=d[S],w=f[S],L=_[S],N=g[S],E=m[S];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let v=n._createAnimationTracks(C,w,L,N,E);if(v)for(let P=0;P<v.length;P++)p.push(v[P])}let T=new mr(r,void 0,p);return Wn(T,i),T})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,R0)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new vs:c.length>1?u=new Tt:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Wn(u,r),r.extensions&&Ki(n,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Tt;n.name&&(r.name=i.createUniqueName(n.name)),Wn(r,n),n.extensions&&Ki(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof en||d instanceof Dt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Mi[r.path]===Mi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Mi[r.path]){case Mi.weights:c=On;break;case Mi.rotation:c=Bn;break;case Mi.translation:case Mi.scale:c=kn;break;default:switch(n.itemSize){case 1:c=On;break;case 2:case 3:default:c=kn;break}break}let u=i.interpolation!==void 0?S0[i.interpolation]:Di,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let _=new c(l[d]+"."+Mi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Bn?Uc:Aa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C0(s,e,t){let n=e.attributes,i=new It;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let u=Bc(Os[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let g=Bc(Os[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Qt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Id(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Oc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Wn(s,e),C0(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?E0(s,e.targets,t):s})}var Ld={type:"change"},Vc={type:"start"},Nd={type:"end"},Ra=new Jn,Dd=new Et,I0=Math.cos(70*ai.DEG2RAD),Ut=new I,nn=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zc=1e-6,Ca=class extends br{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yi.ROTATE,MIDDLE:yi.DOLLY,RIGHT:yi.PAN},this.touches={ONE:xi.ROTATE,TWO:xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Zt,this._lastTargetPosition=new I,this._quat=new Zt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Es,this._sphericalDelta=new Es,this._scale=1,this._panOffset=new I,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new I,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L0.bind(this),this._onPointerDown=P0.bind(this),this._onPointerUp=D0.bind(this),this._onContextMenu=z0.bind(this),this._onMouseWheel=U0.bind(this),this._onKeyDown=O0.bind(this),this._onTouchStart=B0.bind(this),this._onTouchMove=k0.bind(this),this._onMouseDown=N0.bind(this),this._onMouseMove=F0.bind(this),this._interceptControlDown=V0.bind(this),this._interceptControlUp=H0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Ut.copy(t).sub(this.target),Ut.applyQuaternion(this._quat),this._spherical.setFromVector3(Ut),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ut.setFromSpherical(this._spherical),Ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ut.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ra.origin.copy(this.object.position),Ra.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ra.direction))<I0?this.object.lookAt(this.target):(Dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ra.intersectPlane(Dd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zc||this._lastTargetPosition.distanceToSquared(this.target)>zc?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?nn/60*this.autoRotateSpeed*e:nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ut.setFromMatrixColumn(t,0),Ut.multiplyScalar(-e),this._panOffset.add(Ut)}_panUp(e,t){this.screenSpacePanning===!0?Ut.setFromMatrixColumn(t,1):(Ut.setFromMatrixColumn(t,0),Ut.crossVectors(this.object.up,Ut)),Ut.multiplyScalar(e),this._panOffset.add(Ut)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ut.copy(i).sub(this.target);let r=Ut.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function P0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function L0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function D0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nd),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function N0(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ct.DOLLY;break;case yi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ct.ROTATE}break;case yi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Vc)}function F0(s){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function U0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(s.preventDefault(),this.dispatchEvent(Vc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Nd))}function O0(s){this.enabled!==!1&&this._handleKeyDown(s)}function B0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ct.TOUCH_ROTATE;break;case xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ct.TOUCH_DOLLY_PAN;break;case xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Vc)}function k0(s){switch(this._trackPointer(s),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ct.NONE}}function z0(s){this.enabled!==!1&&s.preventDefault()}function V0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}(async()=>{let s=b=>document.querySelector(b),e=s("#stage"),t=0,n=Object.keys(window.ASSETS).length;async function i(b){let z=await fetch(window.ASSETS[b]);if(!z.ok)throw Error("Resource "+b+": "+z.status);let fe=await z.arrayBuffer(),Ie=(await new wa().parseAsync(fe,"")).scene;return yd(Ie),t++,document.querySelector("#loadProgress").style.width=Math.round(t/n*100)+"%",document.querySelector("#loadText").textContent="\u6B63\u5728\u51C6\u5907\u5EFA\u7B51\u4E0E\u697C\u5C42 \xB7 "+t+" / "+n,Ie}let[r,o,a,l,c,u,h,d,f]=await Promise.all(["whole.glb","basement.glb","ground.glb","office.glb","hotel.glb","bar.glb","hotel21.glb","hotel23.glb","hotel24.glb"].map(i)),_=await i("parking-upgrade.glb");oc(r,_),oc(o,_);let g=await i("restaurant.glb"),m=g.getObjectByName("02F_Lanxi_Restaurant");if(!m)throw Error("2F restaurant missing");let p=await i("podium.glb"),T=await i("local.glb"),S=p.clone(!0),x=await i("ground-r62.glb"),C=await i("store.glb"),w=await i("cafe.glb"),L=new Tt;L.add(x,cc(p,[new Et(new I(0,-1,0),4.35)]));let N=cc(p,[new Et(new I(0,1,0),-4.52)]);N.position.y=-4.8,m.add(N);let E=await i("conference.glb"),v=E.getObjectByName("03F_Business_Conference_Center");if(!v)throw Error("3F conference center missing");v.traverse(b=>{(b.userData.layout||b.userData.splitOnly||b.userData.unifiedOnly)&&(b.visible=!0)});let P=await i("wellness.glb"),U=P.getObjectByName("HAIXU_4F_FITNESS_CLUB_V2_1_OPEN_PLAN"),V=await i("client7.glb"),Y=V.getObjectByName("07F_Client_Business"),$=await i("research8.glb"),Z=$.getObjectByName("08F_Research_Management"),se=await i("innovation.glb"),G=se.getObjectByName("05F_Innovation_Suites"),de=se.getObjectByName("06F_Instance");if(!U||!Y||!Z||!G||!de)throw Error("Detailed floors missing");let me=o.clone(!0),Ee=o.clone(!0);for(let[b,z]of[[me,"B2"],[Ee,"B1"]]){let fe=b.getObjectByName(z);fe&&(fe.visible=!1)}let J=new Tt;J.name="12F_added_envelope_controls",l.add(J);let ue=new Gt({color:"#9fc5c8",transparent:!0,opacity:.24,roughness:.12,metalness:0,transmission:.55,side:Lt,depthWrite:!1}),Ne=new xn({color:"#e7e5dc",roughness:.9,side:Lt});function Ae(b,z,fe,Ie,Pe,tt,Xt,st,St){let Ot=new bt(new Cn(tt,Xt,st),z);return Ot.name=b,Ot.position.set(fe,Ie,Pe),Ot.userData[St]=!0,J.add(Ot),Ot}Ae("12F_north_perimeter_glass",ue,0,2.25,-15.72,30.8,3.6,.06,"facadeGlass"),Ae("12F_south_perimeter_glass",ue,0,2.25,15.72,30.8,3.6,.06,"facadeGlass"),Ae("12F_west_perimeter_glass",ue,-15.72,2.25,0,.06,3.6,30.8,"facadeGlass"),Ae("12F_east_perimeter_glass",ue,15.72,2.25,0,.06,3.6,30.8,"facadeGlass"),Ae("12F_north_ceiling",Ne,0,4.48,-12,32,.12,8,"ceiling"),Ae("12F_south_ceiling",Ne,0,4.48,12,32,.12,8,"ceiling"),Ae("12F_west_ceiling",Ne,-12,4.48,0,8,.12,16,"ceiling"),Ae("12F_east_ceiling",Ne,12,4.48,0,8,.12,16,"ceiling");for(let b of[h,c,d,f,u])b.traverse(z=>{z.isMesh&&/(ceil|天花|吊顶|soffit|canopy|roof)/i.test(z.name)&&(z.userData.ceiling=!0)});let K={};function j(b,z,fe,Ie,Pe,tt,Xt=!1){let st=new Tt;st.name=z+"_artificial_lighting",st.userData.lightingSystem=!0,b.add(st),K[z]=st;let St=new xn({color:Ie,emissive:Ie,emissiveIntensity:2.8,roughness:.25});for(let[Ot,ft,Dr]of fe){let Nr=new Vn(Ie,Pe,tt,2);if(Nr.position.set(Ot,ft,Dr),st.add(Nr),Xt){let Zi=new bt(new Cn(.7,.035,.12),St);Zi.name=z+"_ceiling_light",Zi.position.set(Ot,ft+.08,Dr),Zi.userData.lightingEmitter=!0,st.add(Zi)}}}j(l,"office",[[-12,4.08,-11],[-4,4.08,-11],[4,4.08,-11],[12,4.08,-11],[-12,4.08,11],[-4,4.08,11],[4,4.08,11],[12,4.08,11],[-12,4.08,0],[12,4.08,0]],"#fff0cf",13,10,!0),j(h,"hotel21",[[0,2.9,13],[12,2.9,0],[0,2.9,-13],[-12,2.9,0]],"#ffe4b5",12,10),j(c,"hotel",[[-13,2.9,-12],[-7,2.9,-13],[0,2.9,-13],[7,2.9,-13],[13,2.9,-12],[-13,2.9,12],[-7,2.9,13],[0,2.9,13],[7,2.9,13],[13,2.9,12],[-13,2.9,0],[13,2.9,0],[0,2.9,-9],[0,2.9,9]],"#ffd49a",10,8),j(d,"hotel23",[[-12,3.3,-12],[0,3.3,-13],[12,3.3,-12],[13,3.3,3],[12,3.3,12],[0,3.3,13],[-12,3.3,12],[-13,3.3,3]],"#ffd49a",3.6,12),j(f,"hotel24",[[0,2.9,-12],[12,2.9,0],[0,2.9,12],[-12,2.9,0]],"#ffddaa",12,10),j(u,"bar",[[-13,3,-11],[-6,3,-12],[0,3,-12],[6,3,-12],[13,3,-11],[-13,3,0],[13,3,0],[-13,3,11],[-6,3,12],[0,3,12],[6,3,12],[13,3,11]],"#ffca84",16,10);for(let b of[h,c,d,f,u])b.traverse(z=>{z.isMesh&&z.material?.emissive?.getHex()>0&&(z.userData.lightingEmitter=!0,z.material.userData.onEmissiveIntensity=z.material.emissiveIntensity||1)});let le=r.clone(!0),Ue=new Et(new I(0,0,-1),0);le.name="Full_building_section_cut",le.traverse(b=>{b.isMesh&&(Array.isArray(b.material)?b.material=b.material.map(z=>{let fe=z.clone();return fe.clippingPlanes=[Ue],fe.side=Lt,fe}):b.material&&(b.material=b.material.clone(),b.material.clippingPlanes=[Ue],b.material.side=Lt))});let De=new Tt;De.name="Section_key_level_highlights",le.add(De);for(let[b,z,fe]of[["B2",-7.9,"#526461"],["B1",-4.3,"#6d7e79"],["1F",.08,"#3a986d"],["2F",4.88,"#a88a58"],["3F",8.78,"#6a8492"],["4F",12.68,"#729a82"],["5F",16.58,"#528e87"],["6F",20.48,"#608598"],["7F",24.38,"#507f9a"],["8F",28.28,"#678fa7"],["12F",43.82,"#467eb7"],["21F",78.98,"#528e87"],["22F",82.88,"#68a19a"],["23F",86.78,"#b98d44"],["24F",90.68,"#467eb7"],["25F",94.58,"#b98d44"],["ROOF",98.48,"#d4c083"]]){let Ie=new bt(new Cn(31.6,.16,15.6),new xn({color:fe,transparent:!0,opacity:.72,roughness:.75}));Ie.name="Section_highlight_"+b,Ie.position.set(0,z,-7.9),Ie.userData.sectionHighlight=!0,De.add(Ie);let Pe=new bt(new Cn(32,.12,.18),new un({color:fe}));Pe.name="Section_cut_edge_"+b,Pe.position.set(0,z,0),Pe.userData.sectionHighlight=!0,De.add(Pe)}let Ze=r.clone(!0),_t=new Et(new I(0,-1,0),19.5);Ze.name="By_floor_horizontal_section",Ze.traverse(b=>{if(b.isMesh){let z=fe=>{let Ie=fe.clone();return Ie.clippingPlanes=[_t],Ie.side=Lt,Ie};b.material=Array.isArray(b.material)?b.material.map(z):z(b.material)}});let R={r5ground:a,r6local:T,r6podium:S,whole:r,section:le,floorcut:Ze,b2:Ee,b1:me,ground:L,restaurant2:m,conference3:v,wellness4:U,innovation5:G,innovation6:de,client7:Y,research8:Z,store:C,cafe:w,office:l,hotel21:h,hotel:c,hotel23:d,hotel24:f,bar:u,roof:r.clone(!0)},dt=await i("offices.glb");for(let b of window.OFFICE_PLANS){let z=dt.getObjectByName("Rental_"+String(b.floor).padStart(2,"0")+"F");if(!z)throw Error("Missing office floor "+b.floor);R["rental"+b.floor]=z;let fe=new Tt;fe.userData.category="lighting",z.add(fe);for(let[Ie,Pe]of[[-12,-12],[12,-12],[-12,12],[12,12]]){let tt=new Vn("#fff0d5",6,13,2);tt.position.set(Ie,2.8,Pe),fe.add(tt)}}R.corestack=await i("core-stack.glb");let ne=[{id:"r6local",group:"R6 \u88D9\u697C\u6539\u9020",cn:"R6 1F\u20142F\u8FDE\u63A5",en:"R6 CONNECTED PODIUM",sub:"\u72EC\u7ACBR6\u6982\u5FF5\u5019\u9009\uFF1B\u539FR5\u4FDD\u7559\u3002",desc:"\u897F\u4FA7240\u33A1\u65B0\u589E\u9996\u5C42\uFF0C\u4E8C\u697C\u5E73\u53F0\u53CA\u8FDE\u6865\u300232\u7EA7\u697C\u68AF\u8FDE\u63A50\u4E0E+4.80m\uFF1B\u516C\u5171\u7535\u68AF\u4E95\u9053\u4E0A\u4E0B\u5BF9\u9F50\u3002\u7ED3\u6784\u3001\u5730\u5757\u4E0E\u540E\u52E4\u8FDE\u63A5\u5F85\u786E\u8BA4\u3002",stats:[["\u65B0\u589E\u9996\u5C42","240\u33A1"],["\u9910\u5385\u5BA4\u5185","76\u5E2D\u4FDD\u7559"],["\u5BA4\u5916\u9910\u5EA7","8\u5E2D"]],legend:[["#315d59","\u65B0\u589E\u88D9\u697C"],["#d99a62","\u672A\u51B3\u6761\u4EF6"]],note:"\u7535\u68AF\u3001\u57FA\u7840\u3001\u9632\u6C34\u6392\u6C34\u3001\u9632\u98CE\u4E0E\u758F\u6563\u5C1A\u672A\u4E13\u9879\u8BBE\u8BA1\u3002"},{id:"r6podium",group:"R6 \u88D9\u697C\u6539\u9020",cn:"R6 \u65B0\u589E\u88D9\u697C",en:"ADDED PODIUM",sub:"\u72EC\u7ACBR6\u6982\u5FF5\u5019\u9009\uFF1B\u539FR5\u4FDD\u7559\u3002",desc:"\u897F\u4FA7240\u33A1\u65B0\u589E\u9996\u5C42\uFF0C\u4E8C\u697C\u5E73\u53F0\u53CA\u8FDE\u6865\u300232\u7EA7\u697C\u68AF\u8FDE\u63A50\u4E0E+4.80m\uFF1B\u516C\u5171\u7535\u68AF\u4E95\u9053\u4E0A\u4E0B\u5BF9\u9F50\u3002\u7ED3\u6784\u3001\u5730\u5757\u4E0E\u540E\u52E4\u8FDE\u63A5\u5F85\u786E\u8BA4\u3002",stats:[["\u65B0\u589E\u9996\u5C42","240\u33A1"],["\u9910\u5385\u5BA4\u5185","76\u5E2D\u4FDD\u7559"],["\u5BA4\u5916\u9910\u5EA7","8\u5E2D"]],legend:[["#315d59","\u65B0\u589E\u88D9\u697C"],["#d99a62","\u672A\u51B3\u6761\u4EF6"]],note:"\u7535\u68AF\u3001\u57FA\u7840\u3001\u9632\u6C34\u6392\u6C34\u3001\u9632\u98CE\u4E0E\u758F\u6563\u5C1A\u672A\u4E13\u9879\u8BBE\u8BA1\u3002"},{id:"r5ground",group:"R6 \u88D9\u697C\u6539\u9020",cn:"R5 \u9996\u5C42\u5BF9\u7167",en:"R5 BASELINE",sub:"\u72EC\u7ACBR6\u6982\u5FF5\u5019\u9009\uFF1B\u539FR5\u4FDD\u7559\u3002",desc:"\u897F\u4FA7240\u33A1\u65B0\u589E\u9996\u5C42\uFF0C\u4E8C\u697C\u5E73\u53F0\u53CA\u8FDE\u6865\u300232\u7EA7\u697C\u68AF\u8FDE\u63A50\u4E0E+4.80m\uFF1B\u516C\u5171\u7535\u68AF\u4E95\u9053\u4E0A\u4E0B\u5BF9\u9F50\u3002\u7ED3\u6784\u3001\u5730\u5757\u4E0E\u540E\u52E4\u8FDE\u63A5\u5F85\u786E\u8BA4\u3002",stats:[["\u65B0\u589E\u9996\u5C42","240\u33A1"],["\u9910\u5385\u5BA4\u5185","76\u5E2D\u4FDD\u7559"],["\u5BA4\u5916\u9910\u5EA7","8\u5E2D"]],legend:[["#315d59","\u65B0\u589E\u88D9\u697C"],["#d99a62","\u672A\u51B3\u6761\u4EF6"]],note:"\u7535\u68AF\u3001\u57FA\u7840\u3001\u9632\u6C34\u6392\u6C34\u3001\u9632\u98CE\u4E0E\u758F\u6563\u5C1A\u672A\u4E13\u9879\u8BBE\u8BA1\u3002"},{id:"whole",group:"\u5EFA\u7B51\u603B\u89C8",cn:"\u6574\u680B\u5EFA\u7B51",en:"WHOLE BUILDING",sub:"\u9ED8\u8BA4\u603B\u89C8\uFF1A\u4ECE\u6574\u680B\u5F00\u59CB\uFF0C\u518D\u8FDB\u5165\u5730\u4E0B\u5BA4\u53CA\u91CD\u70B9\u697C\u5C42\u3002",desc:"100\u7C73\u529E\u516C\u5854\u697C\uFF0C25\u5C42\u5730\u4E0A\u30012\u5C42\u5730\u4E0B\u3002\u6574\u5408R2\u5730\u4E0B\u5BA4\u3001R5\u9996\u5C42\u30012F\u6F9C\u5E2D\u9910\u5385\u30013F\u5546\u52A1\u4F1A\u8BAE\u4E2D\u5FC3\u30014F\u5546\u52A1\u5065\u5EB7\u4E2D\u5FC3\u30015F/6F\u521B\u65B0\u5957\u623F\u3001R3\u529E\u516C\u6837\u677F\u3001R5\u9152\u5E97\u4E0E\u9152\u5427\u3002",stats:[["\u9AD8\u5EA6","100m"],["\u89C4\u6A21","25F + B2"],["\u6807\u51C6\u5C42","1,024\u33A1"]],legend:[["#315d59","\u5854\u697C\u4E0E\u5E55\u5899"],["#b98d44","\u91CD\u70B9\u6539\u9020\u5C42"]],note:"\u6574\u680B\u6A21\u578B\u5DF2\u91CD\u65B0\u8BFB\u53D6\u9A8C\u8BC1\uFF1B\u6700\u9AD8\u70B9100m\u3002"},{id:"section",group:"\u5EFA\u7B51\u603B\u89C8",cn:"\u5206\u5C42\u5256\u9762",en:"SECTION + LEVELS",sub:"\u5357\u534A\u4FA7\u5256\u5207\uFF0C\u663E\u793A\u5730\u4E0B\u5BA4\u3001\u6807\u51C6\u5C42\u548C\u91CD\u70B9\u529F\u80FD\u5C42\u3002",desc:"\u4EE5\u6574\u680B\u771F\u5B9E\u6A21\u578B\u4F5C\u5357\u4FA7\u5256\u5207\uFF0C\u5E76\u53E0\u52A0B2\u3001B1\u30011F\u30012F\u30013F\u30014F\u30015F\u30016F\u300112F\u300122F\u300125F\u53CA\u5C4B\u9762\u6807\u9AD8\u8272\u5E26\u3002",stats:[["\u5256\u5207\u65B9\u5411","\u5357\u2192\u5317"],["\u663E\u793A\u5C42\u7EA7","12\u4E2A"],["\u6700\u9AD8\u70B9","100m"]],legend:[["#526461","\u5730\u4E0B\u5C42"],["#3a986d","1F"],["#729a82","4F\u5065\u5EB7\u4E2D\u5FC3"],["#467eb7","12F"],["#68a19a","22F"],["#b98d44","25F"]],note:"\u5256\u9762\u7528\u4E8E\u7A7A\u95F4\u5173\u7CFB\u8868\u8FBE\uFF1B\u6881\u677F\u3001\u673A\u7535\u548C\u9632\u706B\u6784\u9020\u4ECD\u4EE5\u4E13\u9879\u6DF1\u5316\u4E3A\u51C6\u3002"},{id:"floorcut",group:"\u5EFA\u7B51\u603B\u89C8",cn:"\u6309\u697C\u5C42\u5256\u5207",en:"FLOOR-BY-FLOOR CUT",sub:"\u9009\u62E9\u697C\u5C42\uFF0C\u9690\u85CF\u5176\u4E0A\u65B9\u5EFA\u7B51\uFF1B\u5256\u5207\u9AD8\u5EA6\u53EF\u8C03\u3002",desc:"\u6309\u771F\u5B9E\u697C\u9762\u6807\u9AD8\u8FDB\u884C\u6C34\u5E73\u5256\u5207\u3002\u4FDD\u7559\u6240\u9009\u5C42\u4EE5\u4E0B\u5EFA\u7B51\uFF0C\u53EF\u9010\u5C42\u67E5\u770B\u7A7A\u95F4\u5173\u7CFB\uFF1B\u91CD\u70B9\u697C\u5C42\u7684\u5B8C\u6574\u5355\u5C42\u6A21\u578B\u4ECD\u53EF\u4ECE\u5DE6\u4FA7\u76F4\u63A5\u8FDB\u5165\u3002",stats:[["\u697C\u5C42\u8303\u56F4","B2\u201425F / \u5C4B\u9762"],["\u5256\u5207\u65B9\u5F0F","\u6C34\u5E73\u622A\u5207"],["\u6807\u9AD8\u5355\u4F4D","\u7C73"]],legend:[["#528e87","\u6240\u9009\u697C\u5C42\u4EE5\u4E0B"],["#b98d44","\u6C34\u5E73\u5256\u5207\u4F4D\u7F6E"]],note:"\u5256\u5207\u662F\u663E\u793A\u64CD\u4F5C\uFF0C\u4E0D\u6539\u53D8\u51E0\u4F55\u6216\u697C\u5C42\u6807\u9AD8\uFF1B\u4E0D\u662F\u7ED3\u6784\u65BD\u5DE5\u5256\u9762\u56FE\u3002"},{id:"b2",group:"\u5730\u4E0B\u4E0E\u5230\u8FBE",cn:"B2 \u5730\u4E0B\u505C\u8F66\u573A",en:"BASEMENT B2",sub:"R2\u53CC\u5411\u8F66\u9053\u4E0E\u89C4\u8303\u8F66\u4F4D\u3002",desc:"B2\u505C\u8F66\u5C42\u4FDD\u7559\u53CC\u5411\u73AF\u5F62\u901A\u9053\u3001\u8F6C\u5F2F\u533A\u3001\u7F16\u53F7\u8F66\u4F4D\u4E0E\u4E0A\u4E0B\u5C42\u8FDE\u63A5\u5761\u9053\u3002",stats:[["\u8F66\u4F4D","59"],["\u603B\u505C\u8F66","118\u4F4D"],["\u72B6\u6001","R2\u4FDD\u7559"]],legend:[["#294f4b","\u8F66\u884C\u901A\u9053"],["#d6cdb6","\u505C\u8F66\u4F4D"]],note:"\u5761\u9053\u3001\u51C0\u9AD8\u3001\u6392\u70DF\u53CA\u6D88\u9632\u4ECD\u9700\u4E13\u9879\u590D\u6838\u3002"},{id:"b1",group:"\u5730\u4E0B\u4E0E\u5230\u8FBE",cn:"B1 \u5730\u4E0B\u505C\u8F66\u573A",en:"BASEMENT B1",sub:"\u5730\u9762\u5165\u53E3\u81F3B1\uFF0C\u518D\u8FDE\u63A5B2\u3002",desc:"B1\u505C\u8F66\u5C42\u5305\u542B\u5730\u9762\u63A5\u5165\u5761\u9053\u3001B1-B2\u8FDE\u63A5\u5761\u9053\u3001\u8F66\u4F4D\u4E0E\u6838\u5FC3\u7B52\u6B65\u884C\u8DEF\u5F84\u3002",stats:[["\u8F66\u4F4D","59"],["\u4EA4\u901A","\u53CC\u5411"],["\u72B6\u6001","R2\u4FDD\u7559"]],legend:[["#294f4b","\u8F66\u884C\u901A\u9053"],["#e4d7b7","\u4EBA\u884C\u5C9B"]],note:"\u4E0E\u670D\u52A1\u7535\u68AF\u7AD6\u5411\u9884\u7559\u5B58\u5728\u697C\u677F\u534F\u8C03\u4E8B\u9879\u3002"},{id:"ground",group:"\u5730\u4E0B\u4E0E\u5230\u8FBE",cn:"1F \u6DF7\u5408\u7528\u9014\u9996\u5C42",en:"MIXED-USE ARRIVAL",sub:"\u5171\u4EAB\u793C\u5BBE\u3001\u540E\u79FB\u95F8\u673A\u30017-Eleven\u6982\u5FF5\u4FBF\u5229\u5E97\u548C\u5317\u4FA7\u540E\u52E4\u3002",desc:"\u539F120\u33A1\u516C\u5171\u4EA4\u901A\u5385\u6539\u4E3AL\u5F62\u4FBF\u5229\u5E97\uFF1B\u529E\u516C\u3001\u4FBF\u5229\u5E97\u987E\u5BA2\u3001\u9152\u5E97\u9152\u5427\u53CA\u540E\u52E4\u56DB\u7C7B\u6D41\u7EBF\u3002\u5496\u5561\u5385\u4FDD\u7559\u72EC\u7ACB\u5357\u5165\u53E3\u3002",stats:[["\u9762\u79EF","1,024\u33A1"],["\u4FBF\u5229\u5E97","120\u33A1"],["\u5496\u5561\u5385","20\u5E2D"]],legend:[["#467eb7","\u529E\u516C"],["#3a986d","\u4FBF\u5229\u5E97\u987E\u5BA2"],["#b98d44","\u9152\u5E97\u9152\u5427"],["#9667a3","\u540E\u52E4"]],note:"\u70B9\u51FB\u4E13\u9879\u67E5\u770B\u5668\u8FDB\u516510\u6B65\u5EFA\u8BBE\u4E0E\u8FD0\u8425\u6A21\u62DF\u3002",detail:"\u6D77\u5E8F_R5_\u9996\u5C42\u5EFA\u8BBE\u8FD0\u8425\u6A21\u62DF_3D\u67E5\u770B\u5668.html"},{id:"restaurant2",group:"\u91CD\u70B9\u697C\u5C42",cn:"2F \u6D77\u5E8F\xB7\u6F9C\u5E2D\u9910\u5385",en:"LANXI CANTONESE RESTAURANT",sub:"\u73B0\u4EE3\u7CA4\u83DC \xB7 \u6563\u5EA744\u5E2D \xB7 \u56DB\u95F4\u5305\u623F32\u5E2D\u3002",desc:"\u5B8C\u6574\u9910\u5385\u6A21\u578B\u5DF2\u63A5\u5165\uFF1A\u5317\u5411\u6563\u5EA7\u3001\u4E1C\u5317\u5361\u5EA7\u3001\u56DB\u95F48\u5E2D\u5305\u623F\u3001\u53A8\u623F\u6D17\u6D88\u53CA\u72EC\u7ACB\u516C\u5171\u536B\u751F\u95F4\u3002\u6F9C\u4E91\u4E0E\u6F9C\u6E7E\u53EF\u5408\u5E76\u4E3A16\u5E2D\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+4.80m"],["\u5B9E\u9645\u5EA7\u4F4D","76\u5E2D"],["\u5305\u623F","4\u95F4 \xD7 8\u5E2D"]],legend:[["#315d59","\u6563\u5EA7\u53CA\u5230\u8FBE"],["#a88a58","\u79C1\u5BC6\u5305\u623F"],["#789b95","\u53A8\u623F\u53CA\u536B\u751F\u95F4"]],note:"\u539F80\u5E2D\u8C03\u6574\u4E3A76\u5E2D\u4EE5\u4FDD\u7559\u901A\u884C\u7A7A\u95F4\u3002\u670D\u52A1\u68AF\u4E0E\u5378\u8D27\u8FDE\u63A5\u7F3A\u5931\uFF0C\u53A8\u623F\u673A\u7535\u3001\u6D88\u9632\u3001\u65E0\u969C\u788D\u5F85\u4E13\u9879\u786E\u8BA4\u3002",detail:"\u6D77\u5E8F_2F\u6F9C\u5E2D\u9910\u5385_\u79BB\u7EBF\u67E5\u770B\u5668.html"},{id:"conference3",group:"\u91CD\u70B9\u697C\u5C42",cn:"3F \u5546\u52A1\u4F1A\u8BAE\u4E2D\u5FC3",en:"BUSINESS CONFERENCE CENTER",sub:"\u53EF\u5206\u9694\u4E3B\u5385\u3001\u8463\u4E8B\u4F1A\u8BAE\u3001\u4E2D\u5C0F\u4F1A\u8BAE\u53CA\u8D35\u5BBE\u63A5\u5F85\u3002",desc:"\u5B8C\u65743F\u4E13\u9879\u6A21\u578B\u5DF2\u63A5\u5165\uFF1A\u53EF\u5206\u9694\u591A\u529F\u80FD\u5385\u3001\u8463\u4E8B\u4F1A\u8BAE\u5BA4\u3001\u4E24\u95F4\u4E2D\u578B\u3001\u4E24\u95F4\u5C0F\u578B\u3001\u8D35\u5BBE\u4F1A\u5BA2\u3001\u63A5\u5F85\u8336\u6B47\u3001\u51B7\u5907\u9910\u3001\u5BB6\u5177\u5E93\u3001\u5F71\u97F3\u63A7\u5236\u53CA\u516C\u5171\u536B\u751F\u95F4\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+8.70m"],["\u4F1A\u8BAE\u7A7A\u95F4","\u4E3B\u5385 + 6\u95F4"],["\u4E3B\u5385\u5E03\u7F6E","48 / 64 / 36\u5E2D"]],legend:[["#315d59","\u4F1A\u8BAE\u4E0E\u63A5\u5F85"],["#a88a58","\u8D35\u5BBE\u4E0E\u8336\u6B47"],["#6a8492","\u5F71\u97F3\u53CA\u540E\u52E4"]],note:"\u4E3B\u5385\u76EE\u6807\u5E2D\u4F4D\u56E0\u901A\u9053\u548C\u67F1\u7F51\u8C03\u6574\u4E3A\u8BFE\u684C48\u3001\u5267\u966264\u3001\u7814\u8BA836\u5E2D\uFF1B\u6574\u5C42\u4EBA\u6570\u4E0D\u53EF\u7531\u623F\u95F4\u5E2D\u4F4D\u76F8\u52A0\u30024F\u58F0\u632F\u3001\u670D\u52A1\u68AF\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u7ED3\u6784\u548C\u65E0\u969C\u788D\u5F85\u4E13\u9879\u786E\u8BA4\u3002",detail:"\u6D77\u5E8F_3F\u5546\u52A1\u4F1A\u8BAE\u4E2D\u5FC3_\u79BB\u7EBF\u67E5\u770B\u5668.html"},{id:"wellness4",group:"\u91CD\u70B9\u697C\u5C42",cn:"4F \u5F00\u653E\u5F0F\u7CBE\u54C1\u5065\u8EAB",en:"OPEN FITNESS CLUB V2.1",sub:"\u5F00\u653E\u529B\u91CF\u3001\u6709\u6C27\u4E0E\u63A5\u5F85\uFF1B\u666E\u62C9\u63D0\u548C\u745C\u4F3D\u4FDD\u7559\u73BB\u7483\u56F4\u62A4\u3002",desc:"\u771F\u5B9E\u6BD4\u4F8B4F V2.1\uFF1A23\u4EF6\u8BAD\u7EC3\u5668\u68B0\u30013\u53F0\u8DD1\u6B65\u673A\u30014\u53F0\u6838\u5FC3\u5E8A\u30014\u4E2A\u745C\u4F3D\u4F4D\uFF1B\u66F4\u8863\u6DCB\u6D74\u4E0E\u6838\u5FC3\u536B\u751F\u95F4\u7EE7\u7EED\u5C01\u95ED\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+12.60m"],["\u697C\u5C42\u9762\u79EF","1,024\u33A1"],["\u5668\u68B0","23\u4EF6"]],legend:[["#315d59","\u5F00\u653E\u8BAD\u7EC3"],["#608598","\u73BB\u7483\u666E\u62C9\u63D0/\u745C\u4F3D"],["#789b95","\u66F4\u8863\u4E0E\u536B\u751F\u95F4"]],note:"\u7ED3\u6784\u8377\u8F7D\u30013F\u58F0\u632F\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u6E7F\u533A\u4E0E\u65E0\u969C\u788D\u5F85\u4E13\u9879\u590D\u6838\u3002",detail:"\u6D77\u5E8F_4F_FITNESS_CLUB_V2.1_\u5F00\u653E\u5F0F_\u79BB\u7EBF\u67E5\u770B\u5668.html"},{id:"innovation5",group:"\u91CD\u70B9\u697C\u5C42",cn:"5F \u79D1\u6280\u521B\u65B0\u5957\u623F",en:"INNOVATION SUITES A/B/C",sub:"3\u5BB6\u72EC\u7ACB\u4F01\u4E1A \xB7 56\u4E2A\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u6BCF\u5C42\u72EC\u7ACB\u536B\u751F\u95F4\u3002",desc:"\u5957\u623FA/B/C\uFF1A168/168/192\u33A1\uFF0C18/18/20\u5E2D\u3002\u5171\u4EAB\u6295\u8D44\u4EBA\u4F1A\u5BA2\u538548\u33A1\u300112\u4EBA\u8463\u4E8B\u4F1A\u8BAE\u5BA448\u33A1\uFF0C2m\u516C\u5171\u73AF\u5ECA\u53CA\u7537\u3001\u5973\u3001\u65E0\u969C\u788D\u536B\u751F\u95F4\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+16.50m"],["\u4F01\u4E1A / \u56FA\u5B9A\u5DE5\u4F4D","3\u5BB6 / 56\u5E2D"],["\u590D\u5236\u5C42\u5DEE","3.90m"]],legend:[["#528e87","\u4F01\u4E1A\u5957\u623F"],["#b98d44","\u5171\u4EAB\u4F1A\u8BAE"],["#608598","\u516C\u5171\u73AF\u5ECA"]],note:"6F\u75315F\u5B8C\u6574\u590D\u5236\uFF0C\u4EC5\u6539\u53D8\u697C\u5C42\u53CA\u5957\u623F\u7F16\u53F7\uFF1B\u5EFA\u7B51\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002",detail:"\u6D77\u5E8F_5F_6F\u521B\u65B0\u5957\u623F_3D\u67E5\u770B\u5668.html"},{id:"innovation6",group:"\u91CD\u70B9\u697C\u5C42",cn:"6F \u79D1\u6280\u521B\u65B0\u5957\u623F",en:"INNOVATION SUITES D/E/F",sub:"3\u5BB6\u72EC\u7ACB\u4F01\u4E1A \xB7 56\u4E2A\u56FA\u5B9A\u5DE5\u4F4D \xB7 \u6BCF\u5C42\u72EC\u7ACB\u536B\u751F\u95F4\u3002",desc:"\u5957\u623FD/E/F\uFF1A168/168/192\u33A1\uFF0C18/18/20\u5E2D\u3002\u5171\u4EAB\u6295\u8D44\u4EBA\u4F1A\u5BA2\u538548\u33A1\u300112\u4EBA\u8463\u4E8B\u4F1A\u8BAE\u5BA448\u33A1\uFF0C2m\u516C\u5171\u73AF\u5ECA\u53CA\u7537\u3001\u5973\u3001\u65E0\u969C\u788D\u536B\u751F\u95F4\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+20.40m"],["\u4F01\u4E1A / \u56FA\u5B9A\u5DE5\u4F4D","3\u5BB6 / 56\u5E2D"],["\u590D\u5236\u5C42\u5DEE","3.90m"]],legend:[["#528e87","\u4F01\u4E1A\u5957\u623F"],["#b98d44","\u5171\u4EAB\u4F1A\u8BAE"],["#608598","\u516C\u5171\u73AF\u5ECA"]],note:"6F\u75315F\u5B8C\u6574\u590D\u5236\uFF0C\u4EC5\u6539\u53D8\u697C\u5C42\u53CA\u5957\u623F\u7F16\u53F7\uFF1B\u5EFA\u7B51\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002",detail:"\u6D77\u5E8F_5F_6F\u521B\u65B0\u5957\u623F_3D\u67E5\u770B\u5668.html"},{id:"client7",group:"\u91CD\u70B9\u697C\u5C42",cn:"7F \u534E\u5357\u5206\u90E8\xB7\u5BA2\u6237\u4E1A\u52A1\u5C42",en:"CLIENT + BUSINESS",sub:"\u5BA2\u6237\u5C55\u793A\u3001\u9500\u552E\u4E0E\u552E\u524D\u529E\u516C\uFF1B33\u4E2A\u56FA\u5B9A\u5DE5\u4F4D\u3002",desc:"7F\u72EC\u7ACB\u6A21\u578B\uFF1A\u4F01\u4E1A\u63A5\u5F85\u3001\u5C55\u793A\u300112\u4EBA\u5BA2\u6237\u4F1A\u8BAE\u3001\u4E24\u95F46\u4EBA\u6D3D\u8C08\u53CA\u5458\u5DE5\u4E1A\u52A1\u533A\u3002\u8BBF\u5BA2\u4E0E\u5458\u5DE5\u6743\u9650\u5206\u79BB\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+24.30m"],["\u9762\u79EF","1,024\u33A1"],["\u56FA\u5B9A\u5DE5\u4F4D","33"]],legend:[["#315d59","\u5BA2\u6237\u5C55\u793A"],["#608598","\u4E1A\u52A1\u529E\u516C"],["#b98d44","\u4F1A\u8BAE\u4E0E\u63A5\u5F85"]],note:"\u6D88\u9632\u758F\u6563\u3001\u95E8\u7981\u8054\u52A8\u3001\u673A\u7535\u4E0E\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002",detail:"\u6D77\u5E8F_7F_8F\u534E\u5357\u5206\u90E8_\u79BB\u7EBF\u67E5\u770B\u5668.html"},{id:"research8",group:"\u91CD\u70B9\u697C\u5C42",cn:"8F \u534E\u5357\u5206\u90E8\xB7\u7814\u53D1\u7BA1\u7406\u5C42",en:"RESEARCH + MANAGEMENT",sub:"\u7814\u53D1\u3001\u7BA1\u7406\u548C\u53D7\u9650\u9879\u76EE\uFF1B39\u4E2A\u56FA\u5B9A\u5DE5\u4F4D\u3002",desc:"8F\u72EC\u7ACB\u6A21\u578B\uFF1A\u7814\u53D1\u56E2\u961F\u3001\u9879\u76EE\u4F1A\u8BAE\u3001\u533A\u57DF\u7BA1\u7406\u53CA\u53D7\u9650\u9879\u76EE\u5BA4\u3002\u4E0E7F\u5171\u7528\u54C1\u724C\u4E0E\u6743\u9650\u6807\u51C6\u3002",stats:[["\u697C\u9762\u6807\u9AD8","+28.20m"],["\u9762\u79EF","1,024\u33A1"],["\u56FA\u5B9A\u5DE5\u4F4D","39"]],legend:[["#315d59","\u7814\u53D1\u529E\u516C"],["#608598","\u4F1A\u8BAE\u534F\u4F5C"],["#b98d44","\u7BA1\u7406\u4E0E\u53D7\u9650\u533A"]],note:"\u697C\u677F\u8377\u8F7D\u3001\u6D88\u9632\u758F\u6563\u3001\u673A\u7535\u4E0E\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002",detail:"\u6D77\u5E8F_7F_8F\u534E\u5357\u5206\u90E8_\u79BB\u7EBF\u67E5\u770B\u5668.html"},{id:"office",group:"\u91CD\u70B9\u697C\u5C42",cn:"12F \u529E\u516C\u6837\u677F\u5C42",en:"OFFICE SAMPLE FLOOR",sub:"\u6A2A\u5411\u684C\u7EC4\u3001\u72EC\u7ACB\u529E\u516C\u5BA4\u3001\u5916\u56F4\u73BB\u7483\u53CA\u53EF\u5207\u6362\u6982\u5FF5\u540A\u9876\u3002",desc:"R3\u529E\u516C\u6837\u677F\u5C42\uFF0C\u5F00\u653E\u529E\u516C\u684C\u6A2A\u5411\u5E03\u7F6E\uFF1B\u672C\u67E5\u770B\u5668\u8865\u9F50\u56DB\u9762\u5916\u56F4\u73BB\u7483\uFF0C\u5E76\u589E\u52A0\u53EF\u5207\u6362\u6982\u5FF5\u540A\u9876\u3002",stats:[["\u5F00\u653E\u5DE5\u4F4D","42"],["\u72EC\u7ACB\u529E\u516C\u5BA4","3\u95F4"],["\u56FA\u5B9A\u5DE5\u4F4D","45"]],legend:[["#849b89","\u5F00\u653E\u529E\u516C"],["#9fc5c8","\u5916\u56F4\u73BB\u7483"]],note:"\u5916\u56F4\u73BB\u7483\u548C\u540A\u9876\u4E3A\u67E5\u770B\u5668\u8865\u5145\u8868\u8FBE\uFF1B\u5E55\u5899\u8282\u70B9\u53CA\u673A\u7535\u540A\u9876\u5F85\u4E13\u4E1A\u6DF1\u5316\u3002"},{id:"hotel21",group:"\u91CD\u70B9\u697C\u5C42",cn:"21F \u9759\u6F9C\xB7\u9AD8\u7A7A\u5927\u5802\u4E0E\u6F9C\u6668\u65E9\u9910\u5385",en:"STILLWAVE SKY LOBBY & BREAKFAST",sub:"\u9759\u6F9C\u9152\u5E97\u7A7A\u4E2D\u5230\u8FBE\u5927\u5802 \xB7 \u8FCE\u5BBE\u63A5\u5F85\u6B63\u5BF9\u5BA2\u68AF\u8F74\u7EBF \xB7 \u6F9C\u6668\u5168\u666F\u65E9\u9910\u5385\uFF0844\u5EA7\uFF09\u3002",desc:"21F\u7A7A\u4E2D\u5230\u8FBE\u5927\u5385\uFF1A\u5165\u4F4F\u524D\u53F0\u6B63\u5BF9\u6838\u5FC3\u7B52\u5BA2\u68AF\u51FA\u68AF\u4E2D\u5FC3\u8F74\u7EBF\uFF0C\u540E\u65B9\u8BBE3D\u6D6E\u96D5\u300C\u9759\u6F9C STILLWAVE\u300D\u54C1\u724C\u666F\u5899\uFF1B\u5317\u5411\u5168\u65B0\u5F00\u8F9F\u300C\u6F9C\u6668\u300D\u5168\u666F\u9AD8\u7A7A\u65E9\u9910\u5385\uFF08152\u33A1\uFF0C44\u5E2D\uFF09\uFF0C\u914D\u7F6E\u51B7\u70ED\u827A\u672F\u81EA\u52A9\u9910\u53F0\u5C9B\u4E0E\u660E\u6863\uFF0C\u897F\u5317\u8BBE45\u33A1\u72EC\u7ACB\u540E\u52E4\u5907\u9910\u95F4\u53CA\u8D27\u68AF\u4E13\u5C5E\u670D\u52A1\u52A8\u7EBF\u3002",stats:[["\u529F\u80FD\u5B9A\u4F4D","\u7A7A\u4E2D\u5927\u5802+\u65E9\u9910\u5385"],["\u697C\u9762\u6807\u9AD8","+78.90m"],["\u5168\u5C42\u9762\u79EF","1,024\u33A1"]],legend:[["#a88a58","\u8FCE\u5BBE\u4E0E\u666F\u5899"],["#528e87","\u6F9C\u6668\u65E9\u9910\u5385"]],note:"\u5165\u4F4F\u524D\u53F0\u6B63\u5BF9\u5BA2\u68AF\u8F74\u7EBF\uFF0C\u65E9\u9910\u5385\u9910\u996E\u540E\u52E4\u6D41\u7EBF\u5B8C\u5168\u72EC\u7ACB\u95ED\u73AF\u3002",detail:"STILLWAVE_HOTEL_V3_2_\u79BB\u7EBF\u67E5\u770B\u5668.html#view=lobby_reception&floor=f21"},{id:"hotel",group:"\u91CD\u70B9\u697C\u5C42",cn:"22F \u9759\u6F9C\xB7\u7ECF\u5178\u5BA2\u623F",en:"STILLWAVE GUEST ROOMS",sub:"16\u95F4\u5BA2\u623F\uFF1B\u56DB\u89D2\u5957\u623F\u5DF2\u6539\u4E3A\u76F4\u95E8\u3001\u652F\u5ECA\u53CA\u72EC\u7ACB\u524D\u5BA4\u3002",desc:"\u5B8C\u6574\u7EE7\u627FR5\u65E2\u6709\u7ECF\u5178\u6210\u679C\uFF1A\u914D\u7F6E12\u95F4\u7EA630\u33A1\u8C6A\u534E\u5BA2\u623F\u30014\u95F4\u7EA636\u33A1\u8F6C\u89D2\u666F\u89C2\u5957\u623F\uFF08\u542B2202\u65E0\u969C\u788D\u5BA2\u623F\u610F\u5411\uFF09\u3001\u73AF\u5F62\u8D70\u5ECA\u3001\u7A7A\u4E2D\u5BA2\u5385\u4E0E\u5BA2\u623F\u540E\u52E4\u533A\u3002",stats:[["\u5BA2\u623F\u603B\u6570","16\u95F4"],["\u697C\u9762\u6807\u9AD8","+82.80m"],["\u8C6A\u534E\u5BA2\u623F","12\u95F4 (30\u33A1)"]],legend:[["#688d88","\u5BA2\u623F"],["#b98d44","\u8F6C\u89D2\u5957\u623F"]],note:"\u5929\u82B1\u3001\u4EBA\u5DE5\u7167\u660E\u548C\u4E2D\u82F1\u6587\u623F\u53F7\u5747\u5728\u4E3B\u67E5\u770B\u5668\u76F4\u63A5\u63A7\u5236\u3002",detail:"R5\u4E13\u9879\u67E5\u770B\u5668/\u6D77\u5E8F_R5_\u9152\u5E97\u4E0E\u9152\u5427_3D\u67E5\u770B\u5668.html"},{id:"hotel23",group:"\u91CD\u70B9\u697C\u5C42",cn:"23F \u9759\u6F9C\xB7\u8C6A\u534E\u5957\u623F\uFF08\u5B89\u7F26\u81EA\u7136\u9759\u8C27\u98CE\uFF09",en:"STILLWAVE SUITES (OPTION 1 AMAN)",sub:"8\u95F4\u8D85\u5927\u666F\u89C2\u5957\u623F \xB7 4\u95F466\u33A1\u8F6C\u89D2\u5957\u623F + 4\u95F460\u33A1\u5168\u666F\u5957\u623F \xB7 \u5B89\u7F26\u81EA\u7136\u6781\u7B80\u3002",desc:"8\u95F4\u8FDE\u7EED\u666F\u89C2\u5927\u5957\u623F\u5168\u9762\u843D\u5730\u5B89\u7F26\u81EA\u7136\u9759\u8C27\u98CE\uFF1A\u6C89\u6D78\u5F0F\u4F4E\u77EE\u60AC\u6D6E\u5730\u53F0\u5E8A\uFF08\u6697\u85CF\u6696\u5149\u6D17\u5730\u5FAE\u5149\uFF09\u3001\u8D85\u5BBD\u85E4\u7F16\u5B9E\u6728\u5E8A\u5934\u80CC\u666F\u30012.4m\u5929\u7136\u4E9A\u9EBB\u65E5\u69BB\u30011.2m\u6574\u4F53\u54D1\u5149\u6D1E\u77F3\u8336\u51E0\u3001\u9762\u6D77\u72EC\u7ACB\u6574\u77F3\u692D\u5706\u6DF1\u6CE1\u6D74\u7F38\u4E0E\u957F\u8679\u73BB\u7483\u96E8\u6DCB\u95F4\uFF0C\u914D\u4E13\u5C5E\u7BA1\u5BB6\u6C99\u9F99\u4E0E\u540E\u52E4\u5E03\u8349\u95F4\u3002",stats:[["\u5957\u623F\u603B\u6570","8\u95F4\u72EC\u7ACB\u5927\u5957\u623F"],["\u697C\u9762\u6807\u9AD8","+86.70m"],["\u8BBE\u8BA1\u98CE\u683C","\u5B89\u7F26\u81EA\u7136\u9759\u8C27\u98CE (\u65B9\u6848\u4E00)"]],legend:[["#b98d44","\u8F6C\u89D2\u6D77\u666F\u5957\u623F (66\u33A1)"],["#528e87","\u5168\u666F\u5C0A\u8D35\u5957\u623F (60\u33A1)"]],note:"\u975E\u627F\u91CD\u5899\u4F53\u62C6\u6539\uFF0C\u7ED3\u6784\u67F1\u7F51\u53CA\u7AD6\u5411\u7BA1\u4E95\u5B8C\u5168\u4FDD\u7559\u3002\u914D\u4E13\u5C5E\u5B9E\u6728\u4E9A\u9EBB\u706F\u7B3C\u540A\u706F\u3002",detail:"STILLWAVE_HOTEL_V3_2_\u79BB\u7EBF\u67E5\u770B\u5668.html#view=floor_axon&floor=f23"},{id:"hotel24",group:"\u91CD\u70B9\u697C\u5C42",cn:"24F \u9759\u6F9C\xB7\u9AD8\u7A7A\u4F11\u95F2\u5385",en:"STILLWAVE SKY LOUNGE",sub:"\u9AD8\u7A7A\u89C2\u666F\u4F11\u95F2 \xB7 \u665A\u971E\u9E21\u5C3E\u9152\u5427 \xB7 \u9759\u6F9C\u56FE\u4E66\u9986 \xB7 \u827A\u672F\u6C99\u9F99 \xB7 25F\u58F0\u5B66\u7F13\u51B2\u3002",desc:"\u4F4F\u5BA2\u4E13\u5C5E\u9AD8\u7A7A\u4F11\u95F2\u7A7A\u95F4\u5168\u9762\u6FC0\u6D3B\uFF1A\u5317\u5411\u5168\u666F\u4F11\u606F\u5385\u3001\u4E1C\u5317\u89D2\u665A\u971E\u9E21\u5C3E\u9152\u9AD8\u5427\u3001\u4E1C\u4FA7\u6D77\u5C9B\u827A\u672F\u8336\u5427\u4E0E\u8F7B\u9910\u3001\u5357\u541110\u7C73\u4E66\u67B6\u957F\u684C\u56FE\u4E66\u9986\u3001\u4E1C\u5357\u89D2\u7075\u6D3B\u827A\u672F\u6C99\u9F99\uFF0C\u5E76\u572825F\u97F3\u4E50\u533A\u6B63\u4E0B\u65B9\u5E03\u7F6E112\u33A1\u53CC\u91CD\u7269\u7406\u58F0\u5B66\u7F13\u51B2\u4ED3\u3002",stats:[["\u529F\u80FD\u5B9A\u4F4D","\u9AD8\u7A7A\u4F11\u95F2\u751F\u6D3B"],["\u697C\u9762\u6807\u9AD8","+90.60m"],["\u58F0\u5B66\u63AA\u65BD","\u5168\u5C42\u51CF\u632F\u540A\u6302+\u9694\u58F0\u7F13\u51B2"]],legend:[["#528e87","\u9AD8\u7A7A\u89C2\u666F\u4E0E\u9605\u8BFB"],["#9667a3","\u58F0\u5B66\u7F13\u51B2\u533A"]],note:"\u897F\u4FA7\u7269\u7406\u9694\u58F0\u7F13\u51B2\u4ED3\u6709\u6548\u963B\u65AD25F\u4F4E\u9891\u97F3\u4E50\u632F\u52A8\u4F20\u5BFC\u3002",detail:"STILLWAVE_HOTEL_V3_2_\u79BB\u7EBF\u67E5\u770B\u5668.html#view=floor_axon&floor=f24"},{id:"bar",group:"\u91CD\u70B9\u697C\u5C42",cn:"25F \u6F6E\u5E8F\u9152\u5427",en:"TIDE 100 SKY BAR",sub:"\u5168\u666F\u9152\u5ECA\u3001\u97F3\u4E50\u533A\u3001\u4E3B\u5427\u53F0\u4E0E\u79C1\u4EAB\u6C99\u9F99\u3002",desc:"\u4E13\u9879\u67E5\u770B\u5668\u7684\u5B8C\u657425F\u72EC\u7ACB\u697C\u5C42\u5DF2\u5185\u5D4C\uFF1A\u4E3B\u5427\u53F0\u3001\u540E\u53A8\u3001\u5168\u666F\u9152\u5ECA\u3001\u97F3\u4E50\u533A\u53CA\u79C1\u4EAB\u6C99\u9F99\u3002",stats:[["\u5EA7\u4F4D","88\u5E2D"],["\u6982\u5FF5\u5CF0\u503C","\u2264120\u4EBA"],["\u697C\u9762\u6807\u9AD8","+94.50m"]],legend:[["#b98d44","\u9910\u9152\u533A"],["#456d6a","\u5168\u666F\u9152\u5ECA"]],note:"\u5929\u82B1\u3001\u4EBA\u5DE5\u7167\u660E\u548C\u4E2D\u82F1\u6587\u529F\u80FD\u533A\u6807\u8BC6\u5747\u5728\u4E3B\u67E5\u770B\u5668\u76F4\u63A5\u63A7\u5236\u3002"},{id:"roof",group:"\u91CD\u70B9\u697C\u5C42",cn:"\u5C4B\u9762\u9884\u7559",en:"ROOF RESERVATION",sub:"\u5C4B\u9762+98.40m\uFF0C\u6700\u9AD8\u70B9100m\u3002",desc:"\u5C4B\u9762\u9732\u53F0\u4EC5\u4F5C\u6761\u4EF6\u9884\u7559\uFF0C\u4E0D\u8BA1\u516525F\u9152\u5427\u7ECF\u8425\u9762\u79EF\u3002",stats:[["\u5C4B\u9762","+98.40m"],["\u6700\u9AD8\u70B9","100m"],["\u72B6\u6001","\u6982\u5FF5\u9884\u7559"]],legend:[["#d5c49a","\u9732\u53F0\u9884\u7559"],["#405f5f","\u8BBE\u5907\u4E0E\u5973\u513F\u5899"]],note:"\u7ED3\u6784\u8377\u8F7D\u3001\u9632\u6C34\u3001\u98CE\u73AF\u5883\u3001\u9632\u96F7\u53CA\u8BBE\u5907\u68C0\u4FEE\u987B\u4E13\u9879\u6DF1\u5316\u3002"}];ne.splice(ne.findIndex(b=>b.id==="ground")+1,0,{id:"store",group:"\u5730\u4E0B\u4E0E\u5230\u8FBE",cn:"1F 7-Eleven\u4FBF\u5229\u5E97",en:"7-ELEVEN CONVENIENCE STORE",sub:"120\u33A1\u539F\u5740\u6539\u9020 \xB7 \u5546\u54C1\u9648\u5217\u3001\u51B7\u67DC\u3001\u6536\u94F6\u4E0E\u70ED\u98DF\u5496\u5561\u3002",desc:"\u4FDD\u7559L\u5F62\u5E97\u94FA\u53CA\u72EC\u7ACB\u5357\u5165\u53E3\uFF1B\u91C7\u7528282\u4EF6\u8F7B\u91CF\u5546\u54C1\u5B9E\u4F8B\u300113\u7C7B\u5546\u54C1\u3001\u4E09\u7EC4\u73BB\u7483\u95E8\u51B7\u67DC\u3001\u53CC\u6536\u94F6\u548C\u70ED\u98DF\u5496\u5561\u53F0\u3002",stats:[["\u5E97\u94FA\u9762\u79EF","120\u33A1"],["\u5546\u54C1\u9648\u5217","282\u4EF6 / 13\u7C7B"],["\u51B7\u67DC","3\u7EC4 / 6\u95E8"]],legend:[["#15734e","\u5546\u54C1\u4E0E\u95E8\u5E97\u6807\u8BC6"],["#b9d8e1","\u996E\u6599\u51B7\u85CF"],["#e46e2d","\u987E\u5BA2\u9009\u8D2D\u6D41\u7EBF"]],note:"\u98DF\u54C1\u7ECF\u8425\u3001\u7535\u6C14\u6C34\u52A1\u3001\u51B7\u67DC\u6563\u70ED\u3001\u6D88\u9632\u4E0E\u65E0\u969C\u788D\u9700\u4E13\u4E1A\u590D\u6838\uFF1B\u54C1\u724C\u5E94\u7528\u9700\u6388\u6743\u3002",detail:"R5\u4E13\u9879\u67E5\u770B\u5668/\u6D77\u5E8F_R6.2_7Eleven\u4FBF\u5229\u5E97_\u79BB\u7EBF\u67E5\u770B\u5668.html"}),ne.splice(ne.findIndex(b=>b.id==="store")+1,0,{id:"cafe",group:"\u5730\u4E0B\u4E0E\u5230\u8FBE",cn:"1F Starbucks\u5496\u5561\u5385",en:"STARBUCKS CONCEPT CAFE",sub:"\u4E1C\u4FA7\u539F\u5740\u6539\u9020 \xB7 20\u5E2D \xB7 \u70B9\u5355\u3001\u5236\u4F5C\u3001\u53D6\u9910\u4E0E\u5458\u5DE5\u540E\u573A\u3002",desc:"\u4FDD\u7559\u72EC\u7ACB\u5357\u5165\u53E3\u3001\u4E1C\u4FA7\u91C7\u5149\u4E0E\u7EA6210\u33A1\u529F\u80FD\u9884\u7B97\uFF1B\u8BBE\u7F6E\u53CC\u5934\u5496\u5561\u673A\u3001\u53CC\u78E8\u8C46\u673A\u3001POS\u3001\u70D8\u7119\u98DF\u54C1\u5C55\u793A\u3001\u5496\u5561\u8C46\u5546\u54C1\u53CA\u50A8\u7269\u6E05\u6D01\u533A\u3002",stats:[["\u529F\u80FD\u9884\u7B97","\u7EA6210\u33A1"],["\u5802\u98DF\u5EA7\u4F4D","20\u5E2D"],["\u5458\u5DE5\u5DE5\u4F5C\u51C0\u8DDD","1.37m"]],legend:[["#176147","\u5496\u5561\u5427\u53F0\u4E0E\u54C1\u724C"],["#aa865c","\u5BA2\u5E2D\u4E0E\u5546\u54C1"],["#c99054","\u987E\u5BA2\u70B9\u5355\u6D41\u7EBF"]],note:"Starbucks\u5B57\u6837\u4E0E\u83DC\u5355\u4E3A\u6982\u5FF5\u5C55\u793A\u3002\u4F9B\u6392\u6C34\u3001\u7535\u529B\u3001\u98DF\u54C1\u536B\u751F\u3001\u6D88\u9632\u53CA\u65E0\u969C\u788D\u4ECD\u9700\u4E13\u9879\u786E\u8BA4\u3002",detail:"R5\u4E13\u9879\u67E5\u770B\u5668/\u6D77\u5E8F_R6.2_Starbucks\u5496\u5561\u5385_\u79BB\u7EBF\u67E5\u770B\u5668.html"}),ne.unshift(ne.splice(ne.findIndex(b=>b.id==="whole"),1)[0]);for(let b of ne)b.detail&&!b.id.startsWith("hotel")&&!b.detail.startsWith("R5\u4E13\u9879\u67E5\u770B\u5668/")&&(b.detail="R5\u4E13\u9879\u67E5\u770B\u5668/"+b.detail);ne.find(b=>b.id==="r5ground").stats=[["\u539F\u9996\u5C42","1024\u33A1"],["\u4FBF\u5229\u5E97","120\u33A1"],["\u5496\u5561\u5385","210\u33A1 / 20\u5E2D"]],ne.find(b=>b.id==="r5ground").desc="\u76F4\u63A5\u52A0\u8F7D\u5DF2\u4EA4\u4ED8R5\u9996\u5C42\uFF0C\u7528\u4E8E\u6539\u9020\u524D\u5BF9\u7167\u3002\u6CA1\u6709\u65B0\u589E\u697C\u68AF\u6216\u4F4E\u533A\u7535\u68AF\u3002";for(let b of["r6local","r6podium"]){let z=ne.find(fe=>fe.id===b);z.cn=b==="r6local"?"R6.1 \u4E00\u4E8C\u5C42\u8FDE\u63A5":"R6.1 \u6574\u4F53\u5546\u4E1A\u88D9\u697C",z.group="R6.1 \u6574\u4F53\u5546\u4E1A\u88D9\u697C",z.sub="\u4FDD\u7559R5\u4E0ER6\uFF1B\u65B0\u589E\u5F00\u653E\u8FDE\u5ECA\u53CA\u4E24\u5904\u6982\u5FF5\u652F\u627F\u5E73\u53F0\u3002",z.desc="\u4E00\u697C\u9910\u5385\u5165\u53E3\u63A5\u5F00\u653E\u5F0F2\u7C73\u8FDE\u5ECA\uFF1B\u4E8C\u697C\u82B1\u56ED\u4FDD\u75598\u9910\u5EA7\uFF0C\u5E76\u4EE5\u539F1.8\u7C73\u95E8\u6D1E\u8FDB\u5165\u6F9C\u5E2D\u9910\u5385\u3002\u4E24\u5904\u65B0\u589E\u5E73\u53F0\u63A5\u5854\u697C\u697C\u677F\u4F46\u4E0D\u5F00\u65B0\u95E8\u3002",z.note="\u65B0\u589E\u652F\u627F\u4E0EB1\u505C\u8F66\u7ED3\u6784\u3001\u82B1\u56ED\u8377\u8F7D\u3001\u9632\u6C34\u6392\u6C34\u53CA\u758F\u6563\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002"}ne.find(b=>b.id==="whole").cn="R6.2 \u6574\u680B\u5EFA\u7B51",ne.find(b=>b.id==="whole").sub="R6.1\u88D9\u697C\u4FDD\u7559\uFF1B4F\u5F00\u653E\u5065\u8EAB\u53CA7F/8F\u534E\u5357\u5206\u90E8\u5DF2\u5E76\u5165\u6574\u680B\u3002",ne.find(b=>b.id==="whole").desc="100\u7C73\u5854\u697C\uFF0C25\u5C42\u5730\u4E0A\u30012\u5C42\u5730\u4E0B\u3002\u4FDD\u7559R6.1\u88D9\u697C\u3001\u65E2\u6709\u4E3B\u8981\u697C\u5C42\uFF0C\u63A5\u51654F V2.1\u5F00\u653E\u5065\u8EAB\u4E0E7F/8F\u534E\u5357\u5206\u90E8\u3002",ne.find(b=>b.id==="ground").stats=[["\u4FDD\u7559 / \u65B0\u589E","1024 / 240\u33A1"],["\u4FBF\u5229\u5E97","120\u33A1\u4FDD\u7559"],["\u5496\u5561\u5385","20\u5E2D\u4FDD\u7559"]],ne.find(b=>b.id==="restaurant2").sub="\u5BA4\u518576\u5E2D\u4FDD\u7559\uFF1B\u5BA4\u59168\u5E2D\u4FDD\u7559\uFF0C\u82B1\u56ED\u589E\u52A0\u516C\u5171\u4F11\u606F\uFF0C\u771F\u5B9E\u8FDE\u6865\u95E8\u6D1E\u7EE7\u7EED\u4F7F\u7528\u3002",ne.find(b=>b.id==="ground").sub="\u539F1024\u33A1\u9996\u5C42\u4FDD\u7559\uFF1B\u897F\u4FA7240\u33A1\u9910\u5385\u5230\u8FBE\u7A7A\u95F4\u63A5\u5F00\u653E\u5F0F\u8FDE\u5ECA\u3002";for(let b of["r6local","r6podium"]){let z=ne.find(fe=>fe.id===b);z.cn=b==="r6local"?"R6.2 \u4E00\u4E8C\u5C42\u8FDE\u63A5":"R6.2 \u5546\u4E1A\u88D9\u697C",z.group="R6.2 \u9996\u5C42\u4E0E\u88D9\u697C",z.sub="\u9996\u5C42\u65B0\u589E\u9910\u5385\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u516C\u5171\u4F11\u606F\u53CA\u7075\u6D3B\u5C55\u793A\uFF1B\u539F\u6709\u697C\u68AF\u3001\u7535\u68AF\u9884\u7559\u4E0E\u4E8C\u697C\u82B1\u56ED\u4FDD\u7559\u3002",z.desc="\u897F\u4FA7240\u33A1\u88D9\u697C\u9996\u5C42\u6309\u771F\u5B9E\u4F4D\u7F6E\u8BBE\u7F6E\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u4F11\u606F\u548C\u5C55\u793A\uFF1B\u539F\u9910\u5385\u72EC\u7ACB\u5165\u53E3\u901A\u5F8032\u7EA7\u697C\u68AF\uFF0C\u4E8C\u697C\u82B1\u56ED\u4ECD\u67098\u4E2A\u5BA4\u5916\u9910\u5EA7\u3002"}let Ve=ne.find(b=>b.id==="whole");Ve.sub="R6.2\u9996\u5C42\u516C\u5171\u7A7A\u95F4\u30014F\u5F00\u653E\u5065\u8EAB\u30017F/8F\u534E\u5357\u5206\u90E8\u53CA21F\u201324F\u9759\u6F9C\u7CBE\u54C1\u9152\u5E97\u5747\u5DF2\u5E76\u5165\u6574\u680B\u3002",Ve.desc="21F\u300123F\u300124F\u5DF2\u5B9E\u9645\u5199\u5165GLB\uFF0C\u4FDD\u755922F\u3001\u53CC\u5E97\u548C\u5176\u4ED6\u697C\u5C42\u3002100\u7C73\u5854\u697C\uFF0C25\u5C42\u5730\u4E0A\u30012\u5C42\u5730\u4E0B\u3002\u63A5\u5165R6.2\u9996\u5C42\u5171\u4EAB\u793C\u5BBE\u53CA\u897F\u4FA7\u5546\u4E1A\u88D9\u697C\u516C\u5171\u7A7A\u95F4\uFF0C\u4FDD\u75594F V2.1\u5F00\u653E\u5065\u8EAB\u30017F/8F\u534E\u5357\u5206\u90E8\uFF0C\u4EE5\u53CA21F\u201324F\u9759\u6F9C\u7CBE\u54C1\u9152\u5E97\u4E0E25F\u6F6E\u5E8F\u9152\u5427\u3002";let Se=ne.find(b=>b.id==="ground");Se.cn="1F R6.2 \u5171\u4EAB\u9996\u5C42",Se.sub="\u5854\u697C\u4FA7\u8FB9\u793C\u5BBE + \u897F\u4FA7\u88D9\u697C\u9910\u5385\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u516C\u5171\u4F11\u606F\u548C\u5C55\u793A\u3002",Se.desc="\u5728\u539F1024\u33A1\u5854\u697C\u9996\u5C42\u548C240\u33A1\u897F\u4FA7\u88D9\u697C\u5185\u66F4\u65B0\u516C\u5171\u7A7A\u95F4\uFF1A\u4E2D\u592E\u65E7\u793C\u5BBE\u5C9B\u79FB\u9664\uFF0C\u793C\u5BBE\u53F0\u79FB\u81F3\u4E1C\u4FA7\uFF1B\u88D9\u697C\u4FDD\u7559\u539F\u697C\u68AF\u4E0E\u7535\u68AF\u6982\u5FF5\u9884\u7559\uFF0C\u589E\u52A0\u9910\u5385\u8FCE\u5BBE\u3001\u5019\u9910\u3001\u4F11\u606F\u548C\u5C55\u793A\u3002\u4FBF\u5229\u5E97\u3001\u5496\u5561\u5385\u3001\u95F8\u673A\u53CA\u4F1A\u5BA2\u5BA4\u4FDD\u7559\u3002",Se.stats=[["\u5854\u697C / \u88D9\u697C","1024 / 240\u33A1"],["\u4FBF\u5229\u5E97 / \u5496\u5561\u5385","120 / 210\u33A1"],["\u4E8C\u697C\u9910\u5385 / \u5BA4\u5916","76 / 8\u5E2D"]],Se.note="\u65B0\u589E\u67F1\u4F4D\u4E0EB1\u3001\u516C\u5171\u7535\u68AF\u3001\u82B1\u56ED\u8377\u8F7D\u53CA\u758F\u6563\u4ECD\u5F85\u4E13\u9879\u590D\u6838\u3002",Se.detail="R5\u4E13\u9879\u67E5\u770B\u5668/\u6D77\u5E8F_R6.2_\u9996\u5C42\u516C\u5171\u7A7A\u95F4_\u79BB\u7EBF\u67E5\u770B\u5668.html";let Q=(b,z,fe,Ie,Pe)=>({cn:b,en:z,at:new I(fe,Ie,Pe)}),Re=[[-7.5,-13],[-2.5,-13],[2.5,-13],[7.5,-13],[-7.5,13],[-2.5,13],[2.5,13],[7.5,13],[-13,.5],[-13,5.5],[13,.5],[13,5.5],[-13,-13],[13,-13],[13,13],[-13,13]].map((b,z)=>Q(String(2201+z)+(z===1?" \u65E0\u969C\u788D\u5BA2\u623F":z>=12?" \u8F6C\u89D2\u5957\u623F":" \u8C6A\u534E\u5BA2\u623F"),z===1?"ACCESSIBLE ROOM":z>=12?"CORNER SUITE":"DELUXE ROOM",b[0],2.65,b[1]));for(let b of window.OFFICE_PLANS)ne.push({id:"rental"+b.floor,group:"\u5DEE\u5F02\u5316\u529E\u516C\u697C\u5C42 / RENTAL",cn:b.floor+"F "+b.name,en:b.en,sub:b.theme+" \xB7 \u72EC\u7ACB\u5E73\u9762 \xB7 \u56FA\u5B9A\u5DE5\u4F4D"+b.counts.fixed,desc:b.layout,stats:[["\u56FA\u5B9A\u5DE5\u4F4D",b.counts.fixed+"\u5E2D"],["\u6BDB\u9762\u79EF","1024\u33A1"],["\u6807\u9AD8","+"+b.elevation.toFixed(2)+"m"]],legend:[["#819b8b","\u529E\u516C\u56E2\u961F"],["#a48d6b","\u4F1A\u8BAE\u4E0E\u914D\u5957"]],note:"\u6BCF\u5C42\u4FDD\u7559\u56DB\u5BA2\u68AF\u3001\u4E24\u697C\u68AF\u548C\u4E09\u7EC4WC\u6982\u5FF5\u6A21\u5757\uFF1B\u5B9E\u9645\u95E8\u6D1E\u3001\u6D88\u9632\u3001\u7535\u68AF\u3001\u7ED3\u6784\u53CA\u673A\u7535\u5F85\u4E13\u9879\u590D\u6838\u3002"});let _e={section:[Q("B2 \u5730\u4E0B\u5C42","BASEMENT B2",15,-7.9,0),Q("B1 \u5730\u4E0B\u5C42","BASEMENT B1",15,-4.3,0),Q("1F \u6DF7\u5408\u5230\u8FBE","MIXED ARRIVAL",15,.1,0),Q("2F \u6F9C\u5E2D\u9910\u5385","LANXI RESTAURANT",15,4.88,0),Q("3F \u5546\u52A1\u4F1A\u8BAE\u4E2D\u5FC3","BUSINESS CONFERENCE",15,8.78,0),Q("4F \u5546\u52A1\u5065\u5EB7\u4E2D\u5FC3","BUSINESS WELLNESS",15,12.68,0),Q("5F \u521B\u65B0\u5957\u623F","INNOVATION A/B/C",15,16.58,0),Q("6F \u521B\u65B0\u5957\u623F","INNOVATION D/E/F",15,20.48,0),Q("7F \u534E\u5357\u5206\u90E8","CLIENT + BUSINESS",15,24.38,0),Q("8F \u534E\u5357\u5206\u90E8","RESEARCH + MANAGEMENT",15,28.28,0),Q("12F \u529E\u516C\u6837\u677F","OFFICE SAMPLE",15,43.82,0),Q("21F \u9759\u6F9C\u5927\u5802\u4E0E\u65E9\u9910\u5385","STILLWAVE LOBBY & RESTAURANT",15,78.98,0),Q("22F \u7CBE\u54C1\u9152\u5E97","STILLWAVE HOTEL",15,82.88,0),Q("23F \u9759\u6F9C\u5957\u623F (\u5B89\u7F26)","STILLWAVE SUITES (AMAN)",15,86.78,0),Q("24F \u9759\u6F9C\u9AD8\u7A7A\u4F11\u95F2","STILLWAVE SKY LOUNGE",15,90.68,0),Q("25F \u6F6E\u5E8F\u9152\u5427","TIDE 100 BAR",15,94.58,0),Q("\u5C4B\u9762","ROOF +98.40m",15,98.48,0)],ground:[Q("\u5171\u4EAB\u793C\u5BBE","SHARED CONCIERGE",0,2.8,12.5),Q("\u5496\u5561\u5385","CAFE / 20 SEATS",12,2.8,8),Q("\u5171\u4EAB\u4F1A\u5BA2\u5BA4","SHARED MEETING",-12.8,2.8,-1),Q("7-Eleven\u6982\u5FF5\u4FBF\u5229\u5E97","CONVENIENCE STORE / 120\u33A1",-11.2,2.8,10.8),Q("\u6838\u5FC3\u7B52","CORE",0,2.8,0),Q("\u536B\u751F\u95F4","WCs",-5.5,2.8,-13),Q("\u540E\u52E4\u7F13\u51B2","SERVICE BUFFER",6.4,2.8,-12)],office:[Q("\u5F00\u653E\u529E\u516C\u533A","OPEN OFFICE",0,3.5,-12),Q("\u5F00\u653E\u529E\u516C\u533A","OPEN OFFICE",12,3.5,0),Q("\u5F00\u653E\u529E\u516C\u533A","OPEN OFFICE",0,3.5,12),Q("\u72EC\u7ACB\u529E\u516C\u5BA4A","PRIVATE OFFICE A",-13,3.5,-7),Q("\u72EC\u7ACB\u529E\u516C\u5BA4B","PRIVATE OFFICE B",-13,3.5,0),Q("\u72EC\u7ACB\u529E\u516C\u5BA4C","PRIVATE OFFICE C",-13,3.5,7),Q("\u6838\u5FC3\u7B52","CORE",0,3.5,0)],hotel21:[Q("\u8FCE\u5BBE\u63A5\u5F85\u53F0 (\u5C45\u4E2D)","RECEPTION DESK (CENTERED)",0,2.6,12),Q("\u9759\u6F9C\u54C1\u724C\u666F\u5899","STILLWAVE BRAND WALL",0,2.6,14.8),Q("\u6F9C\u6668\u5168\u666F\u65E9\u9910\u5385","LAN CHEN RESTAURANT",3.5,2.6,-13),Q("\u51B7\u70ED\u81EA\u52A9\u9910\u53F0\u5C9B","BUFFET & LIVE STATIONS",-2,2.6,-13),Q("\u65E9\u9910\u5385\u5907\u9910\u95F4","BOH PANTRY",-12,2.6,-13),Q("\u9AD8\u7A7A\u89C2\u666F\u4F11\u606F\u5385","SKY VISTA LOUNGE",12.5,2.6,0),Q("\u6838\u5FC3\u7B52 / \u4E13\u68AF","CORE & HOTEL LIFTS",0,2.6,0),Q("\u884C\u674E\u793C\u5BBE\u7BA1\u7406","LUGGAGE & CONCIERGE",-13,2.6,5),Q("\u5BA2\u7528\u6D17\u624B\u95F4","RESTROOMS",-13,2.6,-5)],hotel:[...Re,Q("\u6838\u5FC3\u7B52 / \u6307\u5B9A\u7535\u68AF","CORE / LIFT ACCESS",0,2.7,0),Q("\u7A7A\u4E2D\u5BA2\u5385","SKY LIVING",13,2.6,-5),Q("\u73AF\u5F62\u8D70\u5ECA","RING CORRIDOR",0,2.6,9)],hotel23:[Q("2301 \u897F\u5317\u8F6C\u89D2\u6D77\u666F\u5957\u623F (\u5B89\u7F26)","2301 NW CORNER OCEAN SUITE",-10.5,2.6,-13),Q("2302 \u5317\u5411\u5168\u666F\u5C0A\u8D35\u5957\u623F (\u5B89\u7F26)","2302 NORTH PREMIER SUITE",0,2.6,-13),Q("2303 \u4E1C\u5317\u8F6C\u89D2\u6D77\u666F\u5957\u623F (\u5B89\u7F26)","2303 NE CORNER OCEAN SUITE",10.5,2.6,-13),Q("2304 \u4E1C\u5411\u6668\u66E6\u9AD8\u7EA7\u5957\u623F (\u5B89\u7F26)","2304 EAST PREMIER SUITE",13,2.6,3),Q("2305 \u4E1C\u5357\u8F6C\u89D2\u5168\u666F\u5957\u623F (\u5B89\u7F26)","2305 SE CORNER OCEAN SUITE",10.5,2.6,13),Q("2306 \u5357\u5411\u6D77\u5929\u5C0A\u8D35\u5957\u623F (\u5B89\u7F26)","2306 SOUTH PREMIER SUITE",0,2.6,13),Q("2307 \u897F\u5357\u8F6C\u89D2\u65E5\u843D\u5957\u623F (\u5B89\u7F26)","2307 SW CORNER OCEAN SUITE",-10.5,2.6,13),Q("2308 \u897F\u5411\u4F59\u6656\u9AD8\u7EA7\u5957\u623F (\u5B89\u7F26)","2308 WEST PREMIER SUITE",-13,2.6,3),Q("\u5957\u623F\u7BA1\u5BB6\u6C99\u9F99","SUITE BUTLER & VIP SALON",13,2.6,-5),Q("\u5BA2\u623F\u670D\u52A1\u5E03\u8349\u95F4","SUITE LINEN & BOH",-13,2.6,-5),Q("\u6838\u5FC3\u7B52","CORE",0,2.6,0)],hotel24:[Q("\u5317\u5411\u5168\u666F\u4F11\u606F\u5385","SKY PANORAMA LOUNGE",0,2.6,-13),Q("\u665A\u971E\u9E21\u5C3E\u9152\u9AD8\u5427","SUNSET COCKTAIL BAR",12.5,2.6,-12),Q("\u6D77\u5C9B\u827A\u672F\u8336\u5427","ISLAND TEA BAR",12.5,2.6,0),Q("\u9759\u6F9C\u56FE\u4E66\u9986","QUIET LIBRARY SANCTUARY",0,2.6,13),Q("\u7075\u6D3B\u827A\u672F\u6C99\u9F99","FLEXIBLE ART SALON",11,2.6,12),Q("25F\u58F0\u5B66\u7F13\u51B2\u4ED3","25F ACOUSTIC BUFFER",-13,2.6,0),Q("\u6838\u5FC3\u7B52 / \u4E13\u68AF","CORE & LIFTS",0,2.6,0)],bar:[Q("\u6838\u5FC3\u7B52","CORE / LIFT ACCESS",0,2.75,0),Q("\u97F3\u4E50\u533A","MUSIC / ACOUSTIC LOBBY",-13,2.75,0),Q("\u5168\u666F\u9152\u5ECA / 28\u5E2D","PANORAMA / 28 SEATS",0,2.75,-12.5),Q("\u4E3B\u5427\u53F0\u53CA\u9910\u9152 / 24\u5E2D","MAIN BAR / 24 SEATS",13,2.75,0),Q("\u79C1\u4EAB\u6C99\u9F99 / 12\u5E2D","PRIVATE SALON / 12",-8,2.75,13),Q("\u8FCE\u5BBE\u9884\u7EA6","WELCOME / BOOKING",2,2.55,13),Q("\u540E\u53A8\u9152\u5E93\u6D17\u6D88","PREP / WINE / WASH",10,2.75,13)]};for(let[b,z]of[["b1","B1"],["b2","B2"]]){let fe=ne.find(Pe=>Pe.id===b);fe.sub="V2\u4F18\u5316\uFF1A58\u4F4D / 2\u65E0\u969C\u788D\u4F4D / 6\u5145\u7535\u9884\u7559\u4F4D\uFF1B\u539F\u697C\u677F\u3001\u67F1\u7F51\u53CA\u5761\u9053\u4FDD\u7559\u3002",fe.desc="\u5317\u4FA7\u539F\u65E0\u969C\u788D\u4F4D\u4FDD\u7559\uFF1B\u5357\u4FA71\u666E\u901A\u8F66\u4F4D\u6539\u4E3A\u4E0A\u4E0B\u5BA2\u533A\uFF0C\u5B8C\u5584\u5357\u5317\u4EBA\u884C\u8FC7\u8857\u4E0E\u7535\u68AF\u63A5\u53E3\u3002\u4E24\u7C7B\u6982\u5FF5\u8F66\u578B\u5B8C\u6210\u5012\u8F66\u5165\u4F4D\u53CA\u73AF\u9053\u62BD\u6837\u68C0\u67E5\u3002",fe.stats=[["\u5B9E\u9645\u6392\u5E03","58\u4F4D"],["\u4E24\u5C42\u5408\u8BA1","116\u4F4D"],["\u6807\u9AD8",z==="B1"?"\u22124.20m":"\u22127.80m"]],fe.note="\u88D9\u697C10\u5904\u6982\u5FF5\u652F\u627F\u53CA\u516C\u5171\u7535\u68AF\u5E95\u5751\u4ECD\u4E0E\u5730\u4E0B\u5BA4\u5B58\u5728\u672A\u51B3\u6295\u5F71\uFF1B\u9632\u6D2A\u3001\u7ED3\u6784\u3001\u6D88\u9632\u3001\u673A\u7535\u3001\u5761\u9053\u51C0\u9AD8\u53CA\u65E0\u969C\u788D\u5F85\u4E13\u4E1A\u590D\u6838\u3002",fe.detail="\u6D77\u5E8F_B1B2\u505C\u8F66\u573A_\u4E13\u9879\u79BB\u7EBF\u67E5\u770B\u5668.html#"+b;let Ie=z==="B1"?-4.2:-7.8;_e[b]=[Q("\u5317\u4FA7\u65E0\u969C\u788D\u4E0E\u8FC7\u8857","NORTH ACCESS / YIELD",1.35,Ie+1,-26.8),Q("\u5357\u4FA7\u65E0\u969C\u788D\u4E0E\u8FC7\u8857","SOUTH ACCESS / YIELD",1.35,Ie+1,26.8),Q("\u539F\u6838\u5FC3\u7B52\u4E0E\u7535\u68AF\u63A5\u53E3","RETAINED CORE / LIFT ACCESS",0,Ie+2,0),Q("R12\u53CC\u5411\u5761\u9053","B1 \u2194 B2 RAMP",-37,Ie+1,z==="B1"?18:-18)]}ne.find(b=>b.id==="whole").sub="\u6700\u65B0\u4E3B\u4F53\uFF1A16F FutureAI Company \u6574\u5C42\u79D1\u6280\u529E\u516C\uFF1B\u4FDD\u7559\u505C\u8F66\u3001\u53CC\u5E97\u3001\u5065\u8EAB\u4E0E\u9152\u5E97\u3002",_e.restaurant2=window.RESTAURANT_PLAN.labels.map(b=>Q(b.cn,b.en,b.at[0],b.at[1]+4.8,b.at[2]));let yt=window.R6_PLAN.labels.map(b=>Q(b.cn,b.en,...b.at));_e.r6local=yt,_e.r6podium=yt,_e.r5ground=_e.ground.slice(),_e.ground.push(yt[0]),_e.restaurant2.push(...yt.filter(b=>b.at.y>=4.8&&b.at.x<-16)),_e.ground[0]=Q("\u5171\u4EAB\u793C\u5BBE","SHARED CONCIERGE",6.75,2.5,12.1),_e.ground.push(Q("\u6F6E\u6C50\u4E4B\u73AF","TIDAL LOOP",5.6,2.65,8.85));let pt=[Q("\u6F9C\u5E2D\u8FCE\u5BBE","LANXI WELCOME",-24.5,2.2,4.9),Q("\u5019\u9910\u7B49\u5019","WAITING",-20.7,2.6,.3),Q("\u516C\u5171\u4F11\u606F","PUBLIC LOUNGE",-27,2.6,-5.5),Q("\u7075\u6D3B\u5C55\u793A","FLEX DISPLAY",-22.5,2.6,-8.6)];_e.ground.push(...pt),_e.r6local.push(...pt),_e.r6podium.push(...pt),j(m,"restaurant2",window.RESTAURANT_PLAN.lighting.map(b=>b.slice(0,3)),"#ffe1b0",10,9),_e.conference3=window.CONFERENCE_PLAN.labels.map(b=>Q(b.cn,b.en,b.at[0],b.at[1]+8.7,b.at[2])),j(v,"conference3",window.CONFERENCE_PLAN.lighting.map(b=>b.slice(0,3)),"#ffe1b0",10,9),_e.wellness4=window.WELLNESS_PLAN.labels.map(b=>Q(b.cn,b.en,b.at[0],b.at[1]+12.6,b.at[2])),_e.client7=window.CLIENT7_PLAN.labels.map(b=>Q(b.cn,b.en,b.at[0],b.at[1]+24.3,b.at[2])),_e.research8=window.RESEARCH8_PLAN.labels.map(b=>Q(b.cn,b.en,b.at[0],b.at[1]+28.2,b.at[2]));for(let b of[5,6])_e["innovation"+b]=window.INNOVATION_PLAN.labels.map(z=>{let fe=z.cn,Ie=z.en;return b===6&&(fe=fe.replace(/5F/g,"6F").replace(/套房 A/,"\u5957\u623F D").replace(/套房 B/,"\u5957\u623F E").replace(/套房 C/,"\u5957\u623F F"),Ie=Ie.replace(/05F/g,"06F").replace(/SUITE A/,"SUITE D").replace(/SUITE B/,"SUITE E").replace(/SUITE C/,"SUITE F")),Q(fe,Ie,z.at[0],z.at[1]+(b===5?16.5:20.4),z.at[2])});j(U,"wellness4",window.WELLNESS_PLAN.lighting.filter((b,z)=>z%2===0).map(b=>[b[0],b[1],b[2]]),"#ffe7c2",10,9),j(Y,"client7",window.CLIENT7_PLAN.lighting.filter((b,z)=>z%3===0).map(b=>b.slice(0,3)),"#ffe7c2",9,8),j(Z,"research8",window.RESEARCH8_PLAN.lighting.filter((b,z)=>z%3===0).map(b=>b.slice(0,3)),"#ffe7c2",9,8);for(let[b,z]of[[G,5],[de,6]])j(b,"innovation"+z,window.INNOVATION_PLAN.lighting.filter((fe,Ie)=>Ie%3===0).map(fe=>[fe[0],fe[1],fe[2]]),"#ffe9c8",9,8);let A=new Sa({antialias:!0,preserveDrawingBuffer:!window.R829_DATA});A.setPixelRatio(Math.min(devicePixelRatio,1.5)),A.toneMapping=Do,A.shadowMap.enabled=!0,A.localClippingEnabled=!0,e.prepend(A.domElement);for(let b of window.OFFICE_PLANS)_e["rental"+b.floor]=b.labels.map(z=>({cn:z.cn,en:z.en,at:new I(z.at[0],z.at[1]+b.elevation,z.at[2])}));let y=new sr,F=new Rt(40,1,.1,700),W=new Ca(F,A.domElement);W.enableDamping=!0,W.maxPolarAngle=Math.PI/2-.015,W.minDistance=4,W.maxDistance=400,y.background=new ke("#e9ede7"),y.add(new _r("#fff8e8","#6f8781",2.2));let te=new Bi("#fff0d2",2.4);te.position.set(35,70,40),y.add(te);let q=new bt(new Ui(550,550),new xn({color:"#d8dfd7",roughness:1}));q.rotation.x=-Math.PI/2,q.position.y=-9.05,y.add(q);for(let b of new Set(Object.values(R)))y.add(b);let k={view:"whole",labels:!0,glass:!0,ceiling:!1,lighting:!0,chandeliers:!1,rotate:!1,paused:!1,walls:!0,furniture:!0,toilets:!0,core:!0,mep:!1,routes:!1,clearances:!1,risk:!1,permissions:!1,night:!1,equipment:!0,combined:!1,restaurantDoors:!1,conferenceLayout:"classroom",conferenceSplit:!1,conferenceDoors:!1,coordination:!1},ce=document.createElement("label");ce.className="check",ce.innerHTML='\u8BBE\u5907\u64CD\u4F5C\u8303\u56F4<input id="innovation-clearances" type="checkbox">',s("#innovationControls").insertBefore(ce,s("#innovation-night").parentElement),_e.store=[Q("7-Eleven \u4FBF\u5229\u5E97","CONVENIENCE STORE",-12,3.55,15.7),Q("\u5546\u54C1\u8D27\u67B6","MERCHANDISE",-11.2,2.25,8.8),Q("\u996E\u6599\u51B7\u85CF","CHILLED DRINKS",-12.4,2.45,4.9),Q("\u6536\u94F6\u4E0E\u70ED\u98DF","CHECKOUT + READY FOOD",-7,2.25,12.5)],_e.cafe=[Q("Starbucks\u6982\u5FF5\u5496\u5561\u5385","STARBUCKS CAFE",11.6,3.7,15.7),Q("\u70B9\u5355\u4E0E\u5236\u4F5C","ORDER + MAKE",11.5,2.3,9.4),Q("\u996E\u54C1\u53D6\u9910","PICKUP",14.2,2.3,9.4),Q("20\u5E2D\u5802\u98DF","20 SEATS",12.3,1.6,1.5),Q("\u5458\u5DE5\u540E\u573A","BACK OF HOUSE",12.5,2,-12)];let Te=document.createElement("div");Te.id="restaurantExtras",Te.hidden=!0,Te.innerHTML='<label class="check">\u53A8\u623F\u53CA\u670D\u52A1\u8BBE\u5907<input id="restaurant-equipment" type="checkbox" checked></label><div class="actions"><button id="restaurant-merge">\u5408\u5E76\u6F9C\u4E91\u4E0E\u6F9C\u6E7E \xB7 16\u5E2D</button><button id="restaurant-doors">\u5F00\u542F\u9910\u5385\u623F\u95E8</button></div>',s("#innovationControls").after(Te),s("#restaurant-equipment").onchange=b=>{k.equipment=b.target.checked,Xe()},s("#restaurant-merge").onclick=()=>{k.combined=!k.combined,s("#restaurant-merge").textContent=k.combined?"\u6062\u590D\u72EC\u7ACB\u5305\u623F \xB7 \u54048\u5E2D":"\u5408\u5E76\u6F9C\u4E91\u4E0E\u6F9C\u6E7E \xB7 16\u5E2D",document.body.dataset.restaurantCombined=String(k.combined),Xe()},s("#restaurant-doors").onclick=()=>{k.restaurantDoors=!k.restaurantDoors,m.traverse(b=>{b.userData.door&&(b.rotation.y=k.restaurantDoors?b.userData.door.open:b.userData.door.closed)}),s("#restaurant-doors").textContent=k.restaurantDoors?"\u5173\u95ED\u9910\u5385\u623F\u95E8":"\u5F00\u542F\u9910\u5385\u623F\u95E8",document.body.dataset.restaurantDoors=String(k.restaurantDoors)};let we=document.createElement("div");we.id="conferenceExtras",we.hidden=!0,we.innerHTML='<label class="check">\u5F71\u97F3\u53CA\u5907\u9910\u8BBE\u5907<input id="conference-equipment" type="checkbox" checked></label><label class="check">4F\u58F0\u632F\u534F\u8C03\u6295\u5F71<input id="conference-coordination" type="checkbox"></label><div class="actions"><button data-conference-layout="classroom">\u8BFE\u684C\u5F0F \xB7 48\u5E2D</button><button data-conference-layout="theatre">\u5267\u9662\u5F0F \xB7 64\u5E2D</button><button data-conference-layout="workshop">\u7814\u8BA8\u5F0F \xB7 36\u5E2D</button><button id="conference-split">\u5207\u6362\u4E3AA/B\u5206\u5385</button><button id="conference-doors">\u5F00\u542F\u4F1A\u8BAE\u5BA4\u623F\u95E8</button></div>',s("#restaurantExtras").after(we),s("#conference-equipment").onchange=b=>{k.equipment=b.target.checked,Xe()},s("#conference-coordination").onchange=b=>{k.coordination=b.target.checked,Xe()},document.querySelectorAll("[data-conference-layout]").forEach(b=>b.onclick=()=>{k.conferenceLayout=b.dataset.conferenceLayout,document.querySelectorAll("[data-conference-layout]").forEach(z=>z.classList.toggle("primary",z===b)),document.body.dataset.conferenceLayout=k.conferenceLayout,Xe()}),s("#conference-split").onclick=()=>{k.conferenceSplit=!k.conferenceSplit,s("#conference-split").textContent=k.conferenceSplit?"\u6062\u590D\u5B8C\u6574\u4E3B\u5385":"\u5207\u6362\u4E3AA/B\u5206\u5385",document.body.dataset.conferenceSplit=String(k.conferenceSplit),Xe()},s("#conference-doors").onclick=()=>{k.conferenceDoors=!k.conferenceDoors,v.traverse(b=>{b.userData.door&&(b.rotation.y=k.conferenceDoors?b.userData.door.open:b.userData.door.closed)}),s("#conference-doors").textContent=k.conferenceDoors?"\u5173\u95ED\u4F1A\u8BAE\u5BA4\u623F\u95E8":"\u5F00\u542F\u4F1A\u8BAE\u5BA4\u623F\u95E8",document.body.dataset.conferenceDoors=String(k.conferenceDoors)};function re(){let b="";for(let z of ne){if(z.group!==b){b=z.group;let Ie=document.createElement("h3");Ie.textContent=b,s("#nav").append(Ie)}let fe=document.createElement("button");fe.dataset.view=z.id,fe.innerHTML=`<span>${z.cn}<small><br>${z.en}</small></span><b>\u203A</b>`,fe.onclick=()=>ve(z.id),s("#nav").append(fe)}}function ye(b){return b.updateMatrixWorld(!0),new It().setFromObject(b)}function Fe(b="persp"){let z=ne.find(St=>St.id===k.view),fe=R[k.view],Ie=ye(fe),Pe=Ie.getCenter(new I),tt=Ie.getSize(new I);if(k.view==="floorcut"){let St=_t.constant;Pe.set(0,(Math.max(St,0)-8)/2,0),tt.set(68,St+9,68),b==="top"&&St>0&&(Pe.set(0,St,0),tt.set(40,4,40))}["b1","b2"].includes(k.view)&&(Pe.set(0,k.view==="b1"?-4.2:-7.8,4),tt.set(84,10,96)),k.view==="roof"&&(Pe.set(0,98.4,0),tt.set(34,5,34)),W.target.copy(Pe);let st=Math.max(tt.x,tt.z,tt.y*.72,8)/(2*Math.tan(ai.degToRad(F.fov/2)))*1.23;(!["whole","section","floorcut"].includes(k.view)||k.view==="floorcut"&&b==="top")&&(st*=Math.max(1,1/F.aspect)),k.view==="section"&&b==="persp"?F.position.set(68,48,118):b==="top"?F.position.set(Pe.x,Pe.y+st*1.35,Pe.z+.01):b==="north"?F.position.set(Pe.x,Pe.y+tt.y*.18,Pe.z-st):b==="south"?F.position.set(Pe.x,Pe.y+tt.y*.18,Pe.z+st):F.position.set(Pe.x+st*.72,Pe.y+st*.48,Pe.z+st*.85),F.near=Math.max(.05,st/2e3),F.far=Math.max(700,st*8),F.updateProjectionMatrix(),W.update()}/*R829_VISIBLE_LAYER_SCOPE*/function $r829Scope(m){return window.R829_DATA&&m[k.view]?{[k.view]:m[k.view]}:m;}function Ce(){for(let b of Object.values($r829Scope(R)))b.traverse(z=>{z.isMesh&&(z.userData.facadeGlass||z.userData.haixuExteriorGlazing)&&(z.visible=k.glass)})}function pe(skip){if(!skip)Xe();for(let b of[l,h,c,d,f,u,C,w].filter(g=>!window.R829_DATA||g.visible))b.traverse(z=>{z.userData.ceiling&&(z.visible=k.ceiling)});Pr($r829Scope(R),k)}function qe(skip){if(!skip)Xe();for(let b of Object.values(K))b.visible=k.lighting;for(let b of[l,h,c,d,f,u,C,w].filter(g=>!window.R829_DATA||g.visible))b.traverse(z=>{z.userData.lightingEmitter&&z.material?.emissive&&(z.material.emissiveIntensity=k.lighting?z.material.userData.onEmissiveIntensity||2.8:0)});Pr($r829Scope(R),k)}function D(){for(let b of Object.values($r829Scope(R)))b.traverse(z=>{z.isMesh&&(z.userData.isChandelier||z.parent&&z.parent.userData.isChandelier||/chandelier|pendant|lantern|枝状|吊灯|落差吊灯/i.test(z.name))&&(z.visible=k.chandeliers)})}function oe(){let b=k.view.startsWith("innovation")||k.view.startsWith("rental")||["wellness4","restaurant2","conference3","client7","research8"].includes(k.view);for(let z of Object.values($r829Scope(R)))z.traverse(fe=>{if(!fe.isMesh)return;let Ie=[],Pe=!1,tt=!1,Xt=!1,st=null,St=!1,Ot=!1;for(let ft=fe;ft;ft=ft.parent)ft.userData.category&&Ie.push(ft.userData.category),ft.userData.officeFitout&&(Pe=!0),ft.userData.operable&&(tt=!0),ft.userData.parkedPartition&&(Xt=!0),ft.userData.layout&&(st=ft.userData.layout),ft.userData.splitOnly&&(St=!0),ft.userData.unifiedOnly&&(Ot=!0),["02F_Lanxi_Restaurant","03F_Business_Conference_Center","HAIXU_4F_FITNESS_CLUB_V2_1_OPEN_PLAN","05F_Innovation_Suites","06F_Instance","07F_Client_Business","08F_Research_Management"].includes(ft.name)&&(Pe=!0);Pe&&(fe.visible=(!tt||!(k.view==="restaurant2"&&k.combined))&&(!Xt||k.view==="restaurant2"&&k.combined)&&(!st||k.view!=="conference3"||st===k.conferenceLayout)&&(!St||k.view!=="conference3"||k.conferenceSplit)&&(!Ot||k.view!=="conference3"||!k.conferenceSplit)&&Ie.every(ft=>ft==="coordination"?b&&k.coordination:ft==="glass"?k.walls:ft==="ceiling"?b?k.ceiling:!0:ft==="routes"?b&&k.routes:ft==="clearances"?b&&k.clearances:ft==="signage"?k.labels:!b||k[ft]!==!1))});te.intensity=k.night?.3:2.4,y.background.set(k.night?"#233534":"#e9ede7");for(let z of y.children)z.isHemisphereLight&&(z.intensity=k.night?.65:2.2)}let he=[{name:"B2",y:-7.8,h:3.6},{name:"B1",y:-4.2,h:4.2},...Array.from({length:25},(b,z)=>({name:z+1+"F",y:z===0?0:4.8+(z-1)*3.9,h:z===0?4.8:3.9})),{name:"\u5C4B\u9762 / ROOF",y:98.4,h:1.6}];for(let[b,z]of he.entries()){let fe=document.createElement("option");fe.value=b,fe.textContent=z.name+" / "+(z.y>=0?"+":"")+z.y.toFixed(2)+"m",s("#cutFloor").append(fe)}s("#cutFloor").value="6";function be(b=!1){let z=he[Number(s("#cutFloor").value)],fe=Math.min(Number(s("#cutHeight").value),z.h-.02);_t.constant=z.y+fe,s("#cutReadout").textContent=z.name+" \xB7 \u697C\u9762 "+z.y.toFixed(2)+"m \xB7 \u5256\u5207 "+_t.constant.toFixed(2)+"m",k.view==="floorcut"&&(s("#subtitle").textContent=s("#cutReadout").textContent,ee("floorcut"),b&&Fe()),document.body.dataset.cutFloor=z.name,document.body.dataset.cutElevation=_t.constant.toFixed(2)}s("#cutFloor").onchange=()=>be(!0),s("#cutHeight").oninput=()=>be(!1),s("#cutPrev").onclick=()=>{s("#cutFloor").value=String(Math.max(0,Number(s("#cutFloor").value)-1)),be(!0)},s("#cutNext").onclick=()=>{s("#cutFloor").value=String(Math.min(he.length-1,Number(s("#cutFloor").value)+1)),be(!0)};let ie=[];function ee(b){s("#roomLabels").replaceChildren(),ie=(_e[b]||[]).map(z=>{let fe=document.createElement("div");return fe.className="room-label",fe.innerHTML=`${z.cn}<small>${z.en}</small>`,s("#roomLabels").append(fe),{e:fe,at:z.at}}),s("#roomLabels").hidden=!k.labels}function ve(b){k.view=b,window.PUBLIC_WC?.resetCamera(),Ge.hidden=!["hotel21","hotel23","hotel24"].includes(b);for(let[Pe,tt]of Object.entries(R))tt.visible=Pe===b;s("#floorCutControls").hidden=b!=="floorcut";let z=ne.find(Pe=>Pe.id===b);s("#title").textContent=z.cn,s("#subtitle").textContent=z.sub,s("#infoTitle").textContent=z.cn+" / "+z.en,s("#description").textContent=z.desc,s("#stats").innerHTML=z.stats.map(([Pe,tt])=>`<div class="stat"><span>${Pe}</span><b>${tt}</b></div>`).join(""),s("#legend").innerHTML=z.legend.map(([Pe,tt])=>`<span><i style="background:${Pe}"></i>${tt}</span>`).join(""),s("#note").textContent=z.note;let fe=s("#detail");fe.hidden=!z.detail,s("#detailTitle").hidden=!z.detail,z.detail&&(fe.href=z.detail,fe.target="_blank",fe.rel="noopener noreferrer");let Ie=b.startsWith("rental")||["ground","store","cafe","office","hotel21","hotel","hotel23","hotel24","bar","restaurant2","conference3","wellness4","innovation5","innovation6","client7","research8"].includes(b);s("#innovationControls").hidden=!(["hotel21","hotel","bar","hotel23","hotel24","wellness4","restaurant2","conference3","client7","research8"].includes(b)||b.startsWith("innovation")||b.startsWith("rental")),s("#restaurantExtras").hidden=b!=="restaurant2",s("#conferenceExtras").hidden=b!=="conference3",q.position.y=b.startsWith("rental")?window.OFFICE_PLANS.find(Pe=>Pe.floor===Number(b.slice(6))).elevation-.3:b==="restaurant2"?4.5:b==="conference3"?8.4:b==="wellness4"?12.3:b==="innovation5"?16.2:b==="innovation6"?20.1:b==="client7"?24:b==="research8"?27.9:-9.05,s("#ceilingRow").hidden=!Ie,s("#lightingRow").hidden=!Ie,document.querySelectorAll("#nav button").forEach(Pe=>Pe.classList.toggle("active",Pe.dataset.view===b)),window.R829_DATA?(Xe(),pe(!0),qe(!0),D()):(Ce(),pe(),qe(),D()),ee(b),b==="floorcut"&&be(!1),Fe(k.view==="roof"?"top":"persp"),document.body.dataset.view=b,document.body.dataset.ceiling=String(k.ceiling),document.body.dataset.lighting=String(k.lighting),document.body.dataset.roomLabels=String((_e[b]||[]).length),window.R6?.onSelect(b),window.PARKING?.onSelect(b),window.RENTAL_OFFICES?.onSelect(b),window.PUBLIC_WC?.onSelect(b),window.HOSPITALITY?.onSelect(b),window.GROUND_A?.onSelect(b),window.CORE_UPGRADE?.onSelect(b),window.LIFT611?.onSelect(b)}let Ge=document.createElement("div");Ge.hidden=!0,Ge.innerHTML='<p>\u9152\u5E97\u5BA1\u4FEE\u56FE\u5C42 / HOTEL REPAIR</p><button id="hotel-door-toggle">\u5F00\u542F\u9152\u5E97\u623F\u95E8</button><p>\u79FB\u95E8\u4EC5\u6F14\u793A\uFF1B\u4E94\u91D1\u3001\u5899\u888B\u53CA\u7EF4\u4FEE\u7A7A\u95F4\u5F85\u590D\u6838\u3002</p>',s("#innovationControls").append(Ge),s("#hotel-door-toggle").onclick=()=>{k.hotelDoors=!k.hotelDoors,Ed([h,d,f,r,le,Ze],k.hotelDoors),s("#hotel-door-toggle").textContent=k.hotelDoors?"\u5173\u95ED\u9152\u5E97\u623F\u95E8":"\u5F00\u542F\u9152\u5E97\u623F\u95E8"};function at(){Td([h,d,f,r,le,Ze].filter(g=>!window.R829_DATA||g.visible),k)}function Xe(){oe(),at(),lc(Object.values($r829Scope(R)),k),Ce(),pd($r829Scope(R),k),gd($r829Scope(R),k),Pr($r829Scope(R),k)}for(let[b,z]of[["hotel21",21],["hotel23",23],["hotel24",24]]){let fe=ne.find(Ie=>Ie.id===b);fe.detail="../\u6D77\u5E8F_R6_2_B1B2\u505C\u8F66\u573A\u4F18\u5316_\u51FA\u5165\u53E3\u6536\u8D39_V2_1/\u6D77\u5E8F_\u9152\u5E9721F\u81F324F_\u5BA1\u4FEE\u67E5\u770B\u5668.html#f"+z,fe.sub=z===21?"\u4FEE\u590D\u95E8\u6D1E\u3001\u67F1\u8FB9\u5BB6\u5177\u4E0E\u65E9\u9910\u52A8\u7EBF\uFF1B\u5B9E\u964532\u5E2D\u3002":z===23?"8\u95F4\u5957\u623F\uFF1BL\u5F62\u8F6C\u89D2\u8FB9\u754C\u3001\u72EC\u7ACB\u536B\u6D74\u53CA\u8FDE\u7EED\u5367\u5BA4\u8DEF\u7EBF\u3002":"\u4FEE\u590D\u58F0\u5B66\u4ED3\u5165\u53E3\u53CA\u67F1\u8FB9\u67DC\u4F53\uFF1B\u58F0\u5B66\u6027\u80FD\u5F85\u8BA1\u7B97\u3002",fe.note="\u7ED3\u6784\u3001\u6D88\u9632\u3001\u58F0\u5B66\u3001\u673A\u7535\u3001\u65E0\u969C\u788D\u4E0E\u670D\u52A1\u7535\u68AF\u5F85\u4E13\u9879\u590D\u6838\uFF1B21F/24F\u5BA2\u7528\u536B\u751F\u95F4\u843D\u4F4D\u5F85\u786E\u8BA4\u3002"}ne.find(b=>b.id==="hotel21").stats=[["\u65E9\u9910\u5B9E\u9645\u6392\u5E03","32\u5E2D"],["\u6807\u9AD8","+78.90m"],["\u8FB9\u754C\u9762\u79EF","1024\u33A1"]],ne.find(b=>b.id==="hotel21").desc="\u4FDD\u7559\u7A7A\u4E2D\u63A5\u5F85\u3001\u65E9\u9910\u3001\u89C2\u666F\u4E0E\u540E\u52E4\uFF1B\u4FEE\u590D\u5835\u5899\u95E8\u6D1E\u53CA\u67F1\u8FB9\u5BB6\u5177\uFF0C\u8C03\u6574\u65E9\u9910\u5BB6\u5177\u4E3A32\u5E2D\u3002\u670D\u52A1\u7535\u68AF\u4E0D\u89C6\u4E3A\u5DF2\u8FD0\u8425\u3002",ne.find(b=>b.id==="hotel23").stats=[["\u5957\u623F","8\u95F4"],["\u8F6C\u89D2\u8FB9\u754C / \u5C0A\u8D35\u8FB9\u754C","74.24 / 58\u33A1"],["\u6807\u9AD8","+86.70m"]],ne.find(b=>b.id==="hotel23").desc="\u56DB\u95F4L\u5F62\u8F6C\u89D2\u5957\u623F\u3001\u56DB\u95F4\u5C0A\u8D35\u5957\u623F\uFF0C\u536B\u6D74\u5168\u90E8\u7EB3\u5165\u6240\u5C5E\u623F\u95F4\u8FB9\u754C\uFF1B\u5206\u5F00\u5367\u5BA4\u901A\u9053\u4E0E\u536B\u6D74\uFF0C\u51CF\u5C11\u5835\u8DEF\u5BB6\u5177\u3002\u9762\u79EF\u662F\u542B\u5899\u67F1\u8FB9\u754C\u9762\u79EF\u3002",ne.find(b=>b.id==="hotel24").stats=[["\u58F0\u5B66\u7F13\u51B2\u8FB9\u754C","92.8\u33A1"],["\u6807\u9AD8","+90.60m"],["\u8FB9\u754C\u9762\u79EF","1024\u33A1"]],ne.find(b=>b.id==="hotel24").desc="\u4FDD\u7559\u4F11\u95F2\u3001\u8336\u5427\u3001\u56FE\u4E66\u9986\u4E0E\u58F0\u5B66\u9884\u7559\uFF1B\u4FEE\u590D\u58F0\u5B66\u4ED3\u5165\u53E3\uFF0C\u67DC\u4F53\u6309\u67F1\u4F4D\u5206\u6BB5\u5E03\u7F6E\u3002\u58F0\u5B66\u6548\u679C\u5F85\u8BA1\u7B97\u3002",_e.hotel21=_e.hotel21.filter(b=>b.en!=="RESTROOMS");for(let b of ne)b.detail&&!b.detail.startsWith("../")&&(b.detail="../\u6D77\u5E8F_R6_2_B1B2\u505C\u8F66\u573A\u4F18\u5316_\u51FA\u5165\u53E3\u6536\u8D39_V2_1/"+b.detail);ne.find(b=>b.id==="whole").desc="100\u7C73\u5854\u697C\uFF1A\u4FDD\u7559\u539F\u5546\u4E1A\u88D9\u697C\u3001\u505C\u8F66\u6536\u8D39\u3001\u9996\u5C42\u53CC\u5E97\u30014F\u5065\u8EAB\u30017\u20148F\u79D1\u6280\u4F01\u4E1A\u3001\u9152\u5E97\u53CA\u9152\u5427\uFF1B\u65B0\u589E9\u201411F\u548C13\u201420F\u517111\u5C42\u5DEE\u5F02\u5316\u529E\u516C\u5BA4\u5185\u3002";for(let b of ne)b.detail&&(b.detail="/special/"+b.detail.split("/").pop());ne.find(b=>b.id==="whole").cn="R6.3 \u6574\u680B\u5EFA\u7B51",ne.find(b=>b.id==="whole").sub="\u5B8C\u6574\u5854\u697C\u4E0E\u5546\u4E1A\u88D9\u697C \xB7 11\u5C42\u5DEE\u5F02\u5316\u529E\u516C\u7A7A\u95F4\u5DF2\u6574\u5408\u3002",xd({models:R,state:k,select:ve,frame:Fe,apply:Xe,labels:_e,views:ne}),_d({models:R,state:k,camera:F,controls:W,apply:Xe,labels:_e}),md({models:R,state:k,camera:F,controls:W,apply:Xe,labels:_e,views:ne}),fd({models:R,state:k,camera:F,controls:W}),dd({models:R,state:k,camera:F,controls:W,select:ve,VIEWS:ne,LABELS:_e}),Object.assign(ne.find(b=>b.id==="ground"),{cn:"1F \u5230\u8FBE\u5927\u5802 \xB7 \u5019\u9009A",sub:"\u4E2D\u592E\u7545\u901A\u3001\u4E24\u4FA7\u5019\u5BA2\u3001\u4FA7\u5411\u793C\u5BBE\u4E0E\u6F6E\u6C50\u96D5\u5851\u3002",desc:"\u4FDD\u7559\u5854\u697C1024\u33A1\u4E0E\u88D9\u697C240\u33A1\u3001\u4FBF\u5229\u5E97\u53CA\u4F1A\u5BA2\u5BA4\u3002\u793C\u5BBE\u671D\u5411\u5927\u5385\uFF0C\u9910\u5385\u8FCE\u5BBE\u524D\u79FB\u3002\u661F\u5DF4\u514B\u524D\u573A\u70B9\u5355\uFF0C20\u5E2D\u4FDD\u7559\u3002\u5165\u53E3\u4E2D\u592E\u67F1\u4FDD\u7559\uFF0C\u6765\u5BA2\u7531\u4E24\u4FA7\u8FDB\u5165\u3002",stats:[["\u5854\u697C","1024\u33A1"],["\u88D9\u697C","240\u33A1"],["\u5496\u5561\u5802\u98DF","20\u5E2D"]],note:"\u5496\u5561\u8BBE\u5907\u4F9B\u6392\u6C34\u3001\u7535\u529B\u3001\u6D88\u9632\u53CA\u88D9\u697C\u627F\u8F7D\u5F85\u4E13\u9879\u590D\u6838\uFF1B\u670D\u52A1\u68AF\u672A\u8D2F\u901A\u3002",detail:"/special/\u6D77\u5E8F_R6.6_\u9996\u5C42\u5019\u9009A_\u4E13\u9879\u67E5\u770B\u5668.html"}),Object.assign(ne.find(b=>b.id==="cafe"),{sub:"\u5357\u4FA7\u524D\u573A\u70B9\u5355 \xB7 20\u5E2D \xB7 \u53CC\u5934\u5496\u5561\u673A\u4E0E\u53CC\u78E8\u8C46\u673A\u590D\u7528\u3002",stats:[["\u529F\u80FD\u9884\u7B97","210\u33A1"],["\u5802\u98DF","20\u5E2D"],["\u5458\u5DE5\u64CD\u4F5C\u5E26","1.35m"]],detail:"/special/\u6D77\u5E8F_R6.6_\u9996\u5C42\u5019\u9009A_\u4E13\u9879\u67E5\u770B\u5668.html#cafe"}),ne.find(b=>b.id==="whole").cn="R6.6 \u6574\u680B\u5EFA\u7B51",ne.find(b=>b.id==="whole").cn="R6.5 \u6574\u680B\u5EFA\u7B51",ne.find(b=>b.id==="whole").sub="22F\u827A\u672F\u9152\u5E97\u4E0E25F\u821E\u6C60\u3001\u536B\u751F\u95F4\u5DF2\u6574\u5408",hd({state:k,camera:F,controls:W,VIEWS:ne}),ud({models:R,state:k,camera:F,controls:W,select:ve,apply:Xe,views:ne,labels:_e}),ed(ne,_e),$h({models:R,VIEWS:ne,LABELS:_e}),re();for(let b of["walls","furniture","toilets","core","mep","routes","clearances","night"])s("#innovation-"+b).onchange=z=>{k[b]=z.target.checked,Xe()};s("#glass").onchange=b=>{k.glass=b.target.checked,Ce(),Xe()},s("#ceiling").onchange=b=>{k.ceiling=b.target.checked,pe(),document.body.dataset.ceiling=String(k.ceiling)},s("#lighting").onchange=b=>{k.lighting=b.target.checked,qe(),document.body.dataset.lighting=String(k.lighting)},s("#chandelier").onchange=b=>{k.chandeliers=b.target.checked,D(),document.body.dataset.chandeliers=String(k.chandeliers)},s("#labels").onchange=b=>{k.labels=b.target.checked,document.querySelector(".badge").hidden=!k.labels,s("#roomLabels").hidden=!k.labels,Xe()},s("#rotate").onchange=b=>k.rotate=b.target.checked,s("#focus").onclick=()=>{document.body.classList.toggle("focus"),s("#focus").textContent=document.body.classList.contains("focus")?"\u663E\u793A\u9762\u677F":"\u5C55\u5BBD\u6A21\u578B"},s("#persp").onclick=()=>Fe("persp"),s("#top").onclick=()=>Fe("top"),s("#north").onclick=()=>Fe("north"),s("#south").onclick=()=>Fe("south"),s("#pause").onclick=()=>{k.paused=!k.paused,s("#pause").textContent=k.paused?"\u7EE7\u7EED\u65CB\u8F6C":"\u6682\u505C\u65CB\u8F6C"},s("#capture").onclick=()=>{let b=A.getSize(new Be),z=A.getPixelRatio(),fe=F.aspect;A.setPixelRatio(1),A.setSize(1600,1200,!1),F.aspect=4/3,F.updateProjectionMatrix(),A.render(y,F);let Ie=s("#download");Ie||(Ie=document.createElement("a"),Ie.id="download",Ie.hidden=!0,document.body.append(Ie)),Ie.href=A.domElement.toDataURL("image/png"),Ie.download=`\u6D77\u5E8F_R6.3_${k.view}.png`,Ie.click(),A.setPixelRatio(z),A.setSize(b.x,b.y,!1),F.aspect=fe,F.updateProjectionMatrix()},new ResizeObserver(()=>{let b=e.getBoundingClientRect();A.setSize(b.width,b.height),F.aspect=b.width/b.height,F.updateProjectionMatrix()}).observe(e);let mn=0;function sn(b){requestAnimationFrame(sn);/*R828_FIRST_FRAME_READINESS*/if((window.R826_DATA||window.R827_DATA||window.R828_DATA)&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;/*R828_RENDER_CADENCE*/if(window.R828_DATA&&window.HAIXU_R828_UI?.renderCadence&&!window.HAIXU_R828_UI.renderCadence.shouldRender())return;let z=Math.min(.05,(b-mn)/1e3||0);if(mn=b,k.rotate&&!k.paused){let fe=F.position.clone().sub(W.target).applyAxisAngle(new I(0,1,0),z*.11);F.position.copy(W.target).add(fe)}if(W.update(),k.labels){let fe=e.getBoundingClientRect(),Ie=[];for(let Pe of ie){let tt=Pe.at.clone().project(F),Xt=tt.z>-1&&tt.z<1&&Math.abs(tt.x)<1.05&&Math.abs(tt.y)<1.05;if(Pe.e.hidden=!Xt,Xt&&(Pe.e.style.left=(tt.x*.5+.5)*fe.width+"px",Pe.e.style.top=(-tt.y*.5+.5)*fe.height+"px",k.view.startsWith("innovation")||k.view.startsWith("rental")||["hotel21","hotel23","hotel24","wellness4","restaurant2","conference3","client7","research8","r6local","r6podium"].includes(k.view))){let st=Pe.e.getBoundingClientRect(),St=[st.left,st.top,st.right,st.bottom];Ie.some(Ot=>St[0]<Ot[2]+5&&St[2]>Ot[0]-5&&St[1]<Ot[3]+4&&St[3]>Ot[1]-4)?Pe.e.hidden=!0:Ie.push(St)}}}!window.HAIXU_DRAWINGS?.dialog.open&&!window.HAIXU_DRAWING_BATCH&&A.render(y,F)}wd({models:R,state:k,camera:F,controls:W,scene:y,select:ve}),td({models:R,state:k,camera:F,controls:W,select:ve}),Md({models:R,state:k,camera:F,controls:W,scene:y,select:ve,VIEWS:ne});let Bs=location.hash?location.hash.replace(/^#\/?/,"").replace("view=",""):"whole";ve(R[Bs]?Bs:"whole"),window.addEventListener("hashchange",()=>{let b=location.hash.replace(/^#\/?/,"").replace("view=","");R[b]&&b!==k.view&&ve(b)}),s("#loading").hidden=!0,window.HAI_XU_MASTER={models:R,state:k,select:ve,frame:Fe,renderer:A,camera:F,controls:W,VIEWS:ne,LABELS:_e,cutLevels:he,horizontalCut:_t},sd(window.HAI_XU_MASTER),Jh(window.HAI_XU_MASTER),document.body.dataset.ready="true",requestAnimationFrame(sn)})().catch(s=>{document.querySelector("#loading").textContent="\u6A21\u578B\u8BFB\u53D6\u5931\u8D25",document.querySelector("#error").textContent=s.stack});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
