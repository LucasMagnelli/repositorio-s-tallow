var SoTallowThree=(()=>{var Va=Object.defineProperty;var bh=Object.getOwnPropertyDescriptor;var Th=Object.getOwnPropertyNames;var Ah=Object.prototype.hasOwnProperty;var Eh=(i,t)=>{for(var e in t)Va(i,e,{get:t[e],enumerable:!0})},wh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Th(t))!Ah.call(i,s)&&s!==e&&Va(i,s,{get:()=>t[s],enumerable:!(n=bh(t,s))||n.enumerable});return i};var Rh=i=>wh(Va({},"__esModule",{value:!0}),i);var dg={};Eh(dg,{ACESFilmicToneMapping:()=>Cs,BufferGeometry:()=>Ne,CanvasTexture:()=>ds,Color:()=>Lt,CylinderGeometry:()=>ms,DirectionalLight:()=>ws,DoubleSide:()=>Ye,Float32BufferAttribute:()=>jt,Group:()=>bn,HemisphereLight:()=>Ss,LatheGeometry:()=>gs,LineBasicMaterial:()=>Ii,LineLoop:()=>hs,MathUtils:()=>qo,Mesh:()=>oe,MeshBasicMaterial:()=>Ci,MeshPhysicalMaterial:()=>vs,MeshStandardMaterial:()=>Rn,PMREMGenerator:()=>zi,PerspectiveCamera:()=>Re,PlaneGeometry:()=>ni,RoomEnvironment:()=>za,SRGBColorSpace:()=>Pe,Scene:()=>ei,SphereGeometry:()=>_s,TorusGeometry:()=>xs,Vector2:()=>Ut,Vector3:()=>O,WebGLRenderer:()=>Fa});var Kl=0,vo=1,Ql=2;var Rs=1,jl=2,Di=3,Xn=0,be=1,Ye=2,ii=0,Ni=1,yo=2,Mo=3,So=4,tc=5;var si=100,ec=101,nc=102,ic=103,sc=104,rc=200,ac=201,oc=202,lc=203,bo=204,To=205,cc=206,hc=207,uc=208,dc=209,fc=210,pc=211,mc=212,gc=213,_c=214,mr=0,gr=1,_r=2,bi=3,xr=4,vr=5,yr=6,Mr=7,Yr=0,xc=1,vc=2,pn=0,Ao=1,Eo=2,wo=3,Cs=4,Ro=5,Co=6,Io=7;var Po=300,ri=301,Ui=302,Zr=303,Jr=304,Sr=1e3,on=1001,br=1002,ye=1003,yc=1004;var Is=1005;var Le=1006,$r=1007;var Cn=1008;var Fe=1009,Lo=1010,Do=1011,Fi=1012,Kr=1013,en=1014,Ze=1015,nn=1016,Qr=1017,jr=1018,ai=1020,No=35902,Uo=35899,Fo=1021,Oo=1022,sn=1023,An=1026,In=1027,ta=1028,ea=1029,qn=1030,na=1031;var ia=1033,Ps=33776,Ls=33777,Ds=33778,Ns=33779,sa=35840,ra=35841,aa=35842,oa=35843,la=36196,ca=37492,ha=37496,ua=37488,da=37489,Us=37490,fa=37491,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,ya=37814,Ma=37815,Sa=37816,ba=37817,Ta=37818,Aa=37819,Ea=37820,wa=37821,Ra=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Fs=36285,Da=36286;var Qi=2300,Tr=2301,fr=2302,ho=2303,uo=2400,fo=2401,po=2402;var Mc=3200;var Os=0,Sc=1,Pn="",Pe="srgb",ji="srgb-linear",ts="linear",Yt="srgb";var pr=7680;var bc=519,Tc=512,Ac=513,Ec=514,Bo=515,wc=516,Rc=517,zo=518,ko=519,Cc=35044;var Go="300 es",qe=2e3,Ti=2001;function Ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ih(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ic(){let i=es("canvas");return i.style.display="block",i}var bl={},Ai=null;function Vo(...i){let t="THREE."+i.shift();Ai?Ai("log",t,...i):console.log(t,...i)}function Pc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function wt(...i){i=Pc(i);let t="THREE."+i.shift();if(Ai)Ai("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Pc(i);let t="THREE."+i.shift();if(Ai)Ai("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ti(...i){let t=i.join(" ");t in bl||(bl[t]=!0,wt(...i))}function Lc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dc={[mr]:mr,[_r]:yr,[xr]:xr,[bi]:vr,[gr]:gr,[yr]:_r,[Mr]:Mr,[vr]:bi},ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tl=1234567,$i=Math.PI/180,Ei=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function kt(i,t,e){return Math.max(t,Math.min(e,i))}function Ho(i,t){return(i%t+t)%t}function Ph(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lh(i,t,e){return i!==t?(e-i)/(t-i):0}function Ki(i,t,e){return(1-e)*i+e*t}function Dh(i,t,e,n){return Ki(i,t,1-Math.exp(-e*n))}function Nh(i,t=1){return t-Math.abs(Ho(i,t*2)-t)}function Uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bh(i,t){return i+Math.random()*(t-i)}function zh(i){return i*(.5-Math.random())}function kh(i){i!==void 0&&(Tl=i);let t=Tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gh(i){return i*$i}function Vh(i){return i*Ei}function Hh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),m=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*m,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nc(i,t){if(t.constructor===Float32Array)return i;let e=Xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uc(i,t){if(t.constructor===Float32Array)return i;let e=Xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qo={DEG2RAD:$i,RAD2DEG:Ei,generateUUID:Oi,clamp:kt,euclideanModulo:Ho,mapLinear:Ph,inverseLerp:Lh,lerp:Ki,damp:Dh,pingpong:Nh,smoothstep:Uh,smootherstep:Fh,randInt:Oh,randFloat:Bh,randFloatSpread:zh,seededRandom:kh,degToRad:Gh,radToDeg:Vh,isPowerOfTwo:Hh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Wo,setQuaternionFromProperEuler:Xh,normalize:Uc,denormalize:Nc},Ko=class Ko{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ko.prototype.isVector2=!0;var Ut=Ko,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(m!==y||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+m*y;p<0&&(u=-u,f=-f,_=-_,y=-y,p=-p);let d=1-o;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);d=Math.sin(d*M)/w,o=Math.sin(o*M)/w,l=l*d+u*o,c=c*d+f*o,h=h*d+_*o,m=m*d+y*o}else{l=l*d+u*o,c=c*d+f*o,h=h*d+_*o,m=m*d+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=M,c*=M,h*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*f-c*u,t[e+1]=l*_+h*u+c*m-o*f,t[e+2]=c*_+h*f+o*u-l*m,t[e+3]=h*_-o*m-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*f*_,this._y=c*f*m-u*h*_,this._z=c*h*_+u*f*m,this._w=c*h*m-u*f*_;break;case"YXZ":this._x=u*h*m+c*f*_,this._y=c*f*m-u*h*_,this._z=c*h*_-u*f*m,this._w=c*h*m+u*f*_;break;case"ZXY":this._x=u*h*m-c*f*_,this._y=c*f*m+u*h*_,this._z=c*h*_+u*f*m,this._w=c*h*m-u*f*_;break;case"ZYX":this._x=u*h*m-c*f*_,this._y=c*f*m+u*h*_,this._z=c*h*_-u*f*m,this._w=c*h*m+u*f*_;break;case"YZX":this._x=u*h*m+c*f*_,this._y=c*f*m+u*h*_,this._z=c*h*_-u*f*m,this._w=c*h*m-u*f*_;break;case"XZY":this._x=u*h*m-c*f*_,this._y=c*f*m-u*h*_,this._z=c*h*_+u*f*m,this._w=c*h*m+u*f*_;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qo=class Qo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Al.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qo.prototype.isVector3=!0;var O=Qo,Ha=new O,Al=new cn,jo=class jo{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],f=n[5],_=n[8],y=s[0],p=s[3],d=s[6],M=s[1],w=s[4],b=s[7],E=s[2],A=s[5],g=s[8];return r[0]=a*y+o*M+l*E,r[3]=a*p+o*w+l*A,r[6]=a*d+o*b+l*g,r[1]=c*y+h*M+m*E,r[4]=c*p+h*w+m*A,r[7]=c*d+h*b+m*g,r[2]=u*y+f*M+_*E,r[5]=u*p+f*w+_*A,r[8]=u*d+f*b+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*m+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=m*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jo.prototype.isMatrix3=!0;var It=jo,Wa=new It,El=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qh(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:ts,toXYZ:El,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Yt,toXYZ:El,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var Wt=qh();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var li,Ar=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{li===void 0&&(li=es("canvas")),li.width=t.width,li.height=t.height;let s=li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yh=0,wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ar.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var Zh=0,qa=new O,De=class i extends ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=on,s=on,r=Le,a=Cn,o=sn,l=Fe,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Oi(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Po)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Po;De.DEFAULT_ANISOTROPY=1;var tl=class tl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],f=l[5],_=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,E=(d+1)/2,A=(h+u)/4,g=(m+y)/4,S=(_+p)/4;return w>b&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=g/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-_)*(p-_)+(m-y)*(m-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(m-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tl.prototype.isVector4=!0;var se=tl,Er=class extends ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new De({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Er{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ns=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wr=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qr=class qr{constructor(t,e,n,s,r,a,o,l,c,h,m,u,f,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,f,_,y,p)}set(t,e,n,s,r,a,o,l,c,h,m,u,f,_,y,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=m,d[14]=u,d[3]=f,d[7]=_,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*m,_=c*h,y=c*m;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*m,_=c*h,y=c*m;e[0]=u-y*o,e[4]=-a*m,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+y,e[1]=l*m,e[5]=y*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*m,e[8]=_*m+f,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*m+_,e[10]=u-y*m}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+y,e[5]=a*h,e[9]=f*m-_,e[2]=_*m-f,e[6]=o*h,e[10]=y*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jh,t,$h)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Nn.crossVectors(n,Oe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Nn.crossVectors(n,Oe)),Nn.normalize(),Ws.crossVectors(Oe,Nn),s[0]=Nn.x,s[4]=Ws.x,s[8]=Oe.x,s[1]=Nn.y,s[5]=Ws.y,s[9]=Oe.y,s[2]=Nn.z,s[6]=Ws.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],f=n[13],_=n[2],y=n[6],p=n[10],d=n[14],M=n[3],w=n[7],b=n[11],E=n[15],A=s[0],g=s[4],S=s[8],N=s[12],P=s[1],D=s[5],B=s[9],H=s[13],C=s[2],V=s[6],q=s[10],G=s[14],et=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=a*A+o*P+l*C+c*et,r[4]=a*g+o*D+l*V+c*X,r[8]=a*S+o*B+l*q+c*Q,r[12]=a*N+o*H+l*G+c*j,r[1]=h*A+m*P+u*C+f*et,r[5]=h*g+m*D+u*V+f*X,r[9]=h*S+m*B+u*q+f*Q,r[13]=h*N+m*H+u*G+f*j,r[2]=_*A+y*P+p*C+d*et,r[6]=_*g+y*D+p*V+d*X,r[10]=_*S+y*B+p*q+d*Q,r[14]=_*N+y*H+p*G+d*j,r[3]=M*A+w*P+b*C+E*et,r[7]=M*g+w*D+b*V+E*X,r[11]=M*S+w*B+b*q+E*Q,r[15]=M*N+w*H+b*G+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],f=t[14],_=t[3],y=t[7],p=t[11],d=t[15],M=l*f-c*u,w=o*f-c*m,b=o*u-l*m,E=a*f-c*h,A=a*u-l*h,g=a*m-o*h;return e*(y*M-p*w+d*b)-n*(_*M-p*E+d*A)+s*(_*w-y*E+d*g)-r*(_*b-y*A+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],f=t[11],_=t[12],y=t[13],p=t[14],d=t[15],M=e*o-n*a,w=e*l-s*a,b=e*c-r*a,E=n*l-s*o,A=n*c-r*o,g=s*c-r*l,S=h*y-m*_,N=h*p-u*_,P=h*d-f*_,D=m*p-u*y,B=m*d-f*y,H=u*d-f*p,C=M*H-w*B+b*D+E*P-A*N+g*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/C;return t[0]=(o*H-l*B+c*D)*V,t[1]=(s*B-n*H-r*D)*V,t[2]=(y*g-p*A+d*E)*V,t[3]=(u*A-m*g-f*E)*V,t[4]=(l*P-a*H-c*N)*V,t[5]=(e*H-s*P+r*N)*V,t[6]=(p*b-_*g-d*w)*V,t[7]=(h*g-u*b+f*w)*V,t[8]=(a*B-o*P+c*S)*V,t[9]=(n*P-e*B-r*S)*V,t[10]=(_*A-y*b+d*M)*V,t[11]=(m*b-h*A-f*M)*V,t[12]=(o*N-a*D-l*S)*V,t[13]=(e*D-n*N+s*S)*V,t[14]=(y*w-_*E-p*M)*V,t[15]=(h*E-m*w+u*M)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,f=r*h,_=r*m,y=a*h,p=a*m,d=o*m,M=l*c,w=l*h,b=l*m,E=n.x,A=n.y,g=n.z;return s[0]=(1-(y+d))*E,s[1]=(f+b)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(u+d))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(_+w)*g,s[9]=(p-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ci.set(s[0],s[1],s[2]).length(),o=ci.set(s[4],s[5],s[6]).length(),l=ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$e.copy(this);let c=1/a,h=1/o,m=1/l;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=m,$e.elements[9]*=m,$e.elements[10]*=m,e.setFromRotationMatrix($e),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===qe)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ti)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===qe)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ti)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qr.prototype.isMatrix4=!0;var $t=qr,ci=new O,$e=new $t,Jh=new O(0,0,0),$h=new O(1,1,1),Nn=new O,Ws=new O,Oe=new O,Rl=new $t,Cl=new cn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kh=0,Il=new O,hi=new cn,xn=new $t,Xs=new O,Hi=new O,Qh=new O,jh=new cn,Pl=new O(1,0,0),Ll=new O(0,1,0),Dl=new O(0,0,1),Nl={type:"added"},tu={type:"removed"},ui={type:"childadded",child:null},Ya={type:"childremoved",child:null},fe=class i extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new hn,n=new cn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new It}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Il.copy(t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Hi,Xs,this.up):xn.lookAt(Xs,Hi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(xn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),ui.child=t,this.dispatchEvent(ui),ui.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fe.DEFAULT_UP=new O(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},eu={type:"move"},Ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),d=this._getHandJoint(c,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=Ho(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Fc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Wt.workingToColorSpace(we.copy(this),t),Math.round(kt(we.r*255,0,255))*65536+Math.round(kt(we.g*255,0,255))*256+Math.round(kt(we.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(we.copy(this),e);let n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Pe){Wt.workingToColorSpace(we.copy(this),t);let e=we.r,n=we.g,s=we.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(qs);let n=Ki(Un.h,qs.h,e),s=Ki(Un.s,qs.s,e),r=Ki(Un.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new Lt;Lt.NAMES=Fc;var ei=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ke=new O,vn=new O,Ja=new O,yn=new O,di=new O,fi=new O,Ul=new O,$a=new O,Ka=new O,Qa=new O,ja=new se,to=new se,eo=new se,zn=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ke.subVectors(t,e),s.cross(Ke);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ke.subVectors(s,e),vn.subVectors(n,e),Ja.subVectors(t,e);let a=Ke.dot(Ke),o=Ke.dot(vn),l=Ke.dot(Ja),c=vn.dot(vn),h=vn.dot(Ja),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ja.setScalar(0),to.setScalar(0),eo.setScalar(0),ja.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,n,s){return Ke.subVectors(n,e),vn.subVectors(t,e),Ke.cross(vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Ke.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;di.subVectors(s,n),fi.subVectors(r,n),$a.subVectors(t,n);let l=di.dot($a),c=fi.dot($a);if(l<=0&&c<=0)return e.copy(n);Ka.subVectors(t,s);let h=di.dot(Ka),m=fi.dot(Ka);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(di,a);Qa.subVectors(t,r);let f=di.dot(Qa),_=fi.dot(Qa);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(fi,o);let p=h*_-f*m;if(p<=0&&m-h>=0&&f-_>=0)return Ul.subVectors(r,s),o=(m-h)/(m-h+(f-_)),e.copy(s).addScaledVector(Ul,o);let d=1/(p+y+u);return a=y*d,o=u*d,e.copy(n).addScaledVector(di,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qe):Qe.fromBufferAttribute(r,a),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),Zs.subVectors(this.max,Wi),pi.subVectors(t.a,Wi),mi.subVectors(t.b,Wi),gi.subVectors(t.c,Wi),Fn.subVectors(mi,pi),On.subVectors(gi,mi),$n.subVectors(pi,gi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-$n.z,$n.y,Fn.z,0,-Fn.x,On.z,0,-On.x,$n.z,0,-$n.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-$n.y,$n.x,0];return!no(e,pi,mi,gi,Zs)||(e=[1,0,0,0,1,0,0,0,1],!no(e,pi,mi,gi,Zs))?!1:(Js.crossVectors(Fn,On),e=[Js.x,Js.y,Js.z],no(e,pi,mi,gi,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mn=[new O,new O,new O,new O,new O,new O,new O,new O],Qe=new O,Ys=new un,pi=new O,mi=new O,gi=new O,Fn=new O,On=new O,$n=new O,Wi=new O,Zs=new O,Js=new O,Kn=new O;function no(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);let o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var he=new O,$s=new Ut,nu=0,tn=class extends ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?Xo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uc(t,this.array)}};var ss=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rs=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},iu=new un,Xi=new O,io=new O,En=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):iu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);let e=Xi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(io)),this.expandByPoint(Xi.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},su=0,Xe=new $t,so=new fe,_i=new O,Be=new un,qi=new un,ve=new O,Ne=class i extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?rs:ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Be.min,qi.min),Be.expandByPoint(ve),ve.addVectors(Be.max,qi.max),Be.expandByPoint(ve)):(Be.expandByPoint(qi.min),Be.expandByPoint(qi.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ve.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(t,c),ve.add(_i)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new O,l[N]=new O;let h=new O,m=new O,u=new O,f=new Ut,_=new Ut,y=new Ut,p=new O,d=new O;function M(N,P,D){c[N]=c[P]=c[D]=1,h.fromBufferAttribute(n,N),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,N),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,D),m.sub(h),u.sub(h),_.sub(f),y.sub(f);let B=1/(_.x*y.y-y.x*_.y);isFinite(B)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(B),d.copy(u).multiplyScalar(_.x).addScaledVector(m,-y.x).multiplyScalar(B),o[N].add(p),o[P].add(p),o[D].add(p),l[N].add(d),l[P].add(d),l[D].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,P=w.length;N<P;++N){let D=w[N],B=D.start,H=D.count;for(let C=B,V=B+H;C<V;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new O,E=new O,A=new O,g=new O;function S(N){A.fromBufferAttribute(s,N),g.copy(A);let P=o[N];b.copy(P),b.sub(A.multiplyScalar(A.dot(P))).normalize(),E.crossVectors(g,P);let B=E.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,B)}for(let N=0,P=n.count;N<P;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,m=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let d=0;d<h;d++)u[_++]=c[f++]}return new tn(u,h,m)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,f=m.length;u<f;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ro=new O,ru=new O,au=new It,je=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ro.subVectors(n,e).cross(ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||au.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ou=0,dn=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Ni,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=To,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new je().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Sn=new O,ao=new O,Ks=new O,Qs=new O,as=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ao.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(ao);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ks),o=Qs.dot(this.direction),l=-Qs.dot(Ks),c=Qs.lengthSq(),h=Math.abs(1-a*a),m,u,f,_;if(h>0)if(m=a*l-o,u=a*o-l,_=r*h,m>=0)if(u>=-_)if(u<=_){let y=1/h;m*=y,u*=y,f=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),f=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ao).addScaledVector(Ks,u),f}intersectSphere(t,e){if(t.radius<0)return null;Sn.subVectors(t.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,d=n.x-a.x,M=n.y-a.y,w=n.z-a.z,b=Math.abs(l),E=Math.abs(c),A=Math.abs(h),g,S,N,P,D,B,H,C,V,q,G,et;if(b>=E&&b>=A?(N=l,B=m,V=_,et=d,l>=0?(g=c,S=h,P=u,D=f,H=y,C=p,q=M,G=w):(g=h,S=c,P=f,D=u,H=p,C=y,q=w,G=M)):E>=A?(N=c,B=u,V=y,et=M,c>=0?(g=h,S=l,P=f,D=m,H=p,C=_,q=w,G=d):(g=l,S=h,P=m,D=f,H=_,C=p,q=d,G=w)):(N=h,B=f,V=p,et=w,h>=0?(g=l,S=c,P=m,D=u,H=_,C=y,q=d,G=M):(g=c,S=l,P=u,D=m,H=y,C=_,q=M,G=d)),N===0)return null;let X=g/N,Q=S/N,j=1/N,Mt=P-X*B,Dt=D-Q*B,J=H-X*V,pt=C-Q*V,xt=q-X*et,At=G-Q*et,mt=xt*pt-At*J,Ft=Mt*At-Dt*xt,le=J*Dt-pt*Mt;if(s){if(mt<0||Ft<0||le<0)return null}else if((mt<0||Ft<0||le<0)&&(mt>0||Ft>0||le>0))return null;let Rt=mt+Ft+le;if(Rt===0)return null;let Zt=j*(mt*B+Ft*V+le*et);return(Rt>0?Zt<0:Zt>0)?null:this.at(Zt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fl=new $t,Qn=new as,js=new En,Ol=new O,tr=new O,er=new O,nr=new O,oo=new O,ir=new O,Bl=new O,sr=new O,oe=class extends fe{constructor(t=new Ne,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(oo.fromBufferAttribute(m,t),a?ir.addScaledVector(oo,h):ir.addScaledVector(oo.sub(e),h))}e.add(ir)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(js.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(js,Ol)===null||Qn.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],d=a[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,E=w;b<E;b+=3){let A=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=rr(this,d,t,n,c,h,m,A,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=_,d=y;p<d;p+=3){let M=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=rr(this,a,t,n,c,h,m,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],d=a[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,E=w;b<E;b+=3){let A=b,g=b+1,S=b+2;s=rr(this,d,t,n,c,h,m,A,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=_,d=y;p<d;p+=3){let M=p,w=p+1,b=p+2;s=rr(this,a,t,n,c,h,m,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lu(i,t,e,n,s,r,a,o){let l;if(t.side===be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,tr),i.getVertexPosition(l,er),i.getVertexPosition(c,nr);let h=lu(i,t,e,n,tr,er,nr,Bl);if(h){let m=new O;zn.getBarycoord(Bl,tr,er,nr,m),s&&(h.uv=zn.getInterpolatedAttribute(s,o,l,c,m,new Ut)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,l,c,m,new Ut)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,l,c,m,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};zn.getNormal(tr,er,nr,u.normal),h.face=u,h.barycoord=m}return h}var os=class extends De{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,h=ye,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xi=new $t,zl=new $t,ar=[],kl=new un,cu=new $t,Yi=new oe,Zi=new En,cs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),kl.copy(t.boundingBox).applyMatrix4(xi),this.boundingBox.union(kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),Zi.copy(t.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Zi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yi.geometry=this.geometry,Yi.material=this.material,Yi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zi.copy(this.boundingSphere),Zi.applyMatrix4(n),t.ray.intersectsSphere(Zi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xi),zl.multiplyMatrices(n,xi),Yi.matrixWorld=zl,Yi.raycast(t,ar);for(let a=0,o=ar.length;a<o;a++){let l=ar[a];l.instanceId=r,l.object=this,e.push(l)}ar.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,ta,Ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jn=new En,hu=new Ut(.5,.5),or=new O,kn=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,a=new je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],f=r[7],_=r[8],y=r[9],p=r[10],d=r[11],M=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,d-_,E-M).normalize(),s[1].setComponents(c+a,f+h,d+_,E+M).normalize(),s[2].setComponents(c+o,f+m,d+y,E+w).normalize(),s[3].setComponents(c-o,f-m,d-y,E-w).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,d-p,E-b).normalize();else if(s[4].setComponents(c-l,f-u,d-p,E-b).normalize(),e===qe)s[5].setComponents(c+l,f+u,d+p,E+b).normalize();else if(e===Ti)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){jn.center.set(0,0,0);let e=hu.distanceTo(t.center);return jn.radius=.7071067811865476+e,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gl=new $t,Rr=class i{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(Gl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ii=class extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cr=new O,Ir=new O,Vl=new $t,Ji=new as,lr=new En,lo=new O,Hl=new O,Pr=class extends fe{constructor(t=new Ne,e=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Cr.fromBufferAttribute(e,s-1),Ir.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Cr.distanceTo(Ir);t.setAttribute("lineDistance",new jt(n,1))}else wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),lr.radius+=r,t.ray.intersectsSphere(lr)===!1)return;Vl.copy(s).invert(),Ji.copy(t.ray).applyMatrix4(Vl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=f,p=_-1;y<p;y+=c){let d=h.getX(y),M=h.getX(y+1),w=cr(this,t,Ji,l,d,M,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(_-1),p=h.getX(f),d=cr(this,t,Ji,l,y,p,_-1);d&&e.push(d)}}else{let f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=f,p=_-1;y<p;y+=c){let d=cr(this,t,Ji,l,y,y+1,y);d&&e.push(d)}if(this.isLineLoop){let y=cr(this,t,Ji,l,_-1,f,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Cr.fromBufferAttribute(o,s),Ir.fromBufferAttribute(o,r),e.distanceSqToSegment(Cr,Ir,lo,Hl)>n)return;lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lo);if(!(c<t.near||c>t.far))return{distance:c,point:Hl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hs=class extends Pr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var us=class extends De{constructor(t=[],e=ri,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends De{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wn=class extends De{constructor(t,e,n=en,s,r,a,o=ye,l=ye,c,h=An,m=1){if(h!==An&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fs=class extends wn{constructor(t,e=en,n=ri,s,r,a=ye,o=ye,l,c=An){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ps=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(m,2));function _(y,p,d,M,w,b,E,A,g,S,N){let P=b/g,D=E/S,B=b/2,H=E/2,C=A/2,V=g+1,q=S+1,G=0,et=0,X=new O;for(let Q=0;Q<q;Q++){let j=Q*D-H;for(let Mt=0;Mt<V;Mt++){let Dt=Mt*P-B;X[y]=Dt*M,X[p]=j*w,X[d]=C,c.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[d]=A>0?1:-1,h.push(X.x,X.y,X.z),m.push(Mt/g),m.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<g;j++){let Mt=u+j+V*Q,Dt=u+j+V*(Q+1),J=u+(j+1)+V*(Q+1),pt=u+(j+1)+V*Q;l.push(Mt,Dt,pt),l.push(Dt,J,pt),et+=6}o.addGroup(f,et,N),f+=et,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],f=[],_=0,y=[],p=n/2,d=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function M(){let b=new O,E=new O,A=0,g=(e-t)/n;for(let S=0;S<=r;S++){let N=[],P=S/r,D=P*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,C=H*l+o,V=Math.sin(C),q=Math.cos(C);E.x=D*V,E.y=-P*n+p,E.z=D*q,m.push(E.x,E.y,E.z),b.set(V,g,q).normalize(),u.push(b.x,b.y,b.z),f.push(H,1-P),N.push(_++)}y.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let P=y[N][S],D=y[N+1][S],B=y[N+1][S+1],H=y[N][S+1];(t>0||N!==0)&&(h.push(P,D,H),A+=3),(e>0||N!==r-1)&&(h.push(D,B,H),A+=3)}c.addGroup(d,A,0),d+=A}function w(b){let E=_,A=new Ut,g=new O,S=0,N=b===!0?t:e,P=b===!0?1:-1;for(let B=1;B<=s;B++)m.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),_++;let D=_;for(let B=0;B<=s;B++){let C=B/s*l+o,V=Math.cos(C),q=Math.sin(C);g.x=N*q,g.y=p*P,g.z=N*V,m.push(g.x,g.y,g.z),u.push(0,P,0),A.x=V*.5+.5,A.y=q*.5*P+.5,f.push(A.x,A.y),_++}for(let B=0;B<s;B++){let H=E+B,C=D+B;b===!0?h.push(C,C+1,H):h.push(C+1,C,H),S+=3}c.addGroup(d,S,b===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gs=class i extends Ne{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,m=new O,u=new Ut,f=new O,_=new O,y=new O,p=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,f.x=d*1,f.y=-p,f.z=d*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,f.x=d*1,f.y=-p,f.z=d*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(_)}for(let M=0;M<=e;M++){let w=n+M*h*s,b=Math.sin(w),E=Math.cos(w);for(let A=0;A<=t.length-1;A++){m.x=t[A].x*b,m.y=t[A].y,m.z=t[A].x*E,a.push(m.x,m.y,m.z),u.x=M/e,u.y=A/(t.length-1),o.push(u.x,u.y);let g=l[3*A+0]*b,S=l[3*A+1],N=l[3*A+0]*E;c.push(g,S,N)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let b=w+M*t.length,E=b,A=b+t.length,g=b+t.length+1,S=b+1;r.push(E,A,S),r.push(g,S,A)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,f=[],_=[],y=[],p=[];for(let d=0;d<h;d++){let M=d*u-a;for(let w=0;w<c;w++){let b=w*m-r;_.push(b,-M,0),y.push(0,0,1),p.push(w/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let w=M+c*d,b=M+c*(d+1),E=M+1+c*(d+1),A=M+1+c*d;f.push(w,b,A),f.push(b,E,A)}this.setIndex(f),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _s=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new O,u=new O,f=[],_=[],y=[],p=[];for(let d=0;d<=n;d++){let M=[],w=d/n,b=a+w*o,E=t*Math.cos(b),A=Math.sqrt(t*t-E*E),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let N=S/e,P=s+N*r;m.x=-A*Math.cos(P),m.y=E,m.z=A*Math.sin(P),_.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),p.push(N+g,1-w),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let w=h[d][M+1],b=h[d][M],E=h[d+1][M],A=h[d+1][M+1];(d!==0||a>0)&&f.push(w,b,A),(d!==n-1||l<Math.PI)&&f.push(b,E,A)}this.setIndex(f),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xs=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],u=new O,f=new O,_=new O;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let d=0;d<=s;d++){let M=d/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),m.push(d/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let d=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,w=(s+1)*(y-1)+p,b=(s+1)*y+p;l.push(d,M,b),l.push(M,w,b)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wl(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Oc={clone:oi,merge:Ce},du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lr=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vs=class extends Rn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ys=class extends dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nr=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ur=class extends Vn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uo,endingEnd:uo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fo:r=t,o=2*e-n;break;case po:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fo:a=t,l=2*n-e;break;case po:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,d=-u*p+2*u*y-u*_,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,w=(-1-f)*p+(1.5+f)*y+.5*_,b=f*p-f*y;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+M*a[c+E]+w*a[l+E]+b*a[m+E];return r}},Fr=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Or=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Br=class extends Vn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],d=f*u+_*2,M=m[d],w=m[d+1],b=t*u+_*2,E=h[b],A=h[b+1],g=mu(n,e,M,E,s);r[_]=Bc(g,y,w,A,p)}return r}};function Bc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vi(e,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vi(t.times,Array),values:vi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hr(t.settings)&&(n.settings={inTangents:vi(t.settings.inTangents,Array),outTangents:vi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Br(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qi:e=this.InterpolantFactoryMethodDiscrete;break;case Tr:e=this.InterpolantFactoryMethodLinear;break;case fr:e=this.InterpolantFactoryMethodSmooth;break;case ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return fr;case this.InterpolantFactoryMethodBezier:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;hr(this.settings)&&(Xl(this.settings.inTangents,t),Xl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hr(this.settings)&&(ql(this.settings.inTangents,t),ql(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ih(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,f=m+n;for(let _=0;_!==n;++_){let y=e[m+_];if(y!==e[u+_]||y!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ql(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ke.prototype.ValueTypeName="";ke.prototype.TimeBufferType=Float32Array;ke.prototype.ValueBufferType=Float32Array;ke.prototype.DefaultInterpolation=Tr;var Hn=class extends ke{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Qi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};zr.prototype.ValueTypeName="color";var kr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};kr.prototype.ValueTypeName="number";var Gr=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ms=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends ke{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Qi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Vr.prototype.ValueTypeName="vector";var Hr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let f=c[m],_=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zc=new Hr,Wr=class{constructor(t){this.manager=t!==void 0?t:zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi=class extends fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ss=class extends Pi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},co=new $t,Yl=new O,Zl=new O,bs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Fe,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ti||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ur=new O,dr=new cn,an=new O,Ts=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ur,dr,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,dr,an.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ur,dr,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,dr,an.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bn=new O,Jl=new Ut,$l=new Ut,Re=class extends Ts{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ei*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ei*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,$l),e.subVectors($l,Jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mo=class extends bs{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends Pi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Es=class extends Ts{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},go=class extends bs{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Pi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new go}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yi=-90,Mi=1,Li=class extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(yi,Mi,t,e);s.layers=this.layers,this.add(s);let r=new Re(yi,Mi,t,e);r.layers=this.layers,this.add(r);let a=new Re(yi,Mi,t,e);a.layers=this.layers,this.add(a);let o=new Re(yi,Mi,t,e);o.layers=this.layers,this.add(o);let l=new Re(yi,Mi,t,e);l.layers=this.layers,this.add(l);let c=new Re(yi,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ti)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Xr=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zo="\\[\\]\\.:\\/",gu=new RegExp("["+Zo+"]","g"),Jo="[^"+Zo+"]",_u="[^"+Zo.replace("\\.","")+"]",xu=/((?:WC+[\/:])*)/.source.replace("WC",Jo),vu=/(WCOD+)?/.source.replace("WCOD",_u),yu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),Mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),Su=new RegExp("^"+xu+vu+yu+Mu+"$"),bu=["material","materials","bones","map"],_o=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gu,"")}static parseTrackName(t){let e=Su.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=_o;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Float32Array(1);var el=class el{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};el.prototype.isMatrix2=!0;var xo=el;function $o(i,t,e,n){let s=Tu(n);switch(e){case Fo:return i*t;case ta:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case qn:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case Oo:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case Ps:case Ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case oa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case Us:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fs:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tu(i){switch(i){case Fe:case Lo:return{byteLength:1,components:1};case Fi:case Do:case nn:return{byteLength:2,components:1};case Qr:case jr:return{byteLength:2,components:4};case en:case Kr:case Ze:return{byteLength:4,components:1};case No:case Uo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function oh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Eu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,m=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<m.length;f++){let _=m[u],y=m[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,m[u]=y)}m.length=u+1;for(let f=0,_=m.length;f<_;f++){let y=m[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ru=`#ifdef USE_ALPHAHASH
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
#endif`,Cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Gu=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,Td=`uniform sampler2D dfgLUT;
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
}`,Ad=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`uniform float backgroundBlurriness;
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Nf=`#if DEPTH_PACKING == 3200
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
}`,Uf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Gf=`#include <common>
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,Yf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,Jf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,Qf=`#define STANDARD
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
}`,jf=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:wu,alphahash_pars_fragment:Ru,alphamap_fragment:Cu,alphamap_pars_fragment:Iu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Nu,batching_pars_vertex:Uu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:ku,bumpmap_pars_fragment:Gu,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:qu,color_pars_fragment:Yu,color_pars_vertex:Zu,color_vertex:Ju,common:$u,defaultnormal_vertex:Ku,displacementmap_pars_vertex:Qu,displacementmap_vertex:ju,emissivemap_fragment:td,emissivemap_pars_fragment:ed,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:od,envmap_physical_pars_fragment:xd,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:hd,fog_fragment:ud,fog_pars_fragment:dd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:pd,lights_lambert_fragment:md,lights_lambert_pars_fragment:gd,lights_pars_begin:_d,lights_toon_fragment:vd,lights_toon_pars_fragment:yd,lights_phong_fragment:Md,lights_phong_pars_fragment:Sd,lights_physical_fragment:bd,lights_physical_pars_fragment:Td,lights_fragment_begin:Ad,lights_fragment_maps:Ed,lights_fragment_end:wd,lightprobes_pars_fragment:Rd,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Nd,map_particle_fragment:Ud,map_particle_pars_fragment:Fd,metalnessmap_fragment:Od,metalnessmap_pars_fragment:Bd,morphinstance_vertex:zd,morphcolor_vertex:kd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Hd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:qd,normal_pars_vertex:Yd,normal_vertex:Zd,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:jd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:af,roughnessmap_fragment:of,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:_f,specularmap_pars_fragment:xf,tonemapping_fragment:vf,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:bf,uv_pars_vertex:Tf,uv_vertex:Af,worldpos_vertex:Ef,background_vert:wf,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:If,cube_vert:Pf,cube_frag:Lf,depth_vert:Df,depth_frag:Nf,distance_vert:Uf,distance_frag:Ff,equirect_vert:Of,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:kf,meshbasic_vert:Gf,meshbasic_frag:Vf,meshlambert_vert:Hf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:Yf,meshnormal_frag:Zf,meshphong_vert:Jf,meshphong_frag:$f,meshphysical_vert:Kf,meshphysical_frag:Qf,meshtoon_vert:jf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},ft={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},gn={basic:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([ft.points,ft.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([ft.common,ft.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([ft.sprite,ft.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ce([ft.common,ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ce([ft.lights,ft.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};gn.physical={uniforms:Ce([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Na={r:0,b:0,g:0},op=new $t,lh=new It;lh.set(-1,0,0,0,1,0,0,0,1);function lp(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let b=M.backgroundBlurriness>0;w=t.get(w,b)}return w}function _(M){let w=!1,b=f(M);b===null?p(a,o):b&&b.isColor&&(p(b,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new oe(new Gn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:oi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lh),c.material.toneMapped=Wt.getTransfer(b.colorSpace)!==Yt,(h!==b||m!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,m=b.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new ni(2,2),new fn({name:"BackgroundMaterial",uniforms:oi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(b.colorSpace)!==Yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||m!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,m=b.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,w){M.getRGB(Na,Yo(i)),e.buffers.color.setClear(Na.r,Na.g,Na.b,w,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:_,addToRenderList:y,dispose:d}}function cp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,B,H,C,V){let q=!1,G=m(D,C,H,B);r!==G&&(r=G,c(r.object)),q=f(D,C,H,V),q&&_(D,C,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(D,B,H,C),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function m(D,B,H,C){let V=C.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let G=D.isInstancedMesh===!0?D.id:0,et=q[G];et===void 0&&(et={},q[G]=et);let X=et[H.id];X===void 0&&(X={},et[H.id]=X);let Q=X[V];return Q===void 0&&(Q=u(l()),X[V]=Q),Q}function u(D){let B=[],H=[],C=[];for(let V=0;V<e;V++)B[V]=0,H[V]=0,C[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,B,H,C){let V=r.attributes,q=B.attributes,G=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let j=V[X],Mt=q[X];if(Mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),j===void 0||j.attribute!==Mt||Mt&&j.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function _(D,B,H,C){let V={},q=B.attributes,G=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let j=q[X];j===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let Mt={};Mt.attribute=j,j&&j.data&&(Mt.data=j.data),V[X]=Mt,G++}r.attributes=V,r.attributesNum=G,r.index=C}function y(){let D=r.newAttributes;for(let B=0,H=D.length;B<H;B++)D[B]=0}function p(D){d(D,0)}function d(D,B){let H=r.newAttributes,C=r.enabledAttributes,V=r.attributeDivisors;H[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),V[D]!==B&&(i.vertexAttribDivisor(D,B),V[D]=B)}function M(){let D=r.newAttributes,B=r.enabledAttributes;for(let H=0,C=B.length;H<C;H++)B[H]!==D[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function w(D,B,H,C,V,q,G){G===!0?i.vertexAttribIPointer(D,B,H,V,q):i.vertexAttribPointer(D,B,H,C,V,q)}function b(D,B,H,C){y();let V=C.attributes,q=H.getAttributes(),G=B.defaultAttributeValues;for(let et in q){let X=q[et];if(X.location>=0){let Q=V[et];if(Q===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let j=Q.normalized,Mt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let J=Dt.buffer,pt=Dt.type,xt=Dt.bytesPerElement,At=pt===i.INT||pt===i.UNSIGNED_INT||Q.gpuType===Kr;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,le=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)d(X.location+Rt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)p(X.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Rt=0;Rt<X.locationSize;Rt++)w(X.location+Rt,Mt/X.locationSize,pt,j,Ft*xt,(le+Mt/X.locationSize*Rt)*xt,At)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let mt=0;mt<X.locationSize;mt++)w(X.location+mt,Mt/X.locationSize,pt,j,Mt*xt,Mt/X.locationSize*mt*xt,At)}}else if(G!==void 0){let j=G[et];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(X.location,j);break;case 3:i.vertexAttrib3fv(X.location,j);break;case 4:i.vertexAttrib4fv(X.location,j);break;default:i.vertexAttrib1fv(X.location,j)}}}}M()}function E(){N();for(let D in n){let B=n[D];for(let H in B){let C=B[H];for(let V in C){let q=C[V];for(let G in q)h(q[G].object),delete q[G];delete C[V]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let H in B){let C=B[H];for(let V in C){let q=C[V];for(let G in q)h(q[G].object),delete q[G];delete C[V]}}delete n[D.id]}function g(D){for(let B in n){let H=n[B];for(let C in H){let V=H[C];if(V[D.id]===void 0)continue;let q=V[D.id];for(let G in q)h(q[G].object),delete q[G];delete V[D.id]}}}function S(D){for(let B in n){let H=n[B],C=D.isInstancedMesh===!0?D.id:0,V=H[C];if(V!==void 0){for(let q in V){let G=V[q];for(let et in G)h(G[et].object),delete G[et];delete V[q]}delete H[C],Object.keys(H).length===0&&delete n[B]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function hp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==sn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Fe&&g!==Ze&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:A}}function dp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new je,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let f=m.length!==0||u||n!==0||s;return s=u,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,f){let _=m.clippingPlanes,y=m.clipIntersection,p=m.clipShadows,d=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,w=M*4,b=d.clippingState||null;l.value=b,b=h(_,u,w,f);for(let E=0;E!==w;++E)b[E]=e[E];d.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,f,_){let y=m!==null?m.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let d=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let w=0,b=f;w!==y;++w,b+=4)a.copy(m[w]).applyMatrix4(M,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var ks=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:ii});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Le),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kc=256,fp=3,pp=20,ch=256,hh=16,mp=3,gp=new O,_p=new Lt,zi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Li(1,10,null),this._boxMesh=new oe(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(_p));let p=new Li(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kc,Wo(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===Ui?this._setSize(t.image.length===0?kc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gc(t,!1,!1),n=Math.log2(t)-fp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ri||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(),this._integrationMaterial=vp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ch*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gc(i,t,e){return new ks(i,{minFilter:Cn,generateMipmaps:t,type:nn,colorSpace:ji,depthBuffer:e})}function Gs(i,t,e){return new fn({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:be,blending:ii,depthTest:!1,depthWrite:!1})}function xp(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ch}u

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
	`)}function vp(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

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
	`)}function yp(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pp}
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
	`)}function Vc(){return Gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hc(){return Gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zr||f===Jr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new ks(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Zr||f===Jr,y=f===ri||f===Ui;if(_||y){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new zi(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return _&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new zi(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Zr?u.mapping=ri:f===Jr&&(u.mapping=Ui),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Sp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function bp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function m(_){let y=_.index,p=_.attributes.position,d=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,w=p.count>=65535?rs:ss,b=new w(Math.ceil(M/3)*6,1),E=b.array;if(y!==null){let g=y.array;d=y.version;for(let S=0,N=0;S<M;S+=3){let P=g[S+0],D=g[S+1],B=g[S+2];E[N++]=P,E[N++]=D,E[N++]=D,E[N++]=B,E[N++]=B,E[N++]=P}}else{d=p.version;for(let g=0,S=0;g<M;g+=3){let N=g+0,P=g+1,D=g+2;E[S++]=N,E[S++]=P,E[S++]=P,E[S++]=D,E[S++]=D,E[S++]=N}}b.version=d;let A=r.get(_);A&&t.remove(A),r.set(_,b)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&m(_)}else m(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Tp(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,m*a,f),e.update(u,n,f))}function h(m,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ap(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*E*4*m),g=new ns(A,b,E,m);g.type=Ze,g.needsUpdate=!0;let S=w*4;for(let P=0;P<m;P++){let D=p[P],B=d[P],H=M[P],C=b*E*4*P;for(let V=0;V<D.count;V++){let q=V*S;f===!0&&(s.fromBufferAttribute(D,V),A[C+q+0]=s.x,A[C+q+1]=s.y,A[C+q+2]=s.z,A[C+q+3]=0),_===!0&&(s.fromBufferAttribute(B,V),A[C+q+4]=s.x,A[C+q+5]=s.y,A[C+q+6]=s.z,A[C+q+7]=0),y===!0&&(s.fromBufferAttribute(H,V),A[C+q+8]=s.x,A[C+q+9]=s.y,A[C+q+10]=s.z,A[C+q+11]=H.itemSize===4?s.w:1)}}u={count:m,texture:g,size:new Ut(b,E)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Rp={[Ao]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function Cp(i,t,e,n,s,r){let a=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let m=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,m),f=new Es(-1,1,1,-1,0,1),_=null,y=null,p=!1,d,M=null,w=[],b=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(E,A)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;let A=a.width,g=a.height;w.length>0&&o===null&&(o=new ze(A,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(A,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(N=>N.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new wn(A,g),r===!0&&(c.format=In,c.type=ai)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let N=0;N<w.length;N++){let P=w[N];P.setSize&&P.setSize(A,g),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,A){if(p||E.toneMapping===pn&&w.length===0)return!1;if(M=A,A!==null){let g=A.width,S=A.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return b===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=pn,!0},this.hasRenderPass=function(){return b},this.end=function(E,A){E.toneMapping=d,p=!0;let g=a,S=o;for(let N=0;N<w.length;N++){let P=w[N];P.enabled!==!1&&(P.render(E,S,g,A),P.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(_!==E.outputColorSpace||y!==E.toneMapping){_=E.outputColorSpace,y=E.toneMapping,m.defines={},Wt.getTransfer(_)===Yt&&(m.defines.SRGB_TRANSFER="");let N=Rp[y];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(M),E.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var uh=new De,dh=new wn(1,1),fh=new fs(1),ph=new ns,mh=new wr,gh=new us,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),Zc=new Float32Array(4);function ki(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),me(e,n)}}function Up(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),me(e,n)}}function Fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),me(e,n)}}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Gp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ba(i){return i.version===0&&(i.compareFunction=ko,i.needsUpdate=!0),i}function Xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ba(dh):r=uh,e.setTexture2D(t||r,s)}function qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ba(fh):r=gh,e.setTextureCube(t||r,s)}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function Jp(i){switch(i){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Gp;case 36294:return Vp;case 36295:return Hp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}function $p(i,t){i.uniform1fv(this.addr,t)}function Kp(i,t){let e=ki(t,this.size,2);i.uniform2fv(this.addr,e)}function Qp(i,t){let e=ki(t,this.size,3);i.uniform3fv(this.addr,e)}function jp(i,t){let e=ki(t,this.size,4);i.uniform4fv(this.addr,e)}function tm(i,t){let e=ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function em(i,t){let e=ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nm(i,t){let e=ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function im(i,t){i.uniform1iv(this.addr,t)}function sm(i,t){i.uniform2iv(this.addr,t)}function rm(i,t){i.uniform3iv(this.addr,t)}function am(i,t){i.uniform4iv(this.addr,t)}function om(i,t){i.uniform1uiv(this.addr,t)}function lm(i,t){i.uniform2uiv(this.addr,t)}function cm(i,t){i.uniform3uiv(this.addr,t)}function hm(i,t){i.uniform4uiv(this.addr,t)}function um(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ba(dh):a=uh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dm(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mh,r[a])}function fm(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ba(fh):a=gh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function pm(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ph,r[a])}function mm(i){switch(i){case 5126:return $p;case 35664:return Kp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jp(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}},al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Jc(i,t){i.seq.push(t),i.map[t.id]=t}function gm(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jc(e,c===void 0?new sl(o,i,t):new rl(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new al(o),Jc(e,m)),e=m}}}var Bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);gm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $c(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _m=37297,xm=0;function vm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kc=new It;function ym(i){Wt._getMatrix(Kc,Wt.workingColorSpace,i);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case ts:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vm(i.getShaderSource(t),o)}else return r}function Mm(i,t){let e=ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sm={[Ao]:"Linear",[Eo]:"Reinhard",[wo]:"Cineon",[Cs]:"ACESFilmic",[Co]:"AgX",[Io]:"Neutral",[Ro]:"Custom"};function bm(i,t){let e=Sm[t];return e===void 0?(wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ua=new O;function Tm(){Wt.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Em(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zs(i){return i!==""}function jc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(Rm,Cm)}function Cm(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ol(e)}var Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(Im,Pm)}function Pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lm={[Rs]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function Dm(i){return Lm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nm={[Ui]:"ENVMAP_MODE_REFRACTION"};function Um(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fm={[Yr]:"ENVMAP_BLENDING_MULTIPLY",[xc]:"ENVMAP_BLENDING_MIX",[vc]:"ENVMAP_BLENDING_ADD"};function Om(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fm[i.combine]||"ENVMAP_BLENDING_NONE"}function Bm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Um(e),m=Om(e),u=Am(e),f=Em(r),_=s.createProgram(),y,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(y=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?zt.tonemapping_pars_fragment:"",e.toneMapping!==pn?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),Tm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=ol(a),a=jc(a,e),a=th(a,e),o=ol(o),o=jc(o,e),o=th(o,e),a=eh(a),o=eh(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=d+y+a,w=d+p+o,b=$c(s,s.VERTEX_SHADER,M),E=$c(s,s.FRAGMENT_SHADER,w);s.attachShader(_,b),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(E)||"",C=D.trim(),V=B.trim(),q=H.trim(),G=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,E);else{let X=Qc(s,b,"vertex"),Q=Qc(s,E,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+X+`
`+Q)}else C!==""?wt("WebGLProgram: Program Info Log:",C):(V===""||q==="")&&(et=!1);et&&(P.diagnostics={runnable:G,programLog:C,vertexShader:{log:V,prefix:y},fragmentShader:{log:q,prefix:p}})}s.deleteShader(b),s.deleteShader(E),g=new Bi(s,_),S=wm(s,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,_m)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}var zm=0,ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cl(t),e.set(t,n)),n}},cl=class{constructor(t){this.id=zm++,this.code=t,this.usedTimes=0}};function km(i){return i===qn||i===Us||i===Fs}function Gm(i,t,e,n,s,r){let a=new is,o=new ll,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,N,P,D,B){let H=P.fog,C=D.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||V,q),et=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=Q!==void 0?Q.length:0,Mt=0;C.morphAttributes.position!==void 0&&(Mt=1),C.morphAttributes.normal!==void 0&&(Mt=2),C.morphAttributes.color!==void 0&&(Mt=3);let Dt,J,pt,xt;if(et){let dt=gn[et];Dt=dt.vertexShader,J=dt.fragmentShader}else{Dt=g.vertexShader,J=g.fragmentShader;let dt=o.getVertexShaderStage(g),Jt=o.getFragmentShaderStage(g);o.update(g,dt,Jt),pt=dt.id,xt=Jt.id}let At=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,le=D.isBatchedMesh===!0,Rt=!!g.map,Zt=!!g.matcap,Kt=!!G,Gt=Kt&&G.isPMREMTexture===!0,Me=!!g.aoMap,ue=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,rn=!!g.displacementMap,ge=!!g.emissiveMap,Ge=!!g.metalnessMap,Ve=!!g.roughnessMap,He=g.anisotropy>0,L=g.clearcoat>0,We=g.diffuseRoughness>0,ne=g.dispersion>0,ie=g.retroreflectivity>0,ut=g.iridescence>0,de=g.sheen>0,Et=g.transmission>0,Pt=He&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,F=L&&!!g.clearcoatRoughnessMap,tt=We&&!!g.diffuseRoughnessMap,K=ut&&!!g.iridescenceMap,st=ut&&!!g.iridescenceThicknessMap,ct=de&&!!g.sheenColorMap,Y=de&&!!g.sheenRoughnessMap,Z=!!g.specularMap,at=!!g.specularColorMap,R=!!g.specularIntensityMap,$=Et&&!!g.transmissionMap,W=Et&&!!g.thicknessMap,ot=!!g.gradientMap,it=!!g.alphaMap,rt=g.alphaTest>0,bt=!!g.alphaHash,Bt=!!g.extensions,nt=pn;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Tt=Gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ot={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Dt,fragmentShader:J,defines:g.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:le,batchingColor:le&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Zt,envMap:Kt,envMapMode:Kt&&G.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Tt.length-1:null,envMapSize:Gt?Tt[0].width:null,aoMap:Me,lightMap:ue,bumpMap:Ue,normalMap:re,displacementMap:rn,emissiveMap:ge,normalMapObjectSpace:re&&g.normalMapType===Sc,normalMapTangentSpace:re&&g.normalMapType===Os,packedNormalMap:re&&g.normalMapType===Os&&km(g.normalMap.format),metalnessMap:Ge,roughnessMap:Ve,anisotropy:He,anisotropyMap:Pt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:We,diffuseRoughnessMap:tt,dispersion:ne,retroreflection:ie,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:st,sheen:de,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:R,transmission:Et,transmissionMap:$,thicknessMap:W,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Ni&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:g.combine,mapUv:Rt&&f(g.map.channel),aoMapUv:Me&&f(g.aoMap.channel),lightMapUv:ue&&f(g.lightMap.channel),bumpMapUv:Ue&&f(g.bumpMap.channel),normalMapUv:re&&f(g.normalMap.channel),displacementMapUv:rn&&f(g.displacementMap.channel),emissiveMapUv:ge&&f(g.emissiveMap.channel),metalnessMapUv:Ge&&f(g.metalnessMap.channel),roughnessMapUv:Ve&&f(g.roughnessMap.channel),anisotropyMapUv:Pt&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:Z&&f(g.specularMap.channel),specularColorMapUv:at&&f(g.specularColorMap.channel),specularIntensityMapUv:R&&f(g.specularIntensityMap.channel),transmissionMapUv:$&&f(g.transmissionMap.channel),thicknessMapUv:W&&f(g.thicknessMap.channel),alphaMapUv:it&&f(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(re||He),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Rt||it),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Wt.getTransfer(g.map.colorSpace)===Yt,decodeVideoTextureEmissive:ge&&g.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(g.emissiveMap.colorSpace)===Yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ye,flipSided:g.side===be,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)S.push(N),S.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(p(S,g),d(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=u[g.type],N;if(S){let P=gn[S];N=Oc.clone(P.uniforms)}else N=g.uniforms;return N}function w(g,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new Bm(i,S,g,s),c.push(N),h.set(S,N)),N}function b(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function Vm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,p,d){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:d},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=_,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=d),t++,M}function l(u,f,_,y,p,d,M){M.reversedDepth===!0&&(p=-p);let w=o(u,f,_,y,p,d);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,f,_,y,p,d){let M=o(u,f,_,y,p,d);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||Hm),n.length>1&&n.sort(f||ih),s.length>1&&s.sort(f||ih)}function m(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Wm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function qm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ym=0;function Zm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jm(i){let t=new Xm,e=qm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new $t,a=new $t;function o(c){let h=0,m=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,_=0,y=0,p=0,d=0,M=0,w=0,b=0,E=0,A=0,g=0,S=0,N=0,P=0;c.sort(Zm);for(let B=0,H=c.length;B<H;B++){let C=c[B],V=C.color,q=C.intensity,G=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===qn?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=V.r*q,m+=V.g*q,u+=V.b*q;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],q);P++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=et;let Mt=Q.getViewportCount();for(let Dt=0;Dt<Mt;Dt++)n.sunShadowMatrix[y+Dt]=Q.getMatrix(Dt),n.sunShadowCascade[y+Dt]=Q._cascadeData[Dt];y+=Mt,_++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(V).multiplyScalar(q),X.distance=G,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[M]=X;let Q=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,Q.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[M]=Q.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=et,g++}M++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(V).multiplyScalar(q),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=X,w++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=et,n.pointShadowMatrix[d]=C.shadow.matrix,A++}n.point[d]=X,d++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(q),X.groundColor.copy(C.groundColor).multiplyScalar(q),n.hemi[b]=X,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==d||D.spotLength!==M||D.rectAreaLength!==w||D.hemiLength!==b||D.numSunShadows!==_||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==g||D.numSpotMaps!==S||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=w,n.point.length=d,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,D.sunLength=f,D.directionalLength=p,D.pointLength=d,D.spotLength=M,D.rectAreaLength=w,D.hemiLength=b,D.numSunShadows=_,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=g,D.numSpotMaps=S,D.numLightProbes=P,n.version=Ym++)}function l(c,h){let m=0,u=0,f=0,_=0,y=0,p=0,d=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let b=c[M];if(b.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),m++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),u++}else if(b.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),_++}else if(b.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:n}}function rh(i){let t=new Jm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $m(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rh(i),t.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`,jm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],tg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ah=new $t,Bs=new O,il=new O;function eg(i,t,e){let n=new kn,s=new Ut,r=new Ut,a=new se,o=new Dr,l=new Nr,c={},h=e.maxTextureSize,m={[Xn]:be,[be]:Xn,[Ye]:Ye},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Km,fragmentShader:Qm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let d=this.type;this.render=function(A,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===jl&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ii),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=d!==this.type;H&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(V=>V.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,V=A.length;C<V;C++){let q=A[C],G=q.shadow;if(G===void 0){wt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let et=G.getFrameExtents();s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Di){if(q.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ze(s.x,s.y,{format:qn,type:nn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new wn(s.x,s.y,Ze),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=An,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye}else q.isPointLight?(G.map=new ks(s.x),G.map.depthTexture=new fs(s.x,en)):(G.map=new ze(s.x,s.y),G.map.depthTexture=new wn(s.x,s.y,en)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=An,this.type===Rs?(G.map.depthTexture.compareFunction=X?zo:Bo,G.map.depthTexture.minFilter=Le,G.map.depthTexture.magFilter=Le):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Mt=0;Mt<Q;Mt++){let Dt=G.getCamera(Mt);if(q.isPointLight){let J=G.camera,pt=G.matrix,xt=q.distance||J.far;xt!==J.far&&(J.far=xt,J.updateProjectionMatrix()),Bs.setFromMatrixPosition(q.matrixWorld),J.position.copy(Bs),il.copy(J.position),il.add(jm[Mt]),J.up.copy(tg[Mt]),J.lookAt(il),J.updateMatrixWorld(),pt.makeTranslation(-Bs.x,-Bs.y,-Bs.z),ah.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ah,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(Mt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=G.getFrustum(Mt),b(g,S,Dt,q,j,this.type)}G.isPointLightShadow!==!0&&this.type===Di&&M(G,S),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(N,P,D)};function M(A,g){let S=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ze(s.x,s.y,{format:qn,type:nn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,S,f,y,null)}function w(A,g,S,N){let P=null,D=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)P=D;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=P.uuid,H=g.uuid,C=c[B];C===void 0&&(C={},c[B]=C);let V=C[H];V===void 0&&(V=P.clone(),C[H]=V,g.addEventListener("dispose",E)),P=V}if(P.visible=g.visible,P.wireframe=g.wireframe,N===Di?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:m[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=S}return P}function b(A,g,S,N,P,D){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Di)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let C=t.update(A),V=A.material;if(Array.isArray(V)){let q=C.groups;for(let G=0,et=q.length;G<et;G++){let X=q[G],Q=V[X.materialIndex];if(Q&&Q.visible){let j=w(A,Q,N,D);A.onBeforeShadow(i,A,g,S,C,j,X),i.renderBufferDirect(S,null,C,j,A,X),A.onAfterShadow(i,A,g,S,C,j,X)}}}else if(V.visible){let q=w(A,V,N,D);A.onBeforeShadow(i,A,g,S,C,q,null),i.renderBufferDirect(S,null,C,q,A,null),A.onAfterShadow(i,A,g,S,C,q,null)}}let H=A.children;for(let C=0,V=H.length;C<V;C++)b(H[C],g,S,N,P,D)}function E(A){A.target.removeEventListener("dispose",E);for(let S in c){let N=c[S],P=A.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function ng(i,t){function e(){let R=!1,$=new se,W=null,ot=new se(0,0,0,0);return{setMask:function(it){W!==it&&!R&&(i.colorMask(it,it,it,it),W=it)},setLocked:function(it){R=it},setClear:function(it,rt,bt,Bt,nt){nt===!0&&(it*=Bt,rt*=Bt,bt*=Bt),$.set(it,rt,bt,Bt),ot.equals($)===!1&&(i.clearColor(it,rt,bt,Bt),ot.copy($))},reset:function(){R=!1,W=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,W=null,ot=null,it=null;return{setReversed:function(rt){if($!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=rt;let Bt=it;it=null,this.setClear(Bt)}},getReversed:function(){return $},setTest:function(rt){rt?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(rt){W!==rt&&!R&&(i.depthMask(rt),W=rt)},setFunc:function(rt){if($&&(rt=Dc[rt]),ot!==rt){switch(rt){case mr:i.depthFunc(i.NEVER);break;case gr:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case xr:i.depthFunc(i.EQUAL);break;case vr:i.depthFunc(i.GEQUAL);break;case yr:i.depthFunc(i.GREATER);break;case Mr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=rt}},setLocked:function(rt){R=rt},setClear:function(rt){it!==rt&&(it=rt,$&&(rt=1-rt),i.clearDepth(rt))},reset:function(){R=!1,W=null,ot=null,it=null,$=!1}}}function s(){let R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null;return{setTest:function(Tt){R||(Tt?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!R&&(i.stencilMask(Tt),$=Tt)},setFunc:function(Tt,Ot,dt){(W!==Tt||ot!==Ot||it!==dt)&&(i.stencilFunc(Tt,Ot,dt),W=Tt,ot=Ot,it=dt)},setOp:function(Tt,Ot,dt){(rt!==Tt||bt!==Ot||Bt!==dt)&&(i.stencilOp(Tt,Ot,dt),rt=Tt,bt=Ot,Bt=dt)},setLocked:function(Tt){R=Tt},setClear:function(Tt){nt!==Tt&&(i.clearStencil(Tt),nt=Tt)},reset:function(){R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},f=new WeakMap,_=[],y=null,p=!1,d=null,M=null,w=null,b=null,E=null,A=null,g=null,S=new Lt(0,0,0),N=0,P=!1,D=null,B=null,H=null,C=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=et>=2);let Q=null,j={},Mt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),J=new se().fromArray(Mt),pt=new se().fromArray(Dt);function xt(R,$,W,ot){let it=new Uint8Array(4),rt=i.createTexture();i.bindTexture(R,rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<W;bt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D($+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return rt}let At={};At[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(bi),Ue(!1),re(vo),mt(i.CULL_FACE),Me(ii);function mt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ft(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function le(R,$){return u[R]!==$?(i.bindFramebuffer(R,$),u[R]=$,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Rt(R,$){let W=_,ot=!1;if(R){W=f.get($),W===void 0&&(W=[],f.set($,W));let it=R.textures;if(W.length!==it.length||W[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)W[rt]=i.COLOR_ATTACHMENT0+rt;W.length=it.length,ot=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ot=!0);ot&&i.drawBuffers(W)}function Zt(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let Kt={[si]:i.FUNC_ADD,[ec]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Kt[ic]=i.MIN,Kt[sc]=i.MAX;let Gt={[rc]:i.ZERO,[ac]:i.ONE,[oc]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[uc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[To]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[hc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(R,$,W,ot,it,rt,bt,Bt,nt,Tt){if(R===ii){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(mt(i.BLEND),p=!0),R!==tc){if(R!==d||Tt!==P){if((M!==si||E!==si)&&(i.blendEquation(i.FUNC_ADD),M=si,E=si),Tt)switch(R){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",R);break}else switch(R){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",R);break}w=null,b=null,A=null,g=null,S.set(0,0,0),N=0,d=R,P=Tt}return}it=it||$,rt=rt||W,bt=bt||ot,($!==M||it!==E)&&(i.blendEquationSeparate(Kt[$],Kt[it]),M=$,E=it),(W!==w||ot!==b||rt!==A||bt!==g)&&(i.blendFuncSeparate(Gt[W],Gt[ot],Gt[rt],Gt[bt]),w=W,b=ot,A=rt,g=bt),(Bt.equals(S)===!1||nt!==N)&&(i.blendColor(Bt.r,Bt.g,Bt.b,nt),S.copy(Bt),N=nt),d=R,P=!1}function ue(R,$){R.side===Ye?Ft(i.CULL_FACE):mt(i.CULL_FACE);let W=R.side===be;$&&(W=!W),Ue(W),R.blending===Ni&&R.transparent===!1?Me(ii):Me(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ge(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(R){D!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),D=R)}function re(R){R!==Kl?(mt(i.CULL_FACE),R!==B&&(R===vo?i.cullFace(i.BACK):R===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),B=R}function rn(R){R!==H&&(G&&i.lineWidth(R),H=R)}function ge(R,$,W){R?(mt(i.POLYGON_OFFSET_FILL),(C!==$||V!==W)&&(C=$,V=W,a.getReversed()&&($=-$,W=-W),i.polygonOffset($,W))):Ft(i.POLYGON_OFFSET_FILL)}function Ge(R){R?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Ve(R){R===void 0&&(R=i.TEXTURE0+q-1),Q!==R&&(i.activeTexture(R),Q=R)}function He(R,$,W){W===void 0&&(Q===null?W=i.TEXTURE0+q-1:W=Q);let ot=j[W];ot===void 0&&(ot={type:void 0,texture:void 0},j[W]=ot),(ot.type!==R||ot.texture!==$)&&(Q!==W&&(i.activeTexture(W),Q=W),i.bindTexture(R,$||At[R]),ot.type=R,ot.texture=$)}function L(){let R=j[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ie(){try{i.texSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ut(){try{i.texSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function Pt(){try{i.texStorage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function T(){try{i.texStorage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function F(){try{i.texImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function tt(R){return m[R]!==void 0?m[R]:i.getParameter(R)}function K(R,$){m[R]!==$&&(i.pixelStorei(R,$),m[R]=$)}function st(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ct(R){pt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function Y(R,$){let W=c.get($);W===void 0&&(W=new WeakMap,c.set($,W));let ot=W.get(R);ot===void 0&&(ot=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ot,ot),W.set(R,ot))}function Z(R,$,W){let it=c.get($).get(R);l[it]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,W),l[it]=W)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,j={},u={},l={},f=new WeakMap,_=[],y=null,p=!1,d=null,M=null,w=null,b=null,E=null,A=null,g=null,S=new Lt(0,0,0),N=0,P=!1,D=null,B=null,H=null,C=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:le,drawBuffers:Rt,useProgram:Zt,setBlending:Me,setMaterial:ue,setFlipSided:Ue,setCullFace:re,setLineWidth:rn,setPolygonOffset:ge,setScissorTest:Ge,activeTexture:Ve,bindTexture:He,unbindTexture:L,compressedTexImage2D:We,compressedTexImage3D:ne,texImage2D:x,texImage3D:F,pixelStorei:K,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Pt,texStorage3D:T,texSubImage2D:ie,texSubImage3D:ut,compressedTexSubImage2D:de,compressedTexSubImage3D:Et,scissor:st,viewport:ct,reset:at}}function ig(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,m=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(T=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,x){return p?new OffscreenCanvas(T,x):es("canvas")}function M(T,x,F){let tt=1,K=Pt(T);if((K.width>F||K.height>F)&&(tt=F/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let st=Math.floor(tt*K.width),ct=Math.floor(tt*K.height);u===void 0&&(u=d(st,ct));let Y=x?d(st,ct):u;return Y.width=st,Y.height=ct,Y.getContext("2d").drawImage(T,0,0,st,ct),wt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ct+")."),Y}else return"data"in T&&wt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function w(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,x,F,tt,K,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8),F===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),F===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8),F===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),F===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),F===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=st?ts:Wt.getTransfer(K);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Z===Yt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),F===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(T,x){let F;return T?x===null||x===en||x===ai?F=i.DEPTH24_STENCIL8:x===Ze?F=i.DEPTH32F_STENCIL8:x===Fi&&(F=i.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===en||x===ai?F=i.DEPTH_COMPONENT24:x===Ze?F=i.DEPTH_COMPONENT32F:x===Fi&&(F=i.DEPTH_COMPONENT16),F}function S(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==ye&&T.minFilter!==Le?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function N(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),y.register(T,x,x)}function P(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function D(T){H(T.target)}function B(T){C(T.target)}function H(T){T.removeEventListener("dispose",D),P(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&m.delete(T)}function C(T){T.removeEventListener("dispose",B),P(T),et(T)}function V(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):H(x))}_.clear(),m.clear()}function q(T){let x=n.get(T);if(x.__webglInit===void 0)return;let F=T.source,tt=f.get(F);if(tt){let K=tt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(T),Object.keys(tt).length===0&&f.delete(F)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let F=T.source,tt=f.get(F);delete tt[x.__cacheKey],a.memory.textures--}function et(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&H(F),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let st=0;st<x.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(x.__webglFramebuffer[K][st]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=T.textures;for(let K=0,st=tt.length;K<st;K++){let ct=n.get(tt[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(T)}let X=0;function Q(){X=0}function j(){return X}function Mt(T){X=T}function Dt(){let T=X;return T>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function pt(T,x){let F=n.get(T);if(T.isVideoTexture&&de(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let tt=T.image;if(tt===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(F,T,x);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ue(F,T,x);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function At(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ue(F,T,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function mt(T,x){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Ue(F,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ft={[Sr]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},le={[ye]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},Rt={[Tc]:i.NEVER,[ko]:i.ALWAYS,[Ac]:i.LESS,[Bo]:i.LEQUAL,[Ec]:i.EQUAL,[zo]:i.GEQUAL,[wc]:i.GREATER,[Rc]:i.NOTEQUAL};function Zt(T,x){if(x.type===Ze&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Le||x.magFilter===$r||x.magFilter===Is||x.magFilter===Cn||x.minFilter===Le||x.minFilter===$r||x.minFilter===Is||x.minFilter===Cn)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,le[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,le[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==Is&&x.minFilter!==Cn||x.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",D),N(x));let tt=x.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let st=J(x);if(st!==T.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[st].usedTimes++;let ct=K[T.__cacheKey];ct!==void 0&&(K[T.__cacheKey].usedTimes--,ct.usedTimes===0&&G(x)),T.__cacheKey=st,T.__webglTexture=K[st].texture}return F}function Gt(T,x,F){return Math.floor(Math.floor(T/F)/x)}function Me(T,x,F,tt){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,tt,x.data);else{st.sort((R,$)=>R.start-$.start);let ct=0;for(let R=1;R<st.length;R++){let $=st[ct],W=st[R],ot=$.start+$.count,it=Gt(W.start,x.width,4),rt=Gt($.start,x.width,4);W.start<=ot+1&&it===rt&&Gt(W.start+W.count-1,x.width,4)===it?$.count=Math.max($.count,W.start+W.count-$.start):(++ct,st[ct]=W)}st.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,$=st.length;R<$;R++){let W=st[R],ot=Math.floor(W.start/4),it=Math.ceil(W.count/4),rt=ot%x.width,bt=Math.floor(ot/x.width),Bt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,rt,bt,Bt,nt,F,tt,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function ue(T,x,F){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let K=Kt(T,x),st=x.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+F);let ct=n.get(st);if(st.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=Wt.getPrimaries(Wt.workingColorSpace),Tt=x.colorSpace===Pn?null:Wt.getPrimaries(x.colorSpace),Ot=x.colorSpace===Pn||nt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=M(x.image,!1,s.maxTextureSize);Z=Et(x,Z);let at=r.convert(x.format,x.colorSpace),R=r.convert(x.type),$=A(x.internalFormat,at,R,x.normalized,x.colorSpace,x.isVideoTexture);Zt(tt,x);let W,ot=x.mipmaps,it=x.isVideoTexture!==!0,rt=ct.__version===void 0||K===!0,bt=st.dataReady,Bt=S(x,Z);if(x.isDepthTexture)$=g(x.format===In,x.type),rt&&(it?e.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,null));else if(x.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data);x.generateMipmaps=!1}else it?(rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height),bt&&Me(x,Z,at,R)):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){it&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,ot[0].width,ot[0].height,Z.depth);for(let nt=0,Tt=ot.length;nt<Tt;nt++)if(W=ot[nt],x.format!==sn)if(at!==null)if(it){if(bt)if(x.layerUpdates.size>0){let Ot=$o(W.width,W.height,x.format,x.type);for(let dt of x.layerUpdates){let Jt=W.data.subarray(dt*Ot/W.data.BYTES_PER_ELEMENT,(dt+1)*Ot/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,W.width,W.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,W.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,R,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,at,R,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],x.format!==sn?at!==null?it?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,W.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data)}else if(x.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,Z.width,Z.height,Z.depth),bt)if(x.layerUpdates.size>0){let nt=$o(Z.width,Z.height,x.format,x.type);for(let Tt of x.layerUpdates){let Ot=Z.data.subarray(Tt*nt/Z.data.BYTES_PER_ELEMENT,(Tt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Z.width,Z.height,1,at,R,Ot)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(x.isData3DTexture)it?(rt&&e.texStorage3D(i.TEXTURE_3D,Bt,$,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)):e.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(x.isFramebufferTexture){if(rt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height);else{let nt=Z.width,Tt=Z.height;for(let Ot=0;Ot<Bt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,$,nt,Tt,0,at,R,null),nt>>=1,Tt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),m.add(x),nt.onpaint=Tt=>{let Ot=Tt.changedElements;for(let dt of m)Ot.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ot=i.RGBA,dt=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,dt,Jt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Pt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,R,W):e.texImage2D(i.TEXTURE_2D,nt,$,at,R,W);x.generateMipmaps=!1}else if(it){if(rt){let nt=Pt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,R,Z)}else e.texImage2D(i.TEXTURE_2D,0,$,at,R,Z);w(x)&&x.mipmapsAutoUpdate===!0&&b(tt),ct.__version=st.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ue(T,x,F){if(x.image.length!==6)return;let tt=Kt(T,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let st=n.get(K);if(K.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+F);let ct=Wt.getPrimaries(Wt.workingColorSpace),Y=x.colorSpace===Pn?null:Wt.getPrimaries(x.colorSpace),Z=x.colorSpace===Pn||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!at&&!R?$[dt]=M(x.image[dt],!0,s.maxCubemapSize):$[dt]=R?x.image[dt].image:x.image[dt],$[dt]=Et(x,$[dt]);let W=$[0],ot=r.convert(x.format,x.colorSpace),it=r.convert(x.type),rt=A(x.internalFormat,ot,it,x.normalized,x.colorSpace),bt=x.isVideoTexture!==!0,Bt=st.__version===void 0||tt===!0,nt=K.dataReady,Tt=S(x,W);Zt(i.TEXTURE_CUBE_MAP,x);let Ot;if(x.isDepthTexture){if(rt=g(x.format===In,x.type),Bt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,W.width,W.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,W.width,W.height,0,ot,it,null)}else if(at){bt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,W.width,W.height);for(let dt=0;dt<6;dt++){Ot=$[dt].mipmaps;for(let Jt=0;Jt<Ot.length;Jt++){let _e=Ot[Jt];x.format!==sn?ot!==null?bt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,0,0,_e.width,_e.height,ot,_e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,rt,_e.width,_e.height,0,_e.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,0,0,_e.width,_e.height,ot,it,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,rt,_e.width,_e.height,0,ot,it,_e.data)}}}else{if(Ot=x.mipmaps,bt&&Bt){Ot.length>0&&Tt++;let dt=Pt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(R){bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,ot,it,$[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,$[dt].width,$[dt].height,0,ot,it,$[dt].data);for(let Jt=0;Jt<Ot.length;Jt++){let Ln=Ot[Jt].image[dt].image;bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,0,0,Ln.width,Ln.height,ot,it,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,rt,Ln.width,Ln.height,0,ot,it,Ln.data)}}else{bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,$[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,$[dt]);for(let Jt=0;Jt<Ot.length;Jt++){let _e=Ot[Jt];bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,0,0,ot,it,_e.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,rt,ot,it,_e.image[dt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),st.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function re(T,x,F,tt,K,st){let ct=r.convert(F.format,F.colorSpace),Y=r.convert(F.type),Z=A(F.internalFormat,ct,Y,F.normalized,F.colorSpace),at=n.get(x),R=n.get(F);if(R.__renderTarget=x,!at.__hasExternalTextures){let $=Math.max(1,x.width>>st),W=Math.max(1,x.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,$,W,x.depth,0,ct,Y,null):e.texImage2D(K,st,Z,$,W,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,R.__webglTexture,0,ie(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,R.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(T,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let tt=x.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,st=g(x.stencilBuffer,K),ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(x),st,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,T)}else{let tt=x.textures;for(let K=0;K<tt.length;K++){let st=tt[K],ct=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=A(st.internalFormat,ct,Y,st.normalized,st.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(x),Z,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(T,x,F){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let st=tt?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||st.width!==x.width||st.height!==x.height)&&(st.width=x.width,st.height=x.height,x.depthTexture.needsUpdate=!0),tt?mt(x.depthTexture,0):pt(x.depthTexture,0);let ct=K.__webglTexture,Y=ie(x),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,at=x.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===An)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(x.depthTexture.format===In)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(T){let x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=tt}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let tt=0;tt<6;tt++)ge(x.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?ge(x.__webglFramebuffer[0],T,0):ge(x.__webglFramebuffer,T,0);else if(F){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),rn(x.__webglDepthbuffer[tt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rn(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(T,x,F){let tt=n.get(T);x!==void 0&&re(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ge(T)}function He(T){let x=T.texture,F=n.get(T),tt=n.get(x);T.addEventListener("dispose",B),N(T);let K=T.textures,st=T.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),st){F.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){F.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else F.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)F.__webglFramebuffer[Y]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,Z=K.length;Y<Z;Y++){let at=n.get(K[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let Z=K[Y];F.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),R=r.convert(Z.type),$=A(Z.internalFormat,at,R,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),W=ie(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,F.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)re(F.__webglFramebuffer[Y][Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else re(F.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,Z=K.length;Y<Z;Y++){let at=K[Y],R=n.get(at),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,R.__webglTexture),Zt($,at),re(F.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+Y,$,0),w(at)&&b($)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),Zt(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)re(F.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,Y,Z);else re(F.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Y,0);w(x)?b(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ge(T)}function L(T){let x=T.textures;for(let F=0,tt=x.length;F<tt;F++){let K=x[F];if(w(K)&&K.mipmapsAutoUpdate===!0){let st=E(T),ct=n.get(K).__webglTexture;e.bindTexture(st,ct),b(st),e.unbindTexture()}}}let We=[];function ne(T){if(T.samples>0){if(ut(T)===!1){let x=T.textures,F=T.width,tt=T.height,K=i.COLOR_BUFFER_BIT,st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(T),Y=x.length>1;if(Y)for(let at=0;at<x.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<x.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,F,tt,0,0,F,tt,K,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&We.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<x.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ie(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Et(T,x){let F=T.colorSpace,tt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ji&&F!==Pn&&(Wt.getTransfer(F)===Yt?(tt!==sn||K!==Fe)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",F)),x}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=Ve,this.setupRenderTarget=He,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=V}function sg(i,t){function e(n,s=Pn){let r,a=Wt.getTransfer(s);if(n===Fe)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===No)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lo)return i.BYTE;if(n===Do)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Fo)return i.ALPHA;if(n===Oo)return i.RGB;if(n===sn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===Ps||n===Ls||n===Ds||n===Ns)if(a===Yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===Us||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ua)return r.COMPRESSED_R11_EAC;if(n===da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Us)return r.COMPRESSED_RG11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===Ea||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Fs||n===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",p=new hl,d={},M=e.getContextAttributes(),w=null,b=null,E=[],A=[],g=new Ut,S=null,N=null,P=new Re;P.viewport=new se;let D=new Re;D.viewport=new se;let B=[P,D],H=new Xr,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=E[J];return pt===void 0&&(pt=new Ri,E[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=E[J];return pt===void 0&&(pt=new Ri,E[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=E[J];return pt===void 0&&(pt=new Ri,E[J]=pt),pt.getHandSpace()};function q(J){let pt=A.indexOf(J.inputSource);if(pt===-1)return;let xt=E[pt];xt!==void 0&&(xt.update(J.inputSource,J.frame,c||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let J=0;J<E.length;J++){let pt=A[J];pt!==null&&(A[J]=null,E[J].disconnect(pt))}C=null,V=null,p.reset();for(let J in d)delete d[J];if(t.setRenderTarget(w),f=null,u=null,m=null,s=null,b=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?In:An,At=M.stencil?ai:en);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ze(u.textureWidth,u.textureHeight,{format:sn,type:Fe,depthTexture:new wn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ze(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Fe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(J){for(let pt=0;pt<J.removed.length;pt++){let xt=J.removed[pt],At=A.indexOf(xt);At>=0&&(A[At]=null,E[At].disconnect(xt))}for(let pt=0;pt<J.added.length;pt++){let xt=J.added[pt],At=A.indexOf(xt);if(At===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=A.length){A.push(xt),At=Ft;break}else if(A[Ft]===null){A[Ft]=xt,At=Ft;break}if(At===-1)break}let mt=E[At];mt&&mt.connect(xt)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,xt=J.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),H.near=D.near=P.near=pt,H.far=D.far=P.far=xt,(C!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,V=H.far),H.layers.mask=J.layers.mask|6,P.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let At=J.parent,mt=H.cameras;X(H,At);for(let Ft=0;Ft<mt.length;Ft++)X(mt[Ft],At);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,H,At)};function Q(J,pt,xt){xt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ei*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(J){return d[J]};let j=null;function Mt(J,pt){if(h=pt.getViewerPose(c||a),_=pt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let At=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,At=!0);for(let Rt=0;Rt<xt.length;Rt++){let Zt=xt[Rt],Kt=null;if(f!==null)Kt=f.getViewport(Zt);else{let Me=m.getViewSubImage(u,Zt);Kt=Me.viewport,Rt===0&&(t.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(b))}let Gt=B[Rt];Gt===void 0&&(Gt=new Re,Gt.layers.enable(Rt),Gt.viewport=new se,B[Rt]=Gt),Gt.matrix.fromArray(Zt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Zt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Rt===0&&(H.matrix.copy(Gt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),At===!0&&H.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Rt=m.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Zt=xt[Rt].camera;if(Zt){let Kt=d[Zt];Kt||(Kt=new ps,d[Zt]=Kt);let Gt=m.getCameraImage(Zt);Kt.sourceTexture=Gt}}}}for(let xt=0;xt<E.length;xt++){let At=A[xt],mt=E[xt];At!==null&&mt!==void 0&&mt.update(At,pt,c||a)}j&&j(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Dt=new oh;Dt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},og=new $t,_h=new It;_h.set(-1,0,0,0,1,0,0,0,1);function lg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Yo(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,w,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),y(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,M,w):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===be&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===be&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=t.get(d),w=M.envMap,b=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_h),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,w){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=w*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,M){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===be&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){let M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},r={};function a(M,w){let b=w.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,w){let b=s[M.id];b===void 0&&(_(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(M,E);let A=t.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let w=i.createBuffer(),b=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],b=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,g=b.length;A<g;A++){let S=b[A];if(Array.isArray(S))for(let N=0,P=S.length;N<P;N++)h(S[N],A,N,E);else h(S,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,b,E){if(u(M,w,b,E)===!0){let A=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let N=0;N<g.length;N++){let P=g[N],D=y(P,!0);m(P,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function m(M,w,b){typeof M=="number"||typeof M=="boolean"?w[b]=M:M.isMatrix3?(w[b]=M.elements[0],w[b+1]=M.elements[1],w[b+2]=M.elements[2],w[b+3]=0,w[b+4]=M.elements[3],w[b+5]=M.elements[4],w[b+6]=M.elements[5],w[b+7]=0,w[b+8]=M.elements[6],w[b+9]=M.elements[7],w[b+10]=M.elements[8],w[b+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-b),b):M.toArray(w,b)}function u(M,w,b,E){let A=M.value,g=w+"_"+b;if(Array.isArray(A)){E[g]===void 0&&(E[g]=[]);let S=E[g],N=!1;for(let P=0;P<A.length;P++)f(A[P],S,P)===!0&&(N=!0);return N}return f(A,E,g)}function f(M,w,b){if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:ArrayBuffer.isView(M)?w[b]=M.slice():w[b]=M.clone(),!0;{let E=w[b];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function _(M){let w=M.uniforms,b=0,E=16;for(let g=0,S=w.length;g<S;g++){let N=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,D=N.length;P<D;P++){let B=N[P],H=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(w[g])||Array.isArray(B.value),V=b;for(let G=0,et=H.length;G<et;G++){let X=H[G],Q=y(X,C),j=b%E,Mt=j%Q.boundary,Dt=j+Mt;b+=Mt,Dt!==0&&E-Dt<Q.storage&&(b+=E-Dt),G===0&&(V=b),b+=Q.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((b-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let A=b%E;return A>0&&(b+=E-A),M.__size=b,M.__cache={},this}function y(M,w){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){let w=M.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}var hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function ug(){return mn===null&&(mn=new os(hg,16,16,qn,nn),mn.name="DFG_LUT",mn.minFilter=Le,mn.magFilter=Le,mn.wrapS=on,mn.wrapT=on,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Fa=class{constructor(t={}){let{canvas:e=Ic(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Fe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,p=new Set([ia,na,ea]),d=new Set([Fe,en,Fi,ai,Qr,jr]),M=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,A=null,g=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,H=null,C=null,V=null;this._outputColorSpace=Pe;let q=0,G=0,et=null,X=-1,Q=null,j=new se,Mt=new se,Dt=null,J=new Lt(0),pt=0,xt=e.width,At=e.height,mt=1,Ft=null,le=null,Rt=new se(0,0,xt,At),Zt=new se(0,0,xt,At),Kt=!1,Gt=new kn,Me=new Rr,ue=!1,Ue=!1,re=new $t,rn=new O,ge=new se,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function He(){return et===null?mt:1}let L=n;function We(v,I){return e.getContext(v,I)}let ne,ie,ut,de,Et,Pt,T,x,F,tt,K,st,ct,Y,Z,at,R,$,W,ot,it,rt,bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let I="webgl2";if(L=We(I,v),L===null)throw We(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(v){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ct("WebGLRenderer: "+v.message),v}function Bt(){ne=new Sp(L),ne.init(),it=new sg(L,ne),ie=new up(L,ne,t,it),ut=new ng(L,ne),ie.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),H=L.createFramebuffer(),C=L.createFramebuffer(),V=L.createFramebuffer(),de=new Ap(L),Et=new Vm,Pt=new ig(L,ne,ut,Et,ie,it,de),T=new Mp(P),x=new Eu(L),rt=new cp(L,x),F=new bp(L,x,de,rt),tt=new wp(L,F,x,rt,de),$=new Ep(L,ie,Pt),Z=new dp(Et),K=new Gm(P,T,ne,ie,rt,Z),st=new lg(P,Et),ct=new Wm,Y=new $m(ne),R=new lp(P,T,ut,tt,_,l),at=new eg(P,tt,ie),bt=new cg(L,de,ie,ut),W=new hp(L,ne,de),ot=new Tp(L,ne,de),de.programs=K.programs,P.capabilities=ie,P.extensions=ne,P.properties=Et,P.renderLists=ct,P.shadowMap=at,P.state=ut,P.info=de}y!==Fe&&(N=new Cp(y,e.width,e.height,o,s,r));let nt=new ul(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v!==void 0&&(mt=v,this.setSize(xt,At,!1))},this.getSize=function(v){return v.set(xt,At)},this.setSize=function(v,I,k=!0){if(nt.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=v,At=I,e.width=Math.floor(v*mt),e.height=Math.floor(I*mt),k===!0&&(e.style.width=v+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(xt*mt,At*mt).floor()},this.setDrawingBufferSize=function(v,I,k){xt=v,At=I,mt=k,e.width=Math.floor(v*k),e.height=Math.floor(I*k),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===Fe){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,I,k,U){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,I,k,U),ut.viewport(j.copy(Rt).multiplyScalar(He()).round())},this.getScissor=function(v){return v.copy(Zt)},this.setScissor=function(v,I,k,U){v.isVector4?Zt.set(v.x,v.y,v.z,v.w):Zt.set(v,I,k,U),ut.scissor(Mt.copy(Zt).multiplyScalar(He()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(v){ut.setScissorTest(Kt=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){le=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,k=!0){let U=0;if(v){let z=!1;if(et!==null){let ht=et.texture.format;z=p.has(ht)}if(z){let ht=et.texture.type,_t=d.has(ht),lt=R.getClearColor(),gt=R.getClearAlpha(),St=lt.r,Nt=lt.g,Vt=lt.b;_t?(M[0]=St,M[1]=Nt,M[2]=Vt,M[3]=gt,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=St,w[1]=Nt,w[2]=Vt,w[3]=gt,L.clearBufferiv(L.COLOR,0,w))}else U|=L.COLOR_BUFFER_BIT}I&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),B=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R.dispose(),ct.dispose(),Y.dispose(),Pt.dispose(),Et.dispose(),T.dispose(),tt.dispose(),F.dispose(),rt.dispose(),bt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",fl),nt.removeEventListener("sessionend",pl),Yn.stop()};function Tt(v){v.preventDefault(),Vo("WebGLRenderer: Context Lost."),D=!0}function Ot(){Vo("WebGLRenderer: Context Restored."),D=!1;let v=de.autoReset,I=at.enabled,k=at.autoUpdate,U=at.needsUpdate,z=at.type;Bt(),de.autoReset=v,at.enabled=I,at.autoUpdate=k,at.needsUpdate=U,at.type=z}function dt(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Jt(v){let I=v.target;I.removeEventListener("dispose",Jt),_e(I)}function _e(v){Ln(v),Et.remove(v)}function Ln(v){let I=Et.get(v).programs;I!==void 0&&(I.forEach(function(k){K.releaseProgram(k)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,k,U,z,ht){I===null&&(I=Ge);let _t=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=yh(v,I,k,U,z);ut.setMaterial(U,_t);let gt=k.index,St=1;if(U.wireframe===!0){if(gt=F.getWireframeAttribute(k),gt===void 0)return;St=2}let Nt=k.drawRange,Vt=k.attributes.position,vt=Nt.start*St,Ht=(Nt.start+Nt.count)*St;ht!==null&&(vt=Math.max(vt,ht.start*St),Ht=Math.min(Ht,(ht.start+ht.count)*St)),gt!==null?(vt=Math.max(vt,0),Ht=Math.min(Ht,gt.count)):Vt!=null&&(vt=Math.max(vt,0),Ht=Math.min(Ht,Vt.count));let ce=Ht-vt;if(ce<0||ce===1/0)return;rt.setup(z,U,lt,k,gt);let te,Qt=W;if(gt!==null&&(te=x.get(gt),Qt=ot,Qt.setIndex(te)),z.isMesh)U.wireframe===!0?(ut.setLineWidth(U.wireframeLinewidth*He()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(z.isLine){let Te=U.linewidth;Te===void 0&&(Te=1),ut.setLineWidth(Te*He()),z.isLineSegments?Qt.setMode(L.LINES):z.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else z.isPoints?Qt.setMode(L.POINTS):z.isSprite&&Qt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Te=z._multiDrawStarts,yt=z._multiDrawCounts,Ie=z._multiDrawCount,qt=gt?x.get(gt).bytesPerElement:1,Zn=Et.get(U).currentProgram.getUniforms();for(let Ae=0;Ae<Ie;Ae++)Zn.setValue(L,"_gl_DrawID",Ae),Qt.render(Te[Ae]/qt,yt[Ae])}else if(z.isInstancedMesh)Qt.renderInstances(vt,ce,z.count);else if(k.isInstancedBufferGeometry){let Te=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,yt=Math.min(k.instanceCount,Te);Qt.renderInstances(vt,ce,yt)}else Qt.render(vt,ce)};function dl(v,I,k,U){B!==null&&v.isNodeMaterial&&B.setObject(U,v),ue===!0&&Z.setState(v,k,!1),v.transparent===!0&&v.side===Ye&&v.forceSinglePass===!1?(v.side=be,v.needsUpdate=!0,Vi(v,I,U),v.side=Xn,v.needsUpdate=!0,Vi(v,I,U),v.side=Ye):Vi(v,I,U)}this.compile=function(v,I,k=null){k===null&&(k=v),B!==null&&B.renderStart(v,I,k),A=Y.get(k),A.init(I),S.push(A),k.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),v!==k&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Ue=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ue),ue===!0&&Z.setGlobalState(this.clippingPlanes,I),B!==null&&at.render(A.state.shadowsArray,k,I);let U=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let lt=ht[_t];dl(lt,k,I,z),U.add(lt)}else dl(ht,k,I,z),U.add(ht)}),A=S.pop(),B!==null&&B.renderEnd(),U},this.compileAsync=function(v,I,k=null){let U=this.compile(v,I,k);return new Promise(z=>{function ht(){if(U.forEach(function(_t){let gt=Et.get(_t).currentProgram;(gt===void 0||gt.isReady())&&U.delete(_t)}),U.size===0){z(v);return}setTimeout(ht,10)}ne.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ka=null;function xh(v){ka&&ka(v)}function fl(){Yn.stop()}function pl(){Yn.start()}let Yn=new oh;Yn.setAnimationLoop(xh),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){ka=v,nt.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},nt.addEventListener("sessionstart",fl),nt.addEventListener("sessionend",pl),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(v,I);let k=nt.enabled===!0&&nt.isPresenting===!0,U=N!==null&&(et===null||k)&&N.begin(P,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,et),A=Y.get(v,S.length),A.init(I),A.state.textureUnits=Pt.getTextureUnits(),S.push(A),re.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Me.setFromArrayCamera(I):Gt.setFromProjectionMatrix(re,qe,I.reversedDepth),Ue=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ue),E=ct.get(v,g.length),E.init(),g.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let _t=P.xr.getDepthSensingMesh();_t!==null&&Ga(_t,I,-1/0,P.sortObjects)}Ga(v,I,0,P.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),P.sortObjects===!0&&E.sort(Ft,le),Ve=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ve&&R.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Z.beginShadows();let z=A.state.shadowsArray;if(at.render(z,v,I),ue===!0&&Z.endShadows(),(U&&N.hasRenderPass())===!1){let _t=E.opaque,lt=E.transmissive;if(A.setupLights(),I.isArrayCamera){let gt=I.cameras;if(lt.length>0)for(let St=0,Nt=gt.length;St<Nt;St++){let Vt=gt[St];gl(_t,lt,v,Vt)}Ve&&R.render(v);for(let St=0,Nt=gt.length;St<Nt;St++){let Vt=gt[St];ml(E,v,Vt,Vt.viewport)}}else lt.length>0&&gl(_t,lt,v,I),Ve&&R.render(v),ml(E,v,I)}et!==null&&G===0&&(Pt.updateMultisampleRenderTarget(et),Pt.updateRenderTargetMipmap(et)),U&&N.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),rt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(A=S[S.length-1],Pt.setTextureUnits(A.state.textureUnits),ue===!0&&Z.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,B!==null&&B.renderEnd()};function Ga(v,I,k,U){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let _t=I.isArrayCamera?Me:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){U&&ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(re);let lt=tt.update(v),gt=v.material;gt.visible&&E.push(v,lt,gt,k,ge.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let _t=I.isArrayCamera?Me:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){let lt=tt.update(v),gt=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ge.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ge.copy(lt.boundingSphere.center)),ge.applyMatrix4(v.matrixWorld).applyMatrix4(re)),Array.isArray(gt)){let St=lt.groups;for(let Nt=0,Vt=St.length;Nt<Vt;Nt++){let vt=St[Nt],Ht=gt[vt.materialIndex];Ht&&Ht.visible&&E.push(v,lt,Ht,k,ge.z,vt,I)}}else gt.visible&&E.push(v,lt,gt,k,ge.z,null,I)}}}let ht=v.children;for(let _t=0,lt=ht.length;_t<lt;_t++)Ga(ht[_t],I,k,U)}function ml(v,I,k,U){let{opaque:z,transmissive:ht,transparent:_t}=v;A.setupLightsView(k),ue===!0&&Z.setGlobalState(P.clippingPlanes,k),U&&ut.viewport(j.copy(U)),z.length>0&&Vs(z,I,k),ht.length>0&&Vs(ht,I,k),_t.length>0&&Vs(_t,I,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gl(v,I,k,U){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[U.id]===void 0){let vt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[U.id]=new ze(1,1,{generateMipmaps:!0,type:vt?nn:Fe,minFilter:Cn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ht=A.state.transmissionRenderTarget[U.id],_t=U.viewport||j;ht.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);let lt=P.getRenderTarget(),gt=P.getActiveCubeFace(),St=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(J),pt=P.getClearAlpha(),pt<1&&P.setClearColor(16777215,.5),P.clear(),Ve&&R.render(k);let Nt=P.toneMapping;P.toneMapping=pn;let Vt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),A.setupLightsView(U),ue===!0&&Z.setGlobalState(P.clippingPlanes,U),Vs(v,k,U),Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht),ne.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ht=0,ce=I.length;Ht<ce;Ht++){let te=I[Ht],{object:Qt,geometry:Te,material:yt,group:Ie}=te;if(yt.side===Ye&&Qt.layers.test(U.layers)){let qt=yt.side;yt.side=be,yt.needsUpdate=!0,_l(Qt,k,U,Te,yt,Ie),yt.side=qt,yt.needsUpdate=!0,vt=!0}}vt===!0&&(Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht))}P.setRenderTarget(lt,gt,St),P.setClearColor(J,pt),Vt!==void 0&&(U.viewport=Vt),P.toneMapping=Nt}function Vs(v,I,k){let U=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ht=v.length;z<ht;z++){let _t=v[z],{object:lt,geometry:gt,group:St}=_t,Nt=_t.material;Nt.allowOverride===!0&&U!==null&&(Nt=U),lt.layers.test(k.layers)&&_l(lt,I,k,gt,Nt,St)}}function _l(v,I,k,U,z,ht){B!==null&&z.isNodeMaterial&&B.setObject(v,z),v.onBeforeRender(P,I,k,U,z,ht),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(P,I,k,U,v,ht),z.transparent===!0&&z.side===Ye&&z.forceSinglePass===!1?(z.side=be,z.needsUpdate=!0,P.renderBufferDirect(k,I,U,z,v,ht),z.side=Xn,z.needsUpdate=!0,P.renderBufferDirect(k,I,U,z,v,ht),z.side=Ye):P.renderBufferDirect(k,I,U,z,v,ht),v.onAfterRender(P,I,k,U,z,ht)}function xl(v){let I=0;for(let k of v)k.texture!==null&&I++;return I}function Vi(v,I,k){I.isScene!==!0&&(I=Ge);let U=Et.get(v),z=A.state.lights,ht=A.state.shadowsArray,_t=z.state.version,lt=K.getParameters(v,z.state,ht,I,k,A.state.lightProbeGridArray),gt=K.getProgramCacheKey(lt),St=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,U.fog=I.fog;let Nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=T.get(v.envMap||U.environment,Nt),U.envMapRotation=U.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,St===void 0&&(v.addEventListener("dispose",Jt),St=new Map,U.programs=St,U.programVariants=new Map);let Vt=St.get(gt);if(Vt!==void 0){if(U.currentProgram===Vt&&U.lightsStateVersion===_t)return yl(v,lt),Vt}else lt.uniforms=K.getUniforms(v),B!==null&&v.isNodeMaterial&&B.build(v,k,lt),v.onBeforeCompile(lt,P),Vt=K.acquireProgram(lt,gt),St.set(gt,Vt),U.uniforms=lt.uniforms;let vt=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=Z.uniform),yl(v,lt),U.needsLights=Sh(v),U.lightsStateVersion=_t,U.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),U.numLightProbeGrids=xl(A.state.lightProbeGridArray),U.currentProgram=Vt,U.uniformsList=null,Vt}function vh(v,I,k,U,z){let ht=Et.get(v),_t=ht.currentProgram.id+","+U+","+z,lt=ht.programVariants.get(_t);return lt===void 0?(lt=Vi(v,I,k),ht.programVariants.set(_t,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=U,ht.toneMapping=z),lt}function vl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Bi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function yl(v,I){let k=Et.get(v);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function yh(v,I,k,U,z){I.isScene!==!0&&(I=Ge),Pt.resetTextureUnits();let ht=I.fog,_t=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?I.environment:null,lt=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wt.workingColorSpace,gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,St=T.get(U.envMap||_t,gt),Nt=U.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),vt=!!k.morphAttributes.position,Ht=!!k.morphAttributes.normal,ce=!!k.morphAttributes.color,te=pn;U.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(te=P.toneMapping);let Qt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Te=Qt!==void 0?Qt.length:0,yt=Et.get(U),Ie=A.state.lights;if(ue===!0&&(Ue===!0||v!==Q)){let ae=v===Q&&U.id===X;Z.setState(U,v,ae)}let qt=!1,Zn=!1;U.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ie.state.version||z.isBatchedMesh&&yt.batching===!1||!z.isBatchedMesh&&yt.batching===!0||z.isBatchedMesh&&yt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&yt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&yt.instancing===!1||!z.isInstancedMesh&&yt.instancing===!0||z.isSkinnedMesh&&yt.skinning===!1||!z.isSkinnedMesh&&yt.skinning===!0||z.isInstancedMesh&&yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&yt.instancingMorph===!1&&z.morphTexture!==null||yt.envMap!==St||U.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Z.numPlanes||yt.numIntersection!==Z.numIntersection)||yt.vertexAlphas!==Nt||yt.vertexTangents!==Vt||yt.morphTargets!==vt||yt.morphNormals!==Ht||yt.morphColors!==ce||yt.morphTargetsCount!==Te||yt.numLightProbeGrids!==xl(A.state.lightProbeGridArray)?qt=!0:(yt.outputColorSpace!==lt||yt.toneMapping!==te)&&(Zn=!0):(qt=!0,yt.__version=U.version);let Ae=yt.currentProgram;(qt===!0||Zn===!0)&&(Ae=Zn===!0?vh(U,I,z,lt,te):Vi(U,I,z),B&&U.isNodeMaterial&&B.onUpdateProgram(U,Ae,yt));let Hs=!1,Dn=!1,Jn=!1,Xt=Ae.getUniforms(),Se=yt.uniforms;if(ut.useProgram(Ae.program)&&(Hs=!0,Dn=!0,Jn=!0),U.id!==X&&(X=U.id,Dn=!0),Hs||Q!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xt.setValue(L,"projectionMatrix",v.projectionMatrix),Xt.setValue(L,"viewMatrix",v.matrixWorldInverse);let xe=Xt.map.cameraPosition;xe!==void 0&&xe.setValue(L,rn.setFromMatrixPosition(v.matrixWorld)),ie.logarithmicDepthBuffer&&Xt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Xt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Dn=!0,Jn=!0)}if(yt.needsLights&&(Ie.state.sunShadowMap.length>0&&Xt.setValue(L,"sunShadowMap",Ie.state.sunShadowMap,Pt),Ie.state.directionalShadowMap.length>0&&Xt.setValue(L,"directionalShadowMap",Ie.state.directionalShadowMap,Pt),Ie.state.spotShadowMap.length>0&&Xt.setValue(L,"spotShadowMap",Ie.state.spotShadowMap,Pt),Ie.state.pointShadowMap.length>0&&Xt.setValue(L,"pointShadowMap",Ie.state.pointShadowMap,Pt)),z.isSkinnedMesh){Xt.setOptional(L,z,"bindMatrix"),Xt.setOptional(L,z,"bindMatrixInverse");let ae=z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Xt.setValue(L,"boneTexture",ae.boneTexture,Pt))}z.isBatchedMesh&&(Xt.setOptional(L,z,"batchingTexture"),Xt.setValue(L,"batchingTexture",z._matricesTexture,Pt),Xt.setOptional(L,z,"batchingIdTexture"),Xt.setValue(L,"batchingIdTexture",z._indirectTexture,Pt),Xt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(L,"batchingColorTexture",z._colorsTexture,Pt));let Je=k.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&$.update(z,k,Ae),(Dn||yt.receiveShadow!==z.receiveShadow)&&(yt.receiveShadow=z.receiveShadow,Xt.setValue(L,"receiveShadow",z.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&I.environment!==null&&(Se.envMapIntensity.value=I.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=ug()),Dn){if(Xt.setValue(L,"toneMappingExposure",P.toneMappingExposure),yt.needsLights&&Mh(Se,Jn),ht&&U.fog===!0&&st.refreshFogUniforms(Se,ht),st.refreshMaterialUniforms(Se,U,mt,At,A.state.transmissionRenderTarget[v.id]),yt.needsLights&&yt.numLightProbeGrids>0){let ae=b,xe=0;for(let _n of A.state.lightProbeGridArray)_n.texture!==null&&(ae.textures[xe]=_n.texture,ae.min[xe]=_n.boundingBox.min,ae.max[xe]=_n.boundingBox.max,ae.resolution[xe]=_n.resolution,xe++);for(let _n in ae)ae[_n].length=xe;Se.probesSH.value=ae.textures,Se.probesMin.value=ae.min,Se.probesMax.value=ae.max,Se.probesResolution.value=ae.resolution}Bi.upload(L,vl(yt),Se,Pt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Bi.upload(L,vl(yt),Se,Pt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Xt.setValue(L,"center",z.center),Xt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(L,"normalMatrix",z.normalMatrix),Xt.setValue(L,"modelMatrix",z.matrixWorld),U.uniformsGroups!==void 0){let ae=U.uniformsGroups;for(let xe=0,_n=ae.length;xe<_n;xe++){let Sl=ae[xe];bt.update(Sl,Ae),bt.bind(Sl,Ae)}}return Ae}function Mh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Sh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,I,k){let U=Et.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Et.get(v.texture).__webglTexture=I,Et.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:k,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let k=Et.get(v);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,k=0){et=v,q=I,G=k;let U=null,z=!1,ht=!1;if(v){let lt=Et.get(v);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),j.copy(v.viewport),Mt.copy(v.scissor),Dt=v.scissorTest,ut.viewport(j),ut.scissor(Mt),ut.setScissorTest(Dt),X=-1;return}else if(lt.__webglFramebuffer===void 0)Pt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Pt.rebindTextures(v,Et.get(v.texture).__webglTexture,Et.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Nt=v.depthTexture;if(lt.__boundDepthTexture!==Nt){if(Nt!==null&&Et.has(Nt)&&(v.width!==Nt.image.width||v.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ht=!0);let St=Et.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(St[I])?U=St[I][k]:U=St[I],z=!0):v.samples>0&&Pt.useMultisampledRTT(v)===!1?U=Et.get(v).__webglMultisampledFramebuffer:Array.isArray(St)?U=St[k]:U=St,j.copy(v.viewport),Mt.copy(v.scissor),Dt=v.scissorTest}else j.copy(Rt).multiplyScalar(mt).floor(),Mt.copy(Zt).multiplyScalar(mt).floor(),Dt=Kt;if(k!==0&&(U=H),ut.bindFramebuffer(L.FRAMEBUFFER,U)&&ut.drawBuffers(v,U),ut.viewport(j),ut.scissor(Mt),ut.setScissorTest(Dt),z){let lt=Et.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,k)}else if(ht){let lt=I;for(let gt=0;gt<v.textures.length;gt++){let St=Et.get(v.textures[gt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+gt,St.__webglTexture,k,lt)}}else if(v!==null&&k!==0){let lt=Et.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,k)}X=-1};function Ml(v){let I=Et.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ie.textureFormatReadable(v.format),I.__typeReadable=ie.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,k,U,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt){ut.bindFramebuffer(L.FRAMEBUFFER,gt);try{let St=v.textures[lt],Nt=St.format,Vt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=Ml(St);if(vt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-U&&k>=0&&k<=v.height-z&&L.readPixels(I,k,U,z,it.convert(Nt),it.convert(Vt),ht)}finally{let St=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(v,I,k,U,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt)if(I>=0&&I<=v.width-U&&k>=0&&k<=v.height-z){ut.bindFramebuffer(L.FRAMEBUFFER,gt);let St=v.textures[lt],Nt=St.format,Vt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=Ml(St);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(I,k,U,z,it.convert(Nt),it.convert(Vt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ce=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,ce);let te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Lc(L,te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ht),L.deleteSync(te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,k=0){let U=Math.pow(2,-k),z=Math.floor(v.image.width*U),ht=Math.floor(v.image.height*U),_t=I!==null?I.x:0,lt=I!==null?I.y:0;Pt.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,_t,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(v,I,k=null,U=null,z=0,ht=0){let _t,lt,gt,St,Nt,Vt,vt,Ht,ce,te=v.isCompressedTexture?v.mipmaps[ht]:v.image;if(k!==null)_t=k.max.x-k.min.x,lt=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,St=k.min.x,Nt=k.min.y,Vt=k.isBox3?k.min.z:0;else{let Xt=Math.pow(2,-z);_t=Math.floor(te.width*Xt),lt=Math.floor(te.height*Xt),v.isDataArrayTexture?gt=te.depth:v.isData3DTexture?gt=Math.floor(te.depth*Xt):gt=1,St=0,Nt=0,Vt=0}U!==null?(vt=U.x,Ht=U.y,ce=U.z):(vt=0,Ht=0,ce=0);let Qt=it.convert(I.format),Te=it.convert(I.type),yt;I.isData3DTexture?(Pt.setTexture3D(I,0),yt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pt.setTexture2DArray(I,0),yt=L.TEXTURE_2D_ARRAY):(Pt.setTexture2D(I,0),yt=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Ie=ut.getParameter(L.UNPACK_ROW_LENGTH),qt=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=ut.getParameter(L.UNPACK_SKIP_PIXELS),Ae=ut.getParameter(L.UNPACK_SKIP_ROWS),Hs=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,te.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,te.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,St),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);let Dn=v.isDataArrayTexture||v.isData3DTexture,Jn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Xt=Et.get(v),Se=Et.get(I),Je=Et.get(Xt.__renderTarget),ae=Et.get(Se.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let xe=0;xe<gt;xe++)Dn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(v).__webglTexture,z,Vt+xe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(I).__webglTexture,ht,ce+xe)),L.blitFramebuffer(St,Nt,St+_t,Nt+lt,vt,Ht,vt+_t,Ht+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Et.has(v)){let Xt=Et.get(v),Se=Et.get(I);ut.bindFramebuffer(L.READ_FRAMEBUFFER,C),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let Je=0;Je<gt;Je++)Dn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,z,Vt+Je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xt.__webglTexture,z),Jn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,ht,ce+Je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,ht),z!==0?L.blitFramebuffer(St,Nt,St+_t,Nt+lt,vt,Ht,vt+_t,Ht+lt,L.COLOR_BUFFER_BIT,L.NEAREST):Jn?L.copyTexSubImage3D(yt,ht,vt,Ht,ce+Je,St,Nt,_t,lt):L.copyTexSubImage2D(yt,ht,vt,Ht,St,Nt,_t,lt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(yt,ht,vt,Ht,ce,_t,lt,gt,Qt,Te,te.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,ht,vt,Ht,ce,_t,lt,gt,Qt,te.data):L.texSubImage3D(yt,ht,vt,Ht,ce,_t,lt,gt,Qt,Te,te):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ht,vt,Ht,_t,lt,Qt,Te,te.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ht,vt,Ht,te.width,te.height,Qt,te.data):L.texSubImage2D(L.TEXTURE_2D,ht,vt,Ht,_t,lt,Qt,Te,te);ut.pixelStorei(L.UNPACK_ROW_LENGTH,Ie),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qt),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Ae),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Hs),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(yt),ut.unbindTexture()},this.initRenderTarget=function(v){Et.get(v).__webglFramebuffer===void 0&&Pt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pt.setTextureCube(v,0):v.isData3DTexture?Pt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pt.setTexture2DArray(v,0):Pt.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){q=0,G=0,et=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var za=class extends ei{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Gn;t.deleteAttribute("uv");let e=new Rn({side:be}),n=new Rn,s=new As(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new cs(t,n,6),o=new fe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new oe(t,Gi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new oe(t,Gi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new oe(t,Gi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new oe(t,Gi(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let u=new oe(t,Gi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new oe(t,Gi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Gi(i){return new ys({color:0,emissive:16777215,emissiveIntensity:i})}return Rh(dg);})();
/*! For license information please see three-pote.js.LEGAL.txt */

window.SO_TALLOW_JAR_TEXTURE = "data:image/webp;base64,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";
