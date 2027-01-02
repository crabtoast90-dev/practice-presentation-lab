var vf=0,qc=1,Mf=2;var Rs=1,bf=2,Mr=3,mi=0,nn=1,sn=2,gi=0,br=1,va=2,Yc=3,Kc=4,Sf=5;var Cs=100,wf=101,Tf=102,Af=103,Ef=104,Rf=200,Cf=201,If=202,Lf=203,Zc=204,Jc=205,Pf=206,Nf=207,Df=208,Uf=209,Of=210,Ff=211,Bf=212,zf=213,kf=214,To=0,Ao=1,Eo=2,rr=3,Ro=4,Co=5,Io=6,Lo=7,Jo=0,Vf=1,Hf=2,jn=0,$c=1,jc=2,Qc=3,Ma=4,eh=5,th=6,nh=7,Dc="attached",Gf="detached",ih=300,is=301,Is=302,$o=303,jo=304,ba=306,ci=1e3,Vn=1001,ar=1002,Vt=1003,Qo=1004;var Ls=1005;var Ht=1006,Sr=1007;var Qn=1008;var Rn=1009,sh=1010,rh=1011,wr=1012,el=1013,ei=1014,On=1015,ti=1016,tl=1017,nl=1018,Tr=1020,ah=35902,oh=35899,lh=1021,ch=1022,Fn=1023,hi=1026,ss=1027,il=1028,sl=1029,rs=1030,rl=1031;var al=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,Ea=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Il=37821,Ll=36492,Pl=36494,Nl=36495,Dl=36283,Ul=36284,Ra=36285,Ol=36286;var gs=2300,xs=2301,bo=2302,Uc=2303,Oc=2400,Fc=2401,Bc=2402,Wf=2500;var hh=0,Ca=1,Ar=2,Xf=3200;var Ia=0,qf=1,Fi="",kt="srgb",gn="srgb-linear",$r="linear",_t="srgb";var So=7680;var Yf=519,Kf=512,Zf=513,Jf=514,Fl=515,$f=516,jf=517,Bl=518,Qf=519,uh=35044;var fh="300 es",Zn=2e3,or=2001;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=lr("canvas");return i.style.display="block",i}var Du={},cr=null;function jr(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=td(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=td(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ms(...i){let e=i.join(" ");e in Du||(Du[e]=!0,$e(...i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var id={[To]:Ao,[Eo]:Io,[Ro]:Lo,[rr]:Co,[Ao]:To,[Io]:Eo,[Lo]:Ro,[Co]:rr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Zr=Math.PI/180,_s=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Op(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function Fp(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vp(i,e){return i+Math.random()*(e-i)}function Hp(i){return i*(.5-Math.random())}function Gp(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*Zr}function Xp(i){return i*_s}function qp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ph={DEG2RAD:Zr,RAD2DEG:_s,generateUUID:Jn,clamp:ht,euclideanModulo:dh,mapLinear:Dp,inverseLerp:Up,lerp:Jr,damp:Op,pingpong:Fp,smoothstep:Bp,smootherstep:zp,randInt:kp,randFloat:Vp,randFloatSpread:Hp,seededRandom:Gp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:Zp,normalize:bt,denormalize:Kn},tt=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],d=r[a+3];if(f!==d||l!==u||c!==p||h!==x){let g=l*u+c*p+h*x+f*d;g<0&&(u=-u,p=-p,x=-x,d=-d,g=-g);let m=1-o;if(g<.9995){let R=Math.acos(g),N=Math.sin(R);m=Math.sin(m*R)/N,o=Math.sin(o*R)/N,l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,f=f*m+d*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,f=f*m+d*o;let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*f+l*p-c*u,e[t+1]=l*x+h*u+c*f-o*p,e[t+2]=c*x+h*p+o*u-l*f,e[t+3]=h*x-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new ne,Ou=new Ot,it=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],d=s[0],g=s[3],m=s[6],R=s[1],N=s[4],v=s[7],T=s[2],E=s[5],L=s[8];return r[0]=a*d+o*R+l*T,r[3]=a*g+o*N+l*E,r[6]=a*m+o*v+l*L,r[1]=c*d+h*R+f*T,r[4]=c*g+h*N+f*E,r[7]=c*m+h*v+f*L,r[2]=u*d+p*R+x*T,r[5]=u*g+p*N+x*E,r[8]=u*m+p*v+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=t*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/x;return e[0]=f*d,e[1]=(s*c-h*n)*d,e[2]=(o*n-s*a)*d,e[3]=u*d,e[4]=(h*t-s*l)*d,e[5]=(s*r-o*t)*d,e[6]=p*d,e[7]=(n*l-c*t)*d,e[8]=(a*t-n*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new it,Fu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ot=Jp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=lr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$p=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var jp=0,fc=new ne,Jt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ht,a=Qn,o=Fn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Jn(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ih;Jt.DEFAULT_ANISOTROPY=1;var St=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],d=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-d)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+d)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(c+1)/2,v=(p+1)/2,T=(m+1)/2,E=(h+u)/4,L=(f+d)/4,y=(x+g)/4;return N>v&&N>T?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=E/n,r=L/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=L/r,s=y/r),this.set(n,s,r,t),this}let R=Math.sqrt((g-x)*(g-x)+(f-d)*(f-d)+(u-h)*(u-h));return Math.abs(R)<.001&&(R=1),this.x=(g-x)/R,this.y=(f-d)/R,this.z=(u-h)/R,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Jt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,p,x,d,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,p,x,d,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,p,x,d,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=x,m[11]=d,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,x=o*h,d=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=u-d*c,t[9]=-o*l,t[2]=d-u*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,x=c*h,d=c*f;t[0]=u+d*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=d+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,x=c*h,d=c*f;t[0]=u-d*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=d-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,x=o*h,d=o*f;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+d,t[1]=l*f,t[5]=d*c+u,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,x=o*l,d=o*c;t[0]=l*h,t[4]=d-u*f,t[8]=x*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+x,t[10]=u-d*f}else if(e.order==="XZY"){let u=a*l,p=a*c,x=o*l,d=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+d,t[5]=a*h,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*h,t[10]=d*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Xi.crossVectors(n,Pn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Xi.crossVectors(n,Pn)),Xi.normalize(),Ya.crossVectors(Pn,Xi),s[0]=Xi.x,s[4]=Ya.x,s[8]=Pn.x,s[1]=Xi.y,s[5]=Ya.y,s[9]=Pn.y,s[2]=Xi.z,s[6]=Ya.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],d=n[6],g=n[10],m=n[14],R=n[3],N=n[7],v=n[11],T=n[15],E=s[0],L=s[4],y=s[8],S=s[12],V=s[1],J=s[5],B=s[9],H=s[13],M=s[2],F=s[6],W=s[10],Y=s[14],$=s[3],Q=s[7],G=s[11],ie=s[15];return r[0]=a*E+o*V+l*M+c*$,r[4]=a*L+o*J+l*F+c*Q,r[8]=a*y+o*B+l*W+c*G,r[12]=a*S+o*H+l*Y+c*ie,r[1]=h*E+f*V+u*M+p*$,r[5]=h*L+f*J+u*F+p*Q,r[9]=h*y+f*B+u*W+p*G,r[13]=h*S+f*H+u*Y+p*ie,r[2]=x*E+d*V+g*M+m*$,r[6]=x*L+d*J+g*F+m*Q,r[10]=x*y+d*B+g*W+m*G,r[14]=x*S+d*H+g*Y+m*ie,r[3]=R*E+N*V+v*M+T*$,r[7]=R*L+N*J+v*F+T*Q,r[11]=R*y+N*B+v*W+T*G,r[15]=R*S+N*H+v*Y+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],x=e[3],d=e[7],g=e[11],m=e[15],R=l*p-c*u,N=o*p-c*f,v=o*u-l*f,T=a*p-c*h,E=a*u-l*h,L=a*f-o*h;return t*(d*R-g*N+m*v)-n*(x*R-g*T+m*E)+s*(x*N-d*T+m*L)-r*(x*v-d*E+g*L)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],x=e[12],d=e[13],g=e[14],m=e[15],R=t*o-n*a,N=t*l-s*a,v=t*c-r*a,T=n*l-s*o,E=n*c-r*o,L=s*c-r*l,y=h*d-f*x,S=h*g-u*x,V=h*m-p*x,J=f*g-u*d,B=f*m-p*d,H=u*m-p*g,M=R*H-N*B+v*J+T*V-E*S+L*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/M;return e[0]=(o*H-l*B+c*J)*F,e[1]=(s*B-n*H-r*J)*F,e[2]=(d*L-g*E+m*T)*F,e[3]=(u*E-f*L-p*T)*F,e[4]=(l*V-a*H-c*S)*F,e[5]=(t*H-s*V+r*S)*F,e[6]=(g*v-x*L-m*N)*F,e[7]=(h*L-u*v+p*N)*F,e[8]=(a*B-o*V+c*y)*F,e[9]=(n*V-t*B-r*y)*F,e[10]=(x*E-d*v+m*R)*F,e[11]=(f*v-h*E-p*R)*F,e[12]=(o*S-a*J-l*y)*F,e[13]=(t*J-n*S+s*y)*F,e[14]=(d*N-x*T-g*R)*F,e[15]=(h*T-f*N+u*R)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,x=r*f,d=a*h,g=a*f,m=o*f,R=l*c,N=l*h,v=l*f,T=n.x,E=n.y,L=n.z;return s[0]=(1-(d+m))*T,s[1]=(p+v)*T,s[2]=(x-N)*T,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+m))*E,s[6]=(g+R)*E,s[7]=0,s[8]=(x+N)*L,s[9]=(g-R)*L,s[10]=(1-(u+d))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,f=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,d;if(l)x=r/(a-r),d=a*r/(a-r);else if(o===Zn)x=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===or)x=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,d;if(l)x=1/(a-r),d=a/(a-r);else if(o===Zn)x=-2/(a-r),d=-(a+r)/(a-r);else if(o===or)x=-1/(a-r),d=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new ne,Wn=new Qe,Qp=new ne(0,0,0),em=new ne(1,1,1),Xi=new ne,Ya=new ne,Pn=new ne,zu=new Qe,ku=new Ot,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Vu=new ne,Hs=new Ot,bi=new Qe,Ka=new ne,Br=new ne,nm=new ne,im=new Ot,Hu=new ne(1,0,0),Gu=new ne(0,1,0),Wu=new ne(0,0,1),Xu={type:"added"},sm={type:"removed"},Gs={type:"childadded",child:null},dc={type:"childremoved",child:null},Ct=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new fi,n=new Ot,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Br,Ka,this.up):bi.lookAt(Ka,Br,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(bi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new ne(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let d of e.hand.values()){let g=t.getJointPose(d,n),m=this._getHandJoint(c,d);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Za={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=dh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ot.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=kt){ot.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Za);let n=Jr(qi.h,Za.h,t),s=Jr(qi.s,Za.s,t),r=Jr(qi.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new je;je.NAMES=sd;var ta=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new ne,Si=new ne,mc=new ne,wi=new ne,Ws=new ne,Xs=new ne,qu=new ne,gc=new ne,xc=new ne,_c=new ne,yc=new St,vc=new St,Mc=new St,Ri=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Si.subVectors(n,t),mc.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Si),l=Xn.dot(mc),c=Si.dot(Si),h=Si.dot(mc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Si.subVectors(e,t),Xn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),gc.subVectors(e,n);let l=Ws.dot(gc),c=Xs.dot(gc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,s);let h=Ws.dot(xc),f=Xs.dot(xc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ws,a);_c.subVectors(e,r);let p=Ws.dot(_c),x=Xs.dot(_c);if(x>=0&&p<=x)return t.copy(r);let d=p*c-l*x;if(d<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Xs,o);let g=h*x-p*f;if(g<=0&&f-h>=0&&p-x>=0)return qu.subVectors(r,s),o=(f-h)/(f-h+(p-x)),t.copy(s).addScaledVector(qu,o);let m=1/(g+d+u);return a=d*m,o=u*m,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),$a.subVectors(this.max,zr),qs.subVectors(e.a,zr),Ys.subVectors(e.b,zr),Ks.subVectors(e.c,zr),Yi.subVectors(Ys,qs),Ki.subVectors(Ks,Ys),us.subVectors(qs,Ks);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-us.z,us.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,us.z,0,-us.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-us.y,us.x,0];return!bc(t,qs,Ys,Ks,$a)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,qs,Ys,Ks,$a))?!1:(ja.crossVectors(Yi,Ki),t=[ja.x,ja.y,ja.z],bc(t,qs,Ys,Ks,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],qn=new ne,Ja=new Dn,qs=new ne,Ys=new ne,Ks=new ne,Yi=new ne,Ki=new ne,us=new ne,zr=new ne,$a=new ne,ja=new ne,fs=new ne;function bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new ne,Qa=new tt,am=0,pt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var na=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},om=new Dn,kr=new ne,Sc=new ne,Tn=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):om.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Sc)),this.expandByPoint(kr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lm=0,kn=new Qe,wc=new Ct,Zs=new ne,Nn=new Dn,Vr=new Dn,en=new ne,Pt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,Vr.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Vr.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Vr.min),Nn.expandByPoint(Vr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),en.add(Zs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new ne,l[y]=new ne;let c=new ne,h=new ne,f=new ne,u=new tt,p=new tt,x=new tt,d=new ne,g=new ne;function m(y,S,V){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,V),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,V),h.sub(c),f.sub(c),p.sub(u),x.sub(u);let J=1/(p.x*x.y-x.x*p.y);isFinite(J)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(J),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(J),o[y].add(d),o[S].add(d),o[V].add(d),l[y].add(g),l[S].add(g),l[V].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let y=0,S=R.length;y<S;++y){let V=R[y],J=V.start,B=V.count;for(let H=J,M=J+B;H<M;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let N=new ne,v=new ne,T=new ne,E=new ne;function L(y){T.fromBufferAttribute(s,y),E.copy(T);let S=o[y];N.copy(S),N.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(E,S);let J=v.dot(l[y])<0?-1:1;a.setXYZW(y,N.x,N.y,N.z,J)}for(let y=0,S=R.length;y<S;++y){let V=R[y],J=V.start,B=V.count;for(let H=J,M=J+B;H<M;H+=3)L(e.getX(H+0)),L(e.getX(H+1)),L(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,l=new ne,c=new ne,h=new ne,f=new ne;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),d=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let d=0,g=l.length;d<g;d++){o.isInterleavedBufferAttribute?p=l[d]*o.data.stride+o.offset:p=l[d]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new pt(u,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},pn=new ne,$i=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tc=new ne,cm=new ne,hm=new it,Yn=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,ln=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=br,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fr=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Hr=new ne,$s=new ne,js=new ne,Qs=new tt,Gr=new tt,rd=new Qe,eo=new ne,Wr=new ne,to=new ne,Yu=new tt,Ac=new tt,Ku=new tt,sa=class extends Ct{constructor(e=new fr){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vs(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new $i(n,3,0,!1)),Js.setAttribute("uv",new $i(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),rd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;no(eo.set(-.5,-.5,0),js,a,$s,s,r),no(Wr.set(.5,-.5,0),js,a,$s,s,r),no(to.set(.5,.5,0),js,a,$s,s,r),Yu.set(0,0),Ac.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(eo,Wr,to,!1,Hr);if(o===null&&(no(Wr.set(-.5,.5,0),js,a,$s,s,r),Ac.set(0,1),o=e.ray.intersectTriangle(eo,to,Wr,!1,Hr),o===null))return;let l=e.ray.origin.distanceTo(Hr);l<e.near||l>e.far||t.push({distance:l,point:Hr.clone(),uv:Ri.getInterpolation(Hr,eo,Wr,to,Yu,Ac,Ku,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(i,e,t,n,s,r){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Gr.x=r*Qs.x-s*Qs.y,Gr.y=s*Qs.x+r*Qs.y):Gr.copy(Qs),i.copy(e),i.x+=Gr.x,i.y+=Gr.y,i.applyMatrix4(rd)}var Ai=new ne,Ec=new ne,io=new ne,so=new ne,Ms=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),h=Math.abs(1-a*a),f,u,p,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let d=1/h;f*=d,u*=d,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ec).addScaledVector(io,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,d=t.y-a.y,g=t.z-a.z,m=n.x-a.x,R=n.y-a.y,N=n.z-a.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),L,y,S,V,J,B,H,M,F,W,Y,$;if(v>=T&&v>=E?(S=l,B=f,F=x,$=m,l>=0?(L=c,y=h,V=u,J=p,H=d,M=g,W=R,Y=N):(L=h,y=c,V=p,J=u,H=g,M=d,W=N,Y=R)):T>=E?(S=c,B=u,F=d,$=R,c>=0?(L=h,y=l,V=p,J=f,H=g,M=x,W=N,Y=m):(L=l,y=h,V=f,J=p,H=x,M=g,W=m,Y=N)):(S=h,B=p,F=g,$=N,h>=0?(L=l,y=c,V=f,J=u,H=x,M=d,W=m,Y=R):(L=c,y=l,V=u,J=f,H=d,M=x,W=R,Y=m)),S===0)return null;let Q=L/S,G=y/S,ie=1/S,ee=V-Q*B,O=J-G*B,ae=H-Q*F,C=M-G*F,z=W-Q*$,b=Y-G*$,P=z*C-b*ae,D=ee*b-O*z,k=ae*O-C*ee;if(s){if(P<0||D<0||k<0)return null}else if((P<0||D<0||k<0)&&(P>0||D>0||k>0))return null;let j=P+D+k;if(j===0)return null;let fe=ie*(P*B+D*F+k*$);return(j>0?fe<0:fe>0)?null:this.at(fe/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new Qe,ds=new Ms,ro=new Tn,Ju=new ne,ao=new ne,oo=new ne,lo=new ne,Rc=new ne,co=new ne,$u=new ne,ho=new ne,ut=class extends Ct{constructor(e=new Pt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Rc.fromBufferAttribute(f,e),a?co.addScaledVector(Rc,h):co.addScaledVector(Rc.sub(t),h))}t.add(co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ro.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ro,Ju)===null||ds.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,d=u.length;x<d;x++){let g=u[x],m=a[g.materialIndex],R=Math.max(g.start,p.start),N=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=R,T=N;v<T;v+=3){let E=o.getX(v),L=o.getX(v+1),y=o.getX(v+2);s=uo(this,m,e,n,c,h,f,E,L,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);for(let g=x,m=d;g<m;g+=3){let R=o.getX(g),N=o.getX(g+1),v=o.getX(g+2);s=uo(this,a,e,n,c,h,f,R,N,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,d=u.length;x<d;x++){let g=u[x],m=a[g.materialIndex],R=Math.max(g.start,p.start),N=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=R,T=N;v<T;v+=3){let E=v,L=v+1,y=v+2;s=uo(this,m,e,n,c,h,f,E,L,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),d=Math.min(l.count,p.start+p.count);for(let g=x,m=d;g<m;g+=3){let R=g,N=g+1,v=g+2;s=uo(this,a,e,n,c,h,f,R,N,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fm(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ao),i.getVertexPosition(l,oo),i.getVertexPosition(c,lo);let h=fm(i,e,t,n,ao,oo,lo,$u);if(h){let f=new ne;Ri.getBarycoord($u,ao,oo,lo,f),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,f,new tt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,f,new tt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,f,new ne),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new ne,materialIndex:0};Ri.getNormal(ao,oo,lo,u.normal),h.face=u,h.barycoord=f}return h}var Xr=new St,ju=new St,Qu=new St,dm=new St,ef=new Qe,fo=new ne,Cc=new Tn,tf=new Qe,Ic=new Ms,bs=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(s),e.ray.intersectsSphere(Cc)!==!1&&(tf.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,e),Qu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(...t,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qu.getComponent(r);if(a!==0){let o=ju.getComponent(r);ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dm.copy(Xr).applyMatrix4(ef),a)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}},ji=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},dr=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new Qe,pm=new Qe,Ss=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pm;nf.multiplyMatrices(o,t[r]),nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dr(t,e,e,Fn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new ji),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ii=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Qe,sf=new Qe,po=[],rf=new Dn,mm=new Qe,qr=new ut,Yr=new Tn,ws=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),rf.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Yr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),sf.multiplyMatrices(n,er),qr.matrixWorld=sf,qr.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,il,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new Tn,gm=new tt(.5,.5),mo=new ne,pr=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],d=r[9],g=r[10],m=r[11],R=r[12],N=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,m-x,T-R).normalize(),s[1].setComponents(c+a,p+h,m+x,T+R).normalize(),s[2].setComponents(c+o,p+f,m+d,T+N).normalize(),s[3].setComponents(c-o,p-f,m-d,T-N).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,p-u,m-g,T-v).normalize();else if(s[4].setComponents(c-l,p-u,m-g,T-v).normalize(),t===Zn)s[5].setComponents(c+l,p+u,m+g,T+v).normalize();else if(t===or)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=gm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new ne,Oo=new ne,af=new Qe,Kr=new Ms,go=new Tn,Lc=new ne,of=new ne,Ts=class extends Ct{constructor(e=new Pt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uo.fromBufferAttribute(t,s-1),Oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(Oo);e.setAttribute("lineDistance",new Dt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;af.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let d=p,g=x-1;d<g;d+=c){let m=h.getX(d),R=h.getX(d+1),N=xo(this,e,Kr,l,m,R,d);N&&t.push(N)}if(this.isLineLoop){let d=h.getX(x-1),g=h.getX(p),m=xo(this,e,Kr,l,d,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let d=p,g=x-1;d<g;d+=c){let m=xo(this,e,Kr,l,d,d+1,d);m&&t.push(m)}if(this.isLineLoop){let d=xo(this,e,Kr,l,x-1,p,x-1);d&&t.push(d)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Oo.fromBufferAttribute(o,r),t.distanceSqToSegment(Uo,Oo,Lc,of)>n)return;Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var lf=new ne,cf=new ne,ra=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lf.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lf.distanceTo(cf);e.setAttribute("lineDistance",new Dt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},aa=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new Qe,zc=new Ms,_o=new Tn,yo=new ne,oa=class extends Ct{constructor(e=new Pt,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;hf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=u,d=p;x<d;x++){let g=c.getX(x);yo.fromBufferAttribute(f,g),uf(yo,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=u,d=p;x<d;x++)yo.fromBufferAttribute(f,x),uf(yo,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uf(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let l=new ne;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends Jt{constructor(e=[],t=is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Jt{constructor(e,t,n=ei,s,r,a,o=Vt,l=Vt,c,h=hi,f=1){if(h!==hi&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fo=class extends Qi{constructor(e,t=ei,n=is,s,r,a=Vt,o=Vt,l,c=hi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$n=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function x(d,g,m,R,N,v,T,E,L,y,S){let V=v/L,J=T/y,B=v/2,H=T/2,M=E/2,F=L+1,W=y+1,Y=0,$=0,Q=new ne;for(let G=0;G<W;G++){let ie=G*J-H;for(let ee=0;ee<F;ee++){let O=ee*V-B;Q[d]=O*R,Q[g]=ie*N,Q[m]=M,c.push(Q.x,Q.y,Q.z),Q[d]=0,Q[g]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(ee/L),f.push(1-G/y),Y+=1}}for(let G=0;G<y;G++)for(let ie=0;ie<L;ie++){let ee=u+ie+F*G,O=u+ie+F*(G+1),ae=u+(ie+1)+F*(G+1),C=u+(ie+1)+F*G;l.push(ee,O,C),l.push(O,ae,C),$+=6}o.addGroup(p,$,S),p+=$,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ua=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new ne,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xr=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,d=[],g=n/2,m=0;R(),a===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(p,2));function R(){let v=new ne,T=new ne,E=0,L=(t-e)/n;for(let y=0;y<=r;y++){let S=[],V=y/r,J=V*(t-e)+e;for(let B=0;B<=s;B++){let H=B/s,M=H*l+o,F=Math.sin(M),W=Math.cos(M);T.x=J*F,T.y=-V*n+g,T.z=J*W,f.push(T.x,T.y,T.z),v.set(F,L,W).normalize(),u.push(v.x,v.y,v.z),p.push(H,1-V),S.push(x++)}d.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let V=d[S][y],J=d[S+1][y],B=d[S+1][y+1],H=d[S][y+1];(e>0||S!==0)&&(h.push(V,J,H),E+=3),(t>0||S!==r-1)&&(h.push(J,B,H),E+=3)}c.addGroup(m,E,0),m+=E}function N(v){let T=x,E=new tt,L=new ne,y=0,S=v===!0?e:t,V=v===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*V,0),u.push(0,V,0),p.push(.5,.5),x++;let J=x;for(let B=0;B<=s;B++){let M=B/s*l+o,F=Math.cos(M),W=Math.sin(M);L.x=S*W,L.y=g*V,L.z=S*F,f.push(L.x,L.y,L.z),u.push(0,V,0),E.x=F*.5+.5,E.y=W*.5*V+.5,p.push(E.x,E.y),x++}for(let B=0;B<s;B++){let H=T+B,M=J+B;v===!0?h.push(M,M+1,H):h.push(M+1,M,H),y+=3}c.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class i extends xr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var da=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,p=[],x=[],d=[],g=[];for(let m=0;m<h;m++){let R=m*u-a;for(let N=0;N<c;N++){let v=N*f-r;x.push(v,-R,0),d.push(0,0,1),g.push(N/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let R=0;R<o;R++){let N=R+c*m,v=R+c*(m+1),T=R+1+c*(m+1),E=R+1+c*m;p.push(N,v,E),p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pa=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new ne,u=new ne,p=[],x=[],d=[],g=[];for(let m=0;m<=n;m++){let R=[],N=m/n,v=a+N*o,T=e*Math.cos(v),E=Math.sqrt(e*e-T*T),L=0;m===0&&a===0?L=.5/t:m===n&&l===Math.PI&&(L=-.5/t);for(let y=0;y<=t;y++){let S=y/t,V=s+S*r;f.x=-E*Math.cos(V),f.y=T,f.z=E*Math.sin(V),x.push(f.x,f.y,f.z),u.copy(f).normalize(),d.push(u.x,u.y,u.z),g.push(S+L,1-N),R.push(c++)}h.push(R)}for(let m=0;m<n;m++)for(let R=0;R<t;R++){let N=h[m][R+1],v=h[m][R],T=h[m+1][R],E=h[m+1][R+1];(m!==0||a>0)&&p.push(N,v,E),(m!==n-1||l<Math.PI)&&p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ff(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ad={clone:Ps,merge:cn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var As=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Mm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,l=2*n-t;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),d=x*x,g=d*x,m=-u*g+2*u*d-u*x,R=(1+u)*g+(-1.5-2*u)*d+(-.5+u)*x+1,N=(-1-p)*g+(1.5+p)*d+.5*x,v=p*g-p*d;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+R*a[c+T]+N*a[l+T]+v*a[f+T];return r}},Ho=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Go=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-t)/(s-t),d=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*d+a[l+g]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let d=a[c+x],g=a[l+x],m=p*u+x*2,R=f[m],N=f[m+1],v=e*u+x*2,T=h[v],E=h[v+1],L=Sm(n,t,R,T,s);r[x]=od(L,d,N,E,g)}return r}};function od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=od(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let d=t[f+x];if(d!==t[u+x]||d!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=xs;var Li=class extends En{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=gs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="color";var Pi=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="number";var Xo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ni=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends En{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="vector";var ga=class{constructor(e="",t=-1,n=[],s=Wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(En.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vm(l);l=df(l,1,h),c=df(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Pi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return ma;case"quaternion":return Ni;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wm(i.type);if(i.times===void 0){let n=[],s=[];Mm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),wo(i.settings)&&(t.settings={inTangents:Ji(i.settings.inTangents,Float32Array),outTangents:Ji(i.settings.outTangents,Float32Array)}),t}var li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new qo,pi=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},kc=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,x=p!==0,d=0,g=new ReadableStream({start(m){R();function R(){f.read().then(({done:N,value:v})=>{if(N)m.close();else{d+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:d,total:p});for(let E=0,L=h.length;E<L;E++){let y=h[E];y.onProgress&&y.onProgress(T)}m.enqueue(v),R()}},N=>{m.error(N)})}}});return new Response(g)}else throw new kc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{li.add(`file:${e}`,c);let h=Ei[e];delete Ei[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=new WeakMap,Yo=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=tr.get(a);f===void 0&&(f=[],tr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=lr("img");function l(){h(),t&&t(this);let f=tr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),li.remove(`image:${e}`);let u=tr.get(this)||[];for(let p=0;p<u.length;p++){let x=u[p];x.onError&&x.onError(f)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Es=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new Yo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pc=new Qe,gf=new ne,xf=new ne,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new ne,Mo=new Ot,oi=new ne,xa=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vo,Mo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new ne,_f=new tt,yf=new tt,Kt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,_f,yf),t.subVectors(yf,_f)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends vr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_a=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hc=class extends vr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Ui=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ts=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=class extends vr{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nc=new WeakMap,ya=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Nc.has(a)===!0?(s&&s(Nc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Nc.set(l,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=-90,ir=1,Ko=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Kt(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Kt(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Kt(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Kt(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Kt(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=d,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zo=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Am=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Em="[^"+gh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Pm=new RegExp("^"+Rm+Cm+Im+Lm+"$"),Nm=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Wc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Xc=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _h(i,e,t,n){let s=Dm(n);switch(t){case lh:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case Ea:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Pl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case Rn:case sh:return{byteLength:1,components:1};case wr:case rh:case ti:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case ei:case el:case On:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Id(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Om(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],d=f[p];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++u,f[u]=d)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let d=f[p];i.bufferSubData(c,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,O0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Fm,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:Km,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:M0,fog_fragment:b0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:E0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:P0,lights_phong_pars_fragment:N0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:O0,lights_fragment_maps:F0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:vg,shadowmap_vertex:Mg,shadowmask_pars_fragment:bg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Eg,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:Pg,uv_pars_fragment:Ng,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Og,background_vert:Fg,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Hg,depth_vert:Gg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Kg,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:ox,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ne},probesMax:{value:new ne},probesResolution:{value:new ne}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},_i={basic:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:cn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:cn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:cn([Oe.points,Oe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:cn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:cn([Oe.common,Oe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:cn([Oe.sprite,Oe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:cn([Oe.common,Oe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:cn([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_i.physical={uniforms:cn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var zl={r:0,b:0,g:0},xx=new Qe,Ld=new it;Ld.set(-1,0,0,0,1,0,0,0,1);function _x(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(R){let N=R.isScene===!0?R.background:null;if(N&&N.isTexture){let v=R.backgroundBlurriness>0;N=e.get(N,v)}return N}function x(R){let N=!1,v=p(R);v===null?g(a,o):v&&v.isColor&&(g(v,1),N=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(R,N){let v=p(N);v&&(v.isCubeTexture||v.mapping===ba)?(c===void 0&&(c=new ut(new $n(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ps(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(N.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ut(new da(2,2),new xn({name:"BackgroundMaterial",uniforms:Ps(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function g(R,N){R.getRGB(zl,mh(i)),t.buffers.color.setClear(zl.r,zl.g,zl.b,N,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,N=1){a.set(R),o=N,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,g(a,o)},render:x,addToRenderList:d,dispose:m}}function yx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(J,B,H,M,F){let W=!1,Y=f(J,M,H,B);r!==Y&&(r=Y,c(r.object)),W=p(J,M,H,F),W&&x(J,M,H,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(J,B,H,M),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(J){return i.bindVertexArray(J)}function h(J){return i.deleteVertexArray(J)}function f(J,B,H,M){let F=M.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let Y=J.isInstancedMesh===!0?J.id:0,$=W[Y];$===void 0&&($={},W[Y]=$);let Q=$[H.id];Q===void 0&&(Q={},$[H.id]=Q);let G=Q[F];return G===void 0&&(G=u(l()),Q[F]=G),G}function u(J){let B=[],H=[],M=[];for(let F=0;F<t;F++)B[F]=0,H[F]=0,M[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:M,object:J,attributes:{},index:null}}function p(J,B,H,M){let F=r.attributes,W=B.attributes,Y=0,$=H.getAttributes();for(let Q in $)if($[Q].location>=0){let ie=F[Q],ee=W[Q];if(ee===void 0&&(Q==="instanceMatrix"&&J.instanceMatrix&&(ee=J.instanceMatrix),Q==="instanceColor"&&J.instanceColor&&(ee=J.instanceColor)),ie===void 0||ie.attribute!==ee||ee&&ie.data!==ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==M}function x(J,B,H,M){let F={},W=B.attributes,Y=0,$=H.getAttributes();for(let Q in $)if($[Q].location>=0){let ie=W[Q];ie===void 0&&(Q==="instanceMatrix"&&J.instanceMatrix&&(ie=J.instanceMatrix),Q==="instanceColor"&&J.instanceColor&&(ie=J.instanceColor));let ee={};ee.attribute=ie,ie&&ie.data&&(ee.data=ie.data),F[Q]=ee,Y++}r.attributes=F,r.attributesNum=Y,r.index=M}function d(){let J=r.newAttributes;for(let B=0,H=J.length;B<H;B++)J[B]=0}function g(J){m(J,0)}function m(J,B){let H=r.newAttributes,M=r.enabledAttributes,F=r.attributeDivisors;H[J]=1,M[J]===0&&(i.enableVertexAttribArray(J),M[J]=1),F[J]!==B&&(i.vertexAttribDivisor(J,B),F[J]=B)}function R(){let J=r.newAttributes,B=r.enabledAttributes;for(let H=0,M=B.length;H<M;H++)B[H]!==J[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function N(J,B,H,M,F,W,Y){Y===!0?i.vertexAttribIPointer(J,B,H,F,W):i.vertexAttribPointer(J,B,H,M,F,W)}function v(J,B,H,M){d();let F=M.attributes,W=H.getAttributes(),Y=B.defaultAttributeValues;for(let $ in W){let Q=W[$];if(Q.location>=0){let G=F[$];if(G===void 0&&($==="instanceMatrix"&&J.instanceMatrix&&(G=J.instanceMatrix),$==="instanceColor"&&J.instanceColor&&(G=J.instanceColor)),G!==void 0){let ie=G.normalized,ee=G.itemSize,O=e.get(G);if(O===void 0)continue;let ae=O.buffer,C=O.type,z=O.bytesPerElement,b=C===i.INT||C===i.UNSIGNED_INT||G.gpuType===el;if(G.isInterleavedBufferAttribute){let P=G.data,D=P.stride,k=G.offset;if(P.isInstancedInterleavedBuffer){for(let j=0;j<Q.locationSize;j++)m(Q.location+j,P.meshPerAttribute);J.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let j=0;j<Q.locationSize;j++)g(Q.location+j);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let j=0;j<Q.locationSize;j++)N(Q.location+j,ee/Q.locationSize,C,ie,D*z,(k+ee/Q.locationSize*j)*z,b)}else{if(G.isInstancedBufferAttribute){for(let P=0;P<Q.locationSize;P++)m(Q.location+P,G.meshPerAttribute);J.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let P=0;P<Q.locationSize;P++)g(Q.location+P);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let P=0;P<Q.locationSize;P++)N(Q.location+P,ee/Q.locationSize,C,ie,ee*z,ee/Q.locationSize*P*z,b)}}else if(Y!==void 0){let ie=Y[$];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Q.location,ie);break;case 3:i.vertexAttrib3fv(Q.location,ie);break;case 4:i.vertexAttrib4fv(Q.location,ie);break;default:i.vertexAttrib1fv(Q.location,ie)}}}}R()}function T(){S();for(let J in n){let B=n[J];for(let H in B){let M=B[H];for(let F in M){let W=M[F];for(let Y in W)h(W[Y].object),delete W[Y];delete M[F]}}delete n[J]}}function E(J){if(n[J.id]===void 0)return;let B=n[J.id];for(let H in B){let M=B[H];for(let F in M){let W=M[F];for(let Y in W)h(W[Y].object),delete W[Y];delete M[F]}}delete n[J.id]}function L(J){for(let B in n){let H=n[B];for(let M in H){let F=H[M];if(F[J.id]===void 0)continue;let W=F[J.id];for(let Y in W)h(W[Y].object),delete W[Y];delete F[J.id]}}}function y(J){for(let B in n){let H=n[B],M=J.isInstancedMesh===!0?J.id:0,F=H[M];if(F!==void 0){for(let W in F){let Y=F[W];for(let $ in Y)h(Y[$].object),delete Y[$];delete F[W]}delete H[M],Object.keys(H).length===0&&delete n[B]}}}function S(){V(),a=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:V,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:L,initAttributes:d,enableAttribute:g,disableUnusedAttributes:R}}function vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Fn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let y=L===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Rn&&L!==On&&!y&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:d,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:v,maxSamples:T,samples:E}}function bx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,d=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let R=r?0:n,N=R*4,v=m.clippingState||null;l.value=v,v=h(x,u,N,p);for(let T=0;T!==N;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,x){let d=f!==null?f.length:0,g=null;if(d!==0){if(g=l.value,x!==!0||g===null){let m=p+d*4,R=u.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<m)&&(g=new Float32Array(m));for(let N=0,v=p;N!==d;++N,v+=4)a.copy(f[N]).applyMatrix4(R,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,g}}var Rr=4,Sx=6,wx=20,Tx=256,La=new ts,cd=new je,yh=null,vh=0,Mh=0,bh=!1,Ax=new ne,Ns=new ne,Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ax}=r;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,vh,Mh),this._renderer.xr.enabled=bh,e.scissorTest=!1,Er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:ti,format:Fn,colorSpace:gn,depthBuffer:!1},s=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ex(r)),this._blurMaterial=Cx(r,e,t),this._ggxMaterial=Rx(r,e,t)}return s}_compileMaterial(e){let t=new ut(new Pt,e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(cd),f.toneMapping=jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new $n,new Un({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,g=d.material,m=!1,R=e.background;R?R.isColor&&(g.color.copy(R),e.background=null,m=!0):(g.color.copy(cd),m=!0);for(let N=0;N<6;N++){let v=N%3;v===0?(l.up.set(0,c[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[N],r.y,r.z)):v===1?(l.up.set(0,0,c[N]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[N],r.z)):(l.up.set(0,c[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[N]));let T=this._cubeSize;Er(s,v*T,N>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(d,l),f.render(e,l)}f.toneMapping=p,f.autoClear=u,e.background=R}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,p=f*u,{_lodMax:x}=this,d=this._sizeLods[n],g=3*d*(n>x-Rr?n-x+Rr:0),m=4*(this._cubeSize-d);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,Er(r,g,m,3*d,2*d),s.setRenderTarget(r),s.render(o,La),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Er(e,g,m,3*d,2*d),s.setRenderTarget(e),s.render(o,La)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Rr?s-this._lodMax+Rr:0),u=4*(this._cubeSize-h);Er(t,f,u,3*h,2*h),a.setRenderTarget(t),a.render(l,La)}};function Ex(i){let e=[],t=[],n=i,s=i-Rr+1+Sx;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,x=new Float32Array(p*u*f),d=new Float32Array(p*u*f);for(let m=0;m<f;m++){let R=m%3*2/3-1,N=m>2?0:-1,v=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];x.set(v,p*u*m);for(let T=0;T<u;T++){let E=h[T*2]*2-1,L=h[T*2+1]*2-1;m===0?Ns.set(1,L,E):m===1?Ns.set(-E,1,-L):m===2?Ns.set(-E,L,1):m===3?Ns.set(-1,L,-E):m===4?Ns.set(-E,-1,L):Ns.set(E,L,-1),Ns.toArray(d,(m*u+T)*p)}}let g=new Pt;g.setAttribute("position",new pt(x,p)),g.setAttribute("outputDirection",new pt(d,p)),t.push(new ut(g,null)),n>Rr&&n--}return{lodMeshes:t,sizeLods:e}}function hd(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rx(i,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Cx(i,e,t){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:wx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ud(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function fd(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Vl=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:gi});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ht),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===$o||p===jo)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let d=new Vl(x.height);return d.fromEquirectangularTexture(i,u),e.set(u,d),u.addEventListener("dispose",c),o(d.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,x=p===$o||p===jo,d=p===is||p===Is;if(x||d){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ir(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let R=u.image;return x&&R&&R.height>0||d&&R&&l(R)?(n===null&&(n=new Ir(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===$o?u.mapping=is:p===jo&&(u.mapping=Is),u}function l(u){let p=0,x=6;for(let d=0;d<x;d++)u[d]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,x=f.attributes.position,d=0;if(x===void 0)return;if(p!==null){let R=p.array;d=p.version;for(let N=0,v=R.length;N<v;N+=3){let T=R[N+0],E=R[N+1],L=R[N+2];u.push(T,E,E,L,L,T)}}else{let R=x.array;d=x.version;for(let N=0,v=R.length/3-1;N<v;N+=3){let T=N+0,E=N+1,L=N+2;u.push(T,E,E,L,L,T)}}let g=new(x.count>=65535?ia:na)(u,1);g.version=d;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Nx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let d=0;for(let g=0;g<p;g++)d+=u[g];t.update(d,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],N=0;p===!0&&(N=1),x===!0&&(N=2),d===!0&&(N=3);let v=o.attributes.position.count*N,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*f),L=new Qr(E,v,T,f);L.type=On,L.needsUpdate=!0;let y=N*4;for(let V=0;V<f;V++){let J=g[V],B=m[V],H=R[V],M=v*T*4*V;for(let F=0;F<J.count;F++){let W=F*y;p===!0&&(s.fromBufferAttribute(J,F),E[M+W+0]=s.x,E[M+W+1]=s.y,E[M+W+2]=s.z,E[M+W+3]=0),x===!0&&(s.fromBufferAttribute(B,F),E[M+W+4]=s.x,E[M+W+5]=s.y,E[M+W+6]=s.z,E[M+W+7]=0),d===!0&&(s.fromBufferAttribute(H,F),E[M+W+8]=s.x,E[M+W+9]=s.y,E[M+W+10]=s.z,E[M+W+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new tt(v,T)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<c.length;d++)p+=c[d];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ox(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Fx={[$c]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Bx(i,e,t,n,s,r){let a=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Pt;c.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let h=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ut(c,h),u=new ts(-1,1,1,-1,0,1),p=null,x=null,d=!1,g,m=null,R=[],N=!1;this.setSize=function(v,T){a.setSize(v,T),o!==null&&o.setSize(v,T),l!==null&&l.setSize(v,T);for(let E=0;E<R.length;E++){let L=R[E];L.setSize&&L.setSize(v,T)}},this.setEffects=function(v){R=v,N=R.length>0&&R[0].isRenderPass===!0;let T=a.width,E=a.height;R.length>0&&o===null&&(o=new wn(T,E,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new wn(T,E,{type:ti,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<R.length;L++){let y=R[L];y.setSize&&y.setSize(T,E)}},this.begin=function(v,T){if(d||v.toneMapping===jn&&R.length===0)return!1;if(m=T,T!==null){let E=T.width,L=T.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return N===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=jn,!0},this.hasRenderPass=function(){return N},this.end=function(v,T){v.toneMapping=g,d=!0;let E=a,L=o;for(let y=0;y<R.length;y++){let S=R[y];S.enabled!==!1&&(S.render(v,L,E,T),S.needsSwap!==!1&&(E=L,L=L===o?l:o))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,h.defines={},ot.getTransfer(p)===_t&&(h.defines.SRGB_TRANSFER="");let y=Fx[x];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(m),v.render(f,u),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Pd=new Jt,Th=new Qi(1,1),Nd=new Qr,Dd=new Do,Ud=new la,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),jt(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),jt(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),jt(t,n)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=t.isReversedDepthBuffer()?Bl:Fl,r=Th):r=Pd,t.setTexture2D(e||r,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dd,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ud,s)}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function s_(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Vx;case 35666:return Hx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function o_(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function l_(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function c_(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h_(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u_(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f_(i,e){i.uniform1iv(this.addr,e)}function d_(i,e){i.uniform2iv(this.addr,e)}function p_(i,e){i.uniform3iv(this.addr,e)}function m_(i,e){i.uniform4iv(this.addr,e)}function g_(i,e){i.uniform1uiv(this.addr,e)}function x_(i,e){i.uniform2uiv(this.addr,e)}function __(i,e){i.uniform3uiv(this.addr,e)}function y_(i,e){i.uniform4uiv(this.addr,e)}function v_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Th:a=Pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dd,r[a])}function b_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ud,r[a])}function S_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nd,r[a])}function w_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w_(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_d(t,c===void 0?new Ah(o,i,e):new Eh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Rh(o),_d(t,f)),t=f}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);T_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A_=37297,E_=0;function R_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vd=new it;function C_(i){ot._getMatrix(vd,ot.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R_(i.getShaderSource(e),o)}else return r}function I_(i,e){let t=C_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var L_={[$c]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[Ma]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function P_(i,e){let t=L_[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new ne;function N_(){ot.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function U_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(F_,z_)}var B_=new Map;function z_(i,e){let t=at[e];if(t===void 0){let n=B_.get(e);if(n!==void 0)t=at[n],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ch(t)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(k_,V_)}function V_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var H_={[Rs]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function G_(i){return H_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[is]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function X_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":W_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var q_={[Is]:"ENVMAP_MODE_REFRACTION"};function Y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function J_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G_(t),c=X_(t),h=Y_(t),f=Z_(t),u=J_(t),p=D_(t),x=U_(r),d=s.createProgram(),g,m,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(g=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?at.tonemapping_pars_fragment:"",t.toneMapping!==jn?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Ch(a),a=bd(a,t),a=Sd(a,t),o=Ch(o),o=bd(o,t),o=Sd(o,t),a=wd(a),o=wd(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let N=R+g+a,v=R+m+o,T=yd(s,s.VERTEX_SHADER,N),E=yd(s,s.FRAGMENT_SHADER,v);s.attachShader(d,T),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function L(J){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",H=s.getShaderInfoLog(T)||"",M=s.getShaderInfoLog(E)||"",F=B.trim(),W=H.trim(),Y=M.trim(),$=!0,Q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,T,E);else{let G=Md(s,T,"vertex"),ie=Md(s,E,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+F+`
`+G+`
`+ie)}else F!==""?$e("WebGLProgram: Program Info Log:",F):(W===""||Y==="")&&(Q=!1);Q&&(J.diagnostics={runnable:$,programLog:F,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(T),s.deleteShader(E),y=new Cr(s,d),S=O_(s,d)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(d,A_)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=E,this}var j_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function Q_(i){return i===rs||i===Ea||i===Ra}function ey(i,e,t,n,s,r){let a=new ea,o=new Ih,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,S,V,J,B,H){let M=J.fog,F=B.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?J.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=e.get(y.envMap||W,Y),Q=$&&$.mapping===ba?$.image.height:null,G=p[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=ie!==void 0?ie.length:0,O=0;F.morphAttributes.position!==void 0&&(O=1),F.morphAttributes.normal!==void 0&&(O=2),F.morphAttributes.color!==void 0&&(O=3);let ae,C,z,b;if(G){let wt=_i[G];ae=wt.vertexShader,C=wt.fragmentShader}else{ae=y.vertexShader,C=y.fragmentShader;let wt=o.getVertexShaderStage(y),mt=o.getFragmentShaderStage(y);o.update(y,wt,mt),z=wt.id,b=mt.id}let P=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),k=B.isInstancedMesh===!0,j=B.isBatchedMesh===!0,fe=!!y.map,le=!!y.matcap,oe=!!$,ce=!!y.aoMap,be=!!y.lightMap,Z=!!y.bumpMap&&y.wireframe===!1,me=!!y.normalMap,_e=!!y.displacementMap,ve=!!y.emissiveMap,pe=!!y.metalnessMap,Ee=!!y.roughnessMap,U=y.anisotropy>0,Ae=y.clearcoat>0,Se=y.dispersion>0,I=y.retroreflectivity>0,_=y.iridescence>0,q=y.sheen>0,A=y.transmission>0,X=U&&!!y.anisotropyMap,ge=Ae&&!!y.clearcoatMap,de=Ae&&!!y.clearcoatNormalMap,se=Ae&&!!y.clearcoatRoughnessMap,re=_&&!!y.iridescenceMap,Me=_&&!!y.iridescenceThicknessMap,Re=q&&!!y.sheenColorMap,we=q&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,De=!!y.specularColorMap,Fe=!!y.specularIntensityMap,Xe=A&&!!y.transmissionMap,K=A&&!!y.thicknessMap,Ie=!!y.gradientMap,ye=!!y.alphaMap,Ne=y.alphaTest>0,Be=!!y.alphaHash,Te=!!y.extensions,Ze=jn;y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let qe={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:C,defines:y.defines,customVertexShaderID:z,customFragmentShaderID:b,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:j,batchingColor:j&&B._colorsTexture!==null,instancing:k,instancingColor:k&&B.instanceColor!==null,instancingMorph:k&&B.morphTexture!==null,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:fe,matcap:le,envMap:oe,envMapMode:oe&&$.mapping,envMapCubeUVHeight:Q,aoMap:ce,lightMap:be,bumpMap:Z,normalMap:me,displacementMap:_e,emissiveMap:ve,normalMapObjectSpace:me&&y.normalMapType===qf,normalMapTangentSpace:me&&y.normalMapType===Ia,packedNormalMap:me&&y.normalMapType===Ia&&Q_(y.normalMap.format),metalnessMap:pe,roughnessMap:Ee,anisotropy:U,anisotropyMap:X,clearcoat:Ae,clearcoatMap:ge,clearcoatNormalMap:de,clearcoatRoughnessMap:se,dispersion:Se,retroreflection:I,iridescence:_,iridescenceMap:re,iridescenceThicknessMap:Me,sheen:q,sheenColorMap:Re,sheenRoughnessMap:we,specularMap:Ce,specularColorMap:De,specularIntensityMap:Fe,transmission:A,transmissionMap:Xe,thicknessMap:K,gradientMap:Ie,opaque:y.transparent===!1&&y.blending===br&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ne,alphaHash:Be,combine:y.combine,mapUv:fe&&x(y.map.channel),aoMapUv:ce&&x(y.aoMap.channel),lightMapUv:be&&x(y.lightMap.channel),bumpMapUv:Z&&x(y.bumpMap.channel),normalMapUv:me&&x(y.normalMap.channel),displacementMapUv:_e&&x(y.displacementMap.channel),emissiveMapUv:ve&&x(y.emissiveMap.channel),metalnessMapUv:pe&&x(y.metalnessMap.channel),roughnessMapUv:Ee&&x(y.roughnessMap.channel),anisotropyMapUv:X&&x(y.anisotropyMap.channel),clearcoatMapUv:ge&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(y.sheenRoughnessMap.channel),specularMapUv:Ce&&x(y.specularMap.channel),specularColorMapUv:De&&x(y.specularColorMap.channel),specularIntensityMapUv:Fe&&x(y.specularIntensityMap.channel),transmissionMapUv:Xe&&x(y.transmissionMap.channel),thicknessMapUv:K&&x(y.thicknessMap.channel),alphaMapUv:ye&&x(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||U),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(fe||ye),fog:!!M,useFog:y.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:D,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:O,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:fe&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)S.push(V),S.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(m(S,y),R(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function R(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function N(y){let S=p[y.type],V;if(S){let J=_i[S];V=ad.clone(J.uniforms)}else V=y.uniforms;return V}function v(y,S){let V=h.get(S);return V!==void 0?++V.usedTimes:(V=new $_(i,S,y,s),c.push(V),h.set(S,V)),V}function T(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function L(){o.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:N,acquireProgram:v,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:L}}function ty(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,d,g,m){let R=i[e];return R===void 0?(R={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:d,renderOrder:u.renderOrder,z:g,group:m},i[e]=R):(R.id=u.id,R.object=u,R.geometry=p,R.material=x,R.materialVariant=a(u),R.groupOrder=d,R.renderOrder=u.renderOrder,R.z=g,R.group=m),e++,R}function l(u,p,x,d,g,m,R){R.reversedDepth===!0&&(g=-g);let N=o(u,p,x,d,g,m);x.transmission>0?n.push(N):x.transparent===!0?s.push(N):t.push(N)}function c(u,p,x,d,g,m){let R=o(u,p,x,d,g,m);x.transmission>0?n.unshift(R):x.transparent===!0?s.unshift(R):t.unshift(R)}function h(u,p){t.length>1&&t.sort(u||ny),n.length>1&&n.sort(p||Ad),s.length>1&&s.sort(p||Ad)}function f(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new je};break;case"SpotLight":t={position:new ne,direction:new ne,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ay=0;function oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ly(i){let e=new sy,t=ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);let s=new ne,r=new Qe,a=new Qe;function o(c){let h=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,x=0,d=0,g=0,m=0,R=0,N=0,v=0,T=0,E=0,L=0,y=0,S=0,V=0;c.sort(oy);for(let B=0,H=c.length;B<H;B++){let M=c[B],F=M.color,W=M.intensity,Y=M.distance,$=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===rs?$=M.shadow.map.texture:$=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)h+=F.r*W,f+=F.g*W,u+=F.b*W;else if(M.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(M.sh.coefficients[Q],W);V++}else if(M.isSunLight){let Q=e.get(M);if(Q.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,ie=t.get(M);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=$;let ee=G.getViewportCount();for(let O=0;O<ee;O++)n.sunShadowMatrix[d+O]=G.getMatrix(O),n.sunShadowCascade[d+O]=G._cascadeData[O];d+=ee,x++}n.sun[p]=Q,p++}else if(M.isDirectionalLight){let Q=e.get(M);if(Q.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,ie=t.get(M);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=M.shadow.matrix,T++}n.directional[g]=Q,g++}else if(M.isSpotLight){let Q=e.get(M);Q.position.setFromMatrixPosition(M.matrixWorld),Q.color.copy(F).multiplyScalar(W),Q.distance=Y,Q.coneCos=Math.cos(M.angle),Q.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),Q.decay=M.decay,n.spot[R]=Q;let G=M.shadow;if(M.map&&(n.spotLightMap[y]=M.map,y++,G.updateMatrices(M),M.castShadow&&S++),n.spotLightMatrix[R]=G.matrix,M.castShadow){let ie=t.get(M);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,n.spotShadow[R]=ie,n.spotShadowMap[R]=$,L++}R++}else if(M.isRectAreaLight){let Q=e.get(M);Q.color.copy(F).multiplyScalar(W),Q.halfWidth.set(M.width*.5,0,0),Q.halfHeight.set(0,M.height*.5,0),n.rectArea[N]=Q,N++}else if(M.isPointLight){let Q=e.get(M);if(Q.color.copy(M.color).multiplyScalar(M.intensity),Q.distance=M.distance,Q.decay=M.decay,M.castShadow){let G=M.shadow,ie=t.get(M);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,ie.shadowCameraNear=G.camera.near,ie.shadowCameraFar=G.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=M.shadow.matrix,E++}n.point[m]=Q,m++}else if(M.isHemisphereLight){let Q=e.get(M);Q.skyColor.copy(M.color).multiplyScalar(W),Q.groundColor.copy(M.groundColor).multiplyScalar(W),n.hemi[v]=Q,v++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let J=n.hash;(J.sunLength!==p||J.directionalLength!==g||J.pointLength!==m||J.spotLength!==R||J.rectAreaLength!==N||J.hemiLength!==v||J.numSunShadows!==x||J.numDirectionalShadows!==T||J.numPointShadows!==E||J.numSpotShadows!==L||J.numSpotMaps!==y||J.numLightProbes!==V)&&(n.sun.length=p,n.directional.length=g,n.spot.length=R,n.rectArea.length=N,n.point.length=m,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=L,n.spotShadowMap.length=L,n.spotLightMatrix.length=L+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=V,J.sunLength=p,J.directionalLength=g,J.pointLength=m,J.spotLength=R,J.rectAreaLength=N,J.hemiLength=v,J.numSunShadows=x,J.numDirectionalShadows=T,J.numPointShadows=E,J.numSpotShadows=L,J.numSpotMaps=y,J.numLightProbes=V,n.version=ay++)}function l(c,h){let f=0,u=0,p=0,x=0,d=0,g=0,m=h.matrixWorldInverse;for(let R=0,N=c.length;R<N;R++){let v=c[R];if(v.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(v.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(v.isRectAreaLight){let T=n.rectArea[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Rd(i){let e=new ly(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function cy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rd(i),e.set(s,[o])):r>=a.length?(o=new Rd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`,fy=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],dy=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],Cd=new Qe,Pa=new ne,wh=new ne;function py(i,e,t){let n=new pr,s=new tt,r=new tt,a=new St,o=new zo,l=new ko,c={},h=t.maxTextureSize,f={[mi]:nn,[nn]:mi,[sn]:sn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Pt;x.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new ut(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let m=this.type;this.render=function(E,L,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===bf&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let S=i.getRenderTarget(),V=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),B=i.state;B.setBlending(gi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=m!==this.type;H&&L.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(F=>F.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,F=E.length;M<F;M++){let W=E[M],Y=W.shadow;if(Y===void 0){$e("WebGLShadowMap:",W,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let $=Y.getFrameExtents();s.multiply($),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,Y.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Q,Y.map===null||H===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Mr){if(W.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new wn(s.x,s.y,{format:rs,type:ti,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),Y.map.texture.name=W.name+".shadowMap",Y.map.depthTexture=new Qi(s.x,s.y,On),Y.map.depthTexture.name=W.name+".shadowMapDepth",Y.map.depthTexture.format=hi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Vt,Y.map.depthTexture.magFilter=Vt}else W.isPointLight?(Y.map=new Vl(s.x),Y.map.depthTexture=new Fo(s.x,ei)):(Y.map=new wn(s.x,s.y),Y.map.depthTexture=new Qi(s.x,s.y,ei)),Y.map.depthTexture.name=W.name+".shadowMap",Y.map.depthTexture.format=hi,this.type===Rs?(Y.map.depthTexture.compareFunction=Q?Bl:Fl,Y.map.depthTexture.minFilter=Ht,Y.map.depthTexture.magFilter=Ht):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Vt,Y.map.depthTexture.magFilter=Vt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let G=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();W.isPointLight!==!0&&Y.updateMatrices(W,y);for(let ie=0;ie<G;ie++){let ee=Y.getCamera(ie);if(W.isPointLight){let O=Y.camera,ae=Y.matrix,C=W.distance||O.far;C!==O.far&&(O.far=C,O.updateProjectionMatrix()),Pa.setFromMatrixPosition(W.matrixWorld),O.position.copy(Pa),wh.copy(O.position),wh.add(fy[ie]),O.up.copy(dy[ie]),O.lookAt(wh),O.updateMatrixWorld(),ae.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Cd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Cd,O.coordinateSystem,O.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(Y.map),i.clear());let O=Y.getViewport(ie);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),B.viewport(a)}n=Y.getFrustum(ie),v(L,y,ee,W,this.type)}Y.isPointLightShadow!==!0&&this.type===Mr&&R(Y,y),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,V,J)};function R(E,L){let y=e.update(d);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new wn(s.x,s.y,{format:rs,type:ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,y,u,d,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,y,p,d,null)}function N(E,L,y,S){let V=null,J=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(J!==void 0)V=J;else if(V=y.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let B=V.uuid,H=L.uuid,M=c[B];M===void 0&&(M={},c[B]=M);let F=M[H];F===void 0&&(F=V.clone(),M[H]=F,L.addEventListener("dispose",T)),V=F}if(V.visible=L.visible,V.wireframe=L.wireframe,S===Mr?V.side=L.shadowSide!==null?L.shadowSide:L.side:V.side=L.shadowSide!==null?L.shadowSide:f[L.side],V.alphaMap=L.alphaMap,V.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,V.map=L.map,V.clipShadows=L.clipShadows,V.clippingPlanes=L.clippingPlanes,V.clipIntersection=L.clipIntersection,V.displacementMap=L.displacementMap,V.displacementScale=L.displacementScale,V.displacementBias=L.displacementBias,V.wireframeLinewidth=L.wireframeLinewidth,V.linewidth=L.linewidth,y.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let B=i.properties.get(V);B.light=y}return V}function v(E,L,y,S,V){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===Mr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let H=e.update(E),M=E.material;if(Array.isArray(M)){let F=H.groups;for(let W=0,Y=F.length;W<Y;W++){let $=F[W],Q=M[$.materialIndex];if(Q&&Q.visible){let G=N(E,Q,S,V);E.onBeforeShadow(i,E,L,y,H,G,$),i.renderBufferDirect(y,null,H,G,E,$),E.onAfterShadow(i,E,L,y,H,G,$)}}}else if(M.visible){let F=N(E,M,S,V);E.onBeforeShadow(i,E,L,y,H,F,null),i.renderBufferDirect(y,null,H,F,E,null),E.onAfterShadow(i,E,L,y,H,F,null)}}let B=E.children;for(let H=0,M=B.length;H<M;H++)v(B[H],L,y,S,V)}function T(E){E.target.removeEventListener("dispose",T);for(let y in c){let S=c[y],V=E.target.uuid;V in S&&(S[V].dispose(),delete S[V])}}}function my(i,e){function t(){let K=!1,Ie=new St,ye=null,Ne=new St(0,0,0,0);return{setMask:function(Be){ye!==Be&&!K&&(i.colorMask(Be,Be,Be,Be),ye=Be)},setLocked:function(Be){K=Be},setClear:function(Be,Te,Ze,qe,wt){wt===!0&&(Be*=qe,Te*=qe,Ze*=qe),Ie.set(Be,Te,Ze,qe),Ne.equals(Ie)===!1&&(i.clearColor(Be,Te,Ze,qe),Ne.copy(Ie))},reset:function(){K=!1,ye=null,Ne.set(-1,0,0,0)}}}function n(){let K=!1,Ie=!1,ye=null,Ne=null,Be=null;return{setReversed:function(Te){if(Ie!==Te){let Ze=e.get("EXT_clip_control");Te?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ie=Te;let qe=Be;Be=null,this.setClear(qe)}},getReversed:function(){return Ie},setTest:function(Te){Te?P(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Te){ye!==Te&&!K&&(i.depthMask(Te),ye=Te)},setFunc:function(Te){if(Ie&&(Te=id[Te]),Ne!==Te){switch(Te){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Te}},setLocked:function(Te){K=Te},setClear:function(Te){Be!==Te&&(Be=Te,Ie&&(Te=1-Te),i.clearDepth(Te))},reset:function(){K=!1,ye=null,Ne=null,Be=null,Ie=!1}}}function s(){let K=!1,Ie=null,ye=null,Ne=null,Be=null,Te=null,Ze=null,qe=null,wt=null;return{setTest:function(mt){K||(mt?P(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(mt){Ie!==mt&&!K&&(i.stencilMask(mt),Ie=mt)},setFunc:function(mt,Qt,ri){(ye!==mt||Ne!==Qt||Be!==ri)&&(i.stencilFunc(mt,Qt,ri),ye=mt,Ne=Qt,Be=ri)},setOp:function(mt,Qt,ri){(Te!==mt||Ze!==Qt||qe!==ri)&&(i.stencilOp(mt,Qt,ri),Te=mt,Ze=Qt,qe=ri)},setLocked:function(mt){K=mt},setClear:function(mt){wt!==mt&&(i.clearStencil(mt),wt=mt)},reset:function(){K=!1,Ie=null,ye=null,Ne=null,Be=null,Te=null,Ze=null,qe=null,wt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],d=null,g=!1,m=null,R=null,N=null,v=null,T=null,E=null,L=null,y=new je(0,0,0),S=0,V=!1,J=null,B=null,H=null,M=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,$=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=$>=1):Q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=$>=2);let G=null,ie={},ee=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),ae=new St().fromArray(ee),C=new St().fromArray(O);function z(K,Ie,ye,Ne){let Be=new Uint8Array(4),Te=i.createTexture();i.bindTexture(K,Te),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ye;Ze++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Ie+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Te}let b={};b[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),b[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),b[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),b[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(i.DEPTH_TEST),a.setFunc(rr),Z(!1),me(qc),P(i.CULL_FACE),ce(gi);function P(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function D(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function k(K,Ie){return u[K]!==Ie?(i.bindFramebuffer(K,Ie),u[K]=Ie,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ie),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function j(K,Ie){let ye=x,Ne=!1;if(K){ye=p.get(Ie),ye===void 0&&(ye=[],p.set(Ie,ye));let Be=K.textures;if(ye.length!==Be.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ze=Be.length;Te<Ze;Te++)ye[Te]=i.COLOR_ATTACHMENT0+Te;ye.length=Be.length,Ne=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ye)}function fe(K){return d!==K?(i.useProgram(K),d=K,!0):!1}let le={[Cs]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};le[Af]=i.MIN,le[Ef]=i.MAX;let oe={[Rf]:i.ZERO,[Cf]:i.ONE,[If]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(K,Ie,ye,Ne,Be,Te,Ze,qe,wt,mt){if(K===gi){g===!0&&(D(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),K!==Sf){if(K!==m||mt!==V){if((R!==Cs||T!==Cs)&&(i.blendEquation(i.FUNC_ADD),R=Cs,T=Cs),mt)switch(K){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",K);break}else switch(K){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",K);break}N=null,v=null,E=null,L=null,y.set(0,0,0),S=0,m=K,V=mt}return}Be=Be||Ie,Te=Te||ye,Ze=Ze||Ne,(Ie!==R||Be!==T)&&(i.blendEquationSeparate(le[Ie],le[Be]),R=Ie,T=Be),(ye!==N||Ne!==v||Te!==E||Ze!==L)&&(i.blendFuncSeparate(oe[ye],oe[Ne],oe[Te],oe[Ze]),N=ye,v=Ne,E=Te,L=Ze),(qe.equals(y)===!1||wt!==S)&&(i.blendColor(qe.r,qe.g,qe.b,wt),y.copy(qe),S=wt),m=K,V=!1}function be(K,Ie){K.side===sn?D(i.CULL_FACE):P(i.CULL_FACE);let ye=K.side===nn;Ie&&(ye=!ye),Z(ye),K.blending===br&&K.transparent===!1?ce(gi):ce(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Ne=K.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),ve(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(K){J!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),J=K)}function me(K){K!==vf?(P(i.CULL_FACE),K!==B&&(K===qc?i.cullFace(i.BACK):K===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),B=K}function _e(K){K!==H&&(Y&&i.lineWidth(K),H=K)}function ve(K,Ie,ye){K?(P(i.POLYGON_OFFSET_FILL),(M!==Ie||F!==ye)&&(M=Ie,F=ye,a.getReversed()&&(Ie=-Ie),i.polygonOffset(Ie,ye))):D(i.POLYGON_OFFSET_FILL)}function pe(K){K?P(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function Ee(K){K===void 0&&(K=i.TEXTURE0+W-1),G!==K&&(i.activeTexture(K),G=K)}function U(K,Ie,ye){ye===void 0&&(G===null?ye=i.TEXTURE0+W-1:ye=G);let Ne=ie[ye];Ne===void 0&&(Ne={type:void 0,texture:void 0},ie[ye]=Ne),(Ne.type!==K||Ne.texture!==Ie)&&(G!==ye&&(i.activeTexture(ye),G=ye),i.bindTexture(K,Ie||b[K]),Ne.type=K,Ne.texture=Ie)}function Ae(){let K=ie[G];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(K){et("WebGLState:",K)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(K){et("WebGLState:",K)}}function _(){try{i.texSubImage2D(...arguments)}catch(K){et("WebGLState:",K)}}function q(){try{i.texSubImage3D(...arguments)}catch(K){et("WebGLState:",K)}}function A(){try{i.compressedTexSubImage2D(...arguments)}catch(K){et("WebGLState:",K)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(K){et("WebGLState:",K)}}function ge(){try{i.texStorage2D(...arguments)}catch(K){et("WebGLState:",K)}}function de(){try{i.texStorage3D(...arguments)}catch(K){et("WebGLState:",K)}}function se(){try{i.texImage2D(...arguments)}catch(K){et("WebGLState:",K)}}function re(){try{i.texImage3D(...arguments)}catch(K){et("WebGLState:",K)}}function Me(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Re(K,Ie){f[K]!==Ie&&(i.pixelStorei(K,Ie),f[K]=Ie)}function we(K){ae.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),ae.copy(K))}function Ce(K){C.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),C.copy(K))}function De(K,Ie){let ye=c.get(Ie);ye===void 0&&(ye=new WeakMap,c.set(Ie,ye));let Ne=ye.get(K);Ne===void 0&&(Ne=i.getUniformBlockIndex(Ie,K.name),ye.set(K,Ne))}function Fe(K,Ie){let Ne=c.get(Ie).get(K);l.get(Ie)!==Ne&&(i.uniformBlockBinding(Ie,Ne,K.__bindingPointIndex),l.set(Ie,Ne))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,ie={},u={},p=new WeakMap,x=[],d=null,g=!1,m=null,R=null,N=null,v=null,T=null,E=null,L=null,y=new je(0,0,0),S=0,V=!1,J=null,B=null,H=null,M=null,F=null,ae.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:P,disable:D,bindFramebuffer:k,drawBuffers:j,useProgram:fe,setBlending:ce,setMaterial:be,setFlipSided:Z,setCullFace:me,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:pe,activeTexture:Ee,bindTexture:U,unbindTexture:Ae,compressedTexImage2D:Se,compressedTexImage3D:I,texImage2D:se,texImage3D:re,pixelStorei:Re,getParameter:Me,updateUBOMapping:De,uniformBlockBinding:Fe,texStorage2D:ge,texStorage3D:de,texSubImage2D:_,texSubImage3D:q,compressedTexSubImage2D:A,compressedTexSubImage3D:X,scissor:we,viewport:Ce,reset:Xe}}function gy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,f=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,_){return x?new OffscreenCanvas(I,_):lr("canvas")}function g(I,_,q){let A=1,X=Se(I);if((X.width>q||X.height>q)&&(A=q/Math.max(X.width,X.height)),A<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ge=Math.floor(A*X.width),de=Math.floor(A*X.height);u===void 0&&(u=d(ge,de));let se=_?d(ge,de):u;return se.width=ge,se.height=de,se.getContext("2d").drawImage(I,0,0,ge,de),$e("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ge+"x"+de+")."),se}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),I;return I}function m(I){return I.generateMipmaps}function R(I){i.generateMipmap(I)}function N(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,_,q,A,X,ge=!1){if(I!==null){if(i[I]!==void 0)return i[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;A&&(de=e.get("EXT_texture_norm16"),de||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=_;if(_===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8),q===i.UNSIGNED_SHORT&&de&&(se=de.R16_EXT),q===i.SHORT&&de&&(se=de.R16_SNORM_EXT)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),_===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8),q===i.UNSIGNED_SHORT&&de&&(se=de.RG16_EXT),q===i.SHORT&&de&&(se=de.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_SHORT&&de&&(se=de.RGB16_EXT),q===i.SHORT&&de&&(se=de.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),_===i.RGBA){let re=ge?$r:ot.getTransfer(X);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=re===_t?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&de&&(se=de.RGBA16_EXT),q===i.SHORT&&de&&(se=de.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function T(I,_){let q;return I?_===null||_===ei||_===Tr?q=i.DEPTH24_STENCIL8:_===On?q=i.DEPTH32F_STENCIL8:_===wr&&(q=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===Tr?q=i.DEPTH_COMPONENT24:_===On?q=i.DEPTH_COMPONENT32F:_===wr&&(q=i.DEPTH_COMPONENT16),q}function E(I,_){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vt&&I.minFilter!==Ht?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function L(I){let _=I.target;_.removeEventListener("dispose",L),S(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function y(I){let _=I.target;_.removeEventListener("dispose",y),J(_)}function S(I){let _=n.get(I);if(_.__webglInit===void 0)return;let q=I.source,A=p.get(q);if(A){let X=A[_.__cacheKey];X.usedTimes--,X.usedTimes===0&&V(I),Object.keys(A).length===0&&p.delete(q)}n.remove(I)}function V(I){let _=n.get(I);i.deleteTexture(_.__webglTexture);let q=I.source,A=p.get(q);delete A[_.__cacheKey],a.memory.textures--}function J(I){let _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(_.__webglFramebuffer[A]))for(let X=0;X<_.__webglFramebuffer[A].length;X++)i.deleteFramebuffer(_.__webglFramebuffer[A][X]);else i.deleteFramebuffer(_.__webglFramebuffer[A]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[A])}else{if(Array.isArray(_.__webglFramebuffer))for(let A=0;A<_.__webglFramebuffer.length;A++)i.deleteFramebuffer(_.__webglFramebuffer[A]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let A=0;A<_.__webglColorRenderbuffer.length;A++)_.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[A]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=I.textures;for(let A=0,X=q.length;A<X;A++){let ge=n.get(q[A]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(q[A])}n.remove(I)}let B=0;function H(){B=0}function M(){return B}function F(I){B=I}function W(){let I=B;return I>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function Y(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function $(I,_){let q=n.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let A=I.image;if(A===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{D(q,I,_);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function Q(I,_){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){D(q,I,_);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function G(I,_){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){D(q,I,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function ie(I,_){let q=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&q.__version!==I.version){k(q,I,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let ee={[ci]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[ar]:i.MIRRORED_REPEAT},O={[Vt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Sr]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ae={[Kf]:i.NEVER,[Qf]:i.ALWAYS,[Zf]:i.LESS,[Fl]:i.LEQUAL,[Jf]:i.EQUAL,[Bl]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function C(I,_){if(_.type===On&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ht||_.magFilter===Sr||_.magFilter===Ls||_.magFilter===Qn||_.minFilter===Ht||_.minFilter===Sr||_.minFilter===Ls||_.minFilter===Qn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,O[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,O[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Vt||_.minFilter!==Ls&&_.minFilter!==Qn||_.type===On&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function z(I,_){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",L));let A=_.source,X=p.get(A);X===void 0&&(X={},p.set(A,X));let ge=Y(_);if(ge!==I.__cacheKey){X[ge]===void 0&&(X[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),X[ge].usedTimes++;let de=X[I.__cacheKey];de!==void 0&&(X[I.__cacheKey].usedTimes--,de.usedTimes===0&&V(_)),I.__cacheKey=ge,I.__webglTexture=X[ge].texture}return q}function b(I,_,q){return Math.floor(Math.floor(I/q)/_)}function P(I,_,q,A){let ge=I.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,A,_.data);else{ge.sort((Re,we)=>Re.start-we.start);let de=0;for(let Re=1;Re<ge.length;Re++){let we=ge[de],Ce=ge[Re],De=we.start+we.count,Fe=b(Ce.start,_.width,4),Xe=b(we.start,_.width,4);Ce.start<=De+1&&Fe===Xe&&b(Ce.start+Ce.count-1,_.width,4)===Fe?we.count=Math.max(we.count,Ce.start+Ce.count-we.start):(++de,ge[de]=Ce)}ge.length=de+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Re=0,we=ge.length;Re<we;Re++){let Ce=ge[Re],De=Math.floor(Ce.start/4),Fe=Math.ceil(Ce.count/4),Xe=De%_.width,K=Math.floor(De/_.width),Ie=Fe,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,Xe,K,Ie,ye,q,A,_.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function D(I,_,q){let A=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(A=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(A=i.TEXTURE_3D);let X=z(I,_),ge=_.source;t.bindTexture(A,I.__webglTexture,i.TEXTURE0+q);let de=n.get(ge);if(ge.version!==de.__version||X===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ye=ot.getPrimaries(ot.workingColorSpace),Ne=_.colorSpace===Fi?null:ot.getPrimaries(_.colorSpace),Be=_.colorSpace===Fi||ye===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let re=g(_.image,!1,s.maxTextureSize);re=Ae(_,re);let Me=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),we=v(_.internalFormat,Me,Re,_.normalized,_.colorSpace,_.isVideoTexture);C(A,_);let Ce,De=_.mipmaps,Fe=_.isVideoTexture!==!0,Xe=de.__version===void 0||X===!0,K=ge.dataReady,Ie=E(_,re);if(_.isDepthTexture)we=T(_.format===ss,_.type),Xe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,Me,Re,null));else if(_.isDataTexture)if(De.length>0){Fe&&Xe&&t.texStorage2D(i.TEXTURE_2D,Ie,we,De[0].width,De[0].height);for(let ye=0,Ne=De.length;ye<Ne;ye++)Ce=De[ye],Fe?K&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Me,Re,Ce.data):t.texImage2D(i.TEXTURE_2D,ye,we,Ce.width,Ce.height,0,Me,Re,Ce.data);_.generateMipmaps=!1}else Fe?(Xe&&t.texStorage2D(i.TEXTURE_2D,Ie,we,re.width,re.height),K&&P(_,re,Me,Re)):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,Me,Re,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Fe&&Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,we,De[0].width,De[0].height,re.depth);for(let ye=0,Ne=De.length;ye<Ne;ye++)if(Ce=De[ye],_.format!==Fn)if(Me!==null)if(Fe){if(K)if(_.layerUpdates.size>0){let Be=_h(Ce.width,Ce.height,_.format,_.type);for(let Te of _.layerUpdates){let Ze=Ce.data.subarray(Te*Be/Ce.data.BYTES_PER_ELEMENT,(Te+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Te,Ce.width,Ce.height,1,Me,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,re.depth,Me,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,we,Ce.width,Ce.height,re.depth,0,Ce.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,re.depth,Me,Re,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,we,Ce.width,Ce.height,re.depth,0,Me,Re,Ce.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Fe&&Xe&&t.texStorage2D(i.TEXTURE_2D,Ie,we,De[0].width,De[0].height);for(let ye=0,Ne=De.length;ye<Ne;ye++)Ce=De[ye],_.format!==Fn?Me!==null?Fe?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Me,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,we,Ce.width,Ce.height,0,Ce.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?K&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,Me,Re,Ce.data):t.texImage2D(i.TEXTURE_2D,ye,we,Ce.width,Ce.height,0,Me,Re,Ce.data)}else if(_.isDataArrayTexture)if(Fe){if(Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,we,re.width,re.height,re.depth),K)if(_.layerUpdates.size>0){let ye=_h(re.width,re.height,_.format,_.type);for(let Ne of _.layerUpdates){let Be=re.data.subarray(Ne*ye/re.data.BYTES_PER_ELEMENT,(Ne+1)*ye/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,re.width,re.height,1,Me,Re,Be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Re,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,Me,Re,re.data);else if(_.isData3DTexture)Fe?(Xe&&t.texStorage3D(i.TEXTURE_3D,Ie,we,re.width,re.height,re.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Re,re.data)):t.texImage3D(i.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,Me,Re,re.data);else if(_.isFramebufferTexture){if(Xe)if(Fe)t.texStorage2D(i.TEXTURE_2D,Ie,we,re.width,re.height);else{let ye=re.width,Ne=re.height;for(let Be=0;Be<Ie;Be++)t.texImage2D(i.TEXTURE_2D,Be,we,ye,Ne,0,Me,Re,null),ye>>=1,Ne>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),re.parentNode!==ye){ye.appendChild(re),f.add(_),ye.onpaint=Ne=>{let Be=Ne.changedElements;for(let Te of f)Be.includes(Te.image)&&(Te.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let Be=i.RGBA,Te=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,Te,Ze,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Fe&&Xe){let ye=Se(De[0]);t.texStorage2D(i.TEXTURE_2D,Ie,we,ye.width,ye.height)}for(let ye=0,Ne=De.length;ye<Ne;ye++)Ce=De[ye],Fe?K&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Me,Re,Ce):t.texImage2D(i.TEXTURE_2D,ye,we,Me,Re,Ce);_.generateMipmaps=!1}else if(Fe){if(Xe){let ye=Se(re);t.texStorage2D(i.TEXTURE_2D,Ie,we,ye.width,ye.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Re,re)}else t.texImage2D(i.TEXTURE_2D,0,we,Me,Re,re);m(_)&&R(A),de.__version=ge.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function k(I,_,q){if(_.image.length!==6)return;let A=z(I,_),X=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let ge=n.get(X);if(X.version!==ge.__version||A===!0){t.activeTexture(i.TEXTURE0+q);let de=ot.getPrimaries(ot.workingColorSpace),se=_.colorSpace===Fi?null:ot.getPrimaries(_.colorSpace),re=_.colorSpace===Fi||de===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=_.isCompressedTexture||_.image[0].isCompressedTexture,Re=_.image[0]&&_.image[0].isDataTexture,we=[];for(let Te=0;Te<6;Te++)!Me&&!Re?we[Te]=g(_.image[Te],!0,s.maxCubemapSize):we[Te]=Re?_.image[Te].image:_.image[Te],we[Te]=Ae(_,we[Te]);let Ce=we[0],De=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type),Xe=v(_.internalFormat,De,Fe,_.normalized,_.colorSpace),K=_.isVideoTexture!==!0,Ie=ge.__version===void 0||A===!0,ye=X.dataReady,Ne=E(_,Ce);C(i.TEXTURE_CUBE_MAP,_);let Be;if(Me){K&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Xe,Ce.width,Ce.height);for(let Te=0;Te<6;Te++){Be=we[Te].mipmaps;for(let Ze=0;Ze<Be.length;Ze++){let qe=Be[Ze];_.format!==Fn?De!==null?K?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Xe,qe.width,qe.height,0,qe.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,qe.width,qe.height,De,Fe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Xe,qe.width,qe.height,0,De,Fe,qe.data)}}}else{if(Be=_.mipmaps,K&&Ie){Be.length>0&&Ne++;let Te=Se(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Re){K?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,we[Te].width,we[Te].height,De,Fe,we[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Xe,we[Te].width,we[Te].height,0,De,Fe,we[Te].data);for(let Ze=0;Ze<Be.length;Ze++){let wt=Be[Ze].image[Te].image;K?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,wt.width,wt.height,De,Fe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Xe,wt.width,wt.height,0,De,Fe,wt.data)}}else{K?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,De,Fe,we[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Xe,De,Fe,we[Te]);for(let Ze=0;Ze<Be.length;Ze++){let qe=Be[Ze];K?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,De,Fe,qe.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Xe,De,Fe,qe.image[Te])}}}m(_)&&R(i.TEXTURE_CUBE_MAP),ge.__version=X.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function j(I,_,q,A,X,ge){let de=r.convert(q.format,q.colorSpace),se=r.convert(q.type),re=v(q.internalFormat,de,se,q.normalized,q.colorSpace),Me=n.get(_),Re=n.get(q);if(Re.__renderTarget=_,!Me.__hasExternalTextures){let we=Math.max(1,_.width>>ge),Ce=Math.max(1,_.height>>ge);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,ge,re,we,Ce,_.depth,0,de,se,null):t.texImage2D(X,ge,re,we,Ce,0,de,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,X,Re.__webglTexture,0,pe(_)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,A,X,Re.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){let A=_.depthTexture,X=A&&A.isDepthTexture?A.type:null,ge=T(_.stencilBuffer,X),de=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(_),ge,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(_),ge,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ge,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,I)}else{let A=_.textures;for(let X=0;X<A.length;X++){let ge=A[X],de=r.convert(ge.format,ge.colorSpace),se=r.convert(ge.type),re=v(ge.internalFormat,de,se,ge.normalized,ge.colorSpace);Ee(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(_),re,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(_),re,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,re,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(I,_,q){let A=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(_.depthTexture);if(X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),A){if(X.__webglInit===void 0&&(X.__webglInit=!0,_.depthTexture.addEventListener("dispose",L)),X.__webglTexture===void 0){X.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),C(i.TEXTURE_CUBE_MAP,_.depthTexture);let Me=r.convert(_.depthTexture.format),Re=r.convert(_.depthTexture.type),we;_.depthTexture.format===hi?we=i.DEPTH_COMPONENT24:_.depthTexture.format===ss&&(we=i.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,we,_.width,_.height,0,Me,Re,null)}}else $(_.depthTexture,0);let ge=X.__webglTexture,de=pe(_),se=A?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,re=_.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===hi)Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,se,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,re,se,ge,0);else if(_.depthTexture.format===ss)Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,se,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,re,se,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(I){let _=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let A=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),A){let X=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,A.removeEventListener("dispose",X)};A.addEventListener("dispose",X),_.__depthDisposeCallback=X}_.__boundDepthTexture=A}if(I.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let A=0;A<6;A++)le(_.__webglFramebuffer[A],I,A);else{let A=I.texture.mipmaps;A&&A.length>0?le(_.__webglFramebuffer[0],I,0):le(_.__webglFramebuffer,I,0)}else if(q){_.__webglDepthbuffer=[];for(let A=0;A<6;A++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[A]),_.__webglDepthbuffer[A]===void 0)_.__webglDepthbuffer[A]=i.createRenderbuffer(),fe(_.__webglDepthbuffer[A],I,!1);else{let X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer[A];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ge)}}else{let A=I.texture.mipmaps;if(A&&A.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),fe(_.__webglDepthbuffer,I,!1);else{let X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,_,q){let A=n.get(I);_!==void 0&&j(A.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&oe(I)}function be(I){let _=I.texture,q=n.get(I),A=n.get(_);I.addEventListener("dispose",y);let X=I.textures,ge=I.isWebGLCubeRenderTarget===!0,de=X.length>1;if(de||(A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture()),A.__version=_.version,a.memory.textures++),ge){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let re=0;re<_.mipmaps.length;re++)q.__webglFramebuffer[se][re]=i.createFramebuffer()}else q.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)q.__webglFramebuffer[se]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(de)for(let se=0,re=X.length;se<re;se++){let Me=n.get(X[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<X.length;se++){let re=X[se];q.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Me=r.convert(re.format,re.colorSpace),Re=r.convert(re.type),we=v(re.internalFormat,Me,Re,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),Ce=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,q.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture),C(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let re=0;re<_.mipmaps.length;re++)j(q.__webglFramebuffer[se][re],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else j(q.__webglFramebuffer[se],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&R(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let se=0,re=X.length;se<re;se++){let Me=X[se],Re=n.get(Me),we=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,Re.__webglTexture),C(we,Me),j(q.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+se,we,0),m(Me)&&R(we)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,A.__webglTexture),C(se,_),_.mipmaps&&_.mipmaps.length>0)for(let re=0;re<_.mipmaps.length;re++)j(q.__webglFramebuffer[re],I,_,i.COLOR_ATTACHMENT0,se,re);else j(q.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,se,0);m(_)&&R(se),t.unbindTexture()}I.depthBuffer&&oe(I)}function Z(I){let _=I.textures;for(let q=0,A=_.length;q<A;q++){let X=_[q];if(m(X)){let ge=N(I),de=n.get(X).__webglTexture;t.bindTexture(ge,de),R(ge),t.unbindTexture()}}}let me=[],_e=[];function ve(I){if(I.samples>0){if(Ee(I)===!1){let _=I.textures,q=I.width,A=I.height,X=i.COLOR_BUFFER_BIT,ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(I),se=_.length>1;if(se)for(let Me=0;Me<_.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let re=I.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Me=0;Me<_.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Re=n.get(_[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,q,A,0,0,q,A,X,i.NEAREST),l===!0&&(me.length=0,_e.length=0,me.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(me.push(ge),_e.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<_.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Re=n.get(_[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){let _=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function U(I){let _=a.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function Ae(I,_){let q=I.colorSpace,A=I.format,X=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==gn&&q!==Fi&&(ot.getTransfer(q)===_t?(A!==Fn||X!==Rn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),_}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.getTextureUnits=M,this.setTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=G,this.setTextureCube=ie,this.rebindTextures=ce,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function xy(i,e){function t(n,s=Fi){let r,a=ot.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Fn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Sa||n===wa||n===Ta||n===Aa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===Ea||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Pl||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Ra||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:_y,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new da(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,d=typeof XRWebGLBinding<"u",g=new Ph,m={},R=t.getContextAttributes(),N=null,v=null,T=[],E=[],L=new tt,y=null,S=null,V=new Kt;V.viewport=new St;let J=new Kt;J.viewport=new St;let B=[V,J],H=new Zo,M=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let P=T[b];return P===void 0&&(P=new ur,T[b]=P),P.getTargetRaySpace()},this.getControllerGrip=function(b){let P=T[b];return P===void 0&&(P=new ur,T[b]=P),P.getGripSpace()},this.getHand=function(b){let P=T[b];return P===void 0&&(P=new ur,T[b]=P),P.getHandSpace()};function W(b){let P=E.indexOf(b.inputSource);if(P===-1)return;let D=T[P];D!==void 0&&(D.update(b.inputSource,b.frame,c||a),D.dispatchEvent({type:b.type,data:b.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let b=0;b<T.length;b++){let P=E[b];P!==null&&(E[b]=null,T[b].disconnect(P))}M=null,F=null,g.reset();for(let b in m)delete m[b];if(e.setRenderTarget(N),p=null,u=null,f=null,s=null,v=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(L.width,L.height,!1),S!==null){let b=S.camera;b.fov=S.fov,b.zoom=S.zoom,b.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){r=b,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){o=b,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(b){c=b},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&d&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(b){if(s=b,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),R.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(L),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,k=null,j=null;R.depth&&(j=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=R.stencil?ss:hi,k=R.stencil?Tr:ei);let fe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new wn(u.textureWidth,u.textureHeight,{format:Fn,type:Rn,depthTexture:new Qi(u.textureWidth,u.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let D={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,D),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new wn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(b){for(let P=0;P<b.removed.length;P++){let D=b.removed[P],k=E.indexOf(D);k>=0&&(E[k]=null,T[k].disconnect(D))}for(let P=0;P<b.added.length;P++){let D=b.added[P],k=E.indexOf(D);if(k===-1){for(let fe=0;fe<T.length;fe++)if(fe>=E.length){E.push(D),k=fe;break}else if(E[fe]===null){E[fe]=D,k=fe;break}if(k===-1)break}let j=T[k];j&&j.connect(D)}}let Q=new ne,G=new ne;function ie(b,P,D){Q.setFromMatrixPosition(P.matrixWorld),G.setFromMatrixPosition(D.matrixWorld);let k=Q.distanceTo(G),j=P.projectionMatrix.elements,fe=D.projectionMatrix.elements,le=j[14]/(j[10]-1),oe=j[14]/(j[10]+1),ce=(j[9]+1)/j[5],be=(j[9]-1)/j[5],Z=(j[8]-1)/j[0],me=(fe[8]+1)/fe[0],_e=le*Z,ve=le*me,pe=k/(-Z+me),Ee=pe*-Z;if(P.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(Ee),b.translateZ(pe),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),j[10]===-1)b.projectionMatrix.copy(P.projectionMatrix),b.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let U=le+pe,Ae=oe+pe,Se=_e-Ee,I=ve+(k-Ee),_=ce*oe/Ae*U,q=be*oe/Ae*U;b.projectionMatrix.makePerspective(Se,I,_,q,U,Ae),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function ee(b,P){P===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(P.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(s===null)return;let P=b.near,D=b.far;g.texture!==null&&(g.depthNear>0&&(P=g.depthNear),g.depthFar>0&&(D=g.depthFar)),H.near=J.near=V.near=P,H.far=J.far=V.far=D,(M!==H.near||F!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),M=H.near,F=H.far),H.layers.mask=b.layers.mask|6,V.layers.mask=H.layers.mask&-5,J.layers.mask=H.layers.mask&-3;let k=b.parent,j=H.cameras;ee(H,k);for(let fe=0;fe<j.length;fe++)ee(j[fe],k);j.length===2?ie(H,V,J):H.projectionMatrix.copy(V.projectionMatrix),S===null&&b.isPerspectiveCamera&&(S={camera:b,fov:b.fov,zoom:b.zoom}),O(b,H,k)};function O(b,P,D){D===null?b.matrix.copy(P.matrixWorld):(b.matrix.copy(D.matrixWorld),b.matrix.invert(),b.matrix.multiply(P.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(P.projectionMatrix),b.projectionMatrixInverse.copy(P.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=_s*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(b){l=b,u!==null&&(u.fixedFoveation=b),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=b)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(b){return m[b]};let ae=null;function C(b,P){if(h=P.getViewerPose(c||a),x=P,h!==null){let D=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let k=!1;D.length!==H.cameras.length&&(H.cameras.length=0,k=!0);for(let oe=0;oe<D.length;oe++){let ce=D[oe],be=null;if(p!==null)be=p.getViewport(ce);else{let me=f.getViewSubImage(u,ce);be=me.viewport,oe===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let Z=B[oe];Z===void 0&&(Z=new Kt,Z.layers.enable(oe),Z.viewport=new St,B[oe]=Z),Z.matrix.fromArray(ce.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ce.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(be.x,be.y,be.width,be.height),oe===0&&(H.matrix.copy(Z.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),k===!0&&H.cameras.push(Z)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){f=n.getBinding();let oe=f.getDepthInformation(D[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,s.renderState)}if(j&&j.includes("camera-access")&&d){e.state.unbindTexture(),f=n.getBinding();for(let oe=0;oe<D.length;oe++){let ce=D[oe].camera;if(ce){let be=m[ce];be||(be=new ha,m[ce]=be);let Z=f.getCameraImage(ce);be.sourceTexture=Z}}}}for(let D=0;D<T.length;D++){let k=E[D],j=T[D];k!==null&&j!==void 0&&j.update(k,P,c||a)}ae&&ae(b,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),x=null}let z=new Id;z.setAnimationLoop(C),this.setAnimationLoop=function(b){ae=b},this.dispose=function(){}}},vy=new Qe,Od=new it;Od.set(-1,0,0,0,1,0,0,0,1);function My(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,R,N,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),d(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,R,N):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let R=e.get(m),N=R.envMap,v=R.envMapRotation;N&&(g.envMap.value=N,g.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(v)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Od),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,R,N){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*R,g.scale.value=N*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,R){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function d(g,m){let R=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let E=T.program;n.uniformBlockBinding(v,E)}function c(v,T){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",R));let L=T.program;n.updateUBOMapping(v,L);let y=e.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){let T=f();v.__bindingPointIndex=T;let E=i.createBuffer(),L=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let T=s[v.id],E=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,S=E.length;y<S;y++){let V=E[y];if(Array.isArray(V))for(let J=0,B=V.length;J<B;J++)p(V[J],y,J,L);else p(V,y,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,T,E,L){if(d(v,T,E,L)===!0){let y=v.__offset,S=v.value;if(Array.isArray(S)){let V=0;for(let J=0;J<S.length;J++){let B=S[J],H=m(B);x(B,v.__data,V),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(V+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(S,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function x(v,T,E){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,E)}function d(v,T,E,L){let y=v.value,S=T+"_"+E;if(L[S]===void 0)return typeof y=="number"||typeof y=="boolean"?L[S]=y:ArrayBuffer.isView(y)?L[S]=y.slice():L[S]=y.clone(),!0;{let V=L[S];if(typeof y=="number"||typeof y=="boolean"){if(V!==y)return L[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(V.equals(y)===!1)return V.copy(y),!0}}return!1}function g(v){let T=v.uniforms,E=0,L=16;for(let S=0,V=T.length;S<V;S++){let J=Array.isArray(T[S])?T[S]:[T[S]];for(let B=0,H=J.length;B<H;B++){let M=J[B],F=Array.isArray(M.value)?M.value:[M.value];for(let W=0,Y=F.length;W<Y;W++){let $=F[W],Q=m($),G=E%L,ie=G%Q.boundary,ee=G+ie;E+=ie,ee!==0&&L-ee<Q.storage&&(E+=L-ee),M.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=E,E+=Q.storage}}}let y=E%L;return y>0&&(E+=L-y),v.__size=E,v.__cache={},this}function m(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),T}function R(v){let T=v.target;T.removeEventListener("dispose",R);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function N(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:N}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function wy(){return xi===null&&(xi=new dr(Sy,16,16,rs,ti),xi.name="DFG_LUT",xi.minFilter=Ht,xi.magFilter=Ht,xi.wrapS=Vn,xi.wrapT=Vn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Hl=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let d=p,g=new Set([al,rl,sl]),m=new Set([Rn,ei,wr,Tr,tl,nl]),R=new Uint32Array(4),N=new Int32Array(4),v=new ne,T=null,E=null,L=[],y=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,J=!1,B=null,H=null,M=null,F=null;this._outputColorSpace=kt;let W=0,Y=0,$=null,Q=-1,G=null,ie=new St,ee=new St,O=null,ae=new je(0),C=0,z=t.width,b=t.height,P=1,D=null,k=null,j=new St(0,0,z,b),fe=new St(0,0,z,b),le=!1,oe=new pr,ce=!1,be=!1,Z=new Qe,me=new ne,_e=new St,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Ee(){return $===null?P:1}let U=n;function Ae(w,te){return t.getContext(w,te)}let Se,I,_,q,A,X,ge,de,se,re,Me,Re,we,Ce,De,Fe,Xe,K,Ie,ye,Ne,Be,Te;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",Qt,!1),U===null){let te="webgl2";if(U=Ae(te,w),U===null)throw Ae(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(w){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),et("WebGLRenderer: "+w.message),w}function Ze(){Se=new Lx(U),Se.init(),Ne=new xy(U,Se),I=new Mx(U,Se,e,Ne),_=new my(U,Se),I.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),H=U.createFramebuffer(),M=U.createFramebuffer(),F=U.createFramebuffer(),q=new Dx(U),A=new ty,X=new gy(U,Se,_,A,I,Ne,q),ge=new Ix(V),de=new Om(U),Be=new yx(U,de),se=new Px(U,de,q,Be),re=new Ox(U,se,de,Be,q),K=new Ux(U,I,X),De=new bx(A),Me=new ey(V,ge,Se,I,Be,De),Re=new My(V,A),we=new iy,Ce=new cy(Se),Xe=new _x(V,ge,_,re,x,l),Fe=new py(V,re,I),Te=new by(U,q,I,_),Ie=new vx(U,Se,q),ye=new Nx(U,Se,q),q.programs=Me.programs,V.capabilities=I,V.extensions=Se,V.properties=A,V.renderLists=we,V.shadowMap=Fe,V.state=_,V.info=q}d!==Rn&&(S=new Bx(d,t.width,t.height,o,s,r));let qe=new Nh(V,U);this.xr=qe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(w){w!==void 0&&(P=w,this.setSize(z,b,!1))},this.getSize=function(w){return w.set(z,b)},this.setSize=function(w,te,xe=!0){if(qe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,b=te,t.width=Math.floor(w*P),t.height=Math.floor(te*P),xe===!0&&(t.style.width=w+"px",t.style.height=te+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,w,te)},this.getDrawingBufferSize=function(w){return w.set(z*P,b*P).floor()},this.setDrawingBufferSize=function(w,te,xe){z=w,b=te,P=xe,t.width=Math.floor(w*xe),t.height=Math.floor(te*xe),this.setViewport(0,0,w,te)},this.setEffects=function(w){if(d===Rn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let te=0;te<w.length;te++)if(w[te].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,te,xe,he){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,te,xe,he),_.viewport(ie.copy(j).multiplyScalar(P).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,te,xe,he){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,te,xe,he),_.scissor(ee.copy(fe).multiplyScalar(P).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){_.setScissorTest(le=w)},this.setOpaqueSort=function(w){D=w},this.setTransparentSort=function(w){k=w},this.getClearColor=function(w){return w.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(w=!0,te=!0,xe=!0){let he=0;if(w){let ue=!1;if($!==null){let ke=$.texture.format;ue=g.has(ke)}if(ue){let ke=$.texture.type,We=m.has(ke),ze=Xe.getClearColor(),Ye=Xe.getClearAlpha(),Je=ze.r,rt=ze.g,ct=ze.b;We?(R[0]=Je,R[1]=rt,R[2]=ct,R[3]=Ye,U.clearBufferuiv(U.COLOR,0,R)):(N[0]=Je,N[1]=rt,N[2]=ct,N[3]=Ye,U.clearBufferiv(U.COLOR,0,N))}else he|=U.COLOR_BUFFER_BIT}te&&(he|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(he|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&U.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),Xe.dispose(),we.dispose(),Ce.dispose(),A.dispose(),ge.dispose(),re.dispose(),Be.dispose(),Te.dispose(),Me.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Tu),qe.removeEventListener("sessionend",Au),hs.stop()};function wt(w){w.preventDefault(),jr("WebGLRenderer: Context Lost."),J=!0}function mt(){jr("WebGLRenderer: Context Restored."),J=!1;let w=q.autoReset,te=Fe.enabled,xe=Fe.autoUpdate,he=Fe.needsUpdate,ue=Fe.type;Ze(),q.autoReset=w,Fe.enabled=te,Fe.autoUpdate=xe,Fe.needsUpdate=he,Fe.type=ue}function Qt(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ri(w){let te=w.target;te.removeEventListener("dispose",ri),Tp(te)}function Tp(w){Ap(w),A.remove(w)}function Ap(w){let te=A.get(w).programs;te!==void 0&&(te.forEach(function(xe){Me.releaseProgram(xe)}),w.isShaderMaterial&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,te,xe,he,ue,ke){te===null&&(te=ve);let We=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,ze=Cp(w,te,xe,he,ue);_.setMaterial(he,We);let Ye=xe.index,Je=1;if(he.wireframe===!0){if(Ye=se.getWireframeAttribute(xe),Ye===void 0)return;Je=2}let rt=xe.drawRange,ct=xe.attributes.position,Ke=rt.start*Je,xt=(rt.start+rt.count)*Je;ke!==null&&(Ke=Math.max(Ke,ke.start*Je),xt=Math.min(xt,(ke.start+ke.count)*Je)),Ye!==null?(Ke=Math.max(Ke,0),xt=Math.min(xt,Ye.count)):ct!=null&&(Ke=Math.max(Ke,0),xt=Math.min(xt,ct.count));let qt=xt-Ke;if(qt<0||qt===1/0)return;Be.setup(ue,he,ze,xe,Ye);let Lt,At=Ie;if(Ye!==null&&(Lt=de.get(Ye),At=ye,At.setIndex(Lt)),ue.isMesh)he.wireframe===!0?(_.setLineWidth(he.wireframeLinewidth*Ee()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(ue.isLine){let rn=he.linewidth;rn===void 0&&(rn=1),_.setLineWidth(rn*Ee()),ue.isLineSegments?At.setMode(U.LINES):ue.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else ue.isPoints?At.setMode(U.POINTS):ue.isSprite&&At.setMode(U.TRIANGLES);if(ue.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))At.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let rn=ue._multiDrawStarts,Ge=ue._multiDrawCounts,dn=ue._multiDrawCount,dt=Ye?de.get(Ye).bytesPerElement:1,zn=A.get(he).currentProgram.getUniforms();for(let ai=0;ai<dn;ai++)zn.setValue(U,"_gl_DrawID",ai),At.render(rn[ai]/dt,Ge[ai])}else if(ue.isInstancedMesh)At.renderInstances(Ke,qt,ue.count);else if(xe.isInstancedBufferGeometry){let rn=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,Ge=Math.min(xe.instanceCount,rn);At.renderInstances(Ke,qt,Ge)}else At.render(Ke,qt)};function wu(w,te,xe,he){B!==null&&w.isNodeMaterial&&B.setObject(he,w),ce===!0&&De.setState(w,xe,!1),w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,qa(w,te,he),w.side=mi,w.needsUpdate=!0,qa(w,te,he),w.side=sn):qa(w,te,he)}this.compile=function(w,te,xe=null){xe===null&&(xe=w),B!==null&&B.renderStart(w,te,xe),E=Ce.get(xe),E.init(te),y.push(E),xe.traverseVisible(function(ue){ue.isLight&&ue.layers.test(te.layers)&&(E.pushLight(ue),ue.castShadow&&E.pushShadow(ue))}),w!==xe&&w.traverseVisible(function(ue){ue.isLight&&ue.layers.test(te.layers)&&(E.pushLight(ue),ue.castShadow&&E.pushShadow(ue))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),be=this.localClippingEnabled,ce=De.init(this.clippingPlanes,be),ce===!0&&De.setGlobalState(this.clippingPlanes,te),B!==null&&Fe.render(E.state.shadowsArray,xe,te);let he=new Set;return w.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let ke=ue.material;if(ke)if(Array.isArray(ke))for(let We=0;We<ke.length;We++){let ze=ke[We];wu(ze,xe,te,ue),he.add(ze)}else wu(ke,xe,te,ue),he.add(ke)}),E=y.pop(),B!==null&&B.renderEnd(),he},this.compileAsync=function(w,te,xe=null){let he=this.compile(w,te,xe);return new Promise(ue=>{function ke(){if(he.forEach(function(We){let Ye=A.get(We).currentProgram;(Ye===void 0||Ye.isReady())&&he.delete(We)}),he.size===0){ue(w);return}setTimeout(ke,10)}Se.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let oc=null;function Ep(w){oc&&oc(w)}function Tu(){hs.stop()}function Au(){hs.start()}let hs=new Id;hs.setAnimationLoop(Ep),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){oc=w,qe.setAnimationLoop(w),w===null?hs.stop():hs.start()},qe.addEventListener("sessionstart",Tu),qe.addEventListener("sessionend",Au),this.render=function(w,te){if(te!==void 0&&te.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;B!==null&&B.renderStart(w,te);let xe=qe.enabled===!0&&qe.isPresenting===!0,he=S!==null&&($===null||xe)&&S.begin(V,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(te),te=qe.getCamera()),w.isScene===!0&&w.onBeforeRender(V,w,te,$),E=Ce.get(w,y.length),E.init(te),E.state.textureUnits=X.getTextureUnits(),y.push(E),Z.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),oe.setFromProjectionMatrix(Z,Zn,te.reversedDepth),be=this.localClippingEnabled,ce=De.init(this.clippingPlanes,be),T=we.get(w,L.length),T.init(),L.push(T),qe.enabled===!0&&qe.isPresenting===!0){let We=V.xr.getDepthSensingMesh();We!==null&&lc(We,te,-1/0,V.sortObjects)}lc(w,te,0,V.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),V.sortObjects===!0&&T.sort(D,k),pe=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,pe&&Xe.addToRenderList(T,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&De.beginShadows();let ue=E.state.shadowsArray;if(Fe.render(ue,w,te),ce===!0&&De.endShadows(),(he&&S.hasRenderPass())===!1){let We=T.opaque,ze=T.transmissive;if(E.setupLights(),te.isArrayCamera){let Ye=te.cameras;if(ze.length>0)for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je];Ru(We,ze,w,ct)}pe&&Xe.render(w);for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je];Eu(T,w,ct,ct.viewport)}}else ze.length>0&&Ru(We,ze,w,te),pe&&Xe.render(w),Eu(T,w,te)}$!==null&&Y===0&&(X.updateMultisampleRenderTarget($),X.updateRenderTargetMipmap($)),he&&S.end(V),w.isScene===!0&&w.onAfterRender(V,w,te),Be.resetDefaultState(),Q=-1,G=null,y.pop(),y.length>0?(E=y[y.length-1],X.setTextureUnits(E.state.textureUnits),ce===!0&&De.setGlobalState(V.clippingPlanes,E.state.camera)):E=null,L.pop(),L.length>0?T=L[L.length-1]:T=null,B!==null&&B.renderEnd()};function lc(w,te,xe,he){if(w.visible===!1)return;if(w.layers.test(te.layers)){if(w.isGroup)xe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(te);else if(w.isLightProbeGrid)E.pushLightProbeGrid(w);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(oe)){he&&_e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Z);let We=re.update(w),ze=w.material;ze.visible&&T.push(w,We,ze,xe,_e.z,null,te)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(oe))){let We=re.update(w),ze=w.material;if(he&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),_e.copy(w.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),_e.copy(We.boundingSphere.center)),_e.applyMatrix4(w.matrixWorld).applyMatrix4(Z)),Array.isArray(ze)){let Ye=We.groups;for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je],Ke=ze[ct.materialIndex];Ke&&Ke.visible&&T.push(w,We,Ke,xe,_e.z,ct,te)}}else ze.visible&&T.push(w,We,ze,xe,_e.z,null,te)}}let ke=w.children;for(let We=0,ze=ke.length;We<ze;We++)lc(ke[We],te,xe,he)}function Eu(w,te,xe,he){let{opaque:ue,transmissive:ke,transparent:We}=w;E.setupLightsView(xe),ce===!0&&De.setGlobalState(V.clippingPlanes,xe),he&&_.viewport(ie.copy(he)),ue.length>0&&Xa(ue,te,xe),ke.length>0&&Xa(ke,te,xe),We.length>0&&Xa(We,te,xe),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Ru(w,te,xe,he){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[he.id]===void 0){let Ke=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[he.id]=new wn(1,1,{generateMipmaps:!0,type:Ke?ti:Rn,minFilter:Qn,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ke=E.state.transmissionRenderTarget[he.id],We=he.viewport||ie;ke.setSize(We.z*V.transmissionResolutionScale,We.w*V.transmissionResolutionScale);let ze=V.getRenderTarget(),Ye=V.getActiveCubeFace(),Je=V.getActiveMipmapLevel();V.setRenderTarget(ke),V.getClearColor(ae),C=V.getClearAlpha(),C<1&&V.setClearColor(16777215,.5),V.clear(),pe&&Xe.render(xe);let rt=V.toneMapping;V.toneMapping=jn;let ct=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),E.setupLightsView(he),ce===!0&&De.setGlobalState(V.clippingPlanes,he),Xa(w,xe,he),X.updateMultisampleRenderTarget(ke),X.updateRenderTargetMipmap(ke),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let xt=0,qt=te.length;xt<qt;xt++){let Lt=te[xt],{object:At,geometry:rn,material:Ge,group:dn}=Lt;if(Ge.side===sn&&At.layers.test(he.layers)){let dt=Ge.side;Ge.side=nn,Ge.needsUpdate=!0,Cu(At,xe,he,rn,Ge,dn),Ge.side=dt,Ge.needsUpdate=!0,Ke=!0}}Ke===!0&&(X.updateMultisampleRenderTarget(ke),X.updateRenderTargetMipmap(ke))}V.setRenderTarget(ze,Ye,Je),V.setClearColor(ae,C),ct!==void 0&&(he.viewport=ct),V.toneMapping=rt}function Xa(w,te,xe){let he=te.isScene===!0?te.overrideMaterial:null;for(let ue=0,ke=w.length;ue<ke;ue++){let We=w[ue],{object:ze,geometry:Ye,group:Je}=We,rt=We.material;rt.allowOverride===!0&&he!==null&&(rt=he),ze.layers.test(xe.layers)&&Cu(ze,te,xe,Ye,rt,Je)}}function Cu(w,te,xe,he,ue,ke){B!==null&&ue.isNodeMaterial&&B.setObject(w,ue),w.onBeforeRender(V,te,xe,he,ue,ke),w.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ue.onBeforeRender(V,te,xe,he,w,ke),ue.transparent===!0&&ue.side===sn&&ue.forceSinglePass===!1?(ue.side=nn,ue.needsUpdate=!0,V.renderBufferDirect(xe,te,he,ue,w,ke),ue.side=mi,ue.needsUpdate=!0,V.renderBufferDirect(xe,te,he,ue,w,ke),ue.side=sn):V.renderBufferDirect(xe,te,he,ue,w,ke),w.onAfterRender(V,te,xe,he,ue,ke)}function qa(w,te,xe){te.isScene!==!0&&(te=ve);let he=A.get(w),ue=E.state.lights,ke=E.state.shadowsArray,We=ue.state.version,ze=Me.getParameters(w,ue.state,ke,te,xe,E.state.lightProbeGridArray),Ye=Me.getProgramCacheKey(ze),Je=he.programs;he.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?te.environment:null,he.fog=te.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;he.envMap=ge.get(w.envMap||he.environment,rt),he.envMapRotation=he.environment!==null&&w.envMap===null?te.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",ri),Je=new Map,he.programs=Je);let ct=Je.get(Ye);if(ct!==void 0){if(he.currentProgram===ct&&he.lightsStateVersion===We)return Lu(w,ze),ct}else ze.uniforms=Me.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,xe,ze),w.onBeforeCompile(ze,V),ct=Me.acquireProgram(ze,Ye),Je.set(Ye,ct),he.uniforms=ze.uniforms;let Ke=he.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ke.clippingPlanes=De.uniform),Lu(w,ze),he.needsLights=Lp(w),he.lightsStateVersion=We,he.needsLights&&(Ke.ambientLightColor.value=ue.state.ambient,Ke.lightProbe.value=ue.state.probe,Ke.sunLights.value=ue.state.sun,Ke.sunLightShadows.value=ue.state.sunShadow,Ke.directionalLights.value=ue.state.directional,Ke.directionalLightShadows.value=ue.state.directionalShadow,Ke.spotLights.value=ue.state.spot,Ke.spotLightShadows.value=ue.state.spotShadow,Ke.rectAreaLights.value=ue.state.rectArea,Ke.ltc_1.value=ue.state.rectAreaLTC1,Ke.ltc_2.value=ue.state.rectAreaLTC2,Ke.pointLights.value=ue.state.point,Ke.pointLightShadows.value=ue.state.pointShadow,Ke.hemisphereLights.value=ue.state.hemi,Ke.sunShadowMatrix.value=ue.state.sunShadowMatrix,Ke.sunShadowCascade.value=ue.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ue.state.spotLightMatrix,Ke.spotLightMap.value=ue.state.spotLightMap,Ke.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.lightProbeGrid=E.state.lightProbeGridArray.length>0,he.currentProgram=ct,he.uniformsList=null,ct}function Iu(w){if(w.uniformsList===null){let te=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(te.seq,w.uniforms)}return w.uniformsList}function Lu(w,te){let xe=A.get(w);xe.outputColorSpace=te.outputColorSpace,xe.batching=te.batching,xe.batchingColor=te.batchingColor,xe.instancing=te.instancing,xe.instancingColor=te.instancingColor,xe.instancingMorph=te.instancingMorph,xe.skinning=te.skinning,xe.morphTargets=te.morphTargets,xe.morphNormals=te.morphNormals,xe.morphColors=te.morphColors,xe.morphTargetsCount=te.morphTargetsCount,xe.numClippingPlanes=te.numClippingPlanes,xe.numIntersection=te.numClipIntersection,xe.vertexAlphas=te.vertexAlphas,xe.vertexTangents=te.vertexTangents,xe.toneMapping=te.toneMapping}function Rp(w,te){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;v.setFromMatrixPosition(te.matrixWorld);for(let xe=0,he=w.length;xe<he;xe++){let ue=w[xe];if(ue.texture!==null&&ue.boundingBox.containsPoint(v))return ue}return null}function Cp(w,te,xe,he,ue){te.isScene!==!0&&(te=ve),X.resetTextureUnits();let ke=te.fog,We=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?te.environment:null,ze=$===null?V.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ot.workingColorSpace,Ye=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Je=ge.get(he.envMap||We,Ye),rt=he.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,ct=!!xe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ke=!!xe.morphAttributes.position,xt=!!xe.morphAttributes.normal,qt=!!xe.morphAttributes.color,Lt=jn;he.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=V.toneMapping);let At=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,rn=At!==void 0?At.length:0,Ge=A.get(he),dn=E.state.lights;if(ce===!0&&(be===!0||w!==G)){let Rt=w===G&&he.id===Q;De.setState(he,w,Rt)}let dt=!1;he.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==dn.state.version||Ge.outputColorSpace!==ze||ue.isBatchedMesh&&Ge.batching===!1||!ue.isBatchedMesh&&Ge.batching===!0||ue.isBatchedMesh&&Ge.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&Ge.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&Ge.instancing===!1||!ue.isInstancedMesh&&Ge.instancing===!0||ue.isSkinnedMesh&&Ge.skinning===!1||!ue.isSkinnedMesh&&Ge.skinning===!0||ue.isInstancedMesh&&Ge.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Ge.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Ge.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Ge.instancingMorph===!1&&ue.morphTexture!==null||Ge.envMap!==Je||he.fog===!0&&Ge.fog!==ke||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==De.numPlanes||Ge.numIntersection!==De.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==ct||Ge.morphTargets!==Ke||Ge.morphNormals!==xt||Ge.morphColors!==qt||Ge.toneMapping!==Lt||Ge.morphTargetsCount!==rn||!!Ge.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Ge.__version=he.version);let zn=Ge.currentProgram;dt===!0&&(zn=qa(he,te,ue),B&&he.isNodeMaterial&&B.onUpdateProgram(he,zn,Ge));let ai=!1,Hi=!1,Bs=!1,Tt=zn.getUniforms(),zt=Ge.uniforms;if(_.useProgram(zn.program)&&(ai=!0,Hi=!0,Bs=!0),he.id!==Q&&(Q=he.id,Hi=!0),Ge.needsLights){let Rt=Rp(E.state.lightProbeGridArray,ue);Ge.lightProbeGrid!==Rt&&(Ge.lightProbeGrid=Rt,Hi=!0)}if(ai||G!==w){_.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(U,"projectionMatrix",w.projectionMatrix),Tt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Wi=Tt.map.cameraPosition;Wi!==void 0&&Wi.setValue(U,me.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),G!==w&&(G=w,Hi=!0,Bs=!0)}if(Ge.needsLights&&(dn.state.sunShadowMap.length>0&&Tt.setValue(U,"sunShadowMap",dn.state.sunShadowMap,X),dn.state.directionalShadowMap.length>0&&Tt.setValue(U,"directionalShadowMap",dn.state.directionalShadowMap,X),dn.state.spotShadowMap.length>0&&Tt.setValue(U,"spotShadowMap",dn.state.spotShadowMap,X),dn.state.pointShadowMap.length>0&&Tt.setValue(U,"pointShadowMap",dn.state.pointShadowMap,X)),ue.isSkinnedMesh){Tt.setOptional(U,ue,"bindMatrix"),Tt.setOptional(U,ue,"bindMatrixInverse");let Rt=ue.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),Tt.setValue(U,"boneTexture",Rt.boneTexture,X))}ue.isBatchedMesh&&(Tt.setOptional(U,ue,"batchingTexture"),Tt.setValue(U,"batchingTexture",ue._matricesTexture,X),Tt.setOptional(U,ue,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",ue._indirectTexture,X),Tt.setOptional(U,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",ue._colorsTexture,X));let Gi=xe.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&K.update(ue,xe,zn),(Hi||Ge.receiveShadow!==ue.receiveShadow)&&(Ge.receiveShadow=ue.receiveShadow,Tt.setValue(U,"receiveShadow",ue.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&te.environment!==null&&(zt.envMapIntensity.value=te.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=wy()),Hi){if(Tt.setValue(U,"toneMappingExposure",V.toneMappingExposure),Ge.needsLights&&Ip(zt,Bs),ke&&he.fog===!0&&Re.refreshFogUniforms(zt,ke),Re.refreshMaterialUniforms(zt,he,P,b,E.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.lightProbeGrid){let Rt=Ge.lightProbeGrid;zt.probesSH.value=Rt.texture,zt.probesMin.value.copy(Rt.boundingBox.min),zt.probesMax.value.copy(Rt.boundingBox.max),zt.probesResolution.value.copy(Rt.resolution)}Cr.upload(U,Iu(Ge),zt,X)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Cr.upload(U,Iu(Ge),zt,X),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Tt.setValue(U,"center",ue.center),Tt.setValue(U,"modelViewMatrix",ue.modelViewMatrix),Tt.setValue(U,"normalMatrix",ue.normalMatrix),Tt.setValue(U,"modelMatrix",ue.matrixWorld),he.uniformsGroups!==void 0){let Rt=he.uniformsGroups;for(let Wi=0,zs=Rt.length;Wi<zs;Wi++){let Nu=Rt[Wi];Te.update(Nu,zn),Te.bind(Nu,zn)}}return zn}function Ip(w,te){w.ambientLightColor.needsUpdate=te,w.lightProbe.needsUpdate=te,w.sunLights.needsUpdate=te,w.sunLightShadows.needsUpdate=te,w.directionalLights.needsUpdate=te,w.directionalLightShadows.needsUpdate=te,w.pointLights.needsUpdate=te,w.pointLightShadows.needsUpdate=te,w.spotLights.needsUpdate=te,w.spotLightShadows.needsUpdate=te,w.rectAreaLights.needsUpdate=te,w.hemisphereLights.needsUpdate=te}function Lp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,te,xe){let he=A.get(w);he.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),A.get(w.texture).__webglTexture=te,A.get(w.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:xe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,te){let xe=A.get(w);xe.__webglFramebuffer=te,xe.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(w,te=0,xe=0){$=w,W=te,Y=xe;let he=null,ue=!1,ke=!1;if(w){let ze=A.get(w);if(ze.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(U.FRAMEBUFFER,ze.__webglFramebuffer),ie.copy(w.viewport),ee.copy(w.scissor),O=w.scissorTest,_.viewport(ie),_.scissor(ee),_.setScissorTest(O),Q=-1;return}else if(ze.__webglFramebuffer===void 0)X.setupRenderTarget(w);else if(ze.__hasExternalTextures)X.rebindTextures(w,A.get(w.texture).__webglTexture,A.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(ze.__boundDepthTexture!==rt){if(rt!==null&&A.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(w)}}let Ye=w.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let Je=A.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[te])?he=Je[te][xe]:he=Je[te],ue=!0):w.samples>0&&X.useMultisampledRTT(w)===!1?he=A.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?he=Je[xe]:he=Je,ie.copy(w.viewport),ee.copy(w.scissor),O=w.scissorTest}else ie.copy(j).multiplyScalar(P).floor(),ee.copy(fe).multiplyScalar(P).floor(),O=le;if(xe!==0&&(he=H),_.bindFramebuffer(U.FRAMEBUFFER,he)&&_.drawBuffers(w,he),_.viewport(ie),_.scissor(ee),_.setScissorTest(O),ue){let ze=A.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+te,ze.__webglTexture,xe)}else if(ke){let ze=te;for(let Ye=0;Ye<w.textures.length;Ye++){let Je=A.get(w.textures[Ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ye,Je.__webglTexture,xe,ze)}}else if(w!==null&&xe!==0){let ze=A.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,xe)}Q=-1};function Pu(w){let te=A.get(w);return(te.__readFormat!==w.format||te.__readType!==w.type)&&(te.__readFormat=w.format,te.__readType=w.type,te.__formatReadable=I.textureFormatReadable(w.format),te.__typeReadable=I.textureTypeReadable(w.type)),te}this.readRenderTargetPixels=function(w,te,xe,he,ue,ke,We,ze=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=A.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye){_.bindFramebuffer(U.FRAMEBUFFER,Ye);try{let Je=w.textures[ze],rt=Je.format,ct=Je.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze);let Ke=Pu(Je);if(Ke.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=w.width-he&&xe>=0&&xe<=w.height-ue&&U.readPixels(te,xe,he,ue,Ne.convert(rt),Ne.convert(ct),ke)}finally{let Je=$!==null?A.get($).__webglFramebuffer:null;_.bindFramebuffer(U.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(w,te,xe,he,ue,ke,We,ze=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=A.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye)if(te>=0&&te<=w.width-he&&xe>=0&&xe<=w.height-ue){_.bindFramebuffer(U.FRAMEBUFFER,Ye);let Je=w.textures[ze],rt=Je.format,ct=Je.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze);let Ke=Pu(Je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,ke.byteLength,U.STREAM_READ),U.readPixels(te,xe,he,ue,Ne.convert(rt),Ne.convert(ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let qt=$!==null?A.get($).__webglFramebuffer:null;_.bindFramebuffer(U.FRAMEBUFFER,qt);let Lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nd(U,Lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ke),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xt),U.deleteSync(Lt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,te=null,xe=0){let he=Math.pow(2,-xe),ue=Math.floor(w.image.width*he),ke=Math.floor(w.image.height*he),We=te!==null?te.x:0,ze=te!==null?te.y:0;X.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,xe,0,0,We,ze,ue,ke),_.unbindTexture()},this.copyTextureToTexture=function(w,te,xe=null,he=null,ue=0,ke=0){let We,ze,Ye,Je,rt,ct,Ke,xt,qt,Lt=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(xe!==null)We=xe.max.x-xe.min.x,ze=xe.max.y-xe.min.y,Ye=xe.isBox3?xe.max.z-xe.min.z:1,Je=xe.min.x,rt=xe.min.y,ct=xe.isBox3?xe.min.z:0;else{let zt=Math.pow(2,-ue);We=Math.floor(Lt.width*zt),ze=Math.floor(Lt.height*zt),w.isDataArrayTexture?Ye=Lt.depth:w.isData3DTexture?Ye=Math.floor(Lt.depth*zt):Ye=1,Je=0,rt=0,ct=0}he!==null?(Ke=he.x,xt=he.y,qt=he.z):(Ke=0,xt=0,qt=0);let At=Ne.convert(te.format),rn=Ne.convert(te.type),Ge;te.isData3DTexture?(X.setTexture3D(te,0),Ge=U.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(X.setTexture2DArray(te,0),Ge=U.TEXTURE_2D_ARRAY):(X.setTexture2D(te,0),Ge=U.TEXTURE_2D),_.activeTexture(U.TEXTURE0),_.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,te.flipY),_.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),_.pixelStorei(U.UNPACK_ALIGNMENT,te.unpackAlignment);let dn=_.getParameter(U.UNPACK_ROW_LENGTH),dt=_.getParameter(U.UNPACK_IMAGE_HEIGHT),zn=_.getParameter(U.UNPACK_SKIP_PIXELS),ai=_.getParameter(U.UNPACK_SKIP_ROWS),Hi=_.getParameter(U.UNPACK_SKIP_IMAGES);_.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),_.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),_.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),_.pixelStorei(U.UNPACK_SKIP_ROWS,rt),_.pixelStorei(U.UNPACK_SKIP_IMAGES,ct);let Bs=w.isDataArrayTexture||w.isData3DTexture,Tt=te.isDataArrayTexture||te.isData3DTexture;if(w.isDepthTexture){let zt=A.get(w),Gi=A.get(te),Rt=A.get(zt.__renderTarget),Wi=A.get(Gi.__renderTarget);_.bindFramebuffer(U.READ_FRAMEBUFFER,Rt.__webglFramebuffer),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let zs=0;zs<Ye;zs++)Bs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,A.get(w).__webglTexture,ue,ct+zs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,A.get(te).__webglTexture,ke,qt+zs)),U.blitFramebuffer(Je,rt,We,ze,Ke,xt,We,ze,U.DEPTH_BUFFER_BIT,U.NEAREST);_.bindFramebuffer(U.READ_FRAMEBUFFER,null),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ue!==0||w.isRenderTargetTexture||A.has(w)){let zt=A.get(w),Gi=A.get(te);_.bindFramebuffer(U.READ_FRAMEBUFFER,M),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Rt=0;Rt<Ye;Rt++)Bs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,ue,ct+Rt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,ue),Tt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gi.__webglTexture,ke,qt+Rt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gi.__webglTexture,ke),ue!==0?U.blitFramebuffer(Je,rt,We,ze,Ke,xt,We,ze,U.COLOR_BUFFER_BIT,U.NEAREST):Tt?U.copyTexSubImage3D(Ge,ke,Ke,xt,qt+Rt,Je,rt,We,ze):U.copyTexSubImage2D(Ge,ke,Ke,xt,Je,rt,We,ze);_.bindFramebuffer(U.READ_FRAMEBUFFER,null),_.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Tt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ge,ke,Ke,xt,qt,We,ze,Ye,At,rn,Lt.data):te.isCompressedArrayTexture?U.compressedTexSubImage3D(Ge,ke,Ke,xt,qt,We,ze,Ye,At,Lt.data):U.texSubImage3D(Ge,ke,Ke,xt,qt,We,ze,Ye,At,rn,Lt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ke,Ke,xt,We,ze,At,rn,Lt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ke,Ke,xt,Lt.width,Lt.height,At,Lt.data):U.texSubImage2D(U.TEXTURE_2D,ke,Ke,xt,We,ze,At,rn,Lt);_.pixelStorei(U.UNPACK_ROW_LENGTH,dn),_.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),_.pixelStorei(U.UNPACK_SKIP_PIXELS,zn),_.pixelStorei(U.UNPACK_SKIP_ROWS,ai),_.pixelStorei(U.UNPACK_SKIP_IMAGES,Hi),ke===0&&te.generateMipmaps&&U.generateMipmap(Ge),_.unbindTexture()},this.initRenderTarget=function(w){A.get(w).__webglFramebuffer===void 0&&X.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?X.setTextureCube(w,0):w.isData3DTexture?X.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?X.setTexture2DArray(w,0):X.setTexture2D(w,0),_.unbindTexture()},this.resetState=function(){W=0,Y=0,$=null,_.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Uh(i,e){if(e===hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ar||e===Ca){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ar)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Fd(i){let e=new Map,t=new Map,n=i.clone();return Bd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Bd(i.children[n],e.children[n],t)}var Xl=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new ql(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ql(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Oi.extractUrlBase(e);a=Oi.resolveURL(c,this.path)}else a=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _r(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gd){try{a[lt.KHR_BINARY_GLTF]=new nu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case lt.KHR_MATERIALS_UNLIT:a[f]=new kh;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[f]=new iu(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[f]=new su;break;case lt.KHR_MESH_QUANTIZATION:a[f]=new ru;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ty(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zh=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new je(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ui(h),c.distance=f;break;case"spot":c=new _a(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},kh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Un}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},eu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ql=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(p),h,f,u,s.mode,s.filter),p})})}else return null}},tu=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let x of f){let d=new Qe,g=new ne,m=new Ot,R=new ne(1,1,1),N=new ws(x.geometry,x.material,u);for(let T=0;T<u;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&R.fromBufferAttribute(l.SCALE,T),N.setMatrixAt(T,d.compose(g,m,R));let v=null;for(let T in l)if(T==="_COLOR_0"){let E=l[T];N.instanceColor=new Ii(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let L=N.geometry;v=new Pt,v.name=L.name;for(let y in L.attributes)v.setAttribute(y,L.attributes[y]);for(let y in L.morphAttributes)v.morphAttributes[y]=L.morphAttributes[y];L.index!==null&&v.setIndex(L.index),v.morphTargetsRelative=L.morphTargetsRelative;for(let y of L.groups)v.addGroup(y.start,y.count,y.materialIndex);L.boundingBox!==null&&(v.boundingBox=L.boundingBox.clone()),L.boundingSphere!==null&&(v.boundingSphere=L.boundingSphere.clone()),v.drawRange.start=L.drawRange.start,v.drawRange.count=L.drawRange.count,v.userData=Object.assign({},L.userData),N.geometry=v}let E=l[T];v.setAttribute(T,new Ii(E.array,E.itemSize,E.normalized))}Ct.prototype.copy.call(N,x),this.parser.assignFinalMaterial(N),p.push(N)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Gd="glTF",Da=12,zd={JSON:1313821514,BIN:5130562},nu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Da,r=new DataView(e,Da),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zd.JSON){let c=new Uint8Array(e,Da+a,o);this.content=n.decode(c)}else if(l===zd.BIN){let c=Da+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=ou[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=ou[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Pr[u.componentType];c[f]=p.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let d=p.attributes[x],g=l[x];g!==void 0&&(d.normalized=g)}f(p)},o,c,gn,u)})})}},su=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ru=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Yl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,p=u*f,x=e*c,d=x-c,g=-2*p+3*u,m=p-u,R=1-g,N=m-u+f;for(let v=0;v!==o;v++){let T=a[d+v+o],E=a[d+v+l]*h,L=a[x+v+o],y=a[x+v]*h;r[v]=R*T+N*E+g*L+m*y}return r}},Ay=new Ot,au=class extends Yl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ay.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kd={9728:Vt,9729:Ht,9984:Qo,9985:Sr,9986:Ls,9987:Qn},Vd={33071:Vn,33648:ar,10497:ci},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ey={CUBICSPLINE:void 0,LINEAR:xs,STEP:gs},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ry(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function Ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ly(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=i.indices+":"+Bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bh(i.targets[n]);return e}function Bh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Py(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ny=new Qe,cu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ty,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Es(this.options.manager):this.textureLoader=new ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ds(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Oh[s.type],o=Pr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Oh[s.type],c=Pr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,d,g;if(p&&p!==f){let m=Math.floor(u/p),R="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,N=t.cache.get(R);N||(d=new c(o,m*p,s.count*p/h),N=new vs(d,p/h),t.cache.add(R,N)),g=new $i(N,l,u%p/h,x)}else o===null?d=new c(s.count*l):d=new c(o,u,s.count*l),g=new pt(d,l,x);if(s.sparse!==void 0){let m=Oh.SCALAR,R=Pr[s.sparse.indices.componentType],N=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new R(a[1],N,s.sparse.count*m),E=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,y=T.length;L<y;L++){let S=T[L];if(g.setX(S,E[L*l]),l>=2&&g.setY(S,E[L*l+1]),l>=3&&g.setZ(S,E[L*l+2]),l>=4&&g.setW(S,E[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=kd[u.magFilter]||Ht,h.minFilter=kd[u.minFilter]||Qn,h.wrapS=Vd[u.wrapS]||ci,h.wrapT=Vd[u.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,p){let x=u;t.isImageBitmapLoader===!0&&(x=function(d){let g=new Jt(d);g.needsUpdate=!0,u(g)}),t.load(Oi.resolveURL(f,r.path),x,void 0,p)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),yi(f,a),f.userData.mimeType=a.mimeType||Py(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new gr,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new mr,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return _n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let f=s[lt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new je(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],gn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,kt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Un&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Un&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Un){let f=r.emissiveFactor;o.emissive=new je().setRGB(f[0],f[1],f[2],gn)}return r.emissiveTexture!==void 0&&a!==Un&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),yi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ds(s,f,r),f})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Ly(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Hd(new Pt,c,t),c.mode===Hn.TRIANGLE_STRIP?u=u.then(p=>Uh(p,Ca)):c.mode===Hn.TRIANGLE_FAN&&(u=u.then(p=>Uh(p,Ar))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ry(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,x=h.length;p<x;p++){let d=h[p],g=a[p],m,R=c[p];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){let N=r.isSkinnedMesh===!0,v=d.hasAttribute("skinIndex")&&d.hasAttribute("skinWeight");N&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=N&&v?new bs(d,R):new ut(d,R),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Hn.LINES)m=new ra(d,R);else if(g.mode===Hn.LINE_STRIP)m=new Ts(d,R);else if(g.mode===Hn.LINE_LOOP)m=new aa(d,R);else if(g.mode===Hn.POINTS)m=new oa(d,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Iy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),g.extensions&&Ds(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let p=0,x=f.length;p<x;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Ds(s,f[0],r),f[0];let u=new mn;r.extensions&&Ds(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,x=f.length;p<x;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(ph.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ts(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Qe;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ss(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let p=s.channels[f],x=s.samplers[p.sampler],d=p.target,g=d.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,R=s.parameters!==void 0?s.parameters[x.output]:x.output;d.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",R)),c.push(x),h.push(d))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],x=f[2],d=f[3],g=f[4],m=[];for(let N=0,v=u.length;N<v;N++){let T=u[N],E=p[N],L=x[N],y=d[N],S=g[N];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let V=n._createAnimationTracks(T,E,L,y,S);if(V)for(let J=0;J<V.length;J++)m.push(V[J])}let R=new ga(r,void 0,m);return yi(R,s),R})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Ny)});for(let p=0,x=f.length;p<x;p++)h.add(f[p]);if(h.userData.pivot!==void 0&&f.length>0){let p=h.userData.pivot,x=f[0];h.pivot=new ne().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ji:c.length>1?h=new mn:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),yi(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let f=new Qe;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mn;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(Fd(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,p]of s.associations)(u instanceof ln||u instanceof Jt)&&f.set(u,p);return h.traverse(u=>{let p=s.associations.get(u);p!=null&&f.set(u,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}as[r.path]===as.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(as[r.path]){case as.weights:h=Pi;break;case as.rotation:h=Ni;break;case as.translation:case as.scale:h=es;break;default:n.itemSize===1?h=Pi:h=es;break}let f=s.interpolation!==void 0?Ey[s.interpolation]:xs,u=this._getArrayFromAccessor(n);for(let p=0,x=l.length;p<x;p++){let d=new h(l[p]+"."+as[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(d),a.push(d)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?au:Yl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dy(i,e,t){let n=e.attributes,s=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new ne(l[0],l[1],l[2]),new ne(c[0],c[1],c[2])),o.normalized){let h=lu(Pr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new ne,l=new ne;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,x=u.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),u.normalized){let d=lu(Pr[u.componentType]);l.multiplyScalar(d)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Tn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Hd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=ou[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),yi(i,e),Dy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Cy(i,e.targets,t):i})}var Wd="./swordswoman-video-fit/",Kl="./swordswoman/";var Xd=async(i,e)=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t[e]()},hu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));async function qd(){let i=new Es,e=(C,z)=>new Promise((b,P)=>i.load(Kl+C+".webp",D=>{D.flipY=!1,z&&(D.colorSpace=kt),D.anisotropy=4,D.wrapS=D.wrapT=ci,b(D)},void 0,()=>P(Error(C)))),t=["body","head","sword","fist","cloak"],[n,s,r,...a]=await Promise.all([Xd(Kl+"her.json","json"),Xd(Kl+"her.bin","arrayBuffer"),new Xl().loadAsync(Wd+"robot.glb"),...t.flatMap(C=>[e(C+"-color",!0),e(C+"-orm"),e(C+"-normal")])]),o={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,u4:Uint32Array},l=([C,z,b])=>new o[b](s,C,z),c=new mn,h=n.bones,f=h.length,u=h.map((C,z)=>new ne(...n.rest[z]??n.rest[C])),p=C=>{let z=new Pt,b=l(C.pos),P=new Float32Array(b.length);for(let D=0;D<b.length;D++)P[D]=C.lo[D%3]+b[D]/65535*C.size[D%3];return z.setAttribute("position",new pt(P,3)),z.setAttribute("normal",new pt(l(C.nor),3,!0)),z.setAttribute("uv",new pt(l(C.uv),2,!0)),z.setIndex(new pt(l(C.idx),1)),C.si&&(z.setAttribute("skinIndex",new pt(l(C.si),4)),z.setAttribute("skinWeight",new pt(l(C.sw),4,!0))),z},x={body:{envMapIntensity:.9},head:{envMapIntensity:.5,metalness:0,roughness:1.5},sword:{envMapIntensity:1.7},fist:{envMapIntensity:.8,metalness:0},cloak:{envMapIntensity:.5,metalness:0,roughness:1.25,color:11838628,side:sn}},d=Object.fromEntries(t.map((C,z)=>[C,new _n({map:a[z*3],roughnessMap:a[z*3+1],metalnessMap:a[z*3+1],normalMap:a[z*3+2],metalness:1,roughness:1,...x[C]})])),g=C=>(C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,c.add(C),C),m=C=>new Ss(C.map(()=>new ji),C.map(z=>new Qe().makeTranslation(-z.x,-z.y,-z.z))),R=h.indexOf("head"),N=h.indexOf("chest"),v=n.cloth.points.map(C=>new ne(...C)),T=m([...u,u[R]]),E=m(v),L={};for(let[C,z]of[["body",T],["head",T],["cloak",E]]){let b=p(n.parts[C]);if(C==="head"){let D=b.attributes.position,k=b.attributes.skinIndex,j=new Float32Array(D.count*4),fe=b.attributes.skinWeight;for(let le=0;le<D.count;le++){let oe=hu(-.069,-.121,D.getZ(le))*hu(1.636,1.572,D.getY(le))*hu(1.47,1.534,D.getY(le)),ce=0;for(let be=0;be<4;be++)j[le*4+be]=fe.getComponent(le,be),j[le*4+be]<j[le*4+ce]&&(ce=be);if(oe>.004){for(let be=0;be<4;be++)j[le*4+be]*=1-oe;j[le*4+ce]=oe,k.setComponent(le,ce,f)}}b.setAttribute("skinWeight",new pt(j,4))}let P=g(new bs(b,d[C]));P.bind(z,new Qe),L[C]=P}L.sword=g(new ut(p(n.parts.sword),d.sword));let y=p(n.parts.fist),S=y.clone();{let C=S.attributes.position=y.attributes.position.clone(),z=S.attributes.normal=y.attributes.normal.clone(),b=y.index.clone();for(let P=0;P<C.count;P++)C.setZ(P,-C.getZ(P)),z.setZ(P,-z.getZ(P));for(let P=0;P<b.count;P+=3){let D=b.getX(P);b.setX(P,b.getX(P+1)),b.setX(P+1,D)}S.setIndex(b)}L.fistL=g(new ut(S,d.fist)),L.fistR=g(new ut(y,d.fist));let V=r.scene,J={},B=new Set;V.traverse(C=>{J[C.name]=C,C.isMesh&&(C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,B.add(C.material))});let H=new Map([...B].map(C=>[C,C.opacity])),M=-1,F=C=>{if(C!==M){M=C,V.visible=C>.01;for(let z of B){let b=C<1;z.transparent!==b&&(z.transparent=b,z.needsUpdate=!0),z.opacity=H.get(z)*C}V.traverse(z=>{z.isMesh&&(z.castShadow=C>.5)})}},W={belly:"pelvis",chest:"belly",neck:"chest",head:"neck"};for(let C of"LR")Object.assign(W,{["uarm"+C]:"chest",["farm"+C]:"uarm"+C,["hand"+C]:"farm"+C,["thigh"+C]:"pelvis",["shin"+C]:"thigh"+C,["foot"+C]:"shin"+C});let Y=new ne(1,1,1),$=new ne,Q=new Ot,G=new Ot,ie=new Qe,ee={},O={bones:h.map(()=>new ne),robot:new ne};function ae(C,z,b,P,D){let k=C.a,j=f*3;for(let ce=0;ce<f;ce++)$.set(k[ce*3],k[ce*3+1],k[ce*3+2]+z),O.bones[ce].copy($),Q.fromArray(k,j+ce*4).normalize(),T.bones[ce].matrixWorld.compose($,Q,Y);let fe=T.bones[N].matrixWorld;j+=f*4;for(let ce of["sword","fistL","fistR"])L[ce].position.set(k[j],k[j+1],k[j+2]+z),L[ce].quaternion.fromArray(k,j+3).normalize(),j+=7;let le=j;j+=3;for(let ce of P)ee[ce]=(ee[ce]??=new Ot).fromArray(k,j).normalize(),j+=4;for(let ce of P){let be=W[ce];be?J[ce].quaternion.copy(G.copy(ee[be]).invert().multiply(ee[ce])):(J[ce].quaternion.copy(ee[ce]),J[ce].position.set(k[le],k[le+1],k[le+2]+b),O.robot.copy(J[ce].position))}T.bones[f].matrixWorld.copy(T.bones[R].matrixWorld),D&&(ie.makeTranslation(k[j],k[j+1],k[j+2]),T.bones[f].matrixWorld.multiply(ie));let oe=C.c;for(let ce=0;ce<v.length;ce++){let be=E.bones[ce].matrixWorld;if(D){let Z=ce*7;$.set(oe[Z]/5e3,oe[Z+1]/5e3,oe[Z+2]/5e3+z),Q.set(oe[Z+3],oe[Z+4],oe[Z+5],oe[Z+6]).normalize(),be.compose($,Q,Y)}else be.multiplyMatrices(fe,ie.makeTranslation(v[ce].x-u[N].x,v[ce].y-u[N].y,v[ce].z-u[N].z))}return T.update(),E.update(),O}return{group:c,robot:V,set:ae,fade:F,bones:h,NB:f,parts:L,mat:d,rn:J}}var uu="./swordswoman-fight/",Yd="./swordswoman/";var Us=[{id:"combo",key:"J",name:"Combo",hint:"press again to go on",leave:.4},{id:"slash",key:"K",name:"Overhead",leave:.46},{id:"cuts",key:"L",name:"Two cuts",hint:"press again for the second",leave:.4},{id:"thrust",key:"U",name:"Thrust",leave:.34},{id:"sweep",key:"I",name:"Sweep",leave:.3},{id:"low",key:"O",name:"Diagonal",leave:.34}],hn={back:.5,on:.62,robot:.18,speed:4.2,turn:14,from:.05,until:.035,see:4.2,round:1.9},Kd=.48,yn={speed:1.45,run:3.7,gain:9,stop:11,turn:10,period:[.94,.6],duty:[.62,.36],lift:[.075,.13],heel:[26,52],toe:[15,9]},Cn={stand:2.05,near:1.55,walk:1.05,gap:.98,wait:[1,2.1],lie:[.7,1.1],enter:5.2,lunge:[.45,1.2]},Zd={high:{at:[-4.9,5.9,-3.9],to:[0,.55,.5],fov:24},close:{back:2.55,side:2.75,up:1,look:.84,on:.95,fov:40}},Gn={time:.1,steps:26,from:.62,tip:1.1,speed:[9,20],color:16718356,alpha:.55},Jd={cut:[[1,.62,.28],[1,.25,.05],16756848,.75,3],thrust:[[1,.75,.4],[1,.3,.08],16763024,1,4],kick:[[.93,.94,.97],[.7,.72,.78],15265012,.5,0],land:[[.5,.52,.58],[.42,.44,.5],11186363,0,0],hurt:[[1,.5,.2],[1,.2,.05],16744512,.8,3]},Os={cut:70,kick:34,thrust:100,land:50,hurt:60,life:.5,speed:5.5,drag:5,fall:7},Zl={cut:.022,kick:.03,thrust:.036,land:.018,hurt:.03,time:.22};var st=(i,e,t)=>Math.min(t,Math.max(e,i)),yt=i=>(i=st(i,0,1),i*i*(3-2*i)),It=(i,e,t)=>i+(e-i)*t,In=Math.PI/180,He=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],Ve=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],Zt=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],un=(i,e,t)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],tn=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],ft=i=>Math.hypot(i[0],i[1],i[2]),vn=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],ni=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t],gt=i=>{let e=ft(i)||1e-9;return[i[0]/e,i[1]/e,i[2]/e]},Le=(i,e)=>[i[3]*e[0]+i[0]*e[3]+i[1]*e[2]-i[2]*e[1],i[3]*e[1]-i[0]*e[2]+i[1]*e[3]+i[2]*e[0],i[3]*e[2]+i[0]*e[1]-i[1]*e[0]+i[2]*e[3],i[3]*e[3]-i[0]*e[0]-i[1]*e[1]-i[2]*e[2]],vt=i=>[-i[0],-i[1],-i[2],i[3]],Mn=i=>{let e=Math.hypot(i[0],i[1],i[2],i[3])||1e-9;return[i[0]/e,i[1]/e,i[2]/e,i[3]/e]},Pe=(i,e)=>{let t=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*e[2]-s*e[1]),o=2*(s*e[0]-t*e[2]),l=2*(t*e[1]-n*e[0]);return[e[0]+r*a+n*l-s*o,e[1]+r*o+s*a-t*l,e[2]+r*l+t*o-n*a]},Bn=(i,e,t)=>{let n=i[0]*e[0]+i[1]*e[1]+i[2]*e[2]+i[3]*e[3],s=1;n<0&&(n=-n,s=-1);let r=1-t,a=t;if(n<.9995){let o=Math.acos(n),l=Math.sin(o);r=Math.sin(r*o)/l,a=Math.sin(t*o)/l}return a*=s,Mn([i[0]*r+e[0]*a,i[1]*r+e[1]*a,i[2]*r+e[2]*a,i[3]*r+e[3]*a])},vi=(i,e)=>{let t=Math.sin(e/2);return[i[0]*t,i[1]*t,i[2]*t,Math.cos(e/2)]},bn=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],Ft=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Ua=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],ii=i=>{let e=i[3]<0?-1:1,t=Math.hypot(i[0],i[1],i[2]),n=t<1e-7?2*e:2*Math.atan2(t,i[3]*e)/t*e;return[i[0]*n,i[1]*n,i[2]*n]},Bi=i=>{let e=ft(i);return e<1e-7?[i[0]/2,i[1]/2,i[2]/2,1]:vi(Zt(i,1/e),e)},Nr=(i,e)=>{let t=vn(i,e),n=tn(i,e);return n<-.99999?vi(gt(vn(i,Math.abs(i[0])<.8?[1,0,0]:[0,1,0])),Math.PI):Mn([t[0],t[1],t[2],1+n])},Bt=i=>(i=(i+Math.PI)%(2*Math.PI),(i<0?i+2*Math.PI:i)-Math.PI),Jl=i=>{let e=Pe(i,[0,0,1]);return Math.hypot(e[0],e[2])>.2?Math.atan2(e[0],e[2]):Math.atan2(-Pe(i,[0,1,0])[0],-Pe(i,[0,1,0])[2])},Oa=(i,e,t)=>{let n=i[0]+e[1]+t[2],s;return n>0?(s=.5/Math.sqrt(n+1),[(e[2]-t[1])*s,(t[0]-i[2])*s,(i[1]-e[0])*s,.25/s]):i[0]>e[1]&&i[0]>t[2]?(s=2*Math.sqrt(1+i[0]-e[1]-t[2]),[.25*s,(e[0]+i[1])/s,(t[0]+i[2])/s,(e[2]-t[1])/s]):e[1]>t[2]?(s=2*Math.sqrt(1+e[1]-i[0]-t[2]),[(e[0]+i[1])/s,.25*s,(t[1]+e[2])/s,(t[0]-i[2])/s]):(s=2*Math.sqrt(1+t[2]-i[0]-e[1]),[(t[0]+i[2])/s,(t[1]+e[2])/s,.25*s,(i[1]-e[0])/s])},$l=(i,e)=>{let t=gt(un(e,i,-tn(e,i)));return Oa(i,t,vn(i,t))},Fa=(i,e,t,n,s)=>{let r=Ve(e,i),a=st(ft(r),Math.abs(t-n)+1e-4,t+n-1e-5);r=gt(r);let o=(t*t-n*n+a*a)/(2*a),l=gt(un(s,r,-tn(s,r)));return un(un(i,r,o),l,Math.sqrt(Math.max(0,t*t-o*o)))};function Dr(i,e,t,n){let s=Ve(e,i),r=Ve(n,t),a=Ve(i,t),o=tn(s,s),l=tn(r,r),c=tn(r,a),h,f;if(l<1e-9)f=0,h=st(-tn(s,a)/o,0,1);else{let p=tn(s,a),x=tn(s,r),d=o*l-x*x;h=d>1e-9?st((x*c-p*l)/d,0,1):0,f=(x*h+c)/l,f<0?(f=0,h=st(-p/o,0,1)):f>1&&(f=1,h=st((x-p)/o,0,1))}let u=un(i,s,h);return[ft(Ve(u,un(t,r,f))),u,h]}var Mt=29,Ut=Mt*7+21,zi=60;function $d(i,e){let t=new Int16Array(e),n={};for(let[s,r]of Object.entries(i)){if(s==="cloak")continue;let a=r.frames,o=new Float32Array(a*Ut);for(let l=0;l<o.length;l++){let c=l%Ut,h=c<Mt*3||c>=Mt*7&&(c-Mt*7)%7<3;o[l]=t[r.at+l]/(h?5e3:32e3)}n[s]={name:s,n:a,a:o,time:(a-1)/zi,hits:r.hits,stops:r.stops}}return n}function jd(i,e){let t=[];for(let n of e){let s=[],r=!1;for(let a=0;a<i.n;a++){let o=a*Ut+n*3,l=Math.max(0,a-1)*Ut+n*3,c=Math.min(i.n-1,a+1)*Ut+n*3,h=Math.hypot(i.a[c]-i.a[l],i.a[c+2]-i.a[l+2])*30,f=h<.3&&i.a[o+1]<.045;f&&!r&&s.push([a/zi,a/zi]),f&&(s.at(-1)[1]=a/zi),r=f}t.push(s.filter(([a,o])=>o-a>.05))}return t}function Ba(i,e,t){let n=st(e*zi,0,i.n-1),s=Math.min(i.n-2,Math.floor(n)),r=n-s,a=s*Ut,o=i.a;for(let l=0;l<Ut;l++)t[l]=o[a+l]+(o[a+Ut+l]-o[a+l])*r;for(let l=Mt*3;l<Ut;l+=l<Mt*7?4:7){let c=l>=Mt*7?l+3:l,h=Math.hypot(t[c],t[c+1],t[c+2],t[c+3])||1;t[c]/=h,t[c+1]/=h,t[c+2]/=h,t[c+3]/=h}return t}var Qd=["pelvis","spine","chest","neck","head","clavL","clavR"],Uy={spine:"pelvis",chest:"spine",neck:"chest",head:"neck",clavL:"chest",clavR:"chest",uarmL:"clavL",uarmR:"clavR",thighL:"pelvis",thighR:"pelvis"},Oy=[["shH","clav","uarm"],["elH","uarm","farm"],["knH","thigh","shin"]],Nt={pel:0,rot:1,sp:8,sr:9,elL:10,elR:11,knL:12,knR:13,twist:14,fistP:17,fistR:18,wrist:19,gripP:20,gripR:21,wristR:22},za=24;function ep(i){let e=Object.fromEntries(i.bones.map((ee,O)=>[ee,O])),t=i.bones.map((ee,O)=>i.rest[O]??i.rest[ee]),n=ee=>t[e[ee]],s=(ee,O)=>ft(Ve(n(ee),n(O))),r=s("uarmL","farmL"),a=s("farmL","handL"),o=s("thighL","shinL"),l=s("shinL","footL"),c={L:Ve(n("footL"),n("toeL")),R:Ve(n("footR"),n("toeR"))},h=(ee,O)=>{let ae=(typeof O=="number"?O:e[O])*3;return[ee[ae],ee[ae+1],ee[ae+2]]},f=(ee,O)=>{let ae=Mt*3+(typeof O=="number"?O:e[O])*4;return[ee[ae],ee[ae+1],ee[ae+2],ee[ae+3]]},u=(ee,O=0)=>{let ae=Mt*7+O*7;return[ee[ae],ee[ae+1],ee[ae+2]]},p=(ee,O=0)=>{let ae=Mt*7+O*7+3;return[ee[ae],ee[ae+1],ee[ae+2],ee[ae+3]]},x=new Float64Array(za*3),d=new Float64Array(za*3),g=new Float64Array(za).fill(14),m=ee=>[x[ee*3],x[ee*3+1],x[ee*3+2]],R=new Float32Array(Ut),N=new Float32Array(Ut),v=new Float32Array(Ut),T=1/60,E=0,L=(ee,O)=>R.set(O,(typeof ee=="number"?ee:e[ee])*3),y=(ee,O)=>R.set(O,Mt*3+(typeof ee=="number"?ee:e[ee])*4);function S(ee,O){let ae=Ft(-O.yaw),C=k=>Pe(ae,[k[0]-O.x,k[1],k[2]-O.z]),z=k=>Le(ae,k),b=h(ee,"chest"),P=vt(f(ee,"chest")),D=h(ee,"pelvis");return{pel:C(D),rot:Qd.map(k=>z(f(ee,k))),sp:Pe(P,Ve(u(ee),b)),sr:Le(P,p(ee)),el:["L","R"].map(k=>Pe(P,Ve(h(ee,"farm"+k),b))),kn:["L","R"].map(k=>Pe(ae,Ve(h(ee,"shin"+k),D)))}}let V={x:0,z:0,yaw:0};function J(ee,O,ae,C=14){if(!E)return;g.fill(C);let z=S(R,ae),b=S(N,ae),P=S(ee,V),D=S(O,V),k=T,j=(fe,le,oe)=>{for(let ce=0;ce<3;ce++)x[fe*3+ce]=le[ce],d[fe*3+ce]=st((le[ce]-oe[ce])/k,-14,14)};j(Nt.pel,Ve(z.pel,P.pel),Ve(b.pel,D.pel));for(let fe=0;fe<7;fe++)j(Nt.rot+fe,ii(Le(z.rot[fe],vt(P.rot[fe]))),ii(Le(b.rot[fe],vt(D.rot[fe]))));j(Nt.sp,Ve(z.sp,P.sp),Ve(b.sp,D.sp)),j(Nt.sr,ii(Le(z.sr,vt(P.sr))),ii(Le(b.sr,vt(D.sr))));for(let[fe,le]of["L","R"].entries())j(Nt["el"+le],Ve(z.el[fe],P.el[fe]),Ve(b.el[fe],D.el[fe])),j(Nt["kn"+le],Ve(z.kn[fe],P.kn[fe]),Ve(b.kn[fe],D.kn[fe]));for(let fe=Nt.twist;fe<za;fe++)for(let le=0;le<3;le++)x[fe*3+le]=d[fe*3+le]=0;B=!0}let B=!1,H={L:0,R:0},M=["uarmL","farmL","uarmR","farmR","thighL","shinL","thighR","shinR"],F={};function W(ee){for(let O=0;O<za;O++){let ae=g[O],C=Math.exp(-ae*ee);for(let z=O*3;z<O*3+3;z++){let b=d[z]+ae*x[z];x[z]=(x[z]+b*ee)*C,d[z]=(d[z]-b*ae*ee)*C}}}let Y={};function $(ee,O,ae,C,z,b){let P=gt(Ve(O.wr,O.sh)),D=fe=>un(fe,P,-tn(fe,P)),k=gt(He(D(ae),[1e-6,0,0])),j=k;if(Y[ee]&&E){let fe=gt(He(D(Pe(z,Y[ee])),[1e-6,0,0])),le=Math.atan2(tn(vn(fe,k),P),tn(k,fe)),oe=(ee[0]==="k"?15:24)*b;Math.abs(le)>oe&&(j=Pe(vi(P,Math.sign(le)*oe),fe))}return Y[ee]=Pe(vt(z),j),j}function Q(ee,O,ae,C){E&&(v.set(N),N.set(R)),W(C),T=C;let z=Ft(-O.yaw),b=A=>h(ee,A),P=A=>f(ee,A),D={},k={};Qd.forEach((A,X)=>{D[A]=Mn(Le(Bi(m(Nt.rot+X)),P(A)))});let j=He(b("pelvis"),m(Nt.pel)),fe={},le=A=>He(j,Pe(D.pelvis,Pe(vt(P("pelvis")),Ve(b("thigh"+A),b("pelvis")))));for(let A of"LR"){let X=ae[A];fe[A]={ball:Pe(z,[X.ball[0]-O.x,X.ball[1],X.ball[2]-O.z]),q:Le(z,X.q),toe:Le(z,X.toe),air:X.air}}let oe=(o+l)*.997,ce=(A,X)=>He(A.ball,Pe(X?Le(A.q,bn(X)):A.q,c[A.s]));for(let A of"LR"){let X=fe[A],ge=le(A);X.s=A;let de=0,se=.8;if(ft(Ve(ce(X,0),ge))<=oe*.999)se=0;else if(ft(Ve(ce(X,se),ge))<oe*.999)for(let re=0;re<10;re++){let Me=(de+se)/2;ft(Ve(ce(X,Me),ge))>oe*.999?de=Me:se=Me}H[A]+=(se-H[A])*(1-Math.exp(-26*C)),H[A]<1e-4&&(H[A]=0),X.qq=H[A]?Le(X.q,bn(H[A])):X.q,X.an=ce(X,H[A])}for(let A=0;A<4;A++)for(let X of"LR"){let ge=fe[X],de=le(X),se=ft(Ve(ge.an,de));se>oe&&(j=un(j,gt(Ve(ge.an,de)),se-oe))}L("pelvis",j),k.pelvis=j;for(let A of["spine","chest","neck","head","clavL","clavR"]){let X=Uy[A];k[A]=He(k[X],Pe(D[X],Pe(vt(P(X)),Ve(b(A),b(X)))))}let be=D.chest,Z=k.chest,me=vt(P("chest")),_e=b("chest"),ve=He(Z,Pe(be,He(Pe(me,Ve(u(ee),_e)),m(Nt.sp)))),pe=Mn(Le(be,Le(Bi(m(Nt.sr)),Le(me,p(ee)))));if(ft(m(Nt.sp))+ft(m(Nt.sr))>.001&&He(ve,Pe(pe,[0,1.1,0]))[1]<.03){let X=Pe(pe,[0,1,0]),ge=gt([X[0],0,X[2]]),de=st((.03-ve[1])/1.1,-1,1),se=Math.sqrt(1-de*de);pe=Mn(Le(Nr(X,[ge[0]*se,de,ge[2]*se]),pe))}let U=vt(p(ee)),Ae=u(ee),Se=yt(ft(Ve(u(ee,1),He(Ae,Pe(p(ee),[0,-.062,0]))))/.16),I={};for(let A=0;A<3;A++){let X=[0,0,0];for(let[ge,de]of["L","R"].entries()){let se=u(ee,1+ge),re=p(ee,1+ge),Me=He(ve,Pe(pe,Pe(U,Ve(se,Ae)))),Re=Le(pe,Le(U,re));de==="L"&&Se>0&&(Me=ni(Me,He(Z,Pe(be,Pe(me,Ve(se,_e)))),Se),Re=Bn(Re,Le(be,Le(me,re)),Se));{let K=de==="L",Ie=K?be:pe,ye=K?Nt.fistP:Nt.gripP,Ne=K?Nt.fistR:Nt.gripR,Be=K?1:2,Te=vt(Ie);if(B&&E&&!A){let wt=Pe(Te,Ve(Pe(z,Ve(u(N,Be),[O.x,0,O.z])),Me)),mt=ii(Le(Le(Te,Le(z,p(N,Be))),vt(Le(Te,Re))));for(let Qt=0;Qt<3;Qt++)x[ye*3+Qt]=wt[Qt],x[Ne*3+Qt]=mt[Qt]}let Ze=m(ye),qe=m(Ne);ft(Ze)+ft(qe)>1e-4&&(Me=He(Me,Pe(Ie,Ze)),Re=Le(Ie,Le(Bi(qe),Le(Te,Re))))}let we=Pe(vt(re),Ve(b("hand"+de),se));{let K=de==="L"?1:2,Ie=de==="L"?Nt.wrist:Nt.wristR;if(B&&E&&!A){let ye=Ve(Pe(vt(p(N,K)),Ve(h(N,"hand"+de),u(N,K))),we);for(let Ne=0;Ne<3;Ne++)x[Ie*3+Ne]=ye[Ne]}we=He(we,m(Ie))}let Ce=He(Me,Pe(Re,we)),De="clav"+de,Fe=He(k[De],Pe(D[De],Pe(vt(P(De)),Ve(b("uarm"+de),b(De))))),Xe=ft(Ve(Ce,Fe))-(r+a)*.9985;if(I[de]={fp:Me,fr:Re,wr:Ce,sh:Fe},Xe>0&&de==="L"&&(Se>.5||ft(m(Nt.fistP))>.04)){let K=Zt(gt(Ve(Fe,Ce)),Xe);I[de].wr=He(Ce,K),I[de].fp=He(Me,K)}Xe>0&&!(de==="L"&&(Se>.5||ft(m(Nt.fistP))>.04))&&(X=un(X,gt(Ve(Fe,Ce)),Xe))}if(ft(X)<1e-4)break;ve=He(ve,X)}let _=(A,X,ge,de,se,re)=>{let Me=gt(Ve(b(X),b(A))),Re=gt(Ve(de,ge)),we=Le(Nr(Me,Re),P(A)),Ce=M.indexOf(A),De=Nt.twist*3+Ce;if(B&&E){let Fe=Le(z,f(N,A)),Xe=Le(Fe,vt(we)),K=2*Math.atan2(Xe[0]*Re[0]+Xe[1]*Re[1]+Xe[2]*Re[2],Xe[3]);x[De]=st(Bt(K),-1.6,1.6),d[De]=0}return Math.abs(x[De])>1e-4&&(we=Le(vi(Re,x[De]),we)),Mn(we)};for(let A of"LR"){let X=I[A],ge=He(Z,Pe(be,He(Pe(me,Ve(b("farm"+A),_e)),m(Nt["el"+A])))),de=Fa(X.sh,X.wr,r,a,$(A,X,Ve(ge,Zt(He(X.sh,X.wr),.5)),Z,be,C));L("uarm"+A,X.sh),L("farm"+A,de),L("hand"+A,X.wr),D["uarm"+A]=_("uarm"+A,"farm"+A,X.sh,de),D["farm"+A]=_("farm"+A,"hand"+A,de,X.wr),D["hand"+A]=Mn(Le(D["farm"+A],Le(vt(P("farm"+A)),P("hand"+A)))),k["uarm"+A]=X.sh,k["farm"+A]=de,R.set(X.fp,Mt*7+(A==="L"?7:14)),R.set(X.fr,Mt*7+(A==="L"?10:17));let se=fe[A],re=le(A),Me=He(j,Ve(b("shin"+A),b("pelvis"))),Re=He(b("toe"+A),Pe(P("foot"+A),c[A])),we=Zt(Ve(Ve(se.an,Re),Ve(j,b("pelvis"))),.5),Ce=He(Me,we),De=Nt["kn"+A];if(B&&E){let Xe=Pe(z,Ve(h(N,"shin"+A),[O.x,0,O.z]));for(let K=0;K<3;K++)x[De*3+K]=Xe[K]-Ce[K]}let Fe=Fa(re,se.an,o,l,$("k"+A,{sh:re,wr:se.an},Ve(He(Ce,m(De)),Zt(He(re,se.an),.5)),j,D.pelvis,C));L("thigh"+A,re),L("shin"+A,Fe),L("foot"+A,se.an),L("toe"+A,se.ball),D["thigh"+A]=_("thigh"+A,"shin"+A,re,Fe),D["shin"+A]=_("shin"+A,"foot"+A,Fe,se.an),D["foot"+A]=se.qq??se.q,D["toe"+A]=se.toe,k["thigh"+A]=re,k["shin"+A]=Fe;for(let[Xe,K,Ie]of Oy)L(Xe+A,k[Ie+A]),y(Xe+A,Bn(D[K+A],D[Ie+A],.5));L("hiH"+A,re),y("hiH"+A,Bn(D.pelvis,D["thigh"+A],.5))}B=!1;for(let A in k)!A.startsWith("th")&&!A.startsWith("sh")&&!/arm/.test(A)&&L(A,k[A]);for(let A in D)y(A,D[A]);R.set(ve,Mt*7),R.set(pe,Mt*7+3);let q=Ft(O.yaw);for(let A=0;A<Mt;A++){let X=Pe(q,h(R,A));L(A,[X[0]+O.x,X[1],X[2]+O.z]),y(A,Le(q,f(R,A)))}for(let A=0;A<3;A++){let X=Pe(q,u(R,A)),ge=Mt*7+A*7;R.set([X[0]+O.x,X[1],X[2]+O.z],ge),R.set(Le(q,p(R,A)),ge+3)}return E||(N.set(R),v.set(R),E=1),R}return{pose:Q,change:J,out:R,last:N,P:ee=>h(R,ee),Q:ee=>f(R,ee),I:e,ANK:c,blade:(ee=R)=>[u(ee),p(ee)],feetOf:(ee,O)=>({ball:h(ee,"toe"+O),q:f(ee,"foot"+O),toe:f(ee,"toe"+O)}),bp:h,left:()=>ft(m(Nt.pel))}}var jl={stance:3.2,words:2.3,video:2.9,combo:3.1,hurt:2.4},Ql={words:{start:0,shift:.22,lift:.46,top:.7,go:.8,over:.88,hit:.96,low:1.05,drag:1.16,sag:1.3,push:1.52,back:1.8,end:2.16,stepOff:.72,stepOn:.94,homeOff:1.46,homeOn:1.74},video:{start:0,brace:.123,raise:.247,high:.37,past:.525,back:.679,hang:.895,coil:1.08,go:1.205,over:1.289,fall:1.373,hit:1.456,low:1.54,bite:1.591,sag:1.746,gather:1.9,lift:2.06,pull:2.251,turn:2.411,ready:2.602,backOff:0,backOn:.154,passOff:1.08,passOn:1.456,pivotOff:1.08,pivotOn:1.498,homeOff:2.028,homeOn:2.347,unpivotOff:2.347,unpivotOn:2.634,end:2.9},combo:{start:0,lift:.143,high:.215,back:.323,coil:.43,go:.514,over:.599,hit1:.683,low:.768,drag:.905,turn:1.033,loop:1.128,draw:1.214,load:1.339,swing:1.41,lash:1.452,hit2:1.493,past:1.535,reach:1.66,hold:1.789,ease:1.9,drop:2.12,sweep:2.34,round:2.56,ready:2.8,passOff:.287,passOn:.641,pivotOff:.323,pivotOn:.683,spinOff:1.267,spinOn:1.535,followOff:1.303,followOn:1.577,unspinOff:1.94,unspinOn:2.66,homeOff:2.18,homeOn:2.7,end:3.1},hurt:{start:0,knock:.05,snap:.11,arch:.18,fling:.3,fold:.42,stagger:.55,sink:.7,low:.85,hold:1.05,rise:1.24,push:1.48,pass:1.67,set:1.9,ready:2.15,backOff:.24,backOn:.52,turnOff:.46,turnOn:.74,homeOff:1.48,homeOn:1.9,unturnOff:1.84,unturnOn:2.18,end:2.4}},tp={hips:0,chest:.035,head:.05,arms:.065,blade:.095};var Wt={px:0,py:-.075,pz:0,hy:-28,hp:4,hr:0,cy:-16,cp:6,cr:0,ly:0,lp:3,ga:38,gz:-6,gr:.43,be:50,ba:9,tilt:0,dr:.1,el:0,er:0,lh:0,rh:14},ki={L:{x:.11,z:.27,yaw:8},R:{x:-.13,z:-.21,yaw:-38}},np={words:1,video:0,combo:0,hurt:0},Fy={keys:[{at:"start",...Wt},{at:"shift",pz:-.07,py:-.1,hy:-36,cy:-30,cp:2,ga:53,gr:.44,be:61,gz:-6,ba:8,dr:.1,tilt:1,el:3,er:0},{at:"lift",pz:-.1,py:-.1,hy:-42,cy:-38,cp:-6,lp:-2,ga:110,gr:.46,be:96,ba:2,el:17,er:15,lh:18,rh:6,tilt:7,gz:-7,dr:.1},{at:"top",pz:-.09,py:-.05,hy:-38,cy:-34,cp:-14,lp:0,ga:168,gr:.47,be:210,ba:-2,el:23,er:24,lh:0,rh:6,tilt:26,gz:-6,dr:.11},{at:"go",pz:.04,py:-.05,hy:-14,cy:-22,cp:-8,ga:170,gr:.46,be:200,tilt:25},{at:"over",pz:.15,py:-.09,hy:0,cy:-6,cp:10,ga:140,gr:.48,be:122,tilt:16},{at:"hit",pz:.22,py:-.14,hy:8,cy:6,cp:26,lp:12,ga:92,gr:.53,be:22,ba:0,el:0,er:0,rh:34,tilt:0},{at:"low",pz:.25,py:-.18,hy:12,cy:12,cp:38,ga:51,gr:.55,be:-13,ba:2,rh:42,gz:-10,dr:.12,tilt:-1,el:4,er:-1},{at:"drag",pz:.27,py:-.2,hy:13,cy:15,cp:36,lp:14,ga:39,gr:.5,be:-14,rh:46,gz:-6,ba:2,dr:.1,tilt:0,el:0,er:0},{at:"sag",pz:.28,py:-.19,hy:12,cy:14,cp:36,ga:38,gr:.48,be:-9,ba:4,gz:-6,dr:.1,tilt:0,el:0,er:0},{at:"push",pz:.16,py:-.15,hy:-4,cy:4,cp:30,lp:8,ga:38,gr:.45,be:6,rh:24,gz:-6,ba:5,dr:.1,tilt:0,el:0,er:0},{at:"back",pz:.02,py:-.1,hy:-24,cy:-12,cp:12,lp:4,ga:39,gr:.43,be:36,ba:9},{at:"end",...Wt}],steps:[{foot:"L",off:"stepOff",on:"stepOn",x:.1,z:.6,yaw:4,lift:.09},{foot:"L",off:"homeOff",on:"homeOn",...ki.L,lift:.06}]},By={keys:[{at:"start",...Wt},{at:"brace",px:-.04,py:-.07,pz:-.04,hy:-37,hp:7,hr:0,cy:-30,cp:10,cr:-2,ly:2,lp:8,ga:47,gz:-10,gr:.47,be:56,ba:5,el:-3,er:4},{at:"raise",px:-.01,py:-.06,pz:-.1,hy:-42,hp:6,hr:-1,cy:-40,cp:9,cr:1,ly:6,lp:6,ga:51,gz:-21,gr:.44,be:84,ba:4,el:-16,er:7,tilt:5},{at:"high",px:.05,py:-.04,pz:-.12,hy:-47,hp:4,hr:-1,cy:-51,cp:9,cr:-1,ly:2,lp:4,ga:74,gz:-17,gr:.45,be:94,ba:-3,el:-30,er:12,tilt:12},{at:"past",px:.07,py:-.04,pz:-.14,hy:-47,hp:1,hr:0,cy:-49,cp:4,cr:2,ly:0,lp:2,ga:112,gz:-10,gr:.47,be:140,ba:-5,el:-20,er:9,tilt:24},{at:"back",px:.06,py:-.05,pz:-.14,hy:-34,hp:2,hr:1,cy:-37,cp:3,cr:-3,ly:0,lp:0,ga:155,gz:-2,gr:.47,be:171,ba:-11,el:-2,er:5,tilt:26},{at:"hang",px:.01,py:-.07,pz:-.14,hy:-29,hp:2,hr:1,cy:-24,cp:6,cr:-3,ly:2,lp:2,ga:170,gz:-2,gr:.45,be:230,ba:-3,el:4,er:9,tilt:25,dr:.09},{at:"coil",px:-.12,py:-.11,pz:-.06,hy:-22,hp:2,hr:0,cy:-15,cp:11,cr:-6,ly:1,lp:6,ga:166,gz:2,gr:.45,be:222,ba:6,el:4,er:8,tilt:25,dr:.12},{at:"go",px:-.14,py:-.12,pz:.02,hy:-2,hp:1,hr:0,cy:-9,cp:15,cr:-6,ly:3,lp:10,ga:149,gz:12,gr:.49,be:178,ba:12,el:6,er:5,tilt:22,dr:.11},{at:"over",px:-.15,py:-.12,pz:.07,hy:14,hp:2,hr:-1,cy:1,cp:21,cr:-5,ly:2,lp:14,ga:122,gz:7,gr:.53,be:126,ba:6,el:7,er:2,tilt:10},{at:"fall",px:-.17,py:-.1,pz:.14,hy:30,hp:2,hr:-1,cy:19,cp:24,cr:-4,ly:4,lp:17,ga:83,gz:11,gr:.56,be:65,ba:2,el:4,er:2,tilt:4},{at:"hit",px:-.2,py:-.15,pz:.27,hy:46,hp:2,hr:-1,cy:33,cp:31,cr:-1,ly:6,lp:20,ga:52,gz:0,gr:.59,be:6,ba:3,el:3,er:1,tilt:0},{at:"low",px:-.22,py:-.19,pz:.36,hy:57,hp:2,hr:-1,cy:39,cp:39,cr:3,ly:8,lp:24,ga:35,gz:-4,gr:.56,be:-23,ba:-2,el:2,er:1,dr:.1,tilt:1},{at:"bite",px:-.22,py:-.22,pz:.41,hy:63,hp:7,hr:1,cy:41,cp:50,cr:6,ly:9,lp:26,ga:35,gz:-5,gr:.56,be:-26,ba:-6,el:-1,er:1,dr:.09,tilt:0},{at:"sag",px:-.17,py:-.19,pz:.42,hy:59,hp:12,hr:-1,cy:41,cp:50,cr:6,ly:9,lp:22,ga:34,gz:-6,gr:.55,be:-23,ba:-5,el:-6,er:3,dr:.11,tilt:0},{at:"gather",px:-.15,py:-.12,pz:.38,hy:47,hp:2,hr:-1,cy:37,cp:49,cr:7,ly:8,lp:20,ga:33,gz:-7,gr:.56,be:-24,ba:-2,el:0,er:1,dr:.1,tilt:0},{at:"lift",px:-.08,py:-.07,pz:.2,hy:41,hp:0,hr:-2,cy:30,cp:34,cr:5,ly:6,lp:16,ga:36,gz:-7,gr:.56,be:-26,ba:5,el:3,er:0,dr:.1,tilt:0},{at:"pull",px:-.06,py:-.02,pz:.09,hy:25,hp:2,hr:2,cy:14,cp:23,cr:-1,ly:4,lp:12,ga:38,gz:-2,gr:.54,be:-3,ba:10,el:-3,er:-5},{at:"turn",px:-.09,py:-.03,pz:-.01,hy:-11,hp:3,hr:4,cy:-11,cp:14,cr:2,ly:2,lp:8,ga:52,gz:2,gr:.52,be:27,ba:11,el:-6,er:-1},{at:"ready",px:-.08,py:-.03,pz:-.05,hy:-29,hp:1,hr:1,cy:-28,cp:7,cr:0,ly:1,lp:5,ga:50,gz:-2,gr:.48,be:48,ba:13,el:-2,er:-4},{at:"end",...Wt}],steps:[{foot:"R",off:"backOff",on:"backOn",x:-.11,z:-.36,yaw:-38,lift:.04},{foot:"R",off:"passOff",on:"passOn",x:-.05,z:.84,yaw:30,lift:.11},{foot:"R",off:"homeOff",on:"homeOn",...ki.R,lift:.07},{foot:"L",off:"pivotOff",on:"pivotOn",x:.14,z:.2,yaw:55,lift:.035,tip:6},{foot:"L",off:"unpivotOff",on:"unpivotOn",...ki.L,lift:.035,tip:6}]},zy={keys:[{at:"start",...Wt},{at:"lift",px:-.08,py:-.07,pz:-.02,hy:-38,hp:6,hr:0,cy:-38,cp:7,cr:-2,ly:2,lp:6,ga:60,gz:-12,gr:.45,be:77,ba:-2,el:-8,er:6,tilt:4},{at:"high",px:-.08,py:-.08,pz:.01,hy:-41,hp:8,hr:0,cy:-45,cp:9,cr:-4,ly:3,lp:4,ga:86,gz:-17,gr:.46,be:110,ba:-8,el:-13,er:6,tilt:14},{at:"back",px:-.09,py:-.09,pz:.07,hy:-37,hp:7,hr:0,cy:-44,cp:10,cr:-6,ly:2,lp:3,ga:134,gz:-11,gr:.45,be:153,ba:-14,el:-2,er:6,tilt:20},{at:"coil",px:-.08,py:-.09,pz:.13,hy:-21,hp:7,hr:-1,cy:-35,cp:14,cr:-4,ly:2,lp:6,ga:138,gz:-9,gr:.5,be:159,ba:-9,el:-3,er:3,tilt:20},{at:"go",px:-.1,py:-.09,pz:.19,hy:3,hp:6,hr:0,cy:-12,cp:13,cr:1,ly:3,lp:8,ga:114,gz:-4,gr:.52,be:128,ba:5,el:-12,er:2,tilt:14},{at:"over",px:-.12,py:-.08,pz:.26,hy:23,hp:3,hr:0,cy:6,cp:9,cr:5,ly:4,lp:10,ga:74,gz:-10,gr:.54,be:54,ba:-16,el:-14,er:1,tilt:9},{at:"hit1",px:-.14,py:-.09,pz:.32,hy:38,hp:2,hr:0,cy:22,cp:8,cr:5,ly:5,lp:12,ga:46,gz:-7,gr:.56,be:-5,ba:16,el:-10,er:0,tilt:4},{at:"low",px:-.15,py:-.12,pz:.35,hy:46,hp:2,hr:1,cy:30,cp:12,cr:4,ly:8,lp:15,ga:36,gz:-14,gr:.56,be:-31,ba:14,el:-6,er:0,tilt:0},{at:"drag",px:-.12,py:-.15,pz:.4,hy:52,hp:2,hr:2,cy:36,cp:20,cr:5,ly:10,lp:16,ga:34,gz:-22,gr:.56,be:-35,ba:-9,el:4,er:1,dr:.05,tilt:0},{at:"turn",px:-.13,py:-.15,pz:.42,hy:51,hp:2,hr:1,cy:35,cp:20,cr:7,ly:10,lp:14,ga:39,gz:-26,gr:.53,be:-25,ba:-23,el:15,er:5,dr:.06,tilt:-2},{at:"loop",px:-.11,py:-.14,pz:.45,hy:47,hp:2,hr:2,cy:27,cp:20,cr:9,ly:10,lp:12,ga:44,gz:-19,gr:.53,be:-14,ba:-64,el:-24,er:9,dr:.06,tilt:-2},{at:"draw",px:-.11,py:-.12,pz:.47,hy:45,hp:1,hr:3,cy:19,cp:18,cr:10,ly:12,lp:10,ga:62,gz:-14,gr:.5,be:-4,ba:-102,el:-3,er:10,dr:.1,tilt:0},{at:"load",px:-.1,py:-.11,pz:.48,hy:55,hp:2,hr:3,cy:16,cp:15,cr:13,ly:20,lp:8,ga:84,gz:6,gr:.53,be:0,ba:-93,el:-8,er:12,dr:.1,tilt:0},{at:"swing",px:-.09,py:-.11,pz:.46,hy:63,hp:2,hr:2,cy:55,cp:12,cr:10,ly:32,lp:8,ga:82,gz:43,gr:.54,be:0,ba:-57,el:-9,er:10,dr:.1,tilt:0},{at:"lash",px:-.09,py:-.1,pz:.46,hy:72,hp:3,hr:2,cy:74,cp:11,cr:9,ly:42,lp:8,ga:81,gz:74,gr:.52,be:0,ba:-28,el:-24,er:9,dr:.07,tilt:0},{at:"hit2",px:-.08,py:-.11,pz:.46,hy:85,hp:2,hr:2,cy:99,cp:9,cr:10,ly:52,lp:8,ga:74,gz:90,gr:.57,be:-1,ba:14,el:-44,er:0,dr:.41,tilt:0},{at:"past",px:-.07,py:-.11,pz:.47,hy:97,hp:2,hr:2,cy:123,cp:7,cr:12,ly:60,lp:8,ga:79,gz:106,gr:.47,be:-3,ba:83,el:10,er:8,dr:.44,tilt:0},{at:"reach",px:-.05,py:-.14,pz:.49,hy:119,hp:2,hr:3,cy:145,cp:7,cr:11,ly:66,lp:8,ga:85,gz:96,gr:.51,be:0,ba:118,el:46,er:17,dr:.47,tilt:0},{at:"hold",px:-.02,py:-.15,pz:.5,hy:124,hp:3,hr:3,cy:138,cp:10,cr:10,ly:62,lp:8,ga:86,gz:112,gr:.54,be:0,ba:159,el:-17,er:1,dr:.3,tilt:0},{at:"ease",px:-.04,py:-.15,pz:.48,hy:121,hp:4,hr:2,cy:143,cp:12,cr:10,ly:52,lp:8,ga:73,gz:117,gr:.56,be:4,ba:161,el:0,er:5,dr:.1,tilt:0},{at:"drop",px:.02,py:-.1,pz:.38,hy:99,hp:5,hr:0,cy:110,cp:21,cr:14,ly:36,lp:10,ga:56,gz:58,gr:.49,be:34,ba:94,el:0,er:26,dr:.11,tilt:0},{at:"sweep",px:.08,py:-.03,pz:.25,hy:67,hp:5,hr:-4,cy:57,cp:25,cr:7,ly:22,lp:10,ga:46,gz:30,gr:.47,be:54,ba:36,el:1,er:2,dr:.1,tilt:1},{at:"round",px:.04,py:-.04,pz:.16,hy:33,hp:3,hr:-3,cy:26,cp:17,cr:1,ly:12,lp:8,ga:44,gz:8,gr:.49,be:50,ba:15,el:0,er:0,dr:.1,tilt:-1},{at:"ready",px:-.01,py:-.06,pz:.07,hy:-9,hp:2,hr:0,cy:-3,cp:11,cr:0,ly:5,lp:5,ga:53,gz:8,gr:.53,be:38,ba:2,el:0,er:3},{at:"end",...Wt}],steps:[{foot:"R",off:"passOff",on:"passOn",x:.02,z:.77,yaw:36,lift:.09},{foot:"R",off:"followOff",on:"followOn",x:.05,z:.82,yaw:68,lift:.035,tip:6},{foot:"R",off:"homeOff",on:"homeOn",...ki.R,lift:.08},{foot:"L",off:"pivotOff",on:"pivotOn",x:.13,z:.21,yaw:50,lift:.035,tip:6},{foot:"L",off:"spinOff",on:"spinOn",x:.13,z:.18,yaw:115,lift:.035,tip:6},{foot:"L",off:"unspinOff",on:"unspinOn",...ki.L,lift:.035,tip:6}]},ky={keys:[{at:"start",...Wt},{at:"knock",px:-.09,py:-.07,pz:-.01,hy:-28,hp:1,hr:-1,cy:-18,cp:-14,cr:-1,ly:3,lp:16,ga:51,gz:-3,gr:.52,be:51,ba:4,el:1,er:-1},{at:"snap",px:-.06,py:-.05,pz:-.01,hy:-24,hp:-7,hr:-2,cy:2,cp:-38,cr:-6,ly:10,lp:-8,ga:70,gz:-2,gr:.52,be:64,ba:-1,el:-8,er:-1},{at:"arch",px:-.02,py:-.04,pz:-.09,hy:-18,hp:-7,hr:-2,cy:10,cp:-44,cr:-9,ly:20,lp:-34,ga:80,gz:5,gr:.51,be:72,ba:4,el:-15,er:0},{at:"fling",px:.04,py:-.07,pz:-.16,hy:-8,hp:6,hr:-1,cy:16,cp:-14,cr:-6,ly:17,lp:-12,ga:72,gz:8,gr:.51,be:60,ba:4,el:-6,er:-1,dr:.1,tilt:0},{at:"fold",px:.02,py:-.1,pz:-.3,hy:-11,hp:14,hr:1,cy:14,cp:10,cr:5,ly:6,lp:14,ga:58,gz:8,gr:.5,be:34,ba:2,el:2,er:-3,dr:.1,tilt:0},{at:"stagger",px:.1,py:-.18,pz:-.45,hy:-6,hp:13,hr:1,cy:12,cp:34,cr:3,ly:-3,lp:30,ga:46,gz:8,gr:.48,be:6,ba:0,el:2,er:0,dr:.1,tilt:0},{at:"sink",px:.14,py:-.2,pz:-.54,hy:6,hp:14,hr:1,cy:14,cp:50,cr:-8,ly:11,lp:36,ga:34,gz:4,gr:.5,be:-16,ba:5,el:0,er:0,dr:.07,tilt:-1},{at:"low",px:.15,py:-.18,pz:-.6,hy:18,hp:13,hr:1,cy:14,cp:54,cr:-11,ly:24,lp:38,ga:30,gz:2,gr:.5,be:-22,ba:7,el:0,er:0,dr:.07,tilt:-1},{at:"hold",px:.13,py:-.12,pz:-.63,hy:26,hp:10,hr:1,cy:14,cp:50,cr:-11,ly:28,lp:26,ga:32,gz:3,gr:.5,be:-20,ba:7,el:0,er:0,dr:.08,tilt:-1},{at:"rise",px:.04,py:-.1,pz:-.56,hy:30,hp:8,hr:1,cy:12,cp:42,cr:-4,ly:25,lp:16,ga:34,gz:2,gr:.5,be:-16,ba:4,el:2,er:0,dr:.1,tilt:0},{at:"push",px:-.05,py:-.11,pz:-.54,hy:19,hp:11,hr:-1,cy:9,cp:30,cr:4,ly:17,lp:10,ga:37,gz:0,gr:.49,be:-4,ba:6,el:0,er:0,dr:.1,tilt:1},{at:"pass",px:-.1,py:-.05,pz:-.44,hy:-6,hp:9,hr:-2,cy:-1,cp:20,cr:-3,ly:21,lp:8,ga:38,gz:-4,gr:.47,be:16,ba:8,el:0,er:0,dr:.1,tilt:1},{at:"set",px:-.09,py:-.09,pz:-.22,hy:-33,hp:5,hr:-1,cy:-21,cp:16,cr:0,ly:20,lp:10,ga:38,gz:-6,gr:.45,be:38,ba:9,el:0,er:0,dr:.1,tilt:0},{at:"ready",px:-.05,py:-.05,pz:-.07,hy:-37,hp:4,hr:-2,cy:-32,cp:12,cr:-2,ly:17,lp:8,ga:43,gz:-4,gr:.44,be:55,ba:5,el:2,er:-5},{at:"end",...Wt}],steps:[{foot:"L",off:"backOff",on:"backOn",x:.18,z:-.86,yaw:42,lift:.08},{foot:"L",off:"homeOff",on:"homeOn",...ki.L,lift:.08},{foot:"R",off:"turnOff",on:"turnOn",x:-.14,z:-.25,yaw:-12,lift:.035,tip:6},{foot:"R",off:"unturnOff",on:"unturnOn",...ki.R,lift:.035,tip:6}]},ec={words:Fy,video:By,combo:zy,hurt:ky};var fn=Math.PI/180,Sn=(i=0,e=0,t=0)=>new ne(i,e,t),tc=Sn(1),nc=Sn(0,1),Va=Sn(0,0,1),os=(i,e,t)=>Math.min(t,Math.max(e,i)),Fs=i=>(i=os(i,0,1),i*i*(3-2*i)),Mi=(i,e)=>new Ot().setFromAxisAngle(i,e),fu=(i,e,t)=>Mi(nc,i*fn).multiply(Mi(tc,e*fn)).multiply(Mi(Va,t*fn)),ip={px:"hips",py:"hips",pz:"hips",hy:"hips",hp:"hips",hr:"hips",lh:"hips",rh:"hips",cy:"chest",cp:"chest",cr:"chest",ly:"head",lp:"head",ga:"arms",gz:"arms",gr:"arms",el:"arms",er:"arms",tilt:"arms",dr:"arms",be:"blade",ba:"blade"},du=Sn(.09,-.028,0),pu={R:.062,L:-.062},Vy=.985;function Hy(i){let e=i.length,t=[],n=[],s=Array(e).fill(0);for(let r=0;r<e-1;r++)t[r]=i[r+1][0]-i[r][0],n[r]=(i[r+1][1]-i[r][1])/t[r];for(let r=1;r<e-1;r++)if(n[r-1]*n[r]>0){let a=2*t[r]+t[r-1],o=t[r]+2*t[r-1];s[r]=(a+o)/(a/n[r-1]+o/n[r])}return r=>{if(r<=i[0][0])return i[0][1];if(r>=i[e-1][0])return i[e-1][1];let a=0;for(;r>i[a+1][0];)a++;let o=(r-i[a][0])/t[a],l=1-o;return i[a][1]*(1+2*o)*l*l+s[a]*t[a]*o*l*l+i[a+1][1]*o*o*(3-2*o)-s[a+1]*t[a]*o*o*l}}var rp={};function Gy(i,e=ec[i]){let t=Ql[i],n={};for(let s of e.keys)if(t[s.at]===void 0)throw Error(`${i}: no time called ${s.at}`);for(let s of Object.keys(Wt))n[s]=Hy(e.keys.filter(r=>s in r).map(r=>[t[r.at],r[s]]));rp[i]=n}Object.keys(ec).forEach(i=>Gy(i));function Wy(i,e){if(i.free)return{...Wt,breath:0,...i.free};if(i==="stance"){let r=e/jl.stance*2*Math.PI,a=f=>(1-Math.cos(r-f*(1-Math.cos(r))))/2,o=a(0),l=a(.25),c=a(.5),h=Wt;return{...h,py:h.py-.024*o,px:h.px-.012*o,pz:h.pz-.028*o,hr:h.hr+1.5*o,hy:h.hy-2.5*o,cp:h.cp-7*l,cr:h.cr+1.5*l,cy:h.cy+3*l,ga:h.ga+5*c,gr:h.gr+.016*c,be:h.be+8*c,ba:h.ba+3*c,lp:h.lp+2*l,ly:h.ly-3*c,breath:l}}let t=rp[i],n=np[i],s={breath:0};for(let r in ip)s[r]=t[r](e-tp[ip[r]]*n);return s}function Xy(i,e,t){if(i.feet)return{lift:0,tip:0,...i.feet[e]};let n={...ki[e]},s=0,r=0;if(i!=="stance")for(let a of ec[i].steps){if(a.foot!==e)continue;let o=Ql[i][a.off],l=Ql[i][a.on];if(t<=o)break;let c=os((t-o)/(l-o),0,1),h=c*c*c*(c*(6*c-15)+10);n={x:n.x+(a.x-n.x)*h,z:n.z+(a.z-n.z)*h,yaw:n.yaw+(a.yaw-n.yaw)*h},c<1&&(s=a.lift*Math.sin(Math.PI*c)**1*Fs(Math.min(c,1-c)*6),r=(a.tip??16)*Math.sin(2*Math.PI*c)*(c<.5?1:.7)*Fs(Math.min(c,1-c)*6))}return{...n,lift:s,tip:r}}var ka=(i,e)=>{let t=e.clone().addScaledVector(i,-e.dot(i)).normalize();return new Ot().setFromRotationMatrix(new Qe().makeBasis(i,t,i.clone().cross(t)))},Ha=(i,e)=>i.clone().addScaledVector(e,-i.dot(e));function sp(i,e,t,n,s){let r=e.clone().sub(i),a=os(r.length(),Math.abs(t-n)+1e-4,t+n-1e-5);r.normalize();let o=(t*t-n*n+a*a)/(2*a),l=Ha(s,r).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,Math.sqrt(Math.max(0,t*t-o*o)))}function ic(i){let e=Object.fromEntries(i.bones.map((l,c)=>[l,c])),t=i.rest.map(l=>Sn(...l)),n=l=>t[e[l]],s=(l,c)=>n(l).distanceTo(n(c)),r={up:s("uarmL","farmL"),lo:s("farmL","handL"),th:s("thighL","shinL"),sh:s("shinL","footL")},a={};for(let l of"LR"){let c=(h,f,u)=>{let p=n(f+l).clone().sub(n(h+l)).normalize();return ka(p,p.clone().cross(u))};a["uarm"+l]=c("uarm","farm",Va),a["farm"+l]=c("farm","hand",Va),a["thigh"+l]=c("thigh","shin",Sn(0,0,-1)),a["shin"+l]=c("shin","foot",Sn(0,0,-1))}function o(l,c){let h=Wy(l,c),f={},u={},p={short:0,sink:0},x={},d=fu(h.hy,h.hp,h.hr),g=n("pelvis").clone().add(Sn(h.px,h.py,h.pz+.02));for(let B of"LR"){let H=Xy(l,B,c),M=(B==="L"?h.lh:h.rh)+H.tip,F=Mi(nc,H.yaw*fn),W=F.clone().multiply(Mi(tc,Math.max(M,H.lift>0?M:0)*fn)),Y=Sn(H.x,n("toe"+B).y+H.lift,H.z);M<0&&H.lift>0&&(Y.y+=.1*Math.sin(-M*fn)),x[B]={q:W,flat:F,ball:Y,ankle:Y.clone().add(n("foot"+B).clone().sub(n("toe"+B)).applyQuaternion(W)),yaw:H.yaw,lift:H.lift}}for(let B=0;B<4;B++)for(let H of"LR"){let M=n("thigh"+H).clone().sub(n("pelvis")).applyQuaternion(d).add(g),F=x[H].ankle.clone().sub(M),W=F.length()-(r.th+r.sh)*.992;W>0&&(g.addScaledVector(F.normalize(),W),p.sink=Math.max(p.sink,W))}f.pelvis=g,u.pelvis=d;let m=fu(h.cy,h.cp,h.cr);u.chest=m,u.spine=d.clone().slerp(m,.5),f.spine=n("spine").clone().sub(n("pelvis")).applyQuaternion(d.clone().slerp(m,.15)).add(g),f.chest=n("chest").clone().sub(n("spine")).applyQuaternion(u.spine).add(f.spine);let R=B=>n(B).clone().sub(n("chest")).applyQuaternion(m).add(f.chest);f.neck=R("neck"),u.head=m.clone().slerp(fu(h.ly,h.lp,0),.88),u.neck=m.clone().slerp(u.head,.5),f.head=n("head").clone().sub(n("neck")).applyQuaternion(u.neck).add(f.neck);let N=Mi(Va,h.tilt*fn),v=R("uarmL").add(R("uarmR")).multiplyScalar(.5),T=(B,H)=>Sn(0,Math.sin(B*fn),Math.cos(B*fn)).applyQuaternion(Mi(nc,H*fn)).applyQuaternion(N),E=v.clone().addScaledVector(T(h.ga-90,h.gz),h.gr),L=T(h.be,h.ba),y=v.clone().add(Sn(0,-h.dr,-.04).applyQuaternion(m)),S=(B,H)=>{let M=B==="L"?1:-1,F=R("uarm"+B),W=H.clone().sub(F).normalize(),Y=Fs((W.y+.35)/1.25),$=os(W.clone().applyQuaternion(m.clone().invert()).x*-M,-.2,1),Q=m.clone().multiply(Mi(Va,M*24*fn*Y)).multiply(Mi(nc,-M*14*fn*(.35+$*.65)));return{q:Q,at:R("clav"+B),sh:n("uarm"+B).clone().sub(n("clav"+B)).applyQuaternion(Q).add(R("clav"+B))}},V,J;for(let B=0;B<6;B++){let H=Ha(y.clone().sub(E),L).normalize();J=new Ot().setFromRotationMatrix(new Qe().makeBasis(H.clone().negate(),L,H.clone().negate().cross(L))),V={};for(let M of"LR"){let F=M==="L"?1:-1,W=E.clone().addScaledVector(L,pu[M]),Y=S(M,W),$=Y.sh,Q=(M==="L"?h.el:h.er)*fn,G=Fs((W.y-$.y+.12)/.45),ie=Sn(F*(.55+.55*G),-1+.95*G,-.25+.55*G).applyQuaternion(m),ee=W.clone().sub($).normalize();ie.applyAxisAngle(ee,-F*Q);let O=H.clone(),ae,C,z;for(let b=0;b<3;b++){if(C){let P=Ha(C.clone().sub(W),L),D=os(Math.atan2(H.clone().cross(P).dot(L),H.dot(P)),-1.05,1.05)*Fs(P.length()/.08);O=H.clone().applyAxisAngle(L,D)}z=new Ot().setFromRotationMatrix(new Qe().makeBasis(O,L,O.clone().cross(L))),ae=du.clone().applyQuaternion(z).add(W),C=sp($,ae,r.up,r.lo,ie)}V[M]={...Y,wrist:ae,elbow:C,handRot:z,over:ae.distanceTo($)-(r.up+r.lo)*Vy}}if(B===5||V.L.over<=1e-4&&V.R.over<=1e-4)break;for(let M of"LR"){let F=V[M];F.over>0&&(E.addScaledVector(F.sh.clone().sub(F.wrist).normalize(),F.over*1.05),p.short=Math.max(p.short,F.over))}}for(let B of"LR"){let H=V[B],M=H.elbow.clone().sub(H.sh).normalize(),F=H.wrist.clone().sub(H.elbow).normalize(),W=M.clone().cross(F);W.lengthSq()<1e-8&&W.copy(tc),W.normalize(),f["clav"+B]=H.at,u["clav"+B]=H.q,f["uarm"+B]=H.sh,u["uarm"+B]=ka(M,W).multiply(a["uarm"+B].clone().invert());let Y=W.clone().cross(F),$=Ha(L,F),Q=Math.atan2(Y.clone().cross($).dot(F),Y.dot($))*Fs($.length()/.3);H.twist=Q,f["farm"+B]=H.elbow,u["farm"+B]=Mi(F,os(Q,-1.7,1.7)*.55).multiply(ka(F,W)).multiply(a["farm"+B].clone().invert()),f["hand"+B]=H.wrist,u["hand"+B]=u["farm"+B].clone(),H.hinge=W,H.bendAngle=Math.PI-Math.acos(os(M.dot(F),-1,1)),H.wristBend=Math.acos(os(F.dot(du.clone().negate().normalize().applyQuaternion(H.handRot)),-1,1))/fn;let G=x[B],ie=n("thigh"+B).clone().sub(n("pelvis")).applyQuaternion(d).add(g),ee=Sn(0,0,1).applyQuaternion(G.flat),O=Sn(0,0,1).applyQuaternion(d),ae=ee.multiplyScalar(.7).add(O.multiplyScalar(.3)).add(Sn(B==="L"?.12:-.12,.15,0)),C=sp(ie,G.ankle,r.th,r.sh,ae),z=C.clone().sub(ie).normalize(),b=G.ankle.clone().sub(C).normalize(),P=Ha(ae,G.ankle.clone().sub(ie).normalize()).normalize(),D=P.clone().cross(z).lengthSq()>1e-6?z.clone().cross(b):tc.clone(),k=G.ankle.clone().sub(ie).normalize().cross(P).negate().normalize();D.dot(k)<0&&D.negate(),D.lerp(k,.5).normalize(),f["thigh"+B]=ie,u["thigh"+B]=ka(z,D).multiply(a["thigh"+B].clone().invert()),f["shin"+B]=C,u["shin"+B]=ka(b,D).multiply(a["shin"+B].clone().invert()),f["foot"+B]=G.ankle,u["foot"+B]=G.q,f["toe"+B]=G.ball,u["toe"+B]=G.lift>0?G.flat.clone().slerp(G.q,Fs(G.lift/.05)):G.flat;let j=(fe,le,oe)=>{f[fe+B]=f[oe+B],u[fe+B]=u[le].clone().slerp(u[oe+B],.5)};j("shH","clav"+B,"uarm"),j("elH","uarm"+B,"farm"),j("hiH","pelvis","thigh"),j("knH","thigh"+B,"shin")}return{pos:f,rot:u,sword:{pos:E,rot:J},hands:Object.fromEntries([..."LR"].map(B=>[B,{pos:E.clone().addScaledVector(L,pu[B]),rot:V[B].handRot,bend:V[B].bendAngle/fn,wrist:V[B].wristBend,twist:V[B].twist/fn}])),feet:x,note:p,channels:h}}return{pose:o,rest:n,ix:e,L:r,bones:i.bones,HOLD:pu,FIST:du}}function sc(i){let e=(f,u,p)=>({x:f,z:u,yaw:p,lift:0,tip:0,air:!1,sw:null,since:1}),t={L:e(0,0,0),R:e(0,0,0)},n=0,s=!1,r=0,a=0,o={L:"R",R:"L"};function l(f,u,p,x){let d=i.home(f,p,x),g=Math.cos(u.yaw),m=Math.sin(u.yaw);return{x:u.x+d.x*g+d.z*m,z:u.z-d.x*m+d.z*g,yaw:u.yaw+d.yaw*In}}function c(f,u){Object.assign(t.L,e(f.x,f.z,f.yaw)),Object.assign(t.R,e(u.x,u.z,u.yaw)),s=!1,a=0;for(let[p,x]of[["L",f],["R",u]])x.up>.05&&(t[p].sw={t:0,dur:.2,x:x.x,z:x.z,yaw:x.yaw,lift:0,solo:!0},t[p].air=!0)}function h(f,u,p,x){r=Math.hypot(u[0],u[1]);let d=yt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15)),g=It(i.period[0],i.period[1],d)*(r<i.pace[0]?1+.25*(1-r/i.pace[0]):1),m=It(i.duty[0],i.duty[1],d),R=g*(1-m),N=g*m,v=r>.05?u[0]/r:Math.sin(f.yaw),T=r>.05?u[1]/r:Math.cos(f.yaw),E=Bt(Math.atan2(v,T)-f.yaw),L=p&&r>.12;if(L&&!s){let y=S=>t[S].x*v+t[S].z*T;n=t.L.air?t.L.sw.t/t.L.sw.dur*(1-m):t.R.air?.5+t.R.sw.t/t.R.sw.dur*(1-m):y("L")<y("R")?0:.5}s=L,L&&(n=(n+x/g)%1);for(let y of"LR"){let S=t[y],V=t[o[y]],J=y==="L"?n:(n+.5)%1;if(S.since+=x,!S.sw){if(L&&J<1-m&&S.since>N*.45)S.sw={t:0,dur:R-Math.min(J*g,R*.45),x:S.x,z:S.z,yaw:S.yaw,solo:!1,lift:It(i.lift[0],i.lift[1],d)};else if(!L&&!V.sw&&V.since>.03){let B=l(y,f,0,0),H=Math.hypot(B.x-S.x,B.z-S.z),M=Math.abs(Bt(B.yaw-S.yaw)),F=l(o[y],f,0,0),W=Math.hypot(F.x-V.x,F.z-V.z);(H>.075||M>.36)&&H+M*.3>=W*.98-.02&&(S.sw={t:0,dur:st(.17+H*.16,.17,.32),x:S.x,z:S.z,yaw:S.yaw,solo:!0,lift:st(.03+H*.09,.03,.08)})}}if(S.sw){let B=S.sw;B.t+=x;let H=Math.max(0,B.dur-B.t),M=st(B.t/B.dur,0,1),F=B.solo&&!L?0:N*.5,W={x:f.x+u[0]*H,z:f.z+u[1]*H,yaw:f.yaw},Y=l(y,W,d,L?E:0),$=Y.x+u[0]*F,Q=Y.z+u[1]*F,G=M*M*M*(M*(6*M-15)+10),ie=It(G,yt(M),.5);S.x=It(B.x,$,ie),S.z=It(B.z,Q,ie),S.yaw=B.yaw+Bt(Y.yaw-B.yaw)*yt(M*1.1),S.lift=B.lift*Math.sin(Math.PI*Math.pow(M,.8)),S.air=!0;let ee=Math.cos(Bt(Math.atan2(v,T)-S.yaw))*st(r/i.pace[0],0,1),O=It(i.heel[0],i.heel[1],d),ae=It(i.toe[0],i.toe[1],d);S.tip=ee*(M<.5?O*(1-yt(M/.5)):-ae*yt((M-.5)/.5))*(B.solo?.4:1),M>=1&&(S.sw=null,S.air=!1,S.lift=S.tip<0?1e-4:0,S.since=0,S.land=S.tip)}else{S.lift=0;let B=Math.cos(Bt(Math.atan2(v,T)-S.yaw))*st(r/i.pace[0],0,1),H=It(i.heel[0],i.heel[1],d),M=L?yt(((J-(1-m))/m-.55)/.45):0;S.tip=Math.max(0,B)*H*M+(S.land??0)*(1-yt(S.since/.09))*(S.since<.09?1:0),S.tip<0&&(S.lift=1e-4)}}return t}return{feet:t,step:h,begin:c,get phase(){return n},get going(){return s},duty:()=>It(i.duty[0],i.duty[1],yt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15))),run:()=>yt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15))}}var qy={L:{x:.11,z:.27,yaw:8},R:{x:-.13,z:-.21,yaw:-38}},Yy={ga:27,gz:-46,gr:.4,be:-14,ba:-158,tilt:0,dr:.1,el:8,er:-4};function ap(i){let e=ic(i),t=i.bones,n=new Float32Array(Ut),s=sc({pace:[yn.speed,yn.run],period:yn.period,duty:yn.duty,lift:yn.lift,heel:yn.heel,toe:yn.toe,home:(g,m,R)=>{let N=qy[g],v=st(o,0,1),T=It(1,.18,v*Math.abs(Math.cos(R)))*(1-m),E=g==="L"?1:-1;return{x:It(N.x,E*.065,Math.max(m,v*.45)),z:N.z*T,yaw:It(N.yaw,g==="L"?3:-5,Math.max(m,v*.75))+st(R/In,-40,40)*v*(1-m)*.45}}}),r=0,a=0,o=0,l=[0,0],c=0,h=[0,0],f=[0,0],u={x:0,z:0,yaw:0};function p(g,m,R=[0,0]){Object.assign(u,g),l=[...R],o=st(Math.hypot(...l)/yn.speed,0,1),s.begin(m.L,m.R),a=0,r=0,c=0,h=[0,0]}function x(g,m,R,N){let v=Math.min(1,Math.hypot(...g)),T=v<.05?[0,0]:g.map(M=>M/Math.hypot(...g)*(m?yn.run:yn.speed*It(.6,1,v))),E=v<.05?yn.stop:yn.gain,L=[T[0]-l[0],T[1]-l[1]],y=Math.hypot(...L),S=y>1e-6?Math.min(1,E*N/y):0,V=L.map(M=>M*S/N);l=l.map((M,F)=>M+L[F]*S),u.x+=l[0]*N,u.z+=l[1]*N;let J=Bt(R-u.yaw);{let M=yn.turn*1.7;r+=(M*M*J-2*M*r)*N/(1+2*M*N),u.yaw+=r*N}let B=Math.hypot(...l);o+=(st(B/yn.speed,0,1)-o)*(1-Math.exp(-12*N)),c+=((m&&v>.05?1:0)*st((B-.6)/2,0,1)-c)*(1-Math.exp(-(m?9:11)*N)),h=h.map((M,F)=>M+(V[F]-M)*(1-Math.exp(-8*N)));let H=s.step(u,l,v>.05,N);return a+=N,d(H,B),n}function d(g,m){let R=a/jl.stance*2*Math.PI,N=be=>(1-Math.cos(R-be*(1-Math.cos(R))))/2,v=1-o,T=N(0)*v*1.7,E=N(.25)*v*1.6,L=N(.5)*v*1.8,y=Math.sin(a*.83)*v,S=Math.sin(a*.57+1)*v,V=Wt,J=Math.cos(u.yaw),B=Math.sin(u.yaw),H=(be,Z)=>[be*J-Z*B,be*B+Z*J],M=m>.05?H(l[0]/m,l[1]/m):[0,1],F=M[1]*o,W=M[0]*o,Y=H(...h),$=c,Q=s.phase,G=s.duty(),ie=(1-G)/2,ee=Math.cos(4*Math.PI*(Q-ie)),O=Math.cos(4*Math.PI*(Q-ie-.07)),ae=Math.cos(2*Math.PI*(Q-(1-G))),C=Math.cos(2*Math.PI*(Q-ie)),z=o*(s.going?1:.5),b=z*(1-$),P=z*$,D={};for(let be of"LR"){let Z=g[be],me=H(Z.x-u.x,Z.z-u.z);D[be]={x:me[0],z:me[1],yaw:Bt(Z.yaw-u.yaw)/In,lift:Z.lift,tip:Z.tip}}let k=(D.L.x+D.R.x)/2*.35*v,j=((D.L.z+D.R.z)/2-.03)*.45*v,fe={...V,py:V.py-.024*T-.022*o+b*.014*ee-P*(.03+.034*ee),px:V.px-.012*T+.02*y-C*(b*.022+P*.012)+k,pz:V.pz-.028*T+j+.05*P,hy:It(V.hy,-12,$)+2.5*-T+o*6*(1-$)-ae*F*It(6,11,$)+W*9*(1-$),hp:V.hp+3*b*F+7*P,hr:V.hr+1.5*T+1.2*y+C*(b*2.6+P*3.5),cy:It(V.cy,-20,$)+3*E+o*4*(1-$)+ae*F*It(5,10,$),cp:V.cp-7*E+3*b*F+15*P+st(Y[1],-9,9)*.9+P*2*O,cr:V.cr+1.5*E-1.4*y+W*2-st(Y[0],-9,9)*.8-C*2.2*b,ly:V.ly-2*L+4*S+W*4,lp:V.lp+2*E+3*P,lh:V.lh*v,rh:V.rh*v},le=(be,Z)=>It(V[be],Yy[be],$)+Z;Object.assign(fe,{ga:le("ga",5*L+b*4*O+P*2.5*O),gz:le("gz",ae*(b*5+P*8)*(F+.5*Math.abs(W))+2.5*y),gr:le("gr",.016*L),be:le("be",8*L-7*o*(1-$)+b*6*O+P*6*O+3*S),ba:le("ba",3*L+ae*b*5+4*y-W*6*b),tilt:V.tilt,dr:V.dr,el:le("el",0),er:le("er",0)});let oe=e.pose({free:fe,feet:D},0);for(let be=0;be<Mt;be++){let Z=oe.pos[t[be]],me=oe.rot[t[be]];n.set([Z.x,Z.y,Z.z],be*3),n.set([me.x,me.y,me.z,me.w],Mt*3+be*4)}let ce=(be,Z)=>{n.set([be.pos.x,be.pos.y,be.pos.z],Mt*7+Z*7),n.set([be.rot.x,be.rot.y,be.rot.z,be.rot.w],Mt*7+Z*7+3)};ce(oe.sword,0),ce(oe.hands.L,1),ce(oe.hands.R,2)}return{begin:p,step:x,root:u,base:n,gait:s,get v(){return l},get run(){return c},get moving(){return o}}}var ls=(i,e)=>{let t=Math.cos(i.yaw),n=Math.sin(i.yaw);return[i.x+e[0]*t+e[2]*n,e[1],i.z-e[0]*n+e[2]*t]},Ur=Object.fromEntries(Us.map(i=>[i.id,i.leave])),op={combo:[["combo-1",0],["combo-2",1],["combo-3",2]],cuts:[["cuts-1",0]]};function lp(i,e,t){let n=ep(i),s=ap(i),r=n.I,a=[r.toeL,r.toeR],o={x:0,z:0,yaw:0},l=new Float32Array(Ut),c=new Float32Array(Ut);for(let M of Object.values(e))M.plants=jd(M,a),M.to=M.time;let h={mode:"free",move:null,t:0,press:null,struck:new Set,stretch:0,lastStretch:0,out:null,down:!1,safe:0,aim:0,missed:!1},f={L:{},R:{}},u={L:null,R:null},p=(M,F,W)=>M.plants[F].find(([Y,$])=>W>=Y-1e-4&&W<=$+1e-4),x=(M,F,W)=>M.plants[F].find(([Y])=>Y>W)?.[0],d=M=>n.feetOf(n.out,M);function g(M,F){for(let[W,Y]of["L","R"].entries()){let $=n.feetOf(l,Y),Q=d(Y),G=ls(o,$.ball),ie=Le(Ft(o.yaw),$.q),ee=Bt(Jl(Q.q)-Jl(ie));f[Y]={o:[Q.ball[0]-G[0],Q.ball[2]-G[2]],y:ee,h:Q.ball[1]-G[1],hv:0,r:ii(Le(Q.q,vt(Le(Ft(ee),ie)))),rv:[0,0,0],tr:ii(Le(Q.toe,vt(Le(Ft(ee),Le(Ft(o.yaw),$.toe))))),trv:[0,0,0],sw:null,mend:null}}}let m=(M,F,W,Y)=>{let $=F+W*M,Q=Math.exp(-W*Y);return[(M+$*Y)*Q,(F-$*W*Y)*Q]};function R(M,F,W,Y){for(let[$,Q]of["L","R"].entries()){let G=f[Q],ie=n.feetOf(l,Q),ee=ls(o,ie.ball),O=p(M,$,F)&&!G.mend,ae=f[Q==="L"?"R":"L"],C=1-$;[G.h,G.hv]=m(G.h,G.hv,22,Y);for(let k of["r","tr"])for(let j=0;j<3;j++)[G[k][j],G[k+"v"][j]]=m(G[k][j],G[k+"v"][j],18,Y);let z=0,b=0;if(O){let k=ls(W,ie.ball);G.o[0]+=k[0]-ee[0],G.o[1]+=k[2]-ee[2],G.y=Bt(G.y+W.yaw-o.yaw),G.sw=null;let j=Math.hypot(...G.o),fe=p(M,$,F),le=p(M,C,F);(j>.07||Math.abs(G.y)>.3)&&!ae.mend&&le&&le[1]-F>.1&&fe[1]-F>.12&&!M.lying&&(G.mend={t:0,dur:st(.13+j*.12,.13,.22),o:[...G.o],y:G.y,h:st(.035+j*.07,.035,.1)})}else if(G.mend){let k=G.mend;k.t+=Y;let j=yt(k.t/k.dur);G.o=k.o.map(fe=>fe*(1-j)),G.y=k.y*(1-j),z=k.h*Math.sin(Math.PI*Math.min(1,k.t/k.dur)),b=.3*Math.sin(Math.PI*Math.min(1,k.t/k.dur))*(1-k.t/k.dur),k.t>=k.dur&&(G.mend=null,G.o=[0,0],G.y=0)}else{G.sw??={from:F,to:x(M,$,F)??F+.22,o:[...G.o],y:G.y};let k=yt((F-G.sw.from)/Math.max(.05,G.sw.to-G.sw.from));G.o=G.sw.o.map(j=>j*(1-k)),G.y=G.sw.y*(1-k)}let P=Ft(G.y),D=Ft(o.yaw);u[Q]={ball:[ee[0]+G.o[0],Math.max(.012,ee[1]+G.h+z),ee[2]+G.o[1]],q:Mn(Le(Bi(G.r),Le(P,Le(D,b?Le(ie.q,bn(b)):ie.q)))),toe:Mn(Le(Bi(G.tr),Le(P,Le(D,ie.toe)))),air:!O}}}function N(M,F=0,W=14){let Y=e[M];Ba(Y,F,l),Ba(Y,F-1/60,c),n.change(l,c,o,W),h.mode="move",h.move=Y,h.t=F,g(Y,F)}function v(M,F,W){let Y=n.P("pelvis");Ba(M,F,l);let $=Math.cos(W),Q=Math.sin(W),G=l[0],ie=l[2];Object.assign(o,{yaw:W,x:Y[0]-G*$-ie*Q,z:Y[2]+G*Q-ie*$})}function T(M,F){let W=h.mode==="free"?s.root.yaw:o.yaw;h.mode==="free"?Object.assign(o,s.root):v(e[M],0,W),Object.assign(h,{id:M,struck:new Set,on:!1,out:null,stretch:0,missed:!1,blow:-1,v:h.mode==="free"?[...s.v]:[0,0],lastStretch:0,tail:!1}),N(M,0,15),t.attack?.(M)}function E(){let M=Math.cos(o.yaw),F=Math.sin(o.yaw),W=n.P("pelvis"),Y=h.move?{yaw:o.yaw,x:W[0],z:W[2]}:{...o},$={};for(let ee of"LR"){let O=d(ee);$[ee]={x:O.ball[0],z:O.ball[2],yaw:Jl(O.q),up:O.ball[1]-.022}}let Q=n.last,G=[(W[0]-Q[0])*60,(W[2]-Q[2])*60];s.begin(Y,$,Math.hypot(...G)>.5?G.map(ee=>st(ee,-2,2)):[0,0]);let ie=s.step([0,0],!1,Y.yaw,1e-4);Object.assign(o,s.root),n.change(ie,ie,o,11);for(let ee of"LR"){let O=L(ie,ee),ae=d(ee);f[ee]={h:ae.ball[1]-O.ball[1],hv:0,r:ii(Le(ae.q,vt(O.q))),rv:[0,0,0],tr:ii(Le(ae.toe,vt(O.toe))),trv:[0,0,0]}}h.mode="free",h.move=null,h.id=null,h.down=!1}let L=(M,F)=>{let W=n.feetOf(M,F);return{ball:ls(o,W.ball),q:Le(Ft(o.yaw),W.q),toe:Le(Ft(o.yaw),W.toe)}};function y(M,F){if(h.down||h.safe>0)return!1;let W=e[M],Y=W.hits[0].t,$=n.P("pelvis"),Q=Math.atan2(F[0]-$[0],F[2]-$[2]);return v(W,Y,Q),Object.assign(h,{id:M,struck:new Set,press:null,stretch:0}),N(M,Y,M==="light"?20:16),h.down=M==="fall",!0}function S(M,F,W){if(!F||h.tail||!Ur[h.id])return;let Y=M.hits.findIndex(Ae=>Ae.t-hn.until>h.t);if(Y<0)return;let $=M.hits[Y],Q=Y?M.hits[Y-1].t+.1:hn.from,G=$.t-hn.until;if(h.t<Q)return;h.blow!==Y&&(h.blow=Y,h.stretch=0);let ie=$.t-h.t,ee=F.place(ie),O=n.P("pelvis"),ae=[O[0],0,O[2]],C=Math.hypot(ee[0]-O[0],ee[2]-O[2]),z=yt((h.t-W-Q)/(G-Q)),b=yt((h.t-Q)/(G-Q)),P=z>.999?1:(b-z)/(1-z),D={...o},k=ls(o,[$.robot[0],0,$.robot[1]]),j=Math.atan2(k[0]-O[0],k[2]-O[2]),fe=Math.atan2(ee[0]-O[0],ee[2]-O[2]),le=st(Bt(fe-j)*P,-hn.turn*W,hn.turn*W),oe=Math.cos(le),ce=Math.sin(le),be=o.x-O[0],Z=o.z-O[2];if(C<hn.see&&(o.yaw=Bt(o.yaw+le),o.x=O[0]+be*oe+Z*ce,o.z=O[2]-be*ce+Z*oe),F.lying)return;let me=ls(o,[$.robot[0],0,$.robot[1]]),_e=[Math.sin(fe),Math.cos(fe)],ve=(ee[0]-me[0])*_e[0]+(ee[2]-me[2])*_e[1];h.err=ve,Y===0&&!h.on&&(h.on=!0,F.give?.(ve,ie,_e));let pe=ve+h.stretch;if(pe>hn.on+hn.round*.5)return;let Ee=st(pe,-hn.back,hn.on)-h.stretch,U=st(Ee*P,-hn.speed*W,hn.speed*W);o.x+=_e[0]*U,o.z+=_e[1]*U,h.stretch+=U,h.lastStretch=h.stretch}function V(M,F,W,Y,$){h.safe=Math.max(0,h.safe-M),h.press&&(h.press.age+=M)>Kd&&(h.press=null);let Q=Math.hypot(...F)>.05;if(h.mode==="free")if(h.press){let b=h.press.id;h.press=null,T(b,$)}else{let b=s.step(F,W,Y,M);Object.assign(o,s.root);for(let P of"LR"){let D=L(b,P),k=f[P];if(k.r){[k.h,k.hv]=m(k.h,k.hv,20,M);for(let j of["r","tr"])for(let fe=0;fe<3;fe++)[k[j][fe],k[j+"v"][fe]]=m(k[j][fe],k[j+"v"][fe],16,M);D.ball[1]=Math.max(.012,D.ball[1]+k.h),D.q=Mn(Le(Bi(k.r),D.q)),D.toe=Mn(Le(Bi(k.tr),D.toe))}u[P]={...D,air:s.gait.feet[P].air}}return n.pose(b,o,u,M)}let G=h.move,ie=h.t;h.t+=M;let ee={...o},O=op[h.id];if(O&&G.name===h.id)for(let[b,P]of O){let D=G.stops?.[b]??e[h.id].stops?.[b];D&&ie<D&&h.t>=D&&(h.press?.id===h.id?h.press=null:(G=h.move=e[b],h.tail=!0,h.stop=D,h.cut=P))}if(h.tail&&h.press?.id===h.id&&h.t<h.stop+.11&&h.stop&&op[h.id].findIndex(([,P])=>P===h.cut)>=0&&(h.press=null,h.tail=!1,N(h.id,h.t,16),G=h.move),h.v){let b=Math.exp(-9*M);h.v=h.v.map(P=>P*b),Ur[h.id]&&h.t<(G.hits[0]?.t??0)&&(o.x+=h.v[0]*M*.55,o.z+=h.v[1]*M*.55)}S(G,$,M),Ba(G,h.t,l),R(G,h.t,ee,M);let ae=n.pose(l,o,u,M),C=h.tail?h.stop-.1:e[h.id].hits.at(-1)?.t??0,z=h.t>=G.time-.001;if(Ur[h.id])if(h.t>C+Ur[h.id]&&h.press){let b=h.press.id;h.press=null,T(b,$)}else(z||Q&&h.t>C+Ur[h.id]+.06)&&E();else h.id==="fall"&&z?(h.lie=(h.lie??0)+M,h.lie>.35&&(h.lie=0,e.up?(h.id="up",v(e.up,0,o.yaw),N("up",0,7.5),h.safe=9):E())):h.id==="up"?(z||Q&&h.t>G.time-.2)&&(h.safe=.6,E()):h.id!=="fall"&&(z||h.t>G.hits[0].t+(h.id==="heavy"?.62:.34)&&(Q||h.press))&&E();return ae}let J=M=>{h.press={id:M,age:0}};function B(M,F,W){Object.assign(o,{x:M,z:F,yaw:W});let Y={};for(let[$,Q]of[["L",[.11,0,.27]],["R",[-.13,0,-.21]]]){let G=ls(o,Q);Y[$]={x:G[0],z:G[2],yaw:W+($==="L"?.14:-.66),up:0}}s.begin(o,Y),h.mode="free",h.move=null,h.press=null,h.down=!1}function H(){if(h.mode!=="move"||!Ur[h.id]||h.tail)return null;let M=h.move,F=M.hits.findIndex((W,Y)=>!h.struck.has(Y)&&h.t>W.t-.11&&h.t<W.t+.11);return F<0?null:{i:F,id:h.id,hit:M.hits[F],kind:M.hits[F].kind,last:F===M.hits.length-1}}return{S:h,root:o,body:n,walk:s,step:V,press:J,put:B,hurt:y,danger:H,place:M=>ls(o,M),get v(){return h.mode==="free"?s.v:[0,0]}}}var Ky=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>["L","R"].map(n=>[e.replace("_",n),t]))),Xt=i=>Ky(i),_u={"combo-0":{p0:0,hard:1,keys:[[.02,{px:-.07,py:-.15,pz:.05,pelz:-9,pelx:14,bellyx:16,chestx:18,chesty:14,chestz:8,neckx:-12,headx:-8,shLz:46,shLx:-20,shRx:-42,shRz:12,elLx:30,elRx:48}],[.3,{py:-.1,pz:.12,pelz:-3,chestx:26,chesty:4,bellyx:18,shLz:22,shLx:-34,elLx:52,shRz:10,shRx:-44,elRx:58}]],kick:[.035,{chesty:160,chestx:150,pelz:-200,pelx:170,py:-.9,px:-.7,neckx:-180,headx:120,headz:110,shLz:420,shRx:-260,elRx:240,elLx:200}],steps:[["L",.1,.3,-.06,.22,12]]},"combo-1":{p0:.12,hard:1,keys:[[.01,{px:-.02,py:-.02,pz:.2,pelx:-8,pelz:0,bellyx:-16,chestx:-22,chesty:-10,chestz:-4,neckx:-10,headx:-12,shLz:66,shRz:58,shLx:-22,shRx:-10,elLx:40,elRx:34}],[.34,{py:-.09,pz:.28,px:.05,pelx:-3,bellyx:8,chestx:6,chesty:-12,chestz:-6,neckx:8,headx:10,shLz:34,shRz:22,shLx:-22,shRx:12,elLx:52,elRx:30}]],kick:[.035,{chestx:-420,bellyx:-240,neckx:160,headx:-380,py:.7,pz:1.1,chesty:-120,...Xt({sh_z:380,sh_x:-200,el_x:-100})}],steps:[["R",.05,.24,.05,.4,-12],["L",.18,.36,-.04,.3,8]]},"combo-2":{p0:.27,hard:2,keys:[[.01,{py:-.13,pz:1.34,pelx:-4,bellyx:26,chestx:12,neckx:10,headx:6,...Xt({sh_x:-62,sh_z:14,el_x:24})}],[.3,{py:-.11,pz:1.72,pelx:2,bellyx:15,chestx:13,chesty:8,neckx:-6,headx:-4,shLx:-16,shRx:14,shLz:40,shRz:46,elLx:40,elRx:30}]],kick:[.022,{bellyx:420,chestx:160,pz:6.2,pelx:-60,neckx:-260,headx:260,...Xt({sh_x:-430,el_x:-160})}],steps:[["L",.03,.17,-.04,1.02,6,.07],["R",.14,.3,.07,1.62,-14,.07],["L",.28,.46,-.05,1.98,10,.06]]},"combo-3":{p0:1.72,hard:3,keys:[[0,{bellyx:20,chestx:18,neckx:14,headx:10,pelx:-20,...Xt({sh_x:-70,sh_z:12,el_x:16,hip_x:26,kn_x:20})}],[.07,{pelx:-88,bellyx:16,chestx:12,neckx:18,headx:12,chesty:10,shLx:-70,shRx:-36,shLz:34,shRz:62,elLx:24,elRx:40,hipLx:52,hipRx:30,knLx:60,knRx:24,ftLx:20,ftRx:20}],[.38,{pelx:-90,bellyx:0,chestx:0,neckx:2,headx:0,chesty:0,chestz:0,pelz:0,pely:0,shLx:6,shRx:-4,shLz:74,shRz:58,elLx:14,elRx:26,hipLx:0,hipRx:2,hipLz:9,hipRz:13,knLx:2,knRx:6,ftLx:24,ftRx:30}]],kick:[.015,{bellyx:320,chestx:260,pelx:-120,headx:300,...Xt({sh_x:-420,el_x:-120})}],kick2:[.42,.02,{chestx:-120,neckx:-200,headx:-160,...Xt({hip_x:-150,kn_x:-120,sh_x:160,sh_z:80})}],fall:{t:.035,vy:.35,vz:3.2,slide:12,bounce:.14,let:.12},limp:{pel:[.03,1.25,.75],sh:[.3,1.9,.5],el:[.3,2.2,.5]}},"slash-0":{p0:0,hard:3,kneel:1.15,keys:[[.02,{py:-.2,pz:.3,chestx:28,bellyx:16,pelx:10,neckx:16,headx:14,...Xt({sh_x:-24,el_x:38,sh_z:20})}],[.05,{pz:.76}],[.22,{py:-.5,pz:.7,pelx:-4,bellyx:14,chestx:20,neckx:18,headx:16,...Xt({sh_x:-16,sh_z:16,el_x:22,ft_x:62})}],[.62,{chestx:30,bellyx:19,neckx:24,headx:18,chesty:-8,...Xt({sh_x:-30,sh_z:9,el_x:14})}]],kick:[.035,{chestx:430,bellyx:200,neckx:-320,headx:420,chestz:-60,py:-.5,pz:1.8,...Xt({sh_x:-250,sh_z:420,el_x:300})}],kick2:[.47,.02,{chestx:260,neckx:190,headx:280,...Xt({sh_x:130,el_x:90})}],steps:[["L",.03,.17,-.03,.84,8,.06],["R",.1,.27,.03,1.08,-6,.06],["L",.24,.38,-.03,1.06,5,.03]],limp:{py:[.2,1.7,.8],sh:[.3,1.7,.4],head:[.3,2.6,.35]}},"cuts-0":{p0:-.13,hard:1,keys:[[.01,{px:-.09,py:-.1,pz:-.06,chesty:26,bellyy:10,chestx:22,bellyx:12,chestz:12,pely:8,neckx:-4,headx:6,heady:-18,shLz:24,shLx:12,shRx:-58,shRz:6,elLx:26,elRx:46}],[.22,{px:-.06,py:-.07,pz:-.06,chesty:12,bellyy:4,chestx:20,bellyx:14,chestz:4,neckx:-8,headx:-4,heady:-4,shLz:24,shLx:-22,elLx:56,shRx:-36,shRz:12,elRx:58}]],kick:[.035,{chesty:360,bellyy:160,chestx:300,chestz:150,neckx:-160,headx:200,heady:-300,px:-.8,py:-.7,shLx:180,shLz:170,shRx:-420,elRx:240}],steps:[["L",.07,.25,-.2,0,22],["R",.26,.46,0,.08,4]]},"cuts-1":{p0:-.06,hard:3,keys:[[.01,{chestx:-9,bellyx:-7,chesty:-18,bellyy:-6,chestz:-6,pely:-8,pelx:-40,neckx:-8,headx:-14,shLz:84,shRz:96,shLx:-52,shRx:-30,elLx:20,elRx:16,...Xt({hip_x:12,kn_x:30,ft_x:30})}],[.2,{pelx:-88,bellyx:8,chestx:8,neckx:16,headx:10,chesty:-4,shLx:-56,shRx:-48,shLz:52,shRz:60,...Xt({hip_x:36,kn_x:30,ft_x:24})}],[.42,{pelx:-90,pely:-4,bellyx:0,bellyy:0,chestx:0,chesty:0,chestz:0,neckx:2,headx:0,heady:12,shLx:4,shRx:0,shLz:66,shRz:82,elLx:34,elRx:14,hipLx:14,knLx:30,hipRx:0,knRx:3,hipLz:7,hipRz:14,ftLx:16,ftRx:30}]],kick:[.02,{chestx:-250,bellyx:-120,neckx:160,headx:-360,chesty:-220,pelx:-160,...Xt({sh_z:620,sh_x:-340,el_x:-160,kn_x:160})}],kick2:[.45,.02,{neckx:-200,headx:-180,...Xt({hip_x:-170,kn_x:-60,sh_z:120,sh_x:140})}],fall:{t:.03,vy:.85,vz:3,slide:12,bounce:.14,let:.12},limp:{pel:[.03,1.2,.75],sh:[.42,1.9,.5],el:[.42,2.2,.5]}},"thrust-0":{p0:0,hard:3,kneel:1.5,keys:[[.015,{pz:.17,py:-.08,pelx:-10,bellyx:24,chestx:22,neckx:-4,headx:12,...Xt({sh_x:-46,sh_z:12,el_x:34})}],[.2,{pz:.22,py:-.1,bellyx:20,chestx:18,headx:18,neckx:8,shLx:-40,shRx:-34,elLx:66,elRx:58}],[.42,{pz:.34,py:-.14,pelx:4,bellyx:24,chestx:24,neckx:12,chesty:-10,shLx:-30,shRx:-24,elLx:74,elRx:52}],[.62,{py:-.5,pz:.24,pelx:-4,bellyx:15,chestx:22,neckx:18,headx:18,chesty:-4,...Xt({sh_x:-20,sh_z:12,el_x:40,ft_x:62})}],[1.02,{chestx:30,bellyx:19,neckx:24,...Xt({sh_x:-30,sh_z:9,el_x:16})}]],kick:[.018,{bellyx:420,chestx:200,pelx:-120,pz:2.2,neckx:-260,headx:380,...Xt({sh_x:-360,el_x:-160})}],kick2:[.88,.02,{chestx:220,neckx:160,headx:240,...Xt({sh_x:110,el_x:80})}],steps:[["L",.05,.21,-.05,.3,8,.05],["R",.15,.33,.05,.22,-10,.05],["L",.44,.58,-.05,.58,5,.04],["R",.54,.7,.04,.6,-6,.04]],limp:{py:[.6,1.7,.8],sh:[.67,1.7,.4],head:[.67,2.6,.35]}},"sweep-0":{p0:0,hard:2,keys:[[.01,{px:-.12,py:-.1,pz:.02,chesty:-44,bellyy:-18,pely:-16,chestx:6,bellyx:4,chestz:-20,neckx:-4,headx:6,heady:26,shRz:30,shRx:-44,shLx:-52,shLz:14,elLx:34,elRx:30}],[.24,{px:-.28,pz:.5,py:-.1,chesty:-26,bellyy:-10,pely:-22,chestx:24,bellyx:18,chestz:-6,neckx:8,headx:10,heady:6,shRz:26,shRx:-34,elRx:56,shLx:-36,shLz:18,elLx:62}],[.5,{py:-.16,chesty:-10,bellyx:14,chestx:14,chestz:4,neckx:-4,headx:0,shLz:24,shRz:20,shLx:-22,shRx:-18}]],kick:[.022,{chesty:-560,bellyy:-220,chestz:-320,chestx:90,px:-1.7,pz:2,py:-.5,neckx:-160,heady:420,headx:180,shRz:240,shRx:-320,elRx:200,shLx:-420,elLx:180}],steps:[["R",.04,.18,-.24,.3,-28,.07],["L",.15,.33,-.26,.72,-22,.07],["R",.32,.5,-.2,.5,-26,.05]]},"low-0":{p0:0,hard:3,keys:[[.01,{px:.05,py:-.16,pz:.16,chesty:30,bellyy:14,pely:8,chestx:13,bellyx:7,chestz:16,pelz:6,neckx:6,headx:16,heady:-10,shRz:24,shRx:-44,elRx:40,shLx:10,shLz:40,elLx:30}],[.13,{pelx:-34,bellyx:8,chestx:4,chesty:14,neckx:-6,headx:-12,shLz:58,shRz:50,shLx:-30,shRx:-50,hipLx:46,knLx:56,hipRx:26,knRx:40,ftLx:16,ftRx:16}],[.26,{pelx:-84,bellyx:10,chestx:8,neckx:16,headx:10,chesty:4,shLx:-50,shRx:-44,shLz:54,shRz:60}],[.5,{pelx:-90,bellyx:0,bellyy:0,chestx:0,chesty:0,chestz:0,pelz:0,neckx:2,headx:0,heady:16,shLx:4,shRx:-2,shLz:78,shRz:60,elLx:18,elRx:36,hipLx:18,knLx:40,hipRx:0,knRx:3,hipLz:10,hipRz:12,ftLx:12,ftRx:30}]],kick:[.022,{chestx:160,chesty:360,bellyx:80,chestz:200,py:-1.6,pz:1.7,neckx:-160,headx:300,shRx:-380,shLz:380,elRx:260}],kick2:[.5,.02,{neckx:-180,headx:-170,...Xt({hip_x:-120,kn_x:-60,sh_x:120,sh_z:80})}],steps:[["L",.05,.2,-.05,.34,10,.06]],fall:{t:.17,vy:.25,vz:1.9,slide:11,bounce:.14,let:.14},limp:{pel:[.15,1.5,.8],sh:[.46,1.9,.5],el:[.46,2.2,.5]}}},cp={chest:0,belly:.3,pel:.9,px:.6,py:.9,pz:.6,neck:1.3,head:1.5,sh:1.1,el:1.7,ha:2.2,hip:1,kn:1,ft:1},Ln={shRx:6,shRz:9,elRx:14,haRx:4,shLx:4,shLz:7,elLx:14};var mu=i=>{let e=i[0][1];return[[0,Object.fromEntries(Object.entries(e).map(([n,s])=>[n,(Ln[n]??0)+(s-(Ln[n]??0))*.45]))],[.13,e],...i.slice(1).map(([n,s])=>[n+.18,s])]},gu=i=>i.map(([e,t,n,...s])=>[e,t+.18,n+.18,...s]),xu=(...i)=>Object.fromEntries(i.map(e=>[e,0])),hp={light:{hurts:"light",from:.4,to:.8,end:1.45,keys:mu([[.06,{chesty:-40,bellyy:-14,pely:-10,shRx:-104,shRz:64,elRx:64,haRx:-6,shLx:-34,elLx:40,shLz:16,pz:-.1,py:-.05,pelx:4}],[.2,{pz:-.8,py:-.1}],[.36,{chesty:0,bellyy:2,pely:4,chestx:16,bellyx:8,shRx:-62,shRz:30,elRx:12,haRx:34,shLx:26,shLz:26,neckx:-8}],[.5,{shRx:-36,shRz:-34,chesty:34,bellyy:14,chestx:18,elRx:22,haRx:22}],[.72,{...xu("chesty","bellyy","pely","chestx","bellyx","neckx","pelx","pz","py"),...Ln}]]),steps:gu([["L",.12,.38,.02,-.92,0,.08],["R",.3,.5,-.02,-.36,0,.05],["L",.72,.98,0,0,0,.07],["R",.9,1.12,0,0,0,.05]])},heavy:{hurts:"heavy",from:.52,to:.95,end:1.6,keys:mu([[.06,{chesty:-58,bellyy:-22,pely:-20,shRx:-58,shRz:78,elRx:50,haRx:14,shLx:-46,elLx:46,shLz:10,pz:-.04,py:-.1,chestz:-6}],[.3,{pz:-.86,py:-.15}],[.48,{chesty:22,bellyy:12,pely:16,chestx:12,shRx:-68,shRz:16,elRx:8,haRx:46,shLx:30,shLz:40}],[.68,{chesty:38,bellyy:18,pely:20,shRx:-60,shRz:-8,elRx:14,haRx:34}],[.78,{...xu("chesty","bellyy","pely","chestx","chestz","pz","py"),...Ln}]]),steps:gu([["L",.2,.5,.03,-1,0,.09],["R",.42,.64,-.03,-.4,0,.05],["L",.78,1.06,0,0,0,.07],["R",.98,1.22,0,0,0,.05]])},over:{hurts:"fall",from:.52,to:.95,end:2.1,keys:mu([[.06,{chesty:-16,chestx:-16,bellyx:-8,shRx:-170,shRz:16,elRx:62,haRx:-8,shLx:-120,shLz:14,elLx:50,pz:.04,py:-.08}],[.3,{pz:-.88,py:-.15}],[.48,{chesty:22,chestx:20,bellyx:10,pelx:6,shRx:-92,shRz:-2,elRx:8,haRx:30,shLx:-20,shLz:24,elLx:24,neckx:-14}],[.66,{shRx:-66,haRx:26}],[1.2,{...xu("chesty","chestx","bellyx","pelx","neckx","pz","py"),...Ln}]]),steps:gu([["L",.2,.5,.03,-1.02,0,.1],["R",.42,.64,-.02,-.42,0,.05],["L",1.2,1.5,0,0,0,.07],["R",1.44,1.7,0,0,0,.05]])}};var si=["pelvis","belly","chest","neck","head",...["L","R"].flatMap(i=>["uarm","farm","hand","thigh","shin","foot"].map(e=>e+i))],Zy={pelvis:[0,.97,0],belly:[0,1.08,0],chest:[0,1.24,0],neck:[0,1.535,-.005],head:[0,1.6,0],uarm:[.215,1.465,-.005],farm:[.255,1.175,-.01],hand:[.275,.915,.03],thigh:[.1,.925,0],shin:[.112,.5,.005],foot:[.118,.085,-.02]},up=Object.fromEntries(si.map(i=>{let e=/[LR]$/.test(i)?i.at(-1):"",t=Zy[e?i.slice(0,-1):i];return[i,e==="R"?[-t[0],t[1],t[2]]:t]})),Ga={belly:"pelvis",chest:"belly",neck:"chest",head:"neck"};for(let i of"LR")Object.assign(Ga,{["uarm"+i]:"chest",["farm"+i]:"uarm"+i,["hand"+i]:"farm"+i,["thigh"+i]:"pelvis",["shin"+i]:"thigh"+i,["foot"+i]:"shin"+i});var cs=Object.fromEntries(Object.entries(Ga).map(([i,e])=>[i,Ve(up[i],up[e])])),vu={px:[2.6,.8],py:[3.4,.75],pz:[2.6,.85],pel:[3.2,.7],belly:[3.8,.6],chest:[3.6,.5],neck:[4.2,.5],head:[4.6,.45],sh:[2.7,.52],el:[3,.45],hip:[2.8,.6],kn:[3,.6],ft:[5,.8],ha:[4,.5]},Jy={sh:[3.9,.78],el:[4.4,.78],ha:[4.2,.78],chest:[4.6,.78],belly:[4.6,.78],pel:[4,.8],neck:[4,.8],head:[4,.8]},fp=Object.fromEntries(Object.entries(vu).map(([i,[e]])=>[i,[e*.8,.95]])),Wa=["px","py","pz",...["pel","belly","chest","neck","head"].flatMap(i=>["x","y","z"].map(e=>i+e)),...["L","R"].flatMap(i=>[["sh","xyz"],["el","x"],["ha","xz"],["hip","xz"],["kn","x"],["ft","x"]].flatMap(([e,t])=>[...t].map(n=>e+i+n)))],nt=Object.fromEntries(Wa.map((i,e)=>[i,e])),_p=i=>i.length===2&&i[0]==="p"?i:Object.keys(vu).find(e=>e.length>1&&i.startsWith(e)&&e!=="px"&&e!=="py"&&e!=="pz"),dp=Wa.map(_p),pp=Wa.map(i=>i[0]==="p"&&i.length===2?1:In),mp=ft(cs.shinL),gp=ft(cs.footL),$y=[0,-.085,.1],yu={};for(let i of"LR")for(let[e,t]of[["thigh","shin"],["shin","foot"]]){let n=gt(cs[t+i]);yu[e+i]=vt($l(n,vn(n,[0,0,-1])))}var jy=[0,-.085,.012],Qy=38*In,ev=Oa([0,-1,0],[0,0,1],[-1,0,0]),xp=["pelvis","belly","chest","head"];function yp(i,e){let t=Wa.length,n=new Float64Array(t),s=new Float64Array(t),r=new Float64Array(t),a=new Float64Array(t),o=new Float64Array(t),l=new Float64Array(t),c={x:0,z:2.05,psi:0},h={},f={},u={P:{},Q:{}},p=sc({pace:[Cn.walk,2.4],period:[1,.7],duty:[.62,.45],lift:[.07,.1],heel:[20,35],toe:[13,9],home:C=>({x:C==="L"?.118:-.118,z:.1,yaw:0})}),x={L:{x:0,z:0,yaw:0,lift:0,tip:0},R:{x:0,z:0,yaw:0,lift:0,tip:0}},d={mode:"idle",t:0,th:0,keys:[],kicks:[],limp:[],steps:[],fall:null,T:null,tv:null,land:0,air:0,wait:1,swing:null,told:!1,hurtAt:9,vel:[0,0],nudge:null,ai:"full",turnN:0,script:null,hits:0},g=(...C)=>{for(let z=0;z<t;z++){let b=vu[dp[z]];for(let P of C)b=P[dp[z]]??b;a[z]=b[0]*2*Math.PI,o[z]=b[1]}};g();for(let C in Ln)n[nt[C]]=r[nt[C]]=Ln[C]*In;let m=C=>{let z=Math.cos(c.psi),b=Math.sin(c.psi);return[c.x+C[0]*z+C[2]*b,C[1],c.z-C[0]*b+C[2]*z]},R=(C,z)=>{let b=Math.cos(c.psi),P=Math.sin(c.psi),D=C-c.x,k=z-c.z;return[D*b-k*P,0,D*P+k*b]},N=C=>{for(let z in C)r[nt[z]]=C[z]*pp[nt[z]]};function v(C,z=!0){let b=m([d.T?d.T[0]:n[nt.px],0,d.T?d.T[2]:n[nt.pz]]),P=c.psi+d.th,D=Bt(c.psi-C),k=Math.cos(D),j=Math.sin(D),fe=s[nt.px],le=s[nt.pz];s[nt.px]=fe*k+le*j,s[nt.pz]=-fe*j+le*k,c.x=b[0],c.z=b[2],c.psi=C,d.th=z?Bt(P-C):0,n[nt.px]=n[nt.pz]=r[nt.px]=r[nt.pz]=0,d.T&&(d.T=[0,d.T[1],0])}let T=(C,z,b)=>{let P=9,D=E(C,z);for(let k of b??si){let j=z[k],fe=D[k][1];for(let le of i[k]){let oe=fe+Pe(j,le)[1];oe<P&&(P=oe)}}return P},E=(C,z)=>{let b={pelvis:C};for(let P of si)P!=="pelvis"&&(b[P]=He(b[Ga[P]],Pe(z[Ga[P]],cs[P])));return b};function L(){let C=oe=>l[nt[oe]],z=oe=>Le(Ft(C(oe+"y")),Le(bn(C(oe+"x")),Ua(C(oe+"z")))),b=Ft(d.th),P=Ft(-d.th),D=d.T?[...d.T]:[C("px"),.97+C("py"),C("pz")],k={pelvis:Le(Ft(Math.PI),Le(z("pel"),b))};for(let oe of["belly","chest","neck","head"])k[oe]=Le(k[Ga[oe]],Le(P,Le(z(oe),b)));for(let[oe,ce]of[["L",1],["R",-1]])k["uarm"+oe]=Le(k.chest,Le(Ua(ce*C("sh"+oe+"z")),Le(bn(C("sh"+oe+"x")),Ft(ce*C("sh"+oe+"y"))))),k["farm"+oe]=Le(k["uarm"+oe],bn(-C("el"+oe+"x"))),k["hand"+oe]=Le(k["farm"+oe],Le(bn(C("ha"+oe+"x")),Ua(ce*C("ha"+oe+"z"))));let j=d.air,fe={},le=(mp+gp)*.997;if(j<1)for(let oe=0;oe<3;oe++)for(let ce of"LR"){let be=x[ce],Z=R(be.x,be.z),me=[Z[0],0+be.lift,Z[2]],_e=He(D,Pe(k.pelvis,cs["thigh"+ce])),ve=Ft(be.yaw-c.psi),pe=Math.max(be.tip,C("ft"+ce+"x")*(d.mode==="idle"?0:1)),Ee,U,Ae;be.tip<0&&(pe=be.tip);for(let Se=0;Se<90&&(Ee=Le(ve,bn(pe)),U=Ve(me,Pe(Ee,$y)),pe<0&&(U[1]+=.18*Math.sin(-pe)),!(ft(Ve(U,_e))<=le||pe>1.25));Se++)pe+=.013;Ae=ft(Ve(U,_e))-le,Ae>0&&j<.02&&(D=un(D,gt(Ve(U,_e)),Ae)),fe[ce]=[U,Ee,ve]}for(let[oe,ce]of[["L",1],["R",-1]]){let be=He(D,Pe(k.pelvis,cs["thigh"+oe])),Z,me,_e,ve,pe;if(j>0&&(Z=Le(k.pelvis,Le(Ua(ce*C("hip"+oe+"z")),bn(-C("hip"+oe+"x")))),me=Le(Z,bn(C("kn"+oe+"x"))),_e=He(be,Pe(Z,cs["shin"+oe])),ve=He(_e,Pe(me,cs["foot"+oe])),pe=Le(me,bn(C("ft"+oe+"x")))),j<1){let[Ee,U,Ae]=fe[oe],Se=yt(j),I=gt(He(He(Pe(Ae,[0,0,1]),Zt(Pe(k.pelvis,[0,0,1]),.5)),Pe(Ae,[ce*.12,0,0]))),_=Ee,q=U;j>0&&(_=He(Zt(Ee,1-Se),Zt(ve,Se)),I=He(Zt(I,1-Se),Zt(gt(He(Ve(_e,Zt(He(be,ve),.5)),[1e-4,1e-4,1e-4])),Se)),q=Bn(U,pe,Se));let A=Fa(be,_,mp,gp,I),X=gt(Ve(A,be)),ge=gt(Ve(_,A)),de=gt(Ve(_,be)),se=gt(un(I,de,-tn(I,de))),re=vn(de,se),Me=Zt(re,-1);k["thigh"+oe]=Le($l(X,Me),yu["thigh"+oe]),k["shin"+oe]=Le($l(ge,Me),yu["shin"+oe]),k["foot"+oe]=q}else k["thigh"+oe]=Z,k["shin"+oe]=me,k["foot"+oe]=pe}return[D,k]}function y(C,z,b){let P=(D,k,j,fe)=>{let le=vi(j,fe),oe={...k};for(let ce of D)oe[ce]=Le(le,k[ce]);return oe};for(let D of"LR")for(let[k,j,fe,le]of[[["thigh"+D,"shin"+D,"foot"+D],["shin"+D,"foot"+D],1.2,0],[["uarm"+D,"farm"+D,"hand"+D],["uarm"+D,"farm"+D,"hand"+D],1.5,.6]])if(T(C,z,j)<0){let oe=0,ce=fe,be=un(Pe(z[k[0]],[0,-1,0]),Pe(z[k[1]],[0,-1,0]),le),Z=gt(He(vn(be,[0,1,0]),[1e-9,1e-9,1e-9]));for(let me=0;me<8;me++){let _e=(oe+ce)/2;T(C,P(k,z,Z,_e),j)<0?oe=_e:ce=_e}z=P(k,z,Z,ce)}if(b>0)for(let D of"LR"){let k=["uarm"+D,"farm"+D,"hand"+D],j=Z=>T(C,Z,["hand"+D]);if(j(z)<.01)continue;let fe=un(Pe(z[k[0]],[0,-1,0]),Pe(z[k[1]],[0,-1,0]),.6),le=gt([fe[0]+1e-9,0,fe[2]+1e-9]),oe=gt(He(vn(fe,[le[0],-.3,le[2]]),[1e-9,1e-9,1e-9])),ce=0,be=1.9;for(let Z=0;Z<9;Z++){let me=(ce+be)/2;j(P(k,z,oe,me))<0?be=me:ce=me}z=y(C,P(k,z,oe,ce*b),0)}return z}function S(C){let z=Math.max(1,Math.round(C*480)),b=C/z;for(let P=0;P<z;P++){let D=d.t+P*b;for(;d.keys.length&&d.keys[0][0]<=D;)N(d.keys.shift()[1]);for(;d.kicks.length&&d.kicks[0][0]<=D;){let k=d.kicks.shift()[1];for(let j in k)s[nt[j]]+=k[j]*pp[nt[j]]}for(;d.limp.length&&d.limp[0][0]<=D;){let[,k,j,fe]=d.limp.shift();for(let le=0;le<t;le++)Wa[le].startsWith(k)&&(a[le]=j*2*Math.PI,o[le]=fe)}for(let k=0;k<t;k++)s[k]+=(a[k]*a[k]*(r[k]-n[k])-2*o[k]*a[k]*s[k])*b,n[k]+=s[k]*b}}let V=(C,z,b)=>{let P={};for(let D in b){let k=(C+z*cp[_p(D)]).toFixed(4);(P[k]??={})[D]=b[D]}return Object.entries(P).map(([D,k])=>[+D,k]).sort((D,k)=>D[0]-k[0])};function J(C,z=0){d.steps=C.map(([b,P,D,k,j,fe,le=.08])=>{let oe=Pe(Ft(Math.PI+d.th),[b==="L"?.118:-.118,0,.1]);return{f:b,a:d.t+P,b:d.t+D,to:[oe[0]+k,oe[2]+j-z],yaw:fe*In+Math.PI+d.th,h:le,from:null}})}function B(){for(let C of"LR"){let z=x[C];z.lift=0,z.tip=0;for(let b of d.steps){if(b.f!==C||d.t<b.a||b.done)continue;if(!b.from){for(let j of d.steps)j.f===C&&j!==b&&j.a<b.a&&(j.done=!0);b.from={x:z.x,z:z.z,yaw:z.yaw}}let P=Math.min(1,(d.t-b.a)/(b.b-b.a)),D=P*P*(3-2*P),k=m([b.to[0],0,b.to[1]]);z.x=It(b.from.x,k[0],D),z.z=It(b.from.z,k[2],D),z.yaw=b.from.yaw+Bt(b.yaw+c.psi-b.from.yaw)*D,P<1?(z.lift=b.h*Math.sin(Math.PI*P),z.tip=.5*Math.sin(Math.PI*P)*(1-P)):b.done=!0}}}function H(){v(c.psi+d.th),d.th=0,d.mode="idle",d.T=null,d.air=0,d.steps=[],d.keys=[],d.kicks=[],d.limp=[],d.swing=null,g();for(let C=0;C<t;C++)r[C]=0;N(Ln),p.begin({...x.L,up:0},{...x.R,up:0}),d.vel=[0,0]}function M(C,z,b){d.hits++;let P=_u[C];if(d.mode==="rise"&&d.T&&d.t>.5&&(n[nt.px]=d.T[0],n[nt.py]=Math.min(d.T[1]-.97,-.31),n[nt.pz]=d.T[2],d.T=null),d.mode==="lie"||d.T){if(d.mode!=="rise")for(let D of["chestx","headx","pelz"])s[nt[D]]+=(D==="pelz"?60:90)*In;return}if(n[nt.py]<-.3){let D=_u["low-0"];P={...D,keys:D.keys.map(([k,j])=>[k,k<.1?{...j,py:-.5,pz:.05,pelx:-18}:k<.2?{...j,pelx:-58,hipLx:48,hipRx:40,knLx:112,knRx:104}:k<.3?{...j,hipLx:40,hipRx:34,knLx:88,knRx:76}:"pz"in j?{...j,pz:.05}:j]),steps:[],fall:{...D.fall,t:.07,vy:0,vz:1.1,let:.2},kick:[D.kick[0],{...D.kick[1],py:0,pz:.8}]}}v(z),d.t=0,d.mode="react",d.script=P,d.swing=null,g(),d.air=0,d.T=null;for(let D=0;D<t;D++)D>2&&(r[D]=0);r[nt.px]=r[nt.pz]=0,d.keys=P.keys.map(([D,k])=>[D,"pz"in k?{...k,pz:k.pz-P.p0}:k]),d.kicks=[...V(0,P.kick[0],P.kick[1]),...P.kick2?V(P.kick2[0],P.kick2[1],P.kick2[2]):[]].sort((D,k)=>D[0]-k[0]),d.limp=Object.entries(P.limp??{}).map(([D,[k,j,fe]])=>[k,D,j,fe]).sort((D,k)=>D[0]-k[0]),J(P.steps??[],P.p0),d.fall=P.fall??null,d.land=0,d.hurtAt=0}function F(C,z){d.swing={name:C,...hp[C],struck:!1},d.mode="swing",d.t=0,v(c.psi+d.th),d.th=0,g(Jy);let b=st(z-Cn.stand+.82,...Cn.lunge)/.82;d.keys=d.swing.keys.map(([P,D])=>[P,"pz"in D?{...D,pz:D.pz*b}:D]),d.kicks=[],d.limp=[],J(d.swing.steps.map(([P,D,k,j,fe,...le])=>[P,D,k,j,fe*b,...le])),e.swing?.(C)}function W(){d.mode="rise",d.t=0,d.kicks=[],d.limp=[],d.steps=[],d.keys=[],g(fp);let C=!!d.T;if(d.rise={fell:C,from:d.T?[...d.T]:null},C){let z=d.th;d.th=0,v(c.psi+n[nt.pely]),d.th=z,s[nt.pely]=0,n[nt.pely]=0,r[nt.pely]=0,d.rise.from=[...d.T];let b=[0,0,-1];for(let P of"LR"){let D=m([P==="L"?-.14:.14,0,-.5]);Object.assign(x[P],{x:D[0],z:D[2],yaw:c.psi+Math.PI,lift:0,tip:0})}d.keys=[[0,{pelx:-72,pelz:0,bellyx:20,chestx:18,neckx:16,headx:6,hipLx:66,knLx:92,hipRx:52,knRx:96,hipLz:5,hipRz:5,ftLx:14,ftRx:14,shLx:36,shRx:36,shLz:30,shRz:30,elLx:24,elRx:24,heady:0,chesty:0,chestz:0}],[.24,{pelx:-34,bellyx:24,chestx:20}],[.5,{pelx:30,bellyx:18,chestx:14,neckx:-14,headx:-10,shLx:-48,shRx:-40,shLz:14,shRz:14,elLx:30,elRx:34,ftLx:0,ftRx:0}],[.92,{pelx:22,bellyx:10,chestx:8}],[1.15,{pelx:0,bellyx:0,chestx:0,neckx:0,headx:0,hipLx:0,hipRx:0,knLx:0,knRx:0,hipLz:0,hipRz:0,...Ln}]]}else v(c.psi+d.th),d.th=0,d.keys=[[0,{pelx:6,bellyx:14,chestx:14,neckx:-6,headx:-6,chesty:0,pz:-.06,px:0,ftRx:50,ftLx:0,shLx:-30,shRx:-20,shLz:12,shRz:12,elLx:34,elRx:34}],[.28,{py:-.34,pz:-.16}],[.62,{py:-.12,pz:-.22,pelx:8,ftRx:0}],[.95,{py:0,pelx:0,bellyx:0,chestx:0,neckx:0,headx:0,pelz:0,...Ln}]],J([["L",.06,.3,-.02,-.3,0,.09],["R",.66,.9,.02,-.2,0,.06]])}let Y=[[0,0,0],[.42,-.06,.17],[.72,-.3,.36],[.95,-.4,.56],[1.28,-.41,.88],[1.5,-.4,.97]];function $(C,z){d.t+=C,d.hurtAt+=C,d.clock=(d.clock??0)+C,d.due&&(d.due=!1,d.mode==="lie"&&W());let b=z.at[0],P=z.at[1];if(d.mode==="idle"){let le=c.x-b,oe=c.z-P,ce=Math.hypot(le,oe)||1e-6,be=Bt(Math.atan2(le,oe)-c.psi);c.psi+=st(be*5,-2.6,2.6)*C;let Z=Cn.stand+(z.down?.55:0),me=[0,0];if(d.ai!=="still"){let A=ce-Z,X=d.walks?A>.03:A>.22,ge=ce<Cn.near;if(d.walks=X,X||ge){let de=ge?.75:-1*st(A*2.2+.25,.3,1);me=[le/ce*de*Cn.walk,oe/ce*de*Cn.walk]}}d.nudge&&(me=d.nudge.v,d.nudge.t-=C,d.nudge.t<=0&&(d.nudge=null));let _e=1-Math.exp(-8*C);d.vel=d.vel.map((A,X)=>A+(me[X]-A)*(d.nudge?1-Math.exp(-16*C):_e)),c.x+=d.vel[0]*C,c.z+=d.vel[1]*C;let ve=Math.hypot(...d.vel),pe=p.step({x:c.x,z:c.z,yaw:c.psi+Math.PI},d.vel,Math.hypot(...me)>.1,C);for(let A of"LR")Object.assign(x[A],{x:pe[A].x,z:pe[A].z,yaw:pe[A].yaw,lift:pe[A].lift,tip:pe[A].tip*In});let Ee=st(ve/Cn.walk,0,1),U=p.phase,Ae=p.duty(),Se=Math.cos(2*Math.PI*(U-(1-Ae))),I=Math.cos(4*Math.PI*(U-(1-Ae)/2)),_=d.clock*1.9,q=(1-Ee)*yt((3.4-ce)/1.2);if(N({bellyx:2*Math.sin(_)+4*q,pelz:1.6*Math.sin(_*.5)*(1-Ee),px:.018*Math.sin(_*.5)*(1-Ee),shRz:9+5*q,haRx:4-14*q+3*Math.sin(_*.5+1),shLz:7+5*q,headx:2*Math.sin(_+2),heady:3*Math.sin(_*.37),py:Ee*(-.022+.014*I),pelx:Ee*3,chesty:Ee*Se*-9-14*q,pely:Ee*Se*5,chestx:Ee*3+4*q+1.5*Math.sin(_-.5),shLx:4+Ee*Se*24-20*q,shRx:6-Ee*Se*12-14*q+2*Math.sin(_),elLx:14+Ee*14+34*q,elRx:14+Ee*8+52*q+3*Math.sin(_+1),neckx:Ee*-3}),d.ai==="full"&&!z.down&&(Math.abs(ce-Z)<.3&&Math.abs(be)<.3&&(d.wait-=C),d.wait<=0&&!z.safe)){let A=d.turnN++%5;F(["light","heavy","light","over","heavy"][A],ce),d.wait=It(...Cn.wait,Math.random())}}else if(d.mode==="swing"){if(d.t<.3){let le=Bt(Math.atan2(c.x-b,c.z-P)-c.psi);c.psi+=st(le*6,-2,2)*C}B(),d.t>d.swing.end&&H()}else if(d.mode==="react"){B();let le=d.script;if(le.fall&&d.t>=le.fall.t)d.mode="fly",d.T=[n[nt.px],.97+n[nt.py],n[nt.pz]],d.T=L()[0],d.tv=[0,le.fall.vy,le.fall.vz];else if(!le.fall){let oe=le.kneel;if(oe&&d.t>oe+.25)W();else if(!oe&&d.t>(le.hard>1?.78:.62)){if(!d.back){d.back=!0,d.keys=[],g(fp);for(let ce=3;ce<t;ce++)r[ce]=0;r[nt.py]=0,N(Ln)}d.t>(le.hard>1?1.12:.95)&&H()}(d.mode!=="react"||d.t<.6)&&(d.back=!1)}}else if(d.mode==="rise")if(d.th*=Math.exp(-9*C),Math.abs(d.th)<.001&&(d.th=0),d.rise.fell){let le=0;for(;le<Y.length-2&&d.t>Y[le+1][0];)le++;let oe=Y[le],ce=Y[le+1],be=st((d.t-oe[0])/(ce[0]-oe[0]),0,1),Z=(_e,ve)=>{let pe=Y[Math.max(0,_e-1)],Ee=Y[Math.min(Y.length-1,_e+1)];return _e===0||_e===Y.length-1?0:(Ee[ve]-pe[ve])/(Ee[0]-pe[0])},me=(_e,ve)=>{let pe=ce[0]-oe[0],Ee=le===0&&_e===2?ve:oe[_e],U=ce[_e],Ae=be*be,Se=Ae*be;return Ee*(2*Se-3*Ae+1)+Z(le,_e)*pe*(Se-2*Ae+be)+U*(3*Ae-2*Se)+Z(le+1,_e)*pe*(Se-Ae)};d.T=[0,me(2,d.rise.from[1]),me(1,0)],d.air=1-yt((d.t-.22)/.36),d.t>1.52&&(n[nt.px]=0,n[nt.py]=d.T[1]-.97,n[nt.pz]=d.T[2],s[nt.px]=s[nt.py]=s[nt.pz]=0,d.T=null,H(),d.wait=.5)}else B(),d.t>1.3&&(H(),d.wait=.5);if(S(C),l.set(n),d.mode==="react"||d.mode==="fly"){let le=yt((d.t-.15)/.25)*(d.fall?1-yt((d.t-d.fall.t+.1)/.15):1);if(le>0)for(let[oe,ce,be,Z]of[["chestx",2.6,1.3,0],["bellyx",1.8,.9,1],["chesty",3.4,.8,2],["headx",3.5,1.1,1.5],["shLx",5,1,.4],["shRx",5,1.2,2.2],["elLx",6,.9,1.1],["elRx",6,1.1,3]])l[nt[oe]]+=le*ce*In*Math.sin(2*Math.PI*be*d.t+Z)}let D,k;if(d.mode==="fly"||d.mode==="lie"){let le=d.fall;d.mode==="fly"&&(d.tv[1]-=16*C,d.T=un(d.T,d.tv,C),d.air=Math.max(.03,Math.min(1,(d.t-le.t)/le.let))),[D,k]=L();let oe=T(D,k,xp);if(oe<0){if(d.T=D=[D[0],D[1]-oe,D[2]],d.land)d.tv[1]<0&&(d.tv[1]=0);else{d.land=d.t,d.tv[1]=le.bounce*Math.abs(d.tv[1]);let Z=m(D);e.land?.([Z[0],.02,Z[2]],m([0,0,1]))}let ce=Math.hypot(d.tv[0],d.tv[2]),be=Math.max(0,ce-le.slide*C)/Math.max(ce,1e-6);d.tv[0]*=be,d.tv[2]*=be}d.air>=.5&&(k=y(D,k,d.land&&d.t>d.land+.12?yt((d.t-d.land-.12)/.32):0)),d.land&&d.t>d.land+.6&&d.mode==="fly"&&(d.mode="lie",d.lieT=d.t,d.stay=It(...Cn.lie,Math.random())),d.mode==="lie"&&d.t>d.lieT+d.stay&&(d.due=!0,d.fixed=k,d.fixedT=0)}else{if([D,k]=L(),d.fixed){d.fixedT+=C;let le=1-yt(d.fixedT/.35);if(le<=0)d.fixed=null;else for(let oe of si)/arm|hand/.test(oe)&&(k[oe]=Bn(k[oe],d.fixed[oe],le))}if(d.mode==="rise"&&d.rise.fell&&d.t<.8){let le=T(D,k,xp);le<0&&(D=[D[0],D[1]-le,D[2]]),k=y(D,k,0)}}let j=E(D,k),fe=Ft(c.psi);for(let le of si)u.P[le]=m(j[le]),u.Q[le]=Le(fe,k[le]);return u}function Q(C,z){C.set(u.P.pelvis,z),z+=3;for(let b of si)C.set(u.Q[b],z),z+=4;return z}let G=()=>{let C=u.Q.handR,z=He(u.P.handR,Pe(C,jy)),b=Le(C,Le(bn(Qy),ev)),P=d.mode==="lie"||d.mode==="fly"&&d.land?yt((d.t-d.land-.05)/.3):d.mode==="rise"&&d.rise.fell?1-yt(d.t/.45):0;if(P>0){let D=Pe(b,[0,1,0]),k=gt([D[0],0,D[2]]),j=st((.02-z[1])/1,-.5,.5),fe=Math.sqrt(1-j*j);b=Bn(b,Le(Nr(D,[k[0]*fe,j,k[2]*fe]),b),P)}else if(z[1]+Pe(b,[0,1,0])[1]<.012){let k=Pe(b,[0,1,0]),j=gt([k[0],0,k[2]]),fe=st(.012-z[1],-1,1),le=Math.sqrt(1-fe*fe);b=Le(Nr(k,[j[0]*le,fe,j[2]*le]),b)}return[z,b]},ie=()=>{let C=b=>u.P[b],z=(b,P)=>He(u.P[b],Pe(u.Q[b],P));return[[C("pelvis"),C("chest"),.125],[C("chest"),C("neck"),.125],[C("head"),z("head",[0,.16,0]),.09],[C("uarmL"),C("uarmR"),.07],...["L","R"].flatMap(b=>[[C("thigh"+b),C("shin"+b),.07],[C("uarm"+b),C("farm"+b),.05],[C("shin"+b),C("foot"+b),.05]])]},ee={place(C){let z=1-Math.exp(-C*7),b=d.T??[n[nt.px],0,n[nt.pz]],P=d.mode==="react"?[b[0]+(r[nt.px]-b[0])*z,0,b[2]+(r[nt.pz]-b[2])*z]:d.mode==="swing"?[b[0],0,b[2]+(r[nt.pz]-b[2])*z]:b,D=m(P);if(d.mode==="idle"){let k=Math.min(C,.35);D[0]+=d.vel[0]*k,D[2]+=d.vel[1]*k}return D},get lying(){return d.mode==="lie"||d.mode==="fly"||d.mode==="rise"&&d.t<.3},give(C,z,b){if(d.mode!=="idle"||Math.abs(C)<.12||z<.2)return;let P=st(-C*.35,-hn.robot,hn.robot),D=Math.min(.32,z-.06);d.nudge={t:D,v:[b[0]*P/D*1.25,b[1]*P/D*1.25]}}};function O(C,z,b){Object.assign(c,{x:C,z,psi:b}),n.fill(0),s.fill(0),d.T=null,d.th=0;for(let P in Ln)n[nt[P]]=Ln[P]*In;for(let P of"LR"){let D=m([P==="L"?-.118:.118,0,-.1]);Object.assign(x[P],{x:D[0],z:D[2],yaw:b+Math.PI,lift:0,tip:0})}H()}return{S:d,base:c,world:u,step:$,hit:M,attack:F,put:O,write:Q,blade:G,solid:ie,enemy:ee,shove:(C,z)=>{d.T||(c.x+=C,c.z+=z)},feet:x,at:()=>{let C=d.T?m(d.T):m([n[nt.px],0,n[nt.pz]]);return[C[0],C[2]]}}}function vp(i,e){let t=[];for(let s=-1;s<2;s++)for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)(s||r||a)&&t.push([s,r,a]);let n={};for(let s of si){let r=[],a=i[s];a.updateWorldMatrix(!0,!0);let o=a.matrixWorld.clone().invert(),l=h=>{if(!(h!==a&&si.includes(h.name))){if(h.isMesh){let f=h.geometry.attributes.position,u=o.clone().multiply(h.matrixWorld),p=new e;for(let x=0;x<f.count;x+=2)p.fromBufferAttribute(f,x).applyMatrix4(u),r.push([p.x,p.y,p.z])}h.children.forEach(l)}};l(a);let c=new Set;for(let h of t){let f=-9,u=0;r.forEach((p,x)=>{let d=tn(p,h);d>f&&(f=d,u=x)}),c.add(u)}n[s]=[...c].map(h=>r[h]??[0,0,0])}return n}var tv=Oa([0,1,0],[0,0,1],[1,0,0]),nv=[[0,{py:-.79,pz:-.42,hy:-6,hp:-80,hr:0,cy:-6,cp:-72,cr:0,ly:0,lp:-50,ga:30,gz:-40,gr:.4,be:2,ba:-60,rh:0}],[.34,{py:-.79,pz:-.4,hp:-48,cp:-16,lp:6,ga:34,gz:-34,gr:.42,be:4,ba:-56}],[.62,{py:-.74,pz:-.3,hy:-12,hp:-8,cp:30,cy:-14,lp:14,ga:36,gz:-26,gr:.44,be:2,ba:-38,rh:0}],[.9,{py:-.52,pz:-.08,hy:-22,hp:24,cp:44,cy:-18,lp:12,ga:38,gz:-18,gr:.45,be:0,ba:-20,rh:34}],[1.22,{py:-.28,pz:.03,hy:-28,hp:18,cp:30,cy:-18,lp:4,ga:38,gz:-10,gr:.44,be:22,ba:-4,rh:24}],[1.66,{...Wt,hp:Wt.hp+2,cp:Wt.cp+3}],[1.9,{...Wt}]],iv={L:[[0,.14,.4,10,0],[.3,.14,.4,10,0],[.52,.11,.27,8,.05],[2,.11,.27,8,0]],R:[[0,-.16,.42,-14,0],[.18,-.16,.42,-14,0],[.44,-.15,.22,-16,.05],[.66,-.15,.22,-16,0],[.96,-.13,-.21,-38,.07],[2,-.13,-.21,-38,0]]};function sv(i){let e=i.length,t=i.slice(1).map((s,r)=>(s[1]-i[r][1])/(s[0]-i[r][0])),n=i.map((s,r)=>!r||r===e-1||t[r-1]*t[r]<=0?0:2*t[r-1]*t[r]/(t[r-1]+t[r]));return s=>{let r=0;for(;r<e-2&&s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=Math.min(1,Math.max(0,(s-i[r][0])/a)),l=1-o;return i[r][1]*(1+2*o)*l*l+n[r]*a*o*l*l+i[r+1][1]*o*o*(3-2*o)-n[r+1]*a*o*o*l}}function Mp(i){let e=ic(i),t={};for(let a in Wt){let o=Wt[a],l=nv.filter(c=>a in c[1]).map(([c,h])=>[c,h[a]]);t[a]=l.length>1?sv(l):()=>o}let n=1.9,s=Math.round(n*zi)+1,r=new Float32Array(s*Ut);for(let a=0;a<s;a++){let o=a/zi,l={};for(let u of"LR"){let p=iv[u],x=0;for(;x<p.length-2&&o>p[x+1][0];)x++;let d=p[x],g=p[x+1],m=Math.min(1,(o-d[0])/(g[0]-d[0])),R=m*m*m*(m*(6*m-15)+10),N=g[4]>0;l[u]=N?{x:d[1]+(g[1]-d[1])*R,z:d[2]+(g[2]-d[2])*R,yaw:d[3]+(g[3]-d[3])*R,lift:g[4]*Math.sin(Math.PI*m),tip:22*Math.sin(Math.PI*m)*(1-m)}:{x:d[1],z:d[2],yaw:d[3],lift:0,tip:0}}let c=e.pose({free:Object.fromEntries(Object.entries(t).map(([u,p])=>[u,p(o)])),feet:l},0),h=a*Ut;i.bones.forEach((u,p)=>{let x=c.pos[u],d=c.rot[u];r.set([x.x,x.y,x.z],h+p*3),r.set([d.x,d.y,d.z,d.w],h+Mt*3+p*4)}),[c.sword,c.hands.L,c.hands.R].forEach((u,p)=>r.set([u.pos.x,u.pos.y,u.pos.z,u.rot.x,u.rot.y,u.rot.z,u.rot.w],h+Mt*7+p*7));let f=yt((o-.06)/.22)*(1-yt((o-.74)/.24));if(f>0){let u=Object.fromEntries(i.bones.map((S,V)=>[S,V])),p=h+Mt*7+7,x=S=>[r[S],r[S+1],r[S+2]],d=S=>[r[S],r[S+1],r[S+2],r[S+3]],g=h+u.handL*3,m=h+Mt*3+u.handL*4,R=h+u.farmL*3,N=x(p),v=d(p+3),T=Pe(vt(v),Ve(x(g),N)),E=Le(vt(v),d(m)),L=ni(N,[.36,.045,-.66],f),y=Bn(v,tv,f);r.set(L,p),r.set(y,p+3),r.set(He(L,Pe(y,T)),g),r.set(Le(y,E),m),r.set(ni(x(R),[.5,.3,-.72],f),R)}}return{name:"up",n:s,a:r,time:(s-1)/zi,hits:[]}}var rv=14,av=5.2,ov=2.6,Mu=.9988,lv=360,cv=[0,.035,-.095],hv=[["chest",[0,.17,-.03],"chest",[0,.02,0],.15],["chest",[-.07,.12,-.03],"chest",[.07,.12,-.03],.135],["chest",[-.12,.19,-.045],"chest",[.12,.19,-.045],.07],["pelvis",[-.06,.02,-.01],"pelvis",[.06,.02,-.01],.15],["pelvis",[-.06,-.08,-.02],"pelvis",[.06,-.08,-.02],.145],["spine",[0,.03,0],"spine",[0,-.03,0],.16],...["L","R"].flatMap(i=>[["uarm"+i,[0,-.02,0],"farm"+i,[0,0,0],.088],["farm"+i,[0,0,0],"hand"+i,[0,0,0],.07],["thigh"+i,[0,0,0],"shin"+i,[0,0,0],.11],["shin"+i,[0,0,0],"foot"+i,[0,0,0],.1]]),["head",[0,.02,-.05],"head",[0,.09,-.01],.115]];function bp(i,e){let t=i.bones,n=t.length,{points:s,links:r,bends:a,pin:o}=i.cloth,l=s.length,c=t.indexOf("chest"),h=t.indexOf("head"),f=i.rest[c]??i.rest.chest,u=new Float64Array(l*3),p=new Float64Array(l*3),x=(Z,me)=>Math.hypot(s[Z][0]-s[me][0],s[Z][1]-s[me][1],s[Z][2]-s[me][2]),d=[...r.map(Z=>[...Z,1]),...a.map(Z=>[...Z,.12])].filter(([Z,me])=>!(o[Z]&&o[me])),g=Int16Array.from(d.flatMap(Z=>[Z[0]*3,Z[1]*3])),m=Float64Array.from(d.map(Z=>x(Z[0],Z[1]))),R=Float64Array.from(d.map(Z=>Z[2]/((o[Z[0]]?0:1)+(o[Z[1]]?0:1)))),N=Uint8Array.from(o.map(Z=>Z?1:0)),v=d.length,T=s.map(()=>[]);for(let[Z,me]of r)T[Z].push(me),T[me].push(Z);let E=s.map((Z,me)=>Int16Array.from(T[me].map(_e=>[Math.atan2(s[_e][1]-Z[1],s[_e][0]-Z[0]),_e]).sort((_e,ve)=>_e[0]-ve[0]).map(_e=>_e[1]))),L=Int16Array.from(r.filter(([Z,me])=>!(o[Z]&&o[me])).flatMap(([Z,me])=>[Z*3,me*3])),y=hv.map(([Z,me,_e,ve,pe])=>[t.indexOf(Z),me,t.indexOf(_e),ve,pe]),S=y.length+1,V=new Float64Array(S*6),J=new Float64Array(S*6),B=Float64Array.from([...y.map(Z=>Z[4]),.03]),H=new Float64Array(S*7),M=new Float64Array(l*3),F=new Float64Array(l*3),W=s.map(()=>[0,0,0,1]),Y=s.map(Z=>[Z[0]-f[0],Z[1]-f[1],Z[2]-f[2]]),$=[0,0,0],Q=[0,0,0],G=null,ie=[0,0,0],ee=0,O=!1,ae=(Z,me)=>[Z[me*3],Z[me*3+1],Z[me*3+2]],C=(Z,me)=>[Z[n*3+me*4],Z[n*3+me*4+1],Z[n*3+me*4+2],Z[n*3+me*4+3]];function z(Z,me){for(let Ee=0;Ee<y.length;Ee++){let U=y[Ee],Ae=He(ae(Z,U[0]),Pe(C(Z,U[0]),U[1])),Se=He(ae(Z,U[2]),Pe(C(Z,U[2]),U[3]));me.set(Ae,Ee*6),me.set(Se,Ee*6+3)}let _e=n*7,ve=[Z[_e],Z[_e+1],Z[_e+2]],pe=[Z[_e+3],Z[_e+4],Z[_e+5],Z[_e+6]];me.set(He(ve,Pe(pe,[0,.15,0])),y.length*6),me.set(He(ve,Pe(pe,[0,1.08,0])),y.length*6+3)}function b(Z,me){let _e=ae(Z,c),ve=C(Z,c);for(let pe=0;pe<l;pe++)N[pe]&&me.set(He(_e,Pe(ve,Y[pe])),pe*3)}function P(Z,me){for(let _e=0;_e<l;_e++){let ve=me([e[_e*3],e[_e*3+1],e[_e*3+2]]);u.set(ve,_e*3),p.set(ve,_e*3)}z(Z,V),b(Z,M),G=null,O=!0}function D(Z,me){let _e=me>=0,ve=_e?(u[Z]+u[me])/2:u[Z],pe=_e?(u[Z+1]+u[me+1])/2:u[Z+1],Ee=_e?(u[Z+2]+u[me+2])/2:u[Z+2];for(let U=0;U<S;U++){let Ae=U*7,Se=ve-H[Ae],I=pe-H[Ae+1],_=Ee-H[Ae+2],q=H[Ae+6],A=q>1e-9?(Se*H[Ae+3]+I*H[Ae+4]+_*H[Ae+5])/q:0;A=A<0?0:A>1?1:A;let X=Se-H[Ae+3]*A,ge=I-H[Ae+4]*A,de=_-H[Ae+5]*A,se=B[U],re=X*X+ge*ge+de*de;if(re>=se*se||re<1e-12)continue;let Me=Math.sqrt(re),Re=(se-Me)/Me;if(_e)N[Z/3]||(u[Z]+=X*Re,u[Z+1]+=ge*Re,u[Z+2]+=de*Re),N[me/3]||(u[me]+=X*Re,u[me+1]+=ge*Re,u[me+2]+=de*Re);else{u[Z]+=X*Re,u[Z+1]+=ge*Re,u[Z+2]+=de*Re;for(let we=0;we<3;we++)p[Z+we]+=(u[Z+we]-p[Z+we])*.12}return _e?j(Z,me,U+1):k(Z,U+1)}}let k=(Z,me)=>{for(let _e=me;_e<S;_e++)fe(Z,_e)},j=(Z,me,_e)=>{for(let ve=_e;ve<S;ve++)le(Z,me,ve)};function fe(Z,me){let _e=me*7,ve=u[Z]-H[_e],pe=u[Z+1]-H[_e+1],Ee=u[Z+2]-H[_e+2],U=H[_e+6],Ae=U>1e-9?(ve*H[_e+3]+pe*H[_e+4]+Ee*H[_e+5])/U:0;Ae=Ae<0?0:Ae>1?1:Ae;let Se=ve-H[_e+3]*Ae,I=pe-H[_e+4]*Ae,_=Ee-H[_e+5]*Ae,q=B[me],A=Se*Se+I*I+_*_;if(A>=q*q||A<1e-12)return;let X=Math.sqrt(A),ge=(q-X)/X;u[Z]+=Se*ge,u[Z+1]+=I*ge,u[Z+2]+=_*ge}function le(Z,me,_e){let ve=_e*7,pe=(u[Z]+u[me])/2-H[ve],Ee=(u[Z+1]+u[me+1])/2-H[ve+1],U=(u[Z+2]+u[me+2])/2-H[ve+2],Ae=H[ve+6],Se=Ae>1e-9?(pe*H[ve+3]+Ee*H[ve+4]+U*H[ve+5])/Ae:0;Se=Se<0?0:Se>1?1:Se;let I=pe-H[ve+3]*Se,_=Ee-H[ve+4]*Se,q=U-H[ve+5]*Se,A=B[_e],X=I*I+_*_+q*q;if(X>=A*A||X<1e-12)return;let ge=Math.sqrt(X),de=(A-ge)/ge;N[Z/3]||(u[Z]+=I*de,u[Z+1]+=_*de,u[Z+2]+=q*de),N[me/3]||(u[me]+=I*de,u[me+1]+=_*de,u[me+2]+=q*de)}function oe(Z,me,_e){for(let ve=0;ve<S;ve++){let pe=ve*7,Ee=ve*6,U=0;for(let Ae=0;Ae<3;Ae++){let Se=V[Ee+Ae]+(J[Ee+Ae]-V[Ee+Ae])*Z,I=V[Ee+3+Ae]+(J[Ee+3+Ae]-V[Ee+3+Ae])*Z;H[pe+Ae]=Se,H[pe+3+Ae]=I-Se,U+=(I-Se)**2}H[pe+6]=U}for(let ve=0;ve<l;ve++){let pe=ve*3;if(N[ve]){for(let re=0;re<3;re++)p[pe+re]=u[pe+re],u[pe+re]=M[pe+re]+(F[pe+re]-M[pe+re])*Z;continue}let Ee=E[ve],U=0,Ae=0,Se=0;for(let re=0;re<Ee.length;re++){let Me=Ee[re]*3,Re=Ee[(re+1)%Ee.length]*3,we=u[Me]-u[pe],Ce=u[Me+1]-u[pe+1],De=u[Me+2]-u[pe+2],Fe=u[Re]-u[pe],Xe=u[Re+1]-u[pe+1],K=u[Re+2]-u[pe+2];U+=Ce*K-De*Xe,Ae+=De*Fe-we*K,Se+=we*Xe-Ce*Fe}let I=Math.sqrt(U*U+Ae*Ae+Se*Se)||1;U/=I,Ae/=I,Se/=I;let _=(u[pe]-p[pe])/_e,q=(u[pe+1]-p[pe+1])/_e,A=(u[pe+2]-p[pe+2])/_e,X=_*U+q*Ae+A*Se,ge=Math.min(.9,av*(.35+Math.abs(X)*.5)*_e),de=ov*_e;_=_*Mu-U*X*ge-(_-U*X)*de,q=q*Mu-Ae*X*ge-(q-Ae*X)*de-rv*_e,A=A*Mu-Se*X*ge-(A-Se*X)*de;let se=Math.sqrt(_*_+q*q+A*A);se>6&&(_*=6/se,q*=6/se,A*=6/se),p[pe]=u[pe],p[pe+1]=u[pe+1],p[pe+2]=u[pe+2],u[pe]+=_*_e,u[pe+1]+=q*_e,u[pe+2]+=A*_e}for(let ve=0;ve<me;ve++){for(let pe=0;pe<v;pe++){let Ee=g[pe*2],U=g[pe*2+1],Ae=u[U]-u[Ee],Se=u[U+1]-u[Ee+1],I=u[U+2]-u[Ee+2],_=Math.sqrt(Ae*Ae+Se*Se+I*I)||1e-6,q=m[pe],A=(_-q)/_*R[pe];R[pe]<.2&&_>q&&(A*=.3),N[Ee/3]||(u[Ee]+=Ae*A,u[Ee+1]+=Se*A,u[Ee+2]+=I*A),N[U/3]||(u[U]-=Ae*A,u[U+1]-=Se*A,u[U+2]-=I*A)}if(ve%2){for(let pe=0;pe<L.length;pe+=2)D(L[pe],L[pe+1]);for(let pe=0;pe<l;pe++)N[pe]||D(pe*3,-1)}}for(let ve=0;ve<l;ve++)if(!N[ve]&&u[ve*3+1]<.03){let pe=ve*3;u[pe+1]=.03;let Ee=p[pe],U=p[pe+2];p[pe]=Ee+(u[pe]-Ee)*.4,p[pe+1]=.03,p[pe+2]=U+(u[pe+2]-U)*.4}}function ce(Z,me,_e=10,ve=lv){if(!O)return;z(Z,J),b(Z,F),ee+=me*ve;let pe=Math.floor(ee+1e-6);ee-=pe;for(let U=1;U<=pe;U++)oe(U/pe,_e,1/ve);pe&&(V.set(J),M.set(F));let Ee=He(ae(Z,h),Pe(C(Z,h),cv));if(G){let U=Ve(Ee,G).map(_=>_/me),Ae=Ve(U,ie).map(_=>_/me),Se=Pe(vt(C(Z,h)),Ae),I=me/4;for(let _=0;_<4;_++)Q=Q.map((q,A)=>q+(-1156*$[A]-68*.22*q-Math.max(-60,Math.min(60,Se[A]))*.55)*I),$=$.map((q,A)=>Math.max(-.014,Math.min(.014,q+Q[A]*I)));ie=U}G=Ee}function be(Z,me){let _e=C(Z,c);for(let ve=0;ve<l;ve++){let pe=ve*3,Ee=ve*7;me[Ee]=u[pe]*5e3,me[Ee+1]=u[pe+1]*5e3,me[Ee+2]=u[pe+2]*5e3;let U=_e;if(!N[ve]){let Ae=0,Se=0,I=0,_=0,q=0,A=0,X=0,ge=0,de=0,se=T[ve];for(let re of se){let Me=s[re][0]-s[ve][0],Re=s[re][1]-s[ve][1],we=s[re][2]-s[ve][2],Ce=u[re*3]-u[pe],De=u[re*3+1]-u[pe+1],Fe=u[re*3+2]-u[pe+2];Ae+=Ce*Me,Se+=De*Me,I+=Fe*Me,_+=Ce*Re,q+=De*Re,A+=Fe*Re,X+=Ce*we,ge+=De*we,de+=Fe*we}U=W[ve];for(let re=0;re<14;re++){let Me=Pe(U,[1,0,0]),Re=Pe(U,[0,1,0]),we=Pe(U,[0,0,1]),Ce=Math.abs(Me[0]*Ae+Me[1]*Se+Me[2]*I+Re[0]*_+Re[1]*q+Re[2]*A+we[0]*X+we[1]*ge+we[2]*de)+1e-9,De=(Me[1]*I-Me[2]*Se+Re[1]*A-Re[2]*q+we[1]*de-we[2]*ge)/Ce,Fe=(Me[2]*Ae-Me[0]*I+Re[2]*_-Re[0]*A+we[2]*X-we[0]*de)/Ce,Xe=(Me[0]*Se-Me[1]*Ae+Re[0]*q-Re[1]*_+we[0]*ge-we[1]*X)/Ce,K=Math.sqrt(De*De+Fe*Fe+Xe*Xe);if(K<1e-5)break;let Ie=Math.min(K,.5)/2,ye=Math.sin(Ie)/K;if(U=Mn(Le([De*ye,Fe*ye,Xe*ye,Math.cos(Ie)],U)),K<.002)break}W[ve]=U}me[Ee+3]=U[0],me[Ee+4]=U[1],me[Ee+5]=U[2],me[Ee+6]=U[3]}return $}return{start:P,step:ce,write:be,x:u,n:l}}var rc=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new $n;e.deleteAttribute("uv");let t=new _n({side:nn}),n=new _n,s=new Ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ws(e,n,6),o=new Ct;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ut(e,Or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(e,Or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ut(e,Or(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ut(e,Or(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ut(e,Or(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new ut(e,Or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Or(i){return new As({color:0,emissive:16777215,emissiveIntensity:i})}var uv=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Sp(i,e,t){let n=new Hl({canvas:i,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.toneMapping=Ma,n.toneMappingExposure=1.1,n.shadowMap.enabled=!0,n.shadowMap.type=Rs;let s=new ys,r=1053465;s.background=new je(r),s.fog=new ta(r,11,24);let a=new Ir(n);s.environment=a.fromScene(new rc,.04).texture,s.environmentIntensity=.55;let o=new ns(16773600,3.1);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1024:2048),Object.assign(o.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:.5,far:15}),o.shadow.normalBias=.02,o.shadow.bias=-4e-4,o.shadow.radius=3,s.add(o,o.target);let l=new ns(11126015,2.4);s.add(l,l.target);let c=new ut(new ua(20,64).rotateX(-Math.PI/2),new As({color:2501429,envMap:null}));c.receiveShadow=!0,c.material.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAt=(modelMatrix*vec4(transformed,1.)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 g=abs(fract(vAt.xz-.5)-.5),w=fwidth(vAt.xz);float l=1.-min(min(g.x/w.x,g.y/w.y)/1.3,1.);diffuseColor.rgb*=1.+.35*l*exp(-max(w.x,w.y)*14.);float q=length(vAt.xz),e=fwidth(q);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*smoothstep(${6 .toFixed(1)},${(6+.6).toFixed(1)},q)),vec3(.20,.05,.045),.75*(1.-smoothstep(.02,.02+e*1.5,abs(q-${6 .toFixed(1)}))));`)},s.add(c,e.group,e.robot);let h=M=>{let F=Gn.steps,W=new Float32Array((F+1)*6),Y=new Float32Array((F+1)*2),$=new Pt;$.setAttribute("position",new pt(W,3)),$.setAttribute("a",new pt(Y,1)),$.setAttribute("e",new pt(new Float32Array((F+1)*2).map((G,ie)=>ie%2),1)),$.setIndex(Array.from({length:F},(G,ie)=>[ie*2,ie*2+1,ie*2+2,ie*2+1,ie*2+3,ie*2+2]).flat());let Q=new ut($,new xn({transparent:!0,depthWrite:!1,side:sn,uniforms:{c:{value:new je(M)}},vertexShader:"attribute float a,e;varying float vA,vE;void main(){vA=a;vE=e;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;varying float vA,vE;void main(){gl_FragColor=vec4(mix(c,vec3(1.,.5,.4),smoothstep(.9,1.,vE)*.6),vA*pow(vE,2.2));}"}));return Q.frustumCulled=!1,s.add(Q),G=>{for(let ie=0;ie<=F;ie++){let ee=G[Math.min(ie,G.length-1)];if(!ee){Y.fill(0);break}let O=ie<G.length?Math.max(0,1-ee[2]/Gn.time)*Math.min(1,Math.max(0,(ee[3]-Gn.speed[0])/(Gn.speed[1]-Gn.speed[0])))*Gn.alpha:0;W.set([...ee[0],...ee[1]],ie*6),Y[ie*2]=Y[ie*2+1]=O}$.attributes.position.needsUpdate=$.attributes.a.needsUpdate=!0}},f=[h(Gn.color),h(12571391)],u=100,p=new Pt,x=new Float32Array(u*9),d=new Float32Array(u*12);p.setAttribute("position",new pt(x,3)),p.setAttribute("color",new pt(d,4));let g=new ut(p,new Un({vertexColors:!0,transparent:!0,depthWrite:!1,side:sn,toneMapped:!1}));g.frustumCulled=!1,s.add(g);let m=(()=>{let M=document.createElement("canvas");M.width=M.height=64;let F=M.getContext("2d"),W=F.createRadialGradient(32,32,0,32,32,32);return W.addColorStop(0,"#fff"),W.addColorStop(.25,"#ffffff90"),W.addColorStop(1,"#fff0"),F.fillStyle=W,F.fillRect(0,0,64,64),new ca(M)})(),R=new sa(new fr({map:m,blending:va,transparent:!0,depthWrite:!1})),N=new Ui(16752736,0,4);s.add(R,N);let v=new ne,T=new ne;function E(M,F){let W=!!M&&F>=0&&F<Os.life;if(g.visible=W,R.visible=W&&F<.085,N.intensity=R.visible?1-F/.085:0,!W)return;let Y=Jd[M.kind];N.intensity*=Y[4],R.material.color.set(Y[2]);let $=Os[M.kind],Q=Os.drag,G=O=>(1-Math.exp(-Q*O))/Q,ie=M.at,ee=M.dir;for(let O=0;O<u;O++){let ae=O<$,C=ce=>uv(O*7+ce+M.seed*99),z=Os.speed*(.25+1.5*C(1)**2),b=[C(2)-.5+ee[0]*.55,C(3)*.9-.25+ee[1]*.55,C(4)-.5+ee[2]*.55],P=Math.hypot(...b)||1,D=Os.life*(.35+.65*C(5)),k=ce=>{let be=G(ce)*z/P;return[ie[0]+b[0]*be,Math.max(.01,ie[1]+b[1]*be-.5*Os.fall*ce*ce),ie[2]+b[2]*be]},j=ae?Math.max(0,1-F/D):0,fe=k(F),le=k(Math.max(0,F-.03)),oe=.008*j;v.set(fe[0]-le[0],fe[1]-le[1],fe[2]-le[2]).cross(T.set(L.position.x-ie[0],L.position.y-ie[1],L.position.z-ie[2])).normalize().multiplyScalar(oe),x.set([fe[0]+v.x,fe[1]+v.y,fe[2]+v.z,fe[0]-v.x,fe[1]-v.y,fe[2]-v.z,...le],O*9),d.set([...Y[0],j,...Y[0],j,...Y[1],0],O*12)}p.attributes.position.needsUpdate=p.attributes.color.needsUpdate=!0,R.position.set(...ie),R.scale.setScalar(Math.max(.001,Y[3])*(.7+F*4)),R.material.opacity=Math.max(0,1-F/.085)*.85,N.position.set(...ie)}let L=new Kt(34,16/9,.1,60),y={mid:null,yaw:0,her:null},S=2,V=1;function J(M,F,W=1){S=M,V=F,n.setPixelRatio(W),n.setSize(M,F,!1)}function B(M,F,W,Y){let $=F[0]-M[0],Q=F[1]-M[1],G=Math.hypot($,Q),ie=.45*Math.min(1,3.8/Math.max(G,.1)),ee=1+.16*Math.max(0,Math.min(G,4.4)-2.3),O=[M[0]+$*ie,M[1]+Q*ie],ae=G>.6?Math.atan2($,Q):y.yaw;if(!y.mid||Y){y.mid=O,y.yaw=ae,y.zoom=ee,y.her=[...M];return}let C=1-Math.exp(-4.5*W),z=1-Math.exp(-7*W),b=Math.atan2(Math.sin(ae-y.yaw),Math.cos(ae-y.yaw));y.mid=y.mid.map((P,D)=>P+(O[D]-P)*C),y.zoom+=(ee-y.zoom)*(1-Math.exp(-2.5*W)),y.yaw+=b*(1-Math.exp(-2.6*W)),y.her=y.her.map((P,D)=>P+(M[D]-P)*z)}function H(M,F){L.aspect=S/V;let W=F*Math.sin(F*9e3),Y=F*Math.cos(F*7100),$=Zd[M],Q=Math.max(1,1.35/L.aspect),G;if(M==="high"){G=y.mid;let ie=y.zoom??1;L.fov=2*Math.atan(Math.tan($.fov*Math.PI/360)*Q)*180/Math.PI,L.position.set($.at[0]*ie+G[0],$.at[1]*ie+Y,$.at[2]*ie+G[1]+W),L.lookAt($.to[0]+G[0],$.to[1]+Y,$.to[2]+G[1]+W)}else{G=y.her;let ie=Math.sin(y.yaw),ee=Math.cos(y.yaw),O=(z,b)=>[G[0]+ie*z+ee*b,G[1]+ee*z-ie*b];L.fov=2*Math.atan(Math.tan($.fov*Math.PI/360)*Math.min(1.5,Q))*180/Math.PI;let ae=O(-$.back,$.side),C=O($.on,-.12);L.position.set(ae[0]+W,$.up+Y,ae[1]),L.lookAt(C[0]+W,$.look+Y,C[1])}L.updateProjectionMatrix(),o.position.set(G[0]-3.2,7,G[1]+2.4),o.target.position.set(G[0],.6,G[1]),l.position.set(G[0]+3.4,3.6,G[1]+3.2),l.target.position.set(G[0],1,G[1]),n.render(s,L)}return{r:n,s,cam:L,C:y,size:J,draw:H,follow:B,arcs:f,spark:E,shakeAt:(M,F)=>F>=0&&F<Zl.time?Zl[M]*(1-F/Zl.time)**2:0}}var Vi=i=>document.getElementById(i),Su=new URLSearchParams(location.search),wp=Su.has("test"),ac=matchMedia("(pointer: coarse)").matches,bu=async(i,e)=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t[e]()},Ue={cam:Su.get("cam")==="close"?"close":"high",slow:!1,time:0,spark:null,shake:null,her:[],bot:[],last:null,lastBot:null,count:{hit:0,miss:0,hurt:0},notes:[],want:[0,0],run:!1};async function dv(){let[i,e,t,n]=await Promise.all([qd(),bu(Yd+"her.json","json"),bu(uu+"moves.json","json"),bu(uu+"moves.bin","arrayBuffer")]),s={...$d(t,n),up:Mp(e)},r=Sp(Vi("stage"),i,ac);i.robot.updateMatrixWorld(!0);let a=vp(i.rn,ne),o=(O,ae,C,z=1)=>{Ue.spark={kind:O,at:ae,dir:C,seed:Ue.time%7,t:Ue.time},Ue.shake={kind:O,t:Ue.time,k:z}},l=lp(e,s,{attack:O=>{Ue.now=O,Ue.landed=0}}),c=yp(a,{land:(O,ae)=>o("land",O,ae)}),h=bp(e,t.cloak),f={a:new Float32Array(Ut+3+si.length*4+3),c:new Float32Array(h.n*7)},u=new mn;{let O=new _n({color:12173e3,metalness:.85,roughness:.34}),ae=new _n({color:2829877,metalness:.3,roughness:.6}),C=(z,b,P)=>{let D=new ut(z,b);D.position.y=P,D.castShadow=!0,D.frustumCulled=!1,u.add(D)};C(new $n(.045,.84,.012),O,.55),C(new $n(.19,.028,.034),ae,.12),C(new xr(.016,.016,.24,10),ae,0),C(new pa(.027,12,8),ae,-.13),C(new fa(.0318,.07,4).rotateY(Math.PI/4).scale(1,1,.27),O,1.005)}r.s.add(u);function p(O=0,ae=-1.9,C=0,z=C===0&&ae===-1.9?ae+Cn.enter:0){let b=Math.atan2(C-O,z-ae);l.put(O,ae,b),c.put(C,z,b),Ue.her=[],Ue.bot=[],Ue.spark=Ue.shake=null;let P=l.step(1/240,[0,0],!1,b,null);h.start(P,l.place);for(let D=0;D<40;D++)h.step(P,1/60);Ue.last=Float32Array.from(P),c.step(1/240,{at:[O,ae]}),Ue.lastBot=c.blade(),r.follow([O,ae],c.at(),0,!0)}let x=(O,ae,C)=>{let z=Mt*7,b=ni([O[z],O[z+1],O[z+2]],[ae[z],ae[z+1],ae[z+2]],C),P=Bn([O[z+3],O[z+4],O[z+5],O[z+6]],[ae[z+3],ae[z+4],ae[z+5],ae[z+6]],C);return[b,P]},d=(O,ae,C,z,b,P)=>{let D=He(ae,Pe(C,[0,b,0])),k=He(ae,Pe(C,[0,z,0])),j=O[0];for(O.unshift([D,k,P,j?ft(Ve(k,j[1]))/Math.max(1e-4,P-j[2]):0]);O.length>Gn.steps+1;)O.pop()};function g(O){Ue.time+=O;let ae=l.root,C=l.body.P("pelvis"),z=c.at(),b=z[0]-C[0],P=z[1]-C[2],D=Math.hypot(b,P),k=Math.atan2(b,P),j=Ue.run&&Math.hypot(...Ue.want)>.05,fe=j?Math.atan2(Ue.want[0],Ue.want[1]):D<6?k:Math.hypot(...Ue.want)>.05?Math.atan2(Ue.want[0],Ue.want[1]):ae.yaw,le=l.step(O,Ue.want,j,fe,c.enemy),oe=l.body.P("pelvis");c.step(O,{at:[oe[0],oe[2]],down:l.S.down||l.S.id==="up",safe:l.S.safe>0||l.S.id==="heavy"});{let U=l.body.P("pelvis"),Ae=c.at(),Se=Ae[0]-U[0],I=Ae[1]-U[2],_=Math.hypot(Se,I)||1e-6,q=c.S.mode,A=q==="rise"||q==="lie"||q==="fly",X=(q==="lie"||q==="fly"?.6:Cn.gap)-_,ge=l.S.mode==="free",de=ge?l.walk.root:l.root;if(X>0&&!l.S.down){let se=Math.min(X,3.6*O)/_,re=A?1:ge?.6:0;de.x-=Se*se*re,de.z-=I*se*re,re<1&&c.shove(Se*se*(1-re),I*se*(1-re))}if(ge){let se=Math.hypot(de.x,de.z),re=6-.5;if(se>re){let Me=1-Math.min(se-re,3*O)/se;de.x*=Me,de.z*=Me}}}let ce=l.danger(),be=ce?c.solid():null;for(let U=1;U<=8;U++){let[Ae,Se]=x(Ue.last,le,U/8);if(U%2===0&&d(Ue.her,Ae,Se,Gn.tip,Gn.from,Ue.time-O+O*U/8),!ce||ce.done)continue;let I=null,_;if(ce.kind==="kick")for(let q of"LR"){let A=(de,se)=>{let re=l.body.I[de+q]*3;return ni([Ue.last[re],Ue.last[re+1],Ue.last[re+2]],[se[re],se[re+1],se[re+2]],U/8)},X=A("foot",le),ge=A("toe",le);if(!(X[1]<.4))for(let[de,se,re]of be){let[Me,Re]=Dr(X,ge,de,se);Me<re+.055&&(!I||Me-re<I.e)&&(I={e:Me-re,at:Re})}}else{let q=He(Ae,Pe(Se,[0,.15,0])),A=He(Ae,Pe(Se,[0,1.1,0]));for(let[X,ge,de]of be){let[se,re,Me]=Dr(q,A,X,ge);se<de+.012&&(!I||se-de<I.e)&&(I={e:se-de,at:re,u:.15+Me*.95})}}if(I){ce.done=!0,l.S.struck.add(ce.i);let[q,A]=x(Ue.last,le,(U-1)/8),X=ce.kind==="cut"?gt(Ve(He(Ae,Pe(Se,[0,I.u,0])),He(q,Pe(A,[0,I.u,0])))):[Math.sin(ae.yaw),.05,Math.cos(ae.yaw)],ge=c.enemy.lying;c.hit(`${ce.id}-${ce.i}`,ae.yaw,I.at),o(ce.kind,I.at,X,ge?.5:1),Ue.count.hit++,Ue.landed++,Ue.notes.push({t:Ue.time,hit:`${ce.id}-${ce.i}`,stretch:+l.S.stretch.toFixed(2),along:I.u&&+I.u.toFixed(2)})}}let Z=l.S.move;l.S.mode==="move"&&Z&&!l.S.tail&&Z.hits.forEach((U,Ae)=>{!l.S.struck.has(Ae)&&l.S.t>U.t+.11&&l.S.t-O<=U.t+.11&&Us.some(Se=>Se.id===l.S.id)&&(Ue.count.miss++,Ue.notes.push({t:Ue.time,miss:`${l.S.id}-${Ae}`,err:+(l.S.err??0).toFixed(2)}))});let me=c.blade(),_e=c.S.swing,ve=l.body.P,pe=c.S.mode==="swing"&&_e&&!_e.struck&&c.S.t>_e.from&&c.S.t<_e.to,Ee=pe?[[ve("spine"),ve("neck"),.145],[ve("uarmL"),ve("farmL"),.07],[ve("uarmR"),ve("farmR"),.07],[ve("uarmL"),ve("uarmR"),.085],[ve("neck"),He(ve("head"),[0,.12,0]),.09],[ve("thighL"),ve("shinL"),.08],[ve("thighR"),ve("shinR"),.08],[ve("pelvis"),ve("spine"),.14]]:null;for(let U=1;U<=6;U++){let Ae=ni(Ue.lastBot[0],me[0],U/6),Se=Bn(Ue.lastBot[1],me[1],U/6);if(U%2===0&&d(Ue.bot,Ae,Se,1,.55,Ue.time-O+O*U/6),!(!Ee||_e.struck))for(let[I,_,q]of Ee){let[A,X]=Dr(He(Ae,Pe(Se,[0,.15,0])),He(Ae,Pe(Se,[0,1,0])),I,_);if(A<q+.012){let ge=c.at(),de=l.hurt(_e.hurts,[ge[0],0,ge[1]]);_e.struck=!0,de&&(o("hurt",X,gt(Ve(Ae,Ue.lastBot[0])),{light:.6,heavy:1.1,fall:1.4}[_e.hurts]),Ue.count.hurt++,Ue.notes.push({t:Ue.time,hurt:_e.hurts}));break}}}Ue.lastBot=me,Ue.last.set(le),h.step(le,O,Ue.rounds??(ac?6:10),ac?240:360)}let m={v:[0,0,0]};function R([O,ae],C){let z=l.body.P,b=[[z("spine"),z("neck"),.15],[z("pelvis"),z("spine"),.15],[z("neck"),He(z("head"),[0,.12,0]),.11],...["L","R"].flatMap(oe=>[[z("thigh"+oe),z("shin"+oe),.09],[z("shin"+oe),z("foot"+oe),.07],[z("uarm"+oe),z("farm"+oe),.07]])],P=[0,0,0],D=ae,k=Pe(ae,[0,1,0]),j=Ve(O,z("chest"));for(let oe=0;oe<5;oe++){let ce=null;for(let[_e,ve,pe]of b){let Ee=Pe(D,[0,1,0]),[U,Ae,Se]=Dr(He(O,Zt(Ee,.1)),He(O,Ee),_e,ve),I=pe+.015-U;if(I>0&&Se>.02&&(!ce||I>ce.deep)){let _=He(O,Zt(Ee,.1+.9*Se)),[,q,A]=Dr(_e,ve,_,He(_,[0,1e-4,0])),X=Ve(_,ni(_e,ve,A));(ft(X)<.03||ft(m.v)>.1&&tn(vn(m.v,Ee),X)<0)&&(X=ft(m.v)>.1?vn(m.v,Ee):vn([0,1,0],Ee)),ce={deep:I,arm:.1+.9*Se,d:Ee,o:gt(X)}}}if(!ce)break;let be=vn(ce.d,ce.o),Z=ft(be);if(Z<.001)break;let me=Math.min(.5,ce.deep/ce.arm*1.15);D=Le(vi(Zt(be,1/Z),me),D),P=He(P,Zt(be,me/Z))}let fe=1-Math.exp(-(ft(P)>ft(m.v)?45:12)*C);m.v=ni(m.v,P,fe);let le=ft(m.v);return[O,le>1e-4?Le(vi(Zt(m.v,1/le),le),ae):ae]}function N(O,ae){let C=l.body.out;f.a.set(C);let z=c.write(f.a,Ut),b=h.write(C,f.c);f.a.set(b,z),i.set(f,0,0,si,!0);let[P,D]=R(c.blade(),O);u.position.set(...P),u.quaternion.set(...D);let k=fe=>fe.map(le=>[le[0],le[1],Ue.time-le[2],le[3]]);r.arcs[0](l.S.mode==="move"&&Us.some(fe=>fe.id===l.S.id)?k(Ue.her):[]),r.arcs[1](c.S.mode==="swing"?k(Ue.bot):[]),r.spark(Ue.spark,Ue.spark?Ue.time-Ue.spark.t:-1);let j=l.body.P("pelvis");r.follow([j[0],j[2]],c.at(),O,ae),r.draw(Ue.cam,Ue.shake?r.shakeAt(Ue.shake.kind,Ue.time-Ue.shake.t)*Ue.shake.k:0),W()}let v=O=>{let ae=Math.min(O,.1);for(;ae>1e-6;){let C=Math.min(ae,.016666666666666666);g(C),ae-=C}},T={};for(let O of Us){let ae=document.createElement("button");ae.className="hit",ae.dataset.id=O.id,ae.innerHTML=`<b>${O.name}</b><kbd>${O.key}</kbd>`,ae.title=O.hint??"";let C=z=>{z.preventDefault(),l.press(O.id),ae.classList.add("on"),setTimeout(()=>ae.classList.remove("on"),120)};ae.addEventListener("pointerdown",C),ae.addEventListener("keydown",z=>{z.key==="Enter"&&C(z)}),Vi("attacks").append(ae),T[O.id]=ae}let E=new Set,L={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},y=Object.fromEntries(Us.map(O=>["Key"+O.key,O.id])),S=null;addEventListener("keydown",O=>{O.metaKey||O.ctrlKey||O.altKey||((L[O.code]||O.code.startsWith("Shift"))&&(E.add(O.code),L[O.code]&&O.preventDefault()),!O.repeat&&(y[O.code]&&(l.press(y[O.code]),T[y[O.code]].classList.add("on"),setTimeout(()=>T[y[O.code]].classList.remove("on"),120)),O.code==="KeyC"&&M(Ue.cam==="high"?"close":"high"),O.code==="KeyQ"&&F(!Ue.slow)))}),addEventListener("keyup",O=>E.delete(O.code)),addEventListener("blur",()=>{E.clear(),S=null});let V=Vi("stick"),J=V.firstElementChild,B=O=>{let ae=V.getBoundingClientRect(),C=(O.clientX-ae.left-ae.width/2)/(ae.width/2),z=-(O.clientY-ae.top-ae.height/2)/(ae.height/2),b=Math.hypot(C,z);S=b<.14?[0,0,0]:[C/b,z/b,Math.min(1.2,b)],J.style.transform=`translate(${C/Math.max(1,b)*38}px,${-z/Math.max(1,b)*38}px)`};V.addEventListener("pointerdown",O=>{V.setPointerCapture(O.pointerId),B(O),O.preventDefault()}),V.addEventListener("pointermove",O=>{S&&B(O)});for(let O of["pointerup","pointercancel"])V.addEventListener(O,()=>{S=null,J.style.transform=""});function H(){if(Ue.forced)return;let O=0,ae=0,C=1,z=[...E].some(fe=>fe.startsWith("Shift"));for(let fe of E)L[fe]&&(O+=L[fe][0],ae+=L[fe][1]);S&&([O,ae]=S,C=Math.min(1,S[2]/.6),z=S[2]>.88);let b=Math.hypot(O,ae);if(b<.01){Ue.want=[0,0],Ue.run=!1;return}let P=new ne;r.cam.getWorldDirection(P);let D=Math.hypot(P.x,P.z),k=P.x/D,j=P.z/D;Ue.want=[(k*ae-j*O)/b*C,(j*ae+k*O)/b*C],Ue.run=z}function M(O){Ue.cam=O;for(let ae of document.querySelectorAll("[data-cam]"))ae.setAttribute("aria-pressed",ae.dataset.cam===O)}function F(O){Ue.slow=O,Vi("slow").setAttribute("aria-pressed",O)}for(let O of document.querySelectorAll("[data-cam]"))O.onclick=()=>{M(O.dataset.cam),O.blur()};Vi("slow").onclick=()=>{F(!Ue.slow),Vi("slow").blur()},M(Ue.cam);let W=()=>{},Y=()=>{let O=innerWidth,ae=innerHeight;r.size(O,ae,wp?1:Math.min(devicePixelRatio,ac?1.6:2))};if(addEventListener("resize",Y),Y(),p(),Vi("status").textContent="",document.body.classList.add("ready"),N(0,!0),window.__fight={L:Ue,her:l,bot:c,view:r,cloth:h,place:p,tick:g,show:N,advance:O=>{let ae=O/1e3;for(;ae>1e-6;){let C=Math.min(ae,.016666666666666666);g(C),ae-=C}N(O/1e3)},press:l.press,want:(O,ae,C=!1)=>{Ue.forced=!0,Ue.want=[O,ae],Ue.run=C},camera:M,slow:F,size:(O,ae)=>r.size(O,ae,1),clips:s},wp)return;let $=0,Q=0,G=0,ie=Su.has("debug")?Vi("fps"):null;ie&&(ie.hidden=!1),ee();function ee(){requestAnimationFrame(function O(ae){let C=$?Math.min(.1,(ae-$)/1e3):.016666666666666666;$&&(Q++,G+=(ae-$)/1e3),$=ae,H();let z=C*(Ue.slow?.25:1);v(z),N(C),ie&&G>.5&&(ie.textContent=`${Math.round(Q/G)} pictures a second`,Q=G=0),requestAnimationFrame(O)})}}dv().catch(i=>{console.error(i),Vi("status").textContent="The page could not load. Please reload it."});
