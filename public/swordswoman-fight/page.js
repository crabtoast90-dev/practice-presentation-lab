var vf=0,qc=1,Mf=2;var Cs=1,bf=2,Sr=3,mi=0,nn=1,sn=2,gi=0,wr=1,va=2,Yc=3,Kc=4,Sf=5;var Is=100,wf=101,Tf=102,Af=103,Ef=104,Rf=200,Cf=201,If=202,Lf=203,Zc=204,Jc=205,Pf=206,Nf=207,Df=208,Uf=209,Of=210,Ff=211,Bf=212,zf=213,kf=214,To=0,Ao=1,Eo=2,ar=3,Ro=4,Co=5,Io=6,Lo=7,Jo=0,Vf=1,Hf=2,jn=0,$c=1,jc=2,Qc=3,Ma=4,eh=5,th=6,nh=7,Dc="attached",Gf="detached",ih=300,is=301,Ls=302,$o=303,jo=304,ba=306,ci=1e3,Vn=1001,or=1002,Vt=1003,Qo=1004;var Ps=1005;var Ht=1006,Tr=1007;var Qn=1008;var In=1009,sh=1010,rh=1011,Ar=1012,el=1013,ei=1014,On=1015,ti=1016,tl=1017,nl=1018,Er=1020,ah=35902,oh=35899,lh=1021,ch=1022,Fn=1023,hi=1026,ss=1027,il=1028,sl=1029,rs=1030,rl=1031;var al=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,Ea=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Il=37821,Ll=36492,Pl=36494,Nl=36495,Dl=36283,Ul=36284,Ra=36285,Ol=36286;var gs=2300,xs=2301,bo=2302,Uc=2303,Oc=2400,Fc=2401,Bc=2402,Wf=2500;var hh=0,Ca=1,Rr=2,Xf=3200;var Ia=0,qf=1,Fi="",kt="srgb",gn="srgb-linear",Qr="linear",yt="srgb";var So=7680;var Yf=519,Kf=512,Zf=513,Jf=514,Fl=515,$f=516,jf=517,Bl=518,Qf=519,uh=35044;var fh="300 es",Zn=2e3,lr=2001;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=cr("canvas");return i.style.display="block",i}var Du={},hr=null;function ea(...i){let e="THREE."+i.shift();hr?hr("log",e,...i):console.log(e,...i)}function td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=td(i);let e="THREE."+i.shift();if(hr)hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=td(i);let e="THREE."+i.shift();if(hr)hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ms(...i){let e=i.join(" ");e in Du||(Du[e]=!0,$e(...i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var id={[To]:Ao,[Eo]:Io,[Ro]:Lo,[ar]:Co,[Ao]:To,[Io]:Eo,[Lo]:Ro,[Co]:ar},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,$r=Math.PI/180,_s=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function Op(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function Fp(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vp(i,e){return i+Math.random()*(e-i)}function Hp(i){return i*(.5-Math.random())}function Gp(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*$r}function Xp(i){return i*_s}function qp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ph={DEG2RAD:$r,RAD2DEG:_s,generateUUID:Jn,clamp:ht,euclideanModulo:dh,mapLinear:Dp,inverseLerp:Up,lerp:jr,damp:Op,pingpong:Fp,smoothstep:Bp,smootherstep:zp,randInt:kp,randFloat:Vp,randFloatSpread:Hp,seededRandom:Gp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:Zp,normalize:bt,denormalize:Kn},nt=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],d=r[a+3];if(f!==d||l!==u||c!==p||h!==_){let g=l*u+c*p+h*_+f*d;g<0&&(u=-u,p=-p,_=-_,d=-d,g=-g);let m=1-o;if(g<.9995){let I=Math.acos(g),D=Math.sin(I);m=Math.sin(m*I)/D,o=Math.sin(o*I)/D,l=l*m+u*o,c=c*m+p*o,h=h*m+_*o,f=f*m+d*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+_*o,f=f*m+d*o;let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*p-c*u,e[t+1]=l*_+h*u+c*f-o*p,e[t+2]=c*_+h*p+o*u-l*f,e[t+3]=h*_-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new ie,Ou=new Bt,it=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],d=s[0],g=s[3],m=s[6],I=s[1],D=s[4],v=s[7],w=s[2],E=s[5],P=s[8];return r[0]=a*d+o*I+l*w,r[3]=a*g+o*D+l*E,r[6]=a*m+o*v+l*P,r[1]=c*d+h*I+f*w,r[4]=c*g+h*D+f*E,r[7]=c*m+h*v+f*P,r[2]=u*d+p*I+_*w,r[5]=u*g+p*D+_*E,r[8]=u*m+p*v+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=t*f+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/_;return e[0]=f*d,e[1]=(s*c-h*n)*d,e[2]=(o*n-s*a)*d,e[3]=u*d,e[4]=(h*t-s*l)*d,e[5]=(s*r-o*t)*d,e[6]=p*d,e[7]=(n*l-c*t)*d,e[8]=(a*t-n*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new it,Fu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ot=Jp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=cr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$p=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var jp=0,fc=new ie,Jt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ht,a=Qn,o=Fn,l=In,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Jn(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ih;Jt.DEFAULT_ANISOTROPY=1;var St=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],d=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-d)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+d)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,v=(p+1)/2,w=(m+1)/2,E=(h+u)/4,P=(f+d)/4,y=(_+g)/4;return D>v&&D>w?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=E/n,r=P/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=P/r,s=y/r),this.set(n,s,r,t),this}let I=Math.sqrt((g-_)*(g-_)+(f-d)*(f-d)+(u-h)*(u-h));return Math.abs(I)<.001&&(I=1),this.x=(g-_)/I,this.y=(f-d)/I,this.z=(u-h)/I,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Jt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,p,_,d,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,p,_,d,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,p,_,d,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=_,m[11]=d,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,_=o*h,d=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=u-d*c,t[9]=-o*l,t[2]=d-u*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,_=c*h,d=c*f;t[0]=u+d*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=d+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,_=c*h,d=c*f;t[0]=u-d*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=d-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,_=o*h,d=o*f;t[0]=l*h,t[4]=_*c-p,t[8]=u*c+d,t[1]=l*f,t[5]=d*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,_=o*l,d=o*c;t[0]=l*h,t[4]=d-u*f,t[8]=_*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+_,t[10]=u-d*f}else if(e.order==="XZY"){let u=a*l,p=a*c,_=o*l,d=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+d,t[5]=a*h,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*h,t[10]=d*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),Ya.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=Ya.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=Ya.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=Ya.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],d=n[6],g=n[10],m=n[14],I=n[3],D=n[7],v=n[11],w=n[15],E=s[0],P=s[4],y=s[8],b=s[12],B=s[1],X=s[5],F=s[9],V=s[13],R=s[2],G=s[6],ee=s[10],H=s[14],Z=s[3],J=s[7],W=s[11],se=s[15];return r[0]=a*E+o*B+l*R+c*Z,r[4]=a*P+o*X+l*G+c*J,r[8]=a*y+o*F+l*ee+c*W,r[12]=a*b+o*V+l*H+c*se,r[1]=h*E+f*B+u*R+p*Z,r[5]=h*P+f*X+u*G+p*J,r[9]=h*y+f*F+u*ee+p*W,r[13]=h*b+f*V+u*H+p*se,r[2]=_*E+d*B+g*R+m*Z,r[6]=_*P+d*X+g*G+m*J,r[10]=_*y+d*F+g*ee+m*W,r[14]=_*b+d*V+g*H+m*se,r[3]=I*E+D*B+v*R+w*Z,r[7]=I*P+D*X+v*G+w*J,r[11]=I*y+D*F+v*ee+w*W,r[15]=I*b+D*V+v*H+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],_=e[3],d=e[7],g=e[11],m=e[15],I=l*p-c*u,D=o*p-c*f,v=o*u-l*f,w=a*p-c*h,E=a*u-l*h,P=a*f-o*h;return t*(d*I-g*D+m*v)-n*(_*I-g*w+m*E)+s*(_*D-d*w+m*P)-r*(_*v-d*E+g*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],_=e[12],d=e[13],g=e[14],m=e[15],I=t*o-n*a,D=t*l-s*a,v=t*c-r*a,w=n*l-s*o,E=n*c-r*o,P=s*c-r*l,y=h*d-f*_,b=h*g-u*_,B=h*m-p*_,X=f*g-u*d,F=f*m-p*d,V=u*m-p*g,R=I*V-D*F+v*X+w*B-E*b+P*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return e[0]=(o*V-l*F+c*X)*G,e[1]=(s*F-n*V-r*X)*G,e[2]=(d*P-g*E+m*w)*G,e[3]=(u*E-f*P-p*w)*G,e[4]=(l*B-a*V-c*b)*G,e[5]=(t*V-s*B+r*b)*G,e[6]=(g*v-_*P-m*D)*G,e[7]=(h*P-u*v+p*D)*G,e[8]=(a*F-o*B+c*y)*G,e[9]=(n*B-t*F-r*y)*G,e[10]=(_*E-d*v+m*I)*G,e[11]=(f*v-h*E-p*I)*G,e[12]=(o*b-a*X-l*y)*G,e[13]=(t*X-n*b+s*y)*G,e[14]=(d*D-_*w-g*I)*G,e[15]=(h*w-f*D+u*I)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,_=r*f,d=a*h,g=a*f,m=o*f,I=l*c,D=l*h,v=l*f,w=n.x,E=n.y,P=n.z;return s[0]=(1-(d+m))*w,s[1]=(p+v)*w,s[2]=(_-D)*w,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+m))*E,s[6]=(g+I)*E,s[7]=0,s[8]=(_+D)*P,s[9]=(g-I)*P,s[10]=(1-(u+d))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,f=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),_,d;if(l)_=r/(a-r),d=a*r/(a-r);else if(o===Zn)_=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===lr)_=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),_,d;if(l)_=1/(a-r),d=a/(a-r);else if(o===Zn)_=-2/(a-r),d=-(a+r)/(a-r);else if(o===lr)_=-1/(a-r),d=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new ie,Wn=new Qe,Qp=new ie(0,0,0),em=new ie(1,1,1),Xi=new ie,Ya=new ie,Nn=new ie,zu=new Qe,ku=new Bt,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Vu=new ie,Gs=new Bt,bi=new Qe,Ka=new ie,kr=new ie,nm=new ie,im=new Bt,Hu=new ie(1,0,0),Gu=new ie(0,1,0),Wu=new ie(0,0,1),Xu={type:"added"},sm={type:"removed"},Ws={type:"childadded",child:null},dc={type:"childremoved",child:null},It=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new fi,n=new Bt,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(kr,Ka,this.up):bi.lookAt(Ka,kr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new ie(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let d of e.hand.values()){let g=t.getJointPose(d,n),m=this._getHandJoint(c,d);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Za={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=dh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ot.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=kt){ot.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Za);let n=jr(qi.h,Za.h,t),s=jr(qi.s,Za.s,t),r=jr(qi.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new je;je.NAMES=sd;var ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new ie,Si=new ie,mc=new ie,wi=new ie,Xs=new ie,qs=new ie,qu=new ie,gc=new ie,xc=new ie,_c=new ie,yc=new St,vc=new St,Mc=new St,Ri=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Si.subVectors(n,t),mc.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Si),l=Xn.dot(mc),c=Si.dot(Si),h=Si.dot(mc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Si.subVectors(e,t),Xn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),gc.subVectors(e,n);let l=Xs.dot(gc),c=qs.dot(gc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,s);let h=Xs.dot(xc),f=qs.dot(xc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Xs,a);_c.subVectors(e,r);let p=Xs.dot(_c),_=qs.dot(_c);if(_>=0&&p<=_)return t.copy(r);let d=p*c-l*_;if(d<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(qs,o);let g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return qu.subVectors(r,s),o=(f-h)/(f-h+(p-_)),t.copy(s).addScaledVector(qu,o);let m=1/(g+d+u);return a=d*m,o=u*m,t.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),$a.subVectors(this.max,Vr),Ys.subVectors(e.a,Vr),Ks.subVectors(e.b,Vr),Zs.subVectors(e.c,Vr),Yi.subVectors(Ks,Ys),Ki.subVectors(Zs,Ks),us.subVectors(Ys,Zs);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-us.z,us.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,us.z,0,-us.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-us.y,us.x,0];return!bc(t,Ys,Ks,Zs,$a)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,Ys,Ks,Zs,$a))?!1:(ja.crossVectors(Yi,Ki),t=[ja.x,ja.y,ja.z],bc(t,Ys,Ks,Zs,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],qn=new ie,Ja=new Un,Ys=new ie,Ks=new ie,Zs=new ie,Yi=new ie,Ki=new ie,us=new ie,Vr=new ie,$a=new ie,ja=new ie,fs=new ie;function bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new ie,Qa=new nt,am=0,pt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var sa=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},om=new Un,Hr=new ie,Sc=new ie,An=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):om.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Sc)),this.expandByPoint(Hr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lm=0,kn=new Qe,wc=new It,Js=new ie,Dn=new Un,Gr=new Un,en=new ie,Pt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Dn.min,Gr.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Gr.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Gr.min),Dn.expandByPoint(Gr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),en.add(Js)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new ie,l[y]=new ie;let c=new ie,h=new ie,f=new ie,u=new nt,p=new nt,_=new nt,d=new ie,g=new ie;function m(y,b,B){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,B),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,B),h.sub(c),f.sub(c),p.sub(u),_.sub(u);let X=1/(p.x*_.y-_.x*p.y);isFinite(X)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(X),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(X),o[y].add(d),o[b].add(d),o[B].add(d),l[y].add(g),l[b].add(g),l[B].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let y=0,b=I.length;y<b;++y){let B=I[y],X=B.start,F=B.count;for(let V=X,R=X+F;V<R;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let D=new ie,v=new ie,w=new ie,E=new ie;function P(y){w.fromBufferAttribute(s,y),E.copy(w);let b=o[y];D.copy(b),D.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(E,b);let X=v.dot(l[y])<0?-1:1;a.setXYZW(y,D.x,D.y,D.z,X)}for(let y=0,b=I.length;y<b;++y){let B=I[y],X=B.start,F=B.count;for(let V=X,R=X+F;V<R;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,l=new ie,c=new ie,h=new ie,f=new ie;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),d=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let d=0,g=l.length;d<g;d++){o.isInterleavedBufferAttribute?p=l[d]*o.data.stride+o.offset:p=l[d]*h;for(let m=0;m<h;m++)u[_++]=c[p++]}return new pt(u,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},pn=new ie,$i=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tc=new ie,cm=new ie,hm=new it,Yn=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,ln=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=wr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Wr=new ie,js=new ie,Qs=new ie,er=new nt,Xr=new nt,rd=new Qe,eo=new ie,qr=new ie,to=new ie,Yu=new nt,Ac=new nt,Ku=new nt,aa=class extends It{constructor(e=new dr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vs(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new $i(n,3,0,!1)),$s.setAttribute("uv",new $i(n,2,3,!1))}this.geometry=$s,this.material=e,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),rd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;no(eo.set(-.5,-.5,0),Qs,a,js,s,r),no(qr.set(.5,-.5,0),Qs,a,js,s,r),no(to.set(.5,.5,0),Qs,a,js,s,r),Yu.set(0,0),Ac.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(eo,qr,to,!1,Wr);if(o===null&&(no(qr.set(-.5,.5,0),Qs,a,js,s,r),Ac.set(0,1),o=e.ray.intersectTriangle(eo,to,qr,!1,Wr),o===null))return;let l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:Ri.getInterpolation(Wr,eo,qr,to,Yu,Ac,Ku,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*er.x-s*er.y,Xr.y=s*er.x+r*er.y):Xr.copy(er),i.copy(e),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(rd)}var Ai=new ie,Ec=new ie,io=new ie,so=new ie,Ms=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),h=Math.abs(1-a*a),f,u,p,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let d=1/h;f*=d,u*=d,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ec).addScaledVector(io,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,_=t.x-a.x,d=t.y-a.y,g=t.z-a.z,m=n.x-a.x,I=n.y-a.y,D=n.z-a.z,v=Math.abs(l),w=Math.abs(c),E=Math.abs(h),P,y,b,B,X,F,V,R,G,ee,H,Z;if(v>=w&&v>=E?(b=l,F=f,G=_,Z=m,l>=0?(P=c,y=h,B=u,X=p,V=d,R=g,ee=I,H=D):(P=h,y=c,B=p,X=u,V=g,R=d,ee=D,H=I)):w>=E?(b=c,F=u,G=d,Z=I,c>=0?(P=h,y=l,B=p,X=f,V=g,R=_,ee=D,H=m):(P=l,y=h,B=f,X=p,V=_,R=g,ee=m,H=D)):(b=h,F=p,G=g,Z=D,h>=0?(P=l,y=c,B=f,X=u,V=_,R=d,ee=m,H=I):(P=c,y=l,B=u,X=f,V=d,R=_,ee=I,H=m)),b===0)return null;let J=P/b,W=y/b,se=1/b,te=B-J*F,N=X-W*F,Q=V-J*G,A=R-W*G,O=ee-J*Z,S=H-W*Z,C=O*A-S*Q,U=te*S-N*O,z=Q*N-A*te;if(s){if(C<0||U<0||z<0)return null}else if((C<0||U<0||z<0)&&(C>0||U>0||z>0))return null;let $=C+U+z;if($===0)return null;let le=se*(C*F+U*G+z*Z);return($>0?le<0:le>0)?null:this.at(le/$,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new Qe,ds=new Ms,ro=new An,Ju=new ie,ao=new ie,oo=new ie,lo=new ie,Rc=new ie,co=new ie,$u=new ie,ho=new ie,ut=class extends It{constructor(e=new Pt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Rc.fromBufferAttribute(f,e),a?co.addScaledVector(Rc,h):co.addScaledVector(Rc.sub(t),h))}t.add(co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ro.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ro,Ju)===null||ds.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,d=u.length;_<d;_++){let g=u[_],m=a[g.materialIndex],I=Math.max(g.start,p.start),D=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=I,w=D;v<w;v+=3){let E=o.getX(v),P=o.getX(v+1),y=o.getX(v+2);s=uo(this,m,e,n,c,h,f,E,P,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),d=Math.min(o.count,p.start+p.count);for(let g=_,m=d;g<m;g+=3){let I=o.getX(g),D=o.getX(g+1),v=o.getX(g+2);s=uo(this,a,e,n,c,h,f,I,D,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,d=u.length;_<d;_++){let g=u[_],m=a[g.materialIndex],I=Math.max(g.start,p.start),D=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=I,w=D;v<w;v+=3){let E=v,P=v+1,y=v+2;s=uo(this,m,e,n,c,h,f,E,P,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),d=Math.min(l.count,p.start+p.count);for(let g=_,m=d;g<m;g+=3){let I=g,D=g+1,v=g+2;s=uo(this,a,e,n,c,h,f,I,D,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fm(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ao),i.getVertexPosition(l,oo),i.getVertexPosition(c,lo);let h=fm(i,e,t,n,ao,oo,lo,$u);if(h){let f=new ie;Ri.getBarycoord($u,ao,oo,lo,f),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,f,new nt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,f,new nt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,f,new ie),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new ie,materialIndex:0};Ri.getNormal(ao,oo,lo,u.normal),h.face=u,h.barycoord=f}return h}var Yr=new St,ju=new St,Qu=new St,dm=new St,ef=new Qe,fo=new ie,Cc=new An,tf=new Qe,Ic=new Ms,bs=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(s),e.ray.intersectsSphere(Cc)!==!1&&(tf.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,e),Qu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Yr.copy(t),t.set(0,0,0,0)):(Yr.set(...t,1),t.set(0,0,0)),Yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qu.getComponent(r);if(a!==0){let o=ju.getComponent(r);ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dm.copy(Yr).applyMatrix4(ef),a)}}return t.isVector4&&(t.w=Yr.w),t.applyMatrix4(this.bindMatrixInverse)}},ji=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new Qe,pm=new Qe,Ss=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pm;nf.multiplyMatrices(o,t[r]),nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,Fn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new ji),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ii=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Qe,sf=new Qe,po=[],rf=new Un,mm=new Qe,Kr=new ut,Zr=new An,ws=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),rf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Zr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),sf.multiplyMatrices(n,tr),Kr.matrixWorld=sf,Kr.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,il,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new An,gm=new nt(.5,.5),mo=new ie,mr=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],d=r[9],g=r[10],m=r[11],I=r[12],D=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,m-_,w-I).normalize(),s[1].setComponents(c+a,p+h,m+_,w+I).normalize(),s[2].setComponents(c+o,p+f,m+d,w+D).normalize(),s[3].setComponents(c-o,p-f,m-d,w-D).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,p-u,m-g,w-v).normalize();else if(s[4].setComponents(c-l,p-u,m-g,w-v).normalize(),t===Zn)s[5].setComponents(c+l,p+u,m+g,w+v).normalize();else if(t===lr)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=gm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gr=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new ie,Oo=new ie,af=new Qe,Jr=new Ms,go=new An,Lc=new ie,of=new ie,Ts=class extends It{constructor(e=new Pt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uo.fromBufferAttribute(t,s-1),Oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(Oo);e.setAttribute("lineDistance",new Dt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;af.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let d=p,g=_-1;d<g;d+=c){let m=h.getX(d),I=h.getX(d+1),D=xo(this,e,Jr,l,m,I,d);D&&t.push(D)}if(this.isLineLoop){let d=h.getX(_-1),g=h.getX(p),m=xo(this,e,Jr,l,d,g,_-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let d=p,g=_-1;d<g;d+=c){let m=xo(this,e,Jr,l,d,d+1,d);m&&t.push(m)}if(this.isLineLoop){let d=xo(this,e,Jr,l,_-1,p,_-1);d&&t.push(d)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Oo.fromBufferAttribute(o,r),t.distanceSqToSegment(Uo,Oo,Lc,of)>n)return;Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var lf=new ie,cf=new ie,oa=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lf.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lf.distanceTo(cf);e.setAttribute("lineDistance",new Dt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},la=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new Qe,zc=new Ms,_o=new An,yo=new ie,ca=class extends It{constructor(e=new Pt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;hf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,d=p;_<d;_++){let g=c.getX(_);yo.fromBufferAttribute(f,g),uf(yo,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=u,d=p;_<d;_++)yo.fromBufferAttribute(f,_),uf(yo,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uf(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let l=new ie;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Jt{constructor(e=[],t=is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Jt{constructor(e,t,n=ei,s,r,a,o=Vt,l=Vt,c,h=hi,f=1){if(h!==hi&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fo=class extends Qi{constructor(e,t=ei,n=is,s,r,a=Vt,o=Vt,l,c=hi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$n=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function _(d,g,m,I,D,v,w,E,P,y,b){let B=v/P,X=w/y,F=v/2,V=w/2,R=E/2,G=P+1,ee=y+1,H=0,Z=0,J=new ie;for(let W=0;W<ee;W++){let se=W*X-V;for(let te=0;te<G;te++){let N=te*B-F;J[d]=N*I,J[g]=se*D,J[m]=R,c.push(J.x,J.y,J.z),J[d]=0,J[g]=0,J[m]=E>0?1:-1,h.push(J.x,J.y,J.z),f.push(te/P),f.push(1-W/y),H+=1}}for(let W=0;W<y;W++)for(let se=0;se<P;se++){let te=u+se+G*W,N=u+se+G*(W+1),Q=u+(se+1)+G*(W+1),A=u+(se+1)+G*W;l.push(te,N,A),l.push(N,Q,A),Z+=6}o.addGroup(p,Z,b),p+=Z,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fa=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new ie,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yr=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,d=[],g=n/2,m=0;I(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(p,2));function I(){let v=new ie,w=new ie,E=0,P=(t-e)/n;for(let y=0;y<=r;y++){let b=[],B=y/r,X=B*(t-e)+e;for(let F=0;F<=s;F++){let V=F/s,R=V*l+o,G=Math.sin(R),ee=Math.cos(R);w.x=X*G,w.y=-B*n+g,w.z=X*ee,f.push(w.x,w.y,w.z),v.set(G,P,ee).normalize(),u.push(v.x,v.y,v.z),p.push(V,1-B),b.push(_++)}d.push(b)}for(let y=0;y<s;y++)for(let b=0;b<r;b++){let B=d[b][y],X=d[b+1][y],F=d[b+1][y+1],V=d[b][y+1];(e>0||b!==0)&&(h.push(B,X,V),E+=3),(t>0||b!==r-1)&&(h.push(X,F,V),E+=3)}c.addGroup(m,E,0),m+=E}function D(v){let w=_,E=new nt,P=new ie,y=0,b=v===!0?e:t,B=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*B,0),u.push(0,B,0),p.push(.5,.5),_++;let X=_;for(let F=0;F<=s;F++){let R=F/s*l+o,G=Math.cos(R),ee=Math.sin(R);P.x=b*ee,P.y=g*B,P.z=b*G,f.push(P.x,P.y,P.z),u.push(0,B,0),E.x=G*.5+.5,E.y=ee*.5*B+.5,p.push(E.x,E.y),_++}for(let F=0;F<s;F++){let V=w+F,R=X+F;v===!0?h.push(R,R+1,V):h.push(R+1,R,V),y+=3}c.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class i extends yr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var As=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,p=[],_=[],d=[],g=[];for(let m=0;m<h;m++){let I=m*u-a;for(let D=0;D<c;D++){let v=D*f-r;_.push(v,-I,0),d.push(0,0,1),g.push(D/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let I=0;I<o;I++){let D=I+c*m,v=I+c*(m+1),w=I+1+c*(m+1),E=I+1+c*m;p.push(D,v,E),p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pa=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new ie,u=new ie,p=[],_=[],d=[],g=[];for(let m=0;m<=n;m++){let I=[],D=m/n,v=a+D*o,w=e*Math.cos(v),E=Math.sqrt(e*e-w*w),P=0;m===0&&a===0?P=.5/t:m===n&&l===Math.PI&&(P=-.5/t);for(let y=0;y<=t;y++){let b=y/t,B=s+b*r;f.x=-E*Math.cos(B),f.y=w,f.z=E*Math.sin(B),_.push(f.x,f.y,f.z),u.copy(f).normalize(),d.push(u.x,u.y,u.z),g.push(b+P,1-D),I.push(c++)}h.push(I)}for(let m=0;m<n;m++)for(let I=0;I<t;I++){let D=h[m][I+1],v=h[m][I],w=h[m+1][I],E=h[m+1][I+1];(m!==0||a>0)&&p.push(D,v,E),(m!==n-1||l<Math.PI)&&p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ff(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ad={clone:Ns,merge:cn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Es=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Mm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,l=2*n-t;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),d=_*_,g=d*_,m=-u*g+2*u*d-u*_,I=(1+u)*g+(-1.5-2*u)*d+(-.5+u)*_+1,D=(-1-p)*g+(1.5+p)*d+.5*_,v=p*g-p*d;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+I*a[c+w]+D*a[l+w]+v*a[f+w];return r}},Ho=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Go=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),d=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*d+a[l+g]*_;return r}let u=o*2,p=e-1;for(let _=0;_!==o;++_){let d=a[c+_],g=a[l+_],m=p*u+_*2,I=f[m],D=f[m+1],v=e*u+_*2,w=h[v],E=h[v+1],P=Sm(n,t,I,w,s);r[_]=od(P,d,D,E,g)}return r}};function od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=od(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let _=0;_!==n;++_){let d=t[f+_];if(d!==t[u+_]||d!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=xs;var Li=class extends Cn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=gs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="color";var Pi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="number";var Xo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ni=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Cn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="vector";var ga=class{constructor(e="",t=-1,n=[],s=Wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vm(l);l=df(l,1,h),c=df(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Pi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return ma;case"quaternion":return Ni;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wm(i.type);if(i.times===void 0){let n=[],s=[];Mm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),wo(i.settings)&&(t.settings={inTangents:Ji(i.settings.inTangents,Float32Array),outTangents:Ji(i.settings.outTangents,Float32Array)}),t}var li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new qo,pi=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},kc=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,_=p!==0,d=0,g=new ReadableStream({start(m){I();function I(){f.read().then(({done:D,value:v})=>{if(D)m.close();else{d+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:d,total:p});for(let E=0,P=h.length;E<P;E++){let y=h[E];y.onProgress&&y.onProgress(w)}m.enqueue(v),I()}},D=>{m.error(D)})}}});return new Response(g)}else throw new kc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{li.add(`file:${e}`,c);let h=Ei[e];delete Ei[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,Yo=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=nr.get(a);f===void 0&&(f=[],nr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=cr("img");function l(){h(),t&&t(this);let f=nr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),li.remove(`image:${e}`);let u=nr.get(this)||[];for(let p=0;p<u.length;p++){let _=u[p];_.onError&&_.onError(f)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Rs=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new Yo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pc=new Qe,gf=new ie,xf=new ie,br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new ie,Mo=new Bt,oi=new ie,xa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vo,Mo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new ie,_f=new nt,yf=new nt,Zt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,_f,yf),t.subVectors(yf,_f)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends br{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_a=class extends Mr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hc=class extends br{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Ui=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ts=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=class extends br{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nc=new WeakMap,ya=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Nc.has(a)===!0?(s&&s(Nc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Nc.set(l,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=-90,sr=1,Ko=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new Zt(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=d,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Zo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Am=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Em="[^"+gh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Pm=new RegExp("^"+Rm+Cm+Im+Lm+"$"),Nm=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Wc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Xc=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _h(i,e,t,n){let s=Dm(n);switch(t){case lh:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case Ea:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Pl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case In:case sh:return{byteLength:1,components:1};case Ar:case rh:case ti:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case ei:case el:case On:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Id(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Om(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],d=f[p];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++u,f[u]=d)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let d=f[p];i.bufferSubData(c,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Fm=`#ifdef USE_ALPHAHASH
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
}`,at={alphahash_fragment:Fm,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:Km,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:M0,fog_fragment:b0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:E0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:P0,lights_phong_pars_fragment:N0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:O0,lights_fragment_maps:F0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:vg,shadowmap_vertex:Mg,shadowmask_pars_fragment:bg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Eg,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:Pg,uv_pars_fragment:Ng,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Og,background_vert:Fg,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Hg,depth_vert:Gg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Kg,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:ox,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ie},probesMax:{value:new ie},probesResolution:{value:new ie}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},_i={basic:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:cn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:cn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:cn([Oe.points,Oe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:cn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:cn([Oe.common,Oe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:cn([Oe.sprite,Oe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:cn([Oe.common,Oe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:cn([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_i.physical={uniforms:cn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var zl={r:0,b:0,g:0},xx=new Qe,Ld=new it;Ld.set(-1,0,0,0,1,0,0,0,1);function _x(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(I){let D=I.isScene===!0?I.background:null;if(D&&D.isTexture){let v=I.backgroundBlurriness>0;D=e.get(D,v)}return D}function _(I){let D=!1,v=p(I);v===null?g(a,o):v&&v.isColor&&(g(v,1),D=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(I,D){let v=p(D);v&&(v.isCubeTexture||v.mapping===ba)?(c===void 0&&(c=new ut(new $n(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ns(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(D.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==yt,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ut(new As(2,2),new xn({name:"BackgroundMaterial",uniforms:Ns(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function g(I,D){I.getRGB(zl,mh(i)),t.buffers.color.setClear(zl.r,zl.g,zl.b,D,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,D=1){a.set(I),o=D,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,g(a,o)},render:_,addToRenderList:d,dispose:m}}function yx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(X,F,V,R,G){let ee=!1,H=f(X,R,V,F);r!==H&&(r=H,c(r.object)),ee=p(X,R,V,G),ee&&_(X,R,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,v(X,F,V,R),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function f(X,F,V,R){let G=R.wireframe===!0,ee=n[F.id];ee===void 0&&(ee={},n[F.id]=ee);let H=X.isInstancedMesh===!0?X.id:0,Z=ee[H];Z===void 0&&(Z={},ee[H]=Z);let J=Z[V.id];J===void 0&&(J={},Z[V.id]=J);let W=J[G];return W===void 0&&(W=u(l()),J[G]=W),W}function u(X){let F=[],V=[],R=[];for(let G=0;G<t;G++)F[G]=0,V[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:R,object:X,attributes:{},index:null}}function p(X,F,V,R){let G=r.attributes,ee=F.attributes,H=0,Z=V.getAttributes();for(let J in Z)if(Z[J].location>=0){let se=G[J],te=ee[J];if(te===void 0&&(J==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),J==="instanceColor"&&X.instanceColor&&(te=X.instanceColor)),se===void 0||se.attribute!==te||te&&se.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function _(X,F,V,R){let G={},ee=F.attributes,H=0,Z=V.getAttributes();for(let J in Z)if(Z[J].location>=0){let se=ee[J];se===void 0&&(J==="instanceMatrix"&&X.instanceMatrix&&(se=X.instanceMatrix),J==="instanceColor"&&X.instanceColor&&(se=X.instanceColor));let te={};te.attribute=se,se&&se.data&&(te.data=se.data),G[J]=te,H++}r.attributes=G,r.attributesNum=H,r.index=R}function d(){let X=r.newAttributes;for(let F=0,V=X.length;F<V;F++)X[F]=0}function g(X){m(X,0)}function m(X,F){let V=r.newAttributes,R=r.enabledAttributes,G=r.attributeDivisors;V[X]=1,R[X]===0&&(i.enableVertexAttribArray(X),R[X]=1),G[X]!==F&&(i.vertexAttribDivisor(X,F),G[X]=F)}function I(){let X=r.newAttributes,F=r.enabledAttributes;for(let V=0,R=F.length;V<R;V++)F[V]!==X[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function D(X,F,V,R,G,ee,H){H===!0?i.vertexAttribIPointer(X,F,V,G,ee):i.vertexAttribPointer(X,F,V,R,G,ee)}function v(X,F,V,R){d();let G=R.attributes,ee=V.getAttributes(),H=F.defaultAttributeValues;for(let Z in ee){let J=ee[Z];if(J.location>=0){let W=G[Z];if(W===void 0&&(Z==="instanceMatrix"&&X.instanceMatrix&&(W=X.instanceMatrix),Z==="instanceColor"&&X.instanceColor&&(W=X.instanceColor)),W!==void 0){let se=W.normalized,te=W.itemSize,N=e.get(W);if(N===void 0)continue;let Q=N.buffer,A=N.type,O=N.bytesPerElement,S=A===i.INT||A===i.UNSIGNED_INT||W.gpuType===el;if(W.isInterleavedBufferAttribute){let C=W.data,U=C.stride,z=W.offset;if(C.isInstancedInterleavedBuffer){for(let $=0;$<J.locationSize;$++)m(J.location+$,C.meshPerAttribute);X.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let $=0;$<J.locationSize;$++)g(J.location+$);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let $=0;$<J.locationSize;$++)D(J.location+$,te/J.locationSize,A,se,U*O,(z+te/J.locationSize*$)*O,S)}else{if(W.isInstancedBufferAttribute){for(let C=0;C<J.locationSize;C++)m(J.location+C,W.meshPerAttribute);X.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let C=0;C<J.locationSize;C++)g(J.location+C);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let C=0;C<J.locationSize;C++)D(J.location+C,te/J.locationSize,A,se,te*O,te/J.locationSize*C*O,S)}}else if(H!==void 0){let se=H[Z];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(J.location,se);break;case 3:i.vertexAttrib3fv(J.location,se);break;case 4:i.vertexAttrib4fv(J.location,se);break;default:i.vertexAttrib1fv(J.location,se)}}}}I()}function w(){b();for(let X in n){let F=n[X];for(let V in F){let R=F[V];for(let G in R){let ee=R[G];for(let H in ee)h(ee[H].object),delete ee[H];delete R[G]}}delete n[X]}}function E(X){if(n[X.id]===void 0)return;let F=n[X.id];for(let V in F){let R=F[V];for(let G in R){let ee=R[G];for(let H in ee)h(ee[H].object),delete ee[H];delete R[G]}}delete n[X.id]}function P(X){for(let F in n){let V=n[F];for(let R in V){let G=V[R];if(G[X.id]===void 0)continue;let ee=G[X.id];for(let H in ee)h(ee[H].object),delete ee[H];delete G[X.id]}}}function y(X){for(let F in n){let V=n[F],R=X.isInstancedMesh===!0?X.id:0,G=V[R];if(G!==void 0){for(let ee in G){let H=G[ee];for(let Z in H)h(H[Z].object),delete H[Z];delete G[ee]}delete V[R],Object.keys(V).length===0&&delete n[F]}}}function b(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:P,initAttributes:d,enableAttribute:g,disableUnusedAttributes:I}}function vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let y=P===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==In&&P!==On&&!y&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:d,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:v,maxSamples:w,samples:E}}function bx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,d=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let I=r?0:n,D=I*4,v=m.clippingState||null;l.value=v,v=h(_,u,D,p);for(let w=0;w!==D;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,_){let d=f!==null?f.length:0,g=null;if(d!==0){if(g=l.value,_!==!0||g===null){let m=p+d*4,I=u.matrixWorldInverse;o.getNormalMatrix(I),(g===null||g.length<m)&&(g=new Float32Array(m));for(let D=0,v=p;D!==d;++D,v+=4)a.copy(f[D]).applyMatrix4(I,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,g}}var Ir=4,Sx=6,wx=20,Tx=256,La=new ts,cd=new je,yh=null,vh=0,Mh=0,bh=!1,Ax=new ie,Ds=new ie,Pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ax}=r;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,vh,Mh),this._renderer.xr.enabled=bh,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:ti,format:Fn,colorSpace:gn,depthBuffer:!1},s=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ex(r)),this._blurMaterial=Cx(r,e,t),this._ggxMaterial=Rx(r,e,t)}return s}_compileMaterial(e){let t=new ut(new Pt,e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,s,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(cd),f.toneMapping=jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new $n,new En({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,g=d.material,m=!1,I=e.background;I?I.isColor&&(g.color.copy(I),e.background=null,m=!0):(g.color.copy(cd),m=!0);for(let D=0;D<6;D++){let v=D%3;v===0?(l.up.set(0,c[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[D],r.y,r.z)):v===1?(l.up.set(0,0,c[D]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[D],r.z)):(l.up.set(0,c[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[D]));let w=this._cubeSize;Cr(s,v*w,D>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(d,l),f.render(e,l)}f.toneMapping=p,f.autoClear=u,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Cr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,p=f*u,{_lodMax:_}=this,d=this._sizeLods[n],g=3*d*(n>_-Ir?n-_+Ir:0),m=4*(this._cubeSize-d);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,Cr(r,g,m,3*d,2*d),s.setRenderTarget(r),s.render(o,La),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,Cr(e,g,m,3*d,2*d),s.setRenderTarget(e),s.render(o,La)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Ir?s-this._lodMax+Ir:0),u=4*(this._cubeSize-h);Cr(t,f,u,3*h,2*h),a.setRenderTarget(t),a.render(l,La)}};function Ex(i){let e=[],t=[],n=i,s=i-Ir+1+Sx;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,_=new Float32Array(p*u*f),d=new Float32Array(p*u*f);for(let m=0;m<f;m++){let I=m%3*2/3-1,D=m>2?0:-1,v=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];_.set(v,p*u*m);for(let w=0;w<u;w++){let E=h[w*2]*2-1,P=h[w*2+1]*2-1;m===0?Ds.set(1,P,E):m===1?Ds.set(-E,1,-P):m===2?Ds.set(-E,P,1):m===3?Ds.set(-1,P,-E):m===4?Ds.set(-E,-1,P):Ds.set(E,P,-1),Ds.toArray(d,(m*u+w)*p)}}let g=new Pt;g.setAttribute("position",new pt(_,p)),g.setAttribute("outputDirection",new pt(d,p)),t.push(new ut(g,null)),n>Ir&&n--}return{lodMeshes:t,sizeLods:e}}function hd(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rx(i,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
	`}var Vl=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:gi});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ht),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===$o||p===jo)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let d=new Vl(_.height);return d.fromEquirectangularTexture(i,u),e.set(u,d),u.addEventListener("dispose",c),o(d.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,_=p===$o||p===jo,d=p===is||p===Ls;if(_||d){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Pr(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let I=u.image;return _&&I&&I.height>0||d&&I&&l(I)?(n===null&&(n=new Pr(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===$o?u.mapping=is:p===jo&&(u.mapping=Ls),u}function l(u){let p=0,_=6;for(let d=0;d<_;d++)u[d]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,_=f.attributes.position,d=0;if(_===void 0)return;if(p!==null){let I=p.array;d=p.version;for(let D=0,v=I.length;D<v;D+=3){let w=I[D+0],E=I[D+1],P=I[D+2];u.push(w,E,E,P,P,w)}}else{let I=_.array;d=_.version;for(let D=0,v=I.length/3-1;D<v;D+=3){let w=D+0,E=D+1,P=D+2;u.push(w,E,E,P,P,w)}}let g=new(_.count>=65535?ra:sa)(u,1);g.version=d;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Nx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let d=0;for(let g=0;g<p;g++)d+=u[g];t.update(d,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],D=0;p===!0&&(D=1),_===!0&&(D=2),d===!0&&(D=3);let v=o.attributes.position.count*D,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*w*4*f),P=new ta(E,v,w,f);P.type=On,P.needsUpdate=!0;let y=D*4;for(let B=0;B<f;B++){let X=g[B],F=m[B],V=I[B],R=v*w*4*B;for(let G=0;G<X.count;G++){let ee=G*y;p===!0&&(s.fromBufferAttribute(X,G),E[R+ee+0]=s.x,E[R+ee+1]=s.y,E[R+ee+2]=s.z,E[R+ee+3]=0),_===!0&&(s.fromBufferAttribute(F,G),E[R+ee+4]=s.x,E[R+ee+5]=s.y,E[R+ee+6]=s.z,E[R+ee+7]=0),d===!0&&(s.fromBufferAttribute(V,G),E[R+ee+8]=s.x,E[R+ee+9]=s.y,E[R+ee+10]=s.z,E[R+ee+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new nt(v,w)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<c.length;d++)p+=c[d];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ox(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Fx={[$c]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Bx(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Pt;c.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let h=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ut(c,h),u=new ts(-1,1,1,-1,0,1),p=null,_=null,d=!1,g,m=null,I=[],D=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let E=0;E<I.length;E++){let P=I[E];P.setSize&&P.setSize(v,w)}},this.setEffects=function(v){I=v,D=I.length>0&&I[0].isRenderPass===!0;let w=a.width,E=a.height;I.length>0&&o===null&&(o=new Tn(w,E,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(w,E,{type:ti,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<I.length;P++){let y=I[P];y.setSize&&y.setSize(w,E)}},this.begin=function(v,w){if(d||v.toneMapping===jn&&I.length===0)return!1;if(m=w,w!==null){let E=w.width,P=w.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return D===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=jn,!0},this.hasRenderPass=function(){return D},this.end=function(v,w){v.toneMapping=g,d=!0;let E=a,P=o;for(let y=0;y<I.length;y++){let b=I[y];b.enabled!==!1&&(b.render(v,P,E,w),b.needsSwap!==!1&&(E=P,P=P===o?l:o))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,h.defines={},ot.getTransfer(p)===yt&&(h.defines.SRGB_TRANSFER="");let y=Fx[_];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(m),v.render(f,u),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Pd=new Jt,Th=new Qi(1,1),Nd=new ta,Dd=new Do,Ud=new ha,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),jt(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),jt(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),jt(t,n)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=t.isReversedDepthBuffer()?Bl:Fl,r=Th):r=Pd,t.setTexture2D(e||r,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dd,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ud,s)}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function s_(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Vx;case 35666:return Hx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function o_(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function l_(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function c_(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h_(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u_(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f_(i,e){i.uniform1iv(this.addr,e)}function d_(i,e){i.uniform2iv(this.addr,e)}function p_(i,e){i.uniform3iv(this.addr,e)}function m_(i,e){i.uniform4iv(this.addr,e)}function g_(i,e){i.uniform1uiv(this.addr,e)}function x_(i,e){i.uniform2uiv(this.addr,e)}function __(i,e){i.uniform3uiv(this.addr,e)}function y_(i,e){i.uniform4uiv(this.addr,e)}function v_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Th:a=Pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dd,r[a])}function b_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ud,r[a])}function S_(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nd,r[a])}function w_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w_(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_d(t,c===void 0?new Ah(o,i,e):new Eh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Rh(o),_d(t,f)),t=f}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);T_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A_=37297,E_=0;function R_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vd=new it;function C_(i){ot._getMatrix(vd,ot.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R_(i.getShaderSource(e),o)}else return r}function I_(i,e){let t=C_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var L_={[$c]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[Ma]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function P_(i,e){let t=L_[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new ie;function N_(){ot.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}var H_={[Cs]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function G_(i){return H_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[is]:"ENVMAP_TYPE_CUBE",[Ls]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function X_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":W_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var q_={[Ls]:"ENVMAP_MODE_REFRACTION"};function Y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function J_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G_(t),c=X_(t),h=Y_(t),f=Z_(t),u=J_(t),p=D_(t),_=U_(r),d=s.createProgram(),g,m,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Na).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(g=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?at.tonemapping_pars_fragment:"",t.toneMapping!==jn?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Ch(a),a=bd(a,t),a=Sd(a,t),o=Ch(o),o=bd(o,t),o=Sd(o,t),a=wd(a),o=wd(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let D=I+g+a,v=I+m+o,w=yd(s,s.VERTEX_SHADER,D),E=yd(s,s.FRAGMENT_SHADER,v);s.attachShader(d,w),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function P(X){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",V=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(E)||"",G=F.trim(),ee=V.trim(),H=R.trim(),Z=!0,J=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,w,E);else{let W=Md(s,w,"vertex"),se=Md(s,E,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+G+`
`+W+`
`+se)}else G!==""?$e("WebGLProgram: Program Info Log:",G):(ee===""||H==="")&&(J=!1);J&&(X.diagnostics={runnable:Z,programLog:G,vertexShader:{log:ee,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(w),s.deleteShader(E),y=new Lr(s,d),b=O_(s,d)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,A_)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=E,this}var j_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function Q_(i){return i===rs||i===Ea||i===Ra}function ey(i,e,t,n,s,r){let a=new na,o=new Ih,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,b,B,X,F,V){let R=X.fog,G=F.geometry,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?X.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Z=e.get(y.envMap||ee,H),J=Z&&Z.mapping===ba?Z.image.height:null,W=p[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=se!==void 0?se.length:0,N=0;G.morphAttributes.position!==void 0&&(N=1),G.morphAttributes.normal!==void 0&&(N=2),G.morphAttributes.color!==void 0&&(N=3);let Q,A,O,S;if(W){let Tt=_i[W];Q=Tt.vertexShader,A=Tt.fragmentShader}else{Q=y.vertexShader,A=y.fragmentShader;let Tt=o.getVertexShaderStage(y),gt=o.getFragmentShaderStage(y);o.update(y,Tt,gt),O=Tt.id,S=gt.id}let C=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),z=F.isInstancedMesh===!0,$=F.isBatchedMesh===!0,le=!!y.map,oe=!!y.matcap,ce=!!Z,me=!!y.aoMap,ge=!!y.lightMap,K=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,ve=!!y.displacementMap,Se=!!y.emissiveMap,he=!!y.metalnessMap,Re=!!y.roughnessMap,k=y.anisotropy>0,be=y.clearcoat>0,we=y.dispersion>0,L=y.retroreflectivity>0,x=y.iridescence>0,Y=y.sheen>0,T=y.transmission>0,q=k&&!!y.anisotropyMap,xe=be&&!!y.clearcoatMap,de=be&&!!y.clearcoatNormalMap,re=be&&!!y.clearcoatRoughnessMap,ae=x&&!!y.iridescenceMap,ye=x&&!!y.iridescenceThicknessMap,Ae=Y&&!!y.sheenColorMap,Te=Y&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,De=!!y.specularColorMap,Fe=!!y.specularIntensityMap,Xe=T&&!!y.transmissionMap,j=T&&!!y.thicknessMap,Le=!!y.gradientMap,Me=!!y.alphaMap,Ne=y.alphaTest>0,Be=!!y.alphaHash,Ee=!!y.extensions,Ze=jn;y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let qe={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:A,defines:y.defines,customVertexShaderID:O,customFragmentShaderID:S,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:$,batchingColor:$&&F._colorsTexture!==null,instancing:z,instancingColor:z&&F.instanceColor!==null,instancingMorph:z&&F.morphTexture!==null,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:oe,envMap:ce,envMapMode:ce&&Z.mapping,envMapCubeUVHeight:J,aoMap:me,lightMap:ge,bumpMap:K,normalMap:pe,displacementMap:ve,emissiveMap:Se,normalMapObjectSpace:pe&&y.normalMapType===qf,normalMapTangentSpace:pe&&y.normalMapType===Ia,packedNormalMap:pe&&y.normalMapType===Ia&&Q_(y.normalMap.format),metalnessMap:he,roughnessMap:Re,anisotropy:k,anisotropyMap:q,clearcoat:be,clearcoatMap:xe,clearcoatNormalMap:de,clearcoatRoughnessMap:re,dispersion:we,retroreflection:L,iridescence:x,iridescenceMap:ae,iridescenceThicknessMap:ye,sheen:Y,sheenColorMap:Ae,sheenRoughnessMap:Te,specularMap:Ce,specularColorMap:De,specularIntensityMap:Fe,transmission:T,transmissionMap:Xe,thicknessMap:j,gradientMap:Le,opaque:y.transparent===!1&&y.blending===wr&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Be,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:me&&_(y.aoMap.channel),lightMapUv:ge&&_(y.lightMap.channel),bumpMapUv:K&&_(y.bumpMap.channel),normalMapUv:pe&&_(y.normalMap.channel),displacementMapUv:ve&&_(y.displacementMap.channel),emissiveMapUv:Se&&_(y.emissiveMap.channel),metalnessMapUv:he&&_(y.metalnessMap.channel),roughnessMapUv:Re&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:xe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(y.sheenRoughnessMap.channel),specularMapUv:Ce&&_(y.specularMap.channel),specularColorMapUv:De&&_(y.specularColorMap.channel),specularIntensityMapUv:Fe&&_(y.specularIntensityMap.channel),transmissionMapUv:Xe&&_(y.transmissionMap.channel),thicknessMapUv:j&&_(y.thicknessMap.channel),alphaMapUv:Me&&_(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pe||k),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(le||Me),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:N,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Se&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||$)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function g(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)b.push(B),b.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(m(b,y),I(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function I(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function D(y){let b=p[y.type],B;if(b){let X=_i[b];B=ad.clone(X.uniforms)}else B=y.uniforms;return B}function v(y,b){let B=h.get(b);return B!==void 0?++B.usedTimes:(B=new $_(i,b,y,s),c.push(B),h.set(b,B)),B}function w(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function P(){o.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:D,acquireProgram:v,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:P}}function ty(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,d,g,m){let I=i[e];return I===void 0?(I={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:d,renderOrder:u.renderOrder,z:g,group:m},i[e]=I):(I.id=u.id,I.object=u,I.geometry=p,I.material=_,I.materialVariant=a(u),I.groupOrder=d,I.renderOrder=u.renderOrder,I.z=g,I.group=m),e++,I}function l(u,p,_,d,g,m,I){I.reversedDepth===!0&&(g=-g);let D=o(u,p,_,d,g,m);_.transmission>0?n.push(D):_.transparent===!0?s.push(D):t.push(D)}function c(u,p,_,d,g,m){let I=o(u,p,_,d,g,m);_.transmission>0?n.unshift(I):_.transparent===!0?s.unshift(I):t.unshift(I)}function h(u,p){t.length>1&&t.sort(u||ny),n.length>1&&n.sort(p||Ad),s.length>1&&s.sort(p||Ad)}function f(){for(let u=e,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new je};break;case"SpotLight":t={position:new ie,direction:new ie,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ay=0;function oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ly(i){let e=new sy,t=ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ie);let s=new ie,r=new Qe,a=new Qe;function o(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,_=0,d=0,g=0,m=0,I=0,D=0,v=0,w=0,E=0,P=0,y=0,b=0,B=0;c.sort(oy);for(let F=0,V=c.length;F<V;F++){let R=c[F],G=R.color,ee=R.intensity,H=R.distance,Z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===rs?Z=R.shadow.map.texture:Z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=G.r*ee,f+=G.g*ee,u+=G.b*ee;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],ee);B++}else if(R.isSunLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,se=t.get(R);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=se,n.sunShadowMap[_]=Z;let te=W.getViewportCount();for(let N=0;N<te;N++)n.sunShadowMatrix[d+N]=W.getMatrix(N),n.sunShadowCascade[d+N]=W._cascadeData[N];d+=te,_++}n.sun[p]=J,p++}else if(R.isDirectionalLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,se=t.get(R);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=J,g++}else if(R.isSpotLight){let J=e.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(G).multiplyScalar(ee),J.distance=H,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[I]=J;let W=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,W.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[I]=W.matrix,R.castShadow){let se=t.get(R);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.spotShadow[I]=se,n.spotShadowMap[I]=Z,P++}I++}else if(R.isRectAreaLight){let J=e.get(R);J.color.copy(G).multiplyScalar(ee),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[D]=J,D++}else if(R.isPointLight){let J=e.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let W=R.shadow,se=t.get(R);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,se.shadowCameraNear=W.camera.near,se.shadowCameraFar=W.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=R.shadow.matrix,E++}n.point[m]=J,m++}else if(R.isHemisphereLight){let J=e.get(R);J.skyColor.copy(R.color).multiplyScalar(ee),J.groundColor.copy(R.groundColor).multiplyScalar(ee),n.hemi[v]=J,v++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let X=n.hash;(X.sunLength!==p||X.directionalLength!==g||X.pointLength!==m||X.spotLength!==I||X.rectAreaLength!==D||X.hemiLength!==v||X.numSunShadows!==_||X.numDirectionalShadows!==w||X.numPointShadows!==E||X.numSpotShadows!==P||X.numSpotMaps!==y||X.numLightProbes!==B)&&(n.sun.length=p,n.directional.length=g,n.spot.length=I,n.rectArea.length=D,n.point.length=m,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=P,n.spotShadowMap.length=P,n.spotLightMatrix.length=P+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=B,X.sunLength=p,X.directionalLength=g,X.pointLength=m,X.spotLength=I,X.rectAreaLength=D,X.hemiLength=v,X.numSunShadows=_,X.numDirectionalShadows=w,X.numPointShadows=E,X.numSpotShadows=P,X.numSpotMaps=y,X.numLightProbes=B,n.version=ay++)}function l(c,h){let f=0,u=0,p=0,_=0,d=0,g=0,m=h.matrixWorldInverse;for(let I=0,D=c.length;I<D;I++){let v=c[I];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(v.isRectAreaLight){let w=n.rectArea[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Rd(i){let e=new ly(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function cy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rd(i),e.set(s,[o])):r>=a.length?(o=new Rd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hy=`void main() {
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
}`,fy=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],dy=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],Cd=new Qe,Pa=new ie,wh=new ie;function py(i,e,t){let n=new mr,s=new nt,r=new nt,a=new St,o=new zo,l=new ko,c={},h=t.maxTextureSize,f={[mi]:nn,[nn]:mi,[sn]:sn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Pt;_.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new ut(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(E,P,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===bf&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let b=i.getRenderTarget(),B=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=m!==this.type;V&&P.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=E.length;R<G;R++){let ee=E[R],H=ee.shadow;if(H===void 0){$e("WebGLShadowMap:",ee,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sr){if(ee.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Tn(s.x,s.y,{format:rs,type:ti,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),H.map.texture.name=ee.name+".shadowMap",H.map.depthTexture=new Qi(s.x,s.y,On),H.map.depthTexture.name=ee.name+".shadowMapDepth",H.map.depthTexture.format=hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else ee.isPointLight?(H.map=new Vl(s.x),H.map.depthTexture=new Fo(s.x,ei)):(H.map=new Tn(s.x,s.y),H.map.depthTexture=new Qi(s.x,s.y,ei)),H.map.depthTexture.name=ee.name+".shadowMap",H.map.depthTexture.format=hi,this.type===Cs?(H.map.depthTexture.compareFunction=J?Bl:Fl,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ee.isPointLight!==!0&&H.updateMatrices(ee,y);for(let se=0;se<W;se++){let te=H.getCamera(se);if(ee.isPointLight){let N=H.camera,Q=H.matrix,A=ee.distance||N.far;A!==N.far&&(N.far=A,N.updateProjectionMatrix()),Pa.setFromMatrixPosition(ee.matrixWorld),N.position.copy(Pa),wh.copy(N.position),wh.add(fy[se]),N.up.copy(dy[se]),N.lookAt(wh),N.updateMatrixWorld(),Q.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Cd.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cd,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,se),i.clear();else{se===0&&(i.setRenderTarget(H.map),i.clear());let N=H.getViewport(se);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),F.viewport(a)}n=H.getFrustum(se),v(P,y,te,ee,this.type)}H.isPointLightShadow!==!0&&this.type===Sr&&I(H,y),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,B,X)};function I(E,P){let y=e.update(d);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Tn(s.x,s.y,{format:rs,type:ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,y,u,d,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,y,p,d,null)}function D(E,P,y,b){let B=null,X=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(X!==void 0)B=X;else if(B=y.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=B.uuid,V=P.uuid,R=c[F];R===void 0&&(R={},c[F]=R);let G=R[V];G===void 0&&(G=B.clone(),R[V]=G,P.addEventListener("dispose",w)),B=G}if(B.visible=P.visible,B.wireframe=P.wireframe,b===Sr?B.side=P.shadowSide!==null?P.shadowSide:P.side:B.side=P.shadowSide!==null?P.shadowSide:f[P.side],B.alphaMap=P.alphaMap,B.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,B.map=P.map,B.clipShadows=P.clipShadows,B.clippingPlanes=P.clippingPlanes,B.clipIntersection=P.clipIntersection,B.displacementMap=P.displacementMap,B.displacementScale=P.displacementScale,B.displacementBias=P.displacementBias,B.wireframeLinewidth=P.wireframeLinewidth,B.linewidth=P.linewidth,y.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let F=i.properties.get(B);F.light=y}return B}function v(E,P,y,b,B){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Sr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let V=e.update(E),R=E.material;if(Array.isArray(R)){let G=V.groups;for(let ee=0,H=G.length;ee<H;ee++){let Z=G[ee],J=R[Z.materialIndex];if(J&&J.visible){let W=D(E,J,b,B);E.onBeforeShadow(i,E,P,y,V,W,Z),i.renderBufferDirect(y,null,V,W,E,Z),E.onAfterShadow(i,E,P,y,V,W,Z)}}}else if(R.visible){let G=D(E,R,b,B);E.onBeforeShadow(i,E,P,y,V,G,null),i.renderBufferDirect(y,null,V,G,E,null),E.onAfterShadow(i,E,P,y,V,G,null)}}let F=E.children;for(let V=0,R=F.length;V<R;V++)v(F[V],P,y,b,B)}function w(E){E.target.removeEventListener("dispose",w);for(let y in c){let b=c[y],B=E.target.uuid;B in b&&(b[B].dispose(),delete b[B])}}}function my(i,e){function t(){let j=!1,Le=new St,Me=null,Ne=new St(0,0,0,0);return{setMask:function(Be){Me!==Be&&!j&&(i.colorMask(Be,Be,Be,Be),Me=Be)},setLocked:function(Be){j=Be},setClear:function(Be,Ee,Ze,qe,Tt){Tt===!0&&(Be*=qe,Ee*=qe,Ze*=qe),Le.set(Be,Ee,Ze,qe),Ne.equals(Le)===!1&&(i.clearColor(Be,Ee,Ze,qe),Ne.copy(Le))},reset:function(){j=!1,Me=null,Ne.set(-1,0,0,0)}}}function n(){let j=!1,Le=!1,Me=null,Ne=null,Be=null;return{setReversed:function(Ee){if(Le!==Ee){let Ze=e.get("EXT_clip_control");Ee?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Le=Ee;let qe=Be;Be=null,this.setClear(qe)}},getReversed:function(){return Le},setTest:function(Ee){Ee?C(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Ee){Me!==Ee&&!j&&(i.depthMask(Ee),Me=Ee)},setFunc:function(Ee){if(Le&&(Ee=id[Ee]),Ne!==Ee){switch(Ee){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ee}},setLocked:function(Ee){j=Ee},setClear:function(Ee){Be!==Ee&&(Be=Ee,Le&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){j=!1,Me=null,Ne=null,Be=null,Le=!1}}}function s(){let j=!1,Le=null,Me=null,Ne=null,Be=null,Ee=null,Ze=null,qe=null,Tt=null;return{setTest:function(gt){j||(gt?C(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(gt){Le!==gt&&!j&&(i.stencilMask(gt),Le=gt)},setFunc:function(gt,Qt,ri){(Me!==gt||Ne!==Qt||Be!==ri)&&(i.stencilFunc(gt,Qt,ri),Me=gt,Ne=Qt,Be=ri)},setOp:function(gt,Qt,ri){(Ee!==gt||Ze!==Qt||qe!==ri)&&(i.stencilOp(gt,Qt,ri),Ee=gt,Ze=Qt,qe=ri)},setLocked:function(gt){j=gt},setClear:function(gt){Tt!==gt&&(i.clearStencil(gt),Tt=gt)},reset:function(){j=!1,Le=null,Me=null,Ne=null,Be=null,Ee=null,Ze=null,qe=null,Tt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],d=null,g=!1,m=null,I=null,D=null,v=null,w=null,E=null,P=null,y=new je(0,0,0),b=0,B=!1,X=null,F=null,V=null,R=null,G=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=Z>=2);let W=null,se={},te=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),Q=new St().fromArray(te),A=new St().fromArray(N);function O(j,Le,Me,Ne){let Be=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(j,Ee),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<Me;Ze++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Le+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ee}let S={};S[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),S[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),S[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),S[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),C(i.DEPTH_TEST),a.setFunc(ar),K(!1),pe(qc),C(i.CULL_FACE),me(gi);function C(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function U(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function z(j,Le){return u[j]!==Le?(i.bindFramebuffer(j,Le),u[j]=Le,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Le),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function $(j,Le){let Me=_,Ne=!1;if(j){Me=p.get(Le),Me===void 0&&(Me=[],p.set(Le,Me));let Be=j.textures;if(Me.length!==Be.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ze=Be.length;Ee<Ze;Ee++)Me[Ee]=i.COLOR_ATTACHMENT0+Ee;Me.length=Be.length,Ne=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Me)}function le(j){return d!==j?(i.useProgram(j),d=j,!0):!1}let oe={[Is]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};oe[Af]=i.MIN,oe[Ef]=i.MAX;let ce={[Rf]:i.ZERO,[Cf]:i.ONE,[If]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function me(j,Le,Me,Ne,Be,Ee,Ze,qe,Tt,gt){if(j===gi){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&(C(i.BLEND),g=!0),j!==Sf){if(j!==m||gt!==B){if((I!==Is||w!==Is)&&(i.blendEquation(i.FUNC_ADD),I=Is,w=Is),gt)switch(j){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",j);break}else switch(j){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",j);break}D=null,v=null,E=null,P=null,y.set(0,0,0),b=0,m=j,B=gt}return}Be=Be||Le,Ee=Ee||Me,Ze=Ze||Ne,(Le!==I||Be!==w)&&(i.blendEquationSeparate(oe[Le],oe[Be]),I=Le,w=Be),(Me!==D||Ne!==v||Ee!==E||Ze!==P)&&(i.blendFuncSeparate(ce[Me],ce[Ne],ce[Ee],ce[Ze]),D=Me,v=Ne,E=Ee,P=Ze),(qe.equals(y)===!1||Tt!==b)&&(i.blendColor(qe.r,qe.g,qe.b,Tt),y.copy(qe),b=Tt),m=j,B=!1}function ge(j,Le){j.side===sn?U(i.CULL_FACE):C(i.CULL_FACE);let Me=j.side===nn;Le&&(Me=!Me),K(Me),j.blending===wr&&j.transparent===!1?me(gi):me(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ne=j.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Se(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(j){X!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),X=j)}function pe(j){j!==vf?(C(i.CULL_FACE),j!==F&&(j===qc?i.cullFace(i.BACK):j===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),F=j}function ve(j){j!==V&&(H&&i.lineWidth(j),V=j)}function Se(j,Le,Me){j?(C(i.POLYGON_OFFSET_FILL),(R!==Le||G!==Me)&&(R=Le,G=Me,a.getReversed()&&(Le=-Le),i.polygonOffset(Le,Me))):U(i.POLYGON_OFFSET_FILL)}function he(j){j?C(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Re(j){j===void 0&&(j=i.TEXTURE0+ee-1),W!==j&&(i.activeTexture(j),W=j)}function k(j,Le,Me){Me===void 0&&(W===null?Me=i.TEXTURE0+ee-1:Me=W);let Ne=se[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},se[Me]=Ne),(Ne.type!==j||Ne.texture!==Le)&&(W!==Me&&(i.activeTexture(Me),W=Me),i.bindTexture(j,Le||S[j]),Ne.type=j,Ne.texture=Le)}function be(){let j=se[W];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(j){tt("WebGLState:",j)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(j){tt("WebGLState:",j)}}function x(){try{i.texSubImage2D(...arguments)}catch(j){tt("WebGLState:",j)}}function Y(){try{i.texSubImage3D(...arguments)}catch(j){tt("WebGLState:",j)}}function T(){try{i.compressedTexSubImage2D(...arguments)}catch(j){tt("WebGLState:",j)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(j){tt("WebGLState:",j)}}function xe(){try{i.texStorage2D(...arguments)}catch(j){tt("WebGLState:",j)}}function de(){try{i.texStorage3D(...arguments)}catch(j){tt("WebGLState:",j)}}function re(){try{i.texImage2D(...arguments)}catch(j){tt("WebGLState:",j)}}function ae(){try{i.texImage3D(...arguments)}catch(j){tt("WebGLState:",j)}}function ye(j){return f[j]!==void 0?f[j]:i.getParameter(j)}function Ae(j,Le){f[j]!==Le&&(i.pixelStorei(j,Le),f[j]=Le)}function Te(j){Q.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),Q.copy(j))}function Ce(j){A.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),A.copy(j))}function De(j,Le){let Me=c.get(Le);Me===void 0&&(Me=new WeakMap,c.set(Le,Me));let Ne=Me.get(j);Ne===void 0&&(Ne=i.getUniformBlockIndex(Le,j.name),Me.set(j,Ne))}function Fe(j,Le){let Ne=c.get(Le).get(j);l.get(Le)!==Ne&&(i.uniformBlockBinding(Le,Ne,j.__bindingPointIndex),l.set(Le,Ne))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,se={},u={},p=new WeakMap,_=[],d=null,g=!1,m=null,I=null,D=null,v=null,w=null,E=null,P=null,y=new je(0,0,0),b=0,B=!1,X=null,F=null,V=null,R=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:C,disable:U,bindFramebuffer:z,drawBuffers:$,useProgram:le,setBlending:me,setMaterial:ge,setFlipSided:K,setCullFace:pe,setLineWidth:ve,setPolygonOffset:Se,setScissorTest:he,activeTexture:Re,bindTexture:k,unbindTexture:be,compressedTexImage2D:we,compressedTexImage3D:L,texImage2D:re,texImage3D:ae,pixelStorei:Ae,getParameter:ye,updateUBOMapping:De,uniformBlockBinding:Fe,texStorage2D:xe,texStorage3D:de,texSubImage2D:x,texSubImage3D:Y,compressedTexSubImage2D:T,compressedTexSubImage3D:q,scissor:Te,viewport:Ce,reset:Xe}}function gy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,f=new Set,u,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,x){return _?new OffscreenCanvas(L,x):cr("canvas")}function g(L,x,Y){let T=1,q=we(L);if((q.width>Y||q.height>Y)&&(T=Y/Math.max(q.width,q.height)),T<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(T*q.width),de=Math.floor(T*q.height);u===void 0&&(u=d(xe,de));let re=x?d(xe,de):u;return re.width=xe,re.height=de,re.getContext("2d").drawImage(L,0,0,xe,de),$e("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+xe+"x"+de+")."),re}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),L;return L}function m(L){return L.generateMipmaps}function I(L){i.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,x,Y,T,q,xe=!1){if(L!==null){if(i[L]!==void 0)return i[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de;T&&(de=e.get("EXT_texture_norm16"),de||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=x;if(x===i.RED&&(Y===i.FLOAT&&(re=i.R32F),Y===i.HALF_FLOAT&&(re=i.R16F),Y===i.UNSIGNED_BYTE&&(re=i.R8),Y===i.UNSIGNED_SHORT&&de&&(re=de.R16_EXT),Y===i.SHORT&&de&&(re=de.R16_SNORM_EXT)),x===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.R8UI),Y===i.UNSIGNED_SHORT&&(re=i.R16UI),Y===i.UNSIGNED_INT&&(re=i.R32UI),Y===i.BYTE&&(re=i.R8I),Y===i.SHORT&&(re=i.R16I),Y===i.INT&&(re=i.R32I)),x===i.RG&&(Y===i.FLOAT&&(re=i.RG32F),Y===i.HALF_FLOAT&&(re=i.RG16F),Y===i.UNSIGNED_BYTE&&(re=i.RG8),Y===i.UNSIGNED_SHORT&&de&&(re=de.RG16_EXT),Y===i.SHORT&&de&&(re=de.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RG8UI),Y===i.UNSIGNED_SHORT&&(re=i.RG16UI),Y===i.UNSIGNED_INT&&(re=i.RG32UI),Y===i.BYTE&&(re=i.RG8I),Y===i.SHORT&&(re=i.RG16I),Y===i.INT&&(re=i.RG32I)),x===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Y===i.UNSIGNED_INT&&(re=i.RGB32UI),Y===i.BYTE&&(re=i.RGB8I),Y===i.SHORT&&(re=i.RGB16I),Y===i.INT&&(re=i.RGB32I)),x===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Y===i.UNSIGNED_INT&&(re=i.RGBA32UI),Y===i.BYTE&&(re=i.RGBA8I),Y===i.SHORT&&(re=i.RGBA16I),Y===i.INT&&(re=i.RGBA32I)),x===i.RGB&&(Y===i.UNSIGNED_SHORT&&de&&(re=de.RGB16_EXT),Y===i.SHORT&&de&&(re=de.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),x===i.RGBA){let ae=xe?Qr:ot.getTransfer(q);Y===i.FLOAT&&(re=i.RGBA32F),Y===i.HALF_FLOAT&&(re=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(re=ae===yt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&de&&(re=de.RGBA16_EXT),Y===i.SHORT&&de&&(re=de.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function w(L,x){let Y;return L?x===null||x===ei||x===Er?Y=i.DEPTH24_STENCIL8:x===On?Y=i.DEPTH32F_STENCIL8:x===Ar&&(Y=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===Er?Y=i.DEPTH_COMPONENT24:x===On?Y=i.DEPTH_COMPONENT32F:x===Ar&&(Y=i.DEPTH_COMPONENT16),Y}function E(L,x){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==Ht?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function P(L){let x=L.target;x.removeEventListener("dispose",P),b(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&f.delete(x)}function y(L){let x=L.target;x.removeEventListener("dispose",y),X(x)}function b(L){let x=n.get(L);if(x.__webglInit===void 0)return;let Y=L.source,T=p.get(Y);if(T){let q=T[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&B(L),Object.keys(T).length===0&&p.delete(Y)}n.remove(L)}function B(L){let x=n.get(L);i.deleteTexture(x.__webglTexture);let Y=L.source,T=p.get(Y);delete T[x.__cacheKey],a.memory.textures--}function X(L){let x=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(x.__webglFramebuffer[T]))for(let q=0;q<x.__webglFramebuffer[T].length;q++)i.deleteFramebuffer(x.__webglFramebuffer[T][q]);else i.deleteFramebuffer(x.__webglFramebuffer[T]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[T])}else{if(Array.isArray(x.__webglFramebuffer))for(let T=0;T<x.__webglFramebuffer.length;T++)i.deleteFramebuffer(x.__webglFramebuffer[T]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let T=0;T<x.__webglColorRenderbuffer.length;T++)x.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[T]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Y=L.textures;for(let T=0,q=Y.length;T<q;T++){let xe=n.get(Y[T]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(Y[T])}n.remove(L)}let F=0;function V(){F=0}function R(){return F}function G(L){F=L}function ee(){let L=F;return L>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function H(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function Z(L,x){let Y=n.get(L);if(L.isVideoTexture&&k(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let T=L.image;if(T===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{U(Y,L,x);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+x)}function J(L,x){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){U(Y,L,x);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+x)}function W(L,x){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){U(Y,L,x);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+x)}function se(L,x){let Y=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&Y.__version!==L.version){z(Y,L,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+x)}let te={[ci]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},N={[Vt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Q={[Kf]:i.NEVER,[Qf]:i.ALWAYS,[Zf]:i.LESS,[Fl]:i.LEQUAL,[Jf]:i.EQUAL,[Bl]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function A(L,x){if(x.type===On&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ht||x.magFilter===Tr||x.magFilter===Ps||x.magFilter===Qn||x.minFilter===Ht||x.minFilter===Tr||x.minFilter===Ps||x.minFilter===Qn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,te[x.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,te[x.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,te[x.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,N[x.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,N[x.minFilter]),x.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Q[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Vt||x.minFilter!==Ps&&x.minFilter!==Qn||x.type===On&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function O(L,x){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",P));let T=x.source,q=p.get(T);q===void 0&&(q={},p.set(T,q));let xe=H(x);if(xe!==L.__cacheKey){q[xe]===void 0&&(q[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),q[xe].usedTimes++;let de=q[L.__cacheKey];de!==void 0&&(q[L.__cacheKey].usedTimes--,de.usedTimes===0&&B(x)),L.__cacheKey=xe,L.__webglTexture=q[xe].texture}return Y}function S(L,x,Y){return Math.floor(Math.floor(L/Y)/x)}function C(L,x,Y,T){let xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,Y,T,x.data);else{xe.sort((Ae,Te)=>Ae.start-Te.start);let de=0;for(let Ae=1;Ae<xe.length;Ae++){let Te=xe[de],Ce=xe[Ae],De=Te.start+Te.count,Fe=S(Ce.start,x.width,4),Xe=S(Te.start,x.width,4);Ce.start<=De+1&&Fe===Xe&&S(Ce.start+Ce.count-1,x.width,4)===Fe?Te.count=Math.max(Te.count,Ce.start+Ce.count-Te.start):(++de,xe[de]=Ce)}xe.length=de+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ae=0,Te=xe.length;Ae<Te;Ae++){let Ce=xe[Ae],De=Math.floor(Ce.start/4),Fe=Math.ceil(Ce.count/4),Xe=De%x.width,j=Math.floor(De/x.width),Le=Fe,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,Xe,j,Le,Me,Y,T,x.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function U(L,x,Y){let T=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(T=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(T=i.TEXTURE_3D);let q=O(L,x),xe=x.source;t.bindTexture(T,L.__webglTexture,i.TEXTURE0+Y);let de=n.get(xe);if(xe.version!==de.__version||q===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Me=ot.getPrimaries(ot.workingColorSpace),Ne=x.colorSpace===Fi?null:ot.getPrimaries(x.colorSpace),Be=x.colorSpace===Fi||Me===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ae=g(x.image,!1,s.maxTextureSize);ae=be(x,ae);let ye=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),Te=v(x.internalFormat,ye,Ae,x.normalized,x.colorSpace,x.isVideoTexture);A(T,x);let Ce,De=x.mipmaps,Fe=x.isVideoTexture!==!0,Xe=de.__version===void 0||q===!0,j=xe.dataReady,Le=E(x,ae);if(x.isDepthTexture)Te=w(x.format===ss,x.type),Xe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Te,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Te,ae.width,ae.height,0,ye,Ae,null));else if(x.isDataTexture)if(De.length>0){Fe&&Xe&&t.texStorage2D(i.TEXTURE_2D,Le,Te,De[0].width,De[0].height);for(let Me=0,Ne=De.length;Me<Ne;Me++)Ce=De[Me],Fe?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ye,Ae,Ce.data):t.texImage2D(i.TEXTURE_2D,Me,Te,Ce.width,Ce.height,0,ye,Ae,Ce.data);x.generateMipmaps=!1}else Fe?(Xe&&t.texStorage2D(i.TEXTURE_2D,Le,Te,ae.width,ae.height),j&&C(x,ae,ye,Ae)):t.texImage2D(i.TEXTURE_2D,0,Te,ae.width,ae.height,0,ye,Ae,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Fe&&Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Te,De[0].width,De[0].height,ae.depth);for(let Me=0,Ne=De.length;Me<Ne;Me++)if(Ce=De[Me],x.format!==Fn)if(ye!==null)if(Fe){if(j)if(x.layerUpdates.size>0){let Be=_h(Ce.width,Ce.height,x.format,x.type);for(let Ee of x.layerUpdates){let Ze=Ce.data.subarray(Ee*Be/Ce.data.BYTES_PER_ELEMENT,(Ee+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ee,Ce.width,Ce.height,1,ye,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ae.depth,ye,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Te,Ce.width,Ce.height,ae.depth,0,Ce.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ae.depth,ye,Ae,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Te,Ce.width,Ce.height,ae.depth,0,ye,Ae,Ce.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Fe&&Xe&&t.texStorage2D(i.TEXTURE_2D,Le,Te,De[0].width,De[0].height);for(let Me=0,Ne=De.length;Me<Ne;Me++)Ce=De[Me],x.format!==Fn?ye!==null?Fe?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ye,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Te,Ce.width,Ce.height,0,Ce.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ye,Ae,Ce.data):t.texImage2D(i.TEXTURE_2D,Me,Te,Ce.width,Ce.height,0,ye,Ae,Ce.data)}else if(x.isDataArrayTexture)if(Fe){if(Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Te,ae.width,ae.height,ae.depth),j)if(x.layerUpdates.size>0){let Me=_h(ae.width,ae.height,x.format,x.type);for(let Ne of x.layerUpdates){let Be=ae.data.subarray(Ne*Me/ae.data.BYTES_PER_ELEMENT,(Ne+1)*Me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,ae.width,ae.height,1,ye,Ae,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ae,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,ae.width,ae.height,ae.depth,0,ye,Ae,ae.data);else if(x.isData3DTexture)Fe?(Xe&&t.texStorage3D(i.TEXTURE_3D,Le,Te,ae.width,ae.height,ae.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ae,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Te,ae.width,ae.height,ae.depth,0,ye,Ae,ae.data);else if(x.isFramebufferTexture){if(Xe)if(Fe)t.texStorage2D(i.TEXTURE_2D,Le,Te,ae.width,ae.height);else{let Me=ae.width,Ne=ae.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,Te,Me,Ne,0,ye,Ae,null),Me>>=1,Ne>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ae.parentNode!==Me){Me.appendChild(ae),f.add(x),Me.onpaint=Ne=>{let Be=Ne.changedElements;for(let Ee of f)Be.includes(Ee.image)&&(Ee.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let Be=i.RGBA,Ee=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,Ee,Ze,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Fe&&Xe){let Me=we(De[0]);t.texStorage2D(i.TEXTURE_2D,Le,Te,Me.width,Me.height)}for(let Me=0,Ne=De.length;Me<Ne;Me++)Ce=De[Me],Fe?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ye,Ae,Ce):t.texImage2D(i.TEXTURE_2D,Me,Te,ye,Ae,Ce);x.generateMipmaps=!1}else if(Fe){if(Xe){let Me=we(ae);t.texStorage2D(i.TEXTURE_2D,Le,Te,Me.width,Me.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ae,ae)}else t.texImage2D(i.TEXTURE_2D,0,Te,ye,Ae,ae);m(x)&&I(T),de.__version=xe.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function z(L,x,Y){if(x.image.length!==6)return;let T=O(L,x),q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let xe=n.get(q);if(q.version!==xe.__version||T===!0){t.activeTexture(i.TEXTURE0+Y);let de=ot.getPrimaries(ot.workingColorSpace),re=x.colorSpace===Fi?null:ot.getPrimaries(x.colorSpace),ae=x.colorSpace===Fi||de===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,Ae=x.image[0]&&x.image[0].isDataTexture,Te=[];for(let Ee=0;Ee<6;Ee++)!ye&&!Ae?Te[Ee]=g(x.image[Ee],!0,s.maxCubemapSize):Te[Ee]=Ae?x.image[Ee].image:x.image[Ee],Te[Ee]=be(x,Te[Ee]);let Ce=Te[0],De=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),Xe=v(x.internalFormat,De,Fe,x.normalized,x.colorSpace),j=x.isVideoTexture!==!0,Le=xe.__version===void 0||T===!0,Me=q.dataReady,Ne=E(x,Ce);A(i.TEXTURE_CUBE_MAP,x);let Be;if(ye){j&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Xe,Ce.width,Ce.height);for(let Ee=0;Ee<6;Ee++){Be=Te[Ee].mipmaps;for(let Ze=0;Ze<Be.length;Ze++){let qe=Be[Ze];x.format!==Fn?De!==null?j?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,qe.width,qe.height,De,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,Xe,qe.width,qe.height,0,qe.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,qe.width,qe.height,De,Fe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,Xe,qe.width,qe.height,0,De,Fe,qe.data)}}}else{if(Be=x.mipmaps,j&&Le){Be.length>0&&Ne++;let Ee=we(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Xe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ae){j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Te[Ee].width,Te[Ee].height,De,Fe,Te[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Xe,Te[Ee].width,Te[Ee].height,0,De,Fe,Te[Ee].data);for(let Ze=0;Ze<Be.length;Ze++){let Tt=Be[Ze].image[Ee].image;j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,Tt.width,Tt.height,De,Fe,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,Xe,Tt.width,Tt.height,0,De,Fe,Tt.data)}}else{j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,De,Fe,Te[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Xe,De,Fe,Te[Ee]);for(let Ze=0;Ze<Be.length;Ze++){let qe=Be[Ze];j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,De,Fe,qe.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,Xe,De,Fe,qe.image[Ee])}}}m(x)&&I(i.TEXTURE_CUBE_MAP),xe.__version=q.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function $(L,x,Y,T,q,xe){let de=r.convert(Y.format,Y.colorSpace),re=r.convert(Y.type),ae=v(Y.internalFormat,de,re,Y.normalized,Y.colorSpace),ye=n.get(x),Ae=n.get(Y);if(Ae.__renderTarget=x,!ye.__hasExternalTextures){let Te=Math.max(1,x.width>>xe),Ce=Math.max(1,x.height>>xe);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,xe,ae,Te,Ce,x.depth,0,de,re,null):t.texImage2D(q,xe,ae,Te,Ce,0,de,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,T,q,Ae.__webglTexture,0,he(x)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,T,q,Ae.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(L,x,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),x.depthBuffer){let T=x.depthTexture,q=T&&T.isDepthTexture?T.type:null,xe=w(x.stencilBuffer,q),de=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(x),xe,x.width,x.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(x),xe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,L)}else{let T=x.textures;for(let q=0;q<T.length;q++){let xe=T[q],de=r.convert(xe.format,xe.colorSpace),re=r.convert(xe.type),ae=v(xe.internalFormat,de,re,xe.normalized,xe.colorSpace);Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(x),ae,x.width,x.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(x),ae,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ae,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(L,x,Y){let T=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(x.depthTexture);if(q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),T){if(q.__webglInit===void 0&&(q.__webglInit=!0,x.depthTexture.addEventListener("dispose",P)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),A(i.TEXTURE_CUBE_MAP,x.depthTexture);let ye=r.convert(x.depthTexture.format),Ae=r.convert(x.depthTexture.type),Te;x.depthTexture.format===hi?Te=i.DEPTH_COMPONENT24:x.depthTexture.format===ss&&(Te=i.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,x.width,x.height,0,ye,Ae,null)}}else Z(x.depthTexture,0);let xe=q.__webglTexture,de=he(x),re=T?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ae=x.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===hi)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,xe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,xe,0);else if(x.depthTexture.format===ss)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,xe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(L){let x=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let T=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),T){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,T.removeEventListener("dispose",q)};T.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=T}if(L.depthTexture&&!x.__autoAllocateDepthBuffer)if(Y)for(let T=0;T<6;T++)oe(x.__webglFramebuffer[T],L,T);else{let T=L.texture.mipmaps;T&&T.length>0?oe(x.__webglFramebuffer[0],L,0):oe(x.__webglFramebuffer,L,0)}else if(Y){x.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[T]),x.__webglDepthbuffer[T]===void 0)x.__webglDepthbuffer[T]=i.createRenderbuffer(),le(x.__webglDepthbuffer[T],L,!1);else{let q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=x.__webglDepthbuffer[T];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,xe)}}else{let T=L.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),le(x.__webglDepthbuffer,L,!1);else{let q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,xe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,x,Y){let T=n.get(L);x!==void 0&&$(T.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ce(L)}function ge(L){let x=L.texture,Y=n.get(L),T=n.get(x);L.addEventListener("dispose",y);let q=L.textures,xe=L.isWebGLCubeRenderTarget===!0,de=q.length>1;if(de||(T.__webglTexture===void 0&&(T.__webglTexture=i.createTexture()),T.__version=x.version,a.memory.textures++),xe){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer[re]=[];for(let ae=0;ae<x.mipmaps.length;ae++)Y.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Y.__webglFramebuffer[re]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)Y.__webglFramebuffer[re]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(de)for(let re=0,ae=q.length;re<ae;re++){let ye=n.get(q[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Re(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<q.length;re++){let ae=q[re];Y.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let ye=r.convert(ae.format,ae.colorSpace),Ae=r.convert(ae.type),Te=v(ae.internalFormat,ye,Ae,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),Ce=he(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),le(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture),A(i.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)$(Y.__webglFramebuffer[re][ae],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else $(Y.__webglFramebuffer[re],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(x)&&I(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let re=0,ae=q.length;re<ae;re++){let ye=q[re],Ae=n.get(ye),Te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,Ae.__webglTexture),A(Te,ye),$(Y.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+re,Te,0),m(ye)&&I(Te)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,T.__webglTexture),A(re,x),x.mipmaps&&x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)$(Y.__webglFramebuffer[ae],L,x,i.COLOR_ATTACHMENT0,re,ae);else $(Y.__webglFramebuffer,L,x,i.COLOR_ATTACHMENT0,re,0);m(x)&&I(re),t.unbindTexture()}L.depthBuffer&&ce(L)}function K(L){let x=L.textures;for(let Y=0,T=x.length;Y<T;Y++){let q=x[Y];if(m(q)){let xe=D(L),de=n.get(q).__webglTexture;t.bindTexture(xe,de),I(xe),t.unbindTexture()}}}let pe=[],ve=[];function Se(L){if(L.samples>0){if(Re(L)===!1){let x=L.textures,Y=L.width,T=L.height,q=i.COLOR_BUFFER_BIT,xe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(L),re=x.length>1;if(re)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let ae=L.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ye]);let Ae=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,Y,T,0,0,Y,T,q,i.NEAREST),l===!0&&(pe.length=0,ve.length=0,pe.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(pe.push(xe),ve.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,de.__webglColorRenderbuffer[ye]);let Ae=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let x=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function he(L){return Math.min(s.maxSamples,L.samples)}function Re(L){let x=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function k(L){let x=a.render.frame;h.get(L)!==x&&(h.set(L,x),L.update())}function be(L,x){let Y=L.colorSpace,T=L.format,q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==gn&&Y!==Fi&&(ot.getTransfer(Y)===yt?(T!==Fn||q!==In)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),x}function we(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=V,this.getTextureUnits=R,this.setTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=J,this.setTexture3D=W,this.setTextureCube=se,this.rebindTextures=me,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Re,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function xy(i,e){function t(n,s=Fi){let r,a=ot.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Fn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Sa||n===wa||n===Ta||n===Aa)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===Ea||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Pl||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Ra||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _y=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:_y,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,d=typeof XRWebGLBinding<"u",g=new Ph,m={},I=t.getContextAttributes(),D=null,v=null,w=[],E=[],P=new nt,y=null,b=null,B=new Zt;B.viewport=new St;let X=new Zt;X.viewport=new St;let F=[B,X],V=new Zo,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let C=w[S];return C===void 0&&(C=new fr,w[S]=C),C.getTargetRaySpace()},this.getControllerGrip=function(S){let C=w[S];return C===void 0&&(C=new fr,w[S]=C),C.getGripSpace()},this.getHand=function(S){let C=w[S];return C===void 0&&(C=new fr,w[S]=C),C.getHandSpace()};function ee(S){let C=E.indexOf(S.inputSource);if(C===-1)return;let U=w[C];U!==void 0&&(U.update(S.inputSource,S.frame,c||a),U.dispatchEvent({type:S.type,data:S.inputSource}))}function H(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let S=0;S<w.length;S++){let C=E[S];C!==null&&(E[S]=null,w[S].disconnect(C))}R=null,G=null,g.reset();for(let S in m)delete m[S];if(e.setRenderTarget(D),p=null,u=null,f=null,s=null,v=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(P.width,P.height,!1),b!==null){let S=b.camera;S.fov=b.fov,S.zoom=b.zoom,S.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){o=S,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(S){c=S},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&d&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),I.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(P),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,z=null,$=null;I.depth&&($=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=I.stencil?ss:hi,z=I.stencil?Er:ei);let le={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Tn(u.textureWidth,u.textureHeight,{format:Fn,type:In,depthTexture:new Qi(u.textureWidth,u.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let U={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,U),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Tn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(S){for(let C=0;C<S.removed.length;C++){let U=S.removed[C],z=E.indexOf(U);z>=0&&(E[z]=null,w[z].disconnect(U))}for(let C=0;C<S.added.length;C++){let U=S.added[C],z=E.indexOf(U);if(z===-1){for(let le=0;le<w.length;le++)if(le>=E.length){E.push(U),z=le;break}else if(E[le]===null){E[le]=U,z=le;break}if(z===-1)break}let $=w[z];$&&$.connect(U)}}let J=new ie,W=new ie;function se(S,C,U){J.setFromMatrixPosition(C.matrixWorld),W.setFromMatrixPosition(U.matrixWorld);let z=J.distanceTo(W),$=C.projectionMatrix.elements,le=U.projectionMatrix.elements,oe=$[14]/($[10]-1),ce=$[14]/($[10]+1),me=($[9]+1)/$[5],ge=($[9]-1)/$[5],K=($[8]-1)/$[0],pe=(le[8]+1)/le[0],ve=oe*K,Se=oe*pe,he=z/(-K+pe),Re=he*-K;if(C.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(Re),S.translateZ(he),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),$[10]===-1)S.projectionMatrix.copy(C.projectionMatrix),S.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let k=oe+he,be=ce+he,we=ve-Re,L=Se+(z-Re),x=me*ce/be*k,Y=ge*ce/be*k;S.projectionMatrix.makePerspective(we,L,x,Y,k,be),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function te(S,C){C===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(C.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let C=S.near,U=S.far;g.texture!==null&&(g.depthNear>0&&(C=g.depthNear),g.depthFar>0&&(U=g.depthFar)),V.near=X.near=B.near=C,V.far=X.far=B.far=U,(R!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),R=V.near,G=V.far),V.layers.mask=S.layers.mask|6,B.layers.mask=V.layers.mask&-5,X.layers.mask=V.layers.mask&-3;let z=S.parent,$=V.cameras;te(V,z);for(let le=0;le<$.length;le++)te($[le],z);$.length===2?se(V,B,X):V.projectionMatrix.copy(B.projectionMatrix),b===null&&S.isPerspectiveCamera&&(b={camera:S,fov:S.fov,zoom:S.zoom}),N(S,V,z)};function N(S,C,U){U===null?S.matrix.copy(C.matrixWorld):(S.matrix.copy(U.matrixWorld),S.matrix.invert(),S.matrix.multiply(C.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(C.projectionMatrix),S.projectionMatrixInverse.copy(C.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=_s*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(S){l=S,u!==null&&(u.fixedFoveation=S),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=S)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(S){return m[S]};let Q=null;function A(S,C){if(h=C.getViewerPose(c||a),_=C,h!==null){let U=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let z=!1;U.length!==V.cameras.length&&(V.cameras.length=0,z=!0);for(let ce=0;ce<U.length;ce++){let me=U[ce],ge=null;if(p!==null)ge=p.getViewport(me);else{let pe=f.getViewSubImage(u,me);ge=pe.viewport,ce===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let K=F[ce];K===void 0&&(K=new Zt,K.layers.enable(ce),K.viewport=new St,F[ce]=K),K.matrix.fromArray(me.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(me.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ge.x,ge.y,ge.width,ge.height),ce===0&&(V.matrix.copy(K.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),z===!0&&V.cameras.push(K)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){f=n.getBinding();let ce=f.getDepthInformation(U[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if($&&$.includes("camera-access")&&d){e.state.unbindTexture(),f=n.getBinding();for(let ce=0;ce<U.length;ce++){let me=U[ce].camera;if(me){let ge=m[me];ge||(ge=new ua,m[me]=ge);let K=f.getCameraImage(me);ge.sourceTexture=K}}}}for(let U=0;U<w.length;U++){let z=E[U],$=w[U];z!==null&&$!==void 0&&$.update(z,C,c||a)}Q&&Q(S,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),_=null}let O=new Id;O.setAnimationLoop(A),this.setAnimationLoop=function(S){Q=S},this.dispose=function(){}}},vy=new Qe,Od=new it;Od.set(-1,0,0,0,1,0,0,0,1);function My(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,I,D,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),d(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,I,D):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let I=e.get(m),D=I.envMap,v=I.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(v)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Od),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,I,D){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*I,g.scale.value=D*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,I){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function d(g,m){let I=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let E=w.program;n.uniformBlockBinding(v,E)}function c(v,w){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",I));let P=w.program;n.updateUBOMapping(v,P);let y=e.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){let w=f();v.__bindingPointIndex=w;let E=i.createBuffer(),P=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,E),E}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=s[v.id],E=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,b=E.length;y<b;y++){let B=E[y];if(Array.isArray(B))for(let X=0,F=B.length;X<F;X++)p(B[X],y,X,P);else p(B,y,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,w,E,P){if(d(v,w,E,P)===!0){let y=v.__offset,b=v.value;if(Array.isArray(b)){let B=0;for(let X=0;X<b.length;X++){let F=b[X],V=m(F);_(F,v.__data,B),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function _(v,w,E){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,E)}function d(v,w,E,P){let y=v.value,b=w+"_"+E;if(P[b]===void 0)return typeof y=="number"||typeof y=="boolean"?P[b]=y:ArrayBuffer.isView(y)?P[b]=y.slice():P[b]=y.clone(),!0;{let B=P[b];if(typeof y=="number"||typeof y=="boolean"){if(B!==y)return P[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(B.equals(y)===!1)return B.copy(y),!0}}return!1}function g(v){let w=v.uniforms,E=0,P=16;for(let b=0,B=w.length;b<B;b++){let X=Array.isArray(w[b])?w[b]:[w[b]];for(let F=0,V=X.length;F<V;F++){let R=X[F],G=Array.isArray(R.value)?R.value:[R.value];for(let ee=0,H=G.length;ee<H;ee++){let Z=G[ee],J=m(Z),W=E%P,se=W%J.boundary,te=W+se;E+=se,te!==0&&P-te<J.storage&&(E+=P-te),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=E,E+=J.storage}}}let y=E%P;return y>0&&(E+=P-y),v.__size=E,v.__cache={},this}function m(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),w}function I(v){let w=v.target;w.removeEventListener("dispose",I);let E=a.indexOf(w.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function D(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:D}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function wy(){return xi===null&&(xi=new pr(Sy,16,16,rs,ti),xi.name="DFG_LUT",xi.minFilter=Ht,xi.magFilter=Ht,xi.wrapS=Vn,xi.wrapT=Vn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Hl=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=In}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let d=p,g=new Set([al,rl,sl]),m=new Set([In,ei,Ar,Er,tl,nl]),I=new Uint32Array(4),D=new Int32Array(4),v=new ie,w=null,E=null,P=[],y=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,X=!1,F=null,V=null,R=null,G=null;this._outputColorSpace=kt;let ee=0,H=0,Z=null,J=-1,W=null,se=new St,te=new St,N=null,Q=new je(0),A=0,O=t.width,S=t.height,C=1,U=null,z=null,$=new St(0,0,O,S),le=new St(0,0,O,S),oe=!1,ce=new mr,me=!1,ge=!1,K=new Qe,pe=new ie,ve=new St,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Re(){return Z===null?C:1}let k=n;function be(M,ne){return t.getContext(M,ne)}let we,L,x,Y,T,q,xe,de,re,ae,ye,Ae,Te,Ce,De,Fe,Xe,j,Le,Me,Ne,Be,Ee;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Qt,!1),k===null){let ne="webgl2";if(k=be(ne,M),k===null)throw be(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),tt("WebGLRenderer: "+M.message),M}function Ze(){we=new Lx(k),we.init(),Ne=new xy(k,we),L=new Mx(k,we,e,Ne),x=new my(k,we),L.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),V=k.createFramebuffer(),R=k.createFramebuffer(),G=k.createFramebuffer(),Y=new Dx(k),T=new ty,q=new gy(k,we,x,T,L,Ne,Y),xe=new Ix(B),de=new Om(k),Be=new yx(k,de),re=new Px(k,de,Y,Be),ae=new Ox(k,re,de,Be,Y),j=new Ux(k,L,q),De=new bx(T),ye=new ey(B,xe,we,L,Be,De),Ae=new My(B,T),Te=new iy,Ce=new cy(we),Xe=new _x(B,xe,x,ae,_,l),Fe=new py(B,ae,L),Ee=new by(k,Y,L,x),Le=new vx(k,we,Y),Me=new Nx(k,we,Y),Y.programs=ye.programs,B.capabilities=L,B.extensions=we,B.properties=T,B.renderLists=Te,B.shadowMap=Fe,B.state=x,B.info=Y}d!==In&&(b=new Bx(d,t.width,t.height,o,s,r));let qe=new Nh(B,k);this.xr=qe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=we.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=we.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(M){M!==void 0&&(C=M,this.setSize(O,S,!1))},this.getSize=function(M){return M.set(O,S)},this.setSize=function(M,ne,_e=!0){if(qe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}O=M,S=ne,t.width=Math.floor(M*C),t.height=Math.floor(ne*C),_e===!0&&(t.style.width=M+"px",t.style.height=ne+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,M,ne)},this.getDrawingBufferSize=function(M){return M.set(O*C,S*C).floor()},this.setDrawingBufferSize=function(M,ne,_e){O=M,S=ne,C=_e,t.width=Math.floor(M*_e),t.height=Math.floor(ne*_e),this.setViewport(0,0,M,ne)},this.setEffects=function(M){if(d===In){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let ne=0;ne<M.length;ne++)if(M[ne].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(se)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,ne,_e,ue){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,ne,_e,ue),x.viewport(se.copy($).multiplyScalar(C).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,ne,_e,ue){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,ne,_e,ue),x.scissor(te.copy(le).multiplyScalar(C).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){x.setScissorTest(oe=M)},this.setOpaqueSort=function(M){U=M},this.setTransparentSort=function(M){z=M},this.getClearColor=function(M){return M.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(M=!0,ne=!0,_e=!0){let ue=0;if(M){let fe=!1;if(Z!==null){let ke=Z.texture.format;fe=g.has(ke)}if(fe){let ke=Z.texture.type,We=m.has(ke),ze=Xe.getClearColor(),Ye=Xe.getClearAlpha(),Je=ze.r,rt=ze.g,ct=ze.b;We?(I[0]=Je,I[1]=rt,I[2]=ct,I[3]=Ye,k.clearBufferuiv(k.COLOR,0,I)):(D[0]=Je,D[1]=rt,D[2]=ct,D[3]=Ye,k.clearBufferiv(k.COLOR,0,D))}else ue|=k.COLOR_BUFFER_BIT}ne&&(ue|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),Xe.dispose(),Te.dispose(),Ce.dispose(),T.dispose(),xe.dispose(),ae.dispose(),Be.dispose(),Ee.dispose(),ye.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Tu),qe.removeEventListener("sessionend",Au),hs.stop()};function Tt(M){M.preventDefault(),ea("WebGLRenderer: Context Lost."),X=!0}function gt(){ea("WebGLRenderer: Context Restored."),X=!1;let M=Y.autoReset,ne=Fe.enabled,_e=Fe.autoUpdate,ue=Fe.needsUpdate,fe=Fe.type;Ze(),Y.autoReset=M,Fe.enabled=ne,Fe.autoUpdate=_e,Fe.needsUpdate=ue,Fe.type=fe}function Qt(M){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ri(M){let ne=M.target;ne.removeEventListener("dispose",ri),Tp(ne)}function Tp(M){Ap(M),T.remove(M)}function Ap(M){let ne=T.get(M).programs;ne!==void 0&&(ne.forEach(function(_e){ye.releaseProgram(_e)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,ne,_e,ue,fe,ke){ne===null&&(ne=Se);let We=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,ze=Cp(M,ne,_e,ue,fe);x.setMaterial(ue,We);let Ye=_e.index,Je=1;if(ue.wireframe===!0){if(Ye=re.getWireframeAttribute(_e),Ye===void 0)return;Je=2}let rt=_e.drawRange,ct=_e.attributes.position,Ke=rt.start*Je,_t=(rt.start+rt.count)*Je;ke!==null&&(Ke=Math.max(Ke,ke.start*Je),_t=Math.min(_t,(ke.start+ke.count)*Je)),Ye!==null?(Ke=Math.max(Ke,0),_t=Math.min(_t,Ye.count)):ct!=null&&(Ke=Math.max(Ke,0),_t=Math.min(_t,ct.count));let Yt=_t-Ke;if(Yt<0||Yt===1/0)return;Be.setup(fe,ue,ze,_e,Ye);let Lt,Et=Le;if(Ye!==null&&(Lt=de.get(Ye),Et=Me,Et.setIndex(Lt)),fe.isMesh)ue.wireframe===!0?(x.setLineWidth(ue.wireframeLinewidth*Re()),Et.setMode(k.LINES)):Et.setMode(k.TRIANGLES);else if(fe.isLine){let rn=ue.linewidth;rn===void 0&&(rn=1),x.setLineWidth(rn*Re()),fe.isLineSegments?Et.setMode(k.LINES):fe.isLineLoop?Et.setMode(k.LINE_LOOP):Et.setMode(k.LINE_STRIP)}else fe.isPoints?Et.setMode(k.POINTS):fe.isSprite&&Et.setMode(k.TRIANGLES);if(fe.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Et.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let rn=fe._multiDrawStarts,Ge=fe._multiDrawCounts,dn=fe._multiDrawCount,dt=Ye?de.get(Ye).bytesPerElement:1,zn=T.get(ue).currentProgram.getUniforms();for(let ai=0;ai<dn;ai++)zn.setValue(k,"_gl_DrawID",ai),Et.render(rn[ai]/dt,Ge[ai])}else if(fe.isInstancedMesh)Et.renderInstances(Ke,Yt,fe.count);else if(_e.isInstancedBufferGeometry){let rn=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Ge=Math.min(_e.instanceCount,rn);Et.renderInstances(Ke,Yt,Ge)}else Et.render(Ke,Yt)};function wu(M,ne,_e,ue){F!==null&&M.isNodeMaterial&&F.setObject(ue,M),me===!0&&De.setState(M,_e,!1),M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=nn,M.needsUpdate=!0,qa(M,ne,ue),M.side=mi,M.needsUpdate=!0,qa(M,ne,ue),M.side=sn):qa(M,ne,ue)}this.compile=function(M,ne,_e=null){_e===null&&(_e=M),F!==null&&F.renderStart(M,ne,_e),E=Ce.get(_e),E.init(ne),y.push(E),_e.traverseVisible(function(fe){fe.isLight&&fe.layers.test(ne.layers)&&(E.pushLight(fe),fe.castShadow&&E.pushShadow(fe))}),M!==_e&&M.traverseVisible(function(fe){fe.isLight&&fe.layers.test(ne.layers)&&(E.pushLight(fe),fe.castShadow&&E.pushShadow(fe))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ge=this.localClippingEnabled,me=De.init(this.clippingPlanes,ge),me===!0&&De.setGlobalState(this.clippingPlanes,ne),F!==null&&Fe.render(E.state.shadowsArray,_e,ne);let ue=new Set;return M.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let ke=fe.material;if(ke)if(Array.isArray(ke))for(let We=0;We<ke.length;We++){let ze=ke[We];wu(ze,_e,ne,fe),ue.add(ze)}else wu(ke,_e,ne,fe),ue.add(ke)}),E=y.pop(),F!==null&&F.renderEnd(),ue},this.compileAsync=function(M,ne,_e=null){let ue=this.compile(M,ne,_e);return new Promise(fe=>{function ke(){if(ue.forEach(function(We){let Ye=T.get(We).currentProgram;(Ye===void 0||Ye.isReady())&&ue.delete(We)}),ue.size===0){fe(M);return}setTimeout(ke,10)}we.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let oc=null;function Ep(M){oc&&oc(M)}function Tu(){hs.stop()}function Au(){hs.start()}let hs=new Id;hs.setAnimationLoop(Ep),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(M){oc=M,qe.setAnimationLoop(M),M===null?hs.stop():hs.start()},qe.addEventListener("sessionstart",Tu),qe.addEventListener("sessionend",Au),this.render=function(M,ne){if(ne!==void 0&&ne.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;F!==null&&F.renderStart(M,ne);let _e=qe.enabled===!0&&qe.isPresenting===!0,ue=b!==null&&(Z===null||_e)&&b.begin(B,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(ne),ne=qe.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,ne,Z),E=Ce.get(M,y.length),E.init(ne),E.state.textureUnits=q.getTextureUnits(),y.push(E),K.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ce.setFromProjectionMatrix(K,Zn,ne.reversedDepth),ge=this.localClippingEnabled,me=De.init(this.clippingPlanes,ge),w=Te.get(M,P.length),w.init(),P.push(w),qe.enabled===!0&&qe.isPresenting===!0){let We=B.xr.getDepthSensingMesh();We!==null&&lc(We,ne,-1/0,B.sortObjects)}lc(M,ne,0,B.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),B.sortObjects===!0&&w.sort(U,z),he=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,he&&Xe.addToRenderList(w,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),me===!0&&De.beginShadows();let fe=E.state.shadowsArray;if(Fe.render(fe,M,ne),me===!0&&De.endShadows(),(ue&&b.hasRenderPass())===!1){let We=w.opaque,ze=w.transmissive;if(E.setupLights(),ne.isArrayCamera){let Ye=ne.cameras;if(ze.length>0)for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je];Ru(We,ze,M,ct)}he&&Xe.render(M);for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je];Eu(w,M,ct,ct.viewport)}}else ze.length>0&&Ru(We,ze,M,ne),he&&Xe.render(M),Eu(w,M,ne)}Z!==null&&H===0&&(q.updateMultisampleRenderTarget(Z),q.updateRenderTargetMipmap(Z)),ue&&b.end(B),M.isScene===!0&&M.onAfterRender(B,M,ne),Be.resetDefaultState(),J=-1,W=null,y.pop(),y.length>0?(E=y[y.length-1],q.setTextureUnits(E.state.textureUnits),me===!0&&De.setGlobalState(B.clippingPlanes,E.state.camera)):E=null,P.pop(),P.length>0?w=P[P.length-1]:w=null,F!==null&&F.renderEnd()};function lc(M,ne,_e,ue){if(M.visible===!1)return;if(M.layers.test(ne.layers)){if(M.isGroup)_e=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(ne);else if(M.isLightProbeGrid)E.pushLightProbeGrid(M);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(ce)){ue&&ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let We=ae.update(M),ze=M.material;ze.visible&&w.push(M,We,ze,_e,ve.z,null,ne)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(ce))){let We=ae.update(M),ze=M.material;if(ue&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ve.copy(M.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),ve.copy(We.boundingSphere.center)),ve.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(ze)){let Ye=We.groups;for(let Je=0,rt=Ye.length;Je<rt;Je++){let ct=Ye[Je],Ke=ze[ct.materialIndex];Ke&&Ke.visible&&w.push(M,We,Ke,_e,ve.z,ct,ne)}}else ze.visible&&w.push(M,We,ze,_e,ve.z,null,ne)}}let ke=M.children;for(let We=0,ze=ke.length;We<ze;We++)lc(ke[We],ne,_e,ue)}function Eu(M,ne,_e,ue){let{opaque:fe,transmissive:ke,transparent:We}=M;E.setupLightsView(_e),me===!0&&De.setGlobalState(B.clippingPlanes,_e),ue&&x.viewport(se.copy(ue)),fe.length>0&&Xa(fe,ne,_e),ke.length>0&&Xa(ke,ne,_e),We.length>0&&Xa(We,ne,_e),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Ru(M,ne,_e,ue){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ue.id]===void 0){let Ke=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ue.id]=new Tn(1,1,{generateMipmaps:!0,type:Ke?ti:In,minFilter:Qn,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ke=E.state.transmissionRenderTarget[ue.id],We=ue.viewport||se;ke.setSize(We.z*B.transmissionResolutionScale,We.w*B.transmissionResolutionScale);let ze=B.getRenderTarget(),Ye=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(ke),B.getClearColor(Q),A=B.getClearAlpha(),A<1&&B.setClearColor(16777215,.5),B.clear(),he&&Xe.render(_e);let rt=B.toneMapping;B.toneMapping=jn;let ct=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),E.setupLightsView(ue),me===!0&&De.setGlobalState(B.clippingPlanes,ue),Xa(M,_e,ue),q.updateMultisampleRenderTarget(ke),q.updateRenderTargetMipmap(ke),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let _t=0,Yt=ne.length;_t<Yt;_t++){let Lt=ne[_t],{object:Et,geometry:rn,material:Ge,group:dn}=Lt;if(Ge.side===sn&&Et.layers.test(ue.layers)){let dt=Ge.side;Ge.side=nn,Ge.needsUpdate=!0,Cu(Et,_e,ue,rn,Ge,dn),Ge.side=dt,Ge.needsUpdate=!0,Ke=!0}}Ke===!0&&(q.updateMultisampleRenderTarget(ke),q.updateRenderTargetMipmap(ke))}B.setRenderTarget(ze,Ye,Je),B.setClearColor(Q,A),ct!==void 0&&(ue.viewport=ct),B.toneMapping=rt}function Xa(M,ne,_e){let ue=ne.isScene===!0?ne.overrideMaterial:null;for(let fe=0,ke=M.length;fe<ke;fe++){let We=M[fe],{object:ze,geometry:Ye,group:Je}=We,rt=We.material;rt.allowOverride===!0&&ue!==null&&(rt=ue),ze.layers.test(_e.layers)&&Cu(ze,ne,_e,Ye,rt,Je)}}function Cu(M,ne,_e,ue,fe,ke){F!==null&&fe.isNodeMaterial&&F.setObject(M,fe),M.onBeforeRender(B,ne,_e,ue,fe,ke),M.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),fe.onBeforeRender(B,ne,_e,ue,M,ke),fe.transparent===!0&&fe.side===sn&&fe.forceSinglePass===!1?(fe.side=nn,fe.needsUpdate=!0,B.renderBufferDirect(_e,ne,ue,fe,M,ke),fe.side=mi,fe.needsUpdate=!0,B.renderBufferDirect(_e,ne,ue,fe,M,ke),fe.side=sn):B.renderBufferDirect(_e,ne,ue,fe,M,ke),M.onAfterRender(B,ne,_e,ue,fe,ke)}function qa(M,ne,_e){ne.isScene!==!0&&(ne=Se);let ue=T.get(M),fe=E.state.lights,ke=E.state.shadowsArray,We=fe.state.version,ze=ye.getParameters(M,fe.state,ke,ne,_e,E.state.lightProbeGridArray),Ye=ye.getProgramCacheKey(ze),Je=ue.programs;ue.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?ne.environment:null,ue.fog=ne.fog;let rt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;ue.envMap=xe.get(M.envMap||ue.environment,rt),ue.envMapRotation=ue.environment!==null&&M.envMap===null?ne.environmentRotation:M.envMapRotation,Je===void 0&&(M.addEventListener("dispose",ri),Je=new Map,ue.programs=Je);let ct=Je.get(Ye);if(ct!==void 0){if(ue.currentProgram===ct&&ue.lightsStateVersion===We)return Lu(M,ze),ct}else ze.uniforms=ye.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,_e,ze),M.onBeforeCompile(ze,B),ct=ye.acquireProgram(ze,Ye),Je.set(Ye,ct),ue.uniforms=ze.uniforms;let Ke=ue.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ke.clippingPlanes=De.uniform),Lu(M,ze),ue.needsLights=Lp(M),ue.lightsStateVersion=We,ue.needsLights&&(Ke.ambientLightColor.value=fe.state.ambient,Ke.lightProbe.value=fe.state.probe,Ke.sunLights.value=fe.state.sun,Ke.sunLightShadows.value=fe.state.sunShadow,Ke.directionalLights.value=fe.state.directional,Ke.directionalLightShadows.value=fe.state.directionalShadow,Ke.spotLights.value=fe.state.spot,Ke.spotLightShadows.value=fe.state.spotShadow,Ke.rectAreaLights.value=fe.state.rectArea,Ke.ltc_1.value=fe.state.rectAreaLTC1,Ke.ltc_2.value=fe.state.rectAreaLTC2,Ke.pointLights.value=fe.state.point,Ke.pointLightShadows.value=fe.state.pointShadow,Ke.hemisphereLights.value=fe.state.hemi,Ke.sunShadowMatrix.value=fe.state.sunShadowMatrix,Ke.sunShadowCascade.value=fe.state.sunShadowCascade,Ke.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ke.spotLightMatrix.value=fe.state.spotLightMatrix,Ke.spotLightMap.value=fe.state.spotLightMap,Ke.pointShadowMatrix.value=fe.state.pointShadowMatrix),ue.lightProbeGrid=E.state.lightProbeGridArray.length>0,ue.currentProgram=ct,ue.uniformsList=null,ct}function Iu(M){if(M.uniformsList===null){let ne=M.currentProgram.getUniforms();M.uniformsList=Lr.seqWithValue(ne.seq,M.uniforms)}return M.uniformsList}function Lu(M,ne){let _e=T.get(M);_e.outputColorSpace=ne.outputColorSpace,_e.batching=ne.batching,_e.batchingColor=ne.batchingColor,_e.instancing=ne.instancing,_e.instancingColor=ne.instancingColor,_e.instancingMorph=ne.instancingMorph,_e.skinning=ne.skinning,_e.morphTargets=ne.morphTargets,_e.morphNormals=ne.morphNormals,_e.morphColors=ne.morphColors,_e.morphTargetsCount=ne.morphTargetsCount,_e.numClippingPlanes=ne.numClippingPlanes,_e.numIntersection=ne.numClipIntersection,_e.vertexAlphas=ne.vertexAlphas,_e.vertexTangents=ne.vertexTangents,_e.toneMapping=ne.toneMapping}function Rp(M,ne){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;v.setFromMatrixPosition(ne.matrixWorld);for(let _e=0,ue=M.length;_e<ue;_e++){let fe=M[_e];if(fe.texture!==null&&fe.boundingBox.containsPoint(v))return fe}return null}function Cp(M,ne,_e,ue,fe){ne.isScene!==!0&&(ne=Se),q.resetTextureUnits();let ke=ne.fog,We=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?ne.environment:null,ze=Z===null?B.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ot.workingColorSpace,Ye=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,Je=xe.get(ue.envMap||We,Ye),rt=ue.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,ct=!!_e.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ke=!!_e.morphAttributes.position,_t=!!_e.morphAttributes.normal,Yt=!!_e.morphAttributes.color,Lt=jn;ue.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Lt=B.toneMapping);let Et=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,rn=Et!==void 0?Et.length:0,Ge=T.get(ue),dn=E.state.lights;if(me===!0&&(ge===!0||M!==W)){let Ct=M===W&&ue.id===J;De.setState(ue,M,Ct)}let dt=!1;ue.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==dn.state.version||Ge.outputColorSpace!==ze||fe.isBatchedMesh&&Ge.batching===!1||!fe.isBatchedMesh&&Ge.batching===!0||fe.isBatchedMesh&&Ge.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&Ge.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&Ge.instancing===!1||!fe.isInstancedMesh&&Ge.instancing===!0||fe.isSkinnedMesh&&Ge.skinning===!1||!fe.isSkinnedMesh&&Ge.skinning===!0||fe.isInstancedMesh&&Ge.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Ge.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Ge.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Ge.instancingMorph===!1&&fe.morphTexture!==null||Ge.envMap!==Je||ue.fog===!0&&Ge.fog!==ke||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==De.numPlanes||Ge.numIntersection!==De.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==ct||Ge.morphTargets!==Ke||Ge.morphNormals!==_t||Ge.morphColors!==Yt||Ge.toneMapping!==Lt||Ge.morphTargetsCount!==rn||!!Ge.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Ge.__version=ue.version);let zn=Ge.currentProgram;dt===!0&&(zn=qa(ue,ne,fe),F&&ue.isNodeMaterial&&F.onUpdateProgram(ue,zn,Ge));let ai=!1,Hi=!1,zs=!1,At=zn.getUniforms(),zt=Ge.uniforms;if(x.useProgram(zn.program)&&(ai=!0,Hi=!0,zs=!0),ue.id!==J&&(J=ue.id,Hi=!0),Ge.needsLights){let Ct=Rp(E.state.lightProbeGridArray,fe);Ge.lightProbeGrid!==Ct&&(Ge.lightProbeGrid=Ct,Hi=!0)}if(ai||W!==M){x.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",M.projectionMatrix),At.setValue(k,"viewMatrix",M.matrixWorldInverse);let Wi=At.map.cameraPosition;Wi!==void 0&&Wi.setValue(k,pe.setFromMatrixPosition(M.matrixWorld)),L.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&At.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,Hi=!0,zs=!0)}if(Ge.needsLights&&(dn.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",dn.state.sunShadowMap,q),dn.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",dn.state.directionalShadowMap,q),dn.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",dn.state.spotShadowMap,q),dn.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",dn.state.pointShadowMap,q)),fe.isSkinnedMesh){At.setOptional(k,fe,"bindMatrix"),At.setOptional(k,fe,"bindMatrixInverse");let Ct=fe.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),At.setValue(k,"boneTexture",Ct.boneTexture,q))}fe.isBatchedMesh&&(At.setOptional(k,fe,"batchingTexture"),At.setValue(k,"batchingTexture",fe._matricesTexture,q),At.setOptional(k,fe,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",fe._indirectTexture,q),At.setOptional(k,fe,"batchingColorTexture"),fe._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",fe._colorsTexture,q));let Gi=_e.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&j.update(fe,_e,zn),(Hi||Ge.receiveShadow!==fe.receiveShadow)&&(Ge.receiveShadow=fe.receiveShadow,At.setValue(k,"receiveShadow",fe.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&ne.environment!==null&&(zt.envMapIntensity.value=ne.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=wy()),Hi){if(At.setValue(k,"toneMappingExposure",B.toneMappingExposure),Ge.needsLights&&Ip(zt,zs),ke&&ue.fog===!0&&Ae.refreshFogUniforms(zt,ke),Ae.refreshMaterialUniforms(zt,ue,C,S,E.state.transmissionRenderTarget[M.id]),Ge.needsLights&&Ge.lightProbeGrid){let Ct=Ge.lightProbeGrid;zt.probesSH.value=Ct.texture,zt.probesMin.value.copy(Ct.boundingBox.min),zt.probesMax.value.copy(Ct.boundingBox.max),zt.probesResolution.value.copy(Ct.resolution)}Lr.upload(k,Iu(Ge),zt,q)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Lr.upload(k,Iu(Ge),zt,q),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&At.setValue(k,"center",fe.center),At.setValue(k,"modelViewMatrix",fe.modelViewMatrix),At.setValue(k,"normalMatrix",fe.normalMatrix),At.setValue(k,"modelMatrix",fe.matrixWorld),ue.uniformsGroups!==void 0){let Ct=ue.uniformsGroups;for(let Wi=0,ks=Ct.length;Wi<ks;Wi++){let Nu=Ct[Wi];Ee.update(Nu,zn),Ee.bind(Nu,zn)}}return zn}function Ip(M,ne){M.ambientLightColor.needsUpdate=ne,M.lightProbe.needsUpdate=ne,M.sunLights.needsUpdate=ne,M.sunLightShadows.needsUpdate=ne,M.directionalLights.needsUpdate=ne,M.directionalLightShadows.needsUpdate=ne,M.pointLights.needsUpdate=ne,M.pointLightShadows.needsUpdate=ne,M.spotLights.needsUpdate=ne,M.spotLightShadows.needsUpdate=ne,M.rectAreaLights.needsUpdate=ne,M.hemisphereLights.needsUpdate=ne}function Lp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,ne,_e){let ue=T.get(M);ue.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),T.get(M.texture).__webglTexture=ne,T.get(M.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:_e,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,ne){let _e=T.get(M);_e.__webglFramebuffer=ne,_e.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(M,ne=0,_e=0){Z=M,ee=ne,H=_e;let ue=null,fe=!1,ke=!1;if(M){let ze=T.get(M);if(ze.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(k.FRAMEBUFFER,ze.__webglFramebuffer),se.copy(M.viewport),te.copy(M.scissor),N=M.scissorTest,x.viewport(se),x.scissor(te),x.setScissorTest(N),J=-1;return}else if(ze.__webglFramebuffer===void 0)q.setupRenderTarget(M);else if(ze.__hasExternalTextures)q.rebindTextures(M,T.get(M.texture).__webglTexture,T.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let rt=M.depthTexture;if(ze.__boundDepthTexture!==rt){if(rt!==null&&T.has(rt)&&(M.width!==rt.image.width||M.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(M)}}let Ye=M.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let Je=T.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Je[ne])?ue=Je[ne][_e]:ue=Je[ne],fe=!0):M.samples>0&&q.useMultisampledRTT(M)===!1?ue=T.get(M).__webglMultisampledFramebuffer:Array.isArray(Je)?ue=Je[_e]:ue=Je,se.copy(M.viewport),te.copy(M.scissor),N=M.scissorTest}else se.copy($).multiplyScalar(C).floor(),te.copy(le).multiplyScalar(C).floor(),N=oe;if(_e!==0&&(ue=V),x.bindFramebuffer(k.FRAMEBUFFER,ue)&&x.drawBuffers(M,ue),x.viewport(se),x.scissor(te),x.setScissorTest(N),fe){let ze=T.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ze.__webglTexture,_e)}else if(ke){let ze=ne;for(let Ye=0;Ye<M.textures.length;Ye++){let Je=T.get(M.textures[Ye]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ye,Je.__webglTexture,_e,ze)}}else if(M!==null&&_e!==0){let ze=T.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,_e)}J=-1};function Pu(M){let ne=T.get(M);return(ne.__readFormat!==M.format||ne.__readType!==M.type)&&(ne.__readFormat=M.format,ne.__readType=M.type,ne.__formatReadable=L.textureFormatReadable(M.format),ne.__typeReadable=L.textureTypeReadable(M.type)),ne}this.readRenderTargetPixels=function(M,ne,_e,ue,fe,ke,We,ze=0){if(!(M&&M.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=T.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye){x.bindFramebuffer(k.FRAMEBUFFER,Ye);try{let Je=M.textures[ze],rt=Je.format,ct=Je.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ze);let Ke=Pu(Je);if(Ke.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=M.width-ue&&_e>=0&&_e<=M.height-fe&&k.readPixels(ne,_e,ue,fe,Ne.convert(rt),Ne.convert(ct),ke)}finally{let Je=Z!==null?T.get(Z).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(M,ne,_e,ue,fe,ke,We,ze=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=T.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&We!==void 0&&(Ye=Ye[We]),Ye)if(ne>=0&&ne<=M.width-ue&&_e>=0&&_e<=M.height-fe){x.bindFramebuffer(k.FRAMEBUFFER,Ye);let Je=M.textures[ze],rt=Je.format,ct=Je.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ze);let Ke=Pu(Je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.bufferData(k.PIXEL_PACK_BUFFER,ke.byteLength,k.STREAM_READ),k.readPixels(ne,_e,ue,fe,Ne.convert(rt),Ne.convert(ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Yt=Z!==null?T.get(Z).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,Yt);let Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await nd(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ke),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_t),k.deleteSync(Lt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,ne=null,_e=0){let ue=Math.pow(2,-_e),fe=Math.floor(M.image.width*ue),ke=Math.floor(M.image.height*ue),We=ne!==null?ne.x:0,ze=ne!==null?ne.y:0;q.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,_e,0,0,We,ze,fe,ke),x.unbindTexture()},this.copyTextureToTexture=function(M,ne,_e=null,ue=null,fe=0,ke=0){let We,ze,Ye,Je,rt,ct,Ke,_t,Yt,Lt=M.isCompressedTexture?M.mipmaps[ke]:M.image;if(_e!==null)We=_e.max.x-_e.min.x,ze=_e.max.y-_e.min.y,Ye=_e.isBox3?_e.max.z-_e.min.z:1,Je=_e.min.x,rt=_e.min.y,ct=_e.isBox3?_e.min.z:0;else{let zt=Math.pow(2,-fe);We=Math.floor(Lt.width*zt),ze=Math.floor(Lt.height*zt),M.isDataArrayTexture?Ye=Lt.depth:M.isData3DTexture?Ye=Math.floor(Lt.depth*zt):Ye=1,Je=0,rt=0,ct=0}ue!==null?(Ke=ue.x,_t=ue.y,Yt=ue.z):(Ke=0,_t=0,Yt=0);let Et=Ne.convert(ne.format),rn=Ne.convert(ne.type),Ge;ne.isData3DTexture?(q.setTexture3D(ne,0),Ge=k.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(q.setTexture2DArray(ne,0),Ge=k.TEXTURE_2D_ARRAY):(q.setTexture2D(ne,0),Ge=k.TEXTURE_2D),x.activeTexture(k.TEXTURE0),x.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ne.flipY),x.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),x.pixelStorei(k.UNPACK_ALIGNMENT,ne.unpackAlignment);let dn=x.getParameter(k.UNPACK_ROW_LENGTH),dt=x.getParameter(k.UNPACK_IMAGE_HEIGHT),zn=x.getParameter(k.UNPACK_SKIP_PIXELS),ai=x.getParameter(k.UNPACK_SKIP_ROWS),Hi=x.getParameter(k.UNPACK_SKIP_IMAGES);x.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),x.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),x.pixelStorei(k.UNPACK_SKIP_ROWS,rt),x.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);let zs=M.isDataArrayTexture||M.isData3DTexture,At=ne.isDataArrayTexture||ne.isData3DTexture;if(M.isDepthTexture){let zt=T.get(M),Gi=T.get(ne),Ct=T.get(zt.__renderTarget),Wi=T.get(Gi.__renderTarget);x.bindFramebuffer(k.READ_FRAMEBUFFER,Ct.__webglFramebuffer),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let ks=0;ks<Ye;ks++)zs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,T.get(M).__webglTexture,fe,ct+ks),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,T.get(ne).__webglTexture,ke,Yt+ks)),k.blitFramebuffer(Je,rt,We,ze,Ke,_t,We,ze,k.DEPTH_BUFFER_BIT,k.NEAREST);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(fe!==0||M.isRenderTargetTexture||T.has(M)){let zt=T.get(M),Gi=T.get(ne);x.bindFramebuffer(k.READ_FRAMEBUFFER,R),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Ct=0;Ct<Ye;Ct++)zs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.__webglTexture,fe,ct+Ct):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,zt.__webglTexture,fe),At?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gi.__webglTexture,ke,Yt+Ct):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Gi.__webglTexture,ke),fe!==0?k.blitFramebuffer(Je,rt,We,ze,Ke,_t,We,ze,k.COLOR_BUFFER_BIT,k.NEAREST):At?k.copyTexSubImage3D(Ge,ke,Ke,_t,Yt+Ct,Je,rt,We,ze):k.copyTexSubImage2D(Ge,ke,Ke,_t,Je,rt,We,ze);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else At?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ge,ke,Ke,_t,Yt,We,ze,Ye,Et,rn,Lt.data):ne.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,ke,Ke,_t,Yt,We,ze,Ye,Et,Lt.data):k.texSubImage3D(Ge,ke,Ke,_t,Yt,We,ze,Ye,Et,rn,Lt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ke,Ke,_t,We,ze,Et,rn,Lt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ke,Ke,_t,Lt.width,Lt.height,Et,Lt.data):k.texSubImage2D(k.TEXTURE_2D,ke,Ke,_t,We,ze,Et,rn,Lt);x.pixelStorei(k.UNPACK_ROW_LENGTH,dn),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),x.pixelStorei(k.UNPACK_SKIP_PIXELS,zn),x.pixelStorei(k.UNPACK_SKIP_ROWS,ai),x.pixelStorei(k.UNPACK_SKIP_IMAGES,Hi),ke===0&&ne.generateMipmaps&&k.generateMipmap(Ge),x.unbindTexture()},this.initRenderTarget=function(M){T.get(M).__webglFramebuffer===void 0&&q.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?q.setTextureCube(M,0):M.isData3DTexture?q.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?q.setTexture2DArray(M,0):q.setTexture2D(M,0),x.unbindTexture()},this.resetState=function(){ee=0,H=0,Z=null,x.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Uh(i,e){if(e===hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rr||e===Ca){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Rr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Fd(i){let e=new Map,t=new Map,n=i.clone();return Bd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Bd(i.children[n],e.children[n],t)}var Xl=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new ql(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ql(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Oi.extractUrlBase(e);a=Oi.resolveURL(c,this.path)}else a=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gd){try{a[lt.KHR_BINARY_GLTF]=new nu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case lt.KHR_MATERIALS_UNLIT:a[f]=new kh;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[f]=new iu(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[f]=new su;break;case lt.KHR_MESH_QUANTIZATION:a[f]=new ru;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ty(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zh=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new je(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ui(h),c.distance=f;break;case"spot":c=new _a(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},kh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,n){let s=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(r,r)}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},eu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ql=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(p),h,f,u,s.mode,s.filter),p})})}else return null}},tu=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let _ of f){let d=new Qe,g=new ie,m=new Bt,I=new ie(1,1,1),D=new ws(_.geometry,_.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&I.fromBufferAttribute(l.SCALE,w),D.setMatrixAt(w,d.compose(g,m,I));let v=null;for(let w in l)if(w==="_COLOR_0"){let E=l[w];D.instanceColor=new Ii(E.array,E.itemSize,E.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let P=D.geometry;v=new Pt,v.name=P.name;for(let y in P.attributes)v.setAttribute(y,P.attributes[y]);for(let y in P.morphAttributes)v.morphAttributes[y]=P.morphAttributes[y];P.index!==null&&v.setIndex(P.index),v.morphTargetsRelative=P.morphTargetsRelative;for(let y of P.groups)v.addGroup(y.start,y.count,y.materialIndex);P.boundingBox!==null&&(v.boundingBox=P.boundingBox.clone()),P.boundingSphere!==null&&(v.boundingSphere=P.boundingSphere.clone()),v.drawRange.start=P.drawRange.start,v.drawRange.count=P.drawRange.count,v.userData=Object.assign({},P.userData),D.geometry=v}let E=l[w];v.setAttribute(w,new Ii(E.array,E.itemSize,E.normalized))}It.prototype.copy.call(D,_),this.parser.assignFinalMaterial(D),p.push(D)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Gd="glTF",Da=12,zd={JSON:1313821514,BIN:5130562},nu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Da,r=new DataView(e,Da),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zd.JSON){let c=new Uint8Array(e,Da+a,o);this.content=n.decode(c)}else if(l===zd.BIN){let c=Da+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=ou[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=ou[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=Dr[u.componentType];c[f]=p.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(p){for(let _ in p.attributes){let d=p.attributes[_],g=l[_];g!==void 0&&(d.normalized=g)}f(p)},o,c,gn,u)})})}},su=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ru=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Yl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,p=u*f,_=e*c,d=_-c,g=-2*p+3*u,m=p-u,I=1-g,D=m-u+f;for(let v=0;v!==o;v++){let w=a[d+v+o],E=a[d+v+l]*h,P=a[_+v+o],y=a[_+v]*h;r[v]=I*w+D*E+g*P+m*y}return r}},Ay=new Bt,au=class extends Yl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ay.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kd={9728:Vt,9729:Ht,9984:Qo,9985:Tr,9986:Ps,9987:Qn},Vd={33071:Vn,33648:or,10497:ci},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ey={CUBICSPLINE:void 0,LINEAR:xs,STEP:gs},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ry(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function Us(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ly(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=i.indices+":"+Bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bh(i.targets[n]);return e}function Bh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Py(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ny=new Qe,cu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ty,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Rs(this.options.manager):this.textureLoader=new ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Us(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Oh[s.type],o=Dr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Oh[s.type],c=Dr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,d,g;if(p&&p!==f){let m=Math.floor(u/p),I="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,D=t.cache.get(I);D||(d=new c(o,m*p,s.count*p/h),D=new vs(d,p/h),t.cache.add(I,D)),g=new $i(D,l,u%p/h,_)}else o===null?d=new c(s.count*l):d=new c(o,u,s.count*l),g=new pt(d,l,_);if(s.sparse!==void 0){let m=Oh.SCALAR,I=Dr[s.sparse.indices.componentType],D=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new I(a[1],D,s.sparse.count*m),E=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,y=w.length;P<y;P++){let b=w[P];if(g.setX(b,E[P*l]),l>=2&&g.setY(b,E[P*l+1]),l>=3&&g.setZ(b,E[P*l+2]),l>=4&&g.setW(b,E[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=kd[u.magFilter]||Ht,h.minFilter=kd[u.minFilter]||Qn,h.wrapS=Vd[u.wrapS]||ci,h.wrapT=Vd[u.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,p){let _=u;t.isImageBitmapLoader===!0&&(_=function(d){let g=new Jt(d);g.needsUpdate=!0,u(g)}),t.load(Oi.resolveURL(f,r.path),_,void 0,p)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),yi(f,a),f.userData.mimeType=a.mimeType||Py(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new xr,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new gr,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return _n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let f=s[lt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new je(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],gn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,kt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==En&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==En&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==En){let f=r.emissiveFactor;o.emissive=new je().setRGB(f[0],f[1],f[2],gn)}return r.emissiveTexture!==void 0&&a!==En&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),yi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Us(s,f,r),f})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Ly(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Hd(new Pt,c,t),c.mode===Hn.TRIANGLE_STRIP?u=u.then(p=>Uh(p,Ca)):c.mode===Hn.TRIANGLE_FAN&&(u=u.then(p=>Uh(p,Rr))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ry(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,_=h.length;p<_;p++){let d=h[p],g=a[p],m,I=c[p];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){let D=r.isSkinnedMesh===!0,v=d.hasAttribute("skinIndex")&&d.hasAttribute("skinWeight");D&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=D&&v?new bs(d,I):new ut(d,I),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Hn.LINES)m=new oa(d,I);else if(g.mode===Hn.LINE_STRIP)m=new Ts(d,I);else if(g.mode===Hn.LINE_LOOP)m=new la(d,I);else if(g.mode===Hn.POINTS)m=new ca(d,I);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Iy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),g.extensions&&Us(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let p=0,_=f.length;p<_;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Us(s,f[0],r),f[0];let u=new mn;r.extensions&&Us(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,_=f.length;p<_;p++)u.add(f[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(ph.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ts(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Qe;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ss(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let p=s.channels[f],_=s.samplers[p.sampler],d=p.target,g=d.node,m=s.parameters!==void 0?s.parameters[_.input]:_.input,I=s.parameters!==void 0?s.parameters[_.output]:_.output;d.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",I)),c.push(_),h.push(d))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],p=f[1],_=f[2],d=f[3],g=f[4],m=[];for(let D=0,v=u.length;D<v;D++){let w=u[D],E=p[D],P=_[D],y=d[D],b=g[D];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let B=n._createAnimationTracks(w,E,P,y,b);if(B)for(let X=0;X<B.length;X++)m.push(B[X])}let I=new ga(r,void 0,m);return yi(I,s),I})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Ny)});for(let p=0,_=f.length;p<_;p++)h.add(f[p]);if(h.userData.pivot!==void 0&&f.length>0){let p=h.userData.pivot,_=f[0];h.pivot=new ie().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],_.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ji:c.length>1?h=new mn:c.length===1?h=c[0]:h=new It,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),yi(h,r),r.extensions&&Us(n,h,r),r.matrix!==void 0){let f=new Qe;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mn;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Us(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(Fd(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,p]of s.associations)(u instanceof ln||u instanceof Jt)&&f.set(u,p);return h.traverse(u=>{let p=s.associations.get(u);p!=null&&f.set(u,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}as[r.path]===as.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(as[r.path]){case as.weights:h=Pi;break;case as.rotation:h=Ni;break;case as.translation:case as.scale:h=es;break;default:n.itemSize===1?h=Pi:h=es;break}let f=s.interpolation!==void 0?Ey[s.interpolation]:xs,u=this._getArrayFromAccessor(n);for(let p=0,_=l.length;p<_;p++){let d=new h(l[p]+"."+as[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(d),a.push(d)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?au:Yl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dy(i,e,t){let n=e.attributes,s=new Un;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new ie(l[0],l[1],l[2]),new ie(c[0],c[1],c[2])),o.normalized){let h=lu(Dr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new ie,l=new ie;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],p=u.min,_=u.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),u.normalized){let d=lu(Dr[u.componentType]);l.multiplyScalar(d)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new An;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Hd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=ou[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),yi(i,e),Dy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Cy(i,e.targets,t):i})}var Wd="./swordswoman-video-fit/",Kl="./swordswoman/";var Xd=async(i,e)=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t[e]()},hu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));async function qd(){let i=new Rs,e=(A,O)=>new Promise((S,C)=>i.load(Kl+A+".webp",U=>{U.flipY=!1,O&&(U.colorSpace=kt),U.anisotropy=4,U.wrapS=U.wrapT=ci,S(U)},void 0,()=>C(Error(A)))),t=["body","head","sword","fist","cloak"],[n,s,r,...a]=await Promise.all([Xd(Kl+"her.json","json"),Xd(Kl+"her.bin","arrayBuffer"),new Xl().loadAsync(Wd+"robot.glb"),...t.flatMap(A=>[e(A+"-color",!0),e(A+"-orm"),e(A+"-normal")])]),o={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,u4:Uint32Array},l=([A,O,S])=>new o[S](s,A,O),c=new mn,h=n.bones,f=h.length,u=h.map((A,O)=>new ie(...n.rest[O]??n.rest[A])),p=A=>{let O=new Pt,S=l(A.pos),C=new Float32Array(S.length);for(let U=0;U<S.length;U++)C[U]=A.lo[U%3]+S[U]/65535*A.size[U%3];return O.setAttribute("position",new pt(C,3)),O.setAttribute("normal",new pt(l(A.nor),3,!0)),O.setAttribute("uv",new pt(l(A.uv),2,!0)),O.setIndex(new pt(l(A.idx),1)),A.si&&(O.setAttribute("skinIndex",new pt(l(A.si),4)),O.setAttribute("skinWeight",new pt(l(A.sw),4,!0))),O},_={body:{envMapIntensity:.9},head:{envMapIntensity:.5,metalness:0,roughness:1.5},sword:{envMapIntensity:1.7},fist:{envMapIntensity:.8,metalness:0},cloak:{envMapIntensity:.5,metalness:0,roughness:1.25,color:11838628,side:sn}},d=Object.fromEntries(t.map((A,O)=>[A,new _n({map:a[O*3],roughnessMap:a[O*3+1],metalnessMap:a[O*3+1],normalMap:a[O*3+2],metalness:1,roughness:1,..._[A]})])),g=A=>(A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,c.add(A),A),m=A=>new Ss(A.map(()=>new ji),A.map(O=>new Qe().makeTranslation(-O.x,-O.y,-O.z))),I=h.indexOf("head"),D=h.indexOf("chest"),v=n.cloth.points.map(A=>new ie(...A)),w=m([...u,u[I]]),E=m(v),P={};for(let[A,O]of[["body",w],["head",w],["cloak",E]]){let S=p(n.parts[A]);if(A==="head"){let U=S.attributes.position,z=S.attributes.skinIndex,$=new Float32Array(U.count*4),le=S.attributes.skinWeight;for(let oe=0;oe<U.count;oe++){let ce=hu(-.069,-.121,U.getZ(oe))*hu(1.636,1.572,U.getY(oe))*hu(1.47,1.534,U.getY(oe)),me=0;for(let ge=0;ge<4;ge++)$[oe*4+ge]=le.getComponent(oe,ge),$[oe*4+ge]<$[oe*4+me]&&(me=ge);if(ce>.004){for(let ge=0;ge<4;ge++)$[oe*4+ge]*=1-ce;$[oe*4+me]=ce,z.setComponent(oe,me,f)}}S.setAttribute("skinWeight",new pt($,4))}let C=g(new bs(S,d[A]));C.bind(O,new Qe),P[A]=C}P.sword=g(new ut(p(n.parts.sword),d.sword));let y=p(n.parts.fist),b=y.clone();{let A=b.attributes.position=y.attributes.position.clone(),O=b.attributes.normal=y.attributes.normal.clone(),S=y.index.clone();for(let C=0;C<A.count;C++)A.setZ(C,-A.getZ(C)),O.setZ(C,-O.getZ(C));for(let C=0;C<S.count;C+=3){let U=S.getX(C);S.setX(C,S.getX(C+1)),S.setX(C+1,U)}b.setIndex(S)}P.fistL=g(new ut(b,d.fist)),P.fistR=g(new ut(y,d.fist));let B=r.scene,X={},F=new Set;B.traverse(A=>{X[A.name]=A,A.isMesh&&(A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,F.add(A.material))});let V=new Map([...F].map(A=>[A,A.opacity])),R=-1,G=A=>{if(A!==R){R=A,B.visible=A>.01;for(let O of F){let S=A<1;O.transparent!==S&&(O.transparent=S,O.needsUpdate=!0),O.opacity=V.get(O)*A}B.traverse(O=>{O.isMesh&&(O.castShadow=A>.5)})}},ee={belly:"pelvis",chest:"belly",neck:"chest",head:"neck"};for(let A of"LR")Object.assign(ee,{["uarm"+A]:"chest",["farm"+A]:"uarm"+A,["hand"+A]:"farm"+A,["thigh"+A]:"pelvis",["shin"+A]:"thigh"+A,["foot"+A]:"shin"+A});let H=new ie(1,1,1),Z=new ie,J=new Bt,W=new Bt,se=new Qe,te={},N={bones:h.map(()=>new ie),robot:new ie};function Q(A,O,S,C,U){let z=A.a,$=f*3;for(let me=0;me<f;me++)Z.set(z[me*3],z[me*3+1],z[me*3+2]+O),N.bones[me].copy(Z),J.fromArray(z,$+me*4).normalize(),w.bones[me].matrixWorld.compose(Z,J,H);let le=w.bones[D].matrixWorld;$+=f*4;for(let me of["sword","fistL","fistR"])P[me].position.set(z[$],z[$+1],z[$+2]+O),P[me].quaternion.fromArray(z,$+3).normalize(),$+=7;let oe=$;$+=3;for(let me of C)te[me]=(te[me]??=new Bt).fromArray(z,$).normalize(),$+=4;for(let me of C){let ge=ee[me];ge?X[me].quaternion.copy(W.copy(te[ge]).invert().multiply(te[me])):(X[me].quaternion.copy(te[me]),X[me].position.set(z[oe],z[oe+1],z[oe+2]+S),N.robot.copy(X[me].position))}w.bones[f].matrixWorld.copy(w.bones[I].matrixWorld),U&&(se.makeTranslation(z[$],z[$+1],z[$+2]),w.bones[f].matrixWorld.multiply(se));let ce=A.c;for(let me=0;me<v.length;me++){let ge=E.bones[me].matrixWorld;if(U){let K=me*7;Z.set(ce[K]/5e3,ce[K+1]/5e3,ce[K+2]/5e3+O),J.set(ce[K+3],ce[K+4],ce[K+5],ce[K+6]).normalize(),ge.compose(Z,J,H)}else ge.multiplyMatrices(le,se.makeTranslation(v[me].x-u[D].x,v[me].y-u[D].y,v[me].z-u[D].z))}return w.update(),E.update(),N}return{group:c,robot:B,set:Q,fade:G,bones:h,NB:f,parts:P,mat:d,rn:X}}var uu="./swordswoman-fight/",Yd="./swordswoman/";var Os=[{id:"combo",key:"J",name:"Combo",hint:"press again to go on",leave:.4},{id:"slash",key:"K",name:"Overhead",leave:.46},{id:"cuts",key:"L",name:"Two cuts",hint:"press again for the second",leave:.4},{id:"thrust",key:"U",name:"Thrust",leave:.34},{id:"sweep",key:"I",name:"Sweep",leave:.3},{id:"low",key:"O",name:"Diagonal",leave:.34}],hn={back:.5,on:.62,robot:.18,speed:4.2,turn:14,from:.05,until:.035,see:4.2,round:1.9},Kd=.48,yn={speed:1.45,run:3.7,gain:9,stop:11,turn:10,period:[.94,.6],duty:[.62,.36],lift:[.075,.13],heel:[26,52],toe:[15,9]},Ln={stand:2.05,near:1.55,walk:1.05,gap:.98,wait:[1,2.1],lie:[.7,1.1],enter:5.2,lunge:[.45,1.2]},Zd={high:{at:[-4.9,5.9,-3.9],to:[0,.55,.5],fov:24},close:{back:2.2,side:3.05,up:1,look:.84,on:.95,fov:40}},Gn={time:.1,steps:26,from:.62,tip:1.1,speed:[9,20],color:16718356,alpha:.55},Jd={cut:[[1,.62,.28],[1,.25,.05],16756848,.75,3],thrust:[[1,.75,.4],[1,.3,.08],16763024,1,4],kick:[[.93,.94,.97],[.7,.72,.78],15265012,.5,0],land:[[.5,.52,.58],[.42,.44,.5],11186363,0,0],hurt:[[1,.5,.2],[1,.2,.05],16744512,.8,3]},Fs={cut:70,kick:34,thrust:100,land:50,hurt:60,life:.5,speed:5.5,drag:5,fall:7},Zl={cut:.022,kick:.03,thrust:.036,land:.018,hurt:.03,time:.22};var st=(i,e,t)=>Math.min(t,Math.max(e,i)),mt=i=>(i=st(i,0,1),i*i*(3-2*i)),wt=(i,e,t)=>i+(e-i)*t,Mn=Math.PI/180,He=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],Ve=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],Wt=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],un=(i,e,t)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],tn=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],ft=i=>Math.hypot(i[0],i[1],i[2]),vn=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],ni=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t],xt=i=>{let e=ft(i)||1e-9;return[i[0]/e,i[1]/e,i[2]/e]},Ie=(i,e)=>[i[3]*e[0]+i[0]*e[3]+i[1]*e[2]-i[2]*e[1],i[3]*e[1]-i[0]*e[2]+i[1]*e[3]+i[2]*e[0],i[3]*e[2]+i[0]*e[1]-i[1]*e[0]+i[2]*e[3],i[3]*e[3]-i[0]*e[0]-i[1]*e[1]-i[2]*e[2]],vt=i=>[-i[0],-i[1],-i[2],i[3]],bn=i=>{let e=Math.hypot(i[0],i[1],i[2],i[3])||1e-9;return[i[0]/e,i[1]/e,i[2]/e,i[3]/e]},Pe=(i,e)=>{let t=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*e[2]-s*e[1]),o=2*(s*e[0]-t*e[2]),l=2*(t*e[1]-n*e[0]);return[e[0]+r*a+n*l-s*o,e[1]+r*o+s*a-t*l,e[2]+r*l+t*o-n*a]},Bn=(i,e,t)=>{let n=i[0]*e[0]+i[1]*e[1]+i[2]*e[2]+i[3]*e[3],s=1;n<0&&(n=-n,s=-1);let r=1-t,a=t;if(n<.9995){let o=Math.acos(n),l=Math.sin(o);r=Math.sin(r*o)/l,a=Math.sin(t*o)/l}return a*=s,bn([i[0]*r+e[0]*a,i[1]*r+e[1]*a,i[2]*r+e[2]*a,i[3]*r+e[3]*a])},vi=(i,e)=>{let t=Math.sin(e/2);return[i[0]*t,i[1]*t,i[2]*t,Math.cos(e/2)]},Sn=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],Ot=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Ua=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],ii=i=>{let e=i[3]<0?-1:1,t=Math.hypot(i[0],i[1],i[2]),n=t<1e-7?2*e:2*Math.atan2(t,i[3]*e)/t*e;return[i[0]*n,i[1]*n,i[2]*n]},Bi=i=>{let e=ft(i);return e<1e-7?[i[0]/2,i[1]/2,i[2]/2,1]:vi(Wt(i,1/e),e)},Ur=(i,e)=>{let t=vn(i,e),n=tn(i,e);return n<-.99999?vi(xt(vn(i,Math.abs(i[0])<.8?[1,0,0]:[0,1,0])),Math.PI):bn([t[0],t[1],t[2],1+n])},Ft=i=>(i=(i+Math.PI)%(2*Math.PI),(i<0?i+2*Math.PI:i)-Math.PI),Jl=i=>{let e=Pe(i,[0,0,1]);return Math.hypot(e[0],e[2])>.2?Math.atan2(e[0],e[2]):Math.atan2(-Pe(i,[0,1,0])[0],-Pe(i,[0,1,0])[2])},Oa=(i,e,t)=>{let n=i[0]+e[1]+t[2],s;return n>0?(s=.5/Math.sqrt(n+1),[(e[2]-t[1])*s,(t[0]-i[2])*s,(i[1]-e[0])*s,.25/s]):i[0]>e[1]&&i[0]>t[2]?(s=2*Math.sqrt(1+i[0]-e[1]-t[2]),[.25*s,(e[0]+i[1])/s,(t[0]+i[2])/s,(e[2]-t[1])/s]):e[1]>t[2]?(s=2*Math.sqrt(1+e[1]-i[0]-t[2]),[(e[0]+i[1])/s,.25*s,(t[1]+e[2])/s,(t[0]-i[2])/s]):(s=2*Math.sqrt(1+t[2]-i[0]-e[1]),[(t[0]+i[2])/s,(t[1]+e[2])/s,.25*s,(i[1]-e[0])/s])},$l=(i,e)=>{let t=xt(un(e,i,-tn(e,i)));return Oa(i,t,vn(i,t))},Fa=(i,e,t,n,s)=>{let r=Ve(e,i),a=st(ft(r),Math.abs(t-n)+1e-4,t+n-1e-5);r=xt(r);let o=(t*t-n*n+a*a)/(2*a),l=xt(un(s,r,-tn(s,r)));return un(un(i,r,o),l,Math.sqrt(Math.max(0,t*t-o*o)))};function Or(i,e,t,n){let s=Ve(e,i),r=Ve(n,t),a=Ve(i,t),o=tn(s,s),l=tn(r,r),c=tn(r,a),h,f;if(l<1e-9)f=0,h=st(-tn(s,a)/o,0,1);else{let p=tn(s,a),_=tn(s,r),d=o*l-_*_;h=d>1e-9?st((_*c-p*l)/d,0,1):0,f=(_*h+c)/l,f<0?(f=0,h=st(-p/o,0,1)):f>1&&(f=1,h=st((_-p)/o,0,1))}let u=un(i,s,h);return[ft(Ve(u,un(t,r,f))),u,h]}var Mt=29,Ut=Mt*7+21,zi=60;function $d(i,e){let t=new Int16Array(e),n={};for(let[s,r]of Object.entries(i)){if(s==="cloak")continue;let a=r.frames,o=new Float32Array(a*Ut);for(let l=0;l<o.length;l++){let c=l%Ut,h=c<Mt*3||c>=Mt*7&&(c-Mt*7)%7<3;o[l]=t[r.at+l]/(h?5e3:32e3)}n[s]={name:s,n:a,a:o,time:(a-1)/zi,hits:r.hits,stops:r.stops}}return n}function jd(i,e){let t=[];for(let n of e){let s=[],r=!1;for(let a=0;a<i.n;a++){let o=a*Ut+n*3,l=Math.max(0,a-1)*Ut+n*3,c=Math.min(i.n-1,a+1)*Ut+n*3,h=Math.hypot(i.a[c]-i.a[l],i.a[c+2]-i.a[l+2])*30,f=h<.3&&i.a[o+1]<.045;f&&!r&&s.push([a/zi,a/zi]),f&&(s.at(-1)[1]=a/zi),r=f}t.push(s.filter(([a,o])=>o-a>.05))}return t}function Ba(i,e,t){let n=st(e*zi,0,i.n-1),s=Math.min(i.n-2,Math.floor(n)),r=n-s,a=s*Ut,o=i.a;for(let l=0;l<Ut;l++)t[l]=o[a+l]+(o[a+Ut+l]-o[a+l])*r;for(let l=Mt*3;l<Ut;l+=l<Mt*7?4:7){let c=l>=Mt*7?l+3:l,h=Math.hypot(t[c],t[c+1],t[c+2],t[c+3])||1;t[c]/=h,t[c+1]/=h,t[c+2]/=h,t[c+3]/=h}return t}var Qd=["pelvis","spine","chest","neck","head","clavL","clavR"],Uy={spine:"pelvis",chest:"spine",neck:"chest",head:"neck",clavL:"chest",clavR:"chest",uarmL:"clavL",uarmR:"clavR",thighL:"pelvis",thighR:"pelvis"},Oy=[["shH","clav","uarm"],["elH","uarm","farm"],["knH","thigh","shin"]],Nt={pel:0,rot:1,sp:8,sr:9,elL:10,elR:11,knL:12,knR:13,twist:14,fistP:17,fistR:18,wrist:19,gripP:20,gripR:21,wristR:22},za=24;function ep(i){let e=Object.fromEntries(i.bones.map((te,N)=>[te,N])),t=i.bones.map((te,N)=>i.rest[N]??i.rest[te]),n=te=>t[e[te]],s=(te,N)=>ft(Ve(n(te),n(N))),r=s("uarmL","farmL"),a=s("farmL","handL"),o=s("thighL","shinL"),l=s("shinL","footL"),c={L:Ve(n("footL"),n("toeL")),R:Ve(n("footR"),n("toeR"))},h=(te,N)=>{let Q=(typeof N=="number"?N:e[N])*3;return[te[Q],te[Q+1],te[Q+2]]},f=(te,N)=>{let Q=Mt*3+(typeof N=="number"?N:e[N])*4;return[te[Q],te[Q+1],te[Q+2],te[Q+3]]},u=(te,N=0)=>{let Q=Mt*7+N*7;return[te[Q],te[Q+1],te[Q+2]]},p=(te,N=0)=>{let Q=Mt*7+N*7+3;return[te[Q],te[Q+1],te[Q+2],te[Q+3]]},_=new Float64Array(za*3),d=new Float64Array(za*3),g=new Float64Array(za).fill(14),m=te=>[_[te*3],_[te*3+1],_[te*3+2]],I=new Float32Array(Ut),D=new Float32Array(Ut),v=new Float32Array(Ut),w=1/60,E=0,P=(te,N)=>I.set(N,(typeof te=="number"?te:e[te])*3),y=(te,N)=>I.set(N,Mt*3+(typeof te=="number"?te:e[te])*4);function b(te,N){let Q=Ot(-N.yaw),A=z=>Pe(Q,[z[0]-N.x,z[1],z[2]-N.z]),O=z=>Ie(Q,z),S=h(te,"chest"),C=vt(f(te,"chest")),U=h(te,"pelvis");return{pel:A(U),rot:Qd.map(z=>O(f(te,z))),sp:Pe(C,Ve(u(te),S)),sr:Ie(C,p(te)),el:["L","R"].map(z=>Pe(C,Ve(h(te,"farm"+z),S))),kn:["L","R"].map(z=>Pe(Q,Ve(h(te,"shin"+z),U)))}}let B={x:0,z:0,yaw:0};function X(te,N,Q,A=14){if(!E)return;g.fill(A);let O=b(I,Q),S=b(D,Q),C=b(te,B),U=b(N,B),z=w,$=(le,oe,ce)=>{for(let me=0;me<3;me++)_[le*3+me]=oe[me],d[le*3+me]=st((oe[me]-ce[me])/z,-14,14)};$(Nt.pel,Ve(O.pel,C.pel),Ve(S.pel,U.pel));for(let le=0;le<7;le++)$(Nt.rot+le,ii(Ie(O.rot[le],vt(C.rot[le]))),ii(Ie(S.rot[le],vt(U.rot[le]))));$(Nt.sp,Ve(O.sp,C.sp),Ve(S.sp,U.sp)),$(Nt.sr,ii(Ie(O.sr,vt(C.sr))),ii(Ie(S.sr,vt(U.sr))));for(let[le,oe]of["L","R"].entries())$(Nt["el"+oe],Ve(O.el[le],C.el[le]),Ve(S.el[le],U.el[le])),$(Nt["kn"+oe],Ve(O.kn[le],C.kn[le]),Ve(S.kn[le],U.kn[le]));for(let le=Nt.twist;le<za;le++)for(let oe=0;oe<3;oe++)_[le*3+oe]=d[le*3+oe]=0;F=!0}let F=!1,V={L:0,R:0},R=["uarmL","farmL","uarmR","farmR","thighL","shinL","thighR","shinR"],G={};function ee(te){for(let N=0;N<za;N++){let Q=g[N],A=Math.exp(-Q*te);for(let O=N*3;O<N*3+3;O++){let S=d[O]+Q*_[O];_[O]=(_[O]+S*te)*A,d[O]=(d[O]-S*Q*te)*A}}}let H={};function Z(te,N,Q,A,O,S){let C=xt(Ve(N.wr,N.sh)),U=le=>un(le,C,-tn(le,C)),z=xt(He(U(Q),[1e-6,0,0])),$=z;if(H[te]&&E){let le=xt(He(U(Pe(O,H[te])),[1e-6,0,0])),oe=Math.atan2(tn(vn(le,z),C),tn(z,le)),ce=(te[0]==="k"?15:24)*S;Math.abs(oe)>ce&&($=Pe(vi(C,Math.sign(oe)*ce),le))}return H[te]=Pe(vt(O),$),$}function J(te,N,Q,A){E&&(v.set(D),D.set(I)),ee(A),w=A;let O=Ot(-N.yaw),S=T=>h(te,T),C=T=>f(te,T),U={},z={};Qd.forEach((T,q)=>{U[T]=bn(Ie(Bi(m(Nt.rot+q)),C(T)))});let $=He(S("pelvis"),m(Nt.pel)),le={},oe=T=>He($,Pe(U.pelvis,Pe(vt(C("pelvis")),Ve(S("thigh"+T),S("pelvis")))));for(let T of"LR"){let q=Q[T];le[T]={ball:Pe(O,[q.ball[0]-N.x,q.ball[1],q.ball[2]-N.z]),q:Ie(O,q.q),toe:Ie(O,q.toe),air:q.air}}let ce=(o+l)*.997,me=(T,q)=>He(T.ball,Pe(q?Ie(T.q,Sn(q)):T.q,c[T.s]));for(let T of"LR"){let q=le[T],xe=oe(T);q.s=T;let de=0,re=.8;if(ft(Ve(me(q,0),xe))<=ce*.999)re=0;else if(ft(Ve(me(q,re),xe))<ce*.999)for(let ae=0;ae<10;ae++){let ye=(de+re)/2;ft(Ve(me(q,ye),xe))>ce*.999?de=ye:re=ye}V[T]+=(re-V[T])*(1-Math.exp(-26*A)),V[T]<1e-4&&(V[T]=0),q.qq=V[T]?Ie(q.q,Sn(V[T])):q.q,q.an=me(q,V[T])}for(let T=0;T<4;T++)for(let q of"LR"){let xe=le[q],de=oe(q),re=ft(Ve(xe.an,de));re>ce&&($=un($,xt(Ve(xe.an,de)),re-ce))}P("pelvis",$),z.pelvis=$;for(let T of["spine","chest","neck","head","clavL","clavR"]){let q=Uy[T];z[T]=He(z[q],Pe(U[q],Pe(vt(C(q)),Ve(S(T),S(q)))))}let ge=U.chest,K=z.chest,pe=vt(C("chest")),ve=S("chest"),Se=He(K,Pe(ge,He(Pe(pe,Ve(u(te),ve)),m(Nt.sp)))),he=bn(Ie(ge,Ie(Bi(m(Nt.sr)),Ie(pe,p(te)))));if(ft(m(Nt.sp))+ft(m(Nt.sr))>.001&&He(Se,Pe(he,[0,1.1,0]))[1]<.03){let q=Pe(he,[0,1,0]),xe=xt([q[0],0,q[2]]),de=st((.03-Se[1])/1.1,-1,1),re=Math.sqrt(1-de*de);he=bn(Ie(Ur(q,[xe[0]*re,de,xe[2]*re]),he))}let k=vt(p(te)),be=u(te),we=mt(ft(Ve(u(te,1),He(be,Pe(p(te),[0,-.062,0]))))/.16),L={};for(let T=0;T<3;T++){let q=[0,0,0];for(let[xe,de]of["L","R"].entries()){let re=u(te,1+xe),ae=p(te,1+xe),ye=He(Se,Pe(he,Pe(k,Ve(re,be)))),Ae=Ie(he,Ie(k,ae));de==="L"&&we>0&&(ye=ni(ye,He(K,Pe(ge,Pe(pe,Ve(re,ve)))),we),Ae=Bn(Ae,Ie(ge,Ie(pe,ae)),we));{let j=de==="L",Le=j?ge:he,Me=j?Nt.fistP:Nt.gripP,Ne=j?Nt.fistR:Nt.gripR,Be=j?1:2,Ee=vt(Le);if(F&&E&&!T){let Tt=Pe(Ee,Ve(Pe(O,Ve(u(D,Be),[N.x,0,N.z])),ye)),gt=ii(Ie(Ie(Ee,Ie(O,p(D,Be))),vt(Ie(Ee,Ae))));for(let Qt=0;Qt<3;Qt++)_[Me*3+Qt]=Tt[Qt],_[Ne*3+Qt]=gt[Qt]}let Ze=m(Me),qe=m(Ne);ft(Ze)+ft(qe)>1e-4&&(ye=He(ye,Pe(Le,Ze)),Ae=Ie(Le,Ie(Bi(qe),Ie(Ee,Ae))))}let Te=Pe(vt(ae),Ve(S("hand"+de),re));{let j=de==="L"?1:2,Le=de==="L"?Nt.wrist:Nt.wristR;if(F&&E&&!T){let Me=Ve(Pe(vt(p(D,j)),Ve(h(D,"hand"+de),u(D,j))),Te);for(let Ne=0;Ne<3;Ne++)_[Le*3+Ne]=Me[Ne]}Te=He(Te,m(Le))}let Ce=He(ye,Pe(Ae,Te)),De="clav"+de,Fe=He(z[De],Pe(U[De],Pe(vt(C(De)),Ve(S("uarm"+de),S(De))))),Xe=ft(Ve(Ce,Fe))-(r+a)*.9985;if(L[de]={fp:ye,fr:Ae,wr:Ce,sh:Fe},Xe>0&&de==="L"&&(we>.5||ft(m(Nt.fistP))>.04)){let j=Wt(xt(Ve(Fe,Ce)),Xe);L[de].wr=He(Ce,j),L[de].fp=He(ye,j)}Xe>0&&!(de==="L"&&(we>.5||ft(m(Nt.fistP))>.04))&&(q=un(q,xt(Ve(Fe,Ce)),Xe))}if(ft(q)<1e-4)break;Se=He(Se,q)}let x=(T,q,xe,de,re,ae)=>{let ye=xt(Ve(S(q),S(T))),Ae=xt(Ve(de,xe)),Te=Ie(Ur(ye,Ae),C(T)),Ce=R.indexOf(T),De=Nt.twist*3+Ce;if(F&&E){let Fe=Ie(O,f(D,T)),Xe=Ie(Fe,vt(Te)),j=2*Math.atan2(Xe[0]*Ae[0]+Xe[1]*Ae[1]+Xe[2]*Ae[2],Xe[3]);_[De]=st(Ft(j),-1.6,1.6),d[De]=0}return Math.abs(_[De])>1e-4&&(Te=Ie(vi(Ae,_[De]),Te)),bn(Te)};for(let T of"LR"){let q=L[T],xe=He(K,Pe(ge,He(Pe(pe,Ve(S("farm"+T),ve)),m(Nt["el"+T])))),de=Fa(q.sh,q.wr,r,a,Z(T,q,Ve(xe,Wt(He(q.sh,q.wr),.5)),K,ge,A));P("uarm"+T,q.sh),P("farm"+T,de),P("hand"+T,q.wr),U["uarm"+T]=x("uarm"+T,"farm"+T,q.sh,de),U["farm"+T]=x("farm"+T,"hand"+T,de,q.wr),U["hand"+T]=bn(Ie(U["farm"+T],Ie(vt(C("farm"+T)),C("hand"+T)))),z["uarm"+T]=q.sh,z["farm"+T]=de,I.set(q.fp,Mt*7+(T==="L"?7:14)),I.set(q.fr,Mt*7+(T==="L"?10:17));let re=le[T],ae=oe(T),ye=He($,Ve(S("shin"+T),S("pelvis"))),Ae=He(S("toe"+T),Pe(C("foot"+T),c[T])),Te=Wt(Ve(Ve(re.an,Ae),Ve($,S("pelvis"))),.5),Ce=He(ye,Te),De=Nt["kn"+T];if(F&&E){let Xe=Pe(O,Ve(h(D,"shin"+T),[N.x,0,N.z]));for(let j=0;j<3;j++)_[De*3+j]=Xe[j]-Ce[j]}let Fe=Fa(ae,re.an,o,l,Z("k"+T,{sh:ae,wr:re.an},Ve(He(Ce,m(De)),Wt(He(ae,re.an),.5)),$,U.pelvis,A));P("thigh"+T,ae),P("shin"+T,Fe),P("foot"+T,re.an),P("toe"+T,re.ball),U["thigh"+T]=x("thigh"+T,"shin"+T,ae,Fe),U["shin"+T]=x("shin"+T,"foot"+T,Fe,re.an),U["foot"+T]=re.qq??re.q,U["toe"+T]=re.toe,z["thigh"+T]=ae,z["shin"+T]=Fe;for(let[Xe,j,Le]of Oy)P(Xe+T,z[Le+T]),y(Xe+T,Bn(U[j+T],U[Le+T],.5));P("hiH"+T,ae),y("hiH"+T,Bn(U.pelvis,U["thigh"+T],.5))}F=!1;for(let T in z)!T.startsWith("th")&&!T.startsWith("sh")&&!/arm/.test(T)&&P(T,z[T]);for(let T in U)y(T,U[T]);I.set(Se,Mt*7),I.set(he,Mt*7+3);let Y=Ot(N.yaw);for(let T=0;T<Mt;T++){let q=Pe(Y,h(I,T));P(T,[q[0]+N.x,q[1],q[2]+N.z]),y(T,Ie(Y,f(I,T)))}for(let T=0;T<3;T++){let q=Pe(Y,u(I,T)),xe=Mt*7+T*7;I.set([q[0]+N.x,q[1],q[2]+N.z],xe),I.set(Ie(Y,p(I,T)),xe+3)}return E||(D.set(I),v.set(I),E=1),I}return{pose:J,change:X,out:I,last:D,P:te=>h(I,te),Q:te=>f(I,te),I:e,ANK:c,blade:(te=I)=>[u(te),p(te)],feetOf:(te,N)=>({ball:h(te,"toe"+N),q:f(te,"foot"+N),toe:f(te,"toe"+N)}),bp:h,left:()=>ft(m(Nt.pel))}}var jl={stance:3.2,words:2.3,video:2.9,combo:3.1,hurt:2.4},Ql={words:{start:0,shift:.22,lift:.46,top:.7,go:.8,over:.88,hit:.96,low:1.05,drag:1.16,sag:1.3,push:1.52,back:1.8,end:2.16,stepOff:.72,stepOn:.94,homeOff:1.46,homeOn:1.74},video:{start:0,brace:.123,raise:.247,high:.37,past:.525,back:.679,hang:.895,coil:1.08,go:1.205,over:1.289,fall:1.373,hit:1.456,low:1.54,bite:1.591,sag:1.746,gather:1.9,lift:2.06,pull:2.251,turn:2.411,ready:2.602,backOff:0,backOn:.154,passOff:1.08,passOn:1.456,pivotOff:1.08,pivotOn:1.498,homeOff:2.028,homeOn:2.347,unpivotOff:2.347,unpivotOn:2.634,end:2.9},combo:{start:0,lift:.143,high:.215,back:.323,coil:.43,go:.514,over:.599,hit1:.683,low:.768,drag:.905,turn:1.033,loop:1.128,draw:1.214,load:1.339,swing:1.41,lash:1.452,hit2:1.493,past:1.535,reach:1.66,hold:1.789,ease:1.9,drop:2.12,sweep:2.34,round:2.56,ready:2.8,passOff:.287,passOn:.641,pivotOff:.323,pivotOn:.683,spinOff:1.267,spinOn:1.535,followOff:1.303,followOn:1.577,unspinOff:1.94,unspinOn:2.66,homeOff:2.18,homeOn:2.7,end:3.1},hurt:{start:0,knock:.05,snap:.11,arch:.18,fling:.3,fold:.42,stagger:.55,sink:.7,low:.85,hold:1.05,rise:1.24,push:1.48,pass:1.67,set:1.9,ready:2.15,backOff:.24,backOn:.52,turnOff:.46,turnOn:.74,homeOff:1.48,homeOn:1.9,unturnOff:1.84,unturnOn:2.18,end:2.4}},tp={hips:0,chest:.035,head:.05,arms:.065,blade:.095};var Xt={px:0,py:-.075,pz:0,hy:-28,hp:4,hr:0,cy:-16,cp:6,cr:0,ly:0,lp:3,ga:38,gz:-6,gr:.43,be:50,ba:9,tilt:0,dr:.1,el:0,er:0,lh:0,rh:14},ki={L:{x:.11,z:.27,yaw:8},R:{x:-.13,z:-.21,yaw:-38}},np={words:1,video:0,combo:0,hurt:0},Fy={keys:[{at:"start",...Xt},{at:"shift",pz:-.07,py:-.1,hy:-36,cy:-30,cp:2,ga:53,gr:.44,be:61,gz:-6,ba:8,dr:.1,tilt:1,el:3,er:0},{at:"lift",pz:-.1,py:-.1,hy:-42,cy:-38,cp:-6,lp:-2,ga:110,gr:.46,be:96,ba:2,el:17,er:15,lh:18,rh:6,tilt:7,gz:-7,dr:.1},{at:"top",pz:-.09,py:-.05,hy:-38,cy:-34,cp:-14,lp:0,ga:168,gr:.47,be:210,ba:-2,el:23,er:24,lh:0,rh:6,tilt:26,gz:-6,dr:.11},{at:"go",pz:.04,py:-.05,hy:-14,cy:-22,cp:-8,ga:170,gr:.46,be:200,tilt:25},{at:"over",pz:.15,py:-.09,hy:0,cy:-6,cp:10,ga:140,gr:.48,be:122,tilt:16},{at:"hit",pz:.22,py:-.14,hy:8,cy:6,cp:26,lp:12,ga:92,gr:.53,be:22,ba:0,el:0,er:0,rh:34,tilt:0},{at:"low",pz:.25,py:-.18,hy:12,cy:12,cp:38,ga:51,gr:.55,be:-13,ba:2,rh:42,gz:-10,dr:.12,tilt:-1,el:4,er:-1},{at:"drag",pz:.27,py:-.2,hy:13,cy:15,cp:36,lp:14,ga:39,gr:.5,be:-14,rh:46,gz:-6,ba:2,dr:.1,tilt:0,el:0,er:0},{at:"sag",pz:.28,py:-.19,hy:12,cy:14,cp:36,ga:38,gr:.48,be:-9,ba:4,gz:-6,dr:.1,tilt:0,el:0,er:0},{at:"push",pz:.16,py:-.15,hy:-4,cy:4,cp:30,lp:8,ga:38,gr:.45,be:6,rh:24,gz:-6,ba:5,dr:.1,tilt:0,el:0,er:0},{at:"back",pz:.02,py:-.1,hy:-24,cy:-12,cp:12,lp:4,ga:39,gr:.43,be:36,ba:9},{at:"end",...Xt}],steps:[{foot:"L",off:"stepOff",on:"stepOn",x:.1,z:.6,yaw:4,lift:.09},{foot:"L",off:"homeOff",on:"homeOn",...ki.L,lift:.06}]},By={keys:[{at:"start",...Xt},{at:"brace",px:-.04,py:-.07,pz:-.04,hy:-37,hp:7,hr:0,cy:-30,cp:10,cr:-2,ly:2,lp:8,ga:47,gz:-10,gr:.47,be:56,ba:5,el:-3,er:4},{at:"raise",px:-.01,py:-.06,pz:-.1,hy:-42,hp:6,hr:-1,cy:-40,cp:9,cr:1,ly:6,lp:6,ga:51,gz:-21,gr:.44,be:84,ba:4,el:-16,er:7,tilt:5},{at:"high",px:.05,py:-.04,pz:-.12,hy:-47,hp:4,hr:-1,cy:-51,cp:9,cr:-1,ly:2,lp:4,ga:74,gz:-17,gr:.45,be:94,ba:-3,el:-30,er:12,tilt:12},{at:"past",px:.07,py:-.04,pz:-.14,hy:-47,hp:1,hr:0,cy:-49,cp:4,cr:2,ly:0,lp:2,ga:112,gz:-10,gr:.47,be:140,ba:-5,el:-20,er:9,tilt:24},{at:"back",px:.06,py:-.05,pz:-.14,hy:-34,hp:2,hr:1,cy:-37,cp:3,cr:-3,ly:0,lp:0,ga:155,gz:-2,gr:.47,be:171,ba:-11,el:-2,er:5,tilt:26},{at:"hang",px:.01,py:-.07,pz:-.14,hy:-29,hp:2,hr:1,cy:-24,cp:6,cr:-3,ly:2,lp:2,ga:170,gz:-2,gr:.45,be:230,ba:-3,el:4,er:9,tilt:25,dr:.09},{at:"coil",px:-.12,py:-.11,pz:-.06,hy:-22,hp:2,hr:0,cy:-15,cp:11,cr:-6,ly:1,lp:6,ga:166,gz:2,gr:.45,be:222,ba:6,el:4,er:8,tilt:25,dr:.12},{at:"go",px:-.14,py:-.12,pz:.02,hy:-2,hp:1,hr:0,cy:-9,cp:15,cr:-6,ly:3,lp:10,ga:149,gz:12,gr:.49,be:178,ba:12,el:6,er:5,tilt:22,dr:.11},{at:"over",px:-.15,py:-.12,pz:.07,hy:14,hp:2,hr:-1,cy:1,cp:21,cr:-5,ly:2,lp:14,ga:122,gz:7,gr:.53,be:126,ba:6,el:7,er:2,tilt:10},{at:"fall",px:-.17,py:-.1,pz:.14,hy:30,hp:2,hr:-1,cy:19,cp:24,cr:-4,ly:4,lp:17,ga:83,gz:11,gr:.56,be:65,ba:2,el:4,er:2,tilt:4},{at:"hit",px:-.2,py:-.15,pz:.27,hy:46,hp:2,hr:-1,cy:33,cp:31,cr:-1,ly:6,lp:20,ga:52,gz:0,gr:.59,be:6,ba:3,el:3,er:1,tilt:0},{at:"low",px:-.22,py:-.19,pz:.36,hy:57,hp:2,hr:-1,cy:39,cp:39,cr:3,ly:8,lp:24,ga:35,gz:-4,gr:.56,be:-23,ba:-2,el:2,er:1,dr:.1,tilt:1},{at:"bite",px:-.22,py:-.22,pz:.41,hy:63,hp:7,hr:1,cy:41,cp:50,cr:6,ly:9,lp:26,ga:35,gz:-5,gr:.56,be:-26,ba:-6,el:-1,er:1,dr:.09,tilt:0},{at:"sag",px:-.17,py:-.19,pz:.42,hy:59,hp:12,hr:-1,cy:41,cp:50,cr:6,ly:9,lp:22,ga:34,gz:-6,gr:.55,be:-23,ba:-5,el:-6,er:3,dr:.11,tilt:0},{at:"gather",px:-.15,py:-.12,pz:.38,hy:47,hp:2,hr:-1,cy:37,cp:49,cr:7,ly:8,lp:20,ga:33,gz:-7,gr:.56,be:-24,ba:-2,el:0,er:1,dr:.1,tilt:0},{at:"lift",px:-.08,py:-.07,pz:.2,hy:41,hp:0,hr:-2,cy:30,cp:34,cr:5,ly:6,lp:16,ga:36,gz:-7,gr:.56,be:-26,ba:5,el:3,er:0,dr:.1,tilt:0},{at:"pull",px:-.06,py:-.02,pz:.09,hy:25,hp:2,hr:2,cy:14,cp:23,cr:-1,ly:4,lp:12,ga:38,gz:-2,gr:.54,be:-3,ba:10,el:-3,er:-5},{at:"turn",px:-.09,py:-.03,pz:-.01,hy:-11,hp:3,hr:4,cy:-11,cp:14,cr:2,ly:2,lp:8,ga:52,gz:2,gr:.52,be:27,ba:11,el:-6,er:-1},{at:"ready",px:-.08,py:-.03,pz:-.05,hy:-29,hp:1,hr:1,cy:-28,cp:7,cr:0,ly:1,lp:5,ga:50,gz:-2,gr:.48,be:48,ba:13,el:-2,er:-4},{at:"end",...Xt}],steps:[{foot:"R",off:"backOff",on:"backOn",x:-.11,z:-.36,yaw:-38,lift:.04},{foot:"R",off:"passOff",on:"passOn",x:-.05,z:.84,yaw:30,lift:.11},{foot:"R",off:"homeOff",on:"homeOn",...ki.R,lift:.07},{foot:"L",off:"pivotOff",on:"pivotOn",x:.14,z:.2,yaw:55,lift:.035,tip:6},{foot:"L",off:"unpivotOff",on:"unpivotOn",...ki.L,lift:.035,tip:6}]},zy={keys:[{at:"start",...Xt},{at:"lift",px:-.08,py:-.07,pz:-.02,hy:-38,hp:6,hr:0,cy:-38,cp:7,cr:-2,ly:2,lp:6,ga:60,gz:-12,gr:.45,be:77,ba:-2,el:-8,er:6,tilt:4},{at:"high",px:-.08,py:-.08,pz:.01,hy:-41,hp:8,hr:0,cy:-45,cp:9,cr:-4,ly:3,lp:4,ga:86,gz:-17,gr:.46,be:110,ba:-8,el:-13,er:6,tilt:14},{at:"back",px:-.09,py:-.09,pz:.07,hy:-37,hp:7,hr:0,cy:-44,cp:10,cr:-6,ly:2,lp:3,ga:134,gz:-11,gr:.45,be:153,ba:-14,el:-2,er:6,tilt:20},{at:"coil",px:-.08,py:-.09,pz:.13,hy:-21,hp:7,hr:-1,cy:-35,cp:14,cr:-4,ly:2,lp:6,ga:138,gz:-9,gr:.5,be:159,ba:-9,el:-3,er:3,tilt:20},{at:"go",px:-.1,py:-.09,pz:.19,hy:3,hp:6,hr:0,cy:-12,cp:13,cr:1,ly:3,lp:8,ga:114,gz:-4,gr:.52,be:128,ba:5,el:-12,er:2,tilt:14},{at:"over",px:-.12,py:-.08,pz:.26,hy:23,hp:3,hr:0,cy:6,cp:9,cr:5,ly:4,lp:10,ga:74,gz:-10,gr:.54,be:54,ba:-16,el:-14,er:1,tilt:9},{at:"hit1",px:-.14,py:-.09,pz:.32,hy:38,hp:2,hr:0,cy:22,cp:8,cr:5,ly:5,lp:12,ga:46,gz:-7,gr:.56,be:-5,ba:16,el:-10,er:0,tilt:4},{at:"low",px:-.15,py:-.12,pz:.35,hy:46,hp:2,hr:1,cy:30,cp:12,cr:4,ly:8,lp:15,ga:36,gz:-14,gr:.56,be:-31,ba:14,el:-6,er:0,tilt:0},{at:"drag",px:-.12,py:-.15,pz:.4,hy:52,hp:2,hr:2,cy:36,cp:20,cr:5,ly:10,lp:16,ga:34,gz:-22,gr:.56,be:-35,ba:-9,el:4,er:1,dr:.05,tilt:0},{at:"turn",px:-.13,py:-.15,pz:.42,hy:51,hp:2,hr:1,cy:35,cp:20,cr:7,ly:10,lp:14,ga:39,gz:-26,gr:.53,be:-25,ba:-23,el:15,er:5,dr:.06,tilt:-2},{at:"loop",px:-.11,py:-.14,pz:.45,hy:47,hp:2,hr:2,cy:27,cp:20,cr:9,ly:10,lp:12,ga:44,gz:-19,gr:.53,be:-14,ba:-64,el:-24,er:9,dr:.06,tilt:-2},{at:"draw",px:-.11,py:-.12,pz:.47,hy:45,hp:1,hr:3,cy:19,cp:18,cr:10,ly:12,lp:10,ga:62,gz:-14,gr:.5,be:-4,ba:-102,el:-3,er:10,dr:.1,tilt:0},{at:"load",px:-.1,py:-.11,pz:.48,hy:55,hp:2,hr:3,cy:16,cp:15,cr:13,ly:20,lp:8,ga:84,gz:6,gr:.53,be:0,ba:-93,el:-8,er:12,dr:.1,tilt:0},{at:"swing",px:-.09,py:-.11,pz:.46,hy:63,hp:2,hr:2,cy:55,cp:12,cr:10,ly:32,lp:8,ga:82,gz:43,gr:.54,be:0,ba:-57,el:-9,er:10,dr:.1,tilt:0},{at:"lash",px:-.09,py:-.1,pz:.46,hy:72,hp:3,hr:2,cy:74,cp:11,cr:9,ly:42,lp:8,ga:81,gz:74,gr:.52,be:0,ba:-28,el:-24,er:9,dr:.07,tilt:0},{at:"hit2",px:-.08,py:-.11,pz:.46,hy:85,hp:2,hr:2,cy:99,cp:9,cr:10,ly:52,lp:8,ga:74,gz:90,gr:.57,be:-1,ba:14,el:-44,er:0,dr:.41,tilt:0},{at:"past",px:-.07,py:-.11,pz:.47,hy:97,hp:2,hr:2,cy:123,cp:7,cr:12,ly:60,lp:8,ga:79,gz:106,gr:.47,be:-3,ba:83,el:10,er:8,dr:.44,tilt:0},{at:"reach",px:-.05,py:-.14,pz:.49,hy:119,hp:2,hr:3,cy:145,cp:7,cr:11,ly:66,lp:8,ga:85,gz:96,gr:.51,be:0,ba:118,el:46,er:17,dr:.47,tilt:0},{at:"hold",px:-.02,py:-.15,pz:.5,hy:124,hp:3,hr:3,cy:138,cp:10,cr:10,ly:62,lp:8,ga:86,gz:112,gr:.54,be:0,ba:159,el:-17,er:1,dr:.3,tilt:0},{at:"ease",px:-.04,py:-.15,pz:.48,hy:121,hp:4,hr:2,cy:143,cp:12,cr:10,ly:52,lp:8,ga:73,gz:117,gr:.56,be:4,ba:161,el:0,er:5,dr:.1,tilt:0},{at:"drop",px:.02,py:-.1,pz:.38,hy:99,hp:5,hr:0,cy:110,cp:21,cr:14,ly:36,lp:10,ga:56,gz:58,gr:.49,be:34,ba:94,el:0,er:26,dr:.11,tilt:0},{at:"sweep",px:.08,py:-.03,pz:.25,hy:67,hp:5,hr:-4,cy:57,cp:25,cr:7,ly:22,lp:10,ga:46,gz:30,gr:.47,be:54,ba:36,el:1,er:2,dr:.1,tilt:1},{at:"round",px:.04,py:-.04,pz:.16,hy:33,hp:3,hr:-3,cy:26,cp:17,cr:1,ly:12,lp:8,ga:44,gz:8,gr:.49,be:50,ba:15,el:0,er:0,dr:.1,tilt:-1},{at:"ready",px:-.01,py:-.06,pz:.07,hy:-9,hp:2,hr:0,cy:-3,cp:11,cr:0,ly:5,lp:5,ga:53,gz:8,gr:.53,be:38,ba:2,el:0,er:3},{at:"end",...Xt}],steps:[{foot:"R",off:"passOff",on:"passOn",x:.02,z:.77,yaw:36,lift:.09},{foot:"R",off:"followOff",on:"followOn",x:.05,z:.82,yaw:68,lift:.035,tip:6},{foot:"R",off:"homeOff",on:"homeOn",...ki.R,lift:.08},{foot:"L",off:"pivotOff",on:"pivotOn",x:.13,z:.21,yaw:50,lift:.035,tip:6},{foot:"L",off:"spinOff",on:"spinOn",x:.13,z:.18,yaw:115,lift:.035,tip:6},{foot:"L",off:"unspinOff",on:"unspinOn",...ki.L,lift:.035,tip:6}]},ky={keys:[{at:"start",...Xt},{at:"knock",px:-.09,py:-.07,pz:-.01,hy:-28,hp:1,hr:-1,cy:-18,cp:-14,cr:-1,ly:3,lp:16,ga:51,gz:-3,gr:.52,be:51,ba:4,el:1,er:-1},{at:"snap",px:-.06,py:-.05,pz:-.01,hy:-24,hp:-7,hr:-2,cy:2,cp:-38,cr:-6,ly:10,lp:-8,ga:70,gz:-2,gr:.52,be:64,ba:-1,el:-8,er:-1},{at:"arch",px:-.02,py:-.04,pz:-.09,hy:-18,hp:-7,hr:-2,cy:10,cp:-44,cr:-9,ly:20,lp:-34,ga:80,gz:5,gr:.51,be:72,ba:4,el:-15,er:0},{at:"fling",px:.04,py:-.07,pz:-.16,hy:-8,hp:6,hr:-1,cy:16,cp:-14,cr:-6,ly:17,lp:-12,ga:72,gz:8,gr:.51,be:60,ba:4,el:-6,er:-1,dr:.1,tilt:0},{at:"fold",px:.02,py:-.1,pz:-.3,hy:-11,hp:14,hr:1,cy:14,cp:10,cr:5,ly:6,lp:14,ga:58,gz:8,gr:.5,be:34,ba:2,el:2,er:-3,dr:.1,tilt:0},{at:"stagger",px:.1,py:-.18,pz:-.45,hy:-6,hp:13,hr:1,cy:12,cp:34,cr:3,ly:-3,lp:30,ga:46,gz:8,gr:.48,be:6,ba:0,el:2,er:0,dr:.1,tilt:0},{at:"sink",px:.14,py:-.2,pz:-.54,hy:6,hp:14,hr:1,cy:14,cp:50,cr:-8,ly:11,lp:36,ga:34,gz:4,gr:.5,be:-16,ba:5,el:0,er:0,dr:.07,tilt:-1},{at:"low",px:.15,py:-.18,pz:-.6,hy:18,hp:13,hr:1,cy:14,cp:54,cr:-11,ly:24,lp:38,ga:30,gz:2,gr:.5,be:-22,ba:7,el:0,er:0,dr:.07,tilt:-1},{at:"hold",px:.13,py:-.12,pz:-.63,hy:26,hp:10,hr:1,cy:14,cp:50,cr:-11,ly:28,lp:26,ga:32,gz:3,gr:.5,be:-20,ba:7,el:0,er:0,dr:.08,tilt:-1},{at:"rise",px:.04,py:-.1,pz:-.56,hy:30,hp:8,hr:1,cy:12,cp:42,cr:-4,ly:25,lp:16,ga:34,gz:2,gr:.5,be:-16,ba:4,el:2,er:0,dr:.1,tilt:0},{at:"push",px:-.05,py:-.11,pz:-.54,hy:19,hp:11,hr:-1,cy:9,cp:30,cr:4,ly:17,lp:10,ga:37,gz:0,gr:.49,be:-4,ba:6,el:0,er:0,dr:.1,tilt:1},{at:"pass",px:-.1,py:-.05,pz:-.44,hy:-6,hp:9,hr:-2,cy:-1,cp:20,cr:-3,ly:21,lp:8,ga:38,gz:-4,gr:.47,be:16,ba:8,el:0,er:0,dr:.1,tilt:1},{at:"set",px:-.09,py:-.09,pz:-.22,hy:-33,hp:5,hr:-1,cy:-21,cp:16,cr:0,ly:20,lp:10,ga:38,gz:-6,gr:.45,be:38,ba:9,el:0,er:0,dr:.1,tilt:0},{at:"ready",px:-.05,py:-.05,pz:-.07,hy:-37,hp:4,hr:-2,cy:-32,cp:12,cr:-2,ly:17,lp:8,ga:43,gz:-4,gr:.44,be:55,ba:5,el:2,er:-5},{at:"end",...Xt}],steps:[{foot:"L",off:"backOff",on:"backOn",x:.18,z:-.86,yaw:42,lift:.08},{foot:"L",off:"homeOff",on:"homeOn",...ki.L,lift:.08},{foot:"R",off:"turnOff",on:"turnOn",x:-.14,z:-.25,yaw:-12,lift:.035,tip:6},{foot:"R",off:"unturnOff",on:"unturnOn",...ki.R,lift:.035,tip:6}]},ec={words:Fy,video:By,combo:zy,hurt:ky};var fn=Math.PI/180,wn=(i=0,e=0,t=0)=>new ie(i,e,t),tc=wn(1),nc=wn(0,1),Va=wn(0,0,1),os=(i,e,t)=>Math.min(t,Math.max(e,i)),Bs=i=>(i=os(i,0,1),i*i*(3-2*i)),Mi=(i,e)=>new Bt().setFromAxisAngle(i,e),fu=(i,e,t)=>Mi(nc,i*fn).multiply(Mi(tc,e*fn)).multiply(Mi(Va,t*fn)),ip={px:"hips",py:"hips",pz:"hips",hy:"hips",hp:"hips",hr:"hips",lh:"hips",rh:"hips",cy:"chest",cp:"chest",cr:"chest",ly:"head",lp:"head",ga:"arms",gz:"arms",gr:"arms",el:"arms",er:"arms",tilt:"arms",dr:"arms",be:"blade",ba:"blade"},du=wn(.09,-.028,0),pu={R:.062,L:-.062},Vy=.985;function Hy(i){let e=i.length,t=[],n=[],s=Array(e).fill(0);for(let r=0;r<e-1;r++)t[r]=i[r+1][0]-i[r][0],n[r]=(i[r+1][1]-i[r][1])/t[r];for(let r=1;r<e-1;r++)if(n[r-1]*n[r]>0){let a=2*t[r]+t[r-1],o=t[r]+2*t[r-1];s[r]=(a+o)/(a/n[r-1]+o/n[r])}return r=>{if(r<=i[0][0])return i[0][1];if(r>=i[e-1][0])return i[e-1][1];let a=0;for(;r>i[a+1][0];)a++;let o=(r-i[a][0])/t[a],l=1-o;return i[a][1]*(1+2*o)*l*l+s[a]*t[a]*o*l*l+i[a+1][1]*o*o*(3-2*o)-s[a+1]*t[a]*o*o*l}}var rp={};function Gy(i,e=ec[i]){let t=Ql[i],n={};for(let s of e.keys)if(t[s.at]===void 0)throw Error(`${i}: no time called ${s.at}`);for(let s of Object.keys(Xt))n[s]=Hy(e.keys.filter(r=>s in r).map(r=>[t[r.at],r[s]]));rp[i]=n}Object.keys(ec).forEach(i=>Gy(i));function Wy(i,e){if(i.free)return{...Xt,breath:0,...i.free};if(i==="stance"){let r=e/jl.stance*2*Math.PI,a=f=>(1-Math.cos(r-f*(1-Math.cos(r))))/2,o=a(0),l=a(.25),c=a(.5),h=Xt;return{...h,py:h.py-.024*o,px:h.px-.012*o,pz:h.pz-.028*o,hr:h.hr+1.5*o,hy:h.hy-2.5*o,cp:h.cp-7*l,cr:h.cr+1.5*l,cy:h.cy+3*l,ga:h.ga+5*c,gr:h.gr+.016*c,be:h.be+8*c,ba:h.ba+3*c,lp:h.lp+2*l,ly:h.ly-3*c,breath:l}}let t=rp[i],n=np[i],s={breath:0};for(let r in ip)s[r]=t[r](e-tp[ip[r]]*n);return s}function Xy(i,e,t){if(i.feet)return{lift:0,tip:0,...i.feet[e]};let n={...ki[e]},s=0,r=0;if(i!=="stance")for(let a of ec[i].steps){if(a.foot!==e)continue;let o=Ql[i][a.off],l=Ql[i][a.on];if(t<=o)break;let c=os((t-o)/(l-o),0,1),h=c*c*c*(c*(6*c-15)+10);n={x:n.x+(a.x-n.x)*h,z:n.z+(a.z-n.z)*h,yaw:n.yaw+(a.yaw-n.yaw)*h},c<1&&(s=a.lift*Math.sin(Math.PI*c)**1*Bs(Math.min(c,1-c)*6),r=(a.tip??16)*Math.sin(2*Math.PI*c)*(c<.5?1:.7)*Bs(Math.min(c,1-c)*6))}return{...n,lift:s,tip:r}}var ka=(i,e)=>{let t=e.clone().addScaledVector(i,-e.dot(i)).normalize();return new Bt().setFromRotationMatrix(new Qe().makeBasis(i,t,i.clone().cross(t)))},Ha=(i,e)=>i.clone().addScaledVector(e,-i.dot(e));function sp(i,e,t,n,s){let r=e.clone().sub(i),a=os(r.length(),Math.abs(t-n)+1e-4,t+n-1e-5);r.normalize();let o=(t*t-n*n+a*a)/(2*a),l=Ha(s,r).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,Math.sqrt(Math.max(0,t*t-o*o)))}function ic(i){let e=Object.fromEntries(i.bones.map((l,c)=>[l,c])),t=i.rest.map(l=>wn(...l)),n=l=>t[e[l]],s=(l,c)=>n(l).distanceTo(n(c)),r={up:s("uarmL","farmL"),lo:s("farmL","handL"),th:s("thighL","shinL"),sh:s("shinL","footL")},a={};for(let l of"LR"){let c=(h,f,u)=>{let p=n(f+l).clone().sub(n(h+l)).normalize();return ka(p,p.clone().cross(u))};a["uarm"+l]=c("uarm","farm",Va),a["farm"+l]=c("farm","hand",Va),a["thigh"+l]=c("thigh","shin",wn(0,0,-1)),a["shin"+l]=c("shin","foot",wn(0,0,-1))}function o(l,c){let h=Wy(l,c),f={},u={},p={short:0,sink:0},_={},d=fu(h.hy,h.hp,h.hr),g=n("pelvis").clone().add(wn(h.px,h.py,h.pz+.02));for(let F of"LR"){let V=Xy(l,F,c),R=(F==="L"?h.lh:h.rh)+V.tip,G=Mi(nc,V.yaw*fn),ee=G.clone().multiply(Mi(tc,Math.max(R,V.lift>0?R:0)*fn)),H=wn(V.x,n("toe"+F).y+V.lift,V.z);R<0&&V.lift>0&&(H.y+=.1*Math.sin(-R*fn)),_[F]={q:ee,flat:G,ball:H,ankle:H.clone().add(n("foot"+F).clone().sub(n("toe"+F)).applyQuaternion(ee)),yaw:V.yaw,lift:V.lift}}for(let F=0;F<4;F++)for(let V of"LR"){let R=n("thigh"+V).clone().sub(n("pelvis")).applyQuaternion(d).add(g),G=_[V].ankle.clone().sub(R),ee=G.length()-(r.th+r.sh)*.992;ee>0&&(g.addScaledVector(G.normalize(),ee),p.sink=Math.max(p.sink,ee))}f.pelvis=g,u.pelvis=d;let m=fu(h.cy,h.cp,h.cr);u.chest=m,u.spine=d.clone().slerp(m,.5),f.spine=n("spine").clone().sub(n("pelvis")).applyQuaternion(d.clone().slerp(m,.15)).add(g),f.chest=n("chest").clone().sub(n("spine")).applyQuaternion(u.spine).add(f.spine);let I=F=>n(F).clone().sub(n("chest")).applyQuaternion(m).add(f.chest);f.neck=I("neck"),u.head=m.clone().slerp(fu(h.ly,h.lp,0),.88),u.neck=m.clone().slerp(u.head,.5),f.head=n("head").clone().sub(n("neck")).applyQuaternion(u.neck).add(f.neck);let D=Mi(Va,h.tilt*fn),v=I("uarmL").add(I("uarmR")).multiplyScalar(.5),w=(F,V)=>wn(0,Math.sin(F*fn),Math.cos(F*fn)).applyQuaternion(Mi(nc,V*fn)).applyQuaternion(D),E=v.clone().addScaledVector(w(h.ga-90,h.gz),h.gr),P=w(h.be,h.ba),y=v.clone().add(wn(0,-h.dr,-.04).applyQuaternion(m)),b=(F,V)=>{let R=F==="L"?1:-1,G=I("uarm"+F),ee=V.clone().sub(G).normalize(),H=Bs((ee.y+.35)/1.25),Z=os(ee.clone().applyQuaternion(m.clone().invert()).x*-R,-.2,1),J=m.clone().multiply(Mi(Va,R*24*fn*H)).multiply(Mi(nc,-R*14*fn*(.35+Z*.65)));return{q:J,at:I("clav"+F),sh:n("uarm"+F).clone().sub(n("clav"+F)).applyQuaternion(J).add(I("clav"+F))}},B,X;for(let F=0;F<6;F++){let V=Ha(y.clone().sub(E),P).normalize();X=new Bt().setFromRotationMatrix(new Qe().makeBasis(V.clone().negate(),P,V.clone().negate().cross(P))),B={};for(let R of"LR"){let G=R==="L"?1:-1,ee=E.clone().addScaledVector(P,pu[R]),H=b(R,ee),Z=H.sh,J=(R==="L"?h.el:h.er)*fn,W=Bs((ee.y-Z.y+.12)/.45),se=wn(G*(.55+.55*W),-1+.95*W,-.25+.55*W).applyQuaternion(m),te=ee.clone().sub(Z).normalize();se.applyAxisAngle(te,-G*J);let N=V.clone(),Q,A,O;for(let S=0;S<3;S++){if(A){let C=Ha(A.clone().sub(ee),P),U=os(Math.atan2(V.clone().cross(C).dot(P),V.dot(C)),-1.05,1.05)*Bs(C.length()/.08);N=V.clone().applyAxisAngle(P,U)}O=new Bt().setFromRotationMatrix(new Qe().makeBasis(N,P,N.clone().cross(P))),Q=du.clone().applyQuaternion(O).add(ee),A=sp(Z,Q,r.up,r.lo,se)}B[R]={...H,wrist:Q,elbow:A,handRot:O,over:Q.distanceTo(Z)-(r.up+r.lo)*Vy}}if(F===5||B.L.over<=1e-4&&B.R.over<=1e-4)break;for(let R of"LR"){let G=B[R];G.over>0&&(E.addScaledVector(G.sh.clone().sub(G.wrist).normalize(),G.over*1.05),p.short=Math.max(p.short,G.over))}}for(let F of"LR"){let V=B[F],R=V.elbow.clone().sub(V.sh).normalize(),G=V.wrist.clone().sub(V.elbow).normalize(),ee=R.clone().cross(G);ee.lengthSq()<1e-8&&ee.copy(tc),ee.normalize(),f["clav"+F]=V.at,u["clav"+F]=V.q,f["uarm"+F]=V.sh,u["uarm"+F]=ka(R,ee).multiply(a["uarm"+F].clone().invert());let H=ee.clone().cross(G),Z=Ha(P,G),J=Math.atan2(H.clone().cross(Z).dot(G),H.dot(Z))*Bs(Z.length()/.3);V.twist=J,f["farm"+F]=V.elbow,u["farm"+F]=Mi(G,os(J,-1.7,1.7)*.55).multiply(ka(G,ee)).multiply(a["farm"+F].clone().invert()),f["hand"+F]=V.wrist,u["hand"+F]=u["farm"+F].clone(),V.hinge=ee,V.bendAngle=Math.PI-Math.acos(os(R.dot(G),-1,1)),V.wristBend=Math.acos(os(G.dot(du.clone().negate().normalize().applyQuaternion(V.handRot)),-1,1))/fn;let W=_[F],se=n("thigh"+F).clone().sub(n("pelvis")).applyQuaternion(d).add(g),te=wn(0,0,1).applyQuaternion(W.flat),N=wn(0,0,1).applyQuaternion(d),Q=te.multiplyScalar(.7).add(N.multiplyScalar(.3)).add(wn(F==="L"?.12:-.12,.15,0)),A=sp(se,W.ankle,r.th,r.sh,Q),O=A.clone().sub(se).normalize(),S=W.ankle.clone().sub(A).normalize(),C=Ha(Q,W.ankle.clone().sub(se).normalize()).normalize(),U=C.clone().cross(O).lengthSq()>1e-6?O.clone().cross(S):tc.clone(),z=W.ankle.clone().sub(se).normalize().cross(C).negate().normalize();U.dot(z)<0&&U.negate(),U.lerp(z,.5).normalize(),f["thigh"+F]=se,u["thigh"+F]=ka(O,U).multiply(a["thigh"+F].clone().invert()),f["shin"+F]=A,u["shin"+F]=ka(S,U).multiply(a["shin"+F].clone().invert()),f["foot"+F]=W.ankle,u["foot"+F]=W.q,f["toe"+F]=W.ball,u["toe"+F]=W.lift>0?W.flat.clone().slerp(W.q,Bs(W.lift/.05)):W.flat;let $=(le,oe,ce)=>{f[le+F]=f[ce+F],u[le+F]=u[oe].clone().slerp(u[ce+F],.5)};$("shH","clav"+F,"uarm"),$("elH","uarm"+F,"farm"),$("hiH","pelvis","thigh"),$("knH","thigh"+F,"shin")}return{pos:f,rot:u,sword:{pos:E,rot:X},hands:Object.fromEntries([..."LR"].map(F=>[F,{pos:E.clone().addScaledVector(P,pu[F]),rot:B[F].handRot,bend:B[F].bendAngle/fn,wrist:B[F].wristBend,twist:B[F].twist/fn}])),feet:_,note:p,channels:h}}return{pose:o,rest:n,ix:e,L:r,bones:i.bones,HOLD:pu,FIST:du}}function sc(i){let e=(f,u,p)=>({x:f,z:u,yaw:p,lift:0,tip:0,air:!1,sw:null,since:1}),t={L:e(0,0,0),R:e(0,0,0)},n=0,s=!1,r=0,a=0,o={L:"R",R:"L"};function l(f,u,p,_){let d=i.home(f,p,_),g=Math.cos(u.yaw),m=Math.sin(u.yaw);return{x:u.x+d.x*g+d.z*m,z:u.z-d.x*m+d.z*g,yaw:u.yaw+d.yaw*Mn}}function c(f,u){Object.assign(t.L,e(f.x,f.z,f.yaw)),Object.assign(t.R,e(u.x,u.z,u.yaw)),s=!1,a=0;for(let[p,_]of[["L",f],["R",u]])_.up>.05&&(t[p].sw={t:0,dur:.2,x:_.x,z:_.z,yaw:_.yaw,lift:0,solo:!0},t[p].air=!0)}function h(f,u,p,_){r=Math.hypot(u[0],u[1]);let d=mt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15)),g=wt(i.period[0],i.period[1],d)*(r<i.pace[0]?1+.25*(1-r/i.pace[0]):1),m=wt(i.duty[0],i.duty[1],d),I=g*(1-m),D=g*m,v=r>.05?u[0]/r:Math.sin(f.yaw),w=r>.05?u[1]/r:Math.cos(f.yaw),E=Ft(Math.atan2(v,w)-f.yaw),P=p&&r>.12;if(P&&!s){let y=b=>t[b].x*v+t[b].z*w;n=t.L.air?t.L.sw.t/t.L.sw.dur*(1-m):t.R.air?.5+t.R.sw.t/t.R.sw.dur*(1-m):y("L")<y("R")?0:.5}s=P,P&&(n=(n+_/g)%1);for(let y of"LR"){let b=t[y],B=t[o[y]],X=y==="L"?n:(n+.5)%1;if(b.since+=_,!b.sw){if(P&&X<1-m&&b.since>D*.45)b.sw={t:0,dur:I-Math.min(X*g,I*.45),x:b.x,z:b.z,yaw:b.yaw,solo:!1,lift:wt(i.lift[0],i.lift[1],d)};else if(!P&&!B.sw&&B.since>.03){let F=l(y,f,0,0),V=Math.hypot(F.x-b.x,F.z-b.z),R=Math.abs(Ft(F.yaw-b.yaw)),G=l(o[y],f,0,0),ee=Math.hypot(G.x-B.x,G.z-B.z);(V>.075||R>.36)&&V+R*.3>=ee*.98-.02&&(b.sw={t:0,dur:st(.17+V*.16,.17,.32),x:b.x,z:b.z,yaw:b.yaw,solo:!0,lift:st(.03+V*.09,.03,.08)})}}if(b.sw){let F=b.sw;F.t+=_;let V=Math.max(0,F.dur-F.t),R=st(F.t/F.dur,0,1),G=F.solo&&!P?0:D*.5,ee={x:f.x+u[0]*V,z:f.z+u[1]*V,yaw:f.yaw},H=l(y,ee,d,P?E:0),Z=H.x+u[0]*G,J=H.z+u[1]*G,W=R*R*R*(R*(6*R-15)+10),se=wt(W,mt(R),.5);b.x=wt(F.x,Z,se),b.z=wt(F.z,J,se),b.yaw=F.yaw+Ft(H.yaw-F.yaw)*mt(R*1.1),b.lift=F.lift*Math.sin(Math.PI*Math.pow(R,.8)),b.air=!0;let te=Math.cos(Ft(Math.atan2(v,w)-b.yaw))*st(r/i.pace[0],0,1),N=wt(i.heel[0],i.heel[1],d),Q=wt(i.toe[0],i.toe[1],d);b.tip=te*(R<.5?N*(1-mt(R/.5)):-Q*mt((R-.5)/.5))*(F.solo?.4:1),R>=1&&(b.sw=null,b.air=!1,b.lift=b.tip<0?1e-4:0,b.since=0,b.land=b.tip)}else{b.lift=0;let F=Math.cos(Ft(Math.atan2(v,w)-b.yaw))*st(r/i.pace[0],0,1),V=wt(i.heel[0],i.heel[1],d),R=P?mt(((X-(1-m))/m-.55)/.45):0;b.tip=Math.max(0,F)*V*R+(b.land??0)*(1-mt(b.since/.09))*(b.since<.09?1:0),b.tip<0&&(b.lift=1e-4)}}return t}return{feet:t,step:h,begin:c,get phase(){return n},get going(){return s},duty:()=>wt(i.duty[0],i.duty[1],mt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15))),run:()=>mt((r-i.pace[0]*1.15)/(i.pace[1]-i.pace[0]*1.15))}}var qy={L:{x:.11,z:.27,yaw:8},R:{x:-.13,z:-.21,yaw:-38}},Yy={ga:27,gz:-46,gr:.4,be:-14,ba:-158,tilt:0,dr:.1,el:8,er:-4};function ap(i){let e=ic(i),t=i.bones,n=new Float32Array(Ut),s=sc({pace:[yn.speed,yn.run],period:yn.period,duty:yn.duty,lift:yn.lift,heel:yn.heel,toe:yn.toe,home:(g,m,I)=>{let D=qy[g],v=st(o,0,1),w=wt(1,.18,v*Math.abs(Math.cos(I)))*(1-m),E=g==="L"?1:-1;return{x:wt(D.x,E*.065,Math.max(m,v*.45)),z:D.z*w,yaw:wt(D.yaw,g==="L"?3:-5,Math.max(m,v*.75))+st(I/Mn,-40,40)*v*(1-m)*.45}}}),r=0,a=0,o=0,l=[0,0],c=0,h=[0,0],f=[0,0],u={x:0,z:0,yaw:0};function p(g,m,I=[0,0]){Object.assign(u,g),l=[...I],o=st(Math.hypot(...l)/yn.speed,0,1),s.begin(m.L,m.R),a=0,r=0,c=0,h=[0,0]}function _(g,m,I,D){let v=Math.min(1,Math.hypot(...g)),w=v<.05?[0,0]:g.map(R=>R/Math.hypot(...g)*(m?yn.run:yn.speed*wt(.6,1,v))),E=v<.05?yn.stop:yn.gain,P=[w[0]-l[0],w[1]-l[1]],y=Math.hypot(...P),b=y>1e-6?Math.min(1,E*D/y):0,B=P.map(R=>R*b/D);l=l.map((R,G)=>R+P[G]*b),u.x+=l[0]*D,u.z+=l[1]*D;let X=Ft(I-u.yaw);{let R=yn.turn*wt(1.7,.95,c);r+=(R*R*X-2*R*r)*D/(1+2*R*D),u.yaw+=r*D}let F=Math.hypot(...l);o+=(st(F/yn.speed,0,1)-o)*(1-Math.exp(-12*D)),c+=((m&&v>.05?1:0)*st((F-.6)/2,0,1)-c)*(1-Math.exp(-(m?9:11)*D)),h=h.map((R,G)=>R+(B[G]-R)*(1-Math.exp(-8*D)));let V=s.step(u,l,v>.05,D);return a+=D,d(V,F),n}function d(g,m){let I=a/jl.stance*2*Math.PI,D=ge=>(1-Math.cos(I-ge*(1-Math.cos(I))))/2,v=1-o,w=D(0)*v*2.3,E=D(.25)*v*2.2,P=D(.5)*v*2.3,y=Math.sin(a*.83)*v,b=Math.sin(a*.57+1)*v,B=Xt,X=Math.cos(u.yaw),F=Math.sin(u.yaw),V=(ge,K)=>[ge*X-K*F,ge*F+K*X],R=m>.05?V(l[0]/m,l[1]/m):[0,1],G=R[1]*o,ee=R[0]*o,H=V(...h),Z=c,J=s.phase,W=s.duty(),se=(1-W)/2,te=Math.cos(4*Math.PI*(J-se)),N=Math.cos(4*Math.PI*(J-se-.07)),Q=Math.cos(2*Math.PI*(J-(1-W))),A=Math.cos(2*Math.PI*(J-se)),O=o*(s.going?1:.5),S=O*(1-Z),C=O*Z,U={};for(let ge of"LR"){let K=g[ge],pe=V(K.x-u.x,K.z-u.z);U[ge]={x:pe[0],z:pe[1],yaw:Ft(K.yaw-u.yaw)/Mn,lift:K.lift,tip:K.tip}}let z=(U.L.x+U.R.x)/2*.35*v,$=((U.L.z+U.R.z)/2-.03)*.45*v,le={...B,py:B.py-.024*w-.022*o+S*.014*te-C*(.03+.034*te),px:B.px-.012*w+.032*y-A*(S*.022+C*.012)+z,pz:B.pz-.028*w+$+.05*C,hy:wt(B.hy,-12,Z)+2.5*-w+o*6*(1-Z)-Q*G*wt(6,11,Z)+ee*9*(1-Z),hp:B.hp+3*S*G+7*C,hr:B.hr+1.5*w+1.2*y+A*(S*2.6+C*3.5),cy:wt(B.cy,-20,Z)+3*E+o*4*(1-Z)+Q*G*wt(8,15,Z),cp:B.cp-7*E+3*S*G+15*C+st(H[1],-9,9)*.9+C*2*N,cr:B.cr+1.5*E-1.4*y+ee*2-st(H[0],-9,9)*.8-A*2.2*S,ly:B.ly-2*P+4*b+ee*4,lp:B.lp+2*E+3*C,lh:B.lh*v,rh:B.rh*v},oe=(ge,K)=>wt(B[ge],Yy[ge],Z)+K;Object.assign(le,{ga:oe("ga",5*P+S*6*N+C*5*N),gz:oe("gz",Q*(S*8+C*15)*(G+.5*Math.abs(ee))+2.5*y),gr:oe("gr",.016*P),be:oe("be",8*P-7*o*(1-Z)+S*6*N+C*6*N+3*b),ba:oe("ba",3*P+Q*S*5+4*y-ee*6*S),tilt:B.tilt,dr:B.dr,el:oe("el",0),er:oe("er",0)});let ce=e.pose({free:le,feet:U},0);for(let ge=0;ge<Mt;ge++){let K=ce.pos[t[ge]],pe=ce.rot[t[ge]];n.set([K.x,K.y,K.z],ge*3),n.set([pe.x,pe.y,pe.z,pe.w],Mt*3+ge*4)}let me=(ge,K)=>{n.set([ge.pos.x,ge.pos.y,ge.pos.z],Mt*7+K*7),n.set([ge.rot.x,ge.rot.y,ge.rot.z,ge.rot.w],Mt*7+K*7+3)};me(ce.sword,0),me(ce.hands.L,1),me(ce.hands.R,2)}return{begin:p,step:_,root:u,base:n,gait:s,get v(){return l},get run(){return c},get moving(){return o}}}var ls=(i,e)=>{let t=Math.cos(i.yaw),n=Math.sin(i.yaw);return[i.x+e[0]*t+e[2]*n,e[1],i.z-e[0]*n+e[2]*t]},Fr=Object.fromEntries(Os.map(i=>[i.id,i.leave])),op={combo:[["combo-1",0],["combo-2",1],["combo-3",2]],cuts:[["cuts-1",0]]};function lp(i,e,t){let n=ep(i),s=ap(i),r=n.I,a=[r.toeL,r.toeR],o={x:0,z:0,yaw:0},l=new Float32Array(Ut),c=new Float32Array(Ut);for(let R of Object.values(e))R.plants=jd(R,a),R.to=R.time;let h={mode:"free",move:null,t:0,press:null,struck:new Set,stretch:0,lastStretch:0,out:null,down:!1,safe:0,aim:0,missed:!1},f={L:{},R:{}},u={L:null,R:null},p=(R,G,ee)=>R.plants[G].find(([H,Z])=>ee>=H-1e-4&&ee<=Z+1e-4),_=(R,G,ee)=>R.plants[G].find(([H])=>H>ee)?.[0],d=R=>n.feetOf(n.out,R);function g(R,G){for(let[ee,H]of["L","R"].entries()){let Z=n.feetOf(l,H),J=d(H),W=ls(o,Z.ball),se=Ie(Ot(o.yaw),Z.q),te=Ft(Jl(J.q)-Jl(se));f[H]={o:[J.ball[0]-W[0],J.ball[2]-W[2]],y:te,h:J.ball[1]-W[1],hv:0,r:ii(Ie(J.q,vt(Ie(Ot(te),se)))),rv:[0,0,0],tr:ii(Ie(J.toe,vt(Ie(Ot(te),Ie(Ot(o.yaw),Z.toe))))),trv:[0,0,0],sw:null,mend:null}}}let m=(R,G,ee,H)=>{let Z=G+ee*R,J=Math.exp(-ee*H);return[(R+Z*H)*J,(G-Z*ee*H)*J]};function I(R,G,ee,H){for(let[Z,J]of["L","R"].entries()){let W=f[J],se=n.feetOf(l,J),te=ls(o,se.ball),N=p(R,Z,G)&&!W.mend,Q=f[J==="L"?"R":"L"],A=1-Z;[W.h,W.hv]=m(W.h,W.hv,22,H);for(let z of["r","tr"])for(let $=0;$<3;$++)[W[z][$],W[z+"v"][$]]=m(W[z][$],W[z+"v"][$],18,H);let O=0,S=0;if(N){let z=ls(ee,se.ball);W.o[0]+=z[0]-te[0],W.o[1]+=z[2]-te[2],W.y=Ft(W.y+ee.yaw-o.yaw),W.sw=null;let $=Math.hypot(...W.o),le=p(R,Z,G),oe=p(R,A,G);($>.07||Math.abs(W.y)>.3)&&!Q.mend&&oe&&oe[1]-G>.1&&le[1]-G>.12&&!R.lying&&(W.mend={t:0,dur:st(.13+$*.12,.13,.22),o:[...W.o],y:W.y,h:st(.035+$*.07,.035,.1)})}else if(W.mend){let z=W.mend;z.t+=H;let $=mt(z.t/z.dur);W.o=z.o.map(le=>le*(1-$)),W.y=z.y*(1-$),O=z.h*Math.sin(Math.PI*Math.min(1,z.t/z.dur)),S=.3*Math.sin(Math.PI*Math.min(1,z.t/z.dur))*(1-z.t/z.dur),z.t>=z.dur&&(W.mend=null,W.o=[0,0],W.y=0)}else{W.sw??={from:G,to:_(R,Z,G)??G+.22,o:[...W.o],y:W.y};let z=mt((G-W.sw.from)/Math.max(.05,W.sw.to-W.sw.from));W.o=W.sw.o.map($=>$*(1-z)),W.y=W.sw.y*(1-z)}let C=Ot(W.y),U=Ot(o.yaw);u[J]={ball:[te[0]+W.o[0],Math.max(.012,te[1]+W.h+O),te[2]+W.o[1]],q:bn(Ie(Bi(W.r),Ie(C,Ie(U,S?Ie(se.q,Sn(S)):se.q)))),toe:bn(Ie(Bi(W.tr),Ie(C,Ie(U,se.toe)))),air:!N}}}function D(R,G=0,ee=14){let H=e[R];Ba(H,G,l),Ba(H,G-1/60,c),n.change(l,c,o,ee),h.mode="move",h.move=H,h.t=G,g(H,G)}function v(R,G,ee){let H=n.P("pelvis");Ba(R,G,l);let Z=Math.cos(ee),J=Math.sin(ee),W=l[0],se=l[2];Object.assign(o,{yaw:ee,x:H[0]-W*Z-se*J,z:H[2]+W*J-se*Z})}function w(R,G){let ee=h.mode==="free"?s.root.yaw:o.yaw;h.mode==="free"?Object.assign(o,s.root):v(e[R],0,ee),Object.assign(h,{id:R,struck:new Set,on:!1,out:null,stretch:0,missed:!1,blow:-1,v:h.mode==="free"?[...s.v]:[0,0],lastStretch:0,tail:!1}),D(R,0,15),t.attack?.(R)}function E(R=9){let G=Math.cos(o.yaw),ee=Math.sin(o.yaw),H=n.P("pelvis"),Z=h.move?{yaw:o.yaw,x:H[0],z:H[2]}:{...o},J={};for(let N of"LR"){let Q=d(N);J[N]={x:Q.ball[0],z:Q.ball[2],yaw:Jl(Q.q),up:Q.ball[1]-.022}}let W=n.last,se=[(H[0]-W[0])*60,(H[2]-W[2])*60];s.begin(Z,J,Math.hypot(...se)>.5?se.map(N=>st(N,-2,2)):[0,0]);let te=s.step([0,0],!1,Z.yaw,1e-4);Object.assign(o,s.root),n.change(te,te,o,R);for(let N of"LR"){let Q=P(te,N),A=d(N);f[N]={h:A.ball[1]-Q.ball[1],hv:0,r:ii(Ie(A.q,vt(Q.q))),rv:[0,0,0],tr:ii(Ie(A.toe,vt(Q.toe))),trv:[0,0,0]}}h.mode="free",h.move=null,h.id=null,h.down=!1}let P=(R,G)=>{let ee=n.feetOf(R,G);return{ball:ls(o,ee.ball),q:Ie(Ot(o.yaw),ee.q),toe:Ie(Ot(o.yaw),ee.toe)}};function y(R,G){if(h.down||h.safe>0)return!1;let ee=e[R],H=ee.hits[0].t,Z=n.P("pelvis"),J=Math.atan2(G[0]-Z[0],G[2]-Z[2]);return v(ee,H,J),Object.assign(h,{id:R,struck:new Set,press:null,stretch:0}),D(R,H,R==="light"?20:16),h.down=R==="fall",!0}function b(R,G,ee){if(!G||h.tail||!Fr[h.id])return;let H=R.hits.findIndex(be=>be.t-hn.until>h.t);if(H<0)return;let Z=R.hits[H],J=H?R.hits[H-1].t+.1:hn.from,W=Z.t-hn.until;if(h.t<J)return;h.blow!==H&&(h.blow=H,h.stretch=0);let se=Z.t-h.t,te=G.place(se),N=n.P("pelvis"),Q=[N[0],0,N[2]],A=Math.hypot(te[0]-N[0],te[2]-N[2]),O=mt((h.t-ee-J)/(W-J)),S=mt((h.t-J)/(W-J)),C=O>.999?1:(S-O)/(1-O),U={...o},z=ls(o,[Z.robot[0],0,Z.robot[1]]),$=Math.atan2(z[0]-N[0],z[2]-N[2]),le=Math.atan2(te[0]-N[0],te[2]-N[2]),oe=st(Ft(le-$)*C,-hn.turn*ee,hn.turn*ee),ce=Math.cos(oe),me=Math.sin(oe),ge=o.x-N[0],K=o.z-N[2];if(A<hn.see&&(o.yaw=Ft(o.yaw+oe),o.x=N[0]+ge*ce+K*me,o.z=N[2]-ge*me+K*ce),G.lying)return;let pe=ls(o,[Z.robot[0],0,Z.robot[1]]),ve=[Math.sin(le),Math.cos(le)],Se=(te[0]-pe[0])*ve[0]+(te[2]-pe[2])*ve[1];h.err=Se,H===0&&!h.on&&(h.on=!0,G.give?.(Se,se,ve));let he=Se+h.stretch;if(he>hn.on+hn.round*.5)return;let Re=st(he,-hn.back,hn.on)-h.stretch,k=st(Re*C,-hn.speed*ee,hn.speed*ee);o.x+=ve[0]*k,o.z+=ve[1]*k,h.stretch+=k,h.lastStretch=h.stretch}function B(R,G,ee,H,Z){h.safe=Math.max(0,h.safe-R),h.press&&(h.press.age+=R)>Kd&&(h.press=null);let J=Math.hypot(...G)>.05;if(h.mode==="free")if(h.press){let C=h.press.id;h.press=null,w(C,Z)}else{let C=s.step(G,ee,H,R);Object.assign(o,s.root);for(let U of"LR"){let z=P(C,U),$=f[U];if($.r){[$.h,$.hv]=m($.h,$.hv,20,R);for(let le of["r","tr"])for(let oe=0;oe<3;oe++)[$[le][oe],$[le+"v"][oe]]=m($[le][oe],$[le+"v"][oe],16,R);z.ball[1]=Math.max(.012,z.ball[1]+$.h),z.q=bn(Ie(Bi($.r),z.q)),z.toe=bn(Ie(Bi($.tr),z.toe))}u[U]={...z,air:s.gait.feet[U].air}}return n.pose(C,o,u,R)}let W=h.move,se=h.t,te=W.hits.at(-1)?.t??9;h.t+=R*(h.id==="sweep"?wt(1,.55,mt((h.t-te-.18)/.12)):1);let N={...o},Q=op[h.id];if(Q&&W.name===h.id)for(let[C,U]of Q){let z=W.stops?.[C]??e[h.id].stops?.[C];z&&se<z&&h.t>=z&&(h.press?.id===h.id?h.press=null:(W=h.move=e[C],h.tail=!0,h.stop=z,h.cut=U))}if(h.tail&&h.press?.id===h.id&&h.t<h.stop+.11&&h.stop&&op[h.id].findIndex(([,U])=>U===h.cut)>=0&&(h.press=null,h.tail=!1,D(h.id,h.t,16),W=h.move),h.v){let C=Math.exp(-9*R);h.v=h.v.map(U=>U*C),Fr[h.id]&&h.t<(W.hits[0]?.t??0)&&(o.x+=h.v[0]*R*.55,o.z+=h.v[1]*R*.55)}b(W,Z,R),Ba(W,h.t,l),I(W,h.t,N,R);let A=n.pose(l,o,u,R),O=h.tail?h.stop-.1:e[h.id].hits.at(-1)?.t??0,S=h.t>=W.time-.001;if(Fr[h.id])if(h.t>O+Fr[h.id]&&h.press){let C=h.press.id;h.press=null,w(C,Z)}else(S||J&&h.t>O+Fr[h.id]+.06)&&E();else h.id==="fall"&&S?(h.lie=(h.lie??0)+R,h.lie>.35&&(h.lie=0,e.up?(h.id="up",v(e.up,0,o.yaw),D("up",0,7.5),h.safe=9):E())):h.id==="up"?(S||J&&h.t>W.time-.2)&&(h.safe=.6,E()):h.id!=="fall"&&(S||h.t>W.hits[0].t+(h.id==="heavy"?.62:.34)&&(J||h.press))&&E(7);return A}let X=R=>{h.press={id:R,age:0}};function F(R,G,ee){Object.assign(o,{x:R,z:G,yaw:ee});let H={};for(let[Z,J]of[["L",[.11,0,.27]],["R",[-.13,0,-.21]]]){let W=ls(o,J);H[Z]={x:W[0],z:W[2],yaw:ee+(Z==="L"?.14:-.66),up:0}}s.begin(o,H),h.mode="free",h.move=null,h.press=null,h.down=!1}function V(){if(h.mode!=="move"||!Fr[h.id]||h.tail)return null;let R=h.move,G=R.hits.findIndex((ee,H)=>!h.struck.has(H)&&h.t>ee.t-.11&&h.t<ee.t+.11);return G<0?null:{i:G,id:h.id,hit:R.hits[G],kind:R.hits[G].kind,last:G===R.hits.length-1}}return{S:h,root:o,body:n,walk:s,step:B,press:X,put:F,hurt:y,danger:V,place:R=>ls(o,R),get v(){return h.mode==="free"?s.v:[0,0]}}}var Ky=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>["L","R"].map(n=>[e.replace("_",n),t]))),qt=i=>Ky(i),_u={"combo-0":{p0:0,hard:1,keys:[[.02,{px:-.07,py:-.15,pz:.05,pelz:-9,pelx:14,bellyx:16,chestx:18,chesty:14,chestz:8,neckx:-12,headx:-8,shLz:46,shLx:-20,shRx:-42,shRz:12,elLx:30,elRx:48}],[.3,{py:-.1,pz:.12,pelz:-3,chestx:26,chesty:4,bellyx:18,shLz:22,shLx:-34,elLx:52,shRz:10,shRx:-44,elRx:58}]],kick:[.035,{chesty:160,chestx:150,pelz:-200,pelx:170,py:-.9,px:-.7,neckx:-180,headx:120,headz:110,shLz:420,shRx:-260,elRx:240,elLx:200}],steps:[["L",.1,.3,-.06,.22,12]]},"combo-1":{p0:.12,hard:1,keys:[[.01,{px:-.02,py:-.02,pz:.2,pelx:-8,pelz:0,bellyx:-16,chestx:-22,chesty:-10,chestz:-4,neckx:-10,headx:-12,shLz:66,shRz:58,shLx:-22,shRx:-10,elLx:40,elRx:34}],[.34,{py:-.09,pz:.28,px:.05,pelx:-3,bellyx:8,chestx:6,chesty:-12,chestz:-6,neckx:8,headx:10,shLz:34,shRz:22,shLx:-22,shRx:12,elLx:52,elRx:30}]],kick:[.035,{chestx:-420,bellyx:-240,neckx:160,headx:-380,py:.7,pz:1.1,chesty:-120,...qt({sh_z:380,sh_x:-200,el_x:-100})}],steps:[["R",.05,.24,.05,.4,-12],["L",.18,.36,-.04,.3,8]]},"combo-2":{p0:.27,hard:2,keys:[[.01,{py:-.13,pz:1.34,pelx:-4,bellyx:26,chestx:12,neckx:10,headx:6,...qt({sh_x:-62,sh_z:14,el_x:24})}],[.3,{py:-.11,pz:1.72,pelx:2,bellyx:15,chestx:13,chesty:8,neckx:-6,headx:-4,shLx:-16,shRx:14,shLz:40,shRz:46,elLx:40,elRx:30}]],kick:[.022,{bellyx:420,chestx:160,pz:6.2,pelx:-60,neckx:-260,headx:260,...qt({sh_x:-430,el_x:-160})}],steps:[["L",.03,.17,-.04,1.02,6,.07],["R",.14,.3,.07,1.62,-14,.07],["L",.28,.46,-.05,1.98,10,.06]]},"combo-3":{p0:1.72,hard:3,keys:[[0,{bellyx:20,chestx:18,neckx:14,headx:10,pelx:-20,...qt({sh_x:-70,sh_z:12,el_x:16,hip_x:26,kn_x:20})}],[.07,{pelx:-88,bellyx:16,chestx:12,neckx:18,headx:12,chesty:10,shLx:-70,shRx:-36,shLz:34,shRz:62,elLx:24,elRx:40,hipLx:52,hipRx:30,knLx:60,knRx:24,ftLx:20,ftRx:20}],[.38,{pelx:-90,bellyx:0,chestx:0,neckx:2,headx:0,chesty:0,chestz:0,pelz:0,pely:0,shLx:6,shRx:-4,shLz:74,shRz:58,elLx:14,elRx:26,hipLx:0,hipRx:2,hipLz:9,hipRz:13,knLx:2,knRx:6,ftLx:24,ftRx:30}]],kick:[.015,{bellyx:320,chestx:260,pelx:-120,headx:300,...qt({sh_x:-420,el_x:-120})}],kick2:[.42,.02,{chestx:-120,neckx:-200,headx:-160,...qt({hip_x:-150,kn_x:-120,sh_x:160,sh_z:80})}],fall:{t:.035,vy:.35,vz:3.2,slide:12,bounce:.14,let:.12},limp:{pel:[.03,1.25,.75],sh:[.3,1.9,.5],el:[.3,2.2,.5]}},"slash-0":{p0:0,hard:3,kneel:1.15,keys:[[.02,{py:-.2,pz:.3,chestx:28,bellyx:16,pelx:10,neckx:16,headx:14,...qt({sh_x:-24,el_x:38,sh_z:20})}],[.05,{pz:.76}],[.22,{py:-.5,pz:.7,pelx:-4,bellyx:14,chestx:20,neckx:18,headx:16,...qt({sh_x:-16,sh_z:16,el_x:22,ft_x:62})}],[.62,{chestx:30,bellyx:19,neckx:24,headx:18,chesty:-8,...qt({sh_x:-30,sh_z:9,el_x:14})}]],kick:[.035,{chestx:430,bellyx:200,neckx:-320,headx:420,chestz:-60,py:-.5,pz:1.8,...qt({sh_x:-250,sh_z:420,el_x:300})}],kick2:[.47,.02,{chestx:260,neckx:190,headx:280,...qt({sh_x:130,el_x:90})}],steps:[["L",.03,.17,-.03,.84,8,.06],["R",.1,.27,.03,1.08,-6,.06],["L",.24,.38,-.03,1.06,5,.03]],limp:{py:[.2,1.7,.8],sh:[.3,1.7,.4],head:[.3,2.6,.35]}},"cuts-0":{p0:-.13,hard:1,keys:[[.01,{px:-.09,py:-.1,pz:-.06,chesty:26,bellyy:10,chestx:22,bellyx:12,chestz:12,pely:8,neckx:-4,headx:6,heady:-18,shLz:24,shLx:12,shRx:-58,shRz:6,elLx:26,elRx:46}],[.22,{px:-.06,py:-.07,pz:-.06,chesty:12,bellyy:4,chestx:20,bellyx:14,chestz:4,neckx:-8,headx:-4,heady:-4,shLz:24,shLx:-22,elLx:56,shRx:-36,shRz:12,elRx:58}]],kick:[.035,{chesty:360,bellyy:160,chestx:300,chestz:150,neckx:-160,headx:200,heady:-300,px:-.8,py:-.7,shLx:180,shLz:170,shRx:-420,elRx:240}],steps:[["L",.07,.25,-.2,0,22],["R",.26,.46,0,.08,4]]},"cuts-1":{p0:-.06,hard:3,keys:[[.01,{chestx:-9,bellyx:-7,chesty:-18,bellyy:-6,chestz:-6,pely:-8,pelx:-40,neckx:-8,headx:-14,shLz:84,shRz:96,shLx:-52,shRx:-30,elLx:20,elRx:16,...qt({hip_x:12,kn_x:30,ft_x:30})}],[.2,{pelx:-88,bellyx:8,chestx:8,neckx:16,headx:10,chesty:-4,shLx:-56,shRx:-48,shLz:52,shRz:60,...qt({hip_x:36,kn_x:30,ft_x:24})}],[.42,{pelx:-90,pely:-4,bellyx:0,bellyy:0,chestx:0,chesty:0,chestz:0,neckx:2,headx:0,heady:12,shLx:4,shRx:0,shLz:66,shRz:82,elLx:34,elRx:14,hipLx:14,knLx:30,hipRx:0,knRx:3,hipLz:7,hipRz:14,ftLx:16,ftRx:30}]],kick:[.02,{chestx:-250,bellyx:-120,neckx:160,headx:-360,chesty:-220,pelx:-160,...qt({sh_z:620,sh_x:-340,el_x:-160,kn_x:160})}],kick2:[.45,.02,{neckx:-200,headx:-180,...qt({hip_x:-170,kn_x:-60,sh_z:120,sh_x:140})}],fall:{t:.03,vy:.85,vz:3,slide:12,bounce:.14,let:.12},limp:{pel:[.03,1.2,.75],sh:[.42,1.9,.5],el:[.42,2.2,.5]}},"thrust-0":{p0:0,hard:3,kneel:1.5,keys:[[.015,{pz:.17,py:-.08,pelx:-10,bellyx:24,chestx:22,neckx:-4,headx:12,...qt({sh_x:-46,sh_z:12,el_x:34})}],[.2,{pz:.22,py:-.1,bellyx:20,chestx:18,headx:18,neckx:8,shLx:-40,shRx:-34,elLx:66,elRx:58}],[.42,{pz:.34,py:-.14,pelx:4,bellyx:24,chestx:24,neckx:12,chesty:-10,shLx:-30,shRx:-24,elLx:74,elRx:52}],[.62,{py:-.5,pz:.24,pelx:-4,bellyx:15,chestx:22,neckx:18,headx:18,chesty:-4,...qt({sh_x:-20,sh_z:12,el_x:40,ft_x:62})}],[1.02,{chestx:30,bellyx:19,neckx:24,...qt({sh_x:-30,sh_z:9,el_x:16})}]],kick:[.018,{bellyx:420,chestx:200,pelx:-120,pz:2.2,neckx:-260,headx:380,...qt({sh_x:-360,el_x:-160})}],kick2:[.88,.02,{chestx:220,neckx:160,headx:240,...qt({sh_x:110,el_x:80})}],steps:[["L",.05,.21,-.05,.3,8,.05],["R",.15,.33,.05,.22,-10,.05],["L",.44,.58,-.05,.58,5,.04],["R",.54,.7,.04,.6,-6,.04]],limp:{py:[.6,1.7,.8],sh:[.67,1.7,.4],head:[.67,2.6,.35]}},"sweep-0":{p0:0,hard:2,keys:[[.01,{px:-.12,py:-.1,pz:.02,chesty:-44,bellyy:-18,pely:-16,chestx:6,bellyx:4,chestz:-20,neckx:-4,headx:6,heady:26,shRz:30,shRx:-44,shLx:-52,shLz:14,elLx:34,elRx:30}],[.24,{px:-.28,pz:.5,py:-.1,chesty:-26,bellyy:-10,pely:-22,chestx:24,bellyx:18,chestz:-6,neckx:8,headx:10,heady:6,shRz:26,shRx:-34,elRx:56,shLx:-36,shLz:18,elLx:62}],[.5,{py:-.16,chesty:-10,bellyx:14,chestx:14,chestz:4,neckx:-4,headx:0,shLz:24,shRz:20,shLx:-22,shRx:-18}]],kick:[.022,{chesty:-560,bellyy:-220,chestz:-320,chestx:90,px:-1.7,pz:2,py:-.5,neckx:-160,heady:420,headx:180,shRz:240,shRx:-320,elRx:200,shLx:-420,elLx:180}],steps:[["R",.04,.18,-.24,.3,-28,.07],["L",.15,.33,-.26,.72,-22,.07],["R",.32,.5,-.2,.5,-26,.05]]},"low-0":{p0:0,hard:3,keys:[[.01,{px:.05,py:-.16,pz:.16,chesty:30,bellyy:14,pely:8,chestx:13,bellyx:7,chestz:16,pelz:6,neckx:6,headx:16,heady:-10,shRz:24,shRx:-44,elRx:40,shLx:10,shLz:40,elLx:30}],[.13,{pelx:-34,bellyx:8,chestx:4,chesty:14,neckx:-6,headx:-12,shLz:58,shRz:50,shLx:-30,shRx:-50,hipLx:46,knLx:56,hipRx:26,knRx:40,ftLx:16,ftRx:16}],[.26,{pelx:-84,bellyx:10,chestx:8,neckx:16,headx:10,chesty:4,shLx:-50,shRx:-44,shLz:54,shRz:60}],[.5,{pelx:-90,bellyx:0,bellyy:0,chestx:0,chesty:0,chestz:0,pelz:0,neckx:2,headx:0,heady:16,shLx:4,shRx:-2,shLz:78,shRz:60,elLx:18,elRx:36,hipLx:18,knLx:40,hipRx:0,knRx:3,hipLz:10,hipRz:12,ftLx:12,ftRx:30}]],kick:[.022,{chestx:160,chesty:360,bellyx:80,chestz:200,py:-1.6,pz:1.7,neckx:-160,headx:300,shRx:-380,shLz:380,elRx:260}],kick2:[.5,.02,{neckx:-180,headx:-170,...qt({hip_x:-120,kn_x:-60,sh_x:120,sh_z:80})}],steps:[["L",.05,.2,-.05,.34,10,.06]],fall:{t:.17,vy:.25,vz:1.9,slide:11,bounce:.14,let:.14},limp:{pel:[.15,1.5,.8],sh:[.46,1.9,.5],el:[.46,2.2,.5]}}},cp={chest:0,belly:.3,pel:.9,px:.6,py:.9,pz:.6,neck:1.3,head:1.5,sh:1.1,el:1.7,ha:2.2,hip:1,kn:1,ft:1},Pn={shRx:6,shRz:9,elRx:14,haRx:4,shLx:4,shLz:7,elLx:14};var mu=i=>{let e=i[0][1];return[[0,Object.fromEntries(Object.entries(e).map(([n,s])=>[n,(Pn[n]??0)+(s-(Pn[n]??0))*.45]))],[.13,e],...i.slice(1).map(([n,s])=>[n+.18,s])]},gu=i=>i.map(([e,t,n,...s])=>[e,t+.18,n+.18,...s]),xu=(...i)=>Object.fromEntries(i.map(e=>[e,0])),hp={light:{hurts:"light",from:.4,to:.8,end:1.45,keys:mu([[.06,{chesty:-40,bellyy:-14,pely:-10,shRx:-104,shRz:64,elRx:64,haRx:-6,shLx:-34,elLx:40,shLz:16,pz:-.1,py:-.05,pelx:4}],[.2,{pz:-.8,py:-.1}],[.36,{chesty:0,bellyy:2,pely:4,chestx:16,bellyx:8,shRx:-62,shRz:30,elRx:12,haRx:34,shLx:26,shLz:26,neckx:-8}],[.5,{shRx:-36,shRz:-34,chesty:34,bellyy:14,chestx:18,elRx:22,haRx:22}],[.72,{...xu("chesty","bellyy","pely","chestx","bellyx","neckx","pelx","pz","py"),...Pn}]]),steps:gu([["L",.12,.38,.02,-.92,0,.08],["R",.3,.5,-.02,-.36,0,.05],["L",.72,.98,0,0,0,.07],["R",.9,1.12,0,0,0,.05]])},heavy:{hurts:"heavy",from:.52,to:.95,end:1.6,keys:mu([[.06,{chesty:-58,bellyy:-22,pely:-20,shRx:-58,shRz:78,elRx:50,haRx:14,shLx:-46,elLx:46,shLz:10,pz:-.04,py:-.1,chestz:-6}],[.3,{pz:-.86,py:-.15}],[.48,{chesty:22,bellyy:12,pely:16,chestx:12,shRx:-68,shRz:16,elRx:8,haRx:46,shLx:30,shLz:40}],[.68,{chesty:38,bellyy:18,pely:20,shRx:-60,shRz:-8,elRx:14,haRx:34}],[.78,{...xu("chesty","bellyy","pely","chestx","chestz","pz","py"),...Pn}]]),steps:gu([["L",.2,.5,.03,-1,0,.09],["R",.42,.64,-.03,-.4,0,.05],["L",.78,1.06,0,0,0,.07],["R",.98,1.22,0,0,0,.05]])},over:{hurts:"fall",from:.52,to:.95,end:2.1,keys:mu([[.06,{chesty:-16,chestx:-16,bellyx:-8,shRx:-170,shRz:16,elRx:62,haRx:-8,shLx:-120,shLz:14,elLx:50,pz:.04,py:-.08}],[.3,{pz:-.88,py:-.15}],[.48,{chesty:22,chestx:20,bellyx:10,pelx:6,shRx:-92,shRz:-2,elRx:8,haRx:30,shLx:-20,shLz:24,elLx:24,neckx:-14}],[.66,{shRx:-66,haRx:26}],[1.2,{...xu("chesty","chestx","bellyx","pelx","neckx","pz","py"),...Pn}]]),steps:gu([["L",.2,.5,.03,-1.02,0,.1],["R",.42,.64,-.02,-.42,0,.05],["L",1.2,1.5,0,0,0,.07],["R",1.44,1.7,0,0,0,.05]])}};var si=["pelvis","belly","chest","neck","head",...["L","R"].flatMap(i=>["uarm","farm","hand","thigh","shin","foot"].map(e=>e+i))],Zy={pelvis:[0,.97,0],belly:[0,1.08,0],chest:[0,1.24,0],neck:[0,1.535,-.005],head:[0,1.6,0],uarm:[.215,1.465,-.005],farm:[.255,1.175,-.01],hand:[.275,.915,.03],thigh:[.1,.925,0],shin:[.112,.5,.005],foot:[.118,.085,-.02]},up=Object.fromEntries(si.map(i=>{let e=/[LR]$/.test(i)?i.at(-1):"",t=Zy[e?i.slice(0,-1):i];return[i,e==="R"?[-t[0],t[1],t[2]]:t]})),Ga={belly:"pelvis",chest:"belly",neck:"chest",head:"neck"};for(let i of"LR")Object.assign(Ga,{["uarm"+i]:"chest",["farm"+i]:"uarm"+i,["hand"+i]:"farm"+i,["thigh"+i]:"pelvis",["shin"+i]:"thigh"+i,["foot"+i]:"shin"+i});var cs=Object.fromEntries(Object.entries(Ga).map(([i,e])=>[i,Ve(up[i],up[e])])),vu={px:[2.6,.8],py:[3.4,.75],pz:[2.6,.85],pel:[3.2,.7],belly:[3.8,.6],chest:[3.6,.5],neck:[4.2,.5],head:[4.6,.45],sh:[2.7,.52],el:[3,.45],hip:[2.8,.6],kn:[3,.6],ft:[5,.8],ha:[4,.5]},Jy={sh:[3.9,.78],el:[4.4,.78],ha:[4.2,.78],chest:[4.6,.78],belly:[4.6,.78],pel:[4,.8],neck:[4,.8],head:[4,.8]},fp=Object.fromEntries(Object.entries(vu).map(([i,[e]])=>[i,[e*.8,.95]])),Wa=["px","py","pz",...["pel","belly","chest","neck","head"].flatMap(i=>["x","y","z"].map(e=>i+e)),...["L","R"].flatMap(i=>[["sh","xyz"],["el","x"],["ha","xz"],["hip","xz"],["kn","x"],["ft","x"]].flatMap(([e,t])=>[...t].map(n=>e+i+n)))],et=Object.fromEntries(Wa.map((i,e)=>[i,e])),_p=i=>i.length===2&&i[0]==="p"?i:Object.keys(vu).find(e=>e.length>1&&i.startsWith(e)&&e!=="px"&&e!=="py"&&e!=="pz"),dp=Wa.map(_p),pp=Wa.map(i=>i[0]==="p"&&i.length===2?1:Mn),mp=ft(cs.shinL),gp=ft(cs.footL),$y=[0,-.085,.1],yu={};for(let i of"LR")for(let[e,t]of[["thigh","shin"],["shin","foot"]]){let n=xt(cs[t+i]);yu[e+i]=vt($l(n,vn(n,[0,0,-1])))}var jy=[0,-.085,.012],Qy=38*Mn,ev=Oa([0,-1,0],[0,0,1],[-1,0,0]),xp=["pelvis","belly","chest","head"];function yp(i,e){let t=Wa.length,n=new Float64Array(t),s=new Float64Array(t),r=new Float64Array(t),a=new Float64Array(t),o=new Float64Array(t),l=new Float64Array(t),c={x:0,z:2.05,psi:0},h={},f={},u={P:{},Q:{}},p=sc({pace:[Ln.walk,2.4],period:[1,.7],duty:[.62,.45],lift:[.07,.1],heel:[20,35],toe:[13,9],home:A=>({x:A==="L"?.118:-.118,z:.1,yaw:0})}),_={L:{x:0,z:0,yaw:0,lift:0,tip:0},R:{x:0,z:0,yaw:0,lift:0,tip:0}},d={mode:"idle",t:0,th:0,keys:[],kicks:[],limp:[],steps:[],fall:null,T:null,tv:null,land:0,air:0,wait:1,swing:null,told:!1,hurtAt:9,vel:[0,0],nudge:null,ai:"full",turnN:0,script:null,hits:0},g=(...A)=>{for(let O=0;O<t;O++){let S=vu[dp[O]];for(let C of A)S=C[dp[O]]??S;a[O]=S[0]*2*Math.PI,o[O]=S[1]}};g();for(let A in Pn)n[et[A]]=r[et[A]]=Pn[A]*Mn;let m=A=>{let O=Math.cos(c.psi),S=Math.sin(c.psi);return[c.x+A[0]*O+A[2]*S,A[1],c.z-A[0]*S+A[2]*O]},I=(A,O)=>{let S=Math.cos(c.psi),C=Math.sin(c.psi),U=A-c.x,z=O-c.z;return[U*S-z*C,0,U*C+z*S]},D=A=>{for(let O in A)r[et[O]]=A[O]*pp[et[O]]};function v(A,O=!0){let S=m([d.T?d.T[0]:n[et.px],0,d.T?d.T[2]:n[et.pz]]),C=c.psi+d.th,U=Ft(c.psi-A),z=Math.cos(U),$=Math.sin(U),le=s[et.px],oe=s[et.pz];s[et.px]=le*z+oe*$,s[et.pz]=-le*$+oe*z,c.x=S[0],c.z=S[2],c.psi=A,d.th=O?Ft(C-A):0,n[et.px]=n[et.pz]=r[et.px]=r[et.pz]=0,d.T&&(d.T=[0,d.T[1],0])}let w=(A,O,S)=>{let C=9,U=E(A,O);for(let z of S??si){let $=O[z],le=U[z][1];for(let oe of i[z]){let ce=le+Pe($,oe)[1];ce<C&&(C=ce)}}return C},E=(A,O)=>{let S={pelvis:A};for(let C of si)C!=="pelvis"&&(S[C]=He(S[Ga[C]],Pe(O[Ga[C]],cs[C])));return S};function P(){let A=ce=>l[et[ce]],O=ce=>Ie(Ot(A(ce+"y")),Ie(Sn(A(ce+"x")),Ua(A(ce+"z")))),S=Ot(d.th),C=Ot(-d.th),U=d.T?[...d.T]:[A("px"),.97+A("py"),A("pz")],z={pelvis:Ie(Ot(Math.PI),Ie(O("pel"),S))};for(let ce of["belly","chest","neck","head"])z[ce]=Ie(z[Ga[ce]],Ie(C,Ie(O(ce),S)));for(let[ce,me]of[["L",1],["R",-1]])z["uarm"+ce]=Ie(z.chest,Ie(Ua(me*A("sh"+ce+"z")),Ie(Sn(A("sh"+ce+"x")),Ot(me*A("sh"+ce+"y"))))),z["farm"+ce]=Ie(z["uarm"+ce],Sn(-A("el"+ce+"x"))),z["hand"+ce]=Ie(z["farm"+ce],Ie(Sn(A("ha"+ce+"x")),Ua(me*A("ha"+ce+"z"))));let $=d.air,le={},oe=(mp+gp)*.997;if($<1)for(let ce=0;ce<3;ce++)for(let me of"LR"){let ge=_[me],K=I(ge.x,ge.z),pe=[K[0],0+ge.lift,K[2]],ve=He(U,Pe(z.pelvis,cs["thigh"+me])),Se=Ot(ge.yaw-c.psi),he=Math.max(ge.tip,A("ft"+me+"x")*(d.mode==="idle"?0:1)),Re,k,be;ge.tip<0&&(he=ge.tip);for(let we=0;we<90&&(Re=Ie(Se,Sn(he)),k=Ve(pe,Pe(Re,$y)),he<0&&(k[1]+=.18*Math.sin(-he)),!(ft(Ve(k,ve))<=oe||he>1.25));we++)he+=.013;be=ft(Ve(k,ve))-oe,be>0&&$<.02&&(U=un(U,xt(Ve(k,ve)),be)),le[me]=[k,Re,Se]}for(let[ce,me]of[["L",1],["R",-1]]){let ge=He(U,Pe(z.pelvis,cs["thigh"+ce])),K,pe,ve,Se,he;if($>0&&(K=Ie(z.pelvis,Ie(Ua(me*A("hip"+ce+"z")),Sn(-A("hip"+ce+"x")))),pe=Ie(K,Sn(A("kn"+ce+"x"))),ve=He(ge,Pe(K,cs["shin"+ce])),Se=He(ve,Pe(pe,cs["foot"+ce])),he=Ie(pe,Sn(A("ft"+ce+"x")))),$<1){let[Re,k,be]=le[ce],we=mt($),L=xt(He(He(Pe(be,[0,0,1]),Wt(Pe(z.pelvis,[0,0,1]),.5)),Pe(be,[me*.12,0,0]))),x=Re,Y=k;$>0&&(x=He(Wt(Re,1-we),Wt(Se,we)),L=He(Wt(L,1-we),Wt(xt(He(Ve(ve,Wt(He(ge,Se),.5)),[1e-4,1e-4,1e-4])),we)),Y=Bn(k,he,we));let T=Fa(ge,x,mp,gp,L),q=xt(Ve(T,ge)),xe=xt(Ve(x,T)),de=xt(Ve(x,ge)),re=xt(un(L,de,-tn(L,de))),ae=vn(de,re),ye=Wt(ae,-1);z["thigh"+ce]=Ie($l(q,ye),yu["thigh"+ce]),z["shin"+ce]=Ie($l(xe,ye),yu["shin"+ce]),z["foot"+ce]=Y}else z["thigh"+ce]=K,z["shin"+ce]=pe,z["foot"+ce]=he}return[U,z]}function y(A,O,S){let C=(U,z,$,le)=>{let oe=vi($,le),ce={...z};for(let me of U)ce[me]=Ie(oe,z[me]);return ce};for(let U of"LR")for(let[z,$,le,oe]of[[["thigh"+U,"shin"+U,"foot"+U],["shin"+U,"foot"+U],1.2,0],[["uarm"+U,"farm"+U,"hand"+U],["uarm"+U,"farm"+U,"hand"+U],1.5,.6]])if(w(A,O,$)<0){let ce=0,me=le,ge=un(Pe(O[z[0]],[0,-1,0]),Pe(O[z[1]],[0,-1,0]),oe),K=xt(He(vn(ge,[0,1,0]),[1e-9,1e-9,1e-9]));for(let pe=0;pe<8;pe++){let ve=(ce+me)/2;w(A,C(z,O,K,ve),$)<0?ce=ve:me=ve}O=C(z,O,K,me)}if(S>0)for(let U of"LR"){let z=["uarm"+U,"farm"+U,"hand"+U],$=K=>w(A,K,["hand"+U]);if($(O)<.01)continue;let le=un(Pe(O[z[0]],[0,-1,0]),Pe(O[z[1]],[0,-1,0]),.6),oe=xt([le[0]+1e-9,0,le[2]+1e-9]),ce=xt(He(vn(le,[oe[0],-.3,oe[2]]),[1e-9,1e-9,1e-9])),me=0,ge=1.9;for(let K=0;K<9;K++){let pe=(me+ge)/2;$(C(z,O,ce,pe))<0?ge=pe:me=pe}O=y(A,C(z,O,ce,me*S),0)}return O}function b(A){let O=Math.max(1,Math.round(A*480)),S=A/O;for(let C=0;C<O;C++){let U=d.t+C*S;for(;d.keys.length&&d.keys[0][0]<=U;)D(d.keys.shift()[1]);for(;d.kicks.length&&d.kicks[0][0]<=U;){let z=d.kicks.shift()[1];for(let $ in z)s[et[$]]+=z[$]*pp[et[$]]}for(;d.limp.length&&d.limp[0][0]<=U;){let[,z,$,le]=d.limp.shift();for(let oe=0;oe<t;oe++)Wa[oe].startsWith(z)&&(a[oe]=$*2*Math.PI,o[oe]=le)}for(let z=0;z<t;z++)s[z]+=(a[z]*a[z]*(r[z]-n[z])-2*o[z]*a[z]*s[z])*S,n[z]+=s[z]*S}}let B=(A,O,S)=>{let C={};for(let U in S){let z=(A+O*cp[_p(U)]).toFixed(4);(C[z]??={})[U]=S[U]}return Object.entries(C).map(([U,z])=>[+U,z]).sort((U,z)=>U[0]-z[0])};function X(A,O=0){d.steps=A.map(([S,C,U,z,$,le,oe=.08])=>{let ce=Pe(Ot(Math.PI+d.th),[S==="L"?.118:-.118,0,.1]);return{f:S,a:d.t+C,b:d.t+U,to:[ce[0]+z,ce[2]+$-O],yaw:le*Mn+Math.PI+d.th,h:oe,from:null}})}function F(){for(let A of"LR"){let O=_[A];O.lift=0,O.tip=0;for(let S of d.steps){if(S.f!==A||d.t<S.a||S.done)continue;if(!S.from){for(let $ of d.steps)$.f===A&&$!==S&&$.a<S.a&&($.done=!0);S.from={x:O.x,z:O.z,yaw:O.yaw}}let C=Math.min(1,(d.t-S.a)/(S.b-S.a)),U=C*C*(3-2*C),z=m([S.to[0],0,S.to[1]]);O.x=wt(S.from.x,z[0],U),O.z=wt(S.from.z,z[2],U),O.yaw=S.from.yaw+Ft(S.yaw+c.psi-S.from.yaw)*U,C<1?(O.lift=S.h*Math.sin(Math.PI*C),O.tip=.5*Math.sin(Math.PI*C)*(1-C)):S.done=!0}}}function V(){v(c.psi+d.th),d.th=0,d.mode="idle",d.T=null,d.air=0,d.steps=[],d.keys=[],d.kicks=[],d.limp=[],d.swing=null,g();for(let A=0;A<t;A++)r[A]=0;D(Pn),p.begin({..._.L,up:0},{..._.R,up:0}),d.vel=[0,0]}function R(A,O,S){d.hits++;let C=_u[A];if(d.mode==="rise"&&d.T&&d.t>.5&&(n[et.px]=d.T[0],n[et.py]=Math.min(d.T[1]-.97,-.31),n[et.pz]=d.T[2],d.T=null),d.mode==="lie"||d.T){let U=O-c.psi;d.mode!=="fly"&&(d.mode="fly",d.due=!1,d.fixed=null,d.land=0,d.tv=[Math.sin(U)*1.3,1.5,Math.cos(U)*1.3],d.keys=[[0,_u["low-0"].keys.at(-1)[1]]],d.kicks=[],d.air=1);for(let[z,$]of[["chestx",330],["bellyx",240],["headx",-300],["hipLx",260],["hipRx",200],["knLx",300],["knRx",340],["shLz",-260],["shRz",-220],["elLx",300],["elRx",200]])s[et[z]]+=$*Mn;return}if(n[et.py]<-.3){let U=$=>Object.fromEntries(Object.entries($).flatMap(([le,oe])=>le[2]==="_"?[[le.slice(0,2)+"L"+le[3],oe],[le.slice(0,2)+"R"+le[3],oe]]:[[le,oe]])),z={ft_x:62};C={p0:0,hard:3,kneel:.78,steps:[],kick:[.02,U({chestx:-300,bellyx:-200,headx:260,neckx:120,sh_x:160,sh_z:200})],keys:[[0,U({py:-.5,pz:.03,pelx:-10,bellyx:-12,chestx:-16,neckx:6,headx:20,sh_x:14,sh_z:30,el_x:30,...z})],[.16,U({py:-.5,pz:.03,pelx:-2,bellyx:8,chestx:10,neckx:14,headx:14,sh_x:-14,sh_z:16,el_x:26,...z})],[.42,U({chestx:28,bellyx:18,neckx:22,headx:18,sh_x:-28,sh_z:10,el_x:16})]]}}v(O),d.t=0,d.mode="react",d.script=C,d.swing=null,g(),d.air=0,d.T=null;for(let U=0;U<t;U++)U>2&&(r[U]=0);r[et.px]=r[et.pz]=0,d.keys=C.keys.map(([U,z])=>[U,"pz"in z?{...z,pz:z.pz-C.p0}:z]),d.kicks=[...B(0,C.kick[0],C.kick[1]),...C.kick2?B(C.kick2[0],C.kick2[1],C.kick2[2]):[]].sort((U,z)=>U[0]-z[0]),d.limp=Object.entries(C.limp??{}).map(([U,[z,$,le]])=>[z,U,$,le]).sort((U,z)=>U[0]-z[0]),X(C.steps??[],C.p0),d.fall=C.fall??null,d.land=0,d.hurtAt=0}function G(A,O){d.swing={name:A,...hp[A],struck:!1},d.mode="swing",d.t=0,v(c.psi+d.th),d.th=0,g(Jy);let S=st(O-Ln.stand+.82,...Ln.lunge)/.82;d.keys=d.swing.keys.map(([C,U])=>[C,"pz"in U?{...U,pz:U.pz*S}:U]),d.kicks=[],d.limp=[],X(d.swing.steps.map(([C,U,z,$,le,...oe])=>[C,U,z,$,le*S,...oe])),e.swing?.(A)}function ee(){d.mode="rise",d.t=0,d.kicks=[],d.limp=[],d.steps=[],d.keys=[],g(fp);let A=!!d.T;if(d.rise={fell:A,from:d.T?[...d.T]:null},A){let O=d.th;d.th=0,v(c.psi+n[et.pely]),d.th=O,s[et.pely]=0,n[et.pely]=0,r[et.pely]=0,d.rise.from=[...d.T];let S=[0,0,-1];for(let C of"LR"){let U=m([C==="L"?-.14:.14,0,-.5]);Object.assign(_[C],{x:U[0],z:U[2],yaw:c.psi+Math.PI,lift:0,tip:0})}d.keys=[[0,{pelx:-72,pelz:0,bellyx:20,chestx:18,neckx:16,headx:6,hipLx:66,knLx:92,hipRx:52,knRx:96,hipLz:5,hipRz:5,ftLx:14,ftRx:14,shLx:36,shRx:36,shLz:30,shRz:30,elLx:24,elRx:24,heady:0,chesty:0,chestz:0}],[.24,{pelx:-34,bellyx:24,chestx:20}],[.5,{pelx:30,bellyx:18,chestx:14,neckx:-14,headx:-10,shLx:-48,shRx:-40,shLz:14,shRz:14,elLx:30,elRx:34,ftLx:0,ftRx:0}],[.92,{pelx:22,bellyx:10,chestx:8}],[1.15,{pelx:0,bellyx:0,chestx:0,neckx:0,headx:0,hipLx:0,hipRx:0,knLx:0,knRx:0,hipLz:0,hipRz:0,...Pn}]]}else v(c.psi+d.th),d.th=0,d.keys=[[0,{pelx:6,bellyx:14,chestx:14,neckx:-6,headx:-6,chesty:0,pz:-.06,px:0,ftRx:50,ftLx:0,shLx:-30,shRx:-20,shLz:12,shRz:12,elLx:34,elRx:34}],[.28,{py:-.34,pz:-.16}],[.62,{py:-.12,pz:-.22,pelx:8,ftRx:0}],[.95,{py:0,pelx:0,bellyx:0,chestx:0,neckx:0,headx:0,pelz:0,...Pn}]],X([["L",.06,.3,-.02,-.3,0,.09],["R",.66,.9,.02,-.2,0,.06]])}let H=[[0,0,0],[.42,-.06,.17],[.72,-.3,.36],[.95,-.4,.56],[1.28,-.41,.88],[1.5,-.4,.97]];function Z(A,O){d.t+=A,d.hurtAt+=A,d.clock=(d.clock??0)+A,d.due&&(d.due=!1,d.mode==="lie"&&ee());let S=O.at[0],C=O.at[1];if(d.mode==="idle"){let oe=c.x-S,ce=c.z-C,me=Math.hypot(oe,ce)||1e-6,ge=Ft(Math.atan2(oe,ce)-c.psi);c.psi+=st(ge*5,-2.6,2.6)*A;let K=Ln.stand+(O.down?.55:0),pe=[0,0];if(d.ai!=="still"){let T=me-K,q=d.walks?T>.03:T>.22,xe=me<Ln.near;if(d.walks=q,q||xe){let de=xe?.75:-1*st(T*2.2+.25,.3,1);pe=[oe/me*de*Ln.walk,ce/me*de*Ln.walk]}}d.nudge&&(pe=d.nudge.v,d.nudge.t-=A,d.nudge.t<=0&&(d.nudge=null));let ve=1-Math.exp(-8*A);d.vel=d.vel.map((T,q)=>T+(pe[q]-T)*(d.nudge?1-Math.exp(-16*A):ve)),c.x+=d.vel[0]*A,c.z+=d.vel[1]*A;let Se=Math.hypot(...d.vel),he=p.step({x:c.x,z:c.z,yaw:c.psi+Math.PI},d.vel,Math.hypot(...pe)>.1,A);for(let T of"LR")Object.assign(_[T],{x:he[T].x,z:he[T].z,yaw:he[T].yaw,lift:he[T].lift,tip:he[T].tip*Mn});let Re=st(Se/Ln.walk,0,1),k=p.phase,be=p.duty(),we=Math.cos(2*Math.PI*(k-(1-be))),L=Math.cos(4*Math.PI*(k-(1-be)/2)),x=d.clock*1.9,Y=(1-Re)*mt((3.4-me)/1.2);if(D({bellyx:2*Math.sin(x)+4*Y,pelz:1.6*Math.sin(x*.5)*(1-Re),px:.018*Math.sin(x*.5)*(1-Re),shRz:9+5*Y,haRx:4-14*Y+3*Math.sin(x*.5+1),shLz:7+5*Y,headx:2*Math.sin(x+2),heady:3*Math.sin(x*.37),py:Re*(-.022+.014*L),pelx:Re*3,chesty:Re*we*-9-14*Y,pely:Re*we*5,chestx:Re*3+4*Y+1.5*Math.sin(x-.5),shLx:4+Re*we*24-20*Y,shRx:6-Re*we*12-14*Y+2*Math.sin(x),elLx:14+Re*14+34*Y,elRx:14+Re*8+52*Y+3*Math.sin(x+1),neckx:Re*-3}),d.ai==="full"&&!O.down&&(Math.abs(me-K)<.3&&Math.abs(ge)<.3&&(d.wait-=A),d.wait<=0&&!O.safe)){let T=d.turnN++%5;G(["light","heavy","light","over","heavy"][T],me),d.wait=wt(...Ln.wait,Math.random())}}else if(d.mode==="swing"){if(d.t<.3){let oe=Ft(Math.atan2(c.x-S,c.z-C)-c.psi);c.psi+=st(oe*6,-2,2)*A}F(),d.t>d.swing.end&&V()}else if(d.mode==="react"){F();let oe=d.script;if(oe.fall&&d.t>=oe.fall.t)d.mode="fly",d.T=[n[et.px],.97+n[et.py],n[et.pz]],d.T=P()[0],d.tv=[0,oe.fall.vy,oe.fall.vz];else if(!oe.fall){let ce=oe.kneel;if(ce&&d.t>ce+.25)ee();else if(!ce&&d.t>(oe.hard>1?.78:.62)){if(!d.back){d.back=!0,d.keys=[],g(fp);for(let me=3;me<t;me++)r[me]=0;r[et.py]=0,D(Pn)}d.t>(oe.hard>1?1.12:.95)&&V()}(d.mode!=="react"||d.t<.6)&&(d.back=!1)}}else if(d.mode==="rise")if(d.th*=Math.exp(-9*A),Math.abs(d.th)<.001&&(d.th=0),d.rise.fell){let oe=0;for(;oe<H.length-2&&d.t>H[oe+1][0];)oe++;let ce=H[oe],me=H[oe+1],ge=st((d.t-ce[0])/(me[0]-ce[0]),0,1),K=(ve,Se)=>{let he=H[Math.max(0,ve-1)],Re=H[Math.min(H.length-1,ve+1)];return ve===0||ve===H.length-1?0:(Re[Se]-he[Se])/(Re[0]-he[0])},pe=(ve,Se)=>{let he=me[0]-ce[0],Re=oe===0&&ve===2?Se:ce[ve],k=me[ve],be=ge*ge,we=be*ge;return Re*(2*we-3*be+1)+K(oe,ve)*he*(we-2*be+ge)+k*(3*be-2*we)+K(oe+1,ve)*he*(we-be)};d.T=[0,pe(2,d.rise.from[1]),pe(1,0)],d.air=1-mt((d.t-.22)/.36),d.t>1.52&&(n[et.px]=0,n[et.py]=d.T[1]-.97,n[et.pz]=d.T[2],s[et.px]=s[et.py]=s[et.pz]=0,d.T=null,V(),d.wait=.5)}else F(),d.t>1.3&&(V(),d.wait=.5);b(A),l.set(n);{let oe=Math.hypot(u.P.pelvis?u.P.pelvis[0]-S:9,u.P.pelvis?u.P.pelvis[2]-C:9),ce=/react|fly|rise/.test(d.mode)&&oe<2.1?d.mode!=="fly"&&n[et.py]<-.3?.35:1:0;d.open=(d.open??0)+(ce-(d.open??0))*(1-Math.exp(-(ce?16:6)*A)),d.her=[S,C],d.T||(l[et.shRz]+=d.open*26*Mn,l[et.elRx]*=1-.35*d.open);let me=W(!0)[1],ge=Pe(me,[0,1,0]),K=Math.hypot(ge[0],ge[2]),pe=u.P.pelvis?Math.atan2(S-u.P.pelvis[0],C-u.P.pelvis[2]):0,ve=Ft(pe-Math.atan2(ge[0],ge[2])),Se=d.open*mt(K/.5)*(ve>-2&&ve<1.5?1.5-ve:ve<=-2?-3.5*(1-mt((-2-ve)/.9))*-1:0);d.side=(d.side??0)+(Math.min(2.4,Se)-(d.side??0))*(1-Math.exp(-20*A))}if(d.mode==="react"||d.mode==="fly"){let oe=mt((d.t-.15)/.25)*(d.fall?1-mt((d.t-d.fall.t+.1)/.15):1);if(oe>0)for(let[ce,me,ge,K]of[["chestx",2.6,1.3,0],["bellyx",1.8,.9,1],["chesty",3.4,.8,2],["headx",3.5,1.1,1.5],["shLx",5,1,.4],["shRx",5,1.2,2.2],["elLx",6,.9,1.1],["elRx",6,1.1,3]])l[et[ce]]+=oe*me*Mn*Math.sin(2*Math.PI*ge*d.t+K)}let U,z;if(d.mode==="fly"||d.mode==="lie"){let oe=d.fall;d.mode==="fly"&&(d.tv[1]-=16*A,d.T=un(d.T,d.tv,A),d.air=Math.max(.03,Math.min(1,(d.t-oe.t)/oe.let))),[U,z]=P();let ce=w(U,z,xp);if(ce<0){if(d.T=U=[U[0],U[1]-ce,U[2]],d.land)d.tv[1]<0&&(d.tv[1]=0);else{d.land=d.t,d.tv[1]=oe.bounce*Math.abs(d.tv[1]);let K=m(U);e.land?.([K[0],.02,K[2]],m([0,0,1]))}let me=Math.hypot(d.tv[0],d.tv[2]),ge=Math.max(0,me-oe.slide*A)/Math.max(me,1e-6);d.tv[0]*=ge,d.tv[2]*=ge}d.air>=.5&&(z=y(U,z,d.land&&d.t>d.land+.12?mt((d.t-d.land-.12)/.32):0)),d.land&&d.t>d.land+.6&&d.mode==="fly"&&(d.mode="lie",d.lieT=d.t,d.stay=wt(...Ln.lie,Math.random())),d.mode==="lie"&&d.t>d.lieT+d.stay&&(d.due=!0,d.fixed=z,d.fixedT=0)}else{if([U,z]=P(),d.fixed){d.fixedT+=A;let oe=1-mt(d.fixedT/.35);if(oe<=0)d.fixed=null;else for(let ce of si)/arm|hand/.test(ce)&&(z[ce]=Bn(z[ce],d.fixed[ce],oe))}if(d.mode==="rise"&&d.rise.fell&&d.t<.8){let oe=w(U,z,xp);oe<0&&(U=[U[0],U[1]-oe,U[2]]),z=y(U,z,0)}}let $=E(U,z),le=Ot(c.psi);for(let oe of si)u.P[oe]=m($[oe]),u.Q[oe]=Ie(le,z[oe]);return u}function J(A,O){A.set(u.P.pelvis,O),O+=3;for(let S of si)A.set(u.Q[S],O),O+=4;return O}let W=A=>{if(!u.Q.handR)return[[0,0,0],[0,0,0,1]];let O=u.Q.handR,S=He(u.P.handR,Pe(O,jy)),C=Ie(O,Ie(Sn(Qy),ev));if(A)return[S,C];d.side>.001&&(C=Ie(Ot(-d.side),C));let U=d.mode==="lie"||d.mode==="fly"&&d.land?mt((d.t-d.land-.05)/.3):d.mode==="rise"&&d.rise.fell?1-mt(d.t/.45):0;if(U>0){let z=Pe(C,[0,1,0]),$=xt([z[0],0,z[2]]),le=st((.02-S[1])/1,-.5,.5),oe=Math.sqrt(1-le*le);C=Bn(C,Ie(Ur(z,[$[0]*oe,le,$[2]*oe]),C),U)}else if(S[1]+Pe(C,[0,1,0])[1]<.012){let $=Pe(C,[0,1,0]),le=xt([$[0],0,$[2]]),oe=st(.012-S[1],-1,1),ce=Math.sqrt(1-oe*oe);C=Ie(Ur($,[le[0]*ce,oe,le[2]*ce]),C)}return[S,C]},se=()=>{let A=S=>u.P[S],O=(S,C)=>He(u.P[S],Pe(u.Q[S],C));return[[A("pelvis"),A("chest"),.125],[A("chest"),A("neck"),.125],[A("head"),O("head",[0,.16,0]),.09],[A("uarmL"),A("uarmR"),.07],...["L","R"].flatMap(S=>[[A("thigh"+S),A("shin"+S),.07],[A("uarm"+S),A("farm"+S),.05],[A("shin"+S),A("foot"+S),.05]])]},te={place(A){let O=1-Math.exp(-A*7),S=d.T??[n[et.px],0,n[et.pz]],C=d.mode==="react"?[S[0]+(r[et.px]-S[0])*O,0,S[2]+(r[et.pz]-S[2])*O]:d.mode==="swing"?[S[0],0,S[2]+(r[et.pz]-S[2])*O]:S,U=m(C);if(d.mode==="idle"){let z=Math.min(A,.35);U[0]+=d.vel[0]*z,U[2]+=d.vel[1]*z}return U},get lying(){return d.mode==="lie"||d.mode==="fly"||d.mode==="rise"&&d.t<.3},give(A,O,S){if(d.mode!=="idle"||Math.abs(A)<.12||O<.2)return;let C=st(-A*.35,-hn.robot,hn.robot),U=Math.min(.32,O-.06);d.nudge={t:U,v:[S[0]*C/U*1.25,S[1]*C/U*1.25]}}};function N(A,O,S){Object.assign(c,{x:A,z:O,psi:S}),n.fill(0),s.fill(0),d.T=null,d.th=0;for(let C in Pn)n[et[C]]=Pn[C]*Mn;for(let C of"LR"){let U=m([C==="L"?-.118:.118,0,-.1]);Object.assign(_[C],{x:U[0],z:U[2],yaw:S+Math.PI,lift:0,tip:0})}V()}return{get low(){return d.mode==="react"&&n[et.py]<-.35},S:d,base:c,world:u,step:Z,hit:R,attack:G,put:N,write:J,blade:W,solid:se,enemy:te,shove:(A,O)=>{d.T||(c.x+=A,c.z+=O)},feet:_,at:()=>{let A=d.T?m(d.T):m([n[et.px],0,n[et.pz]]);return[A[0],A[2]]}}}function vp(i,e){let t=[];for(let s=-1;s<2;s++)for(let r=-1;r<2;r++)for(let a=-1;a<2;a++)(s||r||a)&&t.push([s,r,a]);let n={};for(let s of si){let r=[],a=i[s];a.updateWorldMatrix(!0,!0);let o=a.matrixWorld.clone().invert(),l=h=>{if(!(h!==a&&si.includes(h.name))){if(h.isMesh){let f=h.geometry.attributes.position,u=o.clone().multiply(h.matrixWorld),p=new e;for(let _=0;_<f.count;_+=2)p.fromBufferAttribute(f,_).applyMatrix4(u),r.push([p.x,p.y,p.z])}h.children.forEach(l)}};l(a);let c=new Set;for(let h of t){let f=-9,u=0;r.forEach((p,_)=>{let d=tn(p,h);d>f&&(f=d,u=_)}),c.add(u)}n[s]=[...c].map(h=>r[h]??[0,0,0])}return n}var tv=Oa([0,1,0],[0,0,1],[1,0,0]),nv=[[0,{py:-.79,pz:-.42,hy:-6,hp:-80,hr:0,cy:-6,cp:-72,cr:0,ly:0,lp:-50,ga:30,gz:-40,gr:.4,be:2,ba:-60,rh:0}],[.34,{py:-.79,pz:-.4,hp:-48,cp:-16,lp:6,ga:34,gz:-34,gr:.42,be:4,ba:-56}],[.62,{py:-.74,pz:-.3,hy:-12,hp:-8,cp:30,cy:-14,lp:14,ga:36,gz:-26,gr:.44,be:2,ba:-38,rh:0}],[.9,{py:-.52,pz:-.08,hy:-22,hp:24,cp:44,cy:-18,lp:12,ga:38,gz:-18,gr:.45,be:0,ba:-20,rh:34}],[1.22,{py:-.28,pz:.03,hy:-28,hp:18,cp:30,cy:-18,lp:4,ga:38,gz:-10,gr:.44,be:22,ba:-4,rh:24}],[1.66,{...Xt,hp:Xt.hp+2,cp:Xt.cp+3}],[1.9,{...Xt}]],iv={L:[[0,.14,.4,10,0],[.3,.14,.4,10,0],[.52,.11,.27,8,.05],[2,.11,.27,8,0]],R:[[0,-.16,.42,-14,0],[.18,-.16,.42,-14,0],[.44,-.15,.22,-16,.05],[.66,-.15,.22,-16,0],[.96,-.13,-.21,-38,.07],[2,-.13,-.21,-38,0]]};function sv(i){let e=i.length,t=i.slice(1).map((s,r)=>(s[1]-i[r][1])/(s[0]-i[r][0])),n=i.map((s,r)=>!r||r===e-1||t[r-1]*t[r]<=0?0:2*t[r-1]*t[r]/(t[r-1]+t[r]));return s=>{let r=0;for(;r<e-2&&s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=Math.min(1,Math.max(0,(s-i[r][0])/a)),l=1-o;return i[r][1]*(1+2*o)*l*l+n[r]*a*o*l*l+i[r+1][1]*o*o*(3-2*o)-n[r+1]*a*o*o*l}}function Mp(i){let e=ic(i),t={};for(let a in Xt){let o=Xt[a],l=nv.filter(c=>a in c[1]).map(([c,h])=>[c,h[a]]);t[a]=l.length>1?sv(l):()=>o}let n=1.9,s=Math.round(n*zi)+1,r=new Float32Array(s*Ut);for(let a=0;a<s;a++){let o=a/zi,l={};for(let u of"LR"){let p=iv[u],_=0;for(;_<p.length-2&&o>p[_+1][0];)_++;let d=p[_],g=p[_+1],m=Math.min(1,(o-d[0])/(g[0]-d[0])),I=m*m*m*(m*(6*m-15)+10),D=g[4]>0;l[u]=D?{x:d[1]+(g[1]-d[1])*I,z:d[2]+(g[2]-d[2])*I,yaw:d[3]+(g[3]-d[3])*I,lift:g[4]*Math.sin(Math.PI*m),tip:22*Math.sin(Math.PI*m)*(1-m)}:{x:d[1],z:d[2],yaw:d[3],lift:0,tip:0}}let c=e.pose({free:Object.fromEntries(Object.entries(t).map(([u,p])=>[u,p(o)])),feet:l},0),h=a*Ut;i.bones.forEach((u,p)=>{let _=c.pos[u],d=c.rot[u];r.set([_.x,_.y,_.z],h+p*3),r.set([d.x,d.y,d.z,d.w],h+Mt*3+p*4)}),[c.sword,c.hands.L,c.hands.R].forEach((u,p)=>r.set([u.pos.x,u.pos.y,u.pos.z,u.rot.x,u.rot.y,u.rot.z,u.rot.w],h+Mt*7+p*7));let f=mt((o-.06)/.22)*(1-mt((o-.74)/.24));if(f>0){let u=Object.fromEntries(i.bones.map((b,B)=>[b,B])),p=h+Mt*7+7,_=b=>[r[b],r[b+1],r[b+2]],d=b=>[r[b],r[b+1],r[b+2],r[b+3]],g=h+u.handL*3,m=h+Mt*3+u.handL*4,I=h+u.farmL*3,D=_(p),v=d(p+3),w=Pe(vt(v),Ve(_(g),D)),E=Ie(vt(v),d(m)),P=ni(D,[.36,.045,-.66],f),y=Bn(v,tv,f);r.set(P,p),r.set(y,p+3),r.set(He(P,Pe(y,w)),g),r.set(Ie(y,E),m),r.set(ni(_(I),[.5,.3,-.72],f),I)}}return{name:"up",n:s,a:r,time:(s-1)/zi,hits:[]}}var rv=14,av=5.2,ov=2.6,Mu=.9988,lv=360,cv=[0,.035,-.095],hv=[["chest",[0,.17,-.03],"chest",[0,.02,0],.15],["chest",[-.07,.12,-.03],"chest",[.07,.12,-.03],.135],["chest",[-.12,.19,-.045],"chest",[.12,.19,-.045],.07],["pelvis",[-.06,.02,-.01],"pelvis",[.06,.02,-.01],.15],["pelvis",[-.06,-.08,-.02],"pelvis",[.06,-.08,-.02],.145],["spine",[0,.03,0],"spine",[0,-.03,0],.16],...["L","R"].flatMap(i=>[["uarm"+i,[0,-.02,0],"farm"+i,[0,0,0],.088],["farm"+i,[0,0,0],"hand"+i,[0,0,0],.07],["thigh"+i,[0,0,0],"shin"+i,[0,0,0],.11],["shin"+i,[0,0,0],"foot"+i,[0,0,0],.1]]),["head",[0,.02,-.05],"head",[0,.09,-.01],.115]];function bp(i,e){let t=i.bones,n=t.length,{points:s,links:r,bends:a,pin:o}=i.cloth,l=s.length,c=t.indexOf("chest"),h=t.indexOf("head"),f=i.rest[c]??i.rest.chest,u=new Float64Array(l*3),p=new Float64Array(l*3),_=(K,pe)=>Math.hypot(s[K][0]-s[pe][0],s[K][1]-s[pe][1],s[K][2]-s[pe][2]),d=[...r.map(K=>[...K,1]),...a.map(K=>[...K,.12])].filter(([K,pe])=>!(o[K]&&o[pe])),g=Int16Array.from(d.flatMap(K=>[K[0]*3,K[1]*3])),m=Float64Array.from(d.map(K=>_(K[0],K[1]))),I=Float64Array.from(d.map(K=>K[2]/((o[K[0]]?0:1)+(o[K[1]]?0:1)))),D=Uint8Array.from(o.map(K=>K?1:0)),v=d.length,w=s.map(()=>[]);for(let[K,pe]of r)w[K].push(pe),w[pe].push(K);let E=s.map((K,pe)=>Int16Array.from(w[pe].map(ve=>[Math.atan2(s[ve][1]-K[1],s[ve][0]-K[0]),ve]).sort((ve,Se)=>ve[0]-Se[0]).map(ve=>ve[1]))),P=Int16Array.from(r.filter(([K,pe])=>!(o[K]&&o[pe])).flatMap(([K,pe])=>[K*3,pe*3])),y=hv.map(([K,pe,ve,Se,he])=>[t.indexOf(K),pe,t.indexOf(ve),Se,he]),b=y.length+1,B=new Float64Array(b*6),X=new Float64Array(b*6),F=Float64Array.from([...y.map(K=>K[4]),.03]),V=new Float64Array(b*7),R=new Float64Array(l*3),G=new Float64Array(l*3),ee=s.map(()=>[0,0,0,1]),H=s.map(K=>[K[0]-f[0],K[1]-f[1],K[2]-f[2]]),Z=[0,0,0],J=[0,0,0],W=null,se=[0,0,0],te=0,N=!1,Q=(K,pe)=>[K[pe*3],K[pe*3+1],K[pe*3+2]],A=(K,pe)=>[K[n*3+pe*4],K[n*3+pe*4+1],K[n*3+pe*4+2],K[n*3+pe*4+3]];function O(K,pe){for(let Re=0;Re<y.length;Re++){let k=y[Re],be=He(Q(K,k[0]),Pe(A(K,k[0]),k[1])),we=He(Q(K,k[2]),Pe(A(K,k[2]),k[3]));pe.set(be,Re*6),pe.set(we,Re*6+3)}let ve=n*7,Se=[K[ve],K[ve+1],K[ve+2]],he=[K[ve+3],K[ve+4],K[ve+5],K[ve+6]];pe.set(He(Se,Pe(he,[0,.15,0])),y.length*6),pe.set(He(Se,Pe(he,[0,1.08,0])),y.length*6+3)}function S(K,pe){let ve=Q(K,c),Se=A(K,c);for(let he=0;he<l;he++)D[he]&&pe.set(He(ve,Pe(Se,H[he])),he*3)}function C(K,pe){for(let ve=0;ve<l;ve++){let Se=pe([e[ve*3],e[ve*3+1],e[ve*3+2]]);u.set(Se,ve*3),p.set(Se,ve*3)}O(K,B),S(K,R),W=null,N=!0}function U(K,pe){let ve=pe>=0,Se=ve?(u[K]+u[pe])/2:u[K],he=ve?(u[K+1]+u[pe+1])/2:u[K+1],Re=ve?(u[K+2]+u[pe+2])/2:u[K+2];for(let k=0;k<b;k++){let be=k*7,we=Se-V[be],L=he-V[be+1],x=Re-V[be+2],Y=V[be+6],T=Y>1e-9?(we*V[be+3]+L*V[be+4]+x*V[be+5])/Y:0;T=T<0?0:T>1?1:T;let q=we-V[be+3]*T,xe=L-V[be+4]*T,de=x-V[be+5]*T,re=F[k],ae=q*q+xe*xe+de*de;if(ae>=re*re||ae<1e-12)continue;let ye=Math.sqrt(ae),Ae=(re-ye)/ye;if(ve)D[K/3]||(u[K]+=q*Ae,u[K+1]+=xe*Ae,u[K+2]+=de*Ae),D[pe/3]||(u[pe]+=q*Ae,u[pe+1]+=xe*Ae,u[pe+2]+=de*Ae);else{u[K]+=q*Ae,u[K+1]+=xe*Ae,u[K+2]+=de*Ae;for(let Te=0;Te<3;Te++)p[K+Te]+=(u[K+Te]-p[K+Te])*.12}return ve?$(K,pe,k+1):z(K,k+1)}}let z=(K,pe)=>{for(let ve=pe;ve<b;ve++)le(K,ve)},$=(K,pe,ve)=>{for(let Se=ve;Se<b;Se++)oe(K,pe,Se)};function le(K,pe){let ve=pe*7,Se=u[K]-V[ve],he=u[K+1]-V[ve+1],Re=u[K+2]-V[ve+2],k=V[ve+6],be=k>1e-9?(Se*V[ve+3]+he*V[ve+4]+Re*V[ve+5])/k:0;be=be<0?0:be>1?1:be;let we=Se-V[ve+3]*be,L=he-V[ve+4]*be,x=Re-V[ve+5]*be,Y=F[pe],T=we*we+L*L+x*x;if(T>=Y*Y||T<1e-12)return;let q=Math.sqrt(T),xe=(Y-q)/q;u[K]+=we*xe,u[K+1]+=L*xe,u[K+2]+=x*xe}function oe(K,pe,ve){let Se=ve*7,he=(u[K]+u[pe])/2-V[Se],Re=(u[K+1]+u[pe+1])/2-V[Se+1],k=(u[K+2]+u[pe+2])/2-V[Se+2],be=V[Se+6],we=be>1e-9?(he*V[Se+3]+Re*V[Se+4]+k*V[Se+5])/be:0;we=we<0?0:we>1?1:we;let L=he-V[Se+3]*we,x=Re-V[Se+4]*we,Y=k-V[Se+5]*we,T=F[ve],q=L*L+x*x+Y*Y;if(q>=T*T||q<1e-12)return;let xe=Math.sqrt(q),de=(T-xe)/xe;D[K/3]||(u[K]+=L*de,u[K+1]+=x*de,u[K+2]+=Y*de),D[pe/3]||(u[pe]+=L*de,u[pe+1]+=x*de,u[pe+2]+=Y*de)}function ce(K,pe,ve){for(let Se=0;Se<b;Se++){let he=Se*7,Re=Se*6,k=0;for(let be=0;be<3;be++){let we=B[Re+be]+(X[Re+be]-B[Re+be])*K,L=B[Re+3+be]+(X[Re+3+be]-B[Re+3+be])*K;V[he+be]=we,V[he+3+be]=L-we,k+=(L-we)**2}V[he+6]=k}for(let Se=0;Se<l;Se++){let he=Se*3;if(D[Se]){for(let ae=0;ae<3;ae++)p[he+ae]=u[he+ae],u[he+ae]=R[he+ae]+(G[he+ae]-R[he+ae])*K;continue}let Re=E[Se],k=0,be=0,we=0;for(let ae=0;ae<Re.length;ae++){let ye=Re[ae]*3,Ae=Re[(ae+1)%Re.length]*3,Te=u[ye]-u[he],Ce=u[ye+1]-u[he+1],De=u[ye+2]-u[he+2],Fe=u[Ae]-u[he],Xe=u[Ae+1]-u[he+1],j=u[Ae+2]-u[he+2];k+=Ce*j-De*Xe,be+=De*Fe-Te*j,we+=Te*Xe-Ce*Fe}let L=Math.sqrt(k*k+be*be+we*we)||1;k/=L,be/=L,we/=L;let x=(u[he]-p[he])/ve,Y=(u[he+1]-p[he+1])/ve,T=(u[he+2]-p[he+2])/ve,q=x*k+Y*be+T*we,xe=Math.min(.9,av*(.35+Math.abs(q)*.5)*ve),de=ov*ve;x=x*Mu-k*q*xe-(x-k*q)*de,Y=Y*Mu-be*q*xe-(Y-be*q)*de-rv*ve,T=T*Mu-we*q*xe-(T-we*q)*de;let re=Math.sqrt(x*x+Y*Y+T*T);re>6&&(x*=6/re,Y*=6/re,T*=6/re),p[he]=u[he],p[he+1]=u[he+1],p[he+2]=u[he+2],u[he]+=x*ve,u[he+1]+=Y*ve,u[he+2]+=T*ve}for(let Se=0;Se<pe;Se++){for(let he=0;he<v;he++){let Re=g[he*2],k=g[he*2+1],be=u[k]-u[Re],we=u[k+1]-u[Re+1],L=u[k+2]-u[Re+2],x=Math.sqrt(be*be+we*we+L*L)||1e-6,Y=m[he],T=(x-Y)/x*I[he];I[he]<.2&&x>Y&&(T*=.3),D[Re/3]||(u[Re]+=be*T,u[Re+1]+=we*T,u[Re+2]+=L*T),D[k/3]||(u[k]-=be*T,u[k+1]-=we*T,u[k+2]-=L*T)}if(Se%2){for(let he=0;he<P.length;he+=2)U(P[he],P[he+1]);for(let he=0;he<l;he++)D[he]||U(he*3,-1)}}for(let Se=0;Se<l;Se++)if(!D[Se]&&u[Se*3+1]<.03){let he=Se*3;u[he+1]=.03;let Re=p[he],k=p[he+2];p[he]=Re+(u[he]-Re)*.4,p[he+1]=.03,p[he+2]=k+(u[he+2]-k)*.4}}function me(K,pe,ve=10,Se=lv){if(!N)return;O(K,X),S(K,G),te+=pe*Se;let he=Math.floor(te+1e-6);te-=he;for(let k=1;k<=he;k++)ce(k/he,ve,1/Se);he&&(B.set(X),R.set(G));let Re=He(Q(K,h),Pe(A(K,h),cv));if(W){let k=Ve(Re,W).map(x=>x/pe),be=Ve(k,se).map(x=>x/pe),we=Pe(vt(A(K,h)),be),L=pe/4;for(let x=0;x<4;x++)J=J.map((Y,T)=>Y+(-1156*Z[T]-68*.22*Y-Math.max(-60,Math.min(60,we[T]))*.55)*L),Z=Z.map((Y,T)=>Math.max(-.014,Math.min(.014,Y+J[T]*L)));se=k}W=Re}function ge(K,pe){let ve=A(K,c);for(let Se=0;Se<l;Se++){let he=Se*3,Re=Se*7;pe[Re]=u[he]*5e3,pe[Re+1]=u[he+1]*5e3,pe[Re+2]=u[he+2]*5e3;let k=ve;if(!D[Se]){let be=0,we=0,L=0,x=0,Y=0,T=0,q=0,xe=0,de=0,re=w[Se];for(let ae of re){let ye=s[ae][0]-s[Se][0],Ae=s[ae][1]-s[Se][1],Te=s[ae][2]-s[Se][2],Ce=u[ae*3]-u[he],De=u[ae*3+1]-u[he+1],Fe=u[ae*3+2]-u[he+2];be+=Ce*ye,we+=De*ye,L+=Fe*ye,x+=Ce*Ae,Y+=De*Ae,T+=Fe*Ae,q+=Ce*Te,xe+=De*Te,de+=Fe*Te}k=ee[Se];for(let ae=0;ae<14;ae++){let ye=Pe(k,[1,0,0]),Ae=Pe(k,[0,1,0]),Te=Pe(k,[0,0,1]),Ce=Math.abs(ye[0]*be+ye[1]*we+ye[2]*L+Ae[0]*x+Ae[1]*Y+Ae[2]*T+Te[0]*q+Te[1]*xe+Te[2]*de)+1e-9,De=(ye[1]*L-ye[2]*we+Ae[1]*T-Ae[2]*Y+Te[1]*de-Te[2]*xe)/Ce,Fe=(ye[2]*be-ye[0]*L+Ae[2]*x-Ae[0]*T+Te[2]*q-Te[0]*de)/Ce,Xe=(ye[0]*we-ye[1]*be+Ae[0]*Y-Ae[1]*x+Te[0]*xe-Te[1]*q)/Ce,j=Math.sqrt(De*De+Fe*Fe+Xe*Xe);if(j<1e-5)break;let Le=Math.min(j,.5)/2,Me=Math.sin(Le)/j;if(k=bn(Ie([De*Me,Fe*Me,Xe*Me,Math.cos(Le)],k)),j<.002)break}ee[Se]=k}pe[Re+3]=k[0],pe[Re+4]=k[1],pe[Re+5]=k[2],pe[Re+6]=k[3]}return Z}return{start:C,step:me,write:ge,x:u,n:l}}var rc=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new $n;e.deleteAttribute("uv");let t=new _n({side:nn}),n=new _n,s=new Ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ws(e,n,6),o=new It;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ut(e,Br(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(e,Br(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ut(e,Br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ut(e,Br(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ut(e,Br(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new ut(e,Br(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(i){return new Es({color:0,emissive:16777215,emissiveIntensity:i})}var uv=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Sp(i,e,t){let n=new Hl({canvas:i,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.toneMapping=Ma,n.toneMappingExposure=1.1,n.shadowMap.enabled=!0,n.shadowMap.type=Cs;let s=new ys,r=1053465;s.background=new je(r),s.fog=new ia(r,17,34);let a=new Pr(n);s.environment=a.fromScene(new rc,.04).texture,s.environmentIntensity=.55;let o=new ns(16773600,3.1);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1024:2048),Object.assign(o.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:.5,far:15}),o.shadow.normalBias=.004,o.shadow.bias=-4e-4,o.shadow.radius=3,s.add(o,o.target);let l=new ns(11126015,2.4);s.add(l,l.target);let c=new ut(new fa(20,64).rotateX(-Math.PI/2),new Es({color:2501429,envMap:null}));c.receiveShadow=!0,c.material.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vAt=(modelMatrix*vec4(transformed,1.)).xyz;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 g=abs(fract(vAt.xz-.5)-.5),w=fwidth(vAt.xz);float l=1.-min(min(g.x/w.x,g.y/w.y)/1.3,1.);diffuseColor.rgb*=1.+.35*l*exp(-max(w.x,w.y)*14.);float q=length(vAt.xz),e=fwidth(q);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*smoothstep(${6 .toFixed(1)},${(6+.6).toFixed(1)},q)),vec3(.20,.05,.045),.75*(1.-smoothstep(.02,.02+e*1.5,abs(q-${6 .toFixed(1)}))));`)},s.add(c,e.group,e.robot);let h=(()=>{let H=document.createElement("canvas");H.width=H.height=64;let Z=H.getContext("2d"),J=Z.createRadialGradient(32,32,0,32,32,32);return J.addColorStop(0,"rgba(0,0,0,1)"),J.addColorStop(.45,"rgba(0,0,0,.62)"),J.addColorStop(1,"rgba(0,0,0,0)"),Z.fillStyle=J,Z.fillRect(0,0,64,64),new _r(H)})(),f=[0,1,2,3].map(()=>{let H=new ut(new As(1,1).rotateX(-Math.PI/2),new En({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return H.position.y=.004,H.renderOrder=1,s.add(H),H}),u=H=>H.forEach(([Z,J,W],se)=>{let te=f[se],N=J[0]-Z[0],Q=J[2]-Z[2],A=Math.max(0,Math.min(Z[1]-W,J[1]-.03));te.position.x=Z[0]+N*.5,te.position.z=Z[2]+Q*.5,te.rotation.y=Math.atan2(N,Q),te.scale.set(.26+A,1,.46+A),te.material.opacity=.72*Math.max(0,1-A/.22)}),p=H=>{let Z=Gn.steps,J=new Float32Array((Z+1)*6),W=new Float32Array((Z+1)*2),se=new Pt;se.setAttribute("position",new pt(J,3)),se.setAttribute("a",new pt(W,1)),se.setAttribute("e",new pt(new Float32Array((Z+1)*2).map((N,Q)=>Q%2),1)),se.setIndex(Array.from({length:Z},(N,Q)=>[Q*2,Q*2+1,Q*2+2,Q*2+1,Q*2+3,Q*2+2]).flat());let te=new ut(se,new xn({transparent:!0,depthWrite:!1,side:sn,uniforms:{c:{value:new je(H)}},vertexShader:"attribute float a,e;varying float vA,vE;void main(){vA=a;vE=e;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;varying float vA,vE;void main(){gl_FragColor=vec4(mix(c,vec3(1.,.5,.4),smoothstep(.9,1.,vE)*.6),vA*pow(vE,2.2));}"}));return te.frustumCulled=!1,s.add(te),N=>{for(let Q=0;Q<=Z;Q++){let A=N[Math.min(Q,N.length-1)];if(!A){W.fill(0);break}let O=Q<N.length?Math.max(0,1-A[2]/Gn.time)*Math.min(1,Math.max(0,(A[3]-Gn.speed[0])/(Gn.speed[1]-Gn.speed[0])))*Gn.alpha:0;J.set([...A[0],...A[1]],Q*6),W[Q*2]=W[Q*2+1]=O}se.attributes.position.needsUpdate=se.attributes.a.needsUpdate=!0}},_=[p(Gn.color),p(12571391)],d=100,g=new Pt,m=new Float32Array(d*9),I=new Float32Array(d*12);g.setAttribute("position",new pt(m,3)),g.setAttribute("color",new pt(I,4));let D=new ut(g,new En({vertexColors:!0,transparent:!0,depthWrite:!1,side:sn,toneMapped:!1}));D.frustumCulled=!1,s.add(D);let v=(()=>{let H=document.createElement("canvas");H.width=H.height=64;let Z=H.getContext("2d"),J=Z.createRadialGradient(32,32,0,32,32,32);return J.addColorStop(0,"#fff"),J.addColorStop(.25,"#ffffff90"),J.addColorStop(1,"#fff0"),Z.fillStyle=J,Z.fillRect(0,0,64,64),new _r(H)})(),w=new aa(new dr({map:v,blending:va,transparent:!0,depthWrite:!1})),E=new Ui(16752736,0,4);s.add(w,E);let P=new ie,y=new ie;function b(H,Z){let J=!!H&&Z>=0&&Z<Fs.life;if(D.visible=J,w.visible=J&&Z<.085,E.intensity=w.visible?1-Z/.085:0,!J)return;let W=Jd[H.kind];E.intensity*=W[4],w.material.color.set(W[2]);let se=Fs[H.kind],te=Fs.drag,N=O=>(1-Math.exp(-te*O))/te,Q=H.at,A=H.dir;for(let O=0;O<d;O++){let S=O<se,C=pe=>uv(O*7+pe+H.seed*99),U=Fs.speed*(.25+1.5*C(1)**2),z=[C(2)-.5+A[0]*.55,C(3)*.9-.25+A[1]*.55,C(4)-.5+A[2]*.55],$=Math.hypot(...z)||1,le=Fs.life*(.35+.65*C(5)),oe=pe=>{let ve=N(pe)*U/$;return[Q[0]+z[0]*ve,Math.max(.01,Q[1]+z[1]*ve-.5*Fs.fall*pe*pe),Q[2]+z[2]*ve]},ce=S?Math.max(0,1-Z/le):0,me=oe(Z),ge=oe(Math.max(0,Z-.03)),K=.008*ce;P.set(me[0]-ge[0],me[1]-ge[1],me[2]-ge[2]).cross(y.set(B.position.x-Q[0],B.position.y-Q[1],B.position.z-Q[2])).normalize().multiplyScalar(K),m.set([me[0]+P.x,me[1]+P.y,me[2]+P.z,me[0]-P.x,me[1]-P.y,me[2]-P.z,...ge],O*9),I.set([...W[0],ce,...W[0],ce,...W[1],0],O*12)}g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=!0,w.position.set(...Q),w.scale.setScalar(Math.max(.001,W[3])*(.7+Z*4)),w.material.opacity=Math.max(0,1-Z/.085)*.85,E.position.set(...Q)}let B=new Zt(34,16/9,.1,60),X={mid:null,yaw:0,her:null},F=2,V=1;function R(H,Z,J=1){F=H,V=Z,n.setPixelRatio(J),n.setSize(H,Z,!1)}function G(H,Z,J,W){let se=Z[0]-H[0],te=Z[1]-H[1],N=Math.hypot(se,te),Q=.45*Math.min(1,6.5/Math.max(N,.1)),A=1+.16*Math.max(0,Math.min(N,7)-2.3),O=[H[0]+se*Q,H[1]+te*Q],S=N>.6?Math.atan2(se,te):X.yaw;if(!X.mid||W){X.mid=O,X.yaw=S,X.zoom=A,X.her=[...H];return}let C=1-Math.exp(-4.5*J),U=1-Math.exp(-7*J),z=Math.atan2(Math.sin(S-X.yaw),Math.cos(S-X.yaw));X.mid=X.mid.map(($,le)=>$+(O[le]-$)*C),X.zoom+=(A-X.zoom)*(1-Math.exp(-2.5*J)),X.yaw+=z*(1-Math.exp(-2.6*J)),X.her=X.her.map(($,le)=>$+(H[le]-$)*U)}function ee(H,Z){B.aspect=F/V;let J=Z*Math.sin(Z*9e3),W=Z*Math.cos(Z*7100),se=Zd[H],te=Math.max(1,(.98+(H==="high"?Math.min(.55,1.1*((X.zoom??1)-1)):0))/B.aspect),N;if(H==="high"){N=X.mid;let Q=X.zoom??1;B.fov=2*Math.atan(Math.tan(se.fov*Math.PI/360)*te)*180/Math.PI,B.position.set(se.at[0]*Q+N[0],se.at[1]*Q+W,se.at[2]*Q+N[1]+J),B.lookAt(se.to[0]+N[0],se.to[1]+W,se.to[2]+N[1]+J)}else{N=X.her;let Q=Math.sin(X.yaw),A=Math.cos(X.yaw),O=(U,z)=>[N[0]+Q*U+A*z,N[1]+A*U-Q*z];B.fov=2*Math.atan(Math.tan(se.fov*Math.PI/360)*Math.min(1.5,te))*180/Math.PI;let S=O(-se.back,se.side),C=O(se.on,-.12);B.position.set(S[0]+J,se.up+W,S[1]),B.lookAt(C[0]+J,se.look+W,C[1])}B.updateProjectionMatrix(),o.position.set(N[0]-3.2,7,N[1]+2.4),o.target.position.set(N[0],.6,N[1]),l.position.set(N[0]+3.4,3.6,N[1]+3.2),l.target.position.set(N[0],1,N[1]),n.render(s,B)}return{r:n,s,cam:B,C:X,stand:u,size:R,draw:ee,follow:G,arcs:_,spark:b,shakeAt:(H,Z)=>Z>=0&&Z<Zl.time?Zl[H]*(1-Z/Zl.time)**2:0}}var Vi=i=>document.getElementById(i),Su=new URLSearchParams(location.search),wp=Su.has("test"),ac=matchMedia("(pointer: coarse)").matches,bu=async(i,e)=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t[e]()},Ue={cam:Su.get("cam")==="close"?"close":"high",slow:!1,time:0,spark:null,shake:null,her:[],bot:[],last:null,lastBot:null,count:{hit:0,miss:0,hurt:0},notes:[],want:[0,0],run:!1};async function dv(){let[i,e,t,n]=await Promise.all([qd(),bu(Yd+"her.json","json"),bu(uu+"moves.json","json"),bu(uu+"moves.bin","arrayBuffer")]),s={...$d(t,n),up:Mp(e)},r=Sp(Vi("stage"),i,ac);i.robot.updateMatrixWorld(!0);let a=vp(i.rn,ie),o=(N,Q,A,O=1)=>{Ue.spark={kind:N,at:Q,dir:A,seed:Ue.time%7,t:Ue.time},Ue.shake={kind:N,t:Ue.time,k:O}},l=lp(e,s,{attack:N=>{Ue.now=N,Ue.landed=0}}),c=yp(a,{land:(N,Q)=>o("land",N,Q)}),h=bp(e,t.cloak),f={a:new Float32Array(Ut+3+si.length*4+3),c:new Float32Array(h.n*7)},u=new mn;{let N=new _n({color:12173e3,metalness:.85,roughness:.34}),Q=new _n({color:2829877,metalness:.3,roughness:.6}),A=(O,S,C)=>{let U=new ut(O,S);U.position.y=C,U.castShadow=!0,U.frustumCulled=!1,u.add(U)};A(new $n(.045,.84,.012),N,.55),A(new $n(.19,.028,.034),Q,.12),A(new yr(.016,.016,.24,10),Q,0),A(new pa(.027,12,8),Q,-.13),A(new da(.0318,.07,4).rotateY(Math.PI/4).scale(1,1,.27),N,1.005)}r.s.add(u);function p(N=0,Q=-1.9,A=0,O=A===0&&Q===-1.9?Q+Ln.enter:0){let S=Math.atan2(A-N,O-Q);l.put(N,Q,S),c.put(A,O,S),Ue.her=[],Ue.bot=[],Ue.spark=Ue.shake=null;let C=l.step(1/240,[0,0],!1,S,null);h.start(C,l.place);for(let U=0;U<40;U++)h.step(C,1/60);Ue.last=Float32Array.from(C),c.step(1/240,{at:[N,Q]}),Ue.lastBot=c.blade(),r.follow([N,Q],c.at(),0,!0)}let _=(N,Q,A)=>{let O=Mt*7,S=ni([N[O],N[O+1],N[O+2]],[Q[O],Q[O+1],Q[O+2]],A),C=Bn([N[O+3],N[O+4],N[O+5],N[O+6]],[Q[O+3],Q[O+4],Q[O+5],Q[O+6]],A);return[S,C]},d=(N,Q,A,O,S,C,U=!0)=>{let z=He(Q,Pe(A,[0,S,0])),$=He(Q,Pe(A,[0,O,0])),le=N[0];for(N.unshift([z,$,C,le&&U?ft(Ve($,le[1]))/Math.max(1e-4,C-le[2]):0]);N.length>Gn.steps+1;)N.pop()};function g(N){Ue.time+=N;let Q=l.root,A=l.body.P("pelvis"),O=c.at(),S=O[0]-A[0],C=O[1]-A[2],U=Math.hypot(S,C),z=Math.atan2(S,C),$=Ue.run&&Math.hypot(...Ue.want)>.05,le=$?Math.atan2(Ue.want[0],Ue.want[1]):U<6?z:Math.hypot(...Ue.want)>.05?Math.atan2(Ue.want[0],Ue.want[1]):Q.yaw,oe=l.step(N,Ue.want,$,le,c.enemy),ce=l.body.P("pelvis");c.step(N,{at:[ce[0],ce[2]],down:l.S.down||l.S.id==="up",safe:l.S.safe>0||l.S.id==="heavy"});{let be=l.body.P("pelvis"),we=c.at(),L=we[0]-be[0],x=we[1]-be[2],Y=Math.hypot(L,x)||1e-6,T=c.S.mode,q=T==="rise"||c.low||T==="lie"||T==="fly",xe=(T==="lie"||T==="fly"?.78:T==="rise"||c.low?1.22:Ln.gap)-Y,de=l.S.mode==="free",re=de?l.walk.root:l.root;if(xe>0&&!l.S.down){let ae=Math.min(xe,(T==="rise"||c.low?1.8:3.6)*N)/Y,ye=q?1:de?.6:0;re.x-=L*ae*ye,re.z-=x*ae*ye,ye<1&&c.shove(L*ae*(1-ye),x*ae*(1-ye))}if(de){let ae=Math.hypot(re.x,re.z),ye=6-.5;if(ae>ye){let Ae=1-Math.min(ae-ye,3*N)/ae;re.x*=Ae,re.z*=Ae}}}let me=l.S.mode==="move"&&!l.S.tail&&l.S.move.hits.some(be=>l.S.t>be.t-.2&&l.S.t<be.t+.14),ge=l.danger(),K=ge?c.solid():null;for(let be=1;be<=8;be++){let[we,L]=_(Ue.last,oe,be/8);if(be%2===0&&d(Ue.her,we,L,Gn.tip,Gn.from,Ue.time-N+N*be/8,me),!ge||ge.done)continue;let x=null,Y;if(ge.kind==="kick")for(let T of"LR"){let q=(re,ae)=>{let ye=l.body.I[re+T]*3;return ni([Ue.last[ye],Ue.last[ye+1],Ue.last[ye+2]],[ae[ye],ae[ye+1],ae[ye+2]],be/8)},xe=q("foot",oe),de=q("toe",oe);if(!(xe[1]<.4))for(let[re,ae,ye]of K){let[Ae,Te]=Or(xe,de,re,ae);Ae<ye+.055&&(!x||Ae-ye<x.e)&&(x={e:Ae-ye,at:Te})}}else{let T=He(we,Pe(L,[0,.15,0])),q=He(we,Pe(L,[0,1.1,0]));for(let[xe,de,re]of K){let[ae,ye,Ae]=Or(T,q,xe,de);ae<re+.012&&(!x||ae-re<x.e)&&(x={e:ae-re,at:ye,u:.15+Ae*.95})}}if(x){ge.done=!0,l.S.struck.add(ge.i);let[T,q]=_(Ue.last,oe,(be-1)/8),xe=ge.kind==="cut"?xt(Ve(He(we,Pe(L,[0,x.u,0])),He(T,Pe(q,[0,x.u,0])))):[Math.sin(Q.yaw),.05,Math.cos(Q.yaw)],de=c.enemy.lying;c.hit(`${ge.id}-${ge.i}`,Q.yaw,x.at),o(ge.kind,x.at,xe,de?.5:1),Ue.count.hit++,Ue.landed++,Ue.notes.push({t:Ue.time,hit:`${ge.id}-${ge.i}`,stretch:+l.S.stretch.toFixed(2),along:x.u&&+x.u.toFixed(2)})}}let pe=l.S.move;l.S.mode==="move"&&pe&&!l.S.tail&&pe.hits.forEach((be,we)=>{!l.S.struck.has(we)&&l.S.t>be.t+.11&&l.S.t-N<=be.t+.11&&Os.some(L=>L.id===l.S.id)&&(Ue.count.miss++,Ue.notes.push({t:Ue.time,miss:`${l.S.id}-${we}`,err:+(l.S.err??0).toFixed(2)}))});let ve=c.blade(),Se=c.S.swing,he=l.body.P,Re=c.S.mode==="swing"&&Se&&!Se.struck&&c.S.t>Se.from&&c.S.t<Se.to,k=Re?[[he("spine"),he("neck"),.145],[he("uarmL"),he("farmL"),.07],[he("uarmR"),he("farmR"),.07],[he("uarmL"),he("uarmR"),.085],[he("neck"),He(he("head"),[0,.12,0]),.09],[he("thighL"),he("shinL"),.08],[he("thighR"),he("shinR"),.08],[he("pelvis"),he("spine"),.14]]:null;for(let be=1;be<=6;be++){let we=ni(Ue.lastBot[0],ve[0],be/6),L=Bn(Ue.lastBot[1],ve[1],be/6);if(be%2===0&&d(Ue.bot,we,L,1,.55,Ue.time-N+N*be/6),!(!k||Se.struck))for(let[x,Y,T]of k){let[q,xe]=Or(He(we,Pe(L,[0,.15,0])),He(we,Pe(L,[0,1,0])),x,Y);if(q<T+.012){let de=c.at(),re=l.hurt(Se.hurts,[de[0],0,de[1]]);Se.struck=!0,re&&(o("hurt",xe,xt(Ve(we,Ue.lastBot[0])),{light:.6,heavy:1.1,fall:1.4}[Se.hurts]),Ue.count.hurt++,Ue.notes.push({t:Ue.time,hurt:Se.hurts}));break}}}Ue.lastBot=ve,Ue.last.set(oe),h.step(oe,N,Ue.rounds??(ac?6:10),ac?240:360)}let m={v:[0,0,0]};function I([N,Q],A){let O=l.body.P,S=l.root.yaw,C=[-.15*Math.sin(S),0,-.15*Math.cos(S)],U=[[He(O("pelvis"),C),He(O("neck"),Wt(C,.6)),.13],[O("spine"),O("neck"),.17],[O("pelvis"),O("spine"),.17],[O("neck"),He(O("head"),[0,.12,0]),.11],...["L","R"].flatMap(ge=>[[O("thigh"+ge),O("shin"+ge),.09],[O("shin"+ge),O("foot"+ge),.07],[O("uarm"+ge),O("farm"+ge),.07]])],z=[0,0,0],$=Q,le=Pe(Q,[0,1,0]),oe=Ve(N,O("chest"));for(let ge=0;ge<9;ge++){let K=null;for(let[he,Re,k]of U){let be=Pe($,[0,1,0]),[we,L,x]=Or(He(N,Wt(be,.1)),He(N,be),he,Re),Y=k+.015-we;if(Y>0&&x>.02&&(!K||Y>K.deep)){let T=He(N,Wt(be,.1+.9*x)),[,q,xe]=Or(he,Re,T,He(T,[0,1e-4,0])),de=Ve(T,ni(he,Re,xe));(ft(de)<.03||ft(m.v)>.1&&tn(vn(m.v,be),de)<0)&&(de=ft(m.v)>.1?vn(m.v,be):vn([0,1,0],be)),K={deep:Y,arm:.1+.9*x,d:be,o:xt(de)}}}if(!K)break;let pe=vn(K.d,K.o),ve=ft(pe);if(ve<.001)break;let Se=Math.min(.5,K.deep/K.arm*1.15);$=Ie(vi(Wt(pe,1/ve),Se),$),z=He(z,Wt(pe,Se/ve))}let ce=1-Math.exp(-(ft(z)>ft(m.v)?45:12)*A);m.v=ni(m.v,z,ce);let me=ft(m.v);return[N,me>1e-4?Ie(vi(Wt(m.v,1/me),me),Q):Q]}function D(N,Q){let A=l.body.out;f.a.set(A);let O=c.write(f.a,Ut),S=h.write(A,f.c);f.a.set(S,O),i.set(f,0,0,si,!0);let[C,U]=I(c.blade(),N);u.position.set(...C),u.quaternion.set(...U);let z=le=>le.map(oe=>[oe[0],oe[1],Ue.time-oe[2],oe[3]]);r.arcs[0](l.S.mode==="move"&&Os.some(le=>le.id===l.S.id)?z(Ue.her):[]),r.arcs[1](c.S.mode==="swing"?z(Ue.bot):[]),r.stand([...["L","R"].map(le=>[l.body.P("foot"+le),l.body.P("toe"+le),.1]),...["L","R"].map(le=>{let oe=c.world.P["foot"+le];return[oe,He(oe,Pe(c.world.Q["foot"+le],[0,-.06,.15])),.085]})]),r.spark(Ue.spark,Ue.spark?Ue.time-Ue.spark.t:-1);let $=l.body.P("pelvis");r.follow([$[0],$[2]],c.at(),N,Q),r.draw(Ue.cam,Ue.shake?r.shakeAt(Ue.shake.kind,Ue.time-Ue.shake.t)*Ue.shake.k:0),ee()}let v=N=>{let Q=Math.min(N,.1);for(;Q>1e-6;){let A=Math.min(Q,.016666666666666666);g(A),Q-=A}},w={};for(let N of Os){let Q=document.createElement("button");Q.className="hit",Q.dataset.id=N.id,Q.innerHTML=`<b>${N.name}</b><kbd>${N.key}</kbd>`,Q.title=N.hint??"";let A=O=>{O.preventDefault(),l.press(N.id),Q.classList.add("on"),setTimeout(()=>Q.classList.remove("on"),120)};Q.addEventListener("pointerdown",A),Q.addEventListener("keydown",O=>{O.key==="Enter"&&A(O)}),Vi("attacks").append(Q),w[N.id]=Q}let E=new Set,P={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},y=Object.fromEntries(Os.map(N=>["Key"+N.key,N.id])),b=null;addEventListener("keydown",N=>{N.metaKey||N.ctrlKey||N.altKey||((P[N.code]||N.code.startsWith("Shift"))&&(E.add(N.code),P[N.code]&&N.preventDefault()),!N.repeat&&(y[N.code]&&(l.press(y[N.code]),w[y[N.code]].classList.add("on"),setTimeout(()=>w[y[N.code]].classList.remove("on"),120)),N.code==="KeyC"&&R(Ue.cam==="high"?"close":"high"),N.code==="KeyQ"&&G(!Ue.slow)))}),addEventListener("keyup",N=>E.delete(N.code)),addEventListener("blur",()=>{E.clear(),b=null});let B=Vi("stick"),X=B.firstElementChild,F=N=>{let Q=B.getBoundingClientRect(),A=(N.clientX-Q.left-Q.width/2)/(Q.width/2),O=-(N.clientY-Q.top-Q.height/2)/(Q.height/2),S=Math.hypot(A,O);b=S<.14?[0,0,0]:[A/S,O/S,Math.min(1.2,S)],X.style.transform=`translate(${A/Math.max(1,S)*38}px,${-O/Math.max(1,S)*38}px)`};B.addEventListener("pointerdown",N=>{B.setPointerCapture(N.pointerId),F(N),N.preventDefault()}),B.addEventListener("pointermove",N=>{b&&F(N)});for(let N of["pointerup","pointercancel"])B.addEventListener(N,()=>{b=null,X.style.transform=""});function V(){if(Ue.forced)return;let N=0,Q=0,A=1,O=[...E].some(le=>le.startsWith("Shift"));for(let le of E)P[le]&&(N+=P[le][0],Q+=P[le][1]);b&&([N,Q]=b,A=Math.min(1,b[2]/.6),O=b[2]>.88);let S=Math.hypot(N,Q);if(S<.01){Ue.want=[0,0],Ue.run=!1;return}let C=new ie;r.cam.getWorldDirection(C);let U=Math.hypot(C.x,C.z),z=C.x/U,$=C.z/U;Ue.want=[(z*Q-$*N)/S*A,($*Q+z*N)/S*A],Ue.run=O}function R(N){Ue.cam=N;for(let Q of document.querySelectorAll("[data-cam]"))Q.setAttribute("aria-pressed",Q.dataset.cam===N)}function G(N){Ue.slow=N,Vi("slow").setAttribute("aria-pressed",N)}for(let N of document.querySelectorAll("[data-cam]"))N.onclick=()=>{R(N.dataset.cam),N.blur()};Vi("slow").onclick=()=>{G(!Ue.slow),Vi("slow").blur()},R(Ue.cam);let ee=()=>{},H=()=>{let N=innerWidth,Q=innerHeight;r.size(N,Q,wp?1:Math.min(devicePixelRatio,ac?1.6:2))};if(addEventListener("resize",H),H(),p(),Vi("status").textContent="",document.body.classList.add("ready"),D(0,!0),window.__fight={L:Ue,her:l,bot:c,view:r,cloth:h,place:p,tick:g,show:D,advance:N=>{let Q=N/1e3;for(;Q>1e-6;){let A=Math.min(Q,.016666666666666666);g(A),Q-=A}D(N/1e3)},press:l.press,want:(N,Q,A=!1)=>{Ue.forced=!0,Ue.want=[N,Q],Ue.run=A},camera:R,slow:G,size:(N,Q)=>r.size(N,Q,1),clips:s},wp)return;let Z=0,J=0,W=0,se=Su.has("debug")?Vi("fps"):null;se&&(se.hidden=!1),te();function te(){requestAnimationFrame(function N(Q){let A=Z?Math.min(.1,(Q-Z)/1e3):.016666666666666666;Z&&(J++,W+=(Q-Z)/1e3),Z=Q,V();let O=A*(Ue.slow?.25:1);v(O),D(A),se&&W>.5&&(se.textContent=`${Math.round(J/W)} pictures a second`,J=W=0),requestAnimationFrame(N)})}}dv().catch(i=>{console.error(i),Vi("status").textContent="The page could not load. Please reload it."});
