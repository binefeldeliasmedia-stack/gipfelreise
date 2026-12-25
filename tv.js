var Au=0,vc=1,Eu=2;var Qi=1,Ru=2,Ws=3,Di=0,zt=1,xn=2,es=0,Xs=1,ts=2,yc=3,Mc=4,Cu=5;var ns=100,Iu=101,Pu=102,Du=103,Nu=104,Uu=200,Fu=201,Bu=202,Ou=203,bc=204,Sc=205,ku=206,zu=207,Gu=208,Vu=209,Hu=210,Wu=211,Xu=212,Zu=213,qu=214,za=0,Ga=1,Va=2,Rs=3,Ha=4,Wa=5,Xa=6,Za=7,yo=0,Yu=1,Ku=2,Yn=0,wc=1,Tc=2,Ac=3,Br=4,Ec=5,Rc=6,Cc=7;var Ic=300,di=301,Ni=302,Or=303,kr=304,qa=1e3,Gn=1001,Ya=1002,St=1003,Mo=1004;var Pc=1005;var jt=1006,Ju=1007;var is=1008;var sn=1009,Dc=1010,Nc=1011,Zs=1012,bo=1013,Dn=1014,en=1015,Nn=1016,So=1017,wo=1018,ss=1020,Uc=35902,Fc=35899,Bc=1021,Oc=1022,Un=1023,Wn=1026,Kn=1027,To=1028,Ao=1029,Ui=1030,Eo=1031;var Ro=1033,zr=33776,Gr=33777,Vr=33778,Hr=33779,Co=35840,Io=35841,Po=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Bo=37488,Oo=37489,Wr=37490,ko=37491,zo=37808,Go=37809,Vo=37810,Ho=37811,Wo=37812,Xo=37813,Zo=37814,qo=37815,Yo=37816,Ko=37817,Jo=37818,$o=37819,jo=37820,Qo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,Xr=36285,rl=36286;var dr=2300,Ka=2301,Oa=2302,dc=2303,fc=2400,pc=2401,Lc=2402;var $u=3200;var al=0,ju=1,fi="",Ot="srgb",fr="srgb-linear",pr="linear",ht="srgb";var ka=7680;var Qu=519,e0=512,t0=513,n0=514,kc=515,i0=516,s0=517,zc=518,Gc=519,Vc=35044;var Hc="300 es",gn=2e3,Cs=2001;function H1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var W1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W1.Float16Array=Float16Array);function X1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function r0(){let s=Lr("canvas");return s.style.display="block",s}var Wh={},Is=null;function mr(...s){let e="THREE."+s.shift();Is?Is("log",e,...s):console.log(e,...s)}function a0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ve(...s){s=a0(s);let e="THREE."+s.shift();if(Is)Is("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ge(...s){s=a0(s);let e="THREE."+s.shift();if(Is)Is("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Vn(...s){let e=s.join(" ");e in Wh||(Wh[e]=!0,Ve(...s))}function o0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var l0={[za]:za,[Va]:Xa,[Ha]:Ha,[Rs]:Wa,[Ga]:Ga,[Xa]:Va,[Za]:Za,[Wa]:Rs},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,Ja=180/Math.PI;function rs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function Z1(s,e){return(s%e+e)%e}function Ol(s,e,t){return(1-t)*s+t*e}function ol(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ll(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function h0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Kc=class Kc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kc.prototype.isVector2=!0;var Be=Kc,cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],L=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==L){let m=l*d+c*f+h*L+u*x;m<0&&(d=-d,f=-f,L=-L,x=-x,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+d*o,c=c*g+f*o,h=h*g+L*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+L*o,u=u*g+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],L=r[a+3];return e[t]=o*L+h*u+l*f-c*d,e[t+1]=l*L+h*d+c*u-o*f,e[t+2]=c*L+h*f+o*d-l*u,e[t+3]=h*L-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),L=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*L,this._y=c*f*u-d*h*L,this._z=c*h*L+d*f*u,this._w=c*h*u-d*f*L;break;case"YXZ":this._x=d*h*u+c*f*L,this._y=c*f*u-d*h*L,this._z=c*h*L-d*f*u,this._w=c*h*u+d*f*L;break;case"ZXY":this._x=d*h*u-c*f*L,this._y=c*f*u+d*h*L,this._z=c*h*L+d*f*u,this._w=c*h*u-d*f*L;break;case"ZYX":this._x=d*h*u-c*f*L,this._y=c*f*u+d*h*L,this._z=c*h*L-d*f*u,this._w=c*h*u+d*f*L;break;case"YZX":this._x=d*h*u+c*f*L,this._y=c*f*u+d*h*L,this._z=c*h*L-d*f*u,this._w=c*h*u-d*f*L;break;case"XZY":this._x=d*h*u-c*f*L,this._y=c*f*u-d*h*L,this._z=c*h*L+d*f*u,this._w=c*h*u+d*f*L;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jc=class Jc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;var F=Jc,kl=new F,Xh=new cn,$c=class $c{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],L=n[8],x=i[0],m=i[3],g=i[6],S=i[1],T=i[4],A=i[7],R=i[2],M=i[5],p=i[8];return r[0]=a*x+o*S+l*R,r[3]=a*m+o*T+l*M,r[6]=a*g+o*A+l*p,r[1]=c*x+h*S+u*R,r[4]=c*m+h*T+u*M,r[7]=c*g+h*A+u*p,r[2]=d*x+f*S+L*R,r[5]=d*m+f*T+L*M,r[8]=d*g+f*A+L*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,L=t*u+n*d+i*f;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/L;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$c.prototype.isMatrix3=!0;var Ze=$c,zl=new Ze,Zh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q1(){let s={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Zh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Zh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var st=q1();function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hs,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=Lr("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y1=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gl(i[a].image)):r.push(Gl(i[a]))}else r=Gl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$a.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var K1=0,Vl=new F,Qt=class s extends Xn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=jt,a=is,o=Un,l=sn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=rs(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qa:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qa:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Ic;Qt.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],L=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(L-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(L+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,A=(f+1)/2,R=(g+1)/2,M=(h+d)/4,p=(u+x)/4,_=(L+m)/4;return T>A&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=M/n,r=p/n):A>R?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=M/i,r=_/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=p/r,i=_/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-L)*(m-L)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-L)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var Lt=jc,ja=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vo=class vo{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,L,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,L,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,L,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=L,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,L=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+L*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=L+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,L=c*h,x=c*u;t[0]=d+x*o,t[4]=L*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-L,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,L=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=L+f*o,t[1]=f+L*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,L=o*h,x=o*u;t[0]=l*h,t[4]=L*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-L,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,L=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=L*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+L,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,L=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-L,t[2]=L*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J1,e,$1)}lookAt(e,t,n){let i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),Mi.crossVectors(n,on),Mi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Mi.crossVectors(n,on)),Mi.normalize(),ra.crossVectors(on,Mi),i[0]=Mi.x,i[4]=ra.x,i[8]=on.x,i[1]=Mi.y,i[5]=ra.y,i[9]=on.y,i[2]=Mi.z,i[6]=ra.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],L=n[2],x=n[6],m=n[10],g=n[14],S=n[3],T=n[7],A=n[11],R=n[15],M=i[0],p=i[4],_=i[8],w=i[12],b=i[1],C=i[5],D=i[9],I=i[13],O=i[2],z=i[6],W=i[10],B=i[14],Y=i[3],X=i[7],ne=i[11],ge=i[15];return r[0]=a*M+o*b+l*O+c*Y,r[4]=a*p+o*C+l*z+c*X,r[8]=a*_+o*D+l*W+c*ne,r[12]=a*w+o*I+l*B+c*ge,r[1]=h*M+u*b+d*O+f*Y,r[5]=h*p+u*C+d*z+f*X,r[9]=h*_+u*D+d*W+f*ne,r[13]=h*w+u*I+d*B+f*ge,r[2]=L*M+x*b+m*O+g*Y,r[6]=L*p+x*C+m*z+g*X,r[10]=L*_+x*D+m*W+g*ne,r[14]=L*w+x*I+m*B+g*ge,r[3]=S*M+T*b+A*O+R*Y,r[7]=S*p+T*C+A*z+R*X,r[11]=S*_+T*D+A*W+R*ne,r[15]=S*w+T*I+A*B+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],L=e[3],x=e[7],m=e[11],g=e[15],S=l*f-c*d,T=o*f-c*u,A=o*d-l*u,R=a*f-c*h,M=a*d-l*h,p=a*u-o*h;return t*(x*S-m*T+g*A)-n*(L*S-m*R+g*M)+i*(L*T-x*R+g*p)-r*(L*A-x*M+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],L=e[12],x=e[13],m=e[14],g=e[15],S=t*o-n*a,T=t*l-i*a,A=t*c-r*a,R=n*l-i*o,M=n*c-r*o,p=i*c-r*l,_=h*x-u*L,w=h*m-d*L,b=h*g-f*L,C=u*m-d*x,D=u*g-f*x,I=d*g-f*m,O=S*I-T*D+A*C+R*b-M*w+p*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*I-l*D+c*C)*z,e[1]=(i*D-n*I-r*C)*z,e[2]=(x*p-m*M+g*R)*z,e[3]=(d*M-u*p-f*R)*z,e[4]=(l*b-a*I-c*w)*z,e[5]=(t*I-i*b+r*w)*z,e[6]=(m*A-L*p-g*T)*z,e[7]=(h*p-d*A+f*T)*z,e[8]=(a*D-o*b+c*_)*z,e[9]=(n*b-t*D-r*_)*z,e[10]=(L*M-x*A+g*S)*z,e[11]=(u*A-h*M-f*S)*z,e[12]=(o*w-a*C-l*_)*z,e[13]=(t*C-n*w+i*_)*z,e[14]=(x*T-L*R-m*S)*z,e[15]=(h*R-u*T+d*S)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,L=r*u,x=a*h,m=a*u,g=o*u,S=l*c,T=l*h,A=l*u,R=n.x,M=n.y,p=n.z;return i[0]=(1-(x+g))*R,i[1]=(f+A)*R,i[2]=(L-T)*R,i[3]=0,i[4]=(f-A)*M,i[5]=(1-(d+g))*M,i[6]=(m+S)*M,i[7]=0,i[8]=(L+T)*p,i[9]=(m-S)*p,i[10]=(1-(d+x))*p,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=us.set(i[0],i[1],i[2]).length(),o=us.set(i[4],i[5],i[6]).length(),l=us.set(i[8],i[9],i[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,h=1/o,u=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=gn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),L,x;if(l)L=r/(a-r),x=a*r/(a-r);else if(o===gn)L=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)L=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=L,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=gn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),L,x;if(l)L=1/(a-r),x=a/(a-r);else if(o===gn)L=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)L=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=L,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vo.prototype.isMatrix4=!0;var rt=vo,us=new F,An=new rt,J1=new F(0,0,0),$1=new F(1,1,1),Mi=new F,ra=new F,on=new F,Yh=new rt,Kh=new cn,_n=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j1=0,Jh=new F,ds=new cn,ii=new rt,aa=new F,nr=new F,Q1=new F,ed=new cn,$h=new F(1,0,0),jh=new F(0,1,0),Qh=new F(0,0,1),eu={type:"added"},td={type:"removed"},fs={type:"childadded",child:null},Hl={type:"childremoved",child:null},Wl=!0,Xl=!0,kt=class s extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new _n,n=new cn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ze}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(nr,aa,this.up):ii.lookAt(aa,nr,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(ii),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),fs.child=e,this.dispatchEvent(fs),fs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),L=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),L.length>0&&(n.nodes=L)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=e}};kt.DEFAULT_UP=new F(0,1,0);var Hn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nd={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,L=.005;c.inputState.pinching&&d>f+L?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-L&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Zl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Z1(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zl(a,r,e+1/3),this.g=Zl(a,r,e),this.b=Zl(a,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=u0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return st.workingToColorSpace(Zt.copy(this),e),Math.round(et(Zt.r*255,0,255))*65536+Math.round(et(Zt.g*255,0,255))*256+Math.round(et(Zt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,r=Zt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Ot){st.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Xi),En.s===0&&(En.h=Xi.h),Xi.s===0&&(Xi.h=En.h);let n=Ol(En.h,Xi.h,t),i=Ol(En.s,Xi.s,t),r=Ol(En.l,Xi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ue;Ue.NAMES=u0;var xr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new F,si=new F,ql=new F,ri=new F,ps=new F,Ls=new F,tu=new F,Yl=new F,Kl=new F,Jl=new F,$l=new Lt,jl=new Lt,Ql=new Lt,Ns=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Rn.subVectors(i,t),si.subVectors(n,t),ql.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(si),l=Rn.dot(ql),c=si.dot(si),h=si.dot(ql),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,L=(a*h-o*l)*d;return r.set(1-f-L,L,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return $l.setScalar(0),jl.setScalar(0),Ql.setScalar(0),$l.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),si.subVectors(e,t),Rn.cross(si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Rn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ps.subVectors(i,n),Ls.subVectors(r,n),Yl.subVectors(e,n);let l=ps.dot(Yl),c=Ls.dot(Yl);if(l<=0&&c<=0)return t.copy(n);Kl.subVectors(e,i);let h=ps.dot(Kl),u=Ls.dot(Kl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ps,a);Jl.subVectors(e,r);let f=ps.dot(Jl),L=Ls.dot(Jl);if(L>=0&&f<=L)return t.copy(r);let x=f*c-l*L;if(x<=0&&c>=0&&L<=0)return o=c/(c-L),t.copy(n).addScaledVector(Ls,o);let m=h*L-f*u;if(m<=0&&u-h>=0&&f-L>=0)return tu.subVectors(r,i),o=(u-h)/(u-h+(f-L)),t.copy(i).addScaledVector(tu,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),la.subVectors(this.max,ir),ms.subVectors(e.a,ir),gs.subVectors(e.b,ir),_s.subVectors(e.c,ir),!ec(id,ms,gs,_s,la)))return!1;bi.subVectors(gs,ms),Si.subVectors(_s,gs),Zi.subVectors(ms,_s);let t=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Zi.z,Zi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Zi.z,0,-Zi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Zi.y,Zi.x,0];return ec(t,ms,gs,_s,la)?(ca.crossVectors(bi,Si),t=[ca.x,ca.y,ca.z],ec(t,ms,gs,_s,la)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new F,new F,new F,new F,new F,new F,new F,new F],Cn=new F,oa=new Zn,ms=new F,gs=new F,_s=new F,bi=new F,Si=new F,Zi=new F,ir=new F,la=new F,ca=new F,qi=new F,id=[1,0,0,0,1,0,0,0,1];function ec(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qi.fromArray(s,r);let o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pt=new F,ha=new Be,sd=0,At=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):c0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.array)}};var Us=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},rd=new Zn,sr=new F,tc=new F,qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(tc)),this.expandByPoint(sr.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ad=0,mn=new rt,nc=new kt,xs=new F,ln=new Zn,rr=new Zn,kn=new F,ua=new F,da=new F,mt=class s extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H1(e)?Fs:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,ln.min),da.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(ln.min,rr.min),da.addVectors(ln.max,rr.max),ln.expandByPoint(ua),ln.expandByPoint(da)):(ln.expandByPoint(rr.min),ln.expandByPoint(rr.max))}ln.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)kn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),kn.add(xs)),i=Math.max(i,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new F,l[w]=new F;let h=new F,u=new F,d=new F,f=new Be,L=new Be,x=new Be,m=new F,g=new F;function S(w,b,C){c[w]=c[b]=c[C]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,w),L.fromBufferAttribute(r,b),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),L.sub(f),x.sub(f);let D=1/(L.x*x.y-x.x*L.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-L.y).multiplyScalar(D),g.copy(d).multiplyScalar(L.x).addScaledVector(u,-x.x).multiplyScalar(D),o[w].add(m),o[b].add(m),o[C].add(m),l[w].add(g),l[b].add(g),l[C].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,b=T.length;w<b;++w){let C=T[w],D=C.start,I=C.count;for(let O=D,z=Math.min(e.count,D+I);O<z;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new F,R=new F,M=new F,p=new F;function _(w){M.fromBufferAttribute(i,w),p.copy(M);let b=o[w];A.copy(b),A.sub(M.multiplyScalar(M.dot(b))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),R.crossVectors(p,b);let D=R.dot(l[w])<0?-1:1;a.setXYZW(w,A.x,A.y,A.z,D)}for(let w=0,b=n.count;w<b;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let L=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,L),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,L),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(L,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,L=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[L++]=c[f++]}return new At(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=rs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Jt=new F,Bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):c0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.data.array)}},ic=new F,od=new F,ld=new Ze,In=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ic.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ic),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ld.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cd=0,Pn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Xs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vs,ar=new F,ys=new F,Ms=new F,bs=new Be,or=new Be,d0=new rt,fa=new F,lr=new F,pa=new F,iu=new Be,sc=new Be,su=new Be,Ti=class extends kt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yr(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Bs(n,3,0,!1)),vs.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=vs,this.material=e,this.center=new Be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),d0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;La(fa.set(-.5,-.5,0),Ms,a,ys,i,r),La(lr.set(.5,-.5,0),Ms,a,ys,i,r),La(pa.set(.5,.5,0),Ms,a,ys,i,r),iu.set(0,0),sc.set(1,0),su.set(1,1);let o=e.ray.intersectTriangle(fa,lr,pa,!1,ar);if(o===null&&(La(lr.set(-.5,.5,0),Ms,a,ys,i,r),sc.set(0,1),o=e.ray.intersectTriangle(fa,pa,lr,!1,ar),o===null))return;let l=e.ray.origin.distanceTo(ar);l<e.near||l>e.far||t.push({distance:l,point:ar.clone(),uv:Ns.getInterpolation(ar,fa,lr,pa,iu,sc,su,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function La(s,e,t,n,i,r){bs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(or.x=r*bs.x-i*bs.y,or.y=i*bs.x+r*bs.y):or.copy(bs),s.copy(e),s.x+=or.x,s.y+=or.y,s.applyMatrix4(d0)}var oi=new F,rc=new F,ma=new F,ga=new F,Os=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-a*a),u,d,f,L;if(h>0)if(u=a*l-o,d=a*o-l,L=r*h,u>=0)if(d>=-L)if(d<=L){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-L?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=L?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rc).addScaledVector(ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,L=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,T=n.z-a.z,A=Math.abs(l),R=Math.abs(c),M=Math.abs(h),p,_,w,b,C,D,I,O,z,W,B,Y;if(A>=R&&A>=M?(w=l,D=u,z=L,Y=g,l>=0?(p=c,_=h,b=d,C=f,I=x,O=m,W=S,B=T):(p=h,_=c,b=f,C=d,I=m,O=x,W=T,B=S)):R>=M?(w=c,D=d,z=x,Y=S,c>=0?(p=h,_=l,b=f,C=u,I=m,O=L,W=T,B=g):(p=l,_=h,b=u,C=f,I=L,O=m,W=g,B=T)):(w=h,D=f,z=m,Y=T,h>=0?(p=l,_=c,b=u,C=d,I=L,O=x,W=g,B=S):(p=c,_=l,b=d,C=u,I=x,O=L,W=S,B=g)),w===0)return null;let X=p/w,ne=_/w,ge=1/w,we=b-X*D,ze=C-ne*D,J=I-X*z,fe=O-ne*z,Ae=W-X*Y,Fe=B-ne*Y,_e=Ae*fe-Fe*J,qe=we*Fe-ze*Ae,xt=J*ze-fe*we;if(i){if(_e<0||qe<0||xt<0)return null}else if((_e<0||qe<0||xt<0)&&(_e>0||qe>0||xt>0))return null;let ke=_e+qe+xt;if(ke===0)return null;let at=ge*(_e*D+qe*z+xt*Y);return(ke>0?at<0:at>0)?null:this.at(at/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ru=new rt,Yi=new Os,_a=new qn,au=new F,xa=new F,va=new F,ya=new F,ou=new F,lu=new F,cu=new F,Ma=new Be,ba=new Be,Sa=new Be,ac=new Lt,wa=new Lt,hu=new F,Ta=new F,bt=class extends kt{constructor(e=new mt,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ac.fromBufferAttribute(a[c],t),o?wa.addScaledVector(ac,u):wa.addScaledVector(ac.sub(n),u))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(_a.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(_a,au)===null||Yi.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ru.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let L=0,x=d.length;L<x;L++){let m=d[L],g=a[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let A=S,R=T;A<R;A+=3){let M=o.getX(A),p=o.getX(A+1),_=o.getX(A+2);i=Aa(this,g,e,n,c,h,u,M,p,_),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let L=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=L,g=x;m<g;m+=3){let S=o.getX(m),T=o.getX(m+1),A=o.getX(m+2);i=Aa(this,a,e,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let L=0,x=d.length;L<x;L++){let m=d[L],g=a[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=S,R=T;A<R;A+=3){let M=A,p=A+1,_=A+2;i=Aa(this,g,e,n,c,h,u,M,p,_),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let L=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=L,g=x;m<g;m+=3){let S=m,T=m+1,A=m+2;i=Aa(this,a,e,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function hd(s,e,t,n,i,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Di,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:s}}function Aa(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,xa),s.getVertexAttribute("position",l,va),s.getVertexAttribute("position",c,ya);let h=hd(s,e,t,n,xa,va,ya,hu);if(h){let u=new F;Ns.getBarycoord(hu,xa,va,ya,u),i&&(s.getVertexAttribute("uv",o,Ma),s.getVertexAttribute("uv",l,ba),s.getVertexAttribute("uv",c,Sa),h.uv=new Be().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),r&&(s.getVertexAttribute("uv1",o,Ma),s.getVertexAttribute("uv1",l,ba),s.getVertexAttribute("uv1",c,Sa),h.uv1=new Be().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),a&&(s.getVertexAttribute("normal",o,ou),s.getVertexAttribute("normal",l,lu),s.getVertexAttribute("normal",c,cu),h.normal=new F().addScaledVector(ou,u.x).addScaledVector(lu,u.y).addScaledVector(cu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ns.getNormal(xa,va,ya,d.normal),h.face=d,h.barycoord=u}return h}var Mr=class extends Qt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=St,h=St,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new rt,uu=new rt,Ea=[],du=new Zn,ud=new rt,cr=new bt,hr=new qn,zs=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ud)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),du.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),hr.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),uu.multiplyMatrices(n,Ss),cr.matrixWorld=uu,cr.raycast(e,Ea);for(let a=0,o=Ea.length;a<o;a++){let l=Ea[a];l.instanceId=r,l.object=this,t.push(l)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,To,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new qn,dd=new Be(.5,.5),Ra=new F,Ei=class{constructor(e=new In,t=new In,n=new In,i=new In,r=new In,a=new In){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],L=r[8],x=r[9],m=r[10],g=r[11],S=r[12],T=r[13],A=r[14],R=r[15];if(i[0].setComponents(c-a,f-h,g-L,R-S).normalize(),i[1].setComponents(c+a,f+h,g+L,R+S).normalize(),i[2].setComponents(c+o,f+u,g+x,R+T).normalize(),i[3].setComponents(c-o,f-u,g-x,R-T).normalize(),n)i[4].setComponents(l,d,m,A).normalize(),i[5].setComponents(c-l,f-d,g-m,R-A).normalize();else if(i[4].setComponents(c-l,f-d,g-m,R-A).normalize(),t===gn)i[5].setComponents(c+l,f+d,g+m,R+A).normalize();else if(t===Cs)i[5].setComponents(l,d,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=dd.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new rt,eo=class s{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ei),n[i].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ei),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Gs=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},to=new F,no=new F,pu=new rt,ur=new Os,Ca=new qn,oc=new F,Lu=new F,br=class extends kt{constructor(e=new mt,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)to.fromBufferAttribute(t,i-1),no.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=to.distanceTo(no);e.setAttribute("lineDistance",new nt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;pu.copy(i).invert(),ur.copy(e.ray).applyMatrix4(pu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),L=Math.min(h.count,a.start+a.count);for(let x=f,m=L-1;x<m;x+=c){let g=h.getX(x),S=h.getX(x+1),T=Ia(this,e,ur,l,g,S,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(L-1),m=h.getX(f),g=Ia(this,e,ur,l,x,m,L-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),L=Math.min(d.count,a.start+a.count);for(let x=f,m=L-1;x<m;x+=c){let g=Ia(this,e,ur,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ia(this,e,ur,l,L-1,f,L-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ia(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(to.fromBufferAttribute(o,i),no.fromBufferAttribute(o,r),t.distanceSqToSegment(to,no,oc,Lu)>n)return;oc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:Lu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Ji=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new rt,mc=new Os,Pa=new qn,Da=new F,$i=class extends kt{constructor(e=new mt,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;mu.copy(i).invert(),mc.copy(e.ray).applyMatrix4(mu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let L=d,x=f;L<x;L++){let m=c.getX(L);Da.fromBufferAttribute(u,m),gu(Da,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let L=d,x=f;L<x;L++)Da.fromBufferAttribute(u,L),gu(Da,L,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gu(s,e,t,n,i,r,a){let o=mc.distanceSqToPoint(s);if(o<t){let l=new F;mc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sr=class extends Qt{constructor(e=[],t=di,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends Qt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends Qt{constructor(e,t,n=Dn,i,r,a,o=St,l=St,c,h=Wn,u=1){if(h!==Wn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends hi{constructor(e,t=Dn,n=di,i,r,a=St,o=St,l,c=Wn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;L("z","y","x",-1,-1,n,t,e,a,r,0),L("z","y","x",1,-1,n,t,-e,a,r,1),L("x","z","y",1,1,e,n,t,i,a,2),L("x","z","y",1,-1,e,n,-t,i,a,3),L("x","y","z",1,-1,e,t,n,i,r,4),L("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function L(x,m,g,S,T,A,R,M,p,_,w){let b=A/p,C=R/_,D=A/2,I=R/2,O=M/2,z=p+1,W=_+1,B=0,Y=0,X=new F;for(let ne=0;ne<W;ne++){let ge=ne*C-I;for(let we=0;we<z;we++){let ze=we*b-D;X[x]=ze*S,X[m]=ge*T,X[g]=O,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(we/p),u.push(1-ne/_),B+=1}}for(let ne=0;ne<_;ne++)for(let ge=0;ge<p;ge++){let we=d+ge+z*ne,ze=d+ge+z*(ne+1),J=d+(ge+1)+z*(ne+1),fe=d+(ge+1)+z*ne;l.push(we,ze,fe),l.push(ze,J,fe),Y+=6}o.addGroup(f,Y,w),f+=Y,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],L=0,x=[],m=n/2,g=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function S(){let A=new F,R=new F,M=0,p=(t-e)/n;for(let _=0;_<=r;_++){let w=[],b=_/r,C=b*(t-e)+e;for(let D=0;D<=i;D++){let I=D/i,O=I*l+o,z=Math.sin(O),W=Math.cos(O);R.x=C*z,R.y=-b*n+m,R.z=C*W,u.push(R.x,R.y,R.z),A.set(z,p,W).normalize(),d.push(A.x,A.y,A.z),f.push(I,1-b),w.push(L++)}x.push(w)}for(let _=0;_<i;_++)for(let w=0;w<r;w++){let b=x[w][_],C=x[w+1][_],D=x[w+1][_+1],I=x[w][_+1];(e>0||w!==0)&&(h.push(b,C,I),M+=3),(t>0||w!==r-1)&&(h.push(C,D,I),M+=3)}c.addGroup(g,M,0),g+=M}function T(A){let R=L,M=new Be,p=new F,_=0,w=A===!0?e:t,b=A===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),L++;let C=L;for(let D=0;D<=i;D++){let O=D/i*l+o,z=Math.cos(O),W=Math.sin(O);p.x=w*W,p.y=m*b,p.z=w*z,u.push(p.x,p.y,p.z),d.push(0,b,0),M.x=z*.5+.5,M.y=W*.5*b+.5,f.push(M.x,M.y),L++}for(let D=0;D<i;D++){let I=R+D,O=C+D;A===!0?h.push(O,O+1,I):h.push(O+1,O,I),_+=3}c.addGroup(g,_,A===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class s extends un{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new rt;for(let f=0;f<=e;f++){let L=f/e;i[f]=this.getTangentAt(L,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let L=Math.acos(et(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,L))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let L=1;L<=e;L++)r[L].applyMatrix4(l.makeRotationAxis(i[L],f*L)),a[L].crossVectors(i[L],r[L])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Wc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var _u=new F,xu=new F,lc=new Wc,cc=new Wc,hc=new Wc,Er=class extends io{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xu.subVectors(i[0],i[1]).add(i[0]),c=xu);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_u.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,L=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),L<1e-4&&(L=x),m<1e-4&&(m=x),lc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,L,x,m),cc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,L,x,m),hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,L,x,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),cc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lc.calc(l),cc.calc(l),hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Vs=class s extends mt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=et(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new Be,f=new F,L=new F,x=new F,m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-m,f.z=g*0,L.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(L)}for(let S=0;S<=t;S++){let T=n+S*h*i,A=Math.sin(T),R=Math.cos(T);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*A,u.y=e[M].y,u.z=e[M].x*R,a.push(u.x,u.y,u.z),d.x=S/t,d.y=M/(e.length-1),o.push(d.x,d.y);let p=l[3*M+0]*A,_=l[3*M+1],w=l[3*M+0]*R;c.push(p,_,w)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let A=T+S*e.length,R=A,M=A+e.length,p=A+e.length+1,_=A+1;r.push(R,M,_),r.push(p,_,M)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Rr=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],L=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let T=0;T<c;T++){let A=T*u-r;L.push(A,-S,0),x.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,A=S+c*(g+1),R=S+1+c*(g+1),M=S+1+c*g;f.push(T,A,M),f.push(A,R,M)}this.setIndex(f),this.setAttribute("position",new nt(L,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ji=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],L=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],T=g/n,A=a+T*o,R=e*Math.cos(A),M=Math.sqrt(e*e-R*R),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let w=_/t,b=i+w*r;u.x=-M*Math.cos(b),u.y=R,u.z=M*Math.sin(b),L.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+p,1-T),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let T=h[g][S+1],A=h[g][S],R=h[g+1][S],M=h[g+1][S+1];(g!==0||a>0)&&f.push(T,A,M),(g!==n-1||l<Math.PI)&&f.push(A,R,M)}this.setIndex(f),this.setAttribute("position",new nt(L,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new F,f=new F,L=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let S=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),L.subVectors(f,d).normalize(),h.push(L.x,L.y,L.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,S=(i+1)*(x-1)+m-1,T=(i+1)*(x-1)+m,A=(i+1)*x+m;l.push(g,S,A),l.push(S,T,A)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function as(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(vu(i))i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(vu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function qt(s){let e={};for(let t=0;t<s.length;t++){let n=as(s[t]);for(let i in n)e[i]=n[i]}return e}function vu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var f0={clone:as,merge:qt},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fn=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-n;break;case Lc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case Lc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,L=(n-t)/(i-t),x=L*L,m=x*L,g=-d*m+2*d*x-d*L,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*L+1,T=(-1-f)*m+(1.5+f)*x+.5*L,A=f*m-f*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+S*a[c+R]+T*a[l+R]+A*a[u+R];return r}},lo=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},co=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends Ci{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let L=(n-t)/(i-t),x=1-L;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*L;return r}let d=o*2,f=e-1;for(let L=0;L!==o;++L){let x=a[c+L],m=a[l+L],g=f*d+L*2,S=u[g],T=u[g+1],A=e*d+L*2,R=h[A],M=h[A+1],p=gd(n,t,S,R,i);r[L]=p0(p,x,T,M,m)}return r}};function p0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function md(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function gd(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=p0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=md(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Na(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Na(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Na(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&X1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let L=0;L!==n;++L){let x=t[u+L];if(x!==t[d+L]||x!==t[f+L]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function yu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Mu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ka;var Ii=class extends pn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=dr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};uo.prototype.ValueTypeName="color";var fo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};fo.prototype.ValueTypeName="number";var po=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ir=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends pn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=dr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};Lo.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],L=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return L}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},L0=new mo,go=class{constructor(e){this.manager=e!==void 0?e:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uc=new rt,bu=new F,Su=new F,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(bu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ua=new F,Fa=new cn,zn=new F,Nr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Fa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ua,Fa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,zn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},wi=new F,wu=new Be,Tu=new Be,$t=class extends Nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Tu),t.subVectors(Tu,wu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ur=class extends Nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends _o{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=-90,As=1,Hs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $t(Ts,As,e,t);i.layers=this.layers,this.add(i);let r=new $t(Ts,As,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ts,As,e,t);a.layers=this.layers,this.add(a);let o=new $t(Ts,As,e,t);o.layers=this.layers,this.add(o);let l=new $t(Ts,As,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ts,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),L=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=L,n.texture.needsPMREMUpdate=!0}},xo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",_d=new RegExp("["+Zc+"]","g"),qc="[^"+Zc+"]",xd="[^"+Zc.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",qc),yd=/(WCOD+)?/.source.replace("WCOD",xd),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Sd=new RegExp("^"+vd+yd+Md+bd+"$"),wd=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],_c=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(t.objectIndex)||Ba.includes(i)||Ba.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=_c;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);var Qc=class Qc{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Qc.prototype.isMatrix2=!0;var xc=Qc;function Yc(s,e,t,n){let i=Td(n);switch(t){case Bc:return s*e;case To:return s*e/i.components*i.byteLength;case Ao:return s*e/i.components*i.byteLength;case Ui:return s*e*2/i.components*i.byteLength;case Eo:return s*e*2/i.components*i.byteLength;case Oc:return s*e*3/i.components*i.byteLength;case Un:return s*e*4/i.components*i.byteLength;case Ro:return s*e*4/i.components*i.byteLength;case zr:case Gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(s,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(s,8)*Math.max(e,8)/2;case No:case Uo:case Bo:case Oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Wr:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xr:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Td(s){switch(s){case sn:case Dc:return{byteLength:1,components:1};case Zs:case Nc:case Nn:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case Dn:case bo:case en:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function B0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Pd(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let L;if(h instanceof Float32Array)L=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)L=s.HALF_FLOAT;else if(h instanceof Uint16Array)L=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)L=s.SHORT;else if(h instanceof Uint32Array)L=s.UNSIGNED_INT;else if(h instanceof Int32Array)L=s.INT;else if(h instanceof Int8Array)L=s.BYTE;else if(h instanceof Uint8Array)L=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)L=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:L,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let L=1;L<d.length;L++){let x=d[f],m=d[L];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let L=0,x=d.length;L<x;L++){let m=d[L];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wf=`#ifdef USE_ANISOTROPY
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Pf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform float backgroundBlurriness;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Qp=`#define NORMAL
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
}`,eL=`#define NORMAL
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
}`,tL=`#define PHONG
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
}`,nL=`#define PHONG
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
}`,iL=`#define STANDARD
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
}`,sL=`#define STANDARD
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
}`,rL=`#define TOON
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
}`,aL=`#define TOON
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
}`,oL=`uniform float size;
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
}`,lL=`uniform vec3 diffuse;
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
}`,cL=`#include <common>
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
}`,hL=`uniform vec3 color;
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
}`,uL=`uniform float rotation;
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
}`,dL=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Ud,alphamap_pars_fragment:Fd,alphatest_fragment:Bd,alphatest_pars_fragment:Od,aomap_fragment:kd,aomap_pars_fragment:zd,batching_pars_vertex:Gd,batching_vertex:Vd,begin_vertex:Hd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:Zd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:$d,color_fragment:jd,color_pars_fragment:Qd,color_pars_vertex:ef,color_vertex:tf,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:wf,envmap_vertex:Lf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:_f,fog_pars_fragment:xf,gradientmap_pars_fragment:vf,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:bf,lights_pars_begin:Sf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Af,lights_phong_fragment:Ef,lights_phong_pars_fragment:Rf,lights_physical_fragment:Cf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:Of,logdepthbuf_vertex:kf,map_fragment:zf,map_pars_fragment:Gf,map_particle_fragment:Vf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:Zf,morphcolor_vertex:qf,morphnormal_vertex:Yf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Jf,normal_fragment_begin:$f,normal_fragment_maps:jf,normal_pars_fragment:Qf,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:_p,skinbase_vertex:xp,skinning_pars_vertex:vp,skinning_vertex:yp,skinnormal_vertex:Mp,specularmap_fragment:bp,specularmap_pars_fragment:Sp,tonemapping_fragment:wp,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Ep,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Ip,worldpos_vertex:Pp,background_vert:Dp,background_frag:Np,backgroundCube_vert:Up,backgroundCube_frag:Fp,cube_vert:Bp,cube_frag:Op,depth_vert:kp,depth_frag:zp,distance_vert:Gp,distance_frag:Vp,equirect_vert:Hp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:Zp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:Kp,meshlambert_frag:Jp,meshmatcap_vert:$p,meshmatcap_frag:jp,meshnormal_vert:Qp,meshnormal_frag:eL,meshphong_vert:tL,meshphong_frag:nL,meshphysical_vert:iL,meshphysical_frag:sL,meshtoon_vert:rL,meshtoon_frag:aL,points_vert:oL,points_frag:lL,shadow_vert:cL,shadow_frag:hL,sprite_vert:uL,sprite_frag:dL},Yr=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ut(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:es});r.uniforms.tEquirect.value=t;let a=new bt(i,r),o=t.minFilter;return t.minFilter===is&&(t.minFilter=jt),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ul=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new bt(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===di||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dl(s,e,t){return new Yr(s,{minFilter:is,generateMipmaps:e,type:Nn,colorSpace:fr,depthBuffer:t})}function Ys(s,e,t){return new dn({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:zt,blending:es,depthTest:!1,depthWrite:!1})}function m0(s){return Ys(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function g0(s){return Ys(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fL=256,_0=256,pL=512,nh=class{constructor(e){this._cubeMapGenerator=new ul(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ol(6/r),16),fL),o=Math.min(2*a,_0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dl(a,!1,!1),n.texture.minFilter=jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=LL());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===di||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ol(i),_0),pL);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function LL(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},$n={basic:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([Me.points,Me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([Me.common,Me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([Me.sprite,Me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:qt([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:qt([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};$n.physical={uniforms:qt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var cl={r:0,b:0,g:0},mL=new rt,O0=new Ze;O0.set(-1,0,0,0,1,0,0,0,1);function gL(s,e,t,n,i,r){let a=new Ue(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,L=null;function x(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let p=M.mapping;(p===di||p===Ni||p===Or||p===kr)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=e.get(M)}return M}function m(R){let M=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let _=R.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==_){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;L===null&&(L=new nh(s)),p.renderTarget=L.fromTexture(M,_,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(R){let M=!1,p=x(R);p===null?T(a,o):p&&p.isColor&&(T(p,1),M=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(R,M){let p=x(M);p&&p.isCubeTexture?(c===void 0&&(c=new bt(new ut(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:as($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mL.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(O0),c.material.toneMapped=st.getTransfer(p.colorSpace)!==ht,(h!==p||u!==p.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new bt(new Rr(2,2),new dn({name:"BackgroundMaterial",uniforms:as($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(p.colorSpace)!==ht,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,M){R.getRGB(cl,Xc(s)),t.buffers.color.setClear(cl.r,cl.g,cl.b,M,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,L!==null&&(L.dispose(),L=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:g,addToRenderList:S,dispose:A}}function _L(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(C,D,I,O,z){let W=!1,B=u(C,O,I,D);r!==B&&(r=B,c(r.object)),W=f(C,O,I,z),W&&L(C,O,I,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,A(C,D,I,O),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,D,I,O){let z=O.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let B=C.isInstancedMesh===!0?C.id:0,Y=W[B];Y===void 0&&(Y={},W[B]=Y);let X=Y[I.id];X===void 0&&(X={},Y[I.id]=X);let ne=X[z];return ne===void 0&&(ne=d(l()),X[z]=ne),ne}function d(C){let D=[],I=[],O=[];for(let z=0;z<t;z++)D[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:C,attributes:{},index:null}}function f(C,D,I,O){let z=r.attributes,W=D.attributes,B=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let ge=z[X],we=W[X];if(we===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(we=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(we=C.instanceColor)),ge===void 0||ge.attribute!==we||we&&ge.data!==we.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function L(C,D,I,O){let z={},W=D.attributes,B=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let ge=W[X];ge===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor));let we={};we.attribute=ge,ge&&ge.data&&(we.data=ge.data),z[X]=we,B++}r.attributes=z,r.attributesNum=B,r.index=O}function x(){let C=r.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[C]=1,O[C]===0&&(s.enableVertexAttribArray(C),O[C]=1),z[C]!==D&&(s.vertexAttribDivisor(C,D),z[C]=D)}function S(){let C=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==C[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function T(C,D,I,O,z,W,B){B===!0?s.vertexAttribIPointer(C,D,I,z,W):s.vertexAttribPointer(C,D,I,O,z,W)}function A(C,D,I,O){x();let z=O.attributes,W=I.getAttributes(),B=D.defaultAttributeValues;for(let Y in W){let X=W[Y];if(X.location>=0){let ne=z[Y];if(ne===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),ne!==void 0){let ge=ne.normalized,we=ne.itemSize,ze=e.get(ne);if(ze===void 0)continue;let J=ze.buffer,fe=ze.type,Ae=ze.bytesPerElement,Fe=fe===s.INT||fe===s.UNSIGNED_INT||ne.gpuType===bo;if(ne.isInterleavedBufferAttribute){let _e=ne.data,qe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,xt=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke,_e.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ke=0;ke<X.locationSize;ke++)T(X.location+ke,we/X.locationSize,fe,ge,qe*Ae,(xt+we/X.locationSize*ke)*Ae,Fe)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e,ne.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);s.bindBuffer(s.ARRAY_BUFFER,J);for(let _e=0;_e<X.locationSize;_e++)T(X.location+_e,we/X.locationSize,fe,ge,we*Ae,we/X.locationSize*_e*Ae,Fe)}}else if(B!==void 0){let ge=B[Y];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(X.location,ge);break;case 3:s.vertexAttrib3fv(X.location,ge);break;case 4:s.vertexAttrib4fv(X.location,ge);break;default:s.vertexAttrib1fv(X.location,ge)}}}}S()}function R(){w();for(let C in n){let D=n[C];for(let I in D){let O=D[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let I in D){let O=D[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[C.id]}function p(C){for(let D in n){let I=n[D];for(let O in I){let z=I[O];if(z[C.id]===void 0)continue;let W=z[C.id];for(let B in W)h(W[B].object),delete W[B];delete z[C.id]}}}function _(C){for(let D in n){let I=n[D],O=C.isInstancedMesh===!0?C.id:0,z=I[O];if(z!==void 0){for(let W in z){let B=z[W];for(let Y in B)h(B[Y].object),delete B[Y];delete z[W]}delete I[O],Object.keys(I).length===0&&delete n[D]}}}function w(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function xL(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vL(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==Un&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let _=p===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==sn&&p!==en&&!_&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),L=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:L,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:A,maxSamples:R,samples:M}}function yL(s){let e=this,t=null,n=0,i=!1,r=!1,a=new In,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let L=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||L===null||L.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,T=S*4,A=g.clippingState||null;l.value=A,A=h(L,d,T,f);for(let R=0;R!==T;++R)A[R]=t[R];g.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,L){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,L!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,A=f;T!==x;++T,A+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var x0=256,ML=3,bL=20,k0=256,z0=16,SL=3,wL=new F,TL=new Ue,fl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ul(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=wL}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,L=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(TL));let m=new Hs(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=L,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x0,ol(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Ni?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dl(e,!1,!1),n=Math.log2(e)-ML;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AL(),this._integrationMaterial=EL());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/z0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-SL)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(k0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RL());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function AL(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${k0}u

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
	`)}function EL(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:z0}},`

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
	`)}function RL(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bL}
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
	`)}function CL(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Or||f===kr)if(e.has(d)){let L=e.get(d).texture;return o(L,d.mapping)}else{let L=d.image;if(L&&L.height>0){let x=new Yr(L.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,L=f===Or||f===kr,x=f===di||f===Ni;if(L||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new fl(s)),m=L?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return L&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new fl(s)),m=L?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Or?d.mapping=di:f===kr&&(d.mapping=Ni),d}function l(d){let f=0,L=6;for(let x=0;x<L;x++)d[x]!==void 0&&f++;return f===L}function c(d){let f=d.target;f.removeEventListener("dispose",c);let L=e.get(f);L!==void 0&&(e.delete(f),L.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let L=t.get(f);L!==void 0&&(t.delete(f),L.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function IL(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vn("WebGLRenderer: "+n+" extension not supported."),i}}}function PL(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(L=>delete i[L]);function o(L){l(L.target)}function l(L){L.index!==null&&e.remove(L.index);for(let m in L.attributes)e.remove(L.attributes[m]);L.removeEventListener("dispose",o),delete i[L.id],a.unregister(L);let x=r.get(L);x&&(e.remove(x),r.delete(L)),n.releaseStatesOfGeometry(L),L.isInstancedBufferGeometry===!0&&delete L._maxInstanceCount,t.memory.geometries--}function c(L,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(L){let x=L.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(L){let x=L.index,m=L.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,T=m.count>=65535?Fs:Us,A=new T(Math.ceil(S/3)*6,1),R=A.array;if(x!==null){let p=x.array;g=x.version;for(let _=0,w=0;_<S;_+=3){let b=p[_+0],C=p[_+1],D=p[_+2];R[w++]=b,R[w++]=C,R[w++]=C,R[w++]=D,R[w++]=D,R[w++]=b}}else{g=m.version;for(let p=0,_=0;p<S;p+=3){let w=p+0,b=p+1,C=p+2;R[_++]=w,R[_++]=b,R[_++]=b,R[_++]=C,R[_++]=C,R[_++]=w}}A.version=g;let M=r.get(L);M&&e.remove(M),r.set(L,A)}function d(L){let x=r.get(L);if(x){let m=L.index;m!==null&&x.version<m.version&&u(L)}else u(L);return r.get(L)}function f(){for(let L in i){let x=i[L].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function DL(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function NL(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function UL(s,e,t){let n=new WeakMap,i=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,L=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),L===!0&&(T=2),x===!0&&(T=3);let A=o.attributes.position.count*T,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let M=new Float32Array(A*R*4*u),p=new gr(M,A,R,u);p.type=en,p.needsUpdate=!0;let _=T*4;for(let b=0;b<u;b++){let C=m[b],D=g[b],I=S[b],O=A*R*4*b;for(let z=0;z<C.count;z++){let W=z*_;f===!0&&(i.fromBufferAttribute(C,z),M[O+W+0]=i.x,M[O+W+1]=i.y,M[O+W+2]=i.z,M[O+W+3]=0),L===!0&&(i.fromBufferAttribute(D,z),M[O+W+4]=i.x,M[O+W+5]=i.y,M[O+W+6]=i.z,M[O+W+7]=0),x===!0&&(i.fromBufferAttribute(I,z),M[O+W+8]=i.x,M[O+W+9]=i.y,M[O+W+10]=i.z,M[O+W+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:p,size:new Be(A,R)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let L=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",L),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function FL(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var BL={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function OL(s,e,t,n,i,r){let a=new hn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new mt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new bt(h,u),f=new Ur(-1,1,1,-1,0,1),L=null,x=null,m=!1,g,S=null,T=[],A=!1,R=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let _=0;_<T.length;_++){let w=T[_];w.setSize&&w.setSize(M,p)}},this.setEffects=function(M){T=M,A=T.length>0&&T[0].isRenderPass===!0;let p=a.width,_=a.height;T.length>0&&o===null&&(o=new hn(p,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(p,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&T.some(b=>b.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new hi(p,_),r===!0&&(c.format=Kn,c.type=ss)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(p,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===Yn&&T.length===0)return!1;if(S=p,p!==null){let _=p.width,w=p.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return A===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Yn,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=g,m=!0;let p=performance.now(),_=(p-R)/1e3;R=p;let w=a,b=o;for(let C=0;C<T.length;C++){let D=T[C];D.enabled!==!1&&(D.render(M,b,w,_),D.needsSwap!==!1&&(w=b,b=b===o?l:o))}if(L!==M.outputColorSpace||x!==M.toneMapping){L=M.outputColorSpace,x=M.toneMapping,u.defines={},st.getTransfer(L)===ht&&(u.defines.SRGB_TRANSFER="");let C=BL[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(S),M.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var G0=new Qt,V0=new hi(1,1),H0=new wr(1),W0=new gr,X0=new Qa,Z0=new Sr,v0=[],y0=[],M0=new Float32Array(16),b0=new Float32Array(9),S0=new Float32Array(4);function Ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=v0[i];if(r===void 0&&(r=new Float32Array(i),v0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ll(s,e){let t=y0[e];t===void 0&&(t=new Int32Array(e),y0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kL(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function GL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function VL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function HL(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;S0.set(n),s.uniformMatrix2fv(this.addr,!1,S0),Ft(t,n)}}function WL(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;b0.set(n),s.uniformMatrix3fv(this.addr,!1,b0),Ft(t,n)}}function XL(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;M0.set(n),s.uniformMatrix4fv(this.addr,!1,M0),Ft(t,n)}}function ZL(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function YL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function KL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function JL(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $L(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function jL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function QL(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function ml(s){return s.version===0&&(s.compareFunction=Gc,s.needsUpdate=!0),s}function e2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ml(V0):r=G0,t.setTexture2D(e||r,i)}function t2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||X0,i)}function n2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ml(H0):r=Z0,t.setTextureCube(e||r,i)}function i2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||W0,i)}function s2(s){switch(s){case 5126:return kL;case 35664:return zL;case 35665:return GL;case 35666:return VL;case 35674:return HL;case 35675:return WL;case 35676:return XL;case 5124:case 35670:return ZL;case 35667:case 35671:return qL;case 35668:case 35672:return YL;case 35669:case 35673:return KL;case 5125:return JL;case 36294:return $L;case 36295:return jL;case 36296:return QL;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function r2(s,e){s.uniform1fv(this.addr,e)}function a2(s,e){let t=Ks(e,this.size,2);s.uniform2fv(this.addr,t)}function o2(s,e){let t=Ks(e,this.size,3);s.uniform3fv(this.addr,t)}function l2(s,e){let t=Ks(e,this.size,4);s.uniform4fv(this.addr,t)}function c2(s,e){let t=Ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h2(s,e){let t=Ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function u2(s,e){let t=Ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function d2(s,e){s.uniform1iv(this.addr,e)}function f2(s,e){s.uniform2iv(this.addr,e)}function p2(s,e){s.uniform3iv(this.addr,e)}function L2(s,e){s.uniform4iv(this.addr,e)}function m2(s,e){s.uniform1uiv(this.addr,e)}function g2(s,e){s.uniform2uiv(this.addr,e)}function _2(s,e){s.uniform3uiv(this.addr,e)}function x2(s,e){s.uniform4uiv(this.addr,e)}function v2(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ml(V0):a=G0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function y2(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||X0,r[a])}function M2(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ml(H0):a=Z0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function b2(s,e,t){let n=this.cache,i=e.length,r=Ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||W0,r[a])}function S2(s){switch(s){case 5126:return r2;case 35664:return a2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return d2;case 35667:case 35671:return f2;case 35668:case 35672:return p2;case 35669:case 35673:return L2;case 5125:return m2;case 36294:return g2;case 36295:return _2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return b2}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s2(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S2(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function w0(s,e){s.seq.push(e),s.map[e.id]=e}function w2(s,e,t){let n=s.name,i=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){w0(t,c===void 0?new ih(o,s,e):new sh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new rh(o),w0(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function T0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var T2=37297,A2=0;function E2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var A0=new Ze;function R2(s){st._getMatrix(A0,st.workingColorSpace,s);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function E0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E2(s.getShaderSource(e),o)}else return r}function C2(s,e){let t=R2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I2={[wc]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Br]:"ACESFilmic",[Rc]:"AgX",[Cc]:"Neutral",[Ec]:"Custom"};function P2(s,e){let t=I2[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new F;function D2(){st.getLuminanceCoefficients(hl);let s=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function U2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function qr(s){return s!==""}function R0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function C0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(s){return s.replace(B2,O2)}function O2(s,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ah(t)}var k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(s){return s.replace(k2,z2)}function z2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function P0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var G2={[Qi]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function V2(s){return G2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H2={[Ni]:"ENVMAP_MODE_REFRACTION"};function W2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":H2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X2={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Z2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":X2[s.combine]||"ENVMAP_BLENDING_NONE"}function q2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W2(t),u=Z2(t),d=N2(t),f=U2(r),L=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(x=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?je.tonemapping_pars_fragment:"",t.toneMapping!==Yn?P2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,C2("linearToOutputTexel",t.outputColorSpace),D2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=ah(a),a=R0(a,t),a=C0(a,t),o=ah(o),o=R0(o,t),o=C0(o,t),a=I0(a),o=I0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+a,T=g+m+o,A=T0(i,i.VERTEX_SHADER,S),R=T0(i,i.FRAGMENT_SHADER,T);i.attachShader(L,A),i.attachShader(L,R),t.index0AttributeName!==void 0?i.bindAttribLocation(L,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(L,0,"position"),i.linkProgram(L);function M(b){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(L)||"",D=i.getShaderInfoLog(A)||"",I=i.getShaderInfoLog(R)||"",O=C.trim(),z=D.trim(),W=I.trim(),B=!0,Y=!0;if(i.getProgramParameter(L,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,L,A,R);else{let X=E0(i,A,"vertex"),ne=E0(i,R,"fragment");Ge("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(L,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+X+`
`+ne)}else O!==""?Ve("WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(Y=!1);Y&&(b.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:W,prefix:m}})}i.deleteShader(A),i.deleteShader(R),p=new qs(i,L),_=F2(i,L)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(L,T2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A2++,this.cacheKey=e,this.usedTimes=1,this.program=L,this.vertexShader=A,this.fragmentShader=R,this}var Y2=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=Y2++,this.code=e,this.usedTimes=0}};function K2(s){return s===Ui||s===Wr||s===Xr}function J2(s,e,t,n,i,r){let a=new _r,o=new oh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function L(p,_,w,b,C,D){let I=b.fog,O=C.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||z,W),Y=d[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ve("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=ne!==void 0?ne.length:0,we=0;O.morphAttributes.position!==void 0&&(we=1),O.morphAttributes.normal!==void 0&&(we=2),O.morphAttributes.color!==void 0&&(we=3);let ze,J,fe,Ae;if(Y){let ye=$n[Y];ze=ye.vertexShader,J=ye.fragmentShader}else{ze=p.vertexShader,J=p.fragmentShader;let ye=o.getVertexShaderStage(p),$e=o.getFragmentShaderStage(p);o.update(p,ye,$e),fe=ye.id,Ae=$e.id}let Fe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),qe=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,ke=!!p.map,at=!!p.matcap,gt=!!B,Je=gt&&B.isPMREMTexture===!0,Et=!!p.aoMap,We=!!p.lightMap,Vt=!!p.bumpMap&&p.wireframe===!1,ft=!!p.normalMap,nn=!!p.displacementMap,Rt=!!p.emissiveMap,q=!!p.metalnessMap,ae=!!p.roughnessMap,xe=p.anisotropy>0,P=p.clearcoat>0,Le=p.diffuseRoughness>0,Te=p.dispersion>0,be=p.retroreflectivity>0,te=p.iridescence>0,Qe=p.sheen>0,Ee=p.transmission>0,Pe=xe&&!!p.anisotropyMap,E=P&&!!p.clearcoatMap,v=P&&!!p.clearcoatNormalMap,k=P&&!!p.clearcoatRoughnessMap,ee=Le&&!!p.diffuseRoughnessMap,Q=te&&!!p.iridescenceMap,le=te&&!!p.iridescenceThicknessMap,he=Qe&&!!p.sheenColorMap,$=Qe&&!!p.sheenRoughnessMap,j=!!p.specularMap,ce=!!p.specularColorMap,Re=!!p.specularIntensityMap,N=Ee&&!!p.transmissionMap,K=Ee&&!!p.thicknessMap,ie=!!p.gradientMap,oe=!!p.alphaMap,pe=p.alphaTest>0,ve=!!p.alphaHash,He=!!p.extensions,se=Yn;p.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(se=s.toneMapping);let Ke=Je?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ne={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:ze,fragmentShader:J,defines:p.defines,customVertexShaderID:fe,customFragmentShaderID:Ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:qe,instancingColor:qe&&C.instanceColor!==null,instancingMorph:qe&&C.morphTexture!==null,outputColorSpace:Fe===null?s.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ke,matcap:at,envMap:gt,envMapMode:gt&&B.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ke.length-1:null,envMapSize:Je?Ke[0].width:null,aoMap:Et,lightMap:We,bumpMap:Vt,normalMap:ft,displacementMap:nn,emissiveMap:Rt,normalMapObjectSpace:ft&&p.normalMapType===ju,normalMapTangentSpace:ft&&p.normalMapType===al,packedNormalMap:ft&&p.normalMapType===al&&K2(p.normalMap.format),metalnessMap:q,roughnessMap:ae,anisotropy:xe,anisotropyMap:Pe,clearcoat:P,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Le,diffuseRoughnessMap:ee,dispersion:Te,retroreflection:be,iridescence:te,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:Qe,sheenColorMap:he,sheenRoughnessMap:$,specularMap:j,specularColorMap:ce,specularIntensityMap:Re,transmission:Ee,transmissionMap:N,thicknessMap:K,gradientMap:ie,opaque:p.transparent===!1&&p.blending===Xs&&p.alphaToCoverage===!1,alphaMap:oe,alphaTest:pe,alphaHash:ve,combine:p.combine,mapUv:ke&&f(p.map.channel),aoMapUv:Et&&f(p.aoMap.channel),lightMapUv:We&&f(p.lightMap.channel),bumpMapUv:Vt&&f(p.bumpMap.channel),normalMapUv:ft&&f(p.normalMap.channel),displacementMapUv:nn&&f(p.displacementMap.channel),emissiveMapUv:Rt&&f(p.emissiveMap.channel),metalnessMapUv:q&&f(p.metalnessMap.channel),roughnessMapUv:ae&&f(p.roughnessMap.channel),anisotropyMapUv:Pe&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:ce&&f(p.specularColorMap.channel),specularIntensityMapUv:Re&&f(p.specularIntensityMap.channel),transmissionMapUv:N&&f(p.transmissionMap.channel),thicknessMapUv:K&&f(p.thicknessMap.channel),alphaMapUv:oe&&f(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ft||xe),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(ke||oe),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&ft===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:we,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&p.map.isVideoTexture===!0&&st.getTransfer(p.map.colorSpace)===ht,decodeVideoTextureEmissive:Rt&&p.emissiveMap.isVideoTexture===!0&&st.getTransfer(p.emissiveMap.colorSpace)===ht,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===xn,flipSided:p.side===zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:He&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&p.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)_.push(w),_.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(m(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let _=d[p.type],w;if(_){let b=$n[_];w=f0.clone(b.uniforms)}else w=p.uniforms;return w}function T(p,_){let w=h.get(_);return w!==void 0?++w.usedTimes:(w=new q2(s,_,p,i),c.push(w),h.set(_,w)),w}function A(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function M(){o.dispose()}return{getParameters:L,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:M}}function $2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function j2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function D0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function N0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,L,x,m,g){let S=s[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:L,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=L,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,f,L,x,m,g,S){S.reversedDepth===!0&&(m=-m);let T=o(d,f,L,x,m,g);L.transmission>0?n.push(T):L.transparent===!0?i.push(T):t.push(T)}function c(d,f,L,x,m,g){let S=o(d,f,L,x,m,g);L.transmission>0?n.unshift(S):L.transparent===!0?i.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||j2),n.length>1&&n.sort(f||D0),i.length>1&&i.sort(f||D0)}function u(){for(let d=e,f=s.length;d<f;d++){let L=s[d];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Q2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new N0,s.set(n,[a])):i>=r.length?(a=new N0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function e3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function t3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var n3=0;function i3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function s3(s){let e=new e3,t=t3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new rt,a=new rt;function o(c){let h=0,u=0,d=0,f=0,L=0,x=0,m=0,g=0,S=0,T=0,A=0,R=0,M=0,p=0,_=0,w=0;c.sort(i3);for(let C=0,D=c.length;C<D;C++){let I=c[C],O=I.color,z=I.intensity,W=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ui?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[L]=ne,n.sunShadowMap[L]=B;let ge=X.getViewportCount();for(let we=0;we<ge;we++)n.sunShadowMatrix[x+we]=X.getMatrix(we),n.sunShadowCascade[x+we]=X._cascadeData[we];x+=ge,L++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[S]=Y;let X=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,X.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[S]=X.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.spotShadow[S]=ne,n.spotShadowMap[S]=B,p++}S++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=Y,T++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[A]=Y,A++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.sunLength!==f||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==S||b.rectAreaLength!==T||b.hemiLength!==A||b.numSunShadows!==L||b.numDirectionalShadows!==R||b.numPointShadows!==M||b.numSpotShadows!==p||b.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=T,n.point.length=g,n.hemi.length=A,n.sunShadow.length=L,n.sunShadowMap.length=L,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,b.sunLength=f,b.directionalLength=m,b.pointLength=g,b.spotLength=S,b.rectAreaLength=T,b.hemiLength=A,b.numSunShadows=L,b.numDirectionalShadows=R,b.numPointShadows=M,b.numSpotShadows=p,b.numSpotMaps=_,n.version=n3++)}function l(c,h){let u=0,d=0,f=0,L=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let A=c[S];if(A.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(g),u++}else if(A.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),d++}else if(A.isSpotLight){let R=n.spot[L];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),L++}else if(A.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function U0(s){let e=new s3(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r3(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new U0(s),e.set(i,[o])):r>=a.length?(o=new U0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var a3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o3=`uniform sampler2D shadow_pass;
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
}`,l3=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],c3=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],F0=new rt,Zr=new F,th=new F;function h3(s,e,t){let n=new Ei,i=new Be,r=new Be,a=new Lt,o=new ro,l=new ao,c={},h=t.maxTextureSize,u={[Di]:zt,[zt]:Di,[xn]:xn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:a3,fragmentShader:o3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let L=new mt;L.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(L,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let g=this.type;this.render=function(M,p,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ru&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let w=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=M.length;O<z;O++){let W=M[O],B=W.shadow;if(B===void 0){Ve("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let Y=B.getFrameExtents();i.multiply(Y),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ws){if(W.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new hn(i.x,i.y,{format:Ui,type:Nn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new hi(i.x,i.y,en),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Wn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St}else W.isPointLight?(B.map=new Yr(i.x),B.map.depthTexture=new wr(i.x,Dn)):(B.map=new hn(i.x,i.y),B.map.depthTexture=new hi(i.x,i.y,Dn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Wn,this.type===Qi?(B.map.depthTexture.compareFunction=X?zc:kc,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let ne=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,_);let ge=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:_.layers;for(let we=0;we<ne;we++){let ze=B.getCamera(we);if(W.isPointLight){let J=B.camera,fe=B.matrix,Ae=W.distance||J.far;Ae!==J.far&&(J.far=Ae,J.updateProjectionMatrix()),Zr.setFromMatrixPosition(W.matrixWorld),J.position.copy(Zr),th.copy(J.position),th.add(l3[we]),J.up.copy(c3[we]),J.lookAt(th),J.updateMatrixWorld(),fe.makeTranslation(-Zr.x,-Zr.y,-Zr.z),F0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(F0,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,we),s.clear();else{we===0&&(s.setRenderTarget(B.map),s.clear());let J=B.getViewport(we);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}n=B.getFrustum(we),A(p,_,ze,W,ge,this.type)}B.isPointLightShadow!==!0&&this.type===Ws&&S(B,_),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,C)};function S(M,p){let _=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new hn(i.x,i.y,{format:Ui,type:Nn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(p,null,_,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(p,null,_,f,x,null)}function T(M,p,_,w){let b=null,C=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=_.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=b.uuid,I=p.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let z=O[I];z===void 0&&(z=b.clone(),O[I]=z,p.addEventListener("dispose",R)),b=z}if(b.visible=p.visible,b.wireframe=p.wireframe,w===Ws?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=_}return b}function A(M,p,_,w,b,C){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ws)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let O=e.update(M),z=M.material;if(Array.isArray(z)){let W=O.groups;for(let B=0,Y=W.length;B<Y;B++){let X=W[B],ne=z[X.materialIndex];if(ne&&ne.visible){let ge=T(M,ne,w,C);M.onBeforeShadow(s,M,p,_,O,ge,X),s.renderBufferDirect(_,null,O,ge,M,X),M.onAfterShadow(s,M,p,_,O,ge,X)}}}else if(z.visible){let W=T(M,z,w,C);M.onBeforeShadow(s,M,p,_,O,W,null),s.renderBufferDirect(_,null,O,W,M,null),M.onAfterShadow(s,M,p,_,O,W,null)}}let I=M.children;for(let O=0,z=I.length;O<z;O++)A(I[O],p,_,w,b,C)}function R(M){M.target.removeEventListener("dispose",R);for(let _ in c){let w=c[_],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function u3(s,e){function t(){let N=!1,K=new Lt,ie=null,oe=new Lt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!N&&(s.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ve,He,se,Ke){Ke===!0&&(pe*=se,ve*=se,He*=se),K.set(pe,ve,He,se),oe.equals(K)===!1&&(s.clearColor(pe,ve,He,se),oe.copy(K))},reset:function(){N=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,ie=null,oe=null,pe=null;return{setReversed:function(ve){if(K!==ve){let He=e.get("EXT_clip_control");ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),K=ve;let se=pe;pe=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(ve){ve?_e(s.DEPTH_TEST):qe(s.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!N&&(s.depthMask(ve),ie=ve)},setFunc:function(ve){if(K&&(ve=l0[ve]),oe!==ve){switch(ve){case za:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case Va:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=ve}},setLocked:function(ve){N=ve},setClear:function(ve){pe!==ve&&(pe=ve,K&&(ve=1-ve),s.clearDepth(ve))},reset:function(){N=!1,ie=null,oe=null,pe=null,K=!1}}}function i(){let N=!1,K=null,ie=null,oe=null,pe=null,ve=null,He=null,se=null,Ke=null;return{setTest:function(Ne){N||(Ne?_e(s.STENCIL_TEST):qe(s.STENCIL_TEST))},setMask:function(Ne){K!==Ne&&!N&&(s.stencilMask(Ne),K=Ne)},setFunc:function(Ne,ye,$e){(ie!==Ne||oe!==ye||pe!==$e)&&(s.stencilFunc(Ne,ye,$e),ie=Ne,oe=ye,pe=$e)},setOp:function(Ne,ye,$e){(ve!==Ne||He!==ye||se!==$e)&&(s.stencilOp(Ne,ye,$e),ve=Ne,He=ye,se=$e)},setLocked:function(Ne){N=Ne},setClear:function(Ne){Ke!==Ne&&(s.clearStencil(Ne),Ke=Ne)},reset:function(){N=!1,K=null,ie=null,oe=null,pe=null,ve=null,He=null,se=null,Ke=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,L=[],x=null,m=!1,g=null,S=null,T=null,A=null,R=null,M=null,p=null,_=new Ue(0,0,0),w=0,b=!1,C=null,D=null,I=null,O=null,z=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Y>=2);let ne=null,ge={},we=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),J=new Lt().fromArray(we),fe=new Lt().fromArray(ze);function Ae(N,K,ie,oe){let pe=new Uint8Array(4),ve=s.createTexture();s.bindTexture(N,ve),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<ie;He++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(K+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ve}let Fe={};Fe[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(s.DEPTH_TEST),a.setFunc(Rs),ft(!1),nn(vc),_e(s.CULL_FACE),We(es);function _e(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function qe(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function xt(N,K){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===K&&d[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),d[s.DRAW_FRAMEBUFFER]=K,d[s.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(s.bindFramebuffer(N,K),d[N]=K,!0)}function ke(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function at(N,K){let ie=L,oe=!1;if(N){ie=f.get(K),ie===void 0&&(ie=[],f.set(K,ie));let pe=N.textures;if(ie.length!==pe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,He=pe.length;ve<He;ve++)ie[ve]=s.COLOR_ATTACHMENT0+ve;ie.length=pe.length,oe=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,oe=!0);oe&&s.drawBuffers(ie)}function gt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let Je={[ns]:s.FUNC_ADD,[Iu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};Je[Du]=s.MIN,Je[Nu]=s.MAX;let Et={[Uu]:s.ZERO,[Fu]:s.ONE,[Bu]:s.SRC_COLOR,[bc]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[Gu]:s.DST_COLOR,[ku]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[Sc]:s.ONE_MINUS_SRC_ALPHA,[Vu]:s.ONE_MINUS_DST_COLOR,[zu]:s.ONE_MINUS_DST_ALPHA,[Wu]:s.CONSTANT_COLOR,[Xu]:s.ONE_MINUS_CONSTANT_COLOR,[Zu]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function We(N,K,ie,oe,pe,ve,He,se,Ke,Ne){if(N===es){m===!0&&(qe(s.BLEND),m=!1);return}if(m===!1&&(_e(s.BLEND),m=!0),N!==Cu){if(N!==g||Ne!==b){if((S!==ns||R!==ns)&&(s.blendEquation(s.FUNC_ADD),S=ns,R=ns),Ne)switch(N){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFunc(s.ONE,s.ONE);break;case yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ge("WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",N);break}T=null,A=null,M=null,p=null,_.set(0,0,0),w=0,g=N,b=Ne}return}pe=pe||K,ve=ve||ie,He=He||oe,(K!==S||pe!==R)&&(s.blendEquationSeparate(Je[K],Je[pe]),S=K,R=pe),(ie!==T||oe!==A||ve!==M||He!==p)&&(s.blendFuncSeparate(Et[ie],Et[oe],Et[ve],Et[He]),T=ie,A=oe,M=ve,p=He),(se.equals(_)===!1||Ke!==w)&&(s.blendColor(se.r,se.g,se.b,Ke),_.copy(se),w=Ke),g=N,b=!1}function Vt(N,K){N.side===xn?qe(s.CULL_FACE):_e(s.CULL_FACE);let ie=N.side===zt;K&&(ie=!ie),ft(ie),N.blending===Xs&&N.transparent===!1?We(es):We(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let oe=N.stencilWrite;o.setTest(oe),oe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),q(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function nn(N){N!==Au?(_e(s.CULL_FACE),N!==D&&(N===vc?s.cullFace(s.BACK):N===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qe(s.CULL_FACE),D=N}function Rt(N){N!==I&&(B&&s.lineWidth(N),I=N)}function q(N,K,ie){N?(_e(s.POLYGON_OFFSET_FILL),(O!==K||z!==ie)&&(O=K,z=ie,a.getReversed()&&(K=-K,ie=-ie),s.polygonOffset(K,ie))):qe(s.POLYGON_OFFSET_FILL)}function ae(N){N?_e(s.SCISSOR_TEST):qe(s.SCISSOR_TEST)}function xe(N){N===void 0&&(N=s.TEXTURE0+W-1),ne!==N&&(s.activeTexture(N),ne=N)}function P(N,K,ie){ie===void 0&&(ne===null?ie=s.TEXTURE0+W-1:ie=ne);let oe=ge[ie];oe===void 0&&(oe={type:void 0,texture:void 0},ge[ie]=oe),(oe.type!==N||oe.texture!==K)&&(ne!==ie&&(s.activeTexture(ie),ne=ie),s.bindTexture(N,K||Fe[N]),oe.type=N,oe.texture=K)}function Le(){let N=ge[ne];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Te(){try{s.compressedTexImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function be(){try{s.compressedTexImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function te(){try{s.texSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Qe(){try{s.texSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Ee(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Pe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function E(){try{s.texStorage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function v(){try{s.texStorage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function k(){try{s.texImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ee(){try{s.texImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Q(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function le(N,K){u[N]!==K&&(s.pixelStorei(N,K),u[N]=K)}function he(N){J.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function $(N){fe.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function j(N,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let oe=ie.get(N);oe===void 0&&(oe=s.getUniformBlockIndex(K,N.name),s.uniformBlockBinding(K,oe,oe),ie.set(N,oe))}function ce(N,K,ie){let pe=c.get(K).get(N);l[pe]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,ge={},d={},l={},f=new WeakMap,L=[],x=null,m=!1,g=null,S=null,T=null,A=null,R=null,M=null,p=null,_=new Ue(0,0,0),w=0,b=!1,C=null,D=null,I=null,O=null,z=null,J.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:qe,bindFramebuffer:xt,getBoundFramebuffer:ke,drawBuffers:at,useProgram:gt,setBlending:We,setMaterial:Vt,setFlipSided:ft,setCullFace:nn,setLineWidth:Rt,setPolygonOffset:q,setScissorTest:ae,activeTexture:xe,bindTexture:P,unbindTexture:Le,compressedTexImage2D:Te,compressedTexImage3D:be,texImage2D:k,texImage3D:ee,pixelStorei:le,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ce,texStorage2D:E,texStorage3D:v,texSubImage2D:te,texSubImage3D:Qe,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Pe,scissor:he,viewport:$,reset:Re}}function d3(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,u=new Set,d,f=new WeakMap,L=new Set,x=new FinalizationRegistry(E=>L.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Lr("canvas")}function S(E,v,k){let ee=1,Q=Pe(E);if((Q.width>k||Q.height>k)&&(ee=k/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(ee*Q.width),he=Math.floor(ee*Q.height);d===void 0&&(d=g(le,he));let $=v?g(le,he):d;return $.width=le,$.height=he,$.getContext("2d").drawImage(E,0,0,le,he),Ve("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+he+")."),$}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function T(E){return E.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){s.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,v,k,ee,Q,le=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&he&&($=he.R16_EXT),k===s.SHORT&&he&&($=he.R16_SNORM_EXT)),v===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),v===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&he&&($=he.RG16_EXT),k===s.SHORT&&he&&($=he.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),v===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),v===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),v===s.RGB&&(k===s.UNSIGNED_SHORT&&he&&($=he.RGB16_EXT),k===s.SHORT&&he&&($=he.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),v===s.RGBA){let j=le?pr:st.getTransfer(Q);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=j===ht?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&he&&($=he.RGBA16_EXT),k===s.SHORT&&he&&($=he.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function p(E,v){let k;return E?v===null||v===Dn||v===ss?k=s.DEPTH24_STENCIL8:v===en?k=s.DEPTH32F_STENCIL8:v===Zs&&(k=s.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===ss?k=s.DEPTH_COMPONENT24:v===en?k=s.DEPTH_COMPONENT32F:v===Zs&&(k=s.DEPTH_COMPONENT16),k}function _(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==St&&E.minFilter!==jt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function w(E){let v=new WeakRef(E);n.get(E).__ref=v,L.add(v),x.register(E,v,v)}function b(E){let v=n.get(E).__ref;v!==void 0&&(L.delete(v),x.unregister(v))}function C(E){I(E.target)}function D(E){O(E.target)}function I(E){E.removeEventListener("dispose",C),b(E),W(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function O(E){E.removeEventListener("dispose",D),b(E),Y(E)}function z(){for(let E of L){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):I(v))}L.clear(),u.clear()}function W(E){let v=n.get(E);if(v.__webglInit===void 0)return;let k=E.source,ee=f.get(k);if(ee){let Q=ee[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(E),Object.keys(ee).length===0&&f.delete(k)}n.remove(E)}function B(E){let v=n.get(E);s.deleteTexture(v.__webglTexture);let k=E.source,ee=f.get(k);delete ee[v.__cacheKey],a.memory.textures--}function Y(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&I(k),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let le=0;le<v.__webglFramebuffer[Q].length;le++)s.deleteFramebuffer(v.__webglFramebuffer[Q][le]);else s.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ee=E.textures;for(let Q=0,le=ee.length;Q<le;Q++){let he=n.get(ee[Q]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ee[Q])}n.remove(E)}let X=0;function ne(){X=0}function ge(){return X}function we(E){X=E}function ze(){let E=X;return E>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,E}function J(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function fe(E,v){let k=n.get(E);if(E.isVideoTexture&&Qe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let ee=E.image;if(ee===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{We(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+v)}function Ae(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){We(k,E,v);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+v)}function Fe(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){We(k,E,v);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+v)}function _e(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Vt(k,E,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+v)}let qe={[qa]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},xt={[St]:s.NEAREST,[Mo]:s.NEAREST_MIPMAP_NEAREST,[Pc]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[Ju]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},ke={[e0]:s.NEVER,[Gc]:s.ALWAYS,[t0]:s.LESS,[kc]:s.LEQUAL,[n0]:s.EQUAL,[zc]:s.GEQUAL,[i0]:s.GREATER,[s0]:s.NOTEQUAL};function at(E,v){let k=v.magFilter,ee=v.minFilter;if(v.type===en&&v.format!==Wn&&v.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((k!==St||ee!==St&&ee!==Mo)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=St,ee=ee!==St&&ee!==jt&&v.mipmaps.length>0?Mo:St),s.texParameteri(E,s.TEXTURE_WRAP_S,qe[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,qe[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,qe[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,xt[k]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,xt[ee]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===St||v.minFilter!==Pc&&v.minFilter!==is||v.type===en&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function gt(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",C),w(v));let ee=v.source,Q=f.get(ee);Q===void 0&&(Q={},f.set(ee,Q));let le=J(v);if(le!==E.__cacheKey){Q[le]===void 0&&(Q[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[le].usedTimes++;let he=Q[E.__cacheKey];he!==void 0&&(Q[E.__cacheKey].usedTimes--,he.usedTimes===0&&B(v)),E.__cacheKey=le,E.__webglTexture=Q[le].texture}return k}function Je(E,v,k){return Math.floor(Math.floor(E/k)/v)}function Et(E,v,k,ee){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,k,ee,v.data);else{le.sort((Re,N)=>Re.start-N.start);let he=0;for(let Re=1;Re<le.length;Re++){let N=le[he],K=le[Re],ie=N.start+N.count,oe=Je(K.start,v.width,4),pe=Je(N.start,v.width,4);K.start<=ie+1&&oe===pe&&Je(K.start+K.count-1,v.width,4)===oe?N.count=Math.max(N.count,K.start+K.count-N.start):(++he,le[he]=K)}le.length=he+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Re=0,N=le.length;Re<N;Re++){let K=le[Re],ie=Math.floor(K.start/4),oe=Math.ceil(K.count/4),pe=ie%v.width,ve=Math.floor(ie/v.width),He=oe,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(s.TEXTURE_2D,0,pe,ve,He,se,k,ee,v.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function We(E,v,k){let ee=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=gt(E,v),le=v.source;t.bindTexture(ee,E.__webglTexture,s.TEXTURE0+k);let he=n.get(le);if(le.version!==he.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),Ke=v.colorSpace===fi?null:st.getPrimaries(v.colorSpace),Ne=v.colorSpace===fi||se===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let j=S(v.image,!1,i.maxTextureSize);j=Ee(v,j);let ce=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),N=M(v.internalFormat,ce,Re,v.normalized,v.colorSpace,v.isVideoTexture);at(ee,v);let K,ie=v.mipmaps,oe=v.isVideoTexture!==!0,pe=he.__version===void 0||Q===!0,ve=le.dataReady,He=_(v,j);if(v.isDepthTexture)N=p(v.format===Kn,v.type),pe&&(oe?t.texStorage2D(s.TEXTURE_2D,1,N,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ce,Re,null));else if(v.isDataTexture)if(ie.length>0){oe&&pe&&t.texStorage2D(s.TEXTURE_2D,He,N,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,ce,Re,K.data):t.texImage2D(s.TEXTURE_2D,se,N,K.width,K.height,0,ce,Re,K.data);v.generateMipmaps=!1}else oe?(pe&&t.texStorage2D(s.TEXTURE_2D,He,N,j.width,j.height),ve&&Et(v,j,ce,Re)):t.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ce,Re,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,N,ie[0].width,ie[0].height,j.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if(K=ie[se],v.format!==Un)if(ce!==null)if(oe){if(ve)if(v.layerUpdates.size>0){let Ne=Yc(K.width,K.height,v.format,v.type);for(let ye of v.layerUpdates){let $e=K.data.subarray(ye*Ne/K.data.BYTES_PER_ELEMENT,(ye+1)*Ne/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,ye,K.width,K.height,1,ce,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,j.depth,ce,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,N,K.width,K.height,j.depth,0,K.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,j.depth,ce,Re,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,N,K.width,K.height,j.depth,0,ce,Re,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{oe&&pe&&t.texStorage2D(s.TEXTURE_2D,He,N,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],v.format!==Un?ce!==null?oe?ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(s.TEXTURE_2D,se,N,K.width,K.height,0,K.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,ce,Re,K.data):t.texImage2D(s.TEXTURE_2D,se,N,K.width,K.height,0,ce,Re,K.data)}else if(v.isDataArrayTexture)if(oe){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,N,j.width,j.height,j.depth),ve)if(v.layerUpdates.size>0){let se=Yc(j.width,j.height,v.format,v.type);for(let Ke of v.layerUpdates){let Ne=j.data.subarray(Ke*se/j.data.BYTES_PER_ELEMENT,(Ke+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ke,j.width,j.height,1,ce,Re,Ne)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,Re,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,ce,Re,j.data);else if(v.isData3DTexture)oe?(pe&&t.texStorage3D(s.TEXTURE_3D,He,N,j.width,j.height,j.depth),ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,Re,j.data)):t.texImage3D(s.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,ce,Re,j.data);else if(v.isFramebufferTexture){if(pe)if(oe)t.texStorage2D(s.TEXTURE_2D,He,N,j.width,j.height);else{let se=j.width,Ke=j.height;for(let Ne=0;Ne<He;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,N,se,Ke,0,ce,Re,null),se>>=1,Ke>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let se=s.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),u.add(v),se.onpaint=$e=>{let It=$e.changedElements;for(let wn of u)It.includes(wn.image)&&(wn.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(j)}catch($e){if($e.name!=="InvalidStateError")throw $e;se.requestPaint();return}let Ne=Math.ceil(Ke.width),ye=Math.ceil(Ke.height);if(Ne===0||ye===0)return;(pe||E.__width!==Ne||E.__height!==ye)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ne,ye,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Ne,E.__height=ye),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Ne,height:ye}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&pe){let se=Pe(ie[0]);t.texStorage2D(s.TEXTURE_2D,He,N,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],oe?ve&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ce,Re,K):t.texImage2D(s.TEXTURE_2D,se,N,ce,Re,K);v.generateMipmaps=!1}else if(oe){if(pe){let se=Pe(j);t.texStorage2D(s.TEXTURE_2D,He,N,se.width,se.height)}ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Re,j)}else t.texImage2D(s.TEXTURE_2D,0,N,ce,Re,j);T(v)&&v.mipmapsAutoUpdate===!0&&A(ee),he.__version=le.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Vt(E,v,k){if(v.image.length!==6)return;let ee=gt(E,v),Q=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let le=n.get(Q);if(Q.version!==le.__version||ee===!0){t.activeTexture(s.TEXTURE0+k);let he=st.getPrimaries(st.workingColorSpace),$=v.colorSpace===fi?null:st.getPrimaries(v.colorSpace),j=v.colorSpace===fi||he===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,N=[];for(let ye=0;ye<6;ye++)!ce&&!Re?N[ye]=S(v.image[ye],!0,i.maxCubemapSize):N[ye]=Re?v.image[ye].image:v.image[ye],N[ye]=Ee(v,N[ye]);let K=N[0],ie=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),pe=M(v.internalFormat,ie,oe,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,He=le.__version===void 0||ee===!0,se=Q.dataReady,Ke=_(v,K);at(s.TEXTURE_CUBE_MAP,v);let Ne;if(v.isDepthTexture){if(pe=p(v.format===Kn,v.type),He)if(ve)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,K.width,K.height,0,ie,oe,null)}else if(ce){ve&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,pe,K.width,K.height);for(let ye=0;ye<6;ye++){Ne=N[ye].mipmaps;for(let $e=0;$e<Ne.length;$e++){let It=Ne[$e];v.format!==Un?ie!==null?ve?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,It.width,It.height,ie,It.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,pe,It.width,It.height,0,It.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,It.width,It.height,ie,oe,It.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,pe,It.width,It.height,0,ie,oe,It.data)}}}else{if(Ne=v.mipmaps,ve&&He){Ne.length>0&&Ke++;let ye=Pe(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,pe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Re){ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,N[ye].width,N[ye].height,ie,oe,N[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,N[ye].width,N[ye].height,0,ie,oe,N[ye].data);for(let $e=0;$e<Ne.length;$e++){let wn=Ne[$e].image[ye].image;ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,wn.width,wn.height,ie,oe,wn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,pe,wn.width,wn.height,0,ie,oe,wn.data)}}else{ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,oe,N[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,ie,oe,N[ye]);for(let $e=0;$e<Ne.length;$e++){let It=Ne[$e];ve?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,ie,oe,It.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,pe,ie,oe,It.image[ye])}}}T(v)&&v.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),le.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ft(E,v,k,ee,Q,le){let he=r.convert(k.format,k.colorSpace),$=r.convert(k.type),j=M(k.internalFormat,he,$,k.normalized,k.colorSpace),ce=n.get(v),Re=n.get(k);if(Re.__renderTarget=v,!ce.__hasExternalTextures){let N=Math.max(1,v.width>>le),K=Math.max(1,v.height>>le);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,j,N,K,v.depth,0,he,$,null):t.texImage2D(Q,le,j,N,K,0,he,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),te(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,Re.__webglTexture,0,be(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,Re.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function nn(E,v,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){let ee=v.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,le=p(v.stencilBuffer,Q),he=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;te(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(v),le,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(v),le,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,le,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,E)}else{let ee=v.textures;for(let Q=0;Q<ee.length;Q++){let le=ee[Q],he=r.convert(le.format,le.colorSpace),$=r.convert(le.type),j=M(le.internalFormat,he,$,le.normalized,le.colorSpace);te(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(v),j,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(v),j,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,j,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(E,v,k){let ee=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let le=ee?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),ee?_e(v.depthTexture,0):fe(v.depthTexture,0);let he=Q.__webglTexture,$=be(v),j=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ce=v.depthTexture.format===Kn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Wn)te(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,j,he,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ce,j,he,0);else if(v.depthTexture.format===Kn)te(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,j,he,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ce,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(E){let v=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=ee}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ee=0;ee<6;ee++)Rt(v.__webglFramebuffer[ee],E,ee);else E.texture.mipmaps.length>0?Rt(v.__webglFramebuffer[0],E,0):Rt(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=s.createRenderbuffer(),nn(v.__webglDepthbuffer[ee],E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),nn(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(E,v,k){let ee=n.get(E);v!==void 0&&ft(ee.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&q(E)}function xe(E){let v=E.texture,k=n.get(E),ee=n.get(v);E.addEventListener("dispose",D),w(E);let Q=E.textures,le=E.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=v.version,a.memory.textures++),le){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[$][j]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(he)for(let $=0,j=Q.length;$<j;$++){let ce=n.get(Q[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&te(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let j=Q[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ce=r.convert(j.format,j.colorSpace),Re=r.convert(j.type),N=M(j.internalFormat,ce,Re,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),K=be(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,N,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),nn(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),at(s.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ft(k.__webglFramebuffer[$][j],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else ft(k.__webglFramebuffer[$],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(v)?A(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let $=0,j=Q.length;$<j;$++){let ce=Q[$],Re=n.get(ce),N=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(N=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,Re.__webglTexture),at(N,ce),ft(k.__webglFramebuffer,E,ce,s.COLOR_ATTACHMENT0+$,N,0),T(ce)&&A(N)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ee.__webglTexture),at($,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ft(k.__webglFramebuffer[j],E,v,s.COLOR_ATTACHMENT0,$,j);else ft(k.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,$,0);T(v)?A($):v.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&q(E)}function P(E){let v=E.textures;for(let k=0,ee=v.length;k<ee;k++){let Q=v[k];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let le=R(E),he=n.get(Q).__webglTexture;t.bindTexture(le,he),A(le),t.unbindTexture()}}}let Le=[];function Te(E){if(E.samples>0){if(te(E)===!1){let v=E.textures,k=E.width,ee=E.height,Q=s.COLOR_BUFFER_BIT,le=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(E),$=v.length>1;if($)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Re=n.get(v[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Re,0)}s.blitFramebuffer(0,0,k,ee,0,0,k,ee,Q,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Le.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Re=n.get(v[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,Re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function be(E){return Math.min(i.maxSamples,E.samples)}function te(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qe(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ee(E,v){let k=E.colorSpace,ee=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==fr&&k!==fi&&(st.getTransfer(k)===ht?(ee!==Un||Q!==sn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",k)),v}function Pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ne,this.getTextureUnits=ge,this.setTextureUnits=we,this.setTexture2D=fe,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=ae,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=te,this.dispose=z}function f3(s,e){function t(n,i=fi){let r,a=st.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===So)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===bo)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Bc)return s.ALPHA;if(n===Oc)return s.RGB;if(n===Un)return s.RGBA;if(n===Wn)return s.DEPTH_COMPONENT;if(n===Kn)return s.DEPTH_STENCIL;if(n===To)return s.RED;if(n===Ao)return s.RED_INTEGER;if(n===Ui)return s.RG;if(n===Eo)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===zr||n===Gr||n===Vr||n===Hr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Io||n===Po||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Wr||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===Zo||n===qo||n===Yo||n===Ko||n===Jo||n===$o||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===Xr||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var p3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L3=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:p3,fragmentShader:L3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Xn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,L=null,x=typeof XRWebGLBinding<"u",m=new ch,g={},S=t.getContextAttributes(),T=null,A=null,R=[],M=[],p=new Be,_=null,w=null,b=new $t;b.viewport=new Lt;let C=new $t;C.viewport=new Lt;let D=[b,C],I=new xo,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=R[J];return fe===void 0&&(fe=new Ds,R[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=R[J];return fe===void 0&&(fe=new Ds,R[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=R[J];return fe===void 0&&(fe=new Ds,R[J]=fe),fe.getHandSpace()};function W(J){let fe=M.indexOf(J.inputSource);if(fe===-1)return;let Ae=R[fe];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,c||a),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Y);for(let J=0;J<R.length;J++){let fe=M[J];fe!==null&&(M[J]=null,R[J].disconnect(fe))}O=null,z=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),f=null,d=null,u=null,i=null,A=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),w!==null){let J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return L},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?Kn:Wn,Fe=S.stencil?ss:Dn);let qe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new hn(d.textureWidth,d.textureHeight,{format:Un,type:sn,depthTexture:new hi(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new hn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let fe=0;fe<J.removed.length;fe++){let Ae=J.removed[fe],Fe=M.indexOf(Ae);Fe>=0&&(M[Fe]=null,R[Fe].disconnect(Ae))}for(let fe=0;fe<J.added.length;fe++){let Ae=J.added[fe],Fe=M.indexOf(Ae);if(Fe===-1){for(let qe=0;qe<R.length;qe++)if(qe>=M.length){M.push(Ae),Fe=qe;break}else if(M[qe]===null){M[qe]=Ae,Fe=qe;break}if(Fe===-1)break}let _e=R[Fe];_e&&_e.connect(Ae)}}function X(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let fe=J.near,Ae=J.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),I.near=C.near=b.near=fe,I.far=C.far=b.far=Ae,(O!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=J.layers.mask|6,b.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Fe=J.parent,_e=I.cameras;X(I,Fe);for(let qe=0;qe<_e.length;qe++)X(_e[qe],Fe);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,I,Fe)};function ne(J,fe,Ae){Ae===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ja*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return g[J]};let ge=null;function we(J,fe){if(h=fe.getViewerPose(c||a),L=fe,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Fe=!1;Ae.length!==I.cameras.length&&(I.cameras.length=0,Fe=!0);for(let ke=0;ke<Ae.length;ke++){let at=Ae[ke],gt=null;if(f!==null)gt=f.getViewport(at);else{let Et=u.getViewSubImage(d,at);gt=Et.viewport,ke===0&&(e.setRenderTargetTextures(A,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(A))}let Je=D[ke];Je===void 0&&(Je=new $t,Je.layers.enable(ke),Je.viewport=new Lt,D[ke]=Je),Je.matrix.fromArray(at.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(at.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(gt.x,gt.y,gt.width,gt.height),ke===0&&(I.matrix.copy(Je.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Fe===!0&&I.cameras.push(Je)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ke=u.getDepthInformation(Ae[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<Ae.length;ke++){let at=Ae[ke].camera;if(at){let gt=g[at];gt||(gt=new Tr,g[at]=gt);let Je=u.getCameraImage(at);gt.sourceTexture=Je}}}}for(let Ae=0;Ae<R.length;Ae++){let Fe=M[Ae],_e=R[Ae];Fe!==null&&_e!==void 0&&_e.update(Fe,fe,c||a)}ge&&ge(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),L=null}let ze=new B0;ze.setAnimationLoop(we),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},m3=new rt,q0=new Ze;q0.set(-1,0,0,0,1,0,0,0,1);function g3(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,S,T,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,A)):g.isMeshMatcapMaterial?(r(m,g),L(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,A=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(m3.makeRotationFromEuler(A)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(q0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function L(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _3(s,e,t,n){let i={},r={};function a(S,T){let A=T.program;n.uniformBlockBinding(S,A,i[S.id])}function o(S,T){let A=i[S.id];A===void 0&&(L(S),A=l(S),i[S.id]=A,S.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(S,R);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let T=s.createBuffer(),A=S.__size,R=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,A,R),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(S){let T=i[S.id],A=S.uniforms,R=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let M=0,p=A.length;M<p;M++){let _=A[M];if(Array.isArray(_))for(let w=0,b=_.length;w<b;w++)h(_[w],M,w,R);else h(_,M,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,T,A,R){if(d(S,T,A,R)===!0){let M=S.__offset,p=S.value;if(Array.isArray(p)){let _=0;for(let w=0;w<p.length;w++){let b=p[w],C=x(b,!0);u(b,S.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,S.__data)}}function u(S,T,A){typeof S=="number"||typeof S=="boolean"?T[A]=S:S.isMatrix3?(T[A]=S.elements[0],T[A+1]=S.elements[1],T[A+2]=S.elements[2],T[A+3]=0,T[A+4]=S.elements[3],T[A+5]=S.elements[4],T[A+6]=S.elements[5],T[A+7]=0,T[A+8]=S.elements[6],T[A+9]=S.elements[7],T[A+10]=S.elements[8],T[A+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-A),A):S.toArray(T,A)}function d(S,T,A,R){let M=S.value,p=T+"_"+A;if(Array.isArray(M)){R[p]===void 0&&(R[p]=[]);let _=R[p],w=!1;for(let b=0;b<M.length;b++)f(M[b],_,b)===!0&&(w=!0);return w}return f(M,R,p)}function f(S,T,A){if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:ArrayBuffer.isView(S)?T[A]=S.slice():T[A]=S.clone(),!0;{let R=T[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function L(S){let T=S.uniforms,A=0,R=16;for(let p=0,_=T.length;p<_;p++){let w=Array.isArray(T[p])?T[p]:[T[p]];for(let b=0,C=w.length;b<C;b++){let D=w[b],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(T[p])||Array.isArray(D.value),z=A;for(let B=0,Y=I.length;B<Y;B++){let X=I[B],ne=x(X,O),ge=A%R,we=ge%ne.boundary,ze=ge+we;A+=we,ze!==0&&R-ze<ne.storage&&(A+=R-ze),B===0&&(z=A),A+=ne.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((A-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let M=A%R;return M>0&&(A+=R-M),S.__size=A,S.__cache={},this}function x(S,T){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(S){let T=S.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:g}}var x3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function v3(){return Jn===null&&(Jn=new Mr(x3,16,16,Ui,Nn),Jn.name="DFG_LUT",Jn.minFilter=jt,Jn.magFilter=jt,Jn.wrapS=Gn,Jn.wrapT=Gn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var pl=class{constructor(e={}){let{canvas:t=r0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let L;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");L=n.getContextAttributes().alpha}else L=a;let x=f,m=new Set([Ro,Eo,Ao]),g=new Set([sn,Dn,Zs,ss,So,wo]),S=new Uint32Array(4),T=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,p=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,D=null,I=null,O=null,z=null;this._outputColorSpace=Ot;let W=0,B=0,Y=null,X=-1,ne=null,ge=new Lt,we=new Lt,ze=null,J=new Ue(0),fe=0,Ae=t.width,Fe=t.height,_e=1,qe=null,xt=null,ke=new Lt(0,0,Ae,Fe),at=new Lt(0,0,Ae,Fe),gt=!1,Je=new Ei,Et=new eo,We=!1,Vt=!1,ft=new rt,nn=new F,Rt=new Lt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function xe(){return Y===null?_e:1}let P=n;function Le(y,U){return t.getContext(y,U)}let Te,be,te,Qe,Ee,Pe,E,v,k,ee,Q,le,he,$,j,ce,Re,N,K,ie,oe,pe,ve;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let U="webgl2";if(P=Le(U,y),P===null)throw Le(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(y){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ge("WebGLRenderer: "+y.message),y}function He(){Te=new IL(P),Te.init(),oe=new f3(P,Te),be=new vL(P,Te,e,oe),te=new u3(P,Te),be.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),I=P.createFramebuffer(),O=P.createFramebuffer(),z=P.createFramebuffer(),Qe=new NL(P),Ee=new $2,Pe=new d3(P,Te,te,Ee,be,oe,Qe),E=new CL(b),v=new Pd(P),pe=new _L(P,v),k=new PL(P,v,Qe,pe),ee=new FL(P,k,v,pe,Qe),N=new UL(P,be,Pe),j=new yL(Ee),Q=new J2(b,E,Te,be,pe,j),le=new g3(b,Ee),he=new Q2,$=new r3(Te),Re=new gL(b,E,te,ee,L,l),ce=new h3(b,ee,be),ve=new _3(P,Qe,be,te),K=new xL(P,Te,Qe),ie=new DL(P,Te,Qe),Qe.programs=Q.programs,b.capabilities=be,b.extensions=Te,b.properties=Ee,b.renderLists=he,b.shadowMap=ce,b.state=te,b.info=Qe}x!==sn&&(w=new OL(x,t.width,t.height,o,i,r));let se=new hh(b,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=Te.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Te.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y===void 0||y===_e||(_e=y,this.setSize(Ae,Fe,!1))},this.getSize=function(y){return y.set(Ae,Fe)},this.setSize=function(y,U,Z=!0){if(se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=y,Fe=U,t.width=Math.floor(y*_e),t.height=Math.floor(U*_e),Z===!0&&(t.style.width=y+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Ae*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(y,U,Z){Ae=y,Fe=U,_e=Z,t.width=Math.floor(y*Z),t.height=Math.floor(U*Z),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(x===sn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ge)},this.getViewport=function(y){return y.copy(ke)},this.setViewport=function(y,U,Z,V){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,U,Z,V),te.viewport(ge.copy(ke).multiplyScalar(xe()).round())},this.getScissor=function(y){return y.copy(at)},this.setScissor=function(y,U,Z,V){y.isVector4?at.set(y.x,y.y,y.z,y.w):at.set(y,U,Z,V),te.scissor(we.copy(at).multiplyScalar(xe()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(y){te.setScissorTest(gt=y)},this.setOpaqueSort=function(y){qe=y},this.setTransparentSort=function(y){xt=y},this.getClearColor=function(y){return y.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let V=0;if(y){let H=!1;if(Y!==null){let ue=Y.texture.format;H=m.has(ue)}if(H){let ue=Y.texture.type,Ce=g.has(ue),de=Re.getClearColor(),Se=Re.getClearAlpha(),Oe=de.r,Xe=de.g,it=de.b;Ce?(S[0]=Oe,S[1]=Xe,S[2]=it,S[3]=Se,P.clearBufferuiv(P.COLOR,0,S)):(T[0]=Oe,T[1]=Xe,T[2]=it,T[3]=Se,P.clearBufferiv(P.COLOR,0,T))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),w!==null&&w.dispose(),Re.dispose(),he.dispose(),$.dispose(),Pe.dispose(),Ee.dispose(),E.dispose(),ee.dispose(),k.dispose(),pe.dispose(),ve.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Nh),se.removeEventListener("sessionend",Uh),Vi.stop()};function Ke(y){y.preventDefault(),mr("WebGLRenderer: Context Lost."),C=!0}function Ne(){mr("WebGLRenderer: Context Restored."),C=!1;let y=Qe.autoReset,U=ce.enabled,Z=ce.autoUpdate,V=ce.needsUpdate,H=ce.type;He(),Qe.autoReset=y,ce.enabled=U,ce.autoUpdate=Z,ce.needsUpdate=V,ce.type=H}function ye(y){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $e(y){let U=y.target;U.removeEventListener("dispose",$e),It(U)}function It(y){wn(y),Ee.remove(y)}function wn(y){let U=Ee.get(y).programs;U!==void 0&&(U.forEach(function(Z){Q.releaseProgram(Z)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,V,H,ue){U===null&&(U=q);let Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=z1(y,U,Z,V,H);te.setMaterial(V,Ce);let Se=Z.index,Oe=1;if(V.wireframe===!0){if(Se=k.getWireframeAttribute(Z),Se===void 0)return;Oe=2}let Xe=Z.drawRange,it=Z.attributes.position,De=Xe.start*Oe,tt=(Xe.start+Xe.count)*Oe;ue!==null&&(De=Math.max(De,ue.start*Oe),tt=Math.min(tt,(ue.start+ue.count)*Oe)),Se!==null?(De=Math.max(De,0),tt=Math.min(tt,Se.count)):it!=null&&(De=Math.max(De,0),tt=Math.min(tt,it.count));let Tt=tt-De;if(Tt<0||Tt===1/0)return;pe.setup(H,V,de,Z,Se);let _t,pt=K;if(Se!==null&&(_t=v.get(Se),pt=ie,pt.setIndex(_t)),H.isMesh)V.wireframe===!0?(te.setLineWidth(V.wireframeLinewidth*xe()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(H.isLine){let Ht=V.linewidth;Ht===void 0&&(Ht=1),te.setLineWidth(Ht*xe()),H.isLineSegments?pt.setMode(P.LINES):H.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else H.isPoints?pt.setMode(P.POINTS):H.isSprite&&pt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,Ie=H._multiDrawCounts,Kt=H._multiDrawCount,ct=Se?v.get(Se).bytesPerElement:1,Hi=Ee.get(V).currentProgram.getUniforms();for(let Wt=0;Wt<Kt;Wt++)Hi.setValue(P,"_gl_DrawID",Wt),pt.render(Ht[Wt]/ct,Ie[Wt])}else if(H.isInstancedMesh)pt.renderInstances(De,Tt,H.count);else if(Z.isInstancedBufferGeometry){let Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Ht);pt.renderInstances(De,Tt,Ie)}else pt.render(De,Tt)};function Dh(y,U,Z,V){D!==null&&y.isNodeMaterial&&D.setObject(V,y),We===!0&&j.setState(y,Z,!1),y.transparent===!0&&y.side===xn&&y.forceSinglePass===!1?(y.side=zt,y.needsUpdate=!0,tr(y,U,V),y.side=Di,y.needsUpdate=!0,tr(y,U,V),y.side=xn):tr(y,U,V)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),D!==null&&D.renderStart(y,U,Z),M=$.get(Z),M.init(U),_.push(M),Z.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),y!==Z&&y.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,We=j.init(this.clippingPlanes,Vt),We===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(M.state.shadowsArray,Z,U);let V=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ue=H.material;if(ue)if(Array.isArray(ue))for(let Ce=0;Ce<ue.length;Ce++){let de=ue[Ce];Dh(de,Z,U,H),V.add(de)}else Dh(ue,Z,U,H),V.add(ue)}),M=_.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(y,U,Z=null){let V=this.compile(y,U,Z);return new Promise(H=>{function ue(){if(V.forEach(function(Ce){let Se=Ee.get(Ce).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Ce)}),V.size===0){H(y);return}setTimeout(ue,10)}Te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ul=null;function O1(y){Ul&&Ul(y)}function Nh(){Vi.stop()}function Uh(){Vi.start()}let Vi=new B0;Vi.setAnimationLoop(O1),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(y){Ul=y,se.setAnimationLoop(y),y===null?Vi.stop():Vi.start()},se.addEventListener("sessionstart",Nh),se.addEventListener("sessionend",Uh),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(y,U);let Z=se.enabled===!0&&se.isPresenting===!0,V=w!==null&&(Y===null||Z)&&w.begin(b,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,U,Y),M=$.get(y,_.length),M.init(U),M.state.textureUnits=Pe.getTextureUnits(),_.push(M),ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Et.setFromArrayCamera(U):Je.setFromProjectionMatrix(ft,gn,U.reversedDepth),Vt=this.localClippingEnabled,We=j.init(this.clippingPlanes,Vt),R=he.get(y,p.length),R.init(),p.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=b.xr.getDepthSensingMesh();Ce!==null&&Fl(Ce,U,-1/0,b.sortObjects)}Fl(y,U,0,b.sortObjects),R.finish(),D!==null&&D.updateLights(M.state.lightsArray),b.sortObjects===!0&&R.sort(qe,xt),ae=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ae&&Re.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),We===!0&&j.beginShadows();let H=M.state.shadowsArray;if(ce.render(H,y,U),We===!0&&j.endShadows(),(V&&w.hasRenderPass())===!1){let Ce=R.opaque,de=R.transmissive;if(M.setupLights(),U.isArrayCamera){let Se=U.cameras;if(de.length>0)for(let Oe=0,Xe=Se.length;Oe<Xe;Oe++){let it=Se[Oe];Bh(Ce,de,y,it)}ae&&Re.render(y);for(let Oe=0,Xe=Se.length;Oe<Xe;Oe++){let it=Se[Oe];Fh(R,y,it,it.viewport)}}else de.length>0&&Bh(Ce,de,y,U),ae&&Re.render(y),Fh(R,y,U)}Y!==null&&B===0&&(Pe.updateMultisampleRenderTarget(Y),Pe.updateRenderTargetMipmap(Y)),V&&w.end(b),y.isScene===!0&&y.onAfterRender(b,y,U),pe.resetDefaultState(),X=-1,ne=null,_.pop(),_.length>0?(M=_[_.length-1],Pe.setTextureUnits(M.state.textureUnits),We===!0&&j.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,D!==null&&D.renderEnd()};function Fl(y,U,Z,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Ce=U.isArrayCamera?Et:Je;if(!y.frustumCulled||y.intersectsFrustum(Ce)){V&&Rt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ft);let de=ee.update(y),Se=y.material;Se.visible&&R.push(y,de,Se,Z,Rt.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=U.isArrayCamera?Et:Je;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let de=ee.update(y),Se=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Rt.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Rt.copy(de.boundingSphere.center)),Rt.applyMatrix4(y.matrixWorld).applyMatrix4(ft)),Array.isArray(Se)){let Oe=de.groups;for(let Xe=0,it=Oe.length;Xe<it;Xe++){let De=Oe[Xe],tt=Se[De.materialIndex];tt&&tt.visible&&R.push(y,de,tt,Z,Rt.z,De,U)}}else Se.visible&&R.push(y,de,Se,Z,Rt.z,null,U)}}}let ue=y.children;for(let Ce=0,de=ue.length;Ce<de;Ce++)Fl(ue[Ce],U,Z,V)}function Fh(y,U,Z,V){let{opaque:H,transmissive:ue,transparent:Ce}=y;M.setupLightsView(Z),We===!0&&j.setGlobalState(b.clippingPlanes,Z),V&&te.viewport(ge.copy(V)),H.length>0&&ia(H,U,Z),ue.length>0&&ia(ue,U,Z),Ce.length>0&&ia(Ce,U,Z),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Bh(y,U,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let De=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:De?Nn:sn,minFilter:is,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ue=M.state.transmissionRenderTarget[V.id],Ce=V.viewport||ge;ue.setSize(Ce.z*b.transmissionResolutionScale,Ce.w*b.transmissionResolutionScale);let de=b.getRenderTarget(),Se=b.getActiveCubeFace(),Oe=b.getActiveMipmapLevel();b.setRenderTarget(ue),b.getClearColor(J),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),ae&&Re.render(Z);let Xe=b.toneMapping;b.toneMapping=Yn;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),We===!0&&j.setGlobalState(b.clippingPlanes,V),ia(y,Z,V),Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue),Te.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let tt=0,Tt=U.length;tt<Tt;tt++){let _t=U[tt],{object:pt,geometry:Ht,material:Ie,group:Kt}=_t;if(Ie.side===xn&&pt.layers.test(V.layers)){let ct=Ie.side;Ie.side=zt,Ie.needsUpdate=!0,Oh(pt,Z,V,Ht,Ie,Kt),Ie.side=ct,Ie.needsUpdate=!0,De=!0}}De===!0&&(Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue))}b.setRenderTarget(de,Se,Oe),b.setClearColor(J,fe),it!==void 0&&(V.viewport=it),b.toneMapping=Xe}function ia(y,U,Z){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ue=y.length;H<ue;H++){let Ce=y[H],{object:de,geometry:Se,group:Oe}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&V!==null&&(Xe=V),de.layers.test(Z.layers)&&Oh(de,U,Z,Se,Xe,Oe)}}function Oh(y,U,Z,V,H,ue){D!==null&&H.isNodeMaterial&&D.setObject(y,H),y.onBeforeRender(b,U,Z,V,H,ue),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(b,U,Z,V,y,ue),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=zt,H.needsUpdate=!0,b.renderBufferDirect(Z,U,V,H,y,ue),H.side=Di,H.needsUpdate=!0,b.renderBufferDirect(Z,U,V,H,y,ue),H.side=xn):b.renderBufferDirect(Z,U,V,H,y,ue),y.onAfterRender(b,U,Z,V,H,ue)}function kh(y){let U=0;for(let Z of y)Z.texture!==null&&U++;return U}function tr(y,U,Z){U.isScene!==!0&&(U=q);let V=Ee.get(y),H=M.state.lights,ue=M.state.shadowsArray,Ce=H.state.version,de=Q.getParameters(y,H.state,ue,U,Z,M.state.lightProbeGridArray),Se=Q.getProgramCacheKey(de),Oe=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=E.get(y.envMap||V.environment,Xe),V.envMapRotation=V.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",$e),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let it=Oe.get(Se);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Ce)return Gh(y,de),it}else de.uniforms=Q.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,Z,de),y.onBeforeCompile(de,b),it=Q.acquireProgram(de,Se),Oe.set(Se,it),V.uniforms=de.uniforms;let De=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(De.clippingPlanes=j.uniform),Gh(y,de),V.needsLights=V1(y),V.lightsStateVersion=Ce,V.needsLights&&(De.ambientLightColor.value=H.state.ambient,De.sunLights.value=H.state.sun,De.sunLightShadows.value=H.state.sunShadow,De.directionalLights.value=H.state.directional,De.directionalLightShadows.value=H.state.directionalShadow,De.spotLights.value=H.state.spot,De.spotLightShadows.value=H.state.spotShadow,De.rectAreaLights.value=H.state.rectArea,De.ltc_1.value=H.state.rectAreaLTC1,De.ltc_2.value=H.state.rectAreaLTC2,De.pointLights.value=H.state.point,De.pointLightShadows.value=H.state.pointShadow,De.hemisphereLights.value=H.state.hemi,De.sunShadowMatrix.value=H.state.sunShadowMatrix,De.sunShadowCascade.value=H.state.sunShadowCascade,De.directionalShadowMatrix.value=H.state.directionalShadowMatrix,De.spotLightMatrix.value=H.state.spotLightMatrix,De.spotLightMap.value=H.state.spotLightMap,De.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=kh(M.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function k1(y,U,Z,V,H){let ue=Ee.get(y),Ce=ue.currentProgram.id+","+V+","+H,de=ue.programVariants.get(Ce);return de===void 0?(de=tr(y,U,Z),ue.programVariants.set(Ce,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=H),de}function zh(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Gh(y,U){let Z=Ee.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function z1(y,U,Z,V,H){U.isScene!==!0&&(U=q),Pe.resetTextureUnits();let ue=U.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,de=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:st.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=E.get(V.envMap||Ce,Se),Xe=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!Z.morphAttributes.position,tt=!!Z.morphAttributes.normal,Tt=!!Z.morphAttributes.color,_t=Yn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_t=b.toneMapping);let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ht=pt!==void 0?pt.length:0,Ie=Ee.get(V),Kt=M.state.lights;if(We===!0&&(Vt===!0||y!==ne)){let vt=y===ne&&V.id===X;j.setState(V,y,vt)}let ct=!1,Hi=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Kt.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Oe||V.fog===!0&&Ie.fog!==ue||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==j.numPlanes||Ie.numIntersection!==j.numIntersection)||Ie.vertexAlphas!==Xe||Ie.vertexTangents!==it||Ie.morphTargets!==De||Ie.morphNormals!==tt||Ie.morphColors!==Tt||Ie.morphTargetsCount!==Ht||Ie.numLightProbeGrids!==kh(M.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==de||Ie.toneMapping!==_t)&&(Hi=!0):(ct=!0,Ie.__version=V.version);let Wt=Ie.currentProgram;(ct===!0||Hi===!0)&&(Wt=Hi===!0?k1(V,U,H,de,_t):tr(V,U,H),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Wt,Ie));let sa=!1,yi=!1,Wi=!1,lt=Wt.getUniforms(),Bt=Ie.uniforms;if(te.useProgram(Wt.program)&&(sa=!0,yi=!0,Wi=!0),V.id!==X&&(X=V.id,yi=!0),sa||ne!==y){te.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(P,"projectionMatrix",y.projectionMatrix),lt.setValue(P,"viewMatrix",y.matrixWorldInverse);let Nt=lt.map.cameraPosition;Nt!==void 0&&Nt.setValue(P,nn.setFromMatrixPosition(y.matrixWorld)),be.logarithmicDepthBuffer&&lt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,yi=!0,Wi=!0)}if(Ie.needsLights&&(Kt.state.sunShadowMap.length>0&&lt.setValue(P,"sunShadowMap",Kt.state.sunShadowMap,Pe),Kt.state.directionalShadowMap.length>0&&lt.setValue(P,"directionalShadowMap",Kt.state.directionalShadowMap,Pe),Kt.state.spotShadowMap.length>0&&lt.setValue(P,"spotShadowMap",Kt.state.spotShadowMap,Pe),Kt.state.pointShadowMap.length>0&&lt.setValue(P,"pointShadowMap",Kt.state.pointShadowMap,Pe)),H.isSkinnedMesh){lt.setOptional(P,H,"bindMatrix"),lt.setOptional(P,H,"bindMatrixInverse");let vt=H.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),lt.setValue(P,"boneTexture",vt.boneTexture,Pe))}H.isBatchedMesh&&(lt.setOptional(P,H,"batchingTexture"),lt.setValue(P,"batchingTexture",H._matricesTexture,Pe),lt.setOptional(P,H,"batchingIdTexture"),lt.setValue(P,"batchingIdTexture",H._indirectTexture,Pe),lt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(P,"batchingColorTexture",H._colorsTexture,Pe));let Tn=Z.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&N.update(H,Z,Wt),(yi||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,lt.setValue(P,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Bt.envMapIntensity.value=U.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=v3()),yi){if(lt.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&G1(Bt,Wi),ue&&V.fog===!0&&le.refreshFogUniforms(Bt,ue),le.refreshMaterialUniforms(Bt,V,_e,Fe,M.state.transmissionRenderTarget[y.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let vt=A,Nt=0;for(let On of M.state.lightProbeGridArray)On.texture!==null&&(vt.textures[Nt]=On.texture,vt.min[Nt]=On.boundingBox.min,vt.max[Nt]=On.boundingBox.max,vt.resolution[Nt]=On.resolution,vt.intensity[Nt]=On.intensity,Nt++);for(let On in vt)vt[On].length=Nt;Bt.probesSH.value=vt.textures,Bt.probesMin.value=vt.min,Bt.probesMax.value=vt.max,Bt.probesResolution.value=vt.resolution,Bt.probesIntensity.value=vt.intensity}qs.upload(P,zh(Ie),Bt,Pe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(P,zh(Ie),Bt,Pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(P,"center",H.center),lt.setValue(P,"modelViewMatrix",H.modelViewMatrix),lt.setValue(P,"normalMatrix",H.normalMatrix),lt.setValue(P,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let vt=V.uniformsGroups;for(let Nt=0,On=vt.length;Nt<On;Nt++){let Hh=vt[Nt];ve.update(Hh,Wt),ve.bind(Hh,Wt)}}return Wt}function G1(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function V1(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,U,Z){let V=Ee.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ee.get(y.texture).__webglTexture=U,Ee.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Z=Ee.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){Y=y,W=U,B=Z;let V=null,H=!1,ue=!1;if(y){let de=Ee.get(y);if(de.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),ge.copy(y.viewport),we.copy(y.scissor),ze=y.scissorTest,te.viewport(ge),te.scissor(we),te.setScissorTest(ze),X=-1;return}else if(de.__webglFramebuffer===void 0)Pe.setupRenderTarget(y);else if(de.__hasExternalTextures)Pe.rebindTextures(y,Ee.get(y.texture).__webglTexture,Ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(de.__boundDepthTexture!==Xe){if(Xe!==null&&Ee.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(y)}}let Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ue=!0);let Oe=Ee.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?V=Oe[U][Z]:V=Oe[U],H=!0):y.samples>0&&Pe.useMultisampledRTT(y)===!1?V=Ee.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[Z]:V=Oe,ge.copy(y.viewport),we.copy(y.scissor),ze=y.scissorTest}else ge.copy(ke).multiplyScalar(_e).round(),we.copy(at).multiplyScalar(_e).round(),ze=gt;if(Z!==0&&(V=I),te.bindFramebuffer(P.FRAMEBUFFER,V)&&te.drawBuffers(y,V),te.viewport(ge),te.scissor(we),te.setScissorTest(ze),H){let de=Ee.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,Z)}else if(ue){let de=U;for(let Se=0;Se<y.textures.length;Se++){let Oe=Ee.get(y.textures[Se]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,Z,de)}}else if(y!==null&&Z!==0){let de=Ee.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,Z)}X=-1};function Vh(y){let U=Ee.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=be.textureFormatReadable(y.format),U.__typeReadable=be.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,V,H,ue,Ce,de=0){if(!(y&&y.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se){let Oe=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Se);try{let Xe=y.textures[de],it=Xe.format,De=Xe.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de);let tt=Vh(Xe);if(tt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&Z>=0&&Z<=y.height-H&&P.readPixels(U,Z,V,H,oe.convert(it),oe.convert(De),ue)}finally{te.bindFramebuffer(P.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,V,H,ue,Ce,de=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se)if(U>=0&&U<=y.width-V&&Z>=0&&Z<=y.height-H){let Oe=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Se);let Xe=y.textures[de],it=Xe.format,De=Xe.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de);let tt=Vh(Xe);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Tt),P.bufferData(P.PIXEL_PACK_BUFFER,ue.byteLength,P.STREAM_READ),P.readPixels(U,Z,V,H,oe.convert(it),oe.convert(De),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(P.READ_FRAMEBUFFER,Oe);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await o0(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ue),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Tt),P.deleteSync(_t),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){let V=Math.pow(2,-Z),H=Math.floor(y.image.width*V),ue=Math.floor(y.image.height*V),Ce=U!==null?U.x:0,de=U!==null?U.y:0;Pe.setTexture2D(y,0),te.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Ce,de,H,ue),te.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,V=null,H=0,ue=0){let Ce,de,Se,Oe,Xe,it,De,tt,Tt,_t=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(Z!==null)Ce=Z.max.x-Z.min.x,de=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Xe=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let lt=Math.pow(2,-H);Ce=Math.floor(y.width*lt),de=Math.floor(y.height*lt),y.isDataArrayTexture?Se=_t.depth:y.isData3DTexture?Se=Math.floor(_t.depth*lt):Se=1,Oe=0,Xe=0,it=0}V!==null?(De=V.x,tt=V.y,Tt=V.z):(De=0,tt=0,Tt=0);let pt=oe.convert(U.format),Ht=oe.convert(U.type),Ie;U.isData3DTexture?(Pe.setTexture3D(U,0),Ie=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Pe.setTexture2DArray(U,0),Ie=P.TEXTURE_2D_ARRAY):(Pe.setTexture2D(U,0),Ie=P.TEXTURE_2D),te.activeTexture(P.TEXTURE0),te.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),te.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),te.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Kt=te.getParameter(P.UNPACK_ROW_LENGTH),ct=te.getParameter(P.UNPACK_IMAGE_HEIGHT),Hi=te.getParameter(P.UNPACK_SKIP_PIXELS),Wt=te.getParameter(P.UNPACK_SKIP_ROWS),sa=te.getParameter(P.UNPACK_SKIP_IMAGES);te.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),te.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),te.pixelStorei(P.UNPACK_SKIP_IMAGES,it);let yi=y.isDataArrayTexture||y.isData3DTexture,Wi=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let lt=Ee.get(y),Bt=Ee.get(U),Tn=Ee.get(lt.__renderTarget),vt=Ee.get(Bt.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,Tn.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Nt=0;Nt<Se;Nt++)yi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(y).__webglTexture,H,it+Nt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,ue,Tt+Nt)),P.blitFramebuffer(Oe,Xe,Oe+Ce,Xe+de,De,tt,De+Ce,tt+de,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ee.has(y)){let lt=Ee.get(y),Bt=Ee.get(U);te.bindFramebuffer(P.READ_FRAMEBUFFER,O),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let Tn=0;Tn<Se;Tn++)yi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.__webglTexture,H,it+Tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,H),Wi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,ue,Tt+Tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,ue),H!==0?P.blitFramebuffer(Oe,Xe,Oe+Ce,Xe+de,De,tt,De+Ce,tt+de,P.COLOR_BUFFER_BIT,P.NEAREST):Wi?P.copyTexSubImage3D(Ie,ue,De,tt,Tt+Tn,Oe,Xe,Ce,de):P.copyTexSubImage2D(Ie,ue,De,tt,Oe,Xe,Ce,de);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Wi?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Ie,ue,De,tt,Tt,Ce,de,Se,pt,Ht,_t.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,ue,De,tt,Tt,_t.width,_t.height,Se,pt,_t.data):P.texSubImage3D(Ie,ue,De,tt,Tt,Ce,de,Se,pt,Ht,_t):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ue,De,tt,Ce,de,pt,Ht,_t.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ue,De,tt,_t.width,_t.height,pt,_t.data):P.texSubImage2D(P.TEXTURE_2D,ue,De,tt,Ce,de,pt,Ht,_t);te.pixelStorei(P.UNPACK_ROW_LENGTH,Kt),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ct),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Hi),te.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),te.pixelStorei(P.UNPACK_SKIP_IMAGES,sa),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(Ie),te.unbindTexture()},this.initRenderTarget=function(y){Ee.get(y).__webglFramebuffer===void 0&&Pe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Pe.setTextureCube(y,0):y.isData3DTexture?Pe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Pe.setTexture2DArray(y,0):Pe.setTexture2D(y,0),te.unbindTexture()},this.resetState=function(){W=0,B=0,Y=null,te.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function pi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new mt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let L in u.attributes){if(!n.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+L+'" attribute exists among all geometries, or in none of them.'),null;r[L]===void 0&&(r[L]=[]),r[L].push(u.attributes[L]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let L in u.morphAttributes){if(!i.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[L].length!==s[0].morphAttributes[L].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+L+'" morph attribute.'),null;a[L]===void 0&&(a[L]=[]),a[L].push(u.morphAttributes[L]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let L;if(t)L=u.index.count;else if(u.attributes.position!==void 0)L=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,L,h),c+=L}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let L=0;L<f.count;++L)u.push(f.getX(L)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=K0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let L=K0(f);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(L)}}}return l}function K0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?en:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new At(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let L=0;L<t;L++){let x=h.getComponent(d,L);o.setComponent(d+u,L,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var y3=new Float64Array(1),L6=new Int32Array(y3.buffer);var uh=["#e8483f","#2f7fe0","#f2b32c","#1f9d6b","#d9559b","#19a7b8","#7d5ae0","#f07f2a","#c02f55","#7fb52e","#3a55b5","#12766f","#b06a2c","#9a3fa8","#2aa7a0","#f0a01e","#8a4fd0","#e0452f","#3f8fe8","#ef6a3a","#cfa21a","#2c9e52","#4a63d8","#e25a86","#b8392f","#4b8fc0","#5aa53a","#d98a1c"],J0=new rt,M3=new _n,$0=new cn;function j0(s){let e=[],t=s%14,n=new Ue(uh[s]),i=(T,A,R=0,M=0,p=0,_=1,w=_,b=_,C=0,D=0,I=0)=>{T=T.index?T.toNonIndexed():T;for(let B in T.attributes)["position","normal"].includes(B)||T.deleteAttribute(B);$0.setFromEuler(M3.set(C,D,I)),J0.compose(new F(R,M,p),$0,new F(_,w,b)),T.applyMatrix4(J0);let O=new Ue(A),z=T.attributes.position.count,W=new Float32Array(z*3);for(let B=0;B<z;B++)W[B*3]=O.r,W[B*3+1]=O.g,W[B*3+2]=O.b;T.setAttribute("color",new At(W,3)),e.push(T)},r=(T=12)=>new ji(1,T,Math.max(6,T*.7|0)),a=(T=8)=>new ui(1,1,T),o=(T=1,A=1,R=12)=>new un(T,A,1,R),l=n.clone().multiplyScalar(.55),c=n.clone().lerp(new Ue("#fff"),.45);i(o(1.25,1.35,24),l,0,.16,0,1,.32,1),i(o(1.12,1.2,24),c,0,.36,0,1,.1,1),i(new Vs([[1.1,.4],[1.08,.6],[.95,1.1],[.78,1.7],[.6,2.15],[.42,2.45]].map(T=>new Be(...T)),18),n),i(new Vs([[1.13,.4],[1.12,.62]].map(T=>new Be(...T)),18),c);let h=s<14?"#fff3dc":"#ffd873";i(new Cr(.5,.19,8,16),h,0,2.34,.02,1,1,1.15,Math.PI/2),i(new ut(.3,.85,.14),h,.34,1.93,.66,1,1,1,-.35,.2,.12),i(o(.06,.06,6),"#7a4d2a",1.18,1.7,.35,1,3,1,0,0,-.06),i(r(8),n,.98,1.65,.38,.24),i(new ut(.34,.42,.34),"#ffc95a",1.32,2.85,.62),i(a(4),"#3a2c25",1.32,3.14,.62,.3,.22,.3,0,.78),i(new ut(1,1,.5),"#6d4a33",0,1.65,-.82,1,1,1,.18),i(o(.2,.2,8),c,0,2.25,-.78,1,1.15,1,0,0,Math.PI/2);let u=3.12,d=(T,A=.82,R=.76,M=.78)=>i(r(18),T,0,u,0,A,R,M),f=(T=.3,A=.12,R=.68,M=.105,p="#15131c")=>{for(let _ of[-1,1])i(r(8),p,_*T,u+A,R,M),i(r(6),"#ffffff",_*T+.04,u+A+.05,R+M*.75,M*.34)},L=(T,A=.36,R=.28,M=.42,p=-.2,_="#1d1820",w=.68)=>{i(r(12),T,0,u+p,w,A,R,M),i(r(8),_,0,u+p+R*.45,w+M*.86,A*.36,R*.36,.12)},x=(T,A,R=.48,M=.72,p=.27,_=.62,w=.28)=>{for(let b of[-1,1])i(a(8),T,b*R,u+M,0,p,_,p*.7,0,0,-b*w),i(a(6),A,b*R,u+M-.04,.1,p*.55,_*.66,p*.4,0,0,-b*w)},m=(T,A,R=.6,M=.6,p=.27)=>{for(let _ of[-1,1])i(r(10),T,_*R,u+M,0,p,p,p*.6),i(r(8),A,_*R,u+M,.1,p*.6,p*.6,p*.4)},g=(T,A,R)=>{for(let M of[-1,1])if(R){i(o(.09,.1,6),T,M*.62,u+.62,0,1,.7,1,0,0,-M*1.1),i(r(10),T,M*1.15,u+1,0,.5,.34,.13,0,0,M*.35);for(let p=0;p<4;p++)i(a(5),T,M*(.8+p*.26),u+1.32+p*.05,0,.09,.42,.09,0,0,-M*(.1+p*.16))}else i(o(.07,.1,6),T,M*.42,u+1.02,-.05,1,.9,1,0,0,-M*.35),i(o(.05,.08,6),T,M*.72,u+1.66,-.05,1,.62,1,0,0,-M*.2),i(o(.05,.07,6),T,M*.75,u+1.2,.05,1,.5,1,.3,0,-M*1),i(o(.045,.06,6),T,M*.42,u+1.5,.1,1,.45,1,.5,0,M*.35)};[()=>{d("#e2762c"),i(r(12),"#fff4e6",0,u-.2,.32,.62,.42,.48),L("#fff4e6",.26,.22,.5),f(),x("#e2762c","#40221a")},()=>{d("#80543a",.86,.8,.8),L("#c89a72",.38,.3,.34),f(.3,.14,.68),m("#80543a","#c89a72")},()=>{d("#8b6a4c",.86,.82,.76);for(let T of[-1,1])i(r(14),"#f6e6c8",T*.33,u+.08,.5,.37,.4,.3),i(r(10),"#f2a81f",T*.33,u+.1,.72,.2,.2,.12),i(r(8),"#17131c",T*.33,u+.1,.8,.115),i(a(6),"#6e5139",T*.5,u+.76,.05,.2,.5,.16,0,0,-T*.45);i(a(6),"#e8912b",0,u-.16,.82,.13,.34,.13,2.6)},()=>{d("#b07a4e",.72,.74,.76),L("#e5c6a0",.3,.27,.48,-.22),f(.34,.14,.6);for(let T of[-1,1])i(r(8),"#b07a4e",T*.8,u+.4,-.05,.36,.15,.13,0,0,T*.3);g("#ead9bb")},()=>{d("#d9cbbd",.76,.74,.74),L("#fffaf2",.28,.22,.26,-.2,"#e58b96"),f(.32,.12,.62);for(let T of[-1,1])i(r(12),"#d9cbbd",T*.3,u+1.22,-.05,.19,.76,.13,0,0,-T*.14),i(r(8),"#f0a9ab",T*.3,u+1.22,.05,.1,.58,.08,0,0,-T*.14)},()=>{d("#232b42",.8,.78,.76);for(let T of[-1,1])i(r(14),"#fdfcf7",T*.27,u-.02,.38,.36,.48,.42);f(.28,.1,.77,.1),i(a(8),"#f59a22",0,u-.14,.98,.17,.44,.13,1.57)},()=>{d("#7e8796",.8,.76,.78),i(r(12),"#eef1f5",0,u-.24,.3,.66,.42,.5),L("#eef1f5",.27,.24,.52),f(.3,.14,.66,.1,"#2a3a55"),x("#7e8796","#3b4250",.46,.74,.27,.66,.18)},()=>{d("#cfa169",.82,.76,.76),L("#fff1dc",.34,.24,.26,-.22,"#8a4a3c"),f(.32,.12,.64,.11,"#2f4a24"),x("#cfa169","#5a3d28",.5,.72,.26,.58,.24);for(let T of[-1,1])i(a(5),"#241a18",T*.63,u+1.16,0,.06,.36,.06,0,0,-T*.24),i(a(6),"#fff1dc",T*.78,u-.3,.1,.24,.5,.2,0,0,T*2.4)},()=>{d("#f5f3ec",.84,.76,.8),L("#ffffff",.36,.28,.44),f(.28,.14,.7),m("#f5f3ec","#d8d2c8",.58,.58,.24)},()=>{d("#f3f1ec",.78,.74,.78);for(let T of[-1,1])i(r(12),"#23222a",T*.36,u+.1,.2,.24,.62,.64,0,0,-T*.12);L("#f3f1ec",.27,.24,.5),f(.36,.12,.79,.1,"#fff");for(let T of[-1,1])i(r(8),"#15131c",T*.36,u+.12,.86,.065);m("#23222a","#f3f1ec",.6,.52,.2)},()=>{d("#9a8571",.72,.76,.78),L("#d9c9b4",.31,.28,.46,-.24),f(.33,.14,.62);for(let T of[-1,1]){for(let A=0;A<5;A++)i(r(8),A%2?"#5d4b3e":"#7b6553",T*(.3+A*.13),u+.78+Math.sin(A*.62)*.62,-.1-A*.2,.2-A*.025);i(r(8),"#9a8571",T*.78,u+.22,-.05,.3,.13,.12,0,0,-T*.3)}i(a(6),"#e9dfd0",0,u-.72,.62,.18,.5,.14,Math.PI)},()=>{d("#b4502a",.76,.74,.74),L("#ffe9d2",.3,.24,.28),f(.32,.14,.62,.12),x("#b4502a","#8a3518",.42,.76,.18,.66,.12),i(r(12),"#c4602f",0,1.9,-1.2,.42,1,.42,-.25),i(r(12),"#d8763c",0,2.95,-1.42,.5,.55,.45)},()=>{for(let T=0;T<46;T++){let A=T*2.399,R=1-T/46*1.25,M=Math.sqrt(Math.max(0,1-R*R)),p=Math.cos(A)*M,_=Math.sin(A)*M;if(_>.45&&R<.7)continue;let w=new F(p,R,_-.15).normalize(),b=a(5),C=new cn().setFromUnitVectors(new F(0,1,0),w),D=new _n().setFromQuaternion(C);i(b,T%3?"#5b4335":"#8d6b52",w.x*.86,u+w.y*.82,w.z*.8,.13,.52,.13,D.x,D.y,D.z)}d("#6b4f3e",.8,.76,.72),i(r(14),"#ecd0ab",0,u-.06,.26,.62,.56,.52),L("#ecd0ab",.22,.2,.46,-.16),f(.27,.1,.7)},()=>{d("#6a4b3a",.72,.74,.76),L("#94705a",.4,.33,.52,-.24,"#2a1d18"),f(.36,.2,.58);for(let T of[-1,1])i(r(8),"#6a4b3a",T*.74,u+.26,-.1,.3,.14,.12,0,0,-T*.2);g("#dcc39b",0,!0)}][t]();let S=pi(e);return S.computeBoundingSphere(),S}var{min:Ct,max:Fn,abs:Ln,sin:Dt,cos:Js,PI:vn,sqrt:gl,exp:Li,floor:Kr,hypot:dh}=Math,Mt=(s,e,t)=>s+(e-s)*t,_i=(s,e=0,t=1)=>s<e?e:s>t?t:s,mi=(s,e,t)=>(t=_i((t-s)/(e-s)),t*t*(3-2*t)),xl=7,gi=()=>(xl=xl*16807%2147483647,xl/2147483647),os=(s,e)=>{let t=Dt(s*127.1+e*311.7)*43758.5453;return t-Kr(t)},fh=(s,e)=>{let t=Kr(s),n=Kr(e),i=s-t,r=e-n;return i=i*i*(3-2*i),r=r*r*(3-2*r),Mt(Mt(os(t,n),os(t+1,n),i),Mt(os(t,n+1),os(t+1,n+1),i),r)*2-1},Fi=(s,e)=>fh(s,e)*.55+fh(s*2.1+7,e*2.1)*.28+fh(s*4.3,e*4.3+3)*.17,b3={abend:["#1d2f6b","#7a5aa0","#ffb37a","#ffc59a","#8fa4e8","#5a4a78","#8f7fb0",.15,0,2.5],nacht:["#0a1238","#1c2f6e","#4a5fa8","#a9c0ff","#5f7bd8","#2c3560","#39498a",.9,.25,1.9],polar:["#060d2c","#12305e","#2f6f8f","#b8e6ff","#5b9fd0","#2a3a62","#2b4f7c",1,1,2],morgen:["#3f78c8","#f0a7a0","#ffe0a0","#ffe2b8","#b9d0ff","#a07a80","#e3b5b0",0,0,3.1]},vl=class{constructor(e,t={}){this.cv=e;let n=this.r=new pl({canvas:e,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Br,n.toneMappingExposure=1.12,n.shadowMap.enabled=!0,n.shadowMap.type=Qi,n.shadowMap.autoUpdate=!1,this.S=new vr,this.S.fog=new xr("#8f7fb0",140,560),this.K=new $t(36,16/9,1,1400),this.pos=new F(0,40,150),this.ziel=new F(0,30,0),this.sp=this.pos.clone(),this.sz=this.ziel.clone(),this.hemi=new Dr("#8fa4e8","#5a4a78",1.5),this.S.add(this.hemi);let i=this.sonne=new Fr("#ffc59a",2.5);i.position.set(-120,120,70),i.target.position.set(0,25,-10),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-150,right:150,top:120,bottom:-90,near:10,far:420}),i.shadow.bias=-.0012,i.shadow.normalBias=.6,this.S.add(i,i.target),this.himmel(),this.fig=new Map,this.uhr=0,this.modus="lobby",this.q=0,this.stufe=0,this.ft=[],this.partikel(),this.emo=[],this.zeit("abend",!0),this.groesse(),this.N=0,this.last=performance.now(),this.lauf=this.lauf.bind(this),requestAnimationFrame(this.lauf)}groesse(){let e=innerWidth,t=innerHeight,n=[1,.85,.7,.55][this.stufe]*Ct(1,1920/e)*Ct(devicePixelRatio||1,1920/e>1?1920/e:1);this.r.setPixelRatio(Fn(.4,n)),this.r.setSize(e,t,!1),this.K.aspect=e/t,this.K.updateProjectionMatrix(),this.k=1}himmel(){this.hu={o:{value:new Ue},m:{value:new Ue},h:{value:new Ue},st:{value:0},po:{value:0},t:{value:0}};let e=new ji(900,32,20),t=new dn({side:zt,depthWrite:!1,fog:!1,uniforms:this.hu,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 o,m,h;uniform float st,po,t;
   float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(h,m,smoothstep(-.02,.2,y));c=mix(c,o,smoothstep(.15,.6,y));
    if(st>.01){vec2 g=vec2(atan(n.x,-n.z)*60.,y*70.);vec2 i=floor(g);float r=hs(i);vec2 f=fract(g)-.5-(vec2(hs(i+3.),hs(i+7.))-.5)*.6;float s=smoothstep(.13,.0,length(f))*step(.86,r)*(.6+.4*sin(t*2.+r*90.));c+=s*st*smoothstep(.05,.3,y);}
    if(po>.01){float a=atan(n.x,-n.z);float w=ns(vec2(a*3.+t*.05,t*.04))*.22;float b=0.;for(int k=0;k<3;k++){float fk=float(k);float yy=y-.2-w-fk*.085;float ray=.45+.55*ns(vec2(a*24.+fk*9.+t*.25,fk));b+=smoothstep(0.,.02,yy)*exp(-max(yy,0.)*9.)*ray*(.8-fk*.2);}
     c+=po*b*mix(vec3(.1,.85,.55),vec3(.5,.3,.9),smoothstep(.25,.6,y))*.75;}
    gl_FragColor=vec4(c,1.);}`});this.S.add(new bt(e,t)),this.fern=[],[[-250,95,"#6f78b8",3],[-360,140,"#5c62a6",5],[-480,190,"#54568f",9]].forEach(([n,i,r,a],o)=>{let c=[],h=1500+o*300;for(let f=0;f<90;f++){let L=g=>{let S=(g/90-.5)*h;return[S,-30+i*(.45+.55*Ln(Fi(g*.11+a,a)*1.7+.25))*(1-Li(-((S/170)**2))*.35)]},x=L(f),m=L(f+1);c.push(x[0],-60,0,m[0],-60,0,m[0],m[1],0,x[0],-60,0,m[0],m[1],0,x[0],x[1],0)}let u=new mt;u.setAttribute("position",new nt(c,3));let d=new bt(u,new Ai({color:r,fog:!1}));d.position.z=n,this.fern.push(d),this.S.add(d)})}zeit(e,t){this.zn=e;let n=b3[e].map(i=>typeof i=="string"?new Ue(i):i);t||!this.zc?(this.zc=n.map(i=>i.clone?i.clone():i),this.zz=n):this.zz=n}zeitTakt(e){let t=1-Li(-e*.6);this.zz.forEach((f,L)=>{f.clone?this.zc[L].lerp(f,t):this.zc[L]=Mt(this.zc[L],f,t)});let[n,i,r,a,o,l,c,h,u,d]=this.zc;this.hu.o.value.copy(n),this.hu.m.value.copy(i),this.hu.h.value.copy(r),this.hu.st.value=h,this.hu.po.value=u,this.hu.t.value=this.uhr,this.sonne.color.copy(a),this.sonne.intensity=d,this.hemi.color.copy(o),this.hemi.groundColor.copy(l),this.S.fog.color.copy(c),this.fern.forEach((f,L)=>f.material.color.copy(i).lerp(c,.35+L*.22).multiplyScalar(.62+L*.12))}brett(e,t){this.B&&(this.S.remove(this.B),this.B.traverse(q=>{q.geometry&&q.geometry.dispose()})),this.N=e,this.felder=t,xl=11;let n=this.B=new Hn;this.S.add(n);let i=e<80?4:e<140?6:8,r=34,a=-56,o=q=>{let ae=_i((r-q)/(r-a+18));return 2+74*Math.pow(ae,1.12)};this.Yz=o;let l=[];l.push([-44,56],[-66,45]);for(let q=0;q<i;q++){let ae=q/(i-1),xe=Mt(66,15,Math.pow(ae,.9)),P=Mt(r,a,ae),Le=q%2?1:-1;for(let Te=0;Te<5;Te++){let be=Te/4;l.push([Le*Mt(-xe,xe,be)*-1*-1,P+(Te===0||Te===4?0:Dt(be*vn)*2.2)])}}let c=l.map(([q,ae])=>new F(q,0,ae));c.push(new F((i%2?1:-1)*4,0,-66),new F(0,0,-73));let h=new Er(c,!1,"centripetal"),u=1600,d=h.getSpacedPoints(u);d.forEach(q=>{q.y=q.z>r?Mt(2,1.2,_i((q.z-r)/20)):o(q.z)}),d[u].y=77,this.pts=d,this.M=u;let f=d.filter((q,ae)=>ae%2===0),L=(q,ae)=>{let xe=1e9,P=0;for(let Le=0;Le<f.length;Le++){let Te=f[Le].x-q,be=f[Le].z-ae,te=Te*Te+be*be;te<xe&&(xe=te,P=Le)}return[gl(xe),f[P].y]};this.nah=L;let x=q=>Mt(76,24,_i((r-q)/(r-a))),m=(q,ae)=>{let xe;if(ae>r){xe=Mt(2,.6,mi(0,16,ae-r))+Fi(q*.03,ae*.03)*1.6*mi(4,30,ae-r);let be=mi(78,135,Ln(q));return xe+be*(16+Fi(q*.02+4,ae*.03)*22)}xe=o(ae);let P=x(ae)+Fi(ae*.06,q>0?3:9)*8,Le=Fn(0,Ln(q)-P);xe*=Mt(.16,1,Li(-((Le/(26+xe*.25))**2))),xe+=Fi(q*.05,ae*.05)*(2.2+5*mi(0,30,Le))+Ln(Fi(q*.09+3,ae*.09))*7*mi(4,30,Le),ae<-74&&(xe*=Li(-(((-74-ae)/30)**2)));let Te=mi(88,150,Ln(q));return xe+Te*(18+Fi(q*.025,ae*.025)*34)},g=(q,ae)=>{let[xe,P]=L(q,ae),Le=m(q,ae);return Mt(P-.05,Le,mi(2.7,6.4,xe))};this.hoehe=(q,ae)=>g(q,ae);let S=Fn(7,this.pts.length?h.getLength()/e*2.5:9),T=h.getLength();this.len=T;let A=[];for(let q=5;q<T-6;q+=S){let ae=Kr(q/T*u),xe=d[ae],P=d[Ct(u,ae+6)],Le=new F(P.x-xe.x,0,P.z-xe.z).normalize();A.push([xe.x-Le.z*-2.5*(Le.x>0?1:-1)*1,xe.y,xe.z-Ln(Le.x)*2.6+(Ln(Le.x)<.4,0)])}let R=150,M=150,p=170,_=128,w=-135,b=[],C=new Ue("#f2f6ff"),D=new Ue("#b9c9ee"),I=new Ue("#5b6288"),O=new Ue("#7d6f86"),z=new Ue("#ffb45a"),W=new Ue,B=q=>(q/R*2-1)*p,Y=q=>Mt(_,w,q/M),X=[];for(let q=0;q<=M;q++)for(let ae=0;ae<=R;ae++){let xe=B(ae)+(os(ae,q)-.5)*.9,P=Y(q)+(os(q,ae)-.5)*.5,[Le]=L(xe,P);b.push([xe,g(xe,P),P]),X.push(Le)}let ne=[],ge=[],we=new F,ze=new F,J=new F,fe=(q,ae,xe)=>{let P=b[q],Le=b[ae],Te=b[xe];we.set(Le[0]-P[0],Le[1]-P[1],Le[2]-P[2]),ze.set(Te[0]-P[0],Te[1]-P[1],Te[2]-P[2]),J.crossVectors(we,ze).normalize();let be=J.y,te=(P[0]+Le[0]+Te[0])/3,Qe=(P[1]+Le[1]+Te[1])/3,Ee=(P[2]+Le[2]+Te[2])/3,Pe=(X[q]+X[ae]+X[xe])/3,E=os(te,Ee);W.copy(C).lerp(D,E*.45+(1-_i(Qe/60))*.15);let v=mi(.74,.52,be)*(Pe<6?.45:1);W.lerp(E>.5?I:O,v),Pe<2.9&&W.lerp(D,.25);for(let ee of[P,Le,Te])ne.push(...ee);let k=0;for(let ee of A){let Q=(ee[0]-te)**2+(ee[2]-Ee)**2;Q<90&&(k+=Li(-Q/16))}k=Ct(1,k),W.lerp(z,k*.62);for(let ee=0;ee<3;ee++)ge.push(W.r,W.g,W.b)};for(let q=0;q<M;q++)for(let ae=0;ae<R;ae++){let xe=q*(R+1)+ae,P=xe+1,Le=xe+R+1,Te=Le+1;(ae+q)%2?(fe(xe,P,Te),fe(xe,Te,Le)):(fe(xe,P,Le),fe(P,Te,Le))}let Ae=new mt;Ae.setAttribute("position",new nt(ne,3)),Ae.setAttribute("color",new nt(ge,3)),Ae.computeVertexNormals();let Fe=new bt(Ae,new fn({vertexColors:!0}));Fe.castShadow=Fe.receiveShadow=!0,n.add(Fe);{let q=[],ae=[],P=0;for(let be=0;be<=u;be+=4){let te=d[be],Qe=d[Ct(u,be+4)],Ee=be+4>u?d[u-4]:te,Pe=new F(Qe.x-Ee.x,0,Qe.z-Ee.z).normalize(),E=1.55;if(q.push(te.x-Pe.z*E,te.y+.16,te.z+Pe.x*E,te.x+Pe.z*E,te.y+.16,te.z-Pe.x*E),P){let v=P*2;ae.push(v-2,v-1,v,v-1,v+1,v)}P++}let Le=new mt;Le.setAttribute("position",new nt(q,3)),Le.setIndex(ae),Le.computeVertexNormals();let Te=new bt(Le,new fn({color:"#c9a27c",side:xn,emissive:"#5a3418",emissiveIntensity:.35}));Te.receiveShadow=!0,n.add(Te)}let _e=T/e;this.fr=Ct(2,_e*.36);let qe=new un(1,1.08,.34,18),xt=new zs(qe,new fn({emissive:"#40342c",emissiveIntensity:.5}),e+1),ke={gondel:"#2fb0c9",sturm:"#5a6fd0",stern:"#ffc52e",geschenk:"#e8434f",schlitten:"#2fae6a"},at=new rt,gt=this.ikonen||(this.ikonen=S3());this.bojen=[];for(let q=0;q<=e;q++){let ae=this.punkt(q),xe=t[q],P=this.fr*(xe?1.35:q===e?1.6:1);if(at.makeScale(P,1,P).setPosition(ae.x,ae.y+.26,ae.z),xt.setMatrixAt(q,at),xt.setColorAt(q,W.set(xe?ke[xe]:q%2?"#fff6e6":"#f3e2c8")),xe){let Le=new Ti(new ci({map:gt[xe],fog:!1}));Le.scale.setScalar(Fn(3.1,this.fr*2.3)),Le.position.set(ae.x,ae.y+3.1,ae.z-1.4),Le.userData.y=Le.position.y,Le.userData.f=q,n.add(Le),this.bojen.push(Le)}}xt.receiveShadow=!0,n.add(xt);let Je=[],Et=[],We=(q,ae)=>{q=q.index?q.toNonIndexed():q,q.deleteAttribute("uv");let xe=new Ue(ae),P=q.attributes.position.count,Le=new Float32Array(P*3);for(let Te=0;Te<P;Te++)Le[Te*3]=xe.r,Le[Te*3+1]=xe.g,Le[Te*3+2]=xe.b;return q.setAttribute("color",new At(Le,3)),q},Vt=[];A.forEach(q=>{let ae=this.hoehe(q[0],q[2]);Je.push(We(new un(.08,.1,2,5).translate(q[0],ae+1,q[2]),"#4a342c")),Et.push(We(new ut(.42,.5,.42).translate(q[0],ae+2.2,q[2]),"#ffd27a")),Vt.push(q[0],ae+2.2,q[2])});let ft=(q,ae,xe,P,Le)=>{let Te=this.hoehe(q,ae)-.2,be=new rt().makeRotationY(P).setPosition(q,Te,ae).scale(new F(xe,xe,xe)),te=["#a5673f","#8b5236","#b98255","#74493a"][gi()*4|0],Qe=[We(new ut(5,3,4).translate(0,1.5,0),te),We(new ut(5.2,.5,4.2).translate(0,.25,0),"#8d8a96")],Ee=new un(3.3,3.3,6,3,1).rotateZ(vn/2).rotateX(vn/2*-1),Pe=new mt,E=[[-3,2.8,2.7],[3,2.8,2.7],[3,5.4,0],[-3,5.4,0],[-3,2.8,-2.7],[3,2.8,-2.7]],v=[0,1,2,0,2,3,5,4,3,5,3,2,1,5,2,4,0,3];Pe.setAttribute("position",new nt(v.flatMap(ee=>E[ee]),3)),Pe.computeVertexNormals(),Pe.setAttribute("uv",new nt(new Float32Array(36),2)),Qe.push(We(Pe,"#f4f7ff")),Qe.push(We(new ut(.8,1.6,.8).translate(1.4,5,-.8),"#6d5a58"));let k=[[-1.4,1.6],[1.4,1.6]].map(([ee,Q])=>We(new ut(1,1,.1).translate(ee,Q,2.03),"#ffc65c"));k.push(We(new ut(.1,1,1).translate(2.53,1.6,0),"#ffc65c"),We(new ut(.1,1,1).translate(-2.53,1.6,0),"#ffc65c")),Le&&(Qe.push(We(new ut(2.4,8,2.4).translate(-3.4,4,0),"#efe6da"),We(new ui(2,5,4).rotateY(vn/4).translate(-3.4,10.4,0),"#7d3b3b"),We(new ut(.12,1.4,.12).translate(-3.4,13.4,0),"#ffd36b"),We(new ut(.7,.12,.12).translate(-3.4,13.6,0),"#ffd36b")),k.push(We(new ut(.8,1.3,.1).translate(-3.4,6,1.22),"#ffc65c"))),Qe.forEach(ee=>Je.push(ee.applyMatrix4(be))),k.forEach(ee=>Et.push(ee.applyMatrix4(be))),Vt.push(q,Te+2*xe,ae+2.6*xe)},nn=[[4,52,1.05,.1],[14,62,1.1,-.25],[24,50,1.2,-.25,1],[34,64,1,-.4],[38,53,1.1,-.2],[46,63,1.15,-.5],[58,53,1,-.7],[-74,62,1.1,.8],[-64,72,1.2,.5],[72,64,1.1,-.6],[-76,78,1.1,.5],[20,76,1.1,.1],[88,56,1.05,-.9]];nn.forEach(q=>ft(...q));for(let q of[.36,.62,.86]){let ae=this.punkt(e*q),xe=ae.x>0?1:-1,P=ae.x,Le=ae.z-(i>6?5:6.4);ft(P*.8,Le,.72,-xe*.1)}let Rt=new bt(pi(Je),new fn({vertexColors:!0,flatShading:!0}));Rt.castShadow=Rt.receiveShadow=!0,n.add(Rt),n.add(new bt(pi(Et),new Ai({vertexColors:!0})));{let q=new mt;q.setAttribute("position",new nt(Vt,3)),n.add(new $i(q,new Ji({map:_l(),color:"#ffae50",size:8,transparent:!0,opacity:.62,blending:ts,depthWrite:!1})))}{let q=We(new un(.16,.22,.7,5).translate(0,.35,0),"#4b332b"),ae=[[1.25,1.9,1.4],[1,1.7,2.45],[.68,1.5,3.45]].flatMap(([be,te,Qe])=>[We(new ui(be,te,7).translate(0,Qe,0),"#24584f"),We(new ui(be*.8,te*.62,7).translate(0,Qe+te*.24,0),"#e8f0ff")]),xe=pi([q,...ae]),P=[],Le=0;for(;P.length<620&&Le++<9e3;){let be=(gi()*2-1)*150,te=Mt(88,-95,gi()),[Qe]=L(be,te);if(Qe<4.6||te>44&&Ln(be)<92&&(nn.some(v=>dh(v[0]-be,v[1]-te)<8)||te>58&&Ln(be)<78||be<0&&be>-66&&te<100))continue;let Ee=this.hoehe(be,te);if(Ee>58&&gi()<.85)continue;let Pe=1.6;dh(this.hoehe(be+Pe,te)-Ee,this.hoehe(be,te+Pe)-Ee)/Pe>1.25||Fi(be*.04+9,te*.04)<-.12&&gi()<.8||P.push([be,Ee,te,Qe<9?.62+gi()*.3:.85+gi()*.75])}let Te=new zs(xe,new fn({vertexColors:!0,flatShading:!0}),P.length);P.forEach((be,te)=>{at.makeRotationY(gi()*6).scale(new F(be[3],be[3]*(.9+gi()*.4),be[3])).setPosition(be[0],be[1]-.15,be[2]),Te.setMatrixAt(te,at)}),Te.castShadow=!0,n.add(Te)}{let q=d[u],ae=[We(new un(5,6.4,1.6,9).translate(q.x,q.y-.72,q.z-.5),"#e9effc"),We(new ut(.7,10,.7).translate(q.x,q.y+5,q.z-3.4),"#8a5a36"),We(new ut(5,.7,.7).translate(q.x,q.y+7.2,q.z-3.4),"#8a5a36")],xe=new bt(pi(ae),new fn({vertexColors:!0,flatShading:!0,emissive:"#3a200c"}));xe.castShadow=!0,n.add(xe);let P=new Ti(new ci({map:_l(),color:"#ffd08a",blending:ts,depthWrite:!1,transparent:!0,opacity:.7,fog:!1}));P.position.set(q.x,q.y+7,q.z-4),P.scale.setScalar(26),n.add(P),this.gl=P}{let q=new F(66,12,50),ae=new F(17,74,-64),xe=[];for(let Le of[0,.34,.68,1]){let Te=Mt(q.x,ae.x,Le),be=Mt(q.z,ae.z,Le),te=Mt(q.y,ae.y,Le),Qe=this.hoehe(Te,be),Ee=Fn(4,te-Qe);xe.push(We(new un(.25,.5,Ee,6).translate(Te,Qe+Ee/2,be),"#56607f"),We(new ut(3,.3,.3).translate(Te,Qe+Ee,be),"#56607f"))}n.add(new bt(pi(xe),new fn({vertexColors:!0})));let P=new mt().setFromPoints([q,ae]);n.add(new br(P,new Gs({color:"#2d3350"}))),this.kab=[0,1].map(Le=>{let Te=pi([We(new ut(2.6,2,2).translate(0,-2.6,0),Le?"#e8434f":"#ffc52e"),We(new ut(2.7,.8,2.1).translate(0,-2.4,0),"#26304f"),We(new ut(.15,1.7,.15).translate(0,-.8,0),"#333")]),be=new bt(Te,new fn({vertexColors:!0}));return be.userData={a:q,b:ae,o:Le*.5},n.add(be),be})}this.r.shadowMap.needsUpdate=!0,this.fig.forEach(q=>this.ort(q))}punkt(e){let t=_i(e/this.N)*this.M,n=Ct(this.M-1,Kr(t)),i=t-n,r=this.pts[n],a=this.pts[n+1];return{x:Mt(r.x,a.x,i),y:Mt(r.y,a.y,i),z:Mt(r.z,a.z,i),tx:a.x-r.x,tz:a.z-r.z}}figur(e){let t=this.fig.get(e.id);if(t&&t.fig!==e.fig&&(this.weg(e.id),t=null),!t){let n=new bt(j0(e.fig),this.fmat||(this.fmat=new fn({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.04,color:new Ue(1.32,1.32,1.32)}))),i=new Hn;i.add(n);let r=new bt(this.sg||(this.sg=new Ar(1.7,20).rotateX(-vn/2)),this.sm||(this.sm=new Ai({map:_l(),color:"#0b1230",transparent:!0,opacity:.75,depthWrite:!1})));this.S.add(r),this.S.add(i),t={id:e.id,fig:e.fig,g:i,m:n,s:r,pos:e.pos,x:0,y:0,z:0,ry:0,hop:0,kette:[],auf:0},this.fig.set(e.id,t)}return t.name!==e.name&&(t.name=e.name,t.sch&&(this.S.remove(t.sch),t.sch.material.map.dispose()),t.sch=this.schild(e.name,uh[e.fig]),this.S.add(t.sch)),t.pos=e.pos,t}schild(e,t){let n=document.createElement("canvas"),i=n.getContext("2d");i.font="700 44px Figtree,sans-serif";let r=Math.ceil(i.measureText(e).width)+44;n.width=r,n.height=68,i.font="700 44px Figtree,sans-serif",i.fillStyle="rgba(12,18,48,.86)",i.beginPath(),i.roundRect(2,2,r-4,64,32),i.fill(),i.lineWidth=4,i.strokeStyle=t,i.stroke(),i.fillStyle="#fff",i.textBaseline="middle",i.fillText(e,22,36);let a=new Ri(n);a.colorSpace=Ot;let o=new Ti(new ci({map:a,depthTest:!1,transparent:!0,fog:!1,toneMapped:!1}));return o.userData={w:r,h:68,a:0},o.renderOrder=10,o}weg(e){let t=this.fig.get(e);t&&(this.S.remove(t.g,t.s,t.sch),t.m.geometry.dispose(),this.fig.delete(e))}alleWeg(){[...this.fig.keys()].forEach(e=>this.weg(e))}platz(e,t,n){let i=this.fs(),r=this.punkt(e);if(e<=0){let u=t%7,d=t/7|0;return{x:-50+u*4.6+d%2*2.3,z:49+d*4.4,y:null,d:0}}if(e>=this.N&&n>1){let u=t/n*vn*1.3-vn*.15;return{x:r.x+Js(u)*3.4,z:r.z+Dt(u)*2.6,y:r.y+.1}}if(n<2)return{x:r.x,z:r.z,y:r.y+.42};let a=dh(r.tx,r.tz)||1,o=r.tx/a,l=r.tz/a,c=(t%2?1:-1)*1.05*i,h=((t>>1)-((n+1>>1)-1)/2)*2.15*i;return{x:r.x+o*h-l*c,z:r.z+l*h+o*c,y:r.y+.3}}fs(){return this.N>140?.9:this.N>80?1:1.15}aufstellen(e,t){let n=new Map;[...this.fig.values()].sort((i,r)=>i.id-r.id).forEach(i=>{let r=t?t(i):Ct(i.pos,this.N);n.has(r)||n.set(r,[]),n.get(r).push(i)}),n.forEach((i,r)=>i.forEach((a,o)=>{let l=this.platz(r,o,i.length);l.y===null&&(l.y=this.hoehe(l.x,l.z)+.05),a.ziel=l,a.feld=r,e&&(a.x=l.x,a.y=l.y,a.z=l.z)}))}ort(e){this.aufstellen(!0)}ziehe(e,t,n){this.modus="zug",this.zugT=this.uhr;let i=new Map(e.map(l=>[l.id,l])),r=0;e.forEach((l,c)=>{let h=this.fig.get(l.id);if(!h)return;h.kette=[];let u=Ct(l.to,this.N)-Ct(l.from,this.N),d=Ct(.36,3.4/Fn(1,u)),f=1.5+c%6*.07;for(let L=1;L<=u;L++)h.kette.push({t:f,d,f:Ct(this.N,l.from+L),h:2.2,s:1}),f+=d;r=Fn(r,f)});let a=r+.7;e.forEach((l,c)=>{let h=this.fig.get(l.id);!h||l.to2===l.to&&!l.ev||(l.to2!==l.to&&h.kette.push({t:a+.6,d:1.7,f:Ct(this.N,l.to2),h:l.ev==="sturm"?1.5:l.ev==="gondel"?11:l.ev==="schlitten"?1:7,dreh:l.ev==="sturm"?3:0}),h.kette.push({t:a,ev:l.ev,d:0}))}),this.nachT=a,this.cbS=t,this.cbE=n;let o=new Map(e.map(l=>[l.id,Ct(this.N,l.to2)]));this.fig.forEach(l=>{o.has(l.id)&&(l.pos=o.get(l.id))}),this.M2=e}hupf(e){let t=this.fig.get(e);t&&(t.hop=1)}emoji(e,t){let n=this.fig.get(e);if(!n||this.emo.length>24)return;if(n.hop=1,this.et=this.et||{},!this.et[t]){let r=document.createElement("canvas");r.width=r.height=96;let a=r.getContext("2d");a.font="72px serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,48,54),this.et[t]=new Ri(r),this.et[t].colorSpace=Ot}let i=new Ti(new ci({map:this.et[t],depthTest:!1,transparent:!0,fog:!1,toneMapped:!1}));i.renderOrder=12,i.userData={f:n,t:0,dx:(Math.random()-.5)*2},this.S.add(i),this.emo.push(i)}partikel(){let t=new Float32Array(3300),n=new Float32Array(1100);for(let d=0;d<1100;d++)t[d*3]=Math.random(),t[d*3+1]=Math.random(),t[d*3+2]=Math.random(),n[d]=Math.random();let i=new mt;i.setAttribute("position",new At(t,3)),i.setAttribute("r",new At(n,1)),this.su={t:{value:0},c:{value:new F},w:{value:.35},k:{value:1}};let r=new dn({transparent:!0,depthWrite:!1,uniforms:this.su,vertexShader:"attribute float r;uniform float t,w,k;uniform vec3 c;varying float a;void main(){vec3 B=vec3(110.,70.,110.);vec3 p=position*B;p.y-=t*(3.+r*3.5+w*6.);p.x+=t*(w*14.)+sin(t*.7+r*40.)*2.;p.z+=cos(t*.5+r*30.)*1.5;p=mod(p-c,B)-B*.5+c;vec4 v=modelViewMatrix*vec4(p,1.);a=smoothstep(12.,30.,-v.z)*smoothstep(75.,40.,-v.z)*(.45+.5*r);gl_PointSize=k*(60.+r*110.)/-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:"precision mediump float;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,a*smoothstep(.5,.15,d));}"}),a=new $i(i,r);a.frustumCulled=!1,this.S.add(a);let o=900,l=new Float32Array(o*3).fill(-999),c=new Float32Array(o*3),h=new mt;h.setAttribute("position",new At(l,3)),h.setAttribute("color",new At(c,3)),this.fw={g:h,v:new Float32Array(o*3),l:new Float32Array(o),i:0,q:o,b:c.slice()};let u=new $i(h,new Ji({size:3.2,map:_l(),vertexColors:!0,transparent:!0,blending:ts,depthWrite:!1,fog:!1}));u.frustumCulled=!1,this.S.add(u)}rakete(e,t,n,i){let r=this.fw,a=r.g.attributes.position.array,o=new Ue(i||["#ffd166","#ff6b6b","#7ce0ff","#b89cff","#7dffb0"][Math.random()*5|0]);for(let l=0;l<85;l++){let c=r.i=(r.i+1)%r.q;a[c*3]=e,a[c*3+1]=t,a[c*3+2]=n;let h=Math.random()*6.283,u=Math.random()*2-1,d=gl(1-u*u),f=13+Math.random()*7;r.v[c*3]=Js(h)*d*f,r.v[c*3+1]=u*f+3,r.v[c*3+2]=Dt(h)*d*f,r.l[c]=1.5+Math.random()*.7,r.b[c*3]=o.r,r.b[c*3+1]=o.g,r.b[c*3+2]=o.b}this.fwa=3}fwTakt(e){if(!(this.fwa>0))return;this.fwa-=e;let t=this.fw,n=t.g.attributes.position.array,i=t.g.attributes.color.array;for(let r=0;r<t.q;r++){if(t.l[r]<=0){n[r*3+1]=-999;continue}t.l[r]-=e;let a=Li(-e*1.3);for(let o=0;o<3;o++)t.v[r*3+o]*=a,o===1&&(t.v[r*3+1]-=5*e),n[r*3+o]+=t.v[r*3+o]*e,i[r*3+o]=t.b[r*3+o]*_i(t.l[r])}t.g.attributes.position.needsUpdate=t.g.attributes.color.needsUpdate=!0}kamera(e){let t=this.uhr,n=this.pos,i=this.ziel,r=1.6,a=[...this.fig.values()];if(this.modus==="lobby"){let c=Dt(t*.09)*.22;n.set(-36+Dt(c)*52,11+Dt(t*.13)*1.2,54+Js(c)*47),i.set(-32,14.5,42)}else if(this.modus==="flug"){let c=_i((t-this.flugT)/9),h=c*c*(3-2*c),u=this.punkt(this.N*Ct(1,h*1.02)),d=Mt(34,46,h);n.set(u.x*.62+Dt(h*5)*9,u.y+Mt(9,16,h),u.z+d),i.set(u.x,u.y+3,u.z-4),r=2.6,c>=1&&(this.modus="ruhe")}else if(this.modus==="gipfel"){let c=t*.16,h=this.pts[this.M];n.set(h.x+Dt(c)*22*1,h.y+7.5+Dt(t*.2)*1.5,h.z+20+Js(c)*5),i.set(h.x,h.y+4.6,h.z-1),r=1.1}else if(this.modus==="zug"&&a.length){let c=t-this.zugT,h=a.slice().sort((p,_)=>p.pos-_.pos||p.id-_.id),u=h,d=!0;if(!this.alleZeigen){if(c<this.nachT+.3){let p=mi(.2,1,c/(this.nachT+.3)),_=p*(h.length-1);u=h.filter((w,b)=>Ln(b-_)<=2.6),d=!1}else if(c<this.nachT+3){let p=new Set((this.M2||[]).filter(_=>_.ev).map(_=>_.id));p.size&&(u=h.filter(_=>p.has(_.id))),d=p.size===0}}let f=1e9,L=-1e9,x=1e9,m=-1e9,g=0;u.forEach(p=>{f=Ct(f,p.x),L=Fn(L,p.x),x=Ct(x,p.y),m=Fn(m,p.y),g+=p.z}),g/=u.length;let S=(f+L)/2,T=(x+m)/2,A=Fn((L-f)*.86+16,((m-x)*2+16)*1.1,30);d||(A=Ct(A,62));let R=Dt(t*.25)*.12,M=A*1.12+10;n.set(S*.9+Dt(R)*M,T+M*.4+5,g+Js(R)*M),i.set(S,T+2.5,g),r=1.7}else{let c=Dt(t*.06);n.set(c*26,64+Js(t*.05)*4,152),i.set(c*5,33,-12),r=.9}let o=1-Li(-e*r);this.sp.lerp(n,o),this.sz.lerp(i,o);let l=this.B?this.hoehe(this.sp.x,this.sp.z)+3:0;this.sp.y<l&&(this.sp.y=l),this.K.position.copy(this.sp),this.K.lookAt(this.sz);{let c=this.modus==="zug"?.13:this.modus==="lobby"?.09:this.modus==="gipfel"?-.12:0;this.vo=(this.vo||0)+(c-(this.vo||0))*o*1.2;let h=this.cv.width,u=this.cv.height;Ln(this.vo)>.002?this.K.setViewOffset(h,u,h*this.vo,0,h,u):this.K.clearViewOffset()}this.modus==="ruhe"&&(this.K.position.y+=0)}schnitt(){this.kamera(0),this.sp.copy(this.pos),this.sz.copy(this.ziel)}setze(e){e==="flug"&&(this.flugT=this.uhr),this.modus=e}bewege(e){let t=this.uhr,n=t-(this.zugT||0),i=this.fs();this.fig.forEach(r=>{let a=0,o=r.ziel;if(!o)return;let l=null;if(r.kette.length){for(;r.kette.length&&n>=r.kette[0].t+r.kette[0].d&&!r.kette[0].on;)r.kette[0].on=1,r.kette[0].aus=1;let u=r.kette.find(L=>L.ev&&!L.ok&&n>=L.t);u&&(u.ok=1,r.hop=1,this.cbE&&this.cbE(r.id,u.ev));let d=r.kette.filter(L=>L.f!==void 0).find(L=>n<L.t+L.d&&n>=L.t);if(r.kette.filter(L=>L.f!==void 0&&n>=L.t+L.d).forEach(L=>{L.fertig||(L.fertig=1,r.feldZ=L.f,L.s&&this.cbS&&this.cbS(r.id))}),d){if(d.sx===void 0){d.sx=r.x,d.sy=r.y,d.sz=r.z;let S=this.punkt(d.f),T=r.kette.filter(A=>A.f!==void 0).pop()===d;d.q=T&&r.end?r.end:{x:S.x+(o.x-this.punkt(r.feld).x)*.6,y:S.y+.42,z:S.z+(o.z-this.punkt(r.feld).z)*.6}}let L=(n-d.t)/d.d,x=d.d>1?L*L*(3-2*L):L;r.x=Mt(d.sx,d.q.x,x),r.z=Mt(d.sz,d.q.z,x),r.y=Mt(d.sy,d.q.y,x),a=Dt(L*vn)*d.h,r.rz=d.dreh?L*d.dreh*2*vn:0;let m=d.q.x-d.sx,g=d.q.z-d.sz;d.dreh||(r.zr=Math.atan2(m,g)*.62),l=d}r.kette.some(L=>L.f!==void 0&&!L.fertig||L.ev&&!L.ok)||(r.kette=[])}else{let u=1-Li(-e*5);r.x+=(o.x-r.x)*u,r.y+=(o.y-r.y)*u,r.z+=(o.z-r.z)*u,r.zr=Dt(r.id*2.3)*.35,r.rz=0}r.hop>0&&(r.hop=Fn(0,r.hop-e*2.1),a+=Dt((1-r.hop)*vn)*1.8),r.ry+=((r.zr||0)-r.ry)*(1-Li(-e*9));let c=l?0:Dt(t*2+r.id)*.02,h=l&&!l.dreh?1+.1*Dt((n-l.t)/l.d*vn):1;r.g.position.set(r.x,r.y+a,r.z),r.g.rotation.set(0,r.ry+(r.rz||0),0),r.g.scale.set(i/gl(h),i*(h+c),i/gl(h)),r.s.position.set(r.x,r.y+.12,r.z),r.s.scale.setScalar(i*(1-Ct(.5,a*.06))),r.ty=a})}zielNeu(){this.aufstellen(!1),this.fig.forEach(e=>e.end={x:e.ziel.x,y:e.ziel.y,z:e.ziel.z})}schilder(){let e=this.v||(this.v=new F),t=this.cv.clientWidth||1920,n=this.cv.clientHeight||1080,i=this.modus!=="flug"&&!this.dunkel,r=[],a=[...this.fig.values()].sort((c,h)=>h.pos-c.pos||c.id-h.id),o=n*.033,l=Math.tan(this.K.fov*vn/360);a.forEach(c=>{let h=c.sch;e.set(c.x,c.y+(c.ty||0)+5.6*this.fs(),c.z);let u=e.distanceTo(this.K.position);h.position.copy(e);let d=2*l*u*o/n,f=d*h.userData.w/h.userData.h;h.scale.set(f,d,1),e.project(this.K);let L=(e.x+1)/2*t,x=(1-e.y)/2*n,m=o*h.userData.w/h.userData.h/2+3,g=i&&e.z<1&&L>m&&L<t-m;if(g){for(let S of r)if(Ln(S[0]-L)<S[2]+m&&Ln(S[1]-x)<o*1.12){g=!1;break}}g&&r.push([L,x,m]),h.userData.a+=((g?1:0)-h.userData.a)*.15,h.material.opacity=h.userData.a,h.visible=h.userData.a>.03})}lauf(e){requestAnimationFrame(this.lauf);let t=(e-this.last)/1e3,n=this.dunkel;if(!(n&&t<.045)){if(this.last=e,!n&&t<.2&&(this.ft.push(t),this.ft.length>70)){this.ft.sort((r,a)=>r-a);let i=this.ft[45];this.ft=[],i>.03&&this.stufe<3&&!this.fest&&(this.stufe++,this.groesse(),this.stufe===2&&(this.r.shadowMap.enabled=!1,this.S.traverse(r=>r.material&&(r.material.needsUpdate=!0))))}t=Ct(t,.1),this.uhr+=t,this.B&&(this.zeitTakt(t),this.bewege(t),this.kamera(t),this.schilder(),this.fwTakt(t),this.su.t.value=this.uhr,this.su.c.value.copy(this.K.position).addScaledVector(this.K.getWorldDirection(this.v2||(this.v2=new F)),40),this.su.k.value=this.cv.height/1080*6,this.su.w.value+=((this.sturm>this.uhr?1.6:.3)-this.su.w.value)*.03,this.bojen.forEach(i=>{i.position.y=i.userData.y+Dt(this.uhr*1.6+i.userData.f)*.3}),this.kab.forEach(i=>{let r=(this.uhr*.02+i.userData.o)%1,{a,b:o}=i.userData;i.position.lerpVectors(a,o,i.userData.o?r:1-r)}),this.gl.material.opacity=(this.zn==="morgen"?-.25:0)+.5+.15*Dt(this.uhr*1.3),this.emo=this.emo.filter(i=>{let r=i.userData;if(r.t+=t,r.t>2.2)return this.S.remove(i),i.material.dispose(),!1;let a=r.f,o=this.K.position.distanceTo(a.g.position);return i.position.set(a.x+r.dx*r.t*.8,a.y+7*this.fs()+r.t*o*.03,a.z),i.scale.setScalar(o*.04*Ct(1,r.t*5)),i.material.opacity=_i((2.2-r.t)*2),!0}),this.r.render(this.S,this.K))}}},ph;function _l(){if(ph)return ph;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ph=new Ri(s)}var Bi={gondel:["#2fb0c9","M8 20 56 12M32 16v10M16 26h32v20q0 6-6 6H22q-6 0-6-6zM16 38h32M32 26v12"],sturm:["#5a6fd0","M32 8v48M11 20l42 24M53 20 11 44M32 16l-6-6M32 16l6-6M32 48l-6 6M32 48l6 6"],stern:["#f5b31a","M32 8l7 16 17 2-13 11 4 17-15-9-15 9 4-17L8 26l17-2z"],geschenk:["#e8434f","M12 28h40v26H12zM9 18h46v10H9zM32 18v36M32 18q-14 0-12-8 8-4 12 8 4-12 12-8 2 8-12 8"],schlitten:["#2fae6a","M8 50h40q8 0 8-8M14 50V38M42 50V38M8 38h42M12 38l6-14h14"]};function S3(){let s={};for(let e in Bi){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle=Bi[e][0],n.beginPath(),n.arc(64,64,58,0,7),n.fill(),n.lineWidth=7,n.strokeStyle="#fff",n.stroke(),n.translate(26,26),n.scale(1.19,1.19),n.lineWidth=5,n.lineCap=n.lineJoin="round";let i=new Path2D(Bi[e][1]);e==="stern"&&(n.fillStyle="#fff",n.fill(i)),n.stroke(i);let r=new Ri(t);r.colorSpace=Ot,s[e]=r}return s}var w3=s=>440*2**(({c:0,d:2,e:4,f:5,g:7,a:9,b:11}[s[0]]+(s[1]==="#"?1:s[1]==="b"&&s.length>2?-1:0)+12*(+s.slice(-1)+1)-69)/12),wt=s=>440*2**((s-69)/12),yl=class{constructor(){this.laut=2,this.st=null,this.an=!1}async start(){if(!this.c){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e({latencyHint:"playback"}),n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.aus=t.createGain(),this.aus.connect(n),n.connect(t.destination),this.mu=t.createGain(),this.mu.gain.value=.5,this.mu.connect(this.aus),this.fx=t.createGain(),this.fx.gain.value=.9,this.fx.connect(this.aus);let i=t.sampleRate*1.9|0,r=t.createBuffer(2,i,t.sampleRate);for(let c=0;c<2;c++){let h=r.getChannelData(c);for(let u=0;u<i;u++)h[u]=(Math.random()*2-1)*(1-u/i)**3.2}this.ha=t.createConvolver(),this.ha.buffer=r;let a=t.createGain();a.gain.value=.32,this.ha.connect(a),a.connect(this.aus);let o=this.ra=t.createBuffer(1,t.sampleRate,t.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.lauter(this.laut),setInterval(()=>this.plan(),110)}try{await this.c.resume()}catch{}return this.an=this.c.state==="running",this.an}lauter(e){this.laut=e,this.c&&this.aus.gain.setTargetAtTime([0,.28,.62,1][e],this.c.currentTime,.1)}t(e,t,n,{v:i=.2,ty:r="sine",a=.005,z2:o,nass:l=.3,ziel:c=this.mu,lp:h}={}){let u=this.c,d=u.createOscillator(),f=u.createGain();d.type=r,d.frequency.setValueAtTime(e,t),o&&d.frequency.exponentialRampToValueAtTime(o,t+n),f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(i,t+a),f.gain.exponentialRampToValueAtTime(8e-4,t+n);let L=d;if(h){let x=u.createBiquadFilter();x.type="lowpass",x.frequency.value=h,d.connect(x),L=x}if(L.connect(f),f.connect(c),l){let x=u.createGain();x.gain.value=l,f.connect(x),x.connect(this.ha)}d.start(t),d.stop(t+n+.05)}r(e,t,{v:n=.1,f:i=6e3,ty:r="highpass",ziel:a=this.mu,q:o=.7,f2:l}={}){let c=this.c,h=c.createBufferSource(),u=c.createGain(),d=c.createBiquadFilter();h.buffer=this.ra,h.loop=!0,d.type=r,d.Q.value=o,d.frequency.setValueAtTime(i,e),l&&d.frequency.exponentialRampToValueAtTime(l,e+t),u.gain.setValueAtTime(n,e),u.gain.exponentialRampToValueAtTime(8e-4,e+t),h.connect(d),d.connect(u),u.connect(a),h.start(e,Math.random()*.5),h.stop(e+t+.02)}glocke(e,t,n=.16,i=1.5,r=this.mu){this.t(e,t,i,{v:n,ziel:r,nass:.5}),this.t(e*2.76,t,i*.35,{v:n*.35,ziel:r,nass:.4}),this.t(e*5.4,t,i*.12,{v:n*.16,ziel:r})}fl(e,t,n,i=.035){e.forEach(r=>{for(let a of[-4,5])this.t(wt(r)*2**(a/1200),t,n*1.1,{v:i,ty:"sawtooth",a:n*.3,lp:700,nass:.5})})}stimmung(e){this.st!==e&&(this.st=e,this.i=0,this.nz=this.c?this.c.currentTime+.12:0,this.c&&(this.mu.gain.cancelScheduledValues(this.c.currentTime),this.mu.gain.setTargetAtTime(e==="still"?1e-4:.5,this.c.currentTime,.15)))}plan(){let e=this.c;if(!e||e.state!=="running"||(this.an=!0,!this.st||this.st==="still"||!this.laut))return;(!this.nz||this.nz<e.currentTime-.4)&&(this.nz=e.currentTime+.05);let t=E3[this.st];if(!t)return;let n=60/t.bpm/4;for(;this.nz<e.currentTime+.35;)t.f(this,this.i,this.nz,n),this.i++,this.nz+=n}k(e,t){let n=this.c;if(!n||n.state!=="running"||!this.laut)return;let i=n.currentTime+.01,r={ziel:this.fx};switch(e){case"dazu":[72,76,79,84].forEach((a,o)=>this.glocke(wt(a+(t||0)%5),i+o*.07,.12,1,this.fx));break;case"antwort":this.t(wt(76+(t||0)%6*2),i,.16,{...r,v:.09,ty:"triangle"});break;case"frage":this.t(196,i,.7,{...r,v:.16,ty:"triangle"}),this.t(294,i+.09,.8,{...r,v:.14,ty:"triangle"}),this.r(i,.35,{ziel:this.fx,v:.05,f:900,f2:5e3,ty:"bandpass"});break;case"tick":this.t(t?1180:880,i,.06,{...r,v:.1,ty:"square",nass:0,lp:2600});break;case"gong":[110,220,331,447].forEach((a,o)=>this.t(a,i,2.4-o*.4,{...r,v:.18/(o+1),nass:.6}));break;case"richtig":[67,71,74,79,83].forEach((a,o)=>this.glocke(wt(a),i+o*.075,.15,1.3,this.fx));break;case"etappe":this.r(i,.8,{ziel:this.fx,v:.11,f:300,f2:4200,ty:"bandpass"}),[55,62,67,71].forEach((a,o)=>this.t(wt(a),i+.32+o*.03,1.3,{...r,v:.1,ty:"sawtooth",lp:1600,nass:.5})),this.t(70,i+.32,.5,{...r,v:.4,z2:40});break;case"schritt":this.t(wt(64+(t||0)%8*2),i,.12,{...r,v:.055,ty:"triangle",nass:.15}),this.r(i,.05,{ziel:this.fx,v:.035,f:2400,ty:"bandpass"});break;case"gondel":[60,64,67,72,76,79].forEach((a,o)=>this.glocke(wt(a),i+o*.09,.1,.9,this.fx));break;case"sturm":this.r(i,1.5,{ziel:this.fx,v:.22,f:1300,f2:260,ty:"bandpass",q:2}),this.t(300,i,1,{...r,v:.07,z2:90,ty:"triangle"});break;case"stern":[84,88,91,96].forEach((a,o)=>this.glocke(wt(a),i+o*.06,.1,1.4,this.fx));break;case"geschenk":[67,72,76].forEach((a,o)=>this.glocke(wt(a),i+o*.11,.13,1,this.fx));break;case"schlitten":for(let a=0;a<8;a++)this.r(i+a*.11,.07,{ziel:this.fx,v:.07,f:7e3});this.t(220,i,.9,{...r,v:.08,z2:660,ty:"triangle"});break;case"fanfare":[[60,0],[64,.16],[67,.32],[72,.48],[67,.8],[72,.96]].forEach(([a,o])=>{for(let l of[0,4,7])this.t(wt(a+l),i+o,o>.9?1.8:.22,{...r,v:.06,ty:"sawtooth",lp:2300,nass:.5})}),this.t(65,i,.4,{...r,v:.4,z2:42});break;case"wirbel":for(let a=0;a<34;a++)this.r(i+a*.055,.06,{ziel:this.fx,v:.025+a*.0028,f:1700,ty:"bandpass"});break;case"rakete":this.r(i,.5,{ziel:this.fx,v:.13,f:700,f2:140,ty:"lowpass"}),this.r(i+.1,.8,{ziel:this.fx,v:.03,f:5200});break;case"reakt":this.t(520+Math.random()*300,i,.09,{...r,v:.045});break}}lied(e,t){if(!this.c)return;this.stoppLied();let n=60/t,i=this.c.currentTime+.5,r=this.lg=this.c.createGain();r.gain.value=1,r.connect(this.fx);let a=()=>{for(let l of e.split(" ")){let[c,h]=l.split(":");if(c!=="r"){let u=w3(c);this.glocke(u,i,.24,Math.min(2.2,+h*n+.9),r),this.t(u/2,i,+h*n*.9+.1,{v:.07,ty:"triangle",ziel:r})}i+=+h*n}};a();let o=i;i+=.9,o-this.c.currentTime<13&&a()}stoppLied(){if(this.lg){let e=this.lg;this.lg=null,e.gain.setTargetAtTime(0,this.c.currentTime,.12),setTimeout(()=>e.disconnect(),1500)}}},Q0=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]],e1=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],T3=[[60,64,67],[65,69,72],[57,60,64],[55,59,62]],t1=[0,-1,2,-1,3,2,-1,1,0,-1,3,-1,2,-1,1,-1],A3=[7,-1,4,7,-1,9,7,-1,4,-1,2,4,-1,0,2,-1],E3={lobby:{bpm:76,f(s,e,t,n){let i=Q0[(e>>4)%4],r=e%16;if(r===0&&(s.fl(i,t,n*16),s.t(wt(i[0]-24),t,n*14,{v:.16,ty:"triangle",lp:400})),r%2===0){let o=i[[0,2,1,3,2,1,3,2][r/2]]+12;s.glocke(wt(o),t,r%4?.045:.07,1.6)}let a=t1[r];(e>>4)%8>3&&a>=0&&s.glocke(wt(i[a]+24),t,.05,1.8)}},denken:{bpm:100,f(s,e,t,n){let i=e1[(e>>4)%4],r=e%16;r%4===0&&s.t(wt(i[0]-24),t,n*3,{v:.17,ty:"triangle",lp:500,nass:.1}),r%2===0&&s.t(wt(i[r/2%3]+12*(r%8===6?1:0)),t,.16,{v:.05,ty:"triangle",nass:.35}),r%4===2&&s.r(t,.04,{v:.03,f:8e3}),r===0&&s.fl(i,t,n*16,.018)}},zug:{bpm:132,f(s,e,t,n){let i=T3[(e>>4)%4],r=e%16;r%4===0&&(s.t(130,t,.16,{v:.3,z2:46,nass:0}),s.t(wt(i[0]-24),t,n*2,{v:.16,ty:"triangle",nass:.05})),r%4===2&&i.forEach(o=>s.t(wt(o),t,.12,{v:.04,ty:"triangle"})),r%2===0&&s.r(t,.05,{v:r%4===0?.05:.03,f:7600});let a=A3[e%32>>1];r%2===0&&a>=0&&s.glocke(wt(72+a),t,.055,.6)}},finale:{bpm:118,f(s,e,t,n){let i=e1[(e>>4)%4],r=e%16;[0,3,6,10,12].includes(r)&&s.t(95,t,.26,{v:.34,z2:40,nass:.1}),r%2===0&&s.t(wt(i[0]-12+(r%8===4?7:0)),t,.13,{v:.07,ty:"sawtooth",lp:760,nass:.2}),r%4===2&&s.r(t,.05,{v:.045,f:6500}),r===0&&s.fl(i,t,n*16,.03),r===8&&s.glocke(wt(i[2]+12),t,.06,1.4)}},sieg:{bpm:92,f(s,e,t,n){let i=Q0[(e>>4)%4],r=e%16;r===0&&(s.fl(i.concat(i[0]+12),t,n*16,.05),s.t(wt(i[0]-24),t,n*14,{v:.2,ty:"triangle",lp:500})),r%8===0&&s.t(100,t,.25,{v:.22,z2:44}),r%2===0&&s.glocke(wt(i[r/2%4]+12),t,.07,1.6);let a=t1[r];a>=0&&s.glocke(wt(i[a]+24),t,.07,2)}}};var n1=[["Bibel","In welcher Stadt wurde Jesus laut Bibel geboren?","Bethlehem","Nazareth","Jerusalem","Jericho"],["Bibel","Welches Evangelium erz\xE4hlt von den Hirten auf dem Feld?","Lukas","Matth\xE4us","Markus","Johannes"],["Bibel","Welches Evangelium erz\xE4hlt von den Weisen aus dem Morgenland?","Matth\xE4us","Lukas","Markus","Johannes"],["Bibel","Wie viele Weise kamen laut Bibel nach Bethlehem?","Die Bibel nennt keine Zahl","Drei","Vier","Zw\xF6lf"],["Bibel","Gold, Weihrauch und \u2026?","Myrrhe","Silber","Zimt","Honig"],["Bibel","Welcher K\xF6nig herrschte in Jud\xE4a, als Jesus geboren wurde?","Herodes","David","Salomo","Nebukadnezar"],["Bibel","Welcher Kaiser ordnete laut Lukas die Volksz\xE4hlung an?","Augustus","Nero","Tiberius","Claudius"],["Bibel","Welcher Engel k\xFCndigte Maria die Geburt an?","Gabriel","Michael","Rafael","Uriel"],["Bibel","Wohin flohen Maria und Josef mit dem Kind vor Herodes?","Nach \xC4gypten","Nach Syrien","Nach Griechenland","Nach Babylon"],["Bibel","Auf welchem Gebirge setzte die Arche Noah auf?","Ararat","Sinai","Karmel","\xD6lberg"],["Bibel","Welches Tier brachte Noah das frische \xD6lblatt?","Die Taube","Der Rabe","Der Adler","Die Schwalbe"],["Bibel","Welchen Beruf hatte Petrus?","Fischer","Z\xF6llner","Zimmermann","Hirte"],["Bibel","Welcher J\xFCnger war vorher Z\xF6llner?","Matth\xE4us","Andreas","Philippus","Thomas"],["Bibel","Wie hie\xDF der Bruder von Mose?","Aaron","Josua","Kaleb","Esau"],["Bibel","Wie hei\xDFt das letzte Buch der Bibel?","Offenbarung","Apostelgeschichte","Hebr\xE4erbrief","Maleachi"],["Bibel","Wer deutete dem Pharao seine Tr\xE4ume?","Josef","Daniel","Elia","Samuel"],["Bibel","Wer wurde in die L\xF6wengrube geworfen?","Daniel","Jona","Jeremia","Elia"],["Bibel","Wie hie\xDF die Mutter von Johannes dem T\xE4ufer?","Elisabet","Hanna","Marta","Rahel"],["Bibel","Wer war der erste K\xF6nig Israels?","Saul","David","Salomo","Samuel"],["Bibel","Auf was f\xFCr einen Baum kletterte Zach\xE4us?","Maulbeerfeigenbaum","Olivenbaum","Zeder","Dattelpalme"],["Bibel","Wo wurde Wasser zu Wein?","In Kana","In Kafarnaum","In Betanien","In Jericho"],["Weihnachten","In welchem Land liegt der Ort, in dem \u201EStille Nacht\u201C zum ersten Mal erklang?","\xD6sterreich","Deutschland","Schweiz","Italien"],["Weihnachten","In welcher Stadt findet der Striezelmarkt statt?","Dresden","Leipzig","Erfurt","N\xFCrnberg"],["Weihnachten","Aus welcher Region kommen Schwibb\xF6gen und R\xE4ucherm\xE4nnchen?","Aus dem Erzgebirge","Aus dem Schwarzwald","Aus dem Harz","Aus dem Allg\xE4u"],["Weihnachten","Welches Land schenkt London jedes Jahr den Baum f\xFCr den Trafalgar Square?","Norwegen","Schweden","Kanada","Finnland"],["Weihnachten","Welcher Baum steht in Deutschland am h\xE4ufigsten als Christbaum im Wohnzimmer?","Nordmanntanne","Blaufichte","Rotfichte","Kiefer"],["Weihnachten","Wer gilt als Erfinder des Adventskranzes?","Johann Hinrich Wichern","Martin Luther","Friedrich Fr\xF6bel","Adolph Kolping"],["Weihnachten","In welcher Sprache w\xFCnscht man sich \u201EGod jul\u201C?","Schwedisch","Niederl\xE4ndisch","Ungarisch","Portugiesisch"],["Weihnachten","In welcher Sprache hei\xDFt es \u201EBuon Natale\u201C?","Italienisch","Spanisch","Portugiesisch","Rum\xE4nisch"],["Weihnachten","Was bedeutet das lateinische Wort \u201EAdventus\u201C?","Ankunft","Stille","Licht","Winter"],["Weihnachten","Wer schrieb die Geschichte vom geizigen Ebenezer Scrooge?","Charles Dickens","Mark Twain","Oscar Wilde","Jules Verne"],["Weihnachten","Wer komponierte das Weihnachtsoratorium \u201EJauchzet, frohlocket\u201C?","Johann Sebastian Bach","Georg Friedrich H\xE4ndel","Joseph Haydn","Wolfgang Amadeus Mozart"],["Weihnachten","Aus welchem Werk stammt das ber\xFChmte \u201EHalleluja\u201C von H\xE4ndel?","Der Messias","Die Sch\xF6pfung","Die Zauberfl\xF6te","Fidelio"],["Weihnachten","Welche Stadt ist weltber\xFChmt f\xFCr ihr Marzipan?","L\xFCbeck","Rostock","Flensburg","Bremerhaven"],["Erdkunde","Wie hei\xDFt die Hauptstadt von Australien?","Canberra","Sydney","Melbourne","Perth"],["Erdkunde","Wie hei\xDFt die Hauptstadt von Kanada?","Ottawa","Toronto","Montreal","Vancouver"],["Erdkunde","Welches Bundesland hat die wenigsten Einwohner?","Bremen","Saarland","Hamburg","Mecklenburg-Vorpommern"],["Erdkunde","Wie viele L\xE4nder durchflie\xDFt oder ber\xFChrt die Donau?","10","5","7","14"],["Erdkunde","Welcher Fluss flie\xDFt durch Paris?","Seine","Loire","Rh\xF4ne","Garonne"],["Erdkunde","Wie hei\xDFt der h\xF6chste Berg \xD6sterreichs?","Gro\xDFglockner","Wildspitze","Dachstein","Gro\xDFvenediger"],["Erdkunde","Zu welchem K\xF6nigreich geh\xF6rt Gr\xF6nland?","D\xE4nemark","Norwegen","Schweden","Gro\xDFbritannien"],["Erdkunde","Welcher See ist der gr\xF6\xDFte, der ganz in Deutschland liegt?","M\xFCritz","Chiemsee","Starnberger See","Schweriner See"],["Erdkunde","Welches Land grenzt nicht an Deutschland?","Slowakei","Luxemburg","D\xE4nemark","Belgien"],["Erdkunde","Welcher Staat ist der kleinste der Welt?","Vatikanstadt","Monaco","San Marino","Liechtenstein"],["Erdkunde","Welche Gro\xDFstadt liegt auf zwei Kontinenten?","Istanbul","Athen","Kairo","Lissabon"],["Erdkunde","In welcher Stadt steht das V\xF6lkerschlachtdenkmal?","Leipzig","Dresden","Kassel","Koblenz"],["Erdkunde","In welchem dieser L\xE4nder zahlt man nicht mit Euro?","D\xE4nemark","Finnland","Slowenien","Estland"],["Erdkunde","Auf welchem Kontinent steht der Kilimandscharo?","Afrika","Asien","S\xFCdamerika","Australien"],["Erdkunde","Wie viele offizielle Zeitzonen hat China?","1","3","5","8"],["Erdkunde","Welche Sprache hat weltweit die meisten Muttersprachler?","Mandarin-Chinesisch","Englisch","Spanisch","Hindi"],["Natur","Wie viele Herzen hat ein Oktopus?","3","1","2","8"],["Natur","Welches ist das schnellste Landtier?","Gepard","L\xF6we","Strau\xDF","Windhund"],["Natur","Welches S\xE4ugetier kann wirklich fliegen, nicht nur gleiten?","Fledermaus","Flugh\xF6rnchen","Riesengleiter","Kurzkopfgleitbeutler"],["Natur","Wie hei\xDFt das weibliche Wildschwein?","Bache","Ricke","F\xE4he","Keiler"],["Natur","Welcher Vogel kann r\xFCckw\xE4rts fliegen?","Kolibri","Schwalbe","Falke","Eisvogel"],["Natur","Welcher Planet ist der Sonne am n\xE4chsten?","Merkur","Venus","Mars","Erde"],["Natur","Wie lange braucht das Sonnenlicht ungef\xE4hr bis zur Erde?","8 Minuten","8 Sekunden","8 Stunden","8 Tage"],["Natur","Wie viele Arme hat eine typische Schneeflocke?","6","4","5","8"],["Natur","Woraus besteht unsere Luft zum gr\xF6\xDFten Teil?","Stickstoff","Sauerstoff","Kohlendioxid","Wasserstoff"],["Natur","Was ist botanisch gesehen eine Beere?","Die Banane","Die Erdbeere","Die Himbeere","Die Brombeere"],["Natur","Wo gibt es keine wild lebenden Pinguine?","In der Arktis","In S\xFCdafrika","In Chile","In Neuseeland"],["Natur","Welcher ist der l\xE4ngste Knochen im K\xF6rper?","Oberschenkelknochen","Schienbein","Oberarmknochen","Elle"],["Natur","Wo sitzen die kleinsten Knochen des Menschen?","Im Ohr","In der Nase","Im kleinen Finger","Im kleinen Zeh"],["Natur","Welcher Nadelbaum verliert im Winter seine Nadeln?","L\xE4rche","Fichte","Tanne","Kiefer"],["Natur","Wie viele Kammern hat der Magen einer Kuh?","4","2","3","7"],["Natur","Welche Blutgruppe gilt bei roten Blutk\xF6rperchen als Universalspender?","0 negativ","AB positiv","A positiv","B negativ"],["Natur","Wie hei\xDFt das Junge vom Reh?","Kitz","Frischling","Welpe","Lamm"],["K\xFCche","Aus welcher Pflanze gewinnt man Safran?","Krokus","Lilie","Distel","Ringelblume"],["K\xFCche","Woraus besteht Marzipan haupts\xE4chlich?","Mandeln und Zucker","Haseln\xFCsse und Honig","Kokos und Zucker","Pistazien und Butter"],["K\xFCche","Woraus wird Tofu gemacht?","Sojabohnen","Reis","Kichererbsen","Weizen"],["K\xFCche","Was macht Currypulver gelb?","Kurkuma","Koriander","Kreuzk\xFCmmel","Zimt"],["K\xFCche","Aus welchem Teil der Pflanze kommt Zimt?","Aus der Rinde","Aus der Wurzel","Aus den Samen","Aus den Bl\xFCten"],["K\xFCche","Was sind Gew\xFCrznelken?","Getrocknete Bl\xFCtenknospen","Getrocknete Beeren","Samen","Wurzelst\xFCcke"],["K\xFCche","Was ist die Hauptzutat von Guacamole?","Avocado","Gurke","Erbsen","Paprika"],["K\xFCche","Aus welchem Land muss echter Feta kommen?","Griechenland","T\xFCrkei","Bulgarien","Italien"],["Geschichte","Wer druckte in Europa als Erster mit beweglichen Metalllettern?","Johannes Gutenberg","Martin Luther","Albrecht D\xFCrer","Nikolaus Kopernikus"],["Geschichte","Wer meldete 1886 das Patent f\xFCr das erste Auto mit Benzinmotor an?","Carl Benz","Gottlieb Daimler","Nicolaus Otto","Rudolf Diesel"],["Geschichte","Wer machte 1888 die erste lange Autofahrt der Welt?","Bertha Benz","Margarete Steiff","Melitta Bentz","K\xE4the Kruse"],["Geschichte","Was erfand die Dresdnerin Melitta Bentz?","Den Kaffeefilter","Den Teebeutel","Die Thermoskanne","Den Dosen\xF6ffner"],["Geschichte","Wer betrat 1969 als Erster den Mond?","Neil Armstrong","Buzz Aldrin","Michael Collins","John Glenn"],["Geschichte","Wer war der erste Bundeskanzler?","Konrad Adenauer","Ludwig Erhard","Theodor Heuss","Willy Brandt"],["Geschichte","In welchem Jahr sank die Titanic?","1912","1898","1905","1923"],["Geschichte","Wo \xFCbersetzte Luther das Neue Testament ins Deutsche?","Auf der Wartburg","Auf der Veste Coburg","In Schloss Neuschwanstein","Auf Burg Hohenzollern"],["Geschichte","In welcher Stadt fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?","Athen","Paris","London","Rom"],["Geschichte","Aus welchem Land kommt Lego?","D\xE4nemark","Schweden","Niederlande","Deutschland"],["Alltag","Welches Metall hat das chemische Zeichen Au?","Gold","Silber","Kupfer","Aluminium"],["Alltag","Was misst ein Barometer?","Luftdruck","Luftfeuchtigkeit","Temperatur","Windgeschwindigkeit"],["Alltag","Wie viele Minuten hat ein Tag?","1440","1240","1640","3600"],["Alltag","F\xFCr welche Zahl steht das r\xF6mische L?","50","5","100","500"],["Alltag","Wie viele Karten hat ein Skatblatt?","32","24","36","52"],["Alltag","Wie viele Punkte hat ein Spielw\xFCrfel insgesamt?","21","18","20","24"],["Alltag","Wie viele Felder hat ein Schachbrett?","64","48","81","100"],["Alltag","Wie viele St\xFCck sind ein Schock?","60","12","100","144"],["Alltag","Welches Wort ergibt r\xFCckw\xE4rts gelesen wieder dasselbe Wort?","Rentner","Kellner","G\xE4rtner","Partner"],["Musik & Kunst","Wie viele Tasten hat ein normales Klavier?","88","72","96","104"],["Musik & Kunst","Wie viele Saiten hat eine Geige?","4","3","5","6"],["Musik & Kunst","Wer malte die \u201ESternennacht\u201C?","Vincent van Gogh","Claude Monet","Paul C\xE9zanne","Gustav Klimt"],["Musik & Kunst","In welchem Museum h\xE4ngt die Mona Lisa?","Louvre","Prado","Uffizien","Vatikanische Museen"],["Musik & Kunst","Welches Instrument hat Saiten und Pedale und wird gezupft?","Konzertharfe","Cello","Laute","Mandoline"],["Musik & Kunst","Wer schrieb das M\xE4rchen \u201EDie Schneek\xF6nigin\u201C?","Hans Christian Andersen","Br\xFCder Grimm","Wilhelm Hauff","Ludwig Bechstein"],["Musik & Kunst","Wer erfand den Lausbuben Michel aus L\xF6nneberga?","Astrid Lindgren","Erich K\xE4stner","Otfried Preu\xDFler","Selma Lagerl\xF6f"],["Musik & Kunst","Welcher Komponist wurde im Alter fast v\xF6llig taub?","Ludwig van Beethoven","Wolfgang Amadeus Mozart","Franz Schubert","Joseph Haydn"],["Sport","Wie lang ist ein Marathon?","42,195 km","40,5 km","38,75 km","45 km"],["Sport","Wie viele Spieler pro Team stehen beim Hallenvolleyball auf dem Feld?","6","5","7","8"],["Sport","Wie oft wurde Deutschland Fu\xDFball-Weltmeister der M\xE4nner?","4-mal","2-mal","3-mal","5-mal"],["Sport","Wie viele Schanzen-Orte hat die Vierschanzentournee in Deutschland?","2","1","3","4"],["Sport","Welche zwei Sportarten kombiniert Biathlon?","Langlauf und Schie\xDFen","Abfahrt und Schie\xDFen","Langlauf und Skispringen","Eislauf und Schie\xDFen"],["Sport","Wie hei\xDFt der Stein-Sport, bei dem auf dem Eis gewischt wird?","Curling","Bobfahren","Skeleton","Shorttrack"]];var i1=[["Wie hoch ist die Zugspitze?",2962,1e3,5e3,10,"Meter"],["Wie hoch ist der Eiffelturm samt Antenne?",330,100,600,5,"Meter"],["Wie hoch ist der K\xF6lner Dom?",157,50,300,1,"Meter"],["Wie viele Stufen f\xFChren auf die Aussichtsplattform des K\xF6lner Doms?",533,100,1e3,1,"Stufen"],["Wie lang ist der Rhein?",1230,300,3e3,10,"km"],["Wie lang ist die Donau?",2850,500,5e3,10,"km"],["Wie weit ist es Luftlinie von Berlin nach Rom?",1180,300,3e3,10,"km"],["Wie weit ist es Luftlinie von Berlin nach New York?",6385,2e3,12e3,50,"km"],["Wie weit ist der Mond im Schnitt von der Erde entfernt?",384400,5e4,1e6,5e3,"km"],["Wie viele Psalmen stehen in der Bibel?",150,20,300,1,"Psalmen"],["Wie viele B\xFCcher hat die Lutherbibel, ohne die Apokryphen?",66,20,120,1,"B\xFCcher"],["Wie alt wurde Methusalem laut Bibel?",969,100,1500,1,"Jahre"],["Wie viele Ellen lang war die Arche Noah laut Bibel?",300,50,1e3,10,"Ellen"],["Wie viele Fische zogen die J\xFCnger laut Johannes 21 an Land?",153,10,500,1,"Fische"],["Wie alt war Abraham, als Isaak geboren wurde?",100,30,200,1,"Jahre"],["In welchem Jahr wurde \u201EStille Nacht\u201C zum ersten Mal gesungen?",1818,1600,1950,1,"","jahr"],["In welchem Jahr wurde der Eiffelturm fertig?",1889,1700,1950,1,"","jahr"],["In welchem Jahr stellte Apple das erste iPhone vor?",2007,1990,2020,1,"","jahr"],["In welchem Jahr bekam Alexander Graham Bell das Patent aufs Telefon?",1876,1750,1950,1,"","jahr"],["In welchem Jahr brach der Vesuv aus und begrub Pompeji?",79,0,600,1,"n. Chr.","jahr"],["Wie viele Mitgliedsstaaten haben die Vereinten Nationen?",193,50,300,1,"Staaten"],["Wie viele Knochen hat ein erwachsener Mensch?",206,50,500,1,"Knochen"],["In welcher Zeit lief Usain Bolt den 100-Meter-Weltrekord?",9.58,8,12,.01,"Sekunden"],["Wie hoch ist der Hochsprung-Weltrekord der M\xE4nner?",2.45,1.8,3.2,.01,"Meter"],["Wie tief ist der Bodensee an der tiefsten Stelle?",251,20,600,1,"Meter"],["Wie hoch ist das h\xF6chste Geb\xE4ude der Welt, der Burj Khalifa?",828,300,1500,1,"Meter"],["Wie kalt war die tiefste je am Boden gemessene Temperatur?",-89.2,-150,-20,.1,"\xB0C"],["Wie hei\xDF ist die Oberfl\xE4che der Sonne ungef\xE4hr?",5500,1e3,2e4,100,"\xB0C"],["Wie viele Thesen ver\xF6ffentlichte Martin Luther 1517?",95,10,200,1,"Thesen"],["Wie viele Felder hat ein Monopoly-Brett?",40,20,80,1,"Felder"],["Wie lang ist die Golden Gate Bridge insgesamt?",2737,500,6e3,10,"Meter"],["Wie hoch ist die Elbphilharmonie in Hamburg?",110,30,250,1,"Meter"],["Wie hoch ist die Freiheitsstatue mit Sockel?",93,30,250,1,"Meter"],["Wie hoch ist der Berliner Fernsehturm?",368,100,700,1,"Meter"],["Wie lang ist der Gotthard-Basistunnel?",57,10,120,1,"km"],["Wie schnell ist der Schall in der Luft bei 20 Grad?",343,100,1e3,1,"m/s"],["Wie viele Monate dauert die Schwangerschaft beim Elefanten?",22,6,40,1,"Monate"],["Wie gro\xDF ist der Umfang der Erde am \xC4quator?",40075,1e4,1e5,500,"km"],["Wie viele Jahre war Elisabeth II. K\xF6nigin?",70,30,90,1,"Jahre"],["Nach wie vielen Tagen hat der Merkur die Sonne umrundet?",88,20,400,1,"Tage"],["Wie viele Z\xE4hne hat ein vollst\xE4ndiges Gebiss mit Weisheitsz\xE4hnen?",32,16,50,1,"Z\xE4hne"],["Im Lied \u201EThe Twelve Days of Christmas\u201C: Wie viele Geschenke sind es zusammen?",364,12,1e3,1,"Geschenke"]],s1=[["Vom gr\xF6\xDFten zum kleinsten Land",[["Kanada","9,98 Mio. km\xB2"],["Brasilien","8,5 Mio. km\xB2"],["Indien","3,29 Mio. km\xB2"],["Deutschland","0,36 Mio. km\xB2"]]],["Was gab es zuerst? \xC4lteste Erfindung zuerst",[["Gutenbergs Buchdruck","um 1450"],["Dampflokomotive","1804"],["Telefon-Patent","1876"],["Fernsehen","1920er"]]],["Vom leichtesten zum schwersten Tier",[["Igel","rund 1 kg"],["Dachs","rund 10 kg"],["Reh","rund 20 kg"],["Elch","mehrere 100 kg"]]],["Von der Sonne nach au\xDFen",[["Merkur","1."],["Venus","2."],["Erde","3."],["Mars","4."]]],["Vom k\xFCrzesten zum l\xE4ngsten Fluss",[["Main","rund 527 km"],["Elbe","rund 1.094 km"],["Rhein","rund 1.230 km"],["Donau","rund 2.850 km"]]],["Vom niedrigsten zum h\xF6chsten Berg",[["Brocken","1.141 m"],["Feldberg im Schwarzwald","1.493 m"],["Watzmann","2.713 m"],["Zugspitze","2.962 m"]]],["Von der gr\xF6\xDFten zur kleinsten Stadt (Einwohner)",[["Berlin","1."],["Hamburg","2."],["M\xFCnchen","3."],["K\xF6ln","4."]]],["Von Nord nach S\xFCd",[["Kiel","54,3\xB0 Nord"],["Hannover","52,4\xB0 Nord"],["N\xFCrnberg","49,5\xB0 Nord"],["M\xFCnchen","48,1\xB0 Nord"]]],["Von Nord nach S\xFCd",[["Oslo","59,9\xB0 Nord"],["Berlin","52,5\xB0 Nord"],["Rom","41,9\xB0 Nord"],["Athen","38,0\xB0 Nord"]]],["Wer lebte laut Bibel zuerst?",[["Noah","Sintflut"],["Abraham","Erzvater"],["Mose","Auszug aus \xC4gypten"],["David","K\xF6nig"]]],["Reihenfolge der B\xFCcher in der Bibel, vorne zuerst",[["1. Mose","ganz vorne"],["Psalmen","Mitte"],["Matth\xE4us","Beginn Neues Testament"],["Offenbarung","ganz hinten"]]],["Die Sch\xF6pfung: Was kam zuerst?",[["Licht","1. Tag"],["Land und Pflanzen","3. Tag"],["Sonne und Mond","4. Tag"],["Mensch","6. Tag"]]],["Die Weihnachtsgeschichte: Was geschah zuerst?",[["Der Engel kommt zu Maria","Lukas 1"],["Reise nach Bethlehem","Lukas 2,4"],["Geburt von Jesus","Lukas 2,7"],["Die Hirten kommen","Lukas 2,16"]]],["Wer war zuerst im Kanzleramt?",[["Konrad Adenauer","ab 1949"],["Willy Brandt","ab 1969"],["Helmut Kohl","ab 1982"],["Angela Merkel","ab 2005"]]],["Was geschah zuerst?",[["Untergang der Titanic","1912"],["Mondlandung","1969"],["Fall der Berliner Mauer","1989"],["Euro-Bargeld","2002"]]],["Was kam zuerst?",[["Walkman","1979"],["Erste SMS","1992"],["Wikipedia","2001"],["iPhone","2007"]]],["Vom \xE4ltesten zum j\xFCngsten Bauwerk",[["Cheops-Pyramide","um 2600 v. Chr."],["Kolosseum in Rom","um 80 n. Chr."],["Notre-Dame in Paris","ab 1163"],["Eiffelturm","1889"]]],["Vom niedrigsten zum h\xF6chsten Bauwerk",[["Freiheitsstatue mit Sockel","93 m"],["K\xF6lner Dom","157 m"],["Eiffelturm","330 m"],["Burj Khalifa","828 m"]]],["Wer wurde zuerst geboren?",[["Johann Sebastian Bach","1685"],["Wolfgang Amadeus Mozart","1756"],["Ludwig van Beethoven","1770"],["Johannes Brahms","1833"]]],["Vom gr\xF6\xDFten zum kleinsten Kontinent",[["Asien","44,6 Mio. km\xB2"],["Afrika","30,3 Mio. km\xB2"],["Europa","10,5 Mio. km\xB2"],["Australien","rund 8 Mio. km\xB2"]]],["Vom k\xFCrzesten zum l\xE4ngsten Ma\xDF",[["Zentimeter","1 cm"],["Zoll","2,54 cm"],["Fu\xDF","30,48 cm"],["Meter","100 cm"]]],["Wer ist am k\xFCrzesten schwanger?",[["Kaninchen","rund 1 Monat"],["Hund","rund 2 Monate"],["Mensch","rund 9 Monate"],["Elefant","rund 22 Monate"]]],["Die Erde: von au\xDFen nach innen",[["Erdkruste","au\xDFen"],["Erdmantel","darunter"],["\xC4u\xDFerer Kern","fl\xFCssig"],["Innerer Kern","fest"]]],["Der Regenbogen: von au\xDFen nach innen",[["Rot","au\xDFen"],["Gelb",""],["Gr\xFCn",""],["Violett","innen"]]],["Das Leben von Mose: Was geschah zuerst?",[["Im K\xF6rbchen auf dem Nil","2. Mose 2"],["Der brennende Dornbusch","2. Mose 3"],["Durchs Schilfmeer","2. Mose 14"],["Die Zehn Gebote","2. Mose 20"]]]],r1=[["In Edinburgh lebt der Pinguin Sir Nils Olav. In der norwegischen Garde tr\xE4gt er den Rang \u2026","Generalmajor",["general","major"],["Oberkoch","Fahnentr\xE4ger","Ehrenadmiral"]],["Das Nationaltier von Schottland ist \u2026","das Einhorn",["einhorn"],["das Hochlandrind","der Dudelsackfisch","der Rothirsch"]],["In den 1830ern pries ein Arzt in Ohio Tomaten und Ketchup an als \u2026","Medizin",["medizin","arznei","medikament","heilmittel"],["Haarfarbe","Schuhcreme","Rostentferner"]],["In Japan geh\xF6rt zu Weihnachten f\xFCr viele Familien ein Festessen aus \u2026","frittiertem H\xE4hnchen",["h\xE4hnchen","huhn","kfc","chicken","h\xFChnchen"],["K\xE4sefondue","Erdnussbutterbroten","kalten Spaghetti"]],["Die erste Webcam der Welt zeigte den Forschern in Cambridge \u2026","eine Kaffeemaschine",["kaffee"],["den Parkplatz","ein Goldfischglas","die Kantinenschlange"]],["Luftpolsterfolie war 1957 eigentlich gedacht als \u2026","Tapete",["tapete"],["Schwimmweste","Fensterglas","Matratze"]],["In der schwedischen Stadt G\xE4vle steht jedes Weihnachten ein riesiges Tier aus Stroh. Es ist \u2026","ein Ziegenbock",["ziege","bock"],["ein Elch","ein Schwein","ein Dackel"]],["In Caracas fahren an Weihnachten viele Menschen fr\xFChmorgens zur Messe mit \u2026","Rollschuhen",["rollschuh","inliner","rollerblade"],["Traktoren","Tretbooten","Eselkarren"]],["In Island schenkt man sich am Heiligabend traditionell \u2026","B\xFCcher",["buch","b\xFCcher"],["Fischkonserven","Wollsocken mit Glocken","Vulkansteine"]],["1932 f\xFChrte Australien einen \u201EKrieg\u201C gegen Tiere, und die Tiere gewannen. Es waren \u2026","Emus",["emu"],["Kaninchen","Koalas","Kakadus"]],["Im Dorf Talkeetna in Alaska war 20 Jahre lang Ehrenb\xFCrgermeister \u2026","ein Kater",["kater","katze"],["ein Elch","der Postbote von nebenan","ein Papagei"]],["1518 konnten in Stra\xDFburg viele Menschen tagelang nicht aufh\xF6ren zu \u2026","tanzen",["tanz"],["lachen","niesen","singen"]],["1919 wurde ein Stadtteil von Boston \xFCberflutet, und zwar von \u2026","Melasse (Zuckersirup)",["melasse","sirup"],["Tomatensuppe","Milch","Seifenlauge"]],["Astronaut Alan Shepard spielte 1971 auf dem Mond \u2026","Golf",["golf"],["Federball","Frisbee","Tischtennis"]],["Damit sie im Schlaf nicht auseinandertreiben, halten sich manchmal an den Pfoten \u2026","Seeotter",["otter"],["Eisb\xE4ren","Biber","Waschb\xE4ren"]],["Nintendo gibt es seit 1889. Angefangen hat die Firma mit \u2026","Spielkarten",["karten"],["Reiskochern","Regenschirmen","Holzkreiseln"]],["Bevor Lamborghini Sportwagen baute, baute die Firma \u2026","Traktoren",["traktor","trecker"],["N\xE4hmaschinen","Espressomaschinen","K\xFChlschr\xE4nke"]],["Die Knete \u201EPlay-Doh\u201C wurde urspr\xFCnglich verkauft als \u2026","Tapetenreiniger",["reiniger","tapete"],["Kuchenteig","Fensterkitt","Badeseife"]],["Der Miterfinder der Zuckerwattemaschine, William Morrison, war von Beruf \u2026","Zahnarzt",["zahnarzt"],["Feuerwehrmann","Imker","Hutmacher"]],["Damit ihre Augen im dunklen Winter mehr Licht einfangen, wechseln Rentiere die Farbe im Auge zu \u2026","Blau",["blau"],["Rot","Silberwei\xDF","Pechschwarz"]],["Gegen verschluckte N\xE4gel und Dr\xE4hte geben Bauern ihren K\xFChen etwas zu schlucken, n\xE4mlich \u2026","einen Magneten",["magnet"],["einen Liter Speise\xF6l","Sauerkraut","Watteb\xE4llchen"]]],a1=["w\xFCrde auf einer einsamen Insel am l\xE4ngsten durchhalten?","hat auf einer Reise garantiert ein Pflaster dabei?","findet auch ohne Navi immer den Weg?","k\xF6nnte morgen ein Caf\xE9 er\xF6ffnen?","erz\xE4hlt die besten Geschichten?","lacht am ansteckendsten?","bleibt ruhig, wenn alle anderen nerv\xF6s werden?","hat das beste Ged\xE4chtnis f\xFCr Geburtstage?","repariert alles, was kaputtgeht?","k\xF6nnte in einer Quizsendung am weitesten kommen?","hat immer einen guten Rat?","steht freiwillig zum Sonnenaufgang auf?","k\xF6nnte ein Kinderbuch schreiben?","packt den Kofferraum am besten?","h\xE4tte im Garten den gr\xF6\xDFten K\xFCrbis?","k\xF6nnte \xFCberall neue Freunde finden?","w\xFCrde als Erste oder Erster beim Umzug helfen?","singt am sichersten die zweite Stimme?","kennt die besten Abk\xFCrzungen?","w\xFCrde eine Bergtour perfekt planen?","k\xF6nnte ein ganzes Wochenende ohne Handy auskommen?","verliert beim Spielen am elegantesten?","k\xF6nnte in einer Woche eine neue Sprache anfangen?","w\xFCrde das gem\xFCtlichste Hotel f\xFChren?","merkt zuerst, wenn es jemandem nicht gut geht?","hat das Zeug zum H\xFCttenwirt auf 2000 Metern?","backt die besten Pl\xE4tzchen?"],o1=["einen Elch auf Schlittschuhen","einen Schneemann im Sommerurlaub","ein Schaf, das den Stern bestaunt","ein Kamel im Schneesturm","eine Katze im Christbaum","einen Pinguin mit Regenschirm","das perfekte Weihnachtsessen","ein Haus auf R\xE4dern","einen B\xE4ren beim Angeln","eine Kuh auf Skiern","die Arche Noah bei Sturm","einen Fisch mit Schal","einen Hirten mit Taschenlampe","ein Auto mit viel zu viel Gep\xE4ck","eine Giraffe im Schlafsack","einen Igel mit Weihnachtskugeln","ein Walross in der Badewanne","einen Hund, der Pl\xE4tzchen backt","das gem\xFCtlichste Sofa der Welt","einen Esel mit Navigationsger\xE4t","ein Eichh\xF6rnchen beim Gro\xDFeinkauf","eine Schnecke beim Wettrennen","einen Leuchtturm im Schnee"],l1=[["Der Himmel ist auf dem Mars bei Sonnenuntergang rund um die Sonne bl\xE4ulich.",1],["Die Venus braucht f\xFCr eine Drehung um sich selbst l\xE4nger als f\xFCr eine Runde um die Sonne.",1],["Honig kann bei guter Lagerung jahrelang haltbar bleiben.",1],["Eisb\xE4ren haben unter dem Fell schwarze Haut.",1],["Die Chinesische Mauer kann man mit blo\xDFem Auge vom Mond aus sehen.",0],["Goldfische haben ein Ged\xE4chtnis von nur drei Sekunden.",0],["Flamingos sind rosa wegen ihres Futters.",1],["Der Ochse und der Esel werden in der Weihnachtsgeschichte bei Lukas erw\xE4hnt.",0],["Tomaten sind botanisch gesehen Fr\xFCchte.",1],["Blitze schlagen nie zweimal an derselben Stelle ein.",0],["Im Weltraum h\xF6rt man laute Explosionen kilometerweit.",0],["Das Herz einer Garnele liegt im Kopf-Brust-St\xFCck.",1],["Der Mount Everest ist der h\xF6chste Berg \xFCber dem Meeresspiegel.",1],["Auf Island gibt es aktive Vulkane.",1],["Schweden hat mehr als 200.000 Inseln.",1],["Der Vatikan hat eine eigene Fu\xDFballnationalmannschaft.",1],["Flederm\xE4use sind blind.",0],["Bananen wachsen zuerst nach unten und kr\xFCmmen sich dann nach oben.",1],["Der Eiffelturm ist im Sommer ein paar Zentimeter h\xF6her als im Winter.",1],["Das k\xFCrzeste Buch im Alten Testament ist Obadja.",1],["Mose schrieb laut Bibel den Psalm 23.",0],["Der Strau\xDF steckt bei Gefahr den Kopf in den Sand.",0],["Spinnen sind Insekten.",0],["Wasser dehnt sich beim Gefrieren aus.",1],["Der K\xF6lner Dom ist h\xF6her als das Ulmer M\xFCnster.",0],["Die Schweiz ist Mitglied der Europ\xE4ischen Union.",0],["Haie gab es schon vor den Dinosauriern.",1],["Der Bodensee grenzt an drei L\xE4nder.",1],["Kamele speichern in ihren H\xF6ckern Wasser.",0],["Pinguine leben am Nordpol.",0],["Papier wurde in China erfunden.",1],["Jesus hatte laut Bibel zw\xF6lf Apostel.",1],["Der Regenwald am Amazonas liegt zum gr\xF6\xDFten Teil in Brasilien.",1],["Ein Oktopus hat blaues Blut.",1],["Die Farbe des Weihnachtsmanns wurde von Coca-Cola erfunden.",0],["Das Lied \u201EO Tannenbaum\u201C kommt aus Deutschland.",1],["Diamanten bestehen aus Kohlenstoff.",1],["Die Sonne ist ein Planet.",0],["Der l\xE4ngste Fluss, der durch Deutschland flie\xDFt, ist der Rhein.",0],["Paulus geh\xF6rte zu den zw\xF6lf J\xFCngern, die mit Jesus durchs Land zogen.",0],["Der Apfel wird in der Geschichte vom S\xFCndenfall in der Bibel ausdr\xFCcklich genannt.",0],["Schnecken k\xF6nnen mehrere tausend Z\xE4hnchen haben.",1],["\xD6sterreich hat neun Bundesl\xE4nder.",1],["Deutschland hat 18 Bundesl\xE4nder.",0],["Die Alpen reichen bis nach Slowenien.",1],["Ein Kolibri kann in der Luft stehen.",1],["Auf der S\xFCdhalbkugel ist Weihnachten im Sommer.",1],["Ein Schaltjahr hat 367 Tage.",0],["Gl\xFChw\xFCrmchen sind K\xE4fer.",1]],c1=[["Wo steht der K\xF6lner Dom?",50.9413,6.9583,"de","K\xF6lner Dom"],["Wo ist die Zugspitze?",47.4211,10.9853,"de","Zugspitze"],["Wo steht Schloss Neuschwanstein?",47.5576,10.7498,"de","Schloss Neuschwanstein"],["Wo ist der Brocken im Harz?",51.7991,10.6156,"de","Brocken"],["Wo steht die Wartburg?",50.9661,10.3064,"de","Wartburg"],["Wo ist der Loreley-Felsen?",50.1394,7.7289,"de","Loreley"],["Wo steht die Dresdner Frauenkirche?",51.0519,13.7416,"de","Frauenkirche (Dresden)"],["Wo ist das Kap Arkona auf R\xFCgen?",54.6795,13.4325,"de","Kap Arkona"],["Wo steht das Ulmer M\xFCnster?",48.3984,9.9925,"de","Ulmer M\xFCnster"],["Wo steht die Porta Nigra?",49.7596,6.6439,"de","Porta Nigra"],["Wo ist das Heidelberger Schloss?",49.4106,8.7153,"de","Heidelberger Schloss"],["Wo stehen die Bremer Stadtmusikanten aus Bronze?",53.0762,8.8075,"de","Bremer Rathaus"],["Wo liegt die Insel Helgoland?",54.1825,7.8853,"de","Helgoland"],["Wo steht das Brandenburger Tor in Berlin?",52.5163,13.3777,"de","Brandenburger Tor"],["Wo ist der N\xFCrburgring?",50.3356,6.9475,"de","N\xFCrburgring"],["Wo liegt Wittenberg, die Stadt von Luthers 95 Thesen?",51.8666,12.6496,"de","Lutherstadt Wittenberg"],["Wo ist der N\xFCrnberger Christkindlesmarkt?",49.4539,11.0773,"de","N\xFCrnberg"],["Wo steht das Holstentor in L\xFCbeck?",53.8662,10.6797,"de","Holstentor"],["Wo steht der Eiffelturm?",48.8583,2.2945,"eu","Eiffelturm"],["Wo steht das Kolosseum?",41.8902,12.4922,"eu","Kolosseum"],["Wo ist die Akropolis?",37.9715,23.7257,"eu","Akropolis (Athen)"],["Wo steht der Big Ben?",51.5007,-.1246,"eu","Big Ben"],["Wo sitzt die Kleine Meerjungfrau?",55.6929,12.5993,"eu","Kleine Meerjungfrau (Kopenhagen)"],["Wo steht die Sagrada Fam\xEDlia?",41.4036,2.1744,"eu","Sagrada Fam\xEDlia"],["Wo steht der Schiefe Turm von Pisa?",43.723,10.3966,"eu","Schiefer Turm von Pisa"],["Wo ist der Vesuv?",40.8214,14.4264,"eu","Vesuv"],["Wo ist die Karlsbr\xFCcke?",50.0865,14.4114,"eu","Karlsbr\xFCcke"],["Wo steht das Atomium?",50.8949,4.3415,"eu","Atomium"],["Wo ist das Matterhorn?",45.9764,7.6586,"eu","Matterhorn"],["Wo steht der Stephansdom?",48.2085,16.3731,"eu","Stephansdom"],["Wo ist Loch Ness?",57.3,-4.45,"eu","Loch Ness"],["Wo ist der Felsen von Gibraltar?",36.1442,-5.3422,"eu","Gibraltar"],["Wo liegt Dublin?",53.3498,-6.2603,"eu","Dublin"],["Wo liegt Lissabon?",38.7223,-9.1393,"eu","Lissabon"],["Wo liegt Budapest?",47.4979,19.0402,"eu","Budapest"],["Wo steht die Stille-Nacht-Kapelle bei Salzburg?",47.9458,12.9358,"eu","Stille-Nacht-Kapelle"],["Wo liegt Stockholm?",59.3293,18.0686,"eu","Stockholm"],["Wo liegt Venedig?",45.4375,12.3358,"eu","Venedig"]];var Lh=[["w","Stille Nacht",84,"g4:1.5 a4:.5 g4:1 e4:3 g4:1.5 a4:.5 g4:1 e4:3 d5:2 d5:1 b4:3 c5:2 c5:1 g4:3"],["w","O Tannenbaum",96,"c4:.5 f4:.75 f4:.25 f4:1.5 g4:.5 a4:.75 a4:.25 a4:1.5 a4:.5 g4:.5 a4:.5 bb4:1 e4:1 g4:1 f4:1.5"],["w","Jingle Bells",170,"b4:1 b4:1 b4:2 b4:1 b4:1 b4:2 b4:1 d5:1 g4:1.5 a4:.5 b4:4 c5:1 c5:1 c5:1.5 c5:.5 c5:1 b4:1 b4:1 b4:.5 b4:.5 b4:1 a4:1 a4:1 b4:1 a4:2 d5:2"],["w","Alle Jahre wieder",110,"g4:1.5 a4:.5 g4:1 f4:1 e4:2 d4:2 c4:1 d4:.5 e4:.5 f4:1 e4:1 d4:3"],["w","Ihr Kinderlein, kommet",92,"g4:.5 g4:1 e4:.5 g4:.5 g4:1 e4:.5 g4:.5 f4:1 d4:.5 f4:.5 e4:1.5 g4:.5 g4:1 e4:.5 g4:.5 g4:1 e4:.5 g4:.5 f4:1 d4:.5 f4:.5 e4:1.5"],["w","O du fr\xF6hliche",104,"g4:2 a4:2 g4:1.5 f4:.5 e4:1 f4:1 g4:2 a4:2 g4:1.5 f4:.5 e4:1 f4:1"],["w","We Wish You a Merry Christmas",150,"d4:1 g4:1 g4:.5 a4:.5 g4:.5 f#4:.5 e4:1 e4:1 e4:1 a4:1 a4:.5 b4:.5 a4:.5 g4:.5 f#4:1 d4:1 d4:1 b4:1 b4:.5 c5:.5 b4:.5 a4:.5 g4:1 e4:1 d4:.5 d4:.5 e4:1 a4:1 f#4:1 g4:2"],["w","Morgen kommt der Weihnachtsmann",120,"c4:1 c4:1 g4:1 g4:1 a4:1 a4:1 g4:2 f4:1 f4:1 e4:1 e4:1 d4:1 d4:1 c4:2"],["w","Joy to the World",110,"d5:1 c#5:.75 b4:.25 a4:1.5 g4:.5 f#4:1 e4:1 d4:1.5 a4:.5 b4:1.5 b4:.5 c#5:1.5 c#5:.5 d5:3"],["v","Bruder Jakob",120,"c4:1 d4:1 e4:1 c4:1 c4:1 d4:1 e4:1 c4:1 e4:1 f4:1 g4:2 e4:1 f4:1 g4:2"],["v","Alle meine Entchen",120,"c4:.5 d4:.5 e4:.5 f4:.5 g4:1 g4:1 a4:.5 a4:.5 a4:.5 a4:.5 g4:2 a4:.5 a4:.5 a4:.5 a4:.5 g4:2"],["v","H\xE4nschen klein",120,"g4:1 e4:1 e4:2 f4:1 d4:1 d4:2 c4:1 d4:1 e4:1 f4:1 g4:1 g4:1 g4:2"],["v","Guten Abend, gut\u2019 Nacht",88,"e4:.75 e4:.25 g4:2 e4:.75 e4:.25 g4:2 e4:.5 g4:.5 c5:1 b4:1 a4:1 a4:1 g4:1 d4:.5 e4:.5 f4:1 d4:1 d4:.5 e4:.5 f4:2"],["v","Zum Geburtstag viel Gl\xFCck",110,"c4:.75 c4:.25 d4:1 c4:1 f4:1 e4:2 c4:.75 c4:.25 d4:1 c4:1 g4:1 f4:2"],["v","Amazing Grace",92,"d4:1 g4:2 b4:.5 g4:.5 b4:2 a4:1 g4:2 e4:1 d4:2 d4:1 g4:2 b4:.5 g4:.5 b4:2 a4:1 d5:4"],["v","Lobe den Herren",120,"c5:1 c5:1 g5:1 e5:1.5 d5:.5 c5:1 b4:1 a4:1 g4:1 a4:1 b4:1 c5:1 d5:3 c5:3"],["k","Freude, sch\xF6ner G\xF6tterfunken",120,"e4:1 e4:1 f4:1 g4:1 g4:1 f4:1 e4:1 d4:1 c4:1 c4:1 d4:1 e4:1 e4:1.5 d4:.5 d4:2"],["k","F\xFCr Elise",150,"e5:.5 d#5:.5 e5:.5 d#5:.5 e5:.5 b4:.5 d5:.5 c5:.5 a4:1.5 c4:.5 e4:.5 a4:.5 b4:1.5 e4:.5 g#4:.5 b4:.5 c5:2"],["k","Eine kleine Nachtmusik",130,"g4:1 r:.5 d4:.5 g4:1 r:.5 d4:.5 g4:.5 d4:.5 g4:.5 b4:.5 d5:2 c5:1 r:.5 a4:.5 c5:1 r:.5 a4:.5 c5:.5 a4:.5 f#4:.5 a4:.5 d4:2"],["k","Hochzeitsmarsch von Wagner",96,"c4:1 f4:.75 f4:.25 f4:2 c4:1 g4:.75 e4:.25 f4:2 c4:1 f4:.75 bb4:.25 bb4:1 a4:.75 g4:.25 f4:1 e4:.75 f4:.25 g4:2"],["k","An der sch\xF6nen blauen Donau",150,"d4:1 d4:1 f#4:1 a4:1 a4:2 a5:1 a5:2 f#5:1 f#5:2 d4:1 d4:1 f#4:1 a4:1 a4:2 a5:1 a5:2 g5:1 g5:2"],["k","Beethovens F\xFCnfte",120,"g4:.5 g4:.5 g4:.5 eb4:2.5 r:.5 f4:.5 f4:.5 f4:.5 d4:3"],["k","Der Fr\xFChling von Vivaldi",110,"e4:.5 g#4:.5 g#4:.5 g#4:.5 f#4:.25 e4:.25 b4:1.5 b4:.25 a4:.25 g#4:.5 g#4:.5 g#4:.5 f#4:.25 e4:.25 b4:1.5"]];var h1=[["b01.webp","Eule","Bussard","Waschb\xE4r","Luchs"],["b02.webp","Rotfuchs","Wolf","Marderhund","Sch\xE4ferhund"],["b03.webp","H\xF6rnchen","Marder","Biber","Hamster"],["b04.webp","Elch","Rentier","Rothirsch","Wildpferd"],["b05.webp","Eisb\xE4ren","Schafe","Polarf\xFCchse","Robben"],["b06.webp","K\xF6nigspinguine","Papageitaucher","Schwertwale","Kormorane"],["b07.webp","Schmetterling","Kolibri","Marienk\xE4fer","Libelle"],["b08.webp","Afrika aus dem All","S\xFCdamerika aus dem All","Australien aus dem All","Der Mars"],["b09.webp","Saturn","Jupiter","Neptun","Venus"],["b10.webp","Schloss Neuschwanstein","Burg Hohenzollern","Schloss Heidelberg","Die Wartburg"],["b11.webp","Eiffelturm","Berliner Funkturm","Tokyo Tower","Ein Strommast"],["b12.webp","Kolosseum in Rom","Porta Nigra in Trier","Akropolis in Athen","Arena von Verona"],["b13.webp","Freiheitsstatue","Christusstatue in Rio","Bavaria in M\xFCnchen","Goldelse in Berlin"],["b14.webp","Taj Mahal","Hagia Sophia","Petersdom","Felsendom"],["b15.webp","Schiefer Turm von Pisa","Big Ben","Campanile in Venedig","Leuchtturm von Genua"],["b16.webp","Ananas","Tannenzapfen","K\xFCrbisse","Artischocken"],["b17.webp","Klaviertasten","Zebrastreifen","Akkordeon","Domino-Steine"],["b18.webp","Zimtstangen","Brennholz","Kupferrohre","Zigarren aus Schokolade"],["b19.webp","Lebkuchenhaus","Puppenhaus","Fachwerkhaus im Schnee","Adventskalender"],["b20.webp","Hei\xDFluftballons","Seifenblasen","Lampions","Christbaumkugeln"],["b21.webp","Sonnenblumen","Mohnblumen","Weizenfeld","Tulpen"]];var ls={quiz:{t:"Schnelldenker",s:"Tippe am Handy auf die richtige Antwort. Der Erste bekommt 1000 Punkte, der N\xE4chste etwas weniger. Falsch gibt 0.",d:125,i:"blitz"},schaetz:{t:"Gut gesch\xE4tzt",s:"Schieb den Regler auf deinen Tipp. Je n\xE4her, desto mehr Punkte.",d:100,i:"regler"},bild:{t:"Nebelbild",s:"Das Bild wird langsam klar. Wer es fr\xFCh erkennt, bekommt mehr Punkte.",d:125,i:"auge"},malen:{t:"Schnelle Striche",s:"Male mit dem Finger aufs Handy. Danach verteilt ihr Herzen.",d:120,i:"stift"},wer:{t:"Wer von uns \u2026?",s:"Tippe auf eine Person. Punkte gibt es, wenn du denkst wie die meisten.",d:95,i:"leute"},musik:{t:"H\xF6r genau hin",s:"Der Fernseher spielt eine Melodie. Welche ist es?",d:130,i:"note"},bluff:{t:"Gut geflunkert",s:"Erfinde eine falsche Antwort, die echt klingt. Danach suchen alle die Wahrheit.",d:150,i:"maske"},karte:{t:"Wo ist das?",s:"Tippe am Handy auf die Landkarte. Je n\xE4her, desto besser.",d:105,i:"pin"},team:{t:"Tauziehen",s:"Zwei Teams. Stimmt der Satz oder nicht? Jede richtige Antwort zieht am Seil.",d:125,i:"seil"},sort:{t:"Der Reihe nach",s:"Tippe die vier Karten in der richtigen Reihenfolge an.",d:120,i:"liste"},kim:{t:"Was fehlt?",s:"Schau auf den Fernseher und merk dir alles. Gleich verschwindet etwas.",d:100,i:"lupe"},finale:{t:"Gipfelsturm",s:"F\xFCnf letzte Fragen. Nach jeder geht es bergauf, die letzte z\xE4hlt doppelt.",d:240,i:"gipfel"}},$s=(s,e)=>(e&&e.jahr?String(s):Number(s).toLocaleString("de-DE",{maximumFractionDigits:2}))+(e&&e.e?" "+e.e:"");var mh=["quiz","schaetz","bild","wer","malen","musik","karte","bluff","team","sort","kim"],u1={20:{N:70},40:{N:140},60:{N:205}},f1={gondel:"Seilbahn",sturm:"Schneesturm",stern:"Doppelstern",geschenk:"\xDCberraschung",schlitten:"Schlitten"},R3=[["\u{1F514}","Glocke"],["\u{1F56F}\uFE0F","Kerze"],["\u{1F381}","Geschenk"],["\u2B50","Stern"],["\u{1F34E}","Apfel"],["\u{1F9E6}","Socke"],["\u{1F511}","Schl\xFCssel"],["\u2615","Tasse"],["\u{1F4D6}","Buch"],["\u2702\uFE0F","Schere"],["\u{1F9E4}","Handschuhe"],["\u{1F968}","Brezel"],["\u{1F332}","Tanne"],["\u26C4","Schneemann"],["\u{1F98C}","Hirsch"],["\u{1F411}","Schaf"],["\u{1F682}","Lok"],["\u{1F3BA}","Trompete"],["\u{1F9C0}","K\xE4se"],["\u{1F36A}","Keks"],["\u{1F34A}","Orange"],["\u23F0","Wecker"],["\u2602\uFE0F","Schirm"],["\u{1F9E3}","Schal"],["\u{1F955}","M\xF6hre"],["\u{1F528}","Hammer"],["\u{1F4F7}","Kamera"],["\u26BD","Ball"],["\u{1F3B8}","Gitarre"],["\u{1F41F}","Fisch"],["\u{1F344}","Pilz"],["\u{1F9F8}","Teddy"],["\u{1F6B2}","Fahrrad"],["\u2693","Anker"],["\u{1FA9C}","Leiter"],["\u{1F36F}","Honig"]],tn=s=>{s=[...s];for(let e=s.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[s[e],s[t]]=[s[t],s[e]]}return s},d1={s:"skip"},Ml={s:"ende"},C3=(s,e,t,n)=>{let i=Math.PI/180,r=Math.sin((t-s)*i/2)**2+Math.cos(s*i)*Math.cos(t*i)*Math.sin((n-e)*i/2)**2;return 12742*Math.asin(Math.sqrt(r))},bl=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[^a-z0-9]/g,""),gh=(s,e)=>String(s||"").normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim().slice(0,e),Sl=28,wl=class{constructor(e){Object.assign(this,e),this.tempo=e.tempo||1,this.G=this.lade()||this.leer(),this.A={},this.pics={},this.laut=e.laut!==!1,this.G.players.forEach(t=>t.seen=0),this.lastT=Date.now(),this.iv=setInterval(()=>this.tick(),100),this.hb=0,this.dirty=!0}leer(e){return{ph:"lobby",et:0,players:e||[],host:null,seq:e?this.G.seq:1,opt:{min:40,ton:2,offen:!0,aus:[]},uhr:0,N:62,felder:{},reihe:[],cur:null,partie:(e?this.G.partie:0)+1}}get P(){return this.G.players}on(e){return Date.now()-e.seen<14e3}aktiv(){return this.P.filter(e=>this.on(e))}erwartet(){return this.P.filter(e=>Date.now()-e.seen<12e4)}msg(e){if(!e||typeof e.u!="string"||e.u.length>40)return;let t=this.P.find(i=>i.u===e.u),n=Date.now();if(e.t==="hallo"){if(!t){let r=gh(e.name,16);if(!r)return;if(this.P.length>=Sl)return this.direkt(e.u,{t:"voll"});if(!this.G.opt.offen)return this.direkt(e.u,{t:"zu"});let a=1;for(;this.P.some(o=>o.id===a);)a++;if(t={u:e.u,id:a,name:this.frei(r),fig:this.freieFig(e.fig),pos:0,pts:0,seen:n,st:{},neu:1},!["lobby","reise"].includes(this.G.ph)&&this.P.length){let o=this.P.map(l=>l.pos).sort((l,c)=>l-c);t.pos=o[Math.floor(o.length/3)]}(this.G.ph==="team"||this.G.cur&&this.G.cur.art==="team")&&(t.team=this.P.filter(o=>o.team===0).length<=this.P.filter(o=>o.team===1).length?0:1),this.P.push(t),this.save(),this.blick("dazu",t)}e.h&&e.h===this.H&&(t.chef=!0);let i=this.on(t);t.seen=n,this.leiter(),this.direkt(e.u,{t:"da",id:t.id}),i||(this.dirty=!0),this.push();return}if(!t)return this.direkt(e.u,{t:"fremd"});if(this.on(t)||(this.dirty=!0),t.seen=n,e.t==="tsch"){t.seen=0,this.push();return}if(e.t==="ich"){if(e.name){let i=gh(e.name,16);i&&i!==t.name&&(t.name=this.frei(i,t))}Number.isInteger(e.fig)&&e.fig>=0&&e.fig<Sl&&!this.P.some(i=>i!==t&&i.fig===e.fig)&&(t.fig=e.fig),this.blick("neu",t),this.save(),this.push();return}if(e.t==="re"){n-(t.re||0)>350&&Number.isInteger(e.e)&&e.e>=0&&e.e<6&&(t.re=n,this.blick("reakt",{p:t,e:e.e}));return}if(e.t==="bildfehlt"){let i=this.pics[e.n];i&&n-(i.z||0)>700&&(i.z=n,this.sende({t:"pic",n:e.n,k:this.key,d:i.d}));return}if(e.t==="a")return this.antwort(t,e);e.t==="c"&&t.id===this.G.host&&this.chef(e)}frei(e,t){let n=e,i=2;for(;this.P.some(r=>r!==t&&r.name.toLowerCase()===n.toLowerCase());)n=e.slice(0,14)+" "+i++;return n}freieFig(e){let t=new Set(this.P.map(r=>r.fig));if(Number.isInteger(e)&&e>=0&&e<Sl&&!t.has(e))return e;let n=[...Array(Sl).keys()].filter(r=>!t.has(r)),i=tn(n.filter(r=>![...t].some(a=>a%14===r%14)));return i.length?i[0]:n[0]}leiter(){let e=this.G,t=this.P.find(i=>i.chef&&this.on(i)),n=this.P.find(i=>i.id===e.host);if(t){e.host!==t.id&&!(e.wahl&&n&&this.on(n))&&(e.host=t.id,this.dirty=!0);return}if(!n||Date.now()-n.seen>45e3){let i=this.aktiv()[0];i&&i.id!==e.host&&(e.host=i.id,e.wahl=0,this.dirty=!0)}}antwort(e,t){let n=this.q;if(!n||t.k!==this.key||this.G.ph!=="antwort"||n.k!=="malen"&&this.A[e.id])return;let i=t.v,r=n.opts?n.opts.length:0,a=c=>Number.isInteger(c);if(n.k==="wahl"||n.k==="ja"){if(!a(i)||i<0||i>=r||n.eigen&&n.eigen[e.id]===i)return}else if(n.k==="regler"){if(i=Number(i),!isFinite(i)||i<n.min||i>n.max)return}else if(n.k==="ordnen"){if(!Array.isArray(i)||i.length!==4||new Set(i).size!==4||i.some(c=>!a(c)||c<0||c>3))return}else if(n.k==="karte"){if(!Array.isArray(i)||i.length!==4||i.some(c=>!isFinite(c)))return;i=i.map(Number)}else if(n.k==="person"){if(!this.P.some(c=>c.id===i))return}else if(n.k==="text"){if(i=gh(i,40),!i)return;let c=bl(i);if(n._wahr.some(h=>c.includes(h)||c.length>3&&h.includes(c))){this.direkt(e.u,{t:"wahr",k:this.key});return}}else if(n.k==="malen"){if(!Array.isArray(i)||i.length>400||JSON.stringify(i).length>14e3||!i.every(h=>Array.isArray(h)&&h.length<2e3&&h.every(u=>a(u)&&u>=0&&u<=255)))return;let c=this.A[e.id];if(c&&c.fertig)return;this.A[e.id]={v:i,el:0,fertig:!!t.f},this.blick("strich",e),this.dirty=!0;return}else if(n.k==="herzen"&&(!Array.isArray(i)||i.length>3||new Set(i).size!==i.length||i.some(c=>!a(c)||!n.n.includes(c)||n.eigen[e.id]===c)))return;let o=this.G.dur-this.G.left,l=Number(t.el);isFinite(l)||(l=o),l=Math.max(o-2500,Math.min(o,Math.max(0,l))),this.A[e.id]={v:i,el:Math.max(0,l)},this.blick("antwort",e),this.dirty=!0}chef(e){let t=this.G,n=e.x;if(n==="start"&&t.ph==="lobby"&&this.P.length)t.opt.min=u1[e.min]?+e.min:40,t.opt.aus=Array.isArray(e.aus)?e.aus.filter(i=>ls[i]):[],this.los();else if(n==="pause")t.pa=!t.pa,this.blick("pause");else if(n==="weiter")t.pa?t.pa=!1:this.fertig&&this.fertig(),this.blick("pause");else if(n==="ueber"&&this.q&&this.halt)t.pa=!1,this.halt(d1);else if(n==="raus"){let i=this.P.findIndex(r=>r.id===e.id);if(i>=0&&e.id!==t.host){let[r]=this.P.splice(i,1);this.direkt(r.u,{t:"raus"}),delete this.A[r.id],this.blick("weg",r)}}else if(n==="leiter")this.P.some(i=>i.id===e.id)&&(t.host=e.id,t.wahl=1);else if(n==="ende"&&!["lobby","ehrung","ende"].includes(t.ph))t.pa=!1,t.schluss=1,this.halt&&this.halt(Ml);else if(n==="neu"&&t.ph!=="lobby"){t.pa=!1;let i=this.G.opt,r=t.host,a=t.wahl;this.lauf=(this.lauf||0)+1,this.halt&&this.halt(Ml),this.G=this.leer(this.P.map(o=>({u:o.u,id:o.id,name:o.name,fig:o.fig,chef:o.chef,seen:o.seen,pos:0,pts:0,st:{}}))),Object.assign(this.G,{opt:i,host:r,wahl:a}),this.q=null,this.blick("lobby")}else n==="ton"?(t.opt.ton=Math.max(0,Math.min(3,e.v|0)),this.blick("ton")):n==="tuer"&&(t.opt.offen=!!e.v);this.save(),this.push()}tick(){let e=Date.now(),t=Math.min(1500,e-this.lastT);this.lastT=e;let n=this.G;!n.pa&&this.fertig&&(n.left-=t*this.tempo,n.ph!=="lobby"&&(n.uhr+=t*this.tempo),(n.left<=0||this.bis&&this.bis())&&(n.left=Math.max(0,n.left),this.fertig())),e-(this.lz||0)>1e3&&(this.lz=e,this.leiter()),e-this.hb>2200&&(this.dirty=!0),this.dirty&&e-this.hb>280&&this.push(1)}push(e){if(!e){this.dirty=!0;return}this.dirty=!1,this.hb=Date.now(),this.G.seq++,this.sende(this.oeff())}oeff(){let e=this.G,t=this.q,n={t:"z",s:e.seq,i:this.inst,ph:e.ph,k:this.key,l:Math.round(e.left||0),d:e.dur||0,pa:e.pa?1:0,h:e.host,N:e.N,to:e.opt.ton,of:e.opt.offen?1:0,mi:e.opt.min,pt:e.partie,P:this.P.map(i=>[i.id,i.name,i.fig,Math.min(i.pos,e.N),this.on(i)?1:0,i.team===void 0?-1:i.team,i.dbl?1:0])};return e.cur&&(n.e=[e.cur.art,e.et+1],e.ph==="etappe"&&(n.su=ls[e.cur.art].s)),t&&["lesen","zeigen","antwort","loesung"].includes(e.ph)&&(n.q=this.oq(t),n.g=Object.keys(this.A).filter(i=>t.k!=="malen"||this.A[i].fertig).map(Number)),e.ph==="loesung"&&t&&(n.lo=t.lo,n.r=this.R),e.ph==="zug"&&(n.zu=e.zug.map(i=>[i.id,i.s,i.ev||"",i.to2-i.to,i.g||0])),(e.ph==="ehrung"||e.ph==="ende")&&(n.eh=e.ehren),n}oq(e){let t={};for(let n in e)n[0]!=="_"&&n!=="lo"&&(t[n]=e[n]);return t}save(){this.sichere(this.G,this.used)}phase(e,t,n){let i=this.G;i.ph=e,i.dur=i.left=Math.round(t*1e3),this.bis=n;let r=this.lauf,a=new Promise((o,l)=>{let c=h=>u=>{this.fertig=this.halt=this.bis=null,h(u)};this.fertig=c(o),this.halt=c(l)}).then(()=>{if(r!==this.lauf)throw Ml});return this.save(),this.blick(e),this.push(1),a}alle(){return()=>{let e=this.erwartet();return e.length>0&&e.every(t=>this.A[t.id]&&(this.q.k!=="malen"||this.A[t.id].fertig))}}zieh(e,t,n){this.used[t]=this.used[t]||[];let i=this.used[t],r=e.map((o,l)=>l).filter(o=>!i.includes(o)&&(!n||n(e[o])));if(!r.length){let o=e.map((l,c)=>c).filter(l=>!n||n(e[l]));this.used[t]=i.filter(l=>!o.includes(l)),r=o}let a=r[Math.random()*r.length|0];return this.used[t].push(a),e[a]}los(){let e=this.G;e.N=u1[e.opt.min].N,e.et=0,e.uhr=0,e.zuletzt=[],e.gesehen=[],e.cur=null,e.schluss=0,this.P.forEach(a=>{a.pos=0,a.pts=0,a.ub=0,a.st={},a.dbl=0,delete a.team}),e.felder={};let t=["gondel","stern","sturm","geschenk","schlitten","gondel","geschenk"],n=0,i=4+(Math.random()*2|0),r=tn(t);for(;i<e.N-13;)e.felder[i]=r[n++%r.length],i+=3+(Math.random()*4|0);this.blick("brett"),this.weiter(!0)}fortsetzen(){let e=this.G;if(e.ph==="lobby"){this.blick("lobby");return}if(this.blick("brett"),e.ph==="ende"){this.blick("ende");return}if(e.ph==="ehrung")return this.ehrung(!0);e.pa=!1,this.weiter(!1,!0)}async weiter(e,t){let n=this.lauf=(this.lauf||0)+1,i=this.G;try{for(e&&await this.phase("reise",10),t&&await this.phase("gleich",4);;){if(!i.cur){let a=i.opt.min*6e4-i.uhr;if(i.schluss||a<25e4||i.et>2&&a<31e4)i.cur={art:"finale",qi:0,sam:{},fr:this.finalFragen()},await this.lift();else{let l=this.waehl(a);i.cur={art:l,qi:0,sam:{},fr:this.bau(l)}}i.cur.art==="team"&&this.teams();let o=!i.gesehen.includes(i.cur.art);o&&i.gesehen.push(i.cur.art),await this.phase("etappe",i.cur.art==="finale"?10:o?9:6)}let r=i.cur;for(;r.qi<r.fr.length;){let a=r.qi;try{await this.frage(r.fr[a],r)}catch(o){if(o===d1)r.qi=a+1,this.q=null;else throw o}r.art==="finale"&&r.neu&&(r.neu=!1,await this.zug())}if(this.q=null,r.art==="finale")break;r.art==="team"&&this.teamEnde(r),await this.zug()}await this.ehrung()}catch(r){if(n!==this.lauf)return;if(r===Ml)return this.ehrung();console.error(r),this.q=null,i.cur=null,setTimeout(()=>n===this.lauf&&this.weiter(!1),500)}}waehl(e){let t=this.G,n=o=>!t.opt.aus.includes(o)&&!(o==="musik"&&(!this.laut||!t.opt.ton))&&!(["wer","team","bluff","malen"].includes(o)&&this.aktiv().length<3)&&ls[o].d*1e3<e-225e3,i=mh.filter(n);i.length||(i=mh.filter(o=>!t.opt.aus.includes(o)&&!["wer","team","bluff","malen","musik"].includes(o))),i.length||(i=["quiz"]);let r=i.filter(o=>!t.zuletzt.includes(o)),a;return r.length?a=t.et<mh.length?r[0]:r[Math.random()*Math.min(3,r.length)|0]:(t.zuletzt=t.zuletzt.slice(-2),a=tn(i.filter(o=>!t.zuletzt.includes(o)))[0]||i[0]),t.zuletzt.push(a),a}wahlFrage(e,t,n,i){let r=tn([t,...n]);return{k:"wahl",q:e,opts:r,lo:r.indexOf(t),sek:25,...i}}quizFrage(e){let t=this.zieh(n1,"quiz",n=>!e.includes(n[0]));return e.push(t[0]),this.wahlFrage(t[1],t[2],t.slice(3),{b:t[0]})}finalFragen(){let e=[];return[0,1,2,3,4].map(t=>({...this.quizFrage(e),sek:20,mal:t===4?2:1,nr:t+1}))}bau(e){let t=n=>[...Array(n).keys()];if(e==="quiz"){let n=[];return t(3).map(()=>this.quizFrage(n))}if(e==="schaetz")return t(2).map(()=>{let n=this.zieh(i1,"schaetz");return{k:"regler",q:n[0],lo:n[1],min:n[2],max:n[3],st:n[4],e:n[5],jahr:n[6]?1:0,sek:32}});if(e==="sort")return t(2).map(()=>{let n=this.zieh(s1,"sort"),i=tn([0,1,2,3]);return{k:"ordnen",q:n[0],opts:i.map(r=>n[1][r][0]),lo:[0,1,2,3].map(r=>i.indexOf(r)),_a:n[1],sek:40}});if(e==="karte"){let n=Math.random()<.5;return t(2).map(i=>{let r=this.zieh(c1,"orte",a=>a[3]===(i===0===n?"de":"eu"));return{k:"karte",q:r[0],m:r[3],lo:[r[1],r[2]],sek:32}})}if(e==="bild")return t(3).map(()=>{let n=this.zieh(h1,"bild");return this.wahlFrage("Was ist hier zu sehen?",n[1],n.slice(2,5),{bild:n[0],sek:26})});if(e==="musik")return t(3).map(()=>{let n=this.zieh(Lh,"lied");return this.wahlFrage("Welche Melodie ist das?",n[1],tn(Lh.filter(i=>i[0]===n[0]&&i!==n)).slice(0,3).map(i=>i[1]),{lied:1,_n:n[3],_t:n[2],sek:26})});if(e==="kim")return t(2).map(n=>{let i=tn(R3).slice(0,n?14:11),r=i[Math.random()*i.length|0];return this.wahlFrage("Was fehlt jetzt?",r[1],tn(i.filter(a=>a!==r)).slice(0,3).map(a=>a[1]),{_kim:i,_weg:r,kim:1,sek:22,_f:tn([0,1,2]).length})});if(e==="wer")return t(2).map(()=>({k:"person",q:"Wer von uns "+this.zieh(a1,"wer"),sek:30}));if(e==="malen")return[{k:"malen",q:"Male "+this.zieh(o1,"malen")+"!",sek:45}];if(e==="bluff")return[{k:"text",b:this.zieh(r1,"bluff"),sek:50}].map(n=>({k:"text",q:n.b[0],_b:n.b,_wahr:[n.b[1],...n.b[2]].map(bl),sek:75}));if(e==="team")return t(5).map(n=>{let i=this.zieh(l1,"stimmt");return{k:"ja",q:i[0],opts:["Stimmt","Stimmt nicht"],lo:i[1]?0:1,sek:15,team:1,nr:n+1}})}teams(){tn(this.P).sort((t,n)=>n.pos-t.pos).forEach((t,n)=>t.team=[0,1,1,0][n%4]),this.G.seil=0,this.G.teamP=[0,0]}async frage(e,t){if(this.q=e,t.nr=t.qi+1,this.A={},this.R={},this.key=this.G.partie+"."+this.G.et+"."+t.qi+"."+e.k,e._kim&&await this.phase("zeigen",t.qi?11:10),await this.phase("lesen",this.lesezeit(e)),await this.phase("antwort",e.sek,this.alle()),await this.nach(.5),e.k==="text")return this.bluffWahl(e,t);if(e.k==="malen")return this.herzen(e,t);this.werte(e,t),t.qi++,t.neu=t.art==="finale",await this.phase("loesung",e.team?4.5:e.k==="karte"||e.k==="ordnen"||e.k==="regler"?9:e.k==="person"?8:7.5)}lesezeit(e){let t=e.q.length+(e.team?0:(e.opts||[]).join("").length);return Math.max(e.team?4:5,Math.min(16,3+t*.07))}nach(e){return new Promise(t=>setTimeout(t,e*1e3/this.tempo))}gib(e,t,n,i,r){e.sam[t]=(e.sam[t]||0)+n,this.R[t]=[Math.round(n*500),i?1:0,r||""]}stat(e,t,n){e.st[t]=(e.st[t]||0)+n}werte(e,t){let n=this.P.filter(i=>this.A[i.id]).map(i=>({p:i,...this.A[i.id]}));if(n.forEach(i=>{t.dabei=t.dabei||{},t.dabei[i.p.id]=1,this.stat(i.p,"dabei",1)}),e.k==="wahl"||e.k==="ja"){let i=n.filter(r=>r.v===e.lo).sort((r,a)=>r.el-a.el);if(e._z=e.opts.map((r,a)=>n.filter(o=>o.v===a).length),n.forEach(r=>{let a=i.indexOf(r),o=a>=0;o&&(this.stat(r.p,"richtig",1),this.stat(r.p,"zeit",r.el),r.p.pts+=Math.round(1e3*(1-r.el/(e.sek*2e3))));let l=o?Math.max(1,2-a*.1):0;e.team&&(l=0),l*=e.mal||1,this.gib(t,r.p.id,l,o,o&&!e.team&&i.length>1?a===0?"Du warst am schnellsten!":`Du warst Nummer ${a+1} von ${i.length} Richtigen.`:"")}),e._erste=i[0]&&i[0].p.id,e._top=i.slice(0,3).map(r=>[r.p.id,this.R[r.p.id][0]]),e._erste&&this.stat(i[0].p,"erste",1),e.team){let r=this.G,a=[0,1].map(o=>{let l=n.filter(h=>h.p.team===o),c=Math.max(1,this.aktiv().filter(h=>h.team===o).length);return l.filter(h=>h.v===e.lo).length/c});r.seil+=a[1]-a[0],e._an=a,n.forEach(o=>{o.v===e.lo&&this.stat(o.p,"tr",1)})}t.art==="quiz"&&i.forEach(r=>{t.voll=t.voll||{},t.voll[r.p.id]=(t.voll[r.p.id]||0)+1,t.voll[r.p.id]===3&&(t.sam[r.p.id]++,this.R[r.p.id][0]+=500,this.R[r.p.id][2]="Alle drei richtig: 500 Punkte extra!")})}else if(e.k==="regler"){n.forEach(o=>o.f=Math.abs(o.v-e.lo)),n.sort((o,l)=>o.f-l.f||o.el-l.el);let i=n.length,r=i?n[Math.ceil(i*.25)-1].f:0,a=i?n[Math.ceil(i*.6)-1].f:0;n.forEach((o,l)=>{let c=o.f<=r?2:o.f<=a?1:0;c===2&&this.stat(o.p,"nah",1),o.p.pts+=Math.round(900*(1-Math.min(1,o.f/(e.max-e.min)))),this.gib(t,o.p.id,c,c>0,o.f<1e-9?"Genau getroffen!":l===0?"Am n\xE4chsten dran!":"")}),e._e=n.map(o=>[o.p.id,o.v])}else if(e.k==="ordnen")n.forEach(i=>{let r=i.v.filter((o,l)=>o===e.lo[l]).length,a=r===4?2:r>=2?1:0;a===2&&this.stat(i.p,"ordnung",1),i.p.pts+=r*220,this.gib(t,i.p.id,a,a>0,r===4?"Alles richtig!":r+" von 4 am richtigen Platz")}),e._z=n.filter(i=>this.R[i.p.id][0]===2).length,e._n=n.length;else if(e.k==="karte"){let[i,r]=e.m==="de"?[60,160]:[200,500];n.forEach(a=>a.f=C3(e.lo[0],e.lo[1],a.v[2],a.v[3])),n.sort((a,o)=>a.f-o.f),n.forEach((a,o)=>{let l=o===0||a.f<i?2:a.f<r?1:0;l===2&&this.stat(a.p,"karte",1),a.p.pts+=Math.round(900*Math.max(0,1-a.f/(r*3))),this.gib(t,a.p.id,l,l>0,Math.round(a.f)+" km daneben")}),e._e=n.map(a=>[a.p.id,a.v[0],a.v[1],Math.round(a.f)])}else if(e.k==="person"){let i={};n.forEach(l=>i[l.v]=(i[l.v]||0)+1);let r=Object.entries(i).map(([l,c])=>[+l,c]).sort((l,c)=>c[1]-l[1]);e.lo=r.slice(0,3);let a=r[0]?r[0][1]:0,o=(r.find(l=>l[1]<a)||[0,0])[1];n.forEach(l=>{let c=i[l.v],h=c===a?2:c===o?1:0;l.p.pts+=h*300,h===2&&this.stat(l.p,"mehrheit",1),this.gib(t,l.p.id,h,h>0,h===2?"Wie die meisten!":"")})}}async bluffWahl(e,t){let n=e._b,i=new Map;for(let f of this.P){let L=this.A[f.id];if(!L)continue;let x=bl(L.v);i.has(x)||i.set(x,{x:L.v,w:[]}),i.get(x).w.push(f.id)}let r=tn([...i.values()]).slice(0,6),a=tn(n[3]).filter(f=>!i.has(bl(f)));for(;r.length<3&&a.length;)r.push({x:a.pop(),w:[]});r=tn([{x:n[1],w:null},...r]);let o={};r.forEach((f,L)=>f.w&&f.w.forEach(x=>o[x]=L));let l=this.P.filter(f=>this.A[f.id]).map(f=>f.id),c={k:"wahl",q:e.q,opts:r.map(f=>f.x),lo:r.findIndex(f=>f.w===null),sek:32,eigen:o,bl:1,_w:r.map(f=>f.w)};this.q=c,this.A={},this.R={},this.key+="w",await this.phase("lesen",this.lesezeit(c)),await this.phase("antwort",c.sek,this.alle()),await this.nach(.5);let h=this.P.filter(f=>this.A[f.id]).map(f=>({p:f,v:this.A[f.id].v}));c._z=c.opts.map((f,L)=>h.filter(x=>x.v===L).map(x=>x.p.id));let u={},d={};h.forEach(f=>{f.v===c.lo&&(u[f.p.id]=2,d[f.p.id]="Wahrheit erkannt!",f.p.pts+=700,this.stat(f.p,"wahrheit",1))}),r.forEach((f,L)=>{if(!f.w)return;let x=c._z[L].length;f.w.forEach(m=>{let g=this.P.find(S=>S.id===m);!g||!x||(u[m]=(u[m]||0)+Math.min(3,x),d[m]=(d[m]?d[m]+" ":"")+x+(x===1?" Person":" Leute")+" reingelegt!",g.pts+=200*x,this.stat(g,"bluff",x))})}),t.dabei={},[...new Set([...l,...h.map(f=>f.p.id)])].forEach(f=>{t.dabei[f]=1;let L=this.P.find(x=>x.id===f);L&&this.stat(L,"dabei",1),this.gib(t,f,u[f]||0,!!u[f],d[f])}),l.forEach(f=>{o[f]===void 0&&!u[f]&&this.gib(t,f,1,!0,"Dein Bluff kam nicht dran.")}),t.qi++,await this.phase("loesung",11)}async herzen(e,t){let n=tn(this.P.filter(f=>this.A[f.id]&&this.A[f.id].v.length));if(!n.length){t.qi++;return}this.key+="h",this.pics={};let i={};n.forEach((f,L)=>{this.pics[L+1]={d:this.A[f.id].v,p:f.id},i[f.id]=L+1}),t.dabei={},n.forEach(f=>{t.dabei[f.id]=1,this.stat(f,"dabei",1)});let r={k:"herzen",q:e.q,n:n.map((f,L)=>L+1),eigen:i,sek:38};this.q=r,this.A={},this.R={};let a=this.phase("antwort",r.sek,n.length<2?()=>!0:this.alle()),o=0,l=this.key,c=setInterval(()=>{let f=r.n[o++];if(!f||this.key!==l)return clearInterval(c);this.sende({t:"pic",n:f,k:l,d:this.pics[f].d})},120);await a,await this.nach(.5);let h={};r.n.forEach(f=>h[f]=0),Object.values(this.A).forEach(f=>f.v.forEach(L=>h[L]++));let u=r.n.map(f=>[f,h[f],this.pics[f].p]).sort((f,L)=>L[1]-f[1]),d=[...new Set(u.map(f=>f[1]).filter(f=>f>0))];u.forEach(f=>{let L=d.indexOf(f[1]),x=f[1]===0?1:L===0?5:L===1?4:L===2?3:2,m=this.P.find(g=>g.id===f[2]);m&&(m.pts+=f[1]*150,this.stat(m,"herzen",f[1]),this.gib(t,f[2],x,f[1]>0,f[1]?f[1]+(f[1]===1?" Herz":" Herzen"):"Sch\xF6n gemalt!"))}),Object.keys(this.A).forEach(f=>t.dabei[f]=1),r.lo=u.slice(0,3).filter(f=>f[1]>0),t.qi++,await this.phase("loesung",10)}teamEnde(e){let t=this.G.seil,n=Math.abs(t)<.05?-1:t<0?0:1;e.sieg=n,this.P.forEach(i=>{if(i.team===void 0||!(e.dabei||{})[i.id])return;let r=n<0?2:i.team===n?3:1;e.sam[i.id]=r+((i.st.tr||0)>=4?1:0),i.team===n&&this.stat(i,"team",1),i.st.tr=0})}rang(){return[...this.P].sort((e,t)=>t.pos-e.pos||t.pts-e.pts)}async lift(){let e=this.G,t=Math.max(0,...this.P.map(i=>i.pos)),n=e.N-10-t;n>0&&this.P.length&&(e.zug=this.P.map(i=>({id:i.id,from:i.pos,s:n,to:i.pos+n,to2:i.pos+n})),this.P.forEach(i=>i.pos+=n),e.lift=1,await this.phase("zug",9),e.lift=0)}async zug(){let e=this.G,t=e.cur,n=t.art==="finale",i=n?e.N+30:e.N-10,r=this.rang(),a=[];for(let l of this.P){let c=(t.sam[l.id]||0)+(l.ub||0),h=Math.floor(c+1e-6);l.ub=Math.max(0,c-h);let u="";h&&l.dbl&&!n&&(h*=2,l.dbl=0,u="doppelt"),!n&&h&&e.et>=3&&r.length>=4&&r.indexOf(l)>=Math.floor(r.length*.75)&&(h+=1,u=u||"rueckenwind");let d=l.pos,f=Math.min(i,Math.max(d,d+h));a.push({id:l.id,from:d,s:f-d,to:f,to2:f,w:u})}{let l=Math.max(0,...a.map(u=>u.to)),c=n?t.qi>=t.fr.length?e.N:0:(e.N-10)*Math.min(1,e.uhr/(e.opt.min*6e4-29e4)),h=Math.max(0,Math.min(n?10:9,Math.round(c-l)));e.mit=h,h&&a.forEach(u=>{u.to+=h,u.to2=u.to,u.g=h})}if(!n)for(let l of a){let c=this.P.find(u=>u.id===l.id),h=l.s>0&&e.felder[l.to];if(h){if(l.ev=h,h==="gondel")l.to2=l.to+3;else if(h==="sturm")l.to2=Math.max(0,l.to-2);else if(h==="geschenk")l.to2=l.to+1+(Math.random()*4|0);else if(h==="stern")c.dbl=1;else if(h==="schlitten"){let u=a.filter(d=>d.to>l.to).sort((d,f)=>d.to-f.to)[0];l.to2=u?Math.min(u.to,l.to+6):l.to+1}l.to2=Math.min(i,l.to2),this.stat(c,h==="sturm"?"sturm":"glueck",1)}}let o=r.map(l=>l.id);a.forEach(l=>{let c=this.P.find(h=>h.id===l.id);c.pos=l.to2}),this.rang().forEach((l,c)=>{let h=o.indexOf(l.id)-c;h>(l.st.auf||0)&&(l.st.auf=h)}),e.zug=a,t.sam={},t.dabei={},n||(e.et++,e.fertigArt=t.art,e.cur=null),await this.phase("zug",n?7.5:a.some(l=>l.ev)?12:9),n||this.P.forEach(l=>delete l.team)}async ehrung(e){let t=this.G;if(this.q=null,t.cur=null,!e||!t.ehren){let i=this.rang(),r=[["erste","Blitzdenker"],["nah","Sch\xE4tzmeister"],["herzen","Publikumsliebling"],["bluff","Meister im Flunkern"],["karte","Kompass der Runde"],["wahrheit","Sp\xFCrnase"],["mehrheit","Menschenkenner"],["auf","Gr\xF6\xDFte Aufholjagd"],["ordnung","Ordnungstalent"],["team","Starker Zug am Seil"],["glueck","Gl\xFCckskind"],["sturm","Sturmerprobt"],["richtig","Wandelndes Lexikon"]],a={};for(let[l,c]of r){let h=i.filter(u=>!a[u.id]&&u.st[l]>0).sort((u,d)=>d.st[l]-u.st[l])[0];h&&(a[h.id]=c)}let o=tn(["Treue Seele","Bester Bergkamerad","Ruhepol der Gruppe","Gute Laune in Person","Fels in der Brandung","Tapferer Wanderer","Herz der H\xFCtte"]);i.forEach((l,c)=>{a[l.id]||(a[l.id]=o[c%o.length])}),t.ehren=i.map(l=>[l.id,a[l.id],l.pos])}let n=this.lauf=(this.lauf||0)+1;try{await this.phase("ehrung",24),n===this.lauf&&(this.G.ph="ende",this.save(),this.blick("ende"),this.push())}catch{}}};var $r=new TextEncoder,m1=new TextDecoder,I3=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Tl=s=>{let e=$r.encode(s);return[e.length>>8,e.length&255,...e]};function Al(s,e){let t=0;for(let o of e)t+=o.length;let n=[s],i=t;do{let o=i%128;i=i>>7,i&&(o|=128),n.push(o)}while(i);let r=new Uint8Array(n.length+t);r.set(n,0);let a=n.length;for(let o of e)r.set(o,a),a+=o.length;return r}var _h=class{constructor(e,t,n){this.url=e,this.onMsg=t,this.onState=n||(()=>{}),this.topics=new Set,this.ok=!1,this.tries=0,this.dead=!1,this.open(),this.puls=0,this.geduld=7e3,this.iv=setInterval(()=>this.beat(),1500)}neuAuf(){let e=this.ws;this.ws=null;try{e&&e.close()}catch{}this.set(!1),this.tries=0,this.open()}open(){if(this.dead)return;clearTimeout(this.rt),this.buf=new Uint8Array(0),this.last=Date.now();let e;try{e=new WebSocket(this.url,"mqtt")}catch{return this.retry()}this.ws=e,e.binaryType="arraybuffer",e.onopen=()=>{let t="g"+Math.random().toString(36).slice(2,14);e.send(Al(16,[[0,4,77,81,84,84,4,2,0,40],Tl(t)]))},e.onmessage=t=>{e===this.ws&&(this.last=Date.now(),this.feed(new Uint8Array(t.data)))},e.onclose=e.onerror=()=>{e===this.ws&&(this.ws=null,this.set(!1),this.retry())}}set(e){this.ok!==e&&(this.ok=e,this.onState(e))}retry(){this.dead||(clearTimeout(this.rt),this.rt=setTimeout(()=>this.open(),Math.min(6e3,400*Math.pow(1.7,this.tries++))+Math.random()*300))}kick(){let e=this.ws;if(!(e&&e.readyState===1&&Date.now()-this.last<8e3)){this.ws=null;try{e&&e.close()}catch{}this.set(!1),this.tries=0,this.open()}}beat(){let e=this.ws;if(!e)return;let t=Date.now()-this.last;e.readyState===1&&this.ok?t>15e3?this.neuAuf():this.puls&&Date.now()-this.lm>this.geduld?(this.geduld=Math.min(4e4,this.geduld*1.8),this.neuAuf()):t>6e3&&Date.now()-(this.pg||0)>4e3&&(this.pg=Date.now(),e.send(new Uint8Array([192,0]))):t>9e3&&this.neuAuf()}feed(e){let t=this.buf;if(t.length){let n=new Uint8Array(t.length+e.length);n.set(t),n.set(e,t.length),t=n}else t=e;for(;!(t.length<2);){let n=0,i=1,r=1,a;do{if(r>=t.length){this.buf=t;return}a=t[r++],n+=(a&127)*i,i*=128}while(a&128);if(t.length<r+n)break;this.handle(t[0],t.subarray(r,r+n)),t=t.slice(r+n)}this.buf=t}handle(e,t){let n=e>>4;if(n===2)if(t[1]===0){this.tries=0,this.lm=Date.now();for(let i of this.topics)this.rawSub(i);this.set(!0)}else try{this.ws.close()}catch{}else if(n===3){this.lm=Date.now(),this.geduld=7e3;let i=t[0]<<8|t[1],r=m1.decode(t.subarray(2,2+i));this.onMsg(r,t.slice(2+i+(e>>1&3?2:0)))}}rawSub(e){this.pid=(this.pid||0)%65e3+1,this.ws.send(Al(130,[[this.pid>>8,this.pid&255],Tl(e),[0]]))}sub(e){this.topics.add(e),this.ok&&this.rawSub(e)}unsub(e){this.topics.delete(e),this.ok&&(this.pid=(this.pid||0)%65e3+1,this.ws.send(Al(162,[[this.pid>>8,this.pid&255],Tl(e)])))}pub(e,t){return!this.ok||!this.ws||this.ws.readyState!==1?!1:(this.ws.send(Al(48,[Tl(e),t])),!0)}end(){this.dead=!0,clearInterval(this.iv),clearTimeout(this.rt);let e=this.ws;this.ws=null;try{e&&e.close()}catch{}}},vh=globalThis.crypto,jn=vh.subtle,yh=s=>[...new Uint8Array(s)].map(e=>e.toString(16).padStart(2,"0")).join(""),Jr=async s=>new Uint8Array(await jn.digest("SHA-256",$r.encode(s))),p1="abcdefghjkmnpqrstuvwxyz23456789",xh=(s,e)=>Array.from(s.slice(0,e),t=>p1[t%p1.length]).join(""),Mh=s=>xh(vh.getRandomValues(new Uint8Array(s)),s);async function g1(s){let e=xh(await Jr("gast:"+s),16),t=xh(await Jr("leitung:"+s),10);return{M:s,G:e,H:t,...await P3(e)}}async function P3(s){let e=yh(await Jr("thema:"+s)).slice(0,22),t=await Jr("code:"+s),n=String(1e5+((t[0]<<24|t[1]<<16|t[2]<<8|t[3])>>>0)%9e5),i=await jn.importKey("raw",await Jr("schluessel:"+s),"AES-GCM",!1,["encrypt","decrypt"]);return{G:s,thema:"gr1/"+e,code:n,key:i}}async function D3(s){let e=await jn.importKey("raw",$r.encode(s),"PBKDF2",!1,["deriveBits"]);return"gr1/k/"+yh(await jn.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:$r.encode("gipfelreise-tuer"),iterations:15e4},e,128))}var _1=async(s,e)=>{let t=vh.getRandomValues(new Uint8Array(12)),n=new Uint8Array(await jn.encrypt({name:"AES-GCM",iv:t},s,$r.encode(JSON.stringify(e)))),i=new Uint8Array(12+n.length);return i.set(t),i.set(n,12),i},N3=async(s,e)=>JSON.parse(m1.decode(await jn.decrypt({name:"AES-GCM",iv:e.slice(0,12)},s,e.slice(12)))),El=class{constructor(e){this.h=new Map,this.seen=new Set,this.q=[],this.m=I3.map(t=>new _h(t,(n,i)=>{let r=this.h.get(n);r&&r(i)},()=>e&&e(this.wege())))}wege(){return this.m.filter(e=>e.ok).length}neu(e){if(this.seen.has(e))return!1;if(this.seen.add(e),this.seen.size>1500){let t=this.seen.values();for(let n=0;n<500;n++)this.seen.delete(t.next().value)}return!0}hoer(e,t,n){this.h.set(e,async i=>{let r;try{r=await N3(t,i)}catch{return}r&&r._i&&this.neu(r._i)&&n(r)}),this.m.forEach(i=>i.sub(e))}roh(e,t){this.h.set(e,t),this.m.forEach(n=>n.sub(e))}stopp(e){this.h.delete(e),this.m.forEach(t=>t.unsub(e))}async sende(e,t,n){let i=await _1(t,{...n,_i:Mh(9)}),r=0;for(let a of this.m)a.pub(e,i)&&r++;return r}puls(e){this.m.forEach(t=>{e&&!t.puls&&(t.lm=Date.now(),t.geduld=7e3),t.puls=e})}wecke(){this.m.forEach(e=>e.kick())}ende(){this.m.forEach(e=>e.end())}},L1={name:"ECDH",namedCurve:"P-256"},U3=(s,e)=>jn.deriveKey({name:"ECDH",public:s},e,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);async function x1(s,e,t){let n=await D3(e.code),i=[];return s.roh(n,async r=>{if(r[0]!==1||!t())return;let a=yh(r.slice(1,9));if(!s.neu("k"+a))return;let o=Date.now();if(i=i.filter(l=>o-l<3e5),!(i.length>80)){i.push(o);try{let l=await jn.importKey("raw",r.slice(9),L1,!0,[]),c=await jn.generateKey(L1,!0,["deriveKey"]),h=await U3(l,c.privateKey),u=new Uint8Array(await jn.exportKey("raw",c.publicKey)),d=await _1(h,{g:e.G}),f=new Uint8Array(74+d.length);f[0]=2,f.set(r.slice(1,9),1),f.set(u,9),f.set(d,74),s.m.forEach(L=>L.pub(n,f))}catch{}}}),n}var v1={de:{P:{lon:10.4,lat:51.2,x0:-.05287,x1:.05406,y0:-.07048,y1:.0716,W:1e3,H:1329},s:[[0,"M397.8 1258.4L409.0 1267.9L407.0 1280.1L397.8 1299.8L392.8 1315.7L392.9 1333.7L407.6 1334.7L421.5 1338.1L432.7 1343.1L436.2 1354.5L449.4 1363.1L464.7 1368.7L469.8 1366.9L488.8 1347.0L496.1 1350.3L500.5 1360.9L494.2 1399.1L498.7 1406.7L497.9 1417.9L490.3 1418.4L480.1 1415.5L471.5 1406.3L459.3 1409.7L453.8 1428.7L454.5 1434.5L458.6 1438.9L461.7 1448.4L465.7 1466.2L463.7 1468.7L458.3 1470.3L453.9 1468.7L442.5 1448.4L436.3 1447.4L408.6 1458.9L396.1 1457.1L390.8 1450.1L385.1 1428.2L371.2 1425.9L366.2 1429.1L364.7 1459.8L359.2 1470.8L343.9 1489.5L335.9 1503.7L335.4 1508.9L340.5 1526.5L337.8 1531.3L329.8 1533.7L324.3 1528.4L322.3 1519.1L310.4 1506.2L316.1 1495.8L315.2 1493.1L295.3 1487.2L275.1 1464.6L273.0 1458.6L274.0 1439.0L271.9 1431.9L266.1 1431.9L257.7 1438.5L250.0 1448.4L234.3 1459.4L232.6 1461.8L237.4 1473.1L237.1 1477.4L224.0 1494.8L221.4 1500.6L197.6 1515.2L169.6 1504.9L145.3 1514.7L122.5 1519.0L114.3 1514.8L110.6 1511.0L103.6 1495.8L97.4 1489.9L84.1 1470.7L90.0 1453.0L86.6 1446.5L85.2 1437.4L86.4 1431.4L84.5 1429.8L64.4 1425.3L47.6 1425.5L35.2 1430.9L24.9 1440.3L23.6 1442.3L28.5 1453.6L19.7 1462.8L6.5 1469.5L-2.6 1469.8L-6.4 1468.1L-6.0 1457.8L1.7 1454.4L8.8 1448.0L12.7 1432.1L6.1 1423.6L19.0 1394.5L48.2 1372.5L52.8 1344.9L55.0 1341.3L79.0 1329.8L81.6 1324.7L112.5 1292.1L118.3 1283.3L118.4 1280.6L116.7 1278.3L109.8 1276.6L107.7 1271.1L115.7 1261.8L125.3 1256.4L134.4 1256.7L137.9 1259.6L137.6 1262.8L141.4 1266.3L148.3 1267.8L156.9 1266.9L165.5 1263.7L174.3 1249.0L187.9 1242.1L196.8 1246.1L222.0 1248.0L240.4 1246.6L252.1 1241.9L266.3 1242.3L275.8 1245.4L280.2 1244.5L282.8 1241.8L291.9 1240.2L292.8 1235.7L291.2 1234.5L280.2 1235.4L276.0 1233.5L275.0 1229.4L278.7 1222.4L287.0 1216.8L293.9 1215.5L298.9 1217.2L310.7 1228.2L313.6 1228.6L317.9 1225.7L322.1 1227.9L327.4 1235.7L360.6 1234.0L397.8 1258.4Z"],[0,"M1300.0 486.9L1300.0 497.0L1300.0 505.3L1300.0 512.6L1300.0 519.3L1300.0 545.2L1300.0 565.3L1300.0 572.8L1300.0 581.6L1300.0 585.9L1300.0 590.8L1300.0 593.6L1300.0 597.8L1300.0 606.6L1300.0 622.7L1300.0 636.7L1300.0 641.0L1300.0 658.4L1300.0 668.6L1300.0 696.1L1300.0 706.9L1300.0 758.0L1300.0 811.1L1300.0 822.9L1300.0 860.8L1300.0 881.3L1300.0 893.3L1300.0 900.2L1300.0 903.7L1300.0 902.6L1300.0 898.7L1300.0 899.9L1300.0 886.9L1300.0 873.3L1300.0 867.4L1300.0 864.1L1300.0 860.4L1300.0 862.3L1300.0 868.2L1300.0 882.1L1300.0 886.6L1300.0 888.1L1300.0 886.9L1300.0 881.3L1300.0 879.4L1300.0 882.3L1300.0 882.1L1300.0 884.1L1300.0 898.1L1300.0 906.3L1300.0 921.5L1300.0 916.9L1300.0 923.2L1300.0 921.8L1300.0 910.8L1300.0 894.4L1300.0 890.7L1300.0 887.9L1300.0 876.1L1300.0 865.2L1300.0 862.2L1300.0 875.8L1300.0 878.7L1300.0 898.0L1300.0 900.9L1300.0 884.7L1300.0 883.9L1300.0 867.5L1300.0 846.6L1300.0 827.3L1300.0 824.1L1300.0 821.5L1300.0 824.6L1300.0 817.5L1300.0 814.1L1294.8 808.3L1292.6 808.0L1288.5 814.3L1277.6 819.8L1268.4 815.1L1262.9 807.4L1255.3 801.0L1249.5 799.0L1244.9 792.7L1256.8 785.6L1258.9 779.3L1256.2 768.4L1254.2 767.2L1249.7 771.4L1239.6 775.7L1225.3 778.6L1196.1 761.1L1177.8 756.6L1167.2 755.7L1166.3 757.8L1181.4 781.9L1181.3 785.6L1166.7 795.2L1151.0 811.1L1146.7 810.7L1142.1 807.9L1129.0 788.3L1111.5 770.3L1100.4 766.7L1097.9 762.0L1104.6 751.8L1112.1 748.3L1117.6 735.9L1110.8 728.6L1102.4 723.7L1080.4 729.6L1074.6 733.1L1067.8 724.0L1062.1 723.3L1044.5 714.4L1035.5 713.5L1016.4 707.5L1009.3 707.6L1004.9 705.3L996.2 694.3L993.5 682.1L965.8 674.7L966.0 695.6L957.3 700.3L948.4 701.2L961.9 661.8L965.7 635.7L955.6 606.5L952.3 602.1L933.3 593.4L931.7 590.0L933.7 576.4L932.0 570.9L920.8 553.7L918.0 543.8L924.6 531.6L930.7 502.3L925.7 497.9L924.0 491.5L924.8 482.1L921.8 475.3L915.2 471.1L910.7 465.4L908.3 458.1L909.2 446.4L913.2 430.2L901.6 411.8L874.7 390.8L861.6 375.9L862.1 366.9L867.1 358.6L876.5 350.8L883.1 337.6L886.4 322.1L886.0 308.3L872.3 264.5L866.9 236.4L899.1 249.4L895.4 238.5L894.9 219.6L861.3 213.7L859.4 205.9L860.4 200.7L864.2 203.5L877.2 204.0L908.1 186.9L961.6 163.7L1018.5 140.9L1045.2 132.9L1061.2 107.6L1076.9 87.1L1107.0 77.5L1117.6 67.5L1140.3 52.6L1193.3 33.1L1215.7 27.6L1237.8 24.8L1281.5 45.1L1286.2 53.0L1274.3 49.1L1256.3 38.6L1250.1 38.8L1268.6 74.8L1277.9 87.2L1294.8 95.4L1300.0 97.2L1300.0 86.2L1300.0 76.5L1300.0 72.0L1300.0 73.5L1300.0 70.7L1300.0 53.0L1300.0 45.7L1300.0 44.1L1300.0 36.9L1300.0 36.6L1300.0 41.4L1300.0 48.1L1300.0 49.6L1300.0 54.3L1300.0 59.3L1300.0 67.0L1300.0 76.9L1300.0 96.3L1300.0 152.1L1300.0 201.5L1300.0 238.9L1300.0 271.9L1300.0 290.7L1300.0 298.1L1300.0 322.7L1300.0 329.6L1300.0 362.0L1300.0 370.7L1300.0 375.1L1300.0 384.6L1300.0 388.6L1300.0 392.8L1300.0 401.9L1300.0 412.8L1300.0 428.6L1300.0 439.6L1300.0 457.0L1300.0 471.8L1300.0 486.9Z"],[0,"M39.7 718.9L14.4 715.9L9.1 713.0L4.2 701.5L5.3 697.8L16.7 684.8L17.0 678.5L25.1 663.1L26.4 656.7L23.5 652.1L4.8 643.4L-1.7 636.3L-4.6 630.3L-7.7 628.4L-24.9 631.4L-34.5 627.6L-45.3 615.8L-48.2 598.1L-50.9 595.3L-60.5 604.6L-70.2 604.6L-72.9 603.0L-73.4 596.3L-78.5 589.6L-91.7 599.9L-96.3 599.5L-104.3 590.3L-110.8 592.2L-116.9 596.9L-115.8 607.0L-119.0 608.5L-125.9 607.0L-155.0 591.2L-174.2 595.0L-186.6 587.2L-197.4 585.6L-203.6 579.7L-210.0 570.1L-204.3 564.8L-199.2 563.2L-179.4 563.9L-165.3 568.8L-141.2 590.3L-127.5 588.9L-130.6 583.3L-146.0 574.3L-153.0 566.3L-134.9 565.5L-138.9 554.9L-155.8 530.9L-139.3 502.2L-126.0 492.7L-107.4 471.7L-95.3 454.3L-85.7 433.2L-69.4 374.3L-58.9 353.6L-47.6 359.9L-30.0 352.6L0.7 332.6L10.6 314.0L19.6 305.7L53.9 290.5L72.6 286.4L146.1 284.8L160.0 304.1L168.5 308.9L182.0 312.4L179.2 358.5L163.6 399.4L161.2 414.6L159.1 417.4L132.9 416.1L129.0 418.5L129.4 425.8L126.4 432.7L127.2 437.8L131.5 443.8L139.7 447.7L153.1 448.1L156.3 452.3L159.3 458.8L156.9 477.4L152.2 487.0L139.5 497.8L125.9 506.2L124.7 513.4L132.9 522.9L126.3 533.9L103.2 542.1L94.0 540.8L86.7 545.9L81.0 541.4L68.2 535.7L51.7 542.4L45.5 547.2L45.1 553.7L54.6 571.3L58.1 574.9L57.9 581.2L67.2 599.8L67.4 606.1L63.2 621.4L52.7 642.2L53.0 649.4L58.4 652.2L57.5 655.0L37.0 671.3L29.8 670.1L28.5 672.5L31.9 680.2L43.0 686.5L46.9 694.1L39.7 718.9ZM99.9 271.0L86.0 275.8L82.8 274.4L83.7 272.9L95.8 270.1L99.9 271.0ZM60.2 277.2L40.9 278.6L34.6 276.2L33.6 274.2L55.2 274.2L60.2 277.2ZM0.9 285.2L-8.3 285.9L-12.2 283.3L10.0 278.4L26.4 278.4L0.9 285.2ZM139.4 261.4L130.4 261.5L133.2 257.3L146.1 254.7L139.4 261.4Z"],[0,"M46.4 822.2L44.9 836.3L47.3 846.3L53.8 856.3L58.8 863.6L65.7 869.6L82.4 877.0L81.4 891.7L72.6 901.5L69.2 908.8L64.3 932.5L53.9 925.1L47.4 924.0L40.9 925.9L35.7 930.6L29.0 931.7L23.6 929.9L17.8 923.8L9.7 920.8L6.4 915.1L11.9 908.9L17.1 898.4L8.5 879.2L2.4 870.7L5.5 852.7L10.5 846.2L20.0 826.9L32.2 813.9L43.9 816.6L46.4 822.2Z"],[0,"M403.2 1334.6L392.9 1333.7L392.8 1315.7L397.8 1299.8L400.7 1313.7L406.7 1326.6L403.2 1334.6Z"],[0,"M110.6 1511.0L122.5 1519.0L145.3 1514.7L169.6 1504.9L197.6 1515.2L221.4 1500.6L224.0 1494.8L237.1 1477.4L237.4 1473.1L232.6 1461.8L234.3 1459.4L250.0 1448.4L257.7 1438.5L266.1 1431.9L271.9 1431.9L274.0 1439.0L273.0 1458.6L275.1 1464.6L295.3 1487.2L315.2 1493.1L316.1 1495.8L310.4 1506.2L322.3 1519.1L324.3 1528.4L329.8 1533.7L337.8 1531.3L340.5 1526.5L335.4 1508.9L335.9 1503.7L343.9 1489.5L359.2 1470.8L364.7 1459.8L366.2 1429.1L371.2 1425.9L385.1 1428.2L390.8 1450.1L396.1 1457.1L408.6 1458.9L436.3 1447.4L442.5 1448.4L453.9 1468.7L458.3 1470.3L463.7 1468.7L465.7 1466.2L461.7 1448.4L458.6 1438.9L454.5 1434.5L453.8 1428.7L459.3 1409.7L471.5 1406.3L480.1 1415.5L490.3 1418.4L497.9 1417.9L498.7 1406.7L494.2 1399.1L495.1 1387.7L500.3 1366.5L503.3 1368.1L526.8 1369.5L534.7 1378.1L542.4 1381.0L553.4 1381.9L560.8 1380.6L564.3 1377.3L576.3 1354.5L588.5 1347.9L609.6 1346.5L620.0 1344.0L647.7 1345.4L691.2 1328.8L694.3 1329.9L694.8 1332.2L687.3 1344.8L690.0 1352.8L703.1 1368.7L717.1 1390.0L727.4 1394.7L805.3 1408.4L841.4 1409.8L865.2 1414.6L863.3 1424.0L850.6 1432.4L832.8 1449.0L830.7 1458.2L835.9 1466.1L839.0 1464.1L843.8 1465.0L860.0 1470.8L858.5 1478.1L844.4 1493.9L844.9 1502.5L847.4 1504.5L857.7 1503.1L859.3 1506.0L855.2 1527.0L856.9 1530.5L866.1 1533.4L873.0 1538.1L886.0 1550.7L891.4 1561.2L888.2 1564.9L880.4 1567.0L873.9 1566.4L880.9 1559.6L862.3 1537.0L854.3 1537.4L844.1 1547.7L814.2 1538.9L808.7 1543.1L804.8 1551.2L794.9 1561.4L780.5 1566.3L764.6 1577.6L734.8 1592.0L727.3 1591.2L738.9 1578.3L733.8 1578.2L718.2 1587.5L709.3 1595.2L704.5 1628.7L711.6 1629.0L724.5 1629.0L740.0 1629.0L733.6 1629.0L724.6 1629.0L716.9 1629.0L712.2 1629.0L709.1 1629.0L716.8 1629.0L728.3 1629.0L739.3 1629.0L763.9 1629.0L789.7 1629.0L836.8 1629.0L862.4 1629.0L869.3 1629.0L885.8 1629.0L900.5 1629.0L917.2 1629.0L928.6 1629.0L950.7 1629.0L996.0 1629.0L1037.1 1629.0L1074.9 1629.0L1103.8 1629.0L1171.5 1629.0L1183.5 1629.0L1196.3 1629.0L1200.3 1629.0L1196.3 1629.0L1182.6 1629.0L1168.9 1629.0L1168.4 1629.0L1183.0 1629.0L1251.5 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1294.2 1629.0L1279.4 1629.0L1265.3 1629.0L1265.6 1629.0L1276.4 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1300.0 1629.0L1288.9 1629.0L1282.5 1629.0L1287.1 1629.0L1284.4 1629.0L1252.4 1629.0L1236.4 1629.0L1226.7 1629.0L1183.8 1629.0L1172.7 1629.0L1170.9 1629.0L1177.4 1629.0L1192.7 1629.0L1201.4 1629.0L1196.7 1629.0L1207.6 1629.0L1235.8 1629.0L1235.4 1629.0L1221.5 1629.0L1207.3 1629.0L1183.0 1629.0L1169.0 1629.0L1158.9 1629.0L1144.8 1629.0L1120.4 1629.0L1108.2 1629.0L1063.7 1629.0L1060.5 1629.0L1060.3 1629.0L1066.8 1629.0L1061.2 1629.0L1055.4 1629.0L1046.4 1629.0L1036.9 1629.0L1017.9 1629.0L1011.3 1629.0L999.1 1629.0L989.9 1629.0L984.6 1629.0L998.5 1629.0L994.2 1629.0L979.1 1629.0L953.4 1629.0L950.3 1629.0L946.3 1629.0L946.3 1629.0L921.3 1629.0L905.0 1629.0L897.0 1629.0L883.0 1629.0L859.0 1629.0L844.8 1629.0L825.6 1629.0L819.6 1629.0L817.3 1629.0L795.3 1629.0L768.2 1629.0L714.8 1629.0L698.5 1629.0L665.4 1629.0L644.3 1629.0L627.3 1629.0L602.7 1629.0L589.8 1629.0L584.1 1629.0L579.4 1629.0L584.0 1629.0L589.2 1629.0L587.0 1629.0L559.1 1629.0L542.8 1629.0L531.4 1629.0L523.7 1629.0L517.2 1629.0L508.2 1629.0L510.2 1629.0L508.8 1629.0L500.1 1629.0L485.0 1629.0L476.3 1629.0L469.5 1629.0L453.0 1629.0L415.9 1629.0L364.5 1629.0L353.6 1629.0L322.8 1629.0L303.6 1629.0L278.4 1629.0L247.1 1629.0L221.4 1629.0L212.1 1629.0L179.7 1629.0L151.2 1629.0L150.5 1629.0L171.4 1629.0L174.7 1629.0L170.4 1629.0L166.0 1629.0L139.0 1629.0L132.9 1629.0L92.7 1629.0L85.3 1629.0L82.7 1629.0L85.2 1629.0L79.9 1629.0L94.7 1629.0L100.3 1629.0L103.2 1629.0L99.6 1629.0L93.7 1629.0L87.8 1629.0L77.8 1629.0L70.8 1629.0L69.6 1629.0L66.2 1629.0L60.0 1629.0L59.6 1629.0L67.2 1629.0L84.4 1629.0L101.0 1626.5L112.3 1623.0L117.5 1605.5L121.1 1600.3L122.0 1597.2L106.7 1580.3L92.8 1551.9L84.6 1545.0L83.0 1539.9L85.1 1528.0L101.0 1520.0L110.6 1511.0Z"],[0,"M187.9 1242.1L174.3 1249.0L165.5 1263.7L156.9 1266.9L148.3 1267.8L141.4 1266.3L137.6 1262.8L137.9 1259.6L134.4 1256.7L125.3 1256.4L115.7 1261.8L107.7 1271.1L109.8 1276.6L116.7 1278.3L118.3 1283.3L112.5 1292.1L81.6 1324.7L79.0 1329.8L55.0 1341.3L52.8 1344.9L48.2 1372.5L19.0 1394.5L7.3 1418.7L6.1 1423.6L12.7 1432.1L8.8 1448.0L1.7 1454.4L-6.0 1457.8L-6.4 1468.1L-2.6 1469.8L6.5 1469.5L19.7 1462.8L28.5 1453.6L23.6 1442.3L24.9 1440.3L35.2 1430.9L47.6 1425.5L64.4 1425.3L86.4 1431.4L85.2 1437.4L86.6 1446.5L90.0 1453.0L84.1 1470.7L97.4 1489.9L103.6 1495.8L110.6 1511.0L101.0 1520.0L85.1 1528.0L83.0 1539.9L84.6 1545.0L92.8 1551.9L106.7 1580.3L122.0 1597.2L117.5 1605.5L112.3 1623.0L101.0 1626.5L84.4 1629.0L67.2 1629.0L59.6 1629.0L60.0 1629.0L66.2 1629.0L69.6 1629.0L70.8 1629.0L77.8 1629.0L87.8 1629.0L93.7 1629.0L99.6 1629.0L103.2 1629.0L100.3 1629.0L94.7 1629.0L79.9 1629.0L85.2 1629.0L82.7 1629.0L85.3 1629.0L92.7 1629.0L132.9 1629.0L139.0 1629.0L166.0 1629.0L170.4 1629.0L174.7 1629.0L171.4 1629.0L150.5 1629.0L151.2 1629.0L144.7 1629.0L141.9 1629.0L139.6 1629.0L137.3 1629.0L113.7 1629.0L74.7 1629.0L56.6 1629.0L48.7 1629.0L37.9 1629.0L28.6 1629.0L5.8 1629.0L-17.3 1629.0L-27.3 1629.0L-53.6 1629.0L-69.3 1629.0L-100.4 1629.0L-109.4 1629.0L-133.1 1629.0L-138.5 1629.0L-139.2 1629.0L-149.4 1629.0L-156.9 1629.0L-165.4 1629.0L-172.0 1629.0L-172.0 1629.0L-181.2 1629.0L-220.0 1629.0L-237.7 1629.0L-244.7 1629.0L-249.8 1629.0L-256.5 1629.0L-273.7 1629.0L-289.9 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1629.0L-300.0 1622.4L-300.0 1619.5L-300.0 1606.2L-300.0 1611.4L-300.0 1620.3L-300.0 1541.4L-300.0 1512.8L-300.0 1483.4L-300.0 1512.3L-300.0 1524.0L-300.0 1561.0L-300.0 1569.5L-300.0 1578.4L-300.0 1569.6L-300.0 1562.4L-300.0 1513.2L-300.0 1498.8L-300.0 1485.9L-300.0 1457.0L-300.0 1451.9L-300.0 1442.6L-300.0 1444.6L-300.0 1450.5L-300.0 1419.5L-300.0 1356.4L-300.0 1351.0L-300.0 1345.8L-300.0 1312.1L-300.0 1282.2L-300.0 1259.4L-300.0 1250.0L-300.0 1241.1L-300.0 1223.5L-300.0 1210.4L-300.0 1206.9L-300.0 1200.0L-300.0 1185.5L-300.0 1185.3L-300.0 1189.3L-300.0 1196.8L-300.0 1199.7L-300.0 1180.2L-300.0 1178.4L-300.0 1170.1L-300.0 1158.4L-300.0 1154.4L-300.0 1146.0L-300.0 1138.4L-300.0 1134.5L-300.0 1132.5L-300.0 1128.2L-300.0 1119.0L-300.0 1114.1L-300.0 1114.6L-300.0 1109.4L-300.0 1095.7L-300.0 1095.1L-300.0 1089.3L-300.0 1086.8L-300.0 1087.3L-300.0 1079.2L-300.0 1057.5L-300.0 1052.3L-300.0 1055.1L-300.0 1051.1L-300.0 1041.0L-300.0 1025.2L-300.0 1008.3L-300.0 1002.0L-300.0 1002.8L-300.0 1000.6L-300.0 995.0L-300.0 985.0L-300.0 981.5L-300.0 978.0L-300.0 970.4L-300.0 968.2L-300.0 973.7L-300.0 975.4L-300.0 967.2L-300.0 961.9L-300.0 958.3L-300.0 959.4L-300.0 955.5L-300.0 940.6L-300.0 927.1L-300.0 918.4L-300.0 914.4L-300.0 920.7L-300.0 921.0L-300.0 915.6L-300.0 909.5L-300.0 909.8L-300.0 922.3L-300.0 956.9L-300.0 969.2L-300.0 955.8L-300.0 963.1L-300.0 974.6L-300.0 966.6L-300.0 957.8L-300.0 963.3L-300.0 970.0L-300.0 975.0L-300.0 974.2L-300.0 965.2L-300.0 946.3L-300.0 881.9L-300.0 862.2L-300.0 831.4L-300.0 813.5L-300.0 807.6L-300.0 799.4L-300.0 806.7L-300.0 804.1L-300.0 810.2L-300.0 823.3L-300.0 840.6L-300.0 859.4L-300.0 861.5L-300.0 870.0L-300.0 874.8L-300.0 889.6L-300.0 886.5L-300.0 877.1L-300.0 873.6L-300.0 869.9L-300.0 869.2L-300.0 859.7L-300.0 851.5L-300.0 829.1L-300.0 809.3L-300.0 805.8L-300.0 795.8L-300.0 783.2L-300.0 765.7L-300.0 759.0L-300.0 751.7L-300.0 679.8L-300.0 667.2L-300.0 657.3L-300.0 650.2L-300.0 643.1L-300.0 636.9L-300.0 632.8L-300.0 640.6L-300.0 656.6L-300.0 663.5L-300.0 669.5L-292.9 691.6L-285.3 698.8L-276.6 697.1L-265.6 691.7L-256.8 690.5L-249.9 699.1L-245.5 710.8L-243.6 732.5L-239.6 736.9L-223.1 739.7L-211.2 744.5L-208.3 748.0L-206.0 770.0L-204.0 773.2L-197.4 767.7L-176.6 770.8L-167.0 774.0L-154.5 787.4L-160.0 803.7L-154.7 812.3L-156.1 819.0L-161.8 827.1L-160.9 831.9L-158.2 834.0L-138.3 838.1L-119.6 837.1L-107.5 831.2L-101.0 816.2L-93.6 809.9L-88.6 807.9L-84.5 811.1L-94.0 839.2L-89.2 847.0L-88.0 867.8L-73.4 870.4L-61.8 880.6L-46.0 888.8L-23.7 917.7L-1.9 914.5L6.4 915.1L9.7 920.8L17.8 923.8L23.6 929.9L29.0 931.7L35.7 930.6L40.9 925.9L47.4 924.0L53.9 925.1L64.3 932.5L68.4 931.9L76.3 934.8L84.0 943.1L87.6 955.5L103.4 982.3L107.7 983.6L115.9 976.2L120.4 975.5L131.9 980.5L135.2 991.7L143.9 989.6L152.6 992.3L174.7 986.8L179.6 987.1L187.2 998.1L196.2 1002.5L237.6 1012.3L251.8 1018.8L251.9 1033.0L218.1 1072.8L212.9 1087.2L209.0 1109.4L201.8 1130.4L191.4 1150.1L187.3 1165.1L189.5 1175.2L187.3 1191.0L180.5 1212.3L178.9 1228.5L182.4 1239.6L187.9 1242.1Z"],[0,"M693.6 -92.0L694.3 -75.7L692.1 -70.9L688.7 -67.6L671.7 -59.2L664.8 -50.9L662.5 -39.2L668.3 -30.8L678.6 -26.4L681.6 -10.2L673.4 -2.0L652.0 6.5L650.2 25.8L651.2 41.0L649.7 67.4L632.2 74.7L620.3 51.7L620.0 42.4L611.3 7.5L594.7 3.8L588.2 3.4L579.3 6.2L577.0 5.2L566.0 -14.9L567.6 -37.3L561.7 -48.5L561.0 -59.3L556.2 -63.9L550.6 -66.3L547.7 -78.9L554.2 -82.0L570.3 -80.7L579.2 -84.2L591.9 -105.1L592.8 -115.6L606.7 -118.0L613.1 -110.1L613.2 -80.9L625.1 -76.0L630.8 -94.1L634.1 -97.5L635.0 -108.6L632.8 -115.3L628.5 -120.2L644.0 -134.3L660.1 -145.5L669.6 -146.3L679.2 -143.9L693.1 -137.5L696.0 -132.5L688.9 -113.6L693.6 -92.0ZM432.3 67.2L425.0 65.7L420.7 62.2L394.9 69.9L386.7 69.5L380.3 63.4L353.9 54.4L332.1 52.9L329.6 29.6L323.9 15.0L333.0 11.7L332.0 -16.5L329.1 -31.2L304.4 -46.9L285.2 -62.1L293.6 -124.2L287.1 -150.1L293.4 -226.1L304.0 -227.4L321.0 -218.6L328.1 -217.6L332.9 -210.0L338.6 -206.8L342.9 -214.6L344.9 -228.1L358.9 -245.3L375.2 -254.6L386.5 -239.4L392.6 -289.8L379.8 -295.2L369.2 -291.0L358.4 -270.2L348.5 -244.0L333.3 -241.9L321.0 -234.7L303.5 -249.8L305.4 -265.8L318.8 -287.0L336.4 -300.0L353.5 -300.0L366.1 -300.0L373.6 -300.0L396.8 -300.0L408.8 -300.0L419.6 -300.0L443.0 -300.0L456.1 -300.0L482.1 -300.0L506.1 -300.0L512.8 -300.0L501.5 -300.0L498.4 -300.0L506.5 -300.0L504.8 -300.0L505.4 -300.0L497.7 -300.0L489.0 -290.6L485.2 -287.0L483.9 -225.2L493.0 -214.5L502.6 -208.9L534.6 -209.3L542.0 -196.5L535.8 -172.4L526.5 -163.6L514.5 -157.1L507.1 -156.7L496.9 -169.1L487.1 -158.8L474.5 -102.1L472.4 -100.3L467.6 -103.6L459.4 -103.9L448.9 -98.6L459.8 -85.2L457.6 -81.0L448.3 -76.5L440.1 -67.4L436.6 -60.4L426.2 -52.2L419.6 -41.8L426.6 -4.8L423.9 5.3L410.8 19.6L405.9 32.0L417.0 32.0L423.8 35.0L431.8 44.0L429.3 50.4L432.3 67.2ZM517.1 -60.5L533.4 -13.6L530.3 -5.1L532.5 5.8L530.4 17.2L515.4 30.5L498.4 31.1L480.8 24.7L456.1 12.3L454.1 5.4L450.7 1.6L444.2 -19.4L444.6 -45.2L456.9 -48.4L483.9 -60.6L490.2 -58.7L496.7 -52.4L504.1 -52.0L515.0 -61.0L517.1 -60.5ZM584.7 56.1L601.5 66.0L612.8 65.2L620.5 69.3L623.4 90.1L615.4 94.5L606.4 93.2L594.4 98.9L554.3 75.8L556.2 48.5L574.9 46.4L584.7 56.1ZM525.9 79.6L521.7 80.6L515.3 63.2L537.2 30.4L543.4 13.1L545.9 13.4L543.1 28.7L525.9 79.6ZM695.9 41.6L692.4 44.2L677.9 42.8L662.0 54.5L655.8 51.1L659.5 41.1L664.9 37.9L668.4 33.4L669.7 26.3L673.1 30.0L688.2 33.4L695.9 41.6ZM502.4 63.9L496.1 65.6L488.8 62.0L475.7 45.1L481.8 47.4L489.5 54.4L495.7 55.9L504.3 61.8L502.4 63.9ZM462.6 57.5L452.8 59.7L447.9 55.7L438.7 54.1L436.6 27.5L456.8 41.1L462.6 57.5ZM932.9 21.3L929.7 24.3L913.9 20.7L894.4 10.5L895.8 -11.7L900.1 -21.6L935.8 1.1L936.8 10.4L932.9 21.3Z"],[0,"M1300.0 883.9L1300.0 887.7L1300.0 889.9L1300.0 908.3L1300.0 917.8L1300.0 932.9L1300.0 946.1L1300.0 964.9L1300.0 970.0L1297.5 977.6L1295.8 982.3L1282.8 997.3L1269.3 1006.2L1254.3 1010.0L1222.3 1007.5L1217.0 1011.3L1210.1 1021.8L1203.2 1039.4L1200.9 1052.4L1192.0 1036.0L1173.2 1032.7L1154.2 1024.1L1147.2 1024.0L1136.1 1035.0L1120.2 1036.2L1102.6 1035.0L1076.5 1019.0L1063.2 1020.6L1030.2 1007.1L1020.2 1005.0L1004.6 1010.6L1002.0 1007.0L993.9 1002.8L986.0 1002.8L983.9 1005.7L982.8 1031.3L980.7 1040.7L969.9 1040.9L966.3 1045.5L958.4 1058.3L957.5 1070.2L935.4 1067.2L929.3 1069.0L922.8 1075.9L903.6 1076.5L888.2 1073.4L881.0 1059.0L861.7 1047.8L856.6 1040.0L831.7 1017.6L820.3 1018.8L815.9 1015.3L808.7 1002.0L803.1 996.3L796.5 994.2L786.9 986.9L773.9 970.8L762.1 959.7L751.1 960.3L736.6 946.8L731.2 939.4L716.4 910.7L704.4 894.7L715.2 875.8L716.5 868.8L710.5 859.3L691.1 845.6L683.7 836.8L680.0 824.1L674.9 818.1L670.7 809.2L670.6 803.7L671.5 802.2L675.3 802.1L679.5 805.7L685.6 812.7L690.6 822.9L698.7 807.7L708.2 794.9L718.0 787.5L734.3 784.5L740.3 780.7L758.9 784.1L761.3 782.4L766.1 770.1L783.0 766.2L788.5 755.2L795.5 753.4L802.4 747.3L808.9 750.4L812.5 747.7L817.6 735.1L820.6 733.0L835.5 730.4L855.5 722.2L885.9 704.3L902.8 697.3L903.5 694.8L895.2 688.9L890.3 681.1L892.8 676.5L896.5 674.9L916.0 678.4L920.1 680.8L921.9 687.1L925.8 692.8L928.8 693.2L928.3 702.9L940.0 708.9L944.4 708.1L948.4 701.2L957.3 700.3L966.0 695.6L965.8 674.7L993.5 682.1L996.2 694.3L1004.9 705.3L1009.3 707.6L1016.4 707.5L1035.5 713.5L1044.5 714.4L1062.1 723.3L1067.8 724.0L1074.6 733.1L1080.4 729.6L1102.4 723.7L1110.8 728.6L1117.6 735.9L1114.2 745.5L1112.1 748.3L1104.6 751.8L1097.9 762.0L1100.4 766.7L1111.5 770.3L1129.0 788.3L1142.1 807.9L1146.7 810.7L1151.0 811.1L1166.7 795.2L1181.3 785.6L1181.4 781.9L1166.3 757.8L1167.2 755.7L1177.8 756.6L1196.1 761.1L1225.3 778.6L1239.6 775.7L1249.7 771.4L1254.2 767.2L1256.2 768.4L1258.9 779.3L1256.8 785.6L1244.9 792.7L1249.5 799.0L1255.3 801.0L1262.9 807.4L1268.4 815.1L1277.6 819.8L1288.5 814.3L1292.6 808.0L1294.8 808.3L1300.0 814.1L1300.0 817.5L1300.0 824.6L1300.0 821.5L1300.0 824.1L1300.0 827.3L1300.0 846.6L1300.0 867.5L1300.0 883.9Z"],[0,"M-133.6 602.3L-125.9 607.0L-119.0 608.5L-115.8 607.0L-116.9 596.9L-110.8 592.2L-104.3 590.3L-96.3 599.5L-91.7 599.9L-78.5 589.6L-73.4 596.3L-72.9 603.0L-70.2 604.6L-60.5 604.6L-50.9 595.3L-48.2 598.1L-45.3 615.8L-34.5 627.6L-24.9 631.4L-7.7 628.4L-4.6 630.3L-1.7 636.3L4.8 643.4L19.2 649.1L23.5 652.1L26.4 656.7L25.1 663.1L17.0 678.5L16.7 684.8L5.3 697.8L4.2 701.5L9.1 713.0L14.4 715.9L39.7 718.9L40.8 722.0L52.0 731.3L55.2 738.3L63.3 745.4L55.8 753.4L56.7 757.2L59.0 761.1L68.4 763.9L72.8 769.7L74.1 791.9L53.6 804.4L46.4 822.2L43.9 816.6L32.2 813.9L20.0 826.9L10.5 846.2L5.5 852.7L2.4 870.7L8.5 879.2L17.1 898.4L11.9 908.9L6.4 915.1L-1.9 914.5L-23.7 917.7L-46.0 888.8L-61.8 880.6L-73.4 870.4L-88.0 867.8L-89.2 847.0L-94.0 839.2L-84.5 811.1L-88.6 807.9L-93.6 809.9L-101.0 816.2L-107.5 831.2L-119.6 837.1L-138.3 838.1L-158.2 834.0L-160.9 831.9L-161.8 827.1L-156.1 819.0L-154.7 812.3L-160.0 803.7L-154.5 787.4L-167.0 774.0L-176.6 770.8L-197.4 767.7L-204.0 773.2L-206.0 770.0L-208.3 748.0L-211.2 744.5L-223.1 739.7L-239.6 736.9L-243.6 732.5L-245.5 710.8L-249.9 699.1L-256.8 690.5L-265.6 691.7L-276.6 697.1L-285.3 698.8L-300.0 680.7L-300.0 669.5L-300.0 663.5L-300.0 656.6L-300.0 640.6L-300.0 632.8L-263.9 610.0L-235.6 598.7L-222.5 595.7L-220.8 610.1L-216.2 618.0L-212.2 618.9L-200.6 612.8L-190.4 615.5L-183.2 619.5L-176.2 627.1L-169.0 628.5L-154.4 623.4L-140.1 614.8L-133.6 602.3Z"],[0,"M397.8 1299.8L407.0 1280.1L409.0 1267.9L397.8 1258.4L400.6 1256.9L411.8 1258.3L422.7 1250.3L447.2 1261.9L456.9 1271.2L458.4 1274.5L457.5 1280.3L472.3 1285.2L470.4 1299.0L476.8 1298.1L484.8 1293.4L491.0 1284.8L494.9 1276.5L498.8 1254.5L503.6 1256.1L523.0 1255.2L532.1 1258.9L546.6 1259.5L546.4 1262.7L549.0 1267.6L558.6 1279.3L565.4 1280.1L581.9 1274.7L584.2 1276.5L593.6 1274.6L602.0 1268.7L604.0 1264.3L612.5 1261.1L623.8 1253.8L639.5 1248.0L691.0 1241.1L692.9 1236.6L691.9 1226.5L693.2 1224.9L710.2 1229.4L718.3 1232.8L723.6 1237.3L728.4 1237.4L745.8 1231.5L755.3 1236.0L758.2 1241.2L756.9 1248.3L760.0 1251.8L777.8 1262.0L782.9 1261.5L786.1 1244.8L786.3 1232.4L783.8 1225.4L768.8 1222.1L774.5 1207.9L774.0 1194.4L751.9 1164.9L751.7 1159.8L757.3 1150.9L785.8 1131.2L811.6 1121.1L817.0 1115.9L820.6 1110.5L824.9 1082.4L827.7 1079.5L848.5 1088.2L853.6 1084.8L859.9 1077.2L861.7 1047.8L881.0 1059.0L888.2 1073.4L903.6 1076.5L922.8 1075.9L929.3 1069.0L935.4 1067.2L957.5 1070.2L958.4 1058.3L966.3 1045.5L969.9 1040.9L980.7 1040.7L982.8 1031.3L983.9 1005.7L986.0 1002.8L993.9 1002.8L1002.0 1007.0L1004.6 1010.6L1020.2 1005.0L1030.2 1007.1L1063.2 1020.6L1076.5 1019.0L1102.6 1035.0L1120.2 1036.2L1136.1 1035.0L1147.2 1024.0L1154.2 1024.1L1173.2 1032.7L1192.0 1036.0L1200.9 1052.4L1200.5 1060.3L1193.4 1078.9L1194.4 1087.7L1208.7 1117.4L1220.6 1135.2L1223.2 1142.1L1230.4 1147.0L1224.6 1154.4L1224.3 1164.7L1220.6 1169.7L1220.0 1175.6L1225.8 1196.3L1215.8 1199.2L1199.4 1200.9L1195.5 1203.7L1191.2 1202.8L1179.6 1195.2L1173.2 1193.8L1168.9 1194.7L1155.7 1207.7L1157.1 1210.6L1180.5 1216.4L1185.5 1227.9L1180.8 1242.8L1169.4 1250.8L1161.6 1252.3L1161.0 1257.6L1165.4 1272.6L1161.0 1281.1L1164.3 1293.6L1169.3 1294.1L1170.6 1296.9L1168.4 1313.4L1167.8 1316.1L1164.6 1317.9L1154.3 1317.9L1145.9 1323.5L1129.5 1342.6L1123.5 1346.0L1117.3 1353.6L1118.8 1369.1L1116.6 1373.9L1094.9 1370.0L1080.1 1373.2L1070.8 1381.0L1059.2 1385.9L1034.2 1385.3L1010.2 1389.6L998.3 1393.6L992.7 1398.1L984.0 1411.9L966.6 1423.2L961.7 1429.4L956.3 1426.9L910.5 1422.0L891.1 1417.0L870.2 1415.3L841.4 1409.8L805.3 1408.4L727.4 1394.7L717.1 1390.0L703.1 1368.7L690.0 1352.8L687.3 1344.8L694.8 1332.2L694.3 1329.9L691.2 1328.8L647.7 1345.4L620.0 1344.0L609.6 1346.5L588.5 1347.9L576.3 1354.5L564.3 1377.3L560.8 1380.6L553.4 1381.9L542.4 1381.0L534.7 1378.1L526.8 1369.5L503.3 1368.1L500.3 1366.5L500.5 1360.9L496.1 1350.3L488.8 1347.0L469.8 1366.9L464.7 1368.7L449.4 1363.1L436.2 1354.5L432.7 1343.1L421.5 1338.1L403.2 1334.6L406.7 1326.6L400.7 1313.7L397.8 1299.8Z"],[1,"M904.7 678.5L900.3 675.6L893.2 675.2L888.6 684.4L895.5 686.1L894.5 688.8L897.2 691.3L903.9 693.6L903.5 697.7L900.6 700.4L888.9 701.2L884.9 706.6L869.2 714.8L861.5 715.2L857.9 719.0L854.7 719.1L853.9 725.3L849.2 728.6L820.6 732.7L816.5 735.4L817.5 740.1L814.5 743.3L815.1 745.6L810.1 751.0L805.9 750.5L801.7 746.3L797.0 750.7L795.5 755.1L793.4 756.3L787.9 754.4L784.8 763.7L780.9 768.5L765.3 769.8L764.3 779.5L759.9 784.4L756.4 784.4L745.7 778.6L737.5 780.7L732.9 786.9L725.9 786.2L714.0 788.4L710.4 791.7L709.7 796.2L702.7 800.7L696.5 810.1L693.8 817.0L694.6 825.1L693.1 826.2L690.2 824.4L688.1 817.1L685.5 814.3L686.4 810.7L679.9 808.9L678.8 803.3L676.8 802.0L671.8 801.7L660.0 796.2L659.0 790.4L654.7 785.7L650.1 784.3L655.2 777.9L652.9 773.7L653.7 770.7L659.3 764.1L665.5 766.3L668.7 761.4L675.4 761.0L676.6 754.3L679.4 750.5L686.3 750.4L691.2 746.1L693.2 742.4L688.7 741.6L687.5 735.3L684.7 734.8L685.4 731.4L689.4 727.9L686.1 723.2L693.6 720.8L697.6 717.5L703.1 717.6L711.5 708.0L722.1 709.6L725.7 705.8L720.8 696.2L713.5 691.9L708.2 679.2L692.2 674.9L681.3 675.0L676.7 667.3L677.0 662.8L673.8 661.9L674.8 652.7L671.2 642.1L672.5 638.5L676.1 636.6L676.5 633.5L673.1 616.8L676.5 612.8L676.7 603.3L680.6 597.7L687.0 599.3L692.9 596.5L700.4 595.5L702.5 590.3L711.9 591.3L723.7 590.1L728.9 583.9L735.7 585.5L743.6 578.5L746.5 578.1L749.0 581.4L755.6 584.8L759.3 583.4L769.7 591.2L772.0 590.9L775.3 593.4L775.1 597.5L778.3 600.1L779.9 605.3L777.9 608.7L779.1 611.6L778.6 617.4L776.8 620.1L777.9 623.3L781.4 620.5L784.9 623.3L800.8 616.7L813.7 625.6L837.5 627.1L858.2 624.3L865.1 612.7L867.1 605.1L870.8 599.7L875.9 596.0L887.1 594.6L894.3 597.8L917.6 587.5L931.3 590.7L934.2 594.6L952.8 601.2L957.6 606.4L959.2 622.6L965.8 632.6L966.4 638.3L963.8 646.3L961.3 666.9L953.1 691.5L948.4 698.3L947.2 705.8L943.7 709.5L937.6 708.9L928.4 704.6L929.3 692.2L922.5 695.0L921.3 694.1L923.2 683.6L919.7 680.0L915.5 678.7L913.2 674.1L911.3 677.1L904.7 678.5Z"],[1,"M671.8 801.7L669.1 801.6L672.9 807.8L669.7 813.4L679.9 823.0L680.6 833.5L686.4 839.5L688.0 845.2L705.8 854.9L709.7 855.2L711.5 856.8L711.1 863.2L717.7 867.3L713.7 880.1L711.6 879.5L710.8 888.0L703.6 894.2L707.6 901.0L715.9 905.7L716.7 913.9L721.5 917.7L725.7 929.5L730.0 931.5L732.6 944.5L741.9 950.5L747.3 959.9L755.8 961.3L757.8 960.9L757.2 958.9L758.7 958.4L764.6 960.2L771.1 965.2L772.5 969.6L791.2 993.3L804.3 996.9L812.4 1005.5L814.0 1012.9L818.8 1018.1L824.9 1021.5L828.2 1016.0L838.3 1019.5L841.8 1028.0L851.3 1031.9L861.8 1047.9L858.8 1056.4L862.5 1059.4L860.9 1062.8L861.5 1073.1L859.3 1079.4L854.5 1081.9L852.9 1088.2L842.7 1081.6L831.4 1078.9L824.3 1081.0L822.8 1083.1L825.2 1090.3L820.3 1113.3L806.5 1125.2L791.6 1128.4L780.5 1133.3L770.0 1142.5L762.4 1144.8L749.4 1158.9L751.9 1166.7L759.9 1174.5L763.6 1183.0L771.3 1188.9L778.3 1201.4L768.1 1221.9L776.1 1224.6L782.2 1223.1L788.3 1231.7L788.5 1237.7L785.0 1244.1L784.1 1251.0L785.4 1258.9L781.6 1263.5L773.8 1262.5L762.1 1252.5L756.6 1249.8L757.1 1242.0L760.0 1240.4L753.1 1234.5L754.1 1231.6L742.1 1230.6L736.2 1232.8L729.7 1238.1L725.1 1238.7L719.3 1234.4L716.9 1228.7L709.0 1230.5L702.6 1229.3L696.6 1231.3L694.8 1228.5L696.7 1222.6L689.6 1227.0L692.9 1232.4L693.2 1236.8L689.7 1243.5L663.5 1243.1L654.3 1245.2L650.9 1249.2L628.8 1247.2L625.4 1250.4L621.4 1259.7L613.9 1261.7L606.1 1261.2L601.0 1267.3L603.6 1268.4L603.1 1271.2L594.5 1272.9L587.0 1279.7L584.3 1279.5L584.5 1275.0L582.1 1274.1L570.0 1280.6L558.5 1280.6L555.8 1277.5L556.3 1273.7L550.7 1267.8L545.0 1265.2L544.3 1263.9L548.7 1260.3L545.0 1257.8L534.2 1260.6L531.9 1258.2L514.7 1252.7L509.5 1258.1L503.5 1257.6L500.3 1255.4L500.7 1250.0L497.7 1250.4L496.0 1251.0L497.9 1256.1L496.6 1264.1L499.7 1267.4L500.2 1272.9L497.6 1279.9L491.3 1284.6L484.0 1295.2L476.6 1299.2L467.8 1300.2L468.8 1297.1L471.3 1295.8L473.3 1283.7L471.3 1282.6L459.4 1285.9L456.1 1278.4L458.6 1276.4L458.2 1272.8L452.8 1264.8L448.4 1265.9L444.4 1256.1L441.4 1257.5L434.8 1256.0L432.0 1257.1L429.7 1255.9L429.2 1250.2L426.4 1248.2L423.1 1249.2L417.7 1257.5L414.7 1258.9L401.2 1257.1L407.9 1248.0L415.2 1244.4L419.0 1245.5L435.6 1234.2L445.3 1236.8L456.3 1233.5L458.8 1238.4L460.4 1233.6L464.4 1234.0L463.4 1220.0L459.3 1215.6L464.8 1211.3L462.0 1204.2L460.1 1203.2L462.7 1192.1L460.0 1186.9L465.0 1175.6L466.0 1165.9L456.9 1131.5L449.0 1119.0L455.9 1110.0L455.5 1107.9L458.1 1104.4L465.2 1101.7L467.7 1105.3L478.3 1098.9L480.2 1095.2L485.7 1094.5L484.8 1082.7L487.2 1079.7L480.4 1072.1L483.0 1066.7L489.2 1069.0L491.4 1073.0L497.8 1066.3L499.2 1067.3L498.6 1072.4L504.7 1067.2L502.1 1061.6L497.8 1058.0L500.8 1045.9L499.2 1033.5L501.7 1031.1L489.9 1013.0L481.0 1010.0L479.6 1003.3L476.2 1001.4L478.8 1000.2L479.8 994.1L477.5 992.0L475.1 992.9L467.5 985.0L469.0 983.5L465.3 974.5L468.8 974.3L468.3 966.5L464.8 963.5L464.9 957.8L466.8 955.6L470.2 955.8L466.9 947.5L463.9 946.0L466.0 941.1L465.6 934.7L462.5 933.4L462.9 930.7L461.1 929.3L458.1 932.1L459.0 935.0L455.0 939.2L445.3 939.4L442.9 923.5L437.7 929.1L435.0 928.5L439.7 918.3L434.8 912.0L434.6 905.6L430.5 900.2L423.4 905.7L421.1 900.2L418.1 905.1L415.5 905.5L413.2 903.7L415.3 890.0L410.3 892.0L398.7 887.8L382.7 889.6L379.8 892.4L379.8 897.9L385.4 899.7L385.6 903.5L388.6 900.3L391.5 901.5L391.2 911.2L389.2 913.0L386.3 911.3L377.5 914.0L373.7 922.8L358.0 923.2L354.1 917.3L358.2 912.6L357.1 905.0L360.9 903.2L362.5 895.7L359.4 892.7L361.8 888.6L357.4 886.4L356.7 879.4L354.7 881.4L353.6 879.9L350.0 868.1L350.5 856.0L353.1 856.7L352.0 851.8L350.0 845.8L345.3 845.0L348.4 842.8L349.9 836.8L359.5 833.3L364.1 835.8L363.5 838.0L367.6 834.4L368.2 831.7L371.9 830.6L382.4 831.5L387.4 834.1L390.4 839.2L394.5 839.4L400.9 836.8L403.4 827.2L400.2 825.2L401.3 816.0L410.7 818.0L417.3 816.4L418.7 809.7L426.5 804.8L426.0 798.0L429.8 787.1L432.2 786.3L435.0 789.4L438.1 789.7L450.9 783.5L458.6 770.6L466.0 763.1L466.4 765.5L473.4 765.5L476.9 771.3L486.9 775.2L488.3 780.1L494.4 786.0L494.6 790.1L499.6 789.9L504.8 797.3L510.3 796.4L514.4 801.8L516.3 817.3L527.9 821.1L529.8 814.5L541.0 814.6L540.5 810.8L527.3 802.4L528.0 796.6L531.7 796.5L534.9 791.9L543.8 790.5L546.0 792.4L551.0 791.6L555.7 797.7L556.7 795.4L562.1 798.0L568.6 795.0L573.3 800.9L571.1 804.1L571.9 805.5L577.1 810.2L578.7 808.0L583.7 809.6L586.1 795.9L582.6 777.4L589.6 774.0L592.7 769.7L601.0 770.5L602.3 773.1L600.4 775.0L600.6 782.0L606.4 784.4L607.6 789.4L611.6 792.2L616.2 789.6L621.5 790.8L638.5 786.0L643.1 789.7L653.7 785.3L659.0 790.4L660.0 796.2L671.8 801.7Z"],[1,"M44.3 831.5L47.9 820.2L47.3 815.7L52.1 812.6L50.5 807.3L55.2 802.8L64.0 799.3L65.8 793.5L73.7 793.4L75.1 790.8L80.6 789.6L77.8 781.3L84.0 788.4L91.5 784.3L97.6 783.1L101.4 785.2L101.5 787.8L106.4 786.0L111.1 789.7L119.2 787.8L117.9 776.6L115.4 774.3L116.5 768.9L122.9 766.7L124.8 770.1L128.2 770.8L129.8 768.5L129.9 761.1L132.8 760.0L135.7 756.0L148.7 750.4L151.9 751.6L154.6 748.9L158.3 749.5L163.2 743.8L165.9 746.5L177.8 745.8L181.2 743.4L183.1 733.8L205.2 729.8L207.2 726.8L213.5 722.6L215.4 723.1L215.8 720.6L213.5 717.6L220.2 712.7L223.5 713.2L222.6 701.4L227.2 698.1L233.1 699.9L231.5 707.0L241.2 715.0L244.0 714.3L244.8 724.7L252.1 738.4L256.2 737.5L260.2 739.8L258.5 745.3L262.7 755.9L257.4 765.0L251.0 762.0L245.9 766.0L245.1 774.9L247.1 776.8L242.0 785.5L247.4 787.7L249.8 790.5L255.5 800.5L256.7 807.4L248.8 808.1L246.2 815.8L243.2 813.6L235.6 818.0L232.7 824.1L236.1 828.4L235.1 832.9L232.5 830.9L228.6 831.1L226.3 836.6L219.0 841.4L227.0 848.6L229.8 854.9L238.6 853.5L247.9 848.1L261.1 844.0L265.2 844.4L277.7 858.6L279.6 864.2L277.9 869.8L286.1 890.2L291.7 890.3L287.6 896.9L281.2 899.4L279.0 906.8L284.6 920.8L283.6 924.8L289.1 938.4L286.7 941.7L292.2 943.4L293.2 945.3L291.6 948.5L292.3 954.2L288.0 964.1L290.5 965.0L279.9 977.4L276.2 997.3L265.5 1016.8L258.6 1021.5L247.0 1017.7L230.3 1008.1L222.3 1008.3L213.5 1005.4L208.4 1007.2L198.6 1006.5L195.9 1002.5L186.7 998.6L181.7 991.1L182.3 987.3L175.8 986.0L175.5 984.2L168.9 984.0L167.0 982.1L163.4 977.8L162.7 972.8L167.5 968.3L170.9 960.0L174.1 956.7L174.6 952.8L173.1 950.7L164.2 947.8L160.4 940.8L159.8 938.3L166.8 931.3L163.3 916.9L156.7 918.8L149.5 912.5L141.8 911.5L135.0 907.2L132.0 908.8L129.0 907.2L104.1 918.7L99.6 918.6L92.6 921.4L65.4 920.7L66.7 912.2L73.7 902.6L72.3 899.8L83.0 891.1L81.7 887.5L84.0 877.5L73.0 874.8L66.7 869.3L63.3 870.0L61.9 865.6L55.4 861.0L52.4 852.5L50.8 849.4L49.5 851.6L45.8 842.6L44.3 831.5Z"],[1,"M64.4 932.1L65.4 920.7L92.6 921.4L99.6 918.6L104.1 918.7L129.0 907.2L132.0 908.8L135.0 907.2L141.8 911.5L149.5 912.5L156.7 918.8L163.3 916.9L166.8 931.3L159.8 938.3L160.4 940.8L164.2 947.8L173.1 950.7L174.6 952.8L174.1 956.7L170.9 960.0L167.5 968.3L163.8 970.4L162.7 973.6L163.4 977.8L168.9 984.0L171.3 984.5L160.5 994.0L147.8 991.9L140.0 987.1L139.2 990.6L135.8 992.5L133.5 990.6L132.8 980.3L122.9 975.7L114.3 974.9L114.5 982.5L112.5 984.9L101.1 982.5L100.3 973.5L98.0 974.4L96.5 968.4L94.0 966.8L94.1 963.8L85.7 954.3L85.8 950.9L88.2 949.6L82.4 941.8L81.8 938.0L70.6 930.8L64.4 932.1Z"],[1,"M346.5 52.8L381.1 62.5L385.6 70.5L393.9 70.4L398.9 67.8L400.8 69.7L405.2 69.4L410.8 66.6L417.4 60.4L417.6 66.3L431.8 70.2L438.1 74.1L440.1 78.5L446.9 76.5L446.6 73.1L451.8 74.9L458.4 87.7L453.9 87.7L450.0 92.1L456.3 91.3L457.7 93.3L460.4 93.3L459.1 110.7L453.3 119.5L441.3 124.4L445.4 126.6L470.1 121.9L475.8 126.9L473.9 128.8L474.6 137.4L469.9 141.4L471.2 146.1L469.8 149.2L473.5 146.5L477.8 134.6L482.3 133.6L486.7 129.9L490.7 130.2L498.6 135.9L513.6 142.5L522.1 150.5L526.0 151.5L530.4 150.7L545.3 140.1L553.3 139.0L549.2 140.2L554.7 141.9L561.4 137.8L564.4 138.9L559.9 144.5L557.9 143.4L560.6 155.6L560.7 165.1L558.1 171.9L547.1 179.2L541.6 185.3L536.2 187.4L533.3 186.6L528.2 193.9L532.8 202.0L540.1 202.8L541.2 207.9L543.0 208.3L543.5 214.3L548.4 216.4L543.8 218.0L543.2 215.8L541.1 215.2L529.8 223.7L528.2 228.0L530.2 235.8L529.1 243.2L533.6 244.3L538.6 250.6L544.2 251.5L547.2 254.7L548.3 259.0L546.7 262.6L548.1 270.8L547.0 272.2L548.2 272.8L545.7 275.7L543.7 271.8L536.1 272.2L535.5 281.0L529.4 285.6L524.0 287.3L522.7 290.6L517.9 291.7L516.4 300.5L514.0 304.7L511.0 306.0L506.9 304.6L493.1 296.2L487.4 294.8L486.7 291.0L473.7 279.6L472.4 271.7L476.1 270.0L477.3 261.9L475.6 257.3L471.7 253.6L474.3 246.8L470.1 248.9L464.4 247.9L461.6 254.7L457.1 255.4L454.2 259.7L448.7 259.9L437.9 268.4L437.3 264.3L433.3 262.4L430.5 271.6L425.9 271.1L415.4 265.0L412.2 261.3L410.6 248.8L401.4 242.6L397.6 229.1L384.5 220.0L368.7 218.6L362.7 216.1L360.5 218.4L358.3 217.7L351.8 210.9L344.2 194.6L349.8 192.9L357.8 196.9L359.9 196.0L362.2 185.0L358.1 180.0L358.4 177.1L356.1 176.3L347.2 180.2L342.8 171.1L346.2 162.5L345.6 158.9L353.5 156.0L357.6 149.0L349.7 153.3L350.4 151.1L336.2 152.4L330.3 156.3L325.1 152.8L323.1 144.9L327.1 142.1L332.3 141.8L328.1 138.5L326.5 140.5L326.1 136.9L328.0 133.9L350.6 132.5L362.0 124.9L362.7 122.3L362.8 118.3L351.4 102.5L345.5 103.0L344.9 101.7L348.2 99.6L345.1 90.7L333.1 80.3L333.7 76.3L329.7 66.8L331.1 54.0L337.9 55.3L346.5 52.8ZM358.3 115.4L351.0 124.3L346.8 124.5L343.9 121.9L345.1 120.4L344.0 118.6L347.0 115.8L354.1 114.2L358.3 115.4ZM575.6 123.6L581.3 134.1L569.3 132.2L567.6 133.3L568.5 134.2L562.1 134.1L560.8 128.2L552.2 127.8L554.5 118.9L558.2 115.2L562.8 114.4L570.9 117.8L575.6 123.6ZM299.3 86.2L305.6 96.3L301.0 98.5L295.4 90.5L298.2 85.4L302.1 82.9L299.3 86.2ZM315.2 76.4L320.4 76.9L324.1 81.2L321.3 87.8L313.7 87.5L305.3 82.9L309.4 77.6L315.2 76.4ZM303.2 44.8L302.5 50.6L305.5 53.7L310.0 54.9L330.5 54.4L328.1 56.2L316.4 55.3L310.8 58.4L304.4 58.2L301.3 56.0L297.8 58.2L295.1 78.2L297.2 50.4L304.8 30.7L308.9 25.8L313.3 28.4L306.8 29.3L309.4 29.6L310.1 31.6L303.5 38.5L303.2 44.8ZM327.2 111.6L333.4 109.2L333.5 110.9L330.4 118.3L325.5 119.7L323.4 116.3L324.1 113.6L327.2 111.6Z"],[1,"M166.5 383.8L178.3 363.9L179.9 352.9L178.4 335.9L181.1 328.3L181.4 318.5L185.4 314.0L185.2 310.3L187.8 306.6L191.5 306.1L198.6 309.8L196.4 306.2L192.6 304.7L170.5 302.9L167.0 300.9L166.3 284.3L169.5 274.3L170.4 272.8L176.1 274.0L178.4 270.6L177.6 267.4L173.6 264.5L174.9 260.6L187.6 249.9L195.3 247.3L210.2 246.2L214.5 249.1L258.0 243.6L265.6 246.1L264.8 251.9L267.3 257.9L274.3 265.5L273.4 268.6L278.0 271.8L276.7 276.2L267.2 279.8L269.6 287.4L270.8 288.8L276.0 288.6L280.9 295.1L286.2 295.0L291.9 285.0L292.6 279.4L289.9 276.0L284.0 276.5L288.3 262.3L294.0 261.7L299.4 268.5L315.2 274.4L308.9 283.6L308.1 297.5L309.8 304.5L309.6 285.5L311.2 282.0L315.6 278.3L319.9 283.2L323.9 276.5L322.0 267.4L323.1 264.7L311.7 262.3L309.5 248.6L318.6 223.2L321.9 219.4L326.3 217.7L329.4 218.4L338.6 226.2L346.1 228.2L361.2 226.9L363.0 224.8L370.7 223.1L380.0 222.1L386.1 223.4L398.1 243.6L406.0 252.2L407.2 257.1L413.7 267.1L426.2 274.2L432.7 275.7L433.1 282.2L441.6 294.5L445.4 292.0L447.0 297.4L450.2 296.2L453.1 297.7L463.6 291.7L473.7 299.3L479.0 299.0L483.3 294.8L489.6 294.9L511.0 306.0L514.0 304.7L524.6 305.2L526.7 307.9L527.5 315.0L546.3 327.9L561.9 341.5L568.4 336.6L572.2 341.9L575.2 339.9L578.2 342.7L587.0 353.9L596.2 351.0L601.4 354.7L610.4 357.4L608.6 362.8L603.2 364.4L602.7 373.9L599.7 374.4L593.7 380.1L578.5 385.1L574.5 381.6L554.9 379.5L552.5 384.4L547.8 388.2L529.8 392.2L529.7 400.1L534.1 410.6L537.6 412.5L546.8 428.1L549.7 426.8L551.6 427.8L548.8 432.3L548.7 436.5L554.2 447.0L549.3 447.7L548.0 453.0L555.3 462.5L561.5 467.5L560.6 470.5L554.2 472.8L557.7 478.3L555.8 481.4L560.4 485.6L560.8 488.5L562.2 487.3L562.9 490.6L556.5 496.6L557.2 499.3L559.9 500.8L559.4 505.5L549.5 512.1L551.5 514.7L550.9 518.6L520.6 521.2L516.7 526.8L511.5 527.4L513.6 532.4L519.1 535.5L516.4 537.8L515.9 540.9L518.1 543.0L518.6 547.5L512.8 553.4L512.4 560.3L513.1 564.8L521.1 576.3L521.7 582.4L524.6 587.7L517.9 592.7L519.8 599.9L516.6 598.2L506.0 601.0L497.6 595.4L491.9 596.2L490.1 604.2L483.4 611.6L478.1 614.7L473.0 613.8L469.0 621.3L462.4 621.4L460.8 623.2L458.0 621.2L448.5 629.3L443.3 623.2L439.7 624.9L441.0 629.3L439.5 630.9L436.7 626.7L433.0 624.9L432.5 627.8L424.4 632.3L428.2 637.4L431.7 636.2L430.1 640.1L425.2 644.1L419.9 639.3L409.8 635.4L406.3 631.4L409.9 632.3L409.2 629.1L410.8 626.4L416.7 625.5L417.0 614.6L412.7 606.8L414.5 605.9L415.2 601.2L417.8 601.6L417.1 598.0L420.5 600.1L422.0 598.1L418.9 592.1L415.5 588.4L411.9 589.2L408.3 586.8L406.1 588.6L403.2 588.4L401.6 584.4L392.5 586.6L390.4 585.4L392.5 571.3L398.7 561.0L399.8 555.7L397.6 553.9L399.8 549.9L385.8 551.2L387.5 545.2L386.3 541.5L379.2 540.3L382.4 532.2L378.2 530.3L375.7 532.5L370.9 529.8L373.8 524.8L371.7 518.3L373.0 514.7L368.2 509.9L368.5 506.4L353.8 505.3L355.0 501.8L353.2 496.4L359.0 495.6L358.3 491.6L361.8 488.3L353.2 484.7L354.3 474.6L355.6 471.9L362.2 470.5L367.8 460.8L366.0 453.7L368.3 449.7L363.4 446.2L355.1 451.7L351.2 460.4L337.7 463.4L326.2 461.6L325.8 448.3L323.2 443.2L319.9 440.9L312.3 443.5L305.4 443.4L302.0 446.1L300.3 451.8L297.8 453.1L292.2 453.7L285.7 452.0L288.7 460.7L295.1 463.9L299.2 468.2L300.9 476.4L300.5 491.0L304.1 495.2L303.5 497.3L296.7 502.9L294.1 507.5L280.8 503.7L271.9 511.6L264.7 514.1L257.5 513.2L250.5 518.2L244.8 515.2L242.9 509.6L246.1 506.2L253.0 504.5L256.0 496.9L253.3 494.9L249.0 495.1L244.5 490.9L247.1 486.8L246.3 483.5L249.4 479.7L247.9 475.0L252.3 473.2L246.0 462.8L237.6 464.8L226.6 457.2L224.1 448.1L216.2 445.8L214.1 452.0L216.0 455.5L213.1 460.7L211.5 462.4L206.9 462.5L196.1 471.8L185.0 477.7L167.0 478.4L160.0 482.1L157.4 481.9L156.1 477.2L160.5 461.3L153.7 446.9L151.4 449.1L146.3 449.8L130.7 445.4L126.3 441.6L124.5 430.7L131.8 428.2L128.0 424.2L128.1 418.3L135.1 415.0L154.6 416.7L159.5 418.7L161.5 415.3L166.5 383.8ZM315.0 328.6L308.4 326.4L309.9 330.4L320.0 334.4L321.9 342.0L327.9 349.8L328.1 355.4L334.7 354.7L341.7 358.3L343.9 356.0L348.6 359.9L354.4 355.4L356.2 348.8L353.2 344.1L354.9 341.6L351.5 337.5L348.0 341.4L340.2 336.3L335.8 335.8L332.6 332.3L327.2 332.7L317.6 328.0L315.0 328.6ZM145.7 258.1L138.3 260.0L141.3 264.7L138.5 262.2L133.8 262.2L132.2 258.3L144.5 255.5L145.7 258.1ZM153.6 247.3L170.5 244.6L174.1 246.0L153.6 247.3ZM178.9 242.7L188.7 239.7L199.6 240.4L194.6 243.0L182.7 244.0L178.9 242.7ZM274.2 244.2L277.4 241.4L281.6 243.4L277.2 245.5L274.2 244.2ZM216.3 235.5L224.9 235.8L226.8 237.7L215.9 238.2L215.5 241.0L212.7 241.1L212.2 236.2L216.3 235.5ZM230.2 236.0L232.7 233.0L244.9 233.1L238.6 236.5L233.5 234.9L231.7 236.8L230.2 236.0ZM250.8 234.5L249.0 233.0L251.2 231.4L258.7 233.7L251.0 232.5L250.8 234.5Z"],[1,"M130.9 501.8L136.8 501.4L142.6 494.0L149.1 490.6L157.4 481.9L160.0 482.1L167.0 478.4L185.0 477.7L196.8 471.3L206.9 462.5L211.7 462.4L216.0 455.5L214.1 452.0L217.0 445.7L224.5 448.5L226.2 456.7L237.0 464.4L246.0 462.8L252.1 472.7L247.9 475.0L249.4 479.7L246.3 483.5L247.1 486.8L244.5 490.9L249.0 495.1L253.3 494.9L256.0 496.9L253.0 504.5L246.1 506.2L242.9 509.6L244.8 515.2L250.9 518.3L257.5 513.2L264.7 514.1L271.9 511.6L280.8 503.7L294.1 507.5L296.7 502.9L303.5 497.3L304.1 495.2L300.5 491.0L300.9 476.4L299.2 468.2L295.1 463.9L288.7 460.7L285.7 452.0L292.2 453.7L297.8 453.1L300.3 451.8L302.0 446.1L305.4 443.4L312.3 443.5L319.9 440.9L323.2 443.2L325.8 448.3L326.2 461.6L337.7 463.4L351.2 460.4L355.1 451.7L364.4 446.2L368.6 450.0L366.0 453.7L367.8 460.8L362.2 470.5L355.6 471.9L354.3 474.6L353.2 484.7L361.8 488.3L358.3 491.6L359.0 495.6L353.2 496.4L355.0 501.8L353.8 505.3L368.5 506.4L368.2 509.9L373.0 514.7L371.7 518.3L373.8 524.8L370.9 529.8L375.7 532.5L378.2 530.3L382.4 532.2L379.2 540.3L386.3 541.5L387.5 545.2L385.8 551.2L399.8 549.9L397.6 553.9L399.8 555.7L398.7 561.0L392.5 571.3L392.2 580.5L390.4 584.0L391.0 586.5L397.2 585.2L394.9 588.8L386.3 592.0L388.5 594.3L386.5 600.6L382.3 606.5L375.0 611.3L373.7 616.2L367.7 619.2L363.1 618.3L360.7 616.0L360.1 610.9L353.8 607.4L342.1 612.5L343.5 621.5L346.8 623.0L345.3 626.4L341.0 626.6L337.1 629.0L332.4 627.7L324.1 629.0L316.4 633.5L308.2 645.6L312.3 650.4L323.2 646.0L325.9 660.9L319.9 668.5L320.9 672.4L316.2 675.3L302.2 674.1L304.0 686.0L298.2 693.7L295.5 702.8L291.4 704.0L284.7 711.5L280.2 711.3L278.5 708.4L276.5 708.3L267.4 716.6L260.6 724.1L264.7 730.4L263.7 736.0L260.2 739.8L256.2 737.5L252.1 738.4L244.8 724.7L244.0 714.3L241.2 715.0L231.5 707.0L233.1 699.9L225.9 698.4L222.1 703.2L223.2 713.6L220.2 712.7L213.5 717.6L215.8 720.6L215.4 723.1L213.5 722.6L207.2 726.8L205.2 729.8L183.1 733.8L181.2 743.4L177.8 745.8L165.9 746.5L163.2 743.8L158.3 749.5L154.6 748.9L151.9 751.6L148.7 750.4L135.7 756.0L132.8 760.0L129.9 761.1L129.8 768.5L128.2 770.8L124.8 770.1L122.9 766.7L116.5 768.9L115.4 774.3L117.9 776.6L119.5 787.6L111.1 789.7L106.4 786.0L101.5 787.8L101.4 785.2L97.6 783.1L91.5 784.3L84.0 788.4L78.1 781.2L77.4 782.9L80.7 789.4L75.1 790.8L71.8 783.3L73.7 772.7L71.1 767.2L72.7 764.9L64.4 762.2L59.3 763.2L56.9 759.8L57.8 758.4L55.8 757.9L56.6 755.9L55.0 753.6L62.9 747.0L64.8 742.6L55.6 740.8L54.5 738.4L56.0 737.6L48.4 725.5L41.2 725.9L41.4 721.2L39.6 719.9L40.2 716.9L37.6 711.6L40.7 710.7L42.2 704.3L47.2 702.6L48.4 693.7L42.1 689.8L42.9 682.6L35.2 681.5L29.6 683.1L28.1 670.4L31.1 669.1L34.9 672.9L36.7 672.9L41.8 666.0L59.3 654.4L57.3 652.2L60.6 650.0L58.3 649.1L53.0 652.3L50.7 650.8L50.6 644.1L61.0 627.3L65.9 623.3L67.7 616.3L66.3 614.4L68.1 604.8L67.4 596.4L57.4 581.7L59.1 573.8L52.5 570.4L50.3 567.3L51.0 561.7L43.8 558.6L46.8 551.5L43.4 546.4L45.6 543.8L59.6 539.7L66.8 542.0L60.8 534.6L64.3 532.9L73.9 539.0L77.9 538.7L80.0 542.1L85.4 543.9L85.6 546.5L89.4 545.6L89.3 540.3L97.7 542.7L104.5 538.5L126.5 534.4L133.6 526.2L133.6 523.1L130.7 519.4L120.6 513.4L120.5 510.9L130.9 501.8Z"],[1,"M400.7 1256.9L370.5 1237.5L362.1 1236.4L360.7 1234.0L342.4 1232.3L338.5 1235.0L330.1 1236.5L324.3 1233.3L322.7 1230.5L324.7 1230.1L318.4 1225.2L315.5 1225.0L315.3 1229.2L309.5 1229.1L307.8 1224.4L310.0 1220.5L309.3 1218.9L305.9 1218.6L301.8 1213.2L298.8 1218.6L297.2 1212.5L295.2 1211.5L290.7 1212.3L291.6 1214.9L290.0 1215.7L281.9 1217.1L278.9 1223.7L273.6 1228.6L273.6 1233.0L280.8 1237.3L293.0 1233.9L297.3 1235.1L296.6 1238.9L295.7 1237.3L294.2 1237.8L294.1 1244.2L291.9 1245.9L287.8 1240.5L281.1 1242.9L279.6 1246.4L269.1 1246.6L263.9 1244.7L262.1 1240.8L256.0 1239.6L250.0 1240.4L239.7 1248.0L234.7 1249.0L220.3 1248.5L219.0 1244.0L210.4 1242.5L204.3 1248.7L192.7 1249.9L187.1 1246.6L189.9 1246.8L192.8 1241.6L184.6 1243.3L185.2 1239.5L177.6 1228.3L177.2 1223.0L180.2 1219.1L179.2 1210.7L181.3 1203.2L183.5 1201.7L183.4 1194.6L186.6 1185.3L190.7 1180.4L190.7 1175.3L186.3 1166.8L187.0 1156.9L191.1 1146.4L199.6 1134.7L201.6 1125.3L207.0 1120.5L206.0 1109.9L210.7 1095.1L214.8 1091.7L213.7 1087.1L215.0 1076.1L219.8 1069.2L231.6 1059.3L233.0 1053.5L238.1 1052.9L240.5 1048.3L246.2 1045.7L256.4 1024.0L265.5 1016.8L276.2 997.3L279.9 977.4L290.1 967.1L290.5 965.0L288.0 964.1L292.3 954.2L291.6 948.5L293.2 945.3L292.2 943.4L286.7 941.7L289.1 938.4L283.6 924.8L284.6 920.8L290.7 920.0L300.2 929.7L305.6 927.0L304.0 916.3L312.1 914.5L316.3 927.8L321.2 930.8L325.7 931.0L327.9 934.4L334.4 934.0L332.9 938.9L330.3 937.4L328.3 939.5L328.0 945.8L325.9 947.5L326.0 950.6L330.0 951.6L335.4 943.7L336.7 945.2L339.5 943.7L338.3 938.1L341.1 934.7L349.8 935.1L354.2 932.3L359.5 934.1L354.2 923.6L356.7 924.8L358.0 923.2L373.7 922.8L377.5 914.0L386.3 911.3L389.2 913.0L391.2 911.2L391.7 901.7L388.6 900.3L385.6 903.5L385.4 899.7L379.8 897.9L379.8 892.4L384.0 889.2L396.7 887.8L410.3 892.0L415.7 890.3L413.2 903.7L415.5 905.5L418.1 905.1L421.1 900.2L423.4 905.7L430.8 900.5L434.6 905.6L434.8 912.0L439.7 918.3L435.0 928.5L437.7 929.1L442.9 923.5L445.5 939.6L455.0 939.2L459.0 935.0L458.1 932.1L461.1 929.3L462.9 930.7L462.5 933.4L465.6 934.7L466.0 941.1L463.9 946.0L466.9 947.5L470.2 955.8L466.8 955.6L464.9 957.8L464.8 963.5L468.3 966.5L468.8 974.3L465.3 974.5L469.0 983.5L467.5 985.0L475.1 992.9L477.5 992.0L479.8 994.1L478.8 1000.2L476.2 1001.4L479.6 1003.3L481.0 1010.0L489.5 1012.8L500.7 1028.1L501.7 1032.1L499.2 1033.5L500.8 1045.9L497.8 1058.0L502.1 1061.6L504.7 1067.2L498.6 1072.4L499.2 1067.3L497.8 1066.3L491.4 1073.0L489.2 1069.0L483.0 1066.7L480.4 1072.1L487.2 1079.7L484.8 1082.7L485.7 1094.5L480.2 1095.2L478.3 1098.9L467.7 1105.3L465.2 1101.7L458.1 1104.4L455.5 1107.9L455.9 1110.0L449.0 1119.0L456.9 1131.5L466.0 1165.9L465.0 1175.6L460.0 1186.9L462.7 1192.1L460.1 1203.2L462.0 1204.2L464.8 1211.3L459.3 1215.6L463.4 1220.0L464.4 1234.0L460.4 1233.6L458.8 1238.4L456.3 1233.5L445.3 1236.8L435.6 1234.2L419.0 1245.5L415.2 1244.4L407.9 1248.0L400.7 1256.9Z"],[1,"M911.4 419.2L915.2 422.2L912.2 432.0L914.7 435.3L911.2 443.2L906.3 448.1L907.2 454.5L912.3 466.1L911.9 469.1L914.3 471.5L923.5 474.6L925.2 477.4L923.6 483.4L925.2 486.6L923.7 496.3L931.7 503.0L926.2 517.1L925.8 530.3L916.1 545.1L916.6 548.5L921.8 553.9L923.8 562.3L932.8 571.4L934.5 579.8L931.3 590.7L917.6 587.5L894.3 597.8L887.1 594.6L875.9 596.0L870.8 599.7L867.1 605.1L865.1 612.7L857.2 624.7L837.5 627.1L813.7 625.6L800.8 616.7L784.9 623.3L781.4 620.5L778.3 623.5L776.8 620.1L779.1 615.7L777.9 608.7L780.0 606.2L778.7 600.8L775.1 597.5L775.0 592.9L769.7 591.2L764.1 586.5L775.4 572.8L772.8 558.9L780.3 546.6L774.5 545.9L772.8 548.7L769.8 546.7L763.2 547.7L752.4 539.8L743.8 538.9L740.3 534.0L735.3 533.4L722.2 526.0L716.4 530.9L710.0 529.0L702.0 522.1L697.4 523.9L691.7 519.4L691.3 516.5L675.3 497.3L674.5 494.3L679.1 485.0L675.1 480.8L674.7 476.3L677.4 469.2L676.9 463.2L679.3 456.6L678.2 453.7L682.0 447.1L682.7 441.9L678.8 442.3L674.3 437.9L672.5 441.7L668.8 442.3L667.8 439.7L669.3 436.9L665.5 436.3L668.1 431.8L669.0 422.7L673.2 421.7L675.1 416.5L675.3 413.7L671.4 406.8L673.1 403.6L671.7 399.2L675.4 394.1L672.6 385.7L669.3 384.1L663.0 385.2L661.1 381.1L650.3 382.8L641.8 379.9L635.3 375.7L637.1 371.3L632.8 370.5L628.3 364.9L621.6 366.9L620.2 362.3L614.4 360.7L615.8 358.3L614.7 356.2L610.4 357.4L601.4 354.7L596.2 351.0L587.0 353.9L580.1 345.7L591.9 347.0L592.3 343.0L593.8 342.2L604.9 344.8L607.5 340.6L604.9 332.7L611.6 325.7L620.3 323.3L625.8 329.0L629.9 326.9L635.1 327.0L632.7 323.2L637.1 322.9L639.3 320.1L644.7 317.7L646.6 318.4L651.7 314.7L652.6 309.9L656.5 305.4L662.2 303.5L664.8 305.5L669.0 303.0L672.4 307.2L683.5 311.2L692.6 318.8L700.6 317.9L711.6 320.2L715.6 323.5L723.0 325.1L724.6 330.1L731.4 329.1L735.6 331.0L744.1 329.1L743.5 332.6L748.9 333.5L762.5 318.3L764.7 318.4L767.0 321.6L770.9 322.0L772.5 315.7L775.6 312.9L786.1 315.2L793.7 309.7L801.2 292.7L806.4 291.4L815.8 280.5L825.4 278.5L822.2 272.1L822.2 269.0L823.9 269.2L826.5 272.9L831.1 274.5L831.4 278.0L836.7 287.4L853.9 287.8L858.1 284.3L868.0 285.8L866.8 296.8L863.6 302.6L855.7 308.5L855.8 311.7L870.1 313.2L876.9 304.7L883.3 300.2L885.0 309.2L888.9 313.3L883.6 323.8L884.9 333.2L882.3 344.0L878.3 350.3L862.4 362.5L865.0 372.8L863.8 378.0L861.3 380.4L864.4 383.9L870.7 385.2L887.8 397.4L893.2 405.6L899.2 411.1L905.3 413.1L911.4 419.2ZM815.0 442.0L816.7 433.4L808.8 429.8L801.9 422.5L801.5 417.0L798.6 413.9L795.3 417.6L792.6 416.6L788.1 420.8L782.7 420.1L781.8 415.8L780.4 415.7L777.8 419.7L773.8 421.0L773.7 427.3L767.2 425.9L766.6 437.9L768.3 441.6L764.2 446.2L764.7 451.7L762.4 456.0L768.9 458.6L774.5 455.1L778.4 457.0L782.5 455.1L784.1 457.4L787.7 456.2L790.8 459.5L795.8 460.1L795.5 455.9L798.8 454.2L801.5 457.0L805.8 455.8L815.8 458.8L818.8 465.5L820.0 462.6L823.5 460.4L823.4 456.2L827.6 447.5L818.8 441.4L815.0 442.0Z"],[1,"M867.7 241.2L867.8 248.4L871.8 257.7L872.4 268.9L879.2 282.5L883.3 300.2L876.9 304.7L870.1 313.2L855.8 311.7L855.7 308.5L863.6 302.6L866.8 296.8L868.0 285.8L858.1 284.3L853.9 287.8L836.7 287.4L831.4 278.0L831.1 274.5L822.2 269.0L825.4 278.5L815.8 280.5L806.4 291.4L801.2 292.7L793.7 309.7L786.1 315.2L775.6 312.9L772.5 315.7L770.9 322.0L767.0 321.6L764.7 318.4L762.5 318.3L748.9 333.5L746.4 334.0L743.5 332.6L744.1 329.1L735.6 331.0L731.4 329.1L724.6 330.1L723.0 325.1L715.6 323.5L711.6 320.2L700.6 317.9L692.6 318.8L683.5 311.2L672.4 307.2L669.0 303.0L664.8 305.5L662.2 303.5L656.5 305.4L652.6 309.9L651.7 314.7L646.6 318.4L644.7 317.7L639.3 320.1L637.1 322.9L632.7 323.2L635.1 327.0L629.9 326.9L625.8 329.0L620.3 323.3L611.6 325.7L604.9 332.7L607.5 340.6L604.9 344.8L593.8 342.2L592.3 343.0L591.9 347.0L580.1 345.7L575.2 339.9L572.2 341.9L568.4 336.6L561.9 341.5L546.3 327.9L527.5 315.0L526.7 307.9L524.6 305.2L514.0 304.7L516.4 300.5L517.9 291.7L522.7 290.6L524.0 287.3L529.4 285.6L535.5 281.0L536.1 272.2L543.7 271.8L545.7 275.7L548.2 272.8L547.0 272.2L548.1 270.8L546.7 262.6L548.3 259.0L546.9 254.1L544.2 251.5L538.6 250.6L533.6 244.3L529.0 243.0L529.4 224.1L541.1 215.2L543.2 215.8L543.8 218.0L548.4 216.4L543.5 214.3L543.0 208.3L557.1 200.5L568.8 198.9L571.6 203.5L575.6 205.2L575.4 210.7L580.3 211.3L584.2 207.9L586.5 211.2L590.5 211.2L596.2 216.8L597.4 206.5L599.8 204.4L599.2 201.0L602.4 197.6L601.7 195.4L605.0 196.4L606.9 194.9L611.7 187.6L611.7 183.3L617.7 175.8L629.5 176.4L652.1 171.0L655.7 168.6L656.3 181.7L658.6 184.3L656.5 176.5L661.0 170.7L657.0 172.0L657.7 170.4L664.9 160.4L674.5 155.0L679.4 150.1L693.8 122.0L696.8 119.6L698.3 123.8L702.4 125.3L724.0 124.7L727.7 126.3L729.8 124.9L733.8 127.3L729.1 130.2L712.3 128.0L710.1 130.3L705.7 130.0L704.3 132.7L703.7 131.5L701.7 132.8L703.1 136.1L699.2 135.4L696.7 138.5L693.2 135.7L688.2 136.2L687.0 143.2L684.4 142.2L684.1 147.2L681.4 149.0L683.2 154.4L682.1 155.7L686.4 158.5L690.7 157.7L686.1 155.6L691.8 148.8L692.3 145.2L700.0 140.6L698.0 138.5L701.2 137.2L703.0 138.8L710.9 134.8L711.1 131.7L714.6 131.2L711.6 138.0L713.4 133.5L716.5 136.9L721.3 134.5L724.5 140.0L727.9 139.9L734.7 130.4L742.1 126.3L744.5 126.9L744.2 132.1L750.8 136.7L749.1 140.0L753.2 151.7L758.5 152.0L756.0 154.3L759.1 153.9L770.0 158.5L776.1 167.0L773.6 169.4L781.4 167.9L779.6 171.4L782.9 171.2L789.6 181.0L791.8 179.9L789.0 175.5L800.7 172.7L810.8 166.6L809.7 170.1L820.5 177.5L817.7 187.1L815.1 188.9L820.4 194.8L824.4 196.6L825.6 201.6L831.2 203.4L829.9 208.4L823.3 214.4L823.4 218.5L827.9 220.2L831.7 225.2L845.4 233.4L859.9 235.1L865.8 231.5L867.7 235.4L862.7 240.2L867.7 241.2ZM860.4 202.6L857.4 208.0L860.0 212.5L849.2 214.3L845.4 213.1L840.6 217.5L835.1 219.3L825.6 218.8L823.7 216.5L834.0 210.4L834.5 205.6L830.6 199.0L830.6 194.8L837.2 195.5L836.3 203.5L838.9 200.0L842.7 199.8L841.6 202.2L844.9 203.1L844.6 192.6L843.2 189.9L841.0 191.0L837.5 184.5L834.0 183.0L831.2 184.8L832.3 188.1L829.2 192.5L825.9 193.9L827.6 188.3L826.3 186.1L819.9 191.6L817.9 191.0L821.2 178.0L814.9 169.8L815.7 167.9L818.8 165.5L820.7 166.2L827.7 177.5L840.8 183.8L860.4 202.6ZM588.1 204.5L592.9 197.7L596.9 196.4L599.7 197.7L596.0 207.8L594.8 207.8L594.9 201.9L592.7 206.8L588.1 204.5ZM602.5 189.1L610.8 182.9L603.6 192.0L602.5 189.1ZM753.9 99.7L751.6 101.7L746.9 121.1L750.0 100.2L754.6 98.6L754.6 103.0L753.9 99.7ZM807.9 131.1L812.3 137.7L814.7 138.5L811.5 143.2L811.1 149.5L808.0 148.8L810.0 148.2L809.8 145.4L804.1 146.8L809.6 140.9L800.7 143.6L807.5 138.8L804.9 137.6L801.5 140.0L798.8 138.1L787.7 140.8L780.9 149.7L776.5 151.5L776.3 155.9L776.9 153.5L782.1 152.8L782.8 158.2L781.4 159.0L772.1 155.7L774.1 150.3L772.3 153.7L767.9 154.9L762.3 152.0L761.6 148.5L756.4 149.9L756.3 147.5L758.9 146.5L752.9 142.2L755.8 135.7L758.2 134.5L762.9 136.2L766.9 133.9L764.3 132.7L764.1 128.4L761.4 126.7L756.2 127.6L758.4 123.2L765.7 120.4L766.9 118.1L763.1 116.5L762.9 112.7L758.4 114.2L754.2 108.7L765.1 106.5L769.0 111.9L769.1 106.9L775.3 101.0L773.0 106.8L775.0 107.9L773.8 111.1L777.1 109.6L777.5 107.8L775.0 106.7L776.2 104.3L781.8 115.8L789.0 116.2L790.1 111.6L787.9 106.1L789.7 102.7L786.6 105.1L782.3 105.2L775.1 96.6L766.4 105.3L764.5 104.8L767.8 91.9L761.3 93.4L762.7 89.3L779.3 83.9L781.9 86.2L776.3 92.6L777.6 97.7L780.5 100.8L784.5 101.9L796.7 99.0L800.9 99.8L803.9 102.8L804.8 107.0L796.4 116.2L796.1 121.3L799.3 127.9L807.9 131.1Z"],[1,"M315.6 278.3L316.5 273.9L311.7 262.3L323.2 265.1L322.0 267.4L323.5 279.0L319.6 283.3L315.6 278.3ZM310.6 326.1L325.9 332.3L332.6 332.3L335.8 335.8L340.2 336.3L347.1 341.2L351.5 337.5L354.9 341.6L353.2 344.1L356.2 348.8L354.4 355.4L348.6 359.9L343.9 356.0L341.7 358.3L334.7 354.7L328.1 355.4L327.9 349.8L321.9 342.0L320.0 334.4L309.9 330.4L308.4 326.4L310.6 326.1Z"],[1,"M432.7 275.7L439.3 276.4L434.5 272.1L430.5 271.6L433.3 262.4L437.3 264.3L437.9 268.4L448.7 259.9L454.2 259.7L457.1 255.4L461.6 254.7L464.1 248.0L470.1 248.9L473.9 246.6L471.7 253.6L475.6 257.3L477.3 261.9L476.1 270.0L472.4 271.7L473.4 279.0L486.7 291.0L487.4 294.8L482.4 295.1L479.0 299.0L473.7 299.3L463.6 291.7L458.7 293.3L458.2 295.5L454.1 297.5L450.2 296.2L447.0 297.4L445.4 292.0L442.0 294.6L437.7 290.6L433.1 282.2L432.7 275.7Z"],[1,"M448.5 629.3L445.9 632.8L448.2 642.0L452.0 645.0L458.6 646.6L461.4 655.0L471.2 658.1L477.3 662.4L473.8 672.8L471.3 668.1L466.4 669.5L470.8 672.9L467.9 682.2L474.5 686.6L473.0 692.3L467.0 692.6L465.8 690.3L458.6 690.6L455.8 694.6L457.6 701.3L448.3 702.1L448.7 703.9L450.2 703.2L450.6 707.0L454.2 704.7L459.0 710.9L455.9 714.7L455.6 718.9L448.0 721.8L447.6 728.1L445.0 730.2L446.2 735.2L440.4 749.8L440.9 751.3L447.6 752.5L448.9 750.5L448.0 746.7L453.5 744.5L459.3 746.2L460.9 753.4L457.8 756.1L458.9 764.4L457.7 773.4L453.0 781.7L444.3 787.3L436.9 789.8L432.2 786.3L429.8 787.1L426.0 798.0L426.5 804.8L418.7 809.7L417.3 816.4L410.7 818.0L401.3 816.0L400.2 825.2L403.4 827.2L400.9 836.8L394.5 839.4L390.4 839.2L387.4 834.1L382.4 831.5L372.6 830.5L368.2 831.7L367.6 834.4L363.5 838.0L364.1 835.8L359.5 833.3L349.1 837.5L348.4 842.8L345.3 845.0L350.4 846.3L353.1 856.7L350.5 856.0L350.1 868.8L354.3 881.3L356.7 879.4L357.4 886.4L361.8 888.6L359.4 892.7L362.5 895.7L360.9 903.2L357.1 905.0L358.2 912.6L354.1 917.3L358.0 923.2L357.0 924.7L354.7 923.3L354.1 924.4L359.5 934.1L354.2 932.3L349.8 935.1L341.1 934.7L338.3 938.1L339.5 943.7L336.7 945.2L335.4 943.7L330.0 951.6L326.3 950.8L328.0 940.0L330.3 937.4L332.9 938.9L334.4 934.0L327.9 934.4L325.7 931.0L321.2 930.8L316.3 927.8L312.1 914.5L304.0 916.3L305.6 927.0L300.2 929.7L290.7 920.0L284.6 920.8L279.0 906.8L279.3 902.5L281.2 899.4L287.6 896.9L291.7 890.3L286.1 890.2L277.9 869.8L279.6 864.2L277.7 858.6L266.8 845.4L261.1 844.0L247.9 848.1L238.6 853.5L229.8 854.9L227.0 848.6L219.0 841.4L226.3 836.6L228.6 831.1L232.5 830.9L235.1 832.9L236.1 828.4L232.7 824.1L235.6 818.0L243.2 813.6L246.2 815.8L248.5 812.5L248.4 808.3L256.8 807.0L255.5 800.5L249.8 790.5L247.4 787.7L242.0 785.5L247.1 776.8L245.1 774.9L245.9 766.0L251.0 762.0L257.4 765.0L262.7 755.9L258.5 745.3L261.2 737.5L263.7 736.0L264.7 730.1L260.6 724.1L276.5 708.3L278.5 708.4L280.2 711.3L284.7 711.5L291.4 704.0L295.2 703.1L298.2 693.7L304.0 686.0L302.2 674.1L316.2 675.3L320.9 672.4L319.9 668.5L325.9 660.9L323.2 646.0L312.3 650.4L308.4 644.4L319.7 630.4L332.4 627.7L337.1 629.0L345.6 626.2L346.8 623.0L343.5 621.5L342.6 611.8L353.8 607.4L360.1 610.9L360.7 616.0L363.1 618.3L368.1 619.1L373.7 616.2L375.0 611.3L382.3 606.5L386.0 601.3L388.5 594.3L386.3 592.0L394.9 588.8L397.2 585.2L401.6 584.4L404.0 588.7L408.3 586.8L411.9 589.2L415.5 588.4L422.0 598.1L420.5 600.1L417.1 598.0L417.8 601.6L415.2 601.2L414.5 605.9L412.7 606.8L417.0 614.6L416.7 625.5L410.8 626.4L409.2 629.1L409.9 632.3L406.3 631.4L406.9 632.8L421.3 640.0L425.6 644.0L430.1 640.1L431.7 636.2L428.2 637.4L424.4 632.3L432.5 627.8L433.0 624.9L436.7 626.7L439.5 630.9L441.0 629.3L439.7 624.9L443.7 623.2L444.1 625.7L448.5 629.3Z"],[1,"M448.5 642.2L445.9 633.5L446.6 631.0L458.0 621.2L460.8 623.2L462.4 621.4L469.0 621.3L473.0 613.8L477.4 615.0L483.4 611.6L490.8 603.3L491.9 596.2L497.6 595.4L506.0 601.0L516.6 598.2L519.3 600.2L520.2 597.4L517.7 593.7L519.7 590.6L524.6 587.7L535.3 588.4L549.8 594.5L550.4 597.4L547.1 597.6L546.4 599.3L552.5 615.4L552.7 623.3L555.4 624.8L585.0 627.8L593.0 632.8L601.8 646.7L598.9 651.3L591.2 653.9L589.8 655.9L598.9 665.0L598.6 671.1L600.4 675.4L607.7 676.4L610.8 674.5L624.4 674.2L627.1 676.2L632.0 688.1L644.4 686.6L651.7 690.5L658.8 698.3L665.9 697.0L671.9 698.8L674.7 697.2L679.7 701.3L687.0 687.7L683.7 683.5L685.6 675.7L692.2 674.9L708.2 679.2L713.5 691.9L720.8 696.2L725.7 705.8L722.1 709.6L711.5 708.0L703.1 717.6L697.6 717.5L693.6 720.8L686.1 723.2L689.4 727.9L685.4 731.4L684.7 734.8L687.5 735.3L688.7 741.6L693.2 742.4L691.2 746.1L686.3 750.4L679.4 750.5L676.6 754.3L675.4 761.0L668.7 761.4L665.5 766.3L659.3 764.1L653.0 772.2L655.1 776.4L653.9 781.2L647.6 787.7L642.6 789.7L638.5 786.0L621.5 790.8L616.2 789.6L611.6 792.2L607.6 789.4L606.4 784.4L600.6 782.0L600.4 775.0L602.3 773.1L601.0 770.5L592.7 769.7L589.6 774.0L582.6 777.4L586.1 795.9L583.7 809.6L578.7 808.0L577.1 810.2L571.9 805.5L571.1 804.1L573.3 800.9L568.6 795.0L562.1 798.0L556.7 795.4L555.7 797.7L551.0 791.6L546.0 792.4L543.8 790.5L534.9 791.9L531.7 796.5L528.0 796.6L527.3 802.4L540.5 810.8L541.0 814.6L529.8 814.5L527.9 821.1L521.8 818.3L517.1 818.3L514.7 811.3L514.4 801.8L510.3 796.4L504.8 797.3L499.6 789.9L494.6 790.1L494.4 786.0L488.1 779.7L487.4 775.7L476.9 771.3L474.0 765.8L466.8 765.7L466.0 763.1L457.8 770.5L457.8 756.1L460.9 753.4L458.9 745.9L452.8 744.5L448.0 746.7L448.9 750.5L447.6 752.5L440.6 750.8L440.8 745.9L446.2 735.2L445.0 730.2L447.6 728.1L448.0 721.8L455.6 718.9L455.9 714.7L459.0 710.9L454.2 704.7L450.6 707.0L448.5 701.6L457.6 701.3L455.8 694.6L458.6 690.6L465.8 690.3L467.0 692.6L473.0 692.3L474.5 686.6L467.9 682.2L470.8 672.9L466.4 669.5L471.3 668.1L473.8 672.8L477.3 662.4L471.2 658.1L461.4 655.0L458.6 646.6L452.0 645.0L448.5 642.2Z"],[1,"M526.2 588.7L521.7 582.4L520.8 575.7L513.0 564.4L512.6 553.9L518.6 547.5L518.1 543.0L515.9 540.9L516.4 537.8L519.1 535.5L513.6 532.4L511.5 527.4L516.7 526.8L520.6 521.2L550.9 518.6L551.5 514.7L549.5 512.1L559.4 505.5L559.9 500.8L557.2 499.3L556.5 496.6L562.9 490.6L562.2 487.3L560.8 488.5L560.4 485.6L555.8 481.4L557.7 478.3L554.2 472.8L560.6 470.5L561.5 467.5L555.3 462.5L548.0 453.0L549.3 447.7L554.2 447.0L548.7 436.5L548.8 432.3L551.6 427.8L549.7 426.8L546.8 428.1L537.6 412.5L534.1 410.6L529.7 400.1L529.8 392.2L547.8 388.2L552.5 384.4L554.9 379.5L574.5 381.6L578.5 385.1L593.7 380.1L599.7 374.4L602.8 373.7L603.4 363.9L607.6 363.6L610.4 357.4L614.7 356.2L615.8 358.3L614.4 360.7L620.2 362.3L621.6 366.9L628.3 364.9L632.8 370.5L637.1 371.3L635.3 375.7L641.8 379.9L650.3 382.8L661.5 381.2L663.0 385.2L669.3 384.1L673.2 386.9L675.4 394.1L671.7 399.2L673.1 403.6L671.3 406.3L675.3 413.7L675.1 416.5L673.2 421.7L669.0 422.7L668.1 431.8L665.5 436.3L669.3 436.9L667.8 439.7L668.8 442.3L672.5 441.7L674.3 437.9L678.8 442.3L682.7 441.9L682.0 447.1L678.2 453.7L679.3 456.6L676.9 463.2L677.4 469.2L674.7 477.1L675.1 480.8L679.1 485.0L674.4 494.7L680.4 504.9L691.3 516.5L691.7 519.4L697.9 524.1L702.5 522.4L711.7 530.0L716.4 530.9L722.2 526.0L735.3 533.4L740.3 534.0L743.8 538.9L752.4 539.8L763.2 547.7L769.8 546.7L772.8 548.7L774.5 545.9L780.3 546.6L772.8 558.9L775.4 572.8L764.1 586.5L758.6 583.2L755.6 584.8L747.7 580.5L746.5 578.1L743.6 578.5L735.7 585.5L728.9 583.9L723.7 590.1L711.9 591.3L702.5 590.3L700.4 595.5L692.9 596.5L687.0 599.3L680.6 597.7L676.7 603.3L676.5 612.8L673.1 616.8L676.4 635.5L672.5 638.5L671.3 642.5L674.8 652.7L673.8 661.9L677.0 662.8L676.7 667.3L680.8 674.6L685.6 675.7L683.7 683.5L687.1 687.2L679.7 701.3L674.7 697.2L671.9 698.8L665.9 697.0L658.8 698.3L651.7 690.5L644.4 686.6L632.0 688.1L627.1 676.2L624.4 674.2L610.8 674.5L607.7 676.4L600.0 675.2L598.9 665.0L589.8 655.9L591.2 653.9L598.9 651.3L601.8 646.7L593.0 632.8L585.0 627.8L555.4 624.8L552.7 623.3L552.5 615.4L546.4 599.3L547.1 597.6L550.4 597.4L549.4 593.9L535.3 588.4L526.2 588.7Z"],[1,"M798.6 413.9L801.5 417.0L801.9 422.5L808.8 429.8L816.7 433.4L815.0 442.0L818.8 441.4L827.6 447.5L823.8 455.1L823.2 460.9L817.9 465.6L815.8 458.8L805.8 455.8L801.5 457.0L798.8 454.2L795.5 455.9L795.8 460.1L790.8 459.5L787.7 456.2L784.1 457.4L782.5 455.1L778.4 457.0L774.5 455.1L768.9 458.6L762.7 456.4L764.7 451.7L764.2 446.2L768.3 441.6L766.6 437.9L767.2 425.9L773.7 427.3L773.8 421.0L777.8 419.7L780.4 415.7L781.8 415.8L782.7 420.1L788.1 420.8L792.6 416.6L795.3 417.6L798.6 413.9Z"]]},eu:{P:{lon:12,lat:51,x0:-.30806,x1:.23824,y0:-.36599,y1:.279,W:1e3,H:1181},s:[[0,"M260.0 533.8L255.4 536.9L252.4 535.7L255.1 531.3L261.4 526.8L261.9 531.4L260.0 533.8Z"],[0,"M275.2 621.1L262.3 625.8L256.5 624.0L251.3 617.1L244.6 616.3L248.0 614.1L242.9 610.3L238.7 609.4L232.1 611.5L228.4 608.0L227.1 602.0L251.5 593.0L256.2 586.9L254.8 584.5L256.6 574.7L244.9 575.7L255.1 566.9L264.8 563.8L272.1 564.2L277.7 568.0L277.3 563.5L279.4 562.9L281.3 567.3L284.5 567.8L281.7 565.9L280.0 560.2L284.0 553.9L282.6 549.9L286.0 546.8L288.0 540.2L282.3 540.6L277.5 525.2L281.3 519.2L285.7 515.8L290.2 515.2L281.0 513.4L272.5 517.0L269.3 516.4L267.7 513.8L262.3 515.4L257.6 511.4L254.7 515.9L252.0 509.7L252.3 505.6L254.4 506.0L265.0 491.6L262.8 484.5L265.7 477.6L269.9 478.3L266.3 473.8L267.8 470.6L258.6 477.3L259.8 471.7L265.0 467.5L256.7 472.5L248.7 491.3L246.7 492.9L244.8 491.2L252.9 478.7L250.9 477.9L255.9 464.7L265.8 450.3L256.2 455.4L252.8 453.6L252.1 449.2L249.5 447.6L257.4 445.1L255.6 443.0L261.8 438.0L263.3 434.0L260.6 428.5L261.2 425.7L265.5 424.2L263.8 419.8L267.8 413.7L275.2 415.6L272.5 408.7L275.1 403.7L280.6 404.3L281.3 397.0L284.6 394.5L287.3 397.8L291.4 396.8L291.9 398.8L315.2 400.0L310.4 409.2L295.0 417.7L293.5 420.8L296.2 422.6L289.8 429.0L302.9 427.7L325.0 432.5L328.7 440.0L308.8 466.4L295.0 470.0L302.6 470.5L306.1 473.9L305.3 475.8L291.8 480.3L284.9 476.6L287.4 479.8L296.7 483.9L305.1 483.2L312.2 488.7L318.8 500.8L321.1 529.5L330.1 537.6L338.7 551.6L336.0 554.3L339.7 568.3L333.2 563.1L325.9 562.2L332.6 564.4L341.2 577.4L341.9 583.2L334.7 590.3L338.7 594.1L344.8 589.9L358.1 593.3L364.6 599.8L365.5 605.6L360.5 619.7L356.5 623.2L352.8 623.4L353.1 627.5L342.3 629.6L345.0 631.3L344.3 635.1L334.6 637.0L336.7 636.7L339.4 640.3L343.2 641.8L353.6 643.2L352.4 648.9L344.8 652.1L342.5 655.7L338.9 654.9L328.7 658.4L318.9 655.5L307.0 655.1L295.3 648.7L296.5 651.4L292.4 653.0L282.1 651.8L282.9 655.1L281.3 655.6L273.4 654.2L262.9 648.2L254.4 649.2L246.3 660.3L244.0 660.2L237.1 653.3L225.8 654.1L216.3 660.1L214.0 660.2L210.5 656.6L206.4 657.3L206.3 654.7L213.4 652.6L224.3 645.7L232.2 639.6L234.8 633.5L239.5 633.0L242.8 628.4L263.4 632.3L280.5 618.3L275.2 621.1ZM257.7 561.6L260.3 562.8L259.4 563.9L253.1 566.8L250.7 562.0L251.3 558.0L256.2 558.2L257.7 561.6ZM355.5 346.1L357.1 350.2L358.9 349.7L351.5 366.7L353.3 358.1L350.5 356.9L348.4 353.0L353.2 352.3L352.9 347.8L351.1 346.6L355.1 343.6L355.5 346.1ZM317.9 387.6L321.4 389.9L321.3 392.4L314.9 390.4L314.7 387.9L313.1 388.5L314.6 383.6L318.5 385.5L317.9 387.6ZM257.1 491.4L253.4 489.5L253.4 484.9L255.4 482.4L257.8 484.4L257.1 491.4ZM252.5 460.7L242.9 459.9L247.6 454.6L245.1 451.9L246.1 450.2L249.4 449.9L254.0 456.2L252.5 460.7ZM243.1 472.0L242.5 479.6L237.4 481.3L239.1 476.2L234.9 477.6L236.3 474.3L243.1 472.0ZM244.9 476.3L243.8 473.4L247.2 471.6L247.3 469.3L251.6 467.9L244.9 476.3ZM262.2 396.3L258.6 401.2L254.1 403.2L256.4 404.3L255.6 405.9L244.1 411.9L243.1 409.5L247.7 407.1L245.1 403.7L246.7 402.6L246.3 398.1L247.9 397.0L252.1 399.4L252.3 395.8L262.7 391.8L262.2 396.3ZM255.9 423.1L254.4 429.1L261.6 433.0L255.3 438.2L255.2 433.0L250.4 431.7L249.4 427.3L245.9 425.2L245.1 422.4L253.7 417.2L255.4 418.2L255.9 423.1ZM239.9 413.0L241.3 415.2L239.0 417.7L234.1 414.0L239.9 413.0ZM234.2 430.3L232.1 429.2L233.9 421.3L236.2 422.3L234.2 430.3ZM226.6 528.8L218.5 527.7L219.4 524.5L215.0 515.2L207.0 522.1L202.0 520.4L198.2 516.9L195.2 508.1L203.3 505.7L201.5 501.7L208.5 501.4L213.8 494.2L217.1 493.0L218.8 494.9L222.6 491.4L231.4 491.8L237.3 494.1L241.4 508.4L237.1 513.2L242.5 513.8L243.3 519.4L242.6 521.1L240.1 516.9L239.0 522.2L240.7 523.0L239.0 525.9L234.8 526.0L229.8 530.9L226.6 528.8ZM301.1 656.5L296.8 659.0L291.0 655.4L296.6 653.0L301.1 656.5Z"],[0,"M1120.9 695.4L1107.5 700.9L1105.0 707.2L1099.4 710.6L1095.9 717.3L1090.6 717.5L1085.9 722.7L1076.9 726.9L1065.8 748.1L1068.8 741.2L1066.3 736.6L1064.4 743.1L1060.7 746.9L1062.7 753.1L1068.1 759.9L1067.0 760.4L1063.3 759.5L1059.2 754.5L1054.3 756.4L1051.4 754.1L1044.1 754.9L1038.6 753.1L1035.4 753.7L1035.1 757.9L1032.0 760.2L1026.1 757.9L1011.6 765.2L1000.7 762.3L996.2 762.9L994.8 761.9L999.0 759.4L998.8 757.3L988.2 756.0L1005.9 753.8L1009.2 748.1L1005.0 751.0L997.8 750.5L992.8 740.5L987.2 734.4L992.7 742.4L994.1 751.2L986.8 752.7L986.6 749.0L984.4 754.6L972.2 760.3L971.4 770.0L965.0 784.8L953.3 792.4L958.3 806.5L950.6 803.1L940.4 809.7L937.8 809.7L937.9 812.1L930.7 811.9L924.4 808.1L930.2 804.6L929.1 800.0L933.0 793.0L932.6 790.2L936.3 785.7L936.7 781.4L933.7 772.8L938.1 769.7L939.6 774.1L941.1 770.9L948.2 771.4L949.8 769.4L953.3 771.7L959.0 767.9L953.8 765.4L950.6 756.6L943.2 754.0L940.3 744.5L930.2 739.7L929.8 730.4L926.6 724.9L922.5 726.3L918.3 721.8L913.0 722.0L912.0 724.2L907.4 720.3L903.1 720.7L896.5 716.9L890.5 716.2L884.6 720.9L876.6 722.0L872.6 727.0L866.4 730.1L864.7 737.3L850.5 742.6L839.5 750.9L829.7 745.1L823.5 747.5L806.8 747.4L800.7 745.2L795.8 750.5L792.8 745.7L788.7 745.5L783.3 742.3L780.6 737.8L778.1 738.2L777.6 733.0L783.6 715.9L789.5 716.7L790.2 715.2L786.6 712.3L784.7 698.5L801.4 671.0L806.4 669.1L808.2 664.9L804.6 657.2L806.5 654.0L795.7 641.6L793.8 631.6L800.4 631.7L806.4 621.8L833.7 615.0L860.9 615.2L864.9 619.4L872.7 618.5L873.5 621.4L875.8 617.2L879.0 617.6L882.0 615.3L890.5 615.5L893.8 618.3L899.5 610.6L906.1 617.1L921.0 610.3L925.5 614.1L930.1 615.0L931.0 611.7L927.2 604.7L927.4 601.6L932.0 588.5L942.7 583.6L953.5 582.5L955.9 579.6L957.1 572.9L964.5 572.5L970.1 567.9L980.9 564.5L985.2 566.3L991.4 573.5L998.6 577.9L998.9 580.0L994.4 582.7L1000.6 592.2L1000.2 595.2L1010.5 594.7L1016.8 591.6L1020.0 595.4L1023.1 594.9L1028.7 603.8L1030.0 609.7L1035.1 613.8L1037.0 614.0L1040.2 609.8L1044.8 609.2L1049.7 611.8L1053.4 610.5L1056.5 611.9L1058.3 608.5L1069.6 600.3L1078.2 607.5L1086.9 610.8L1089.4 605.3L1104.5 607.4L1109.0 604.5L1112.8 607.0L1116.0 606.2L1123.8 608.5L1129.5 606.0L1133.9 615.6L1131.9 622.9L1128.6 626.2L1131.0 628.5L1136.9 629.3L1133.0 631.4L1132.6 639.1L1136.9 639.1L1139.9 646.2L1142.4 646.4L1143.3 659.3L1141.5 661.6L1126.3 667.0L1123.2 674.8L1118.4 678.5L1118.2 688.5L1120.3 689.3L1120.9 695.4ZM1000.7 764.3L990.8 765.2L988.7 761.9L992.2 764.3L1000.7 764.3Z"],[0,"M904.5 985.3L897.2 986.7L902.7 982.4L904.5 985.3ZM1252.0 836.5L1259.9 836.1L1261.4 833.3L1273.8 829.9L1275.3 824.4L1279.4 823.1L1291.0 827.7L1292.8 830.0L1298.3 829.1L1300.0 833.9L1300.0 839.3L1300.0 847.9L1300.0 855.9L1300.0 857.6L1300.0 857.9L1300.0 853.9L1300.0 854.1L1300.0 860.0L1300.0 858.9L1300.0 863.3L1300.0 871.3L1300.0 876.3L1300.0 881.7L1300.0 888.1L1300.0 889.9L1300.0 903.1L1300.0 903.1L1300.0 918.3L1300.0 919.5L1300.0 928.6L1300.0 931.1L1300.0 935.3L1300.0 936.0L1300.0 945.3L1300.0 944.0L1300.0 938.1L1300.0 937.4L1300.0 944.2L1300.0 945.9L1300.0 948.8L1300.0 949.0L1300.0 961.1L1300.0 956.9L1300.0 961.1L1300.0 969.9L1281.7 977.4L1268.1 992.0L1253.7 1002.4L1239.4 1007.3L1230.1 1005.0L1223.6 1006.0L1207.8 1020.3L1198.7 1023.1L1194.7 1020.9L1187.4 1021.8L1187.6 1033.4L1192.0 1039.4L1186.1 1043.5L1186.9 1048.8L1183.9 1052.0L1183.6 1055.6L1176.4 1055.2L1177.3 1052.1L1171.0 1043.7L1177.3 1030.0L1175.8 1025.5L1171.7 1023.4L1163.8 1032.2L1161.9 1037.0L1158.5 1038.8L1139.6 1036.6L1131.4 1046.2L1125.3 1058.3L1119.8 1063.6L1098.5 1074.5L1086.9 1072.8L1075.5 1064.3L1054.0 1060.5L1038.9 1062.8L1037.9 1082.6L1032.3 1082.7L1019.6 1090.7L1006.8 1088.1L999.8 1077.7L997.9 1077.4L994.4 1079.5L980.6 1078.0L976.8 1084.2L974.5 1085.1L975.5 1081.1L962.1 1086.0L959.9 1084.5L973.0 1079.0L977.8 1071.6L955.4 1076.5L953.5 1078.3L953.6 1073.4L959.3 1071.1L958.4 1068.5L950.1 1065.6L944.9 1057.9L948.4 1055.1L947.1 1047.1L938.0 1046.4L932.3 1042.9L930.1 1044.9L922.2 1042.3L923.0 1039.1L924.8 1038.8L922.5 1031.0L924.0 1030.1L928.0 1032.1L931.4 1038.6L932.2 1035.8L935.8 1036.5L942.3 1032.7L936.3 1032.9L931.5 1026.5L936.7 1019.7L931.4 1018.3L931.5 1013.3L926.3 1008.6L930.1 999.5L911.5 1005.7L910.4 989.0L913.4 987.3L921.5 973.5L934.2 969.2L939.6 972.5L945.5 971.0L948.1 968.7L944.7 966.2L947.9 964.5L950.8 964.6L950.9 968.5L975.6 962.4L976.5 961.1L969.5 959.1L972.9 955.1L993.1 946.2L981.3 947.3L974.6 944.7L972.5 942.9L973.5 935.7L992.0 933.6L1001.7 929.7L1013.3 930.5L1023.5 927.1L1026.6 919.3L1043.1 901.3L1063.2 886.5L1096.9 877.9L1101.7 872.8L1105.4 872.9L1105.8 877.3L1111.3 881.0L1118.0 882.0L1125.5 876.9L1128.7 876.9L1134.0 883.8L1140.6 886.7L1148.1 881.1L1156.4 884.4L1188.7 881.7L1210.3 867.4L1220.2 867.8L1230.6 864.5L1245.5 848.1L1252.0 836.5ZM942.3 918.1L942.3 921.8L949.1 930.2L971.3 935.9L970.4 943.3L966.5 945.3L951.5 945.2L946.2 949.2L936.3 951.9L932.2 962.0L921.7 970.3L910.4 986.2L910.4 978.4L921.5 966.2L905.2 969.8L903.0 966.5L908.7 958.0L907.1 949.1L913.1 942.6L911.0 936.5L904.2 934.1L904.1 932.3L908.1 929.8L909.7 924.9L923.6 918.0L931.4 922.0L942.3 918.1Z"],[0,"M550.5 1236.9L549.0 1253.9L551.2 1257.6L550.4 1261.1L531.7 1271.4L525.7 1276.1L521.9 1282.1L516.3 1283.6L511.8 1290.5L515.4 1307.0L514.2 1311.9L504.9 1324.2L494.3 1328.8L482.8 1270.4L463.9 1254.7L458.6 1238.3L448.6 1231.0L443.2 1212.9L444.0 1205.1L450.5 1200.0L453.1 1195.2L460.9 1190.7L464.4 1185.5L468.9 1170.8L465.8 1151.7L469.2 1133.9L465.8 1129.0L476.4 1119.5L475.8 1116.2L482.3 1114.5L490.7 1108.6L504.8 1104.4L508.6 1105.5L507.1 1108.6L508.2 1111.0L509.5 1107.3L517.7 1109.0L517.4 1114.5L521.0 1119.9L519.9 1122.6L522.9 1124.2L527.1 1119.6L539.6 1113.7L541.4 1120.0L532.8 1131.9L525.6 1137.2L524.3 1141.9L527.1 1151.0L537.8 1159.2L538.7 1168.7L540.7 1171.7L529.2 1189.3L513.7 1201.6L511.7 1208.6L518.4 1219.2L522.3 1221.3L529.3 1220.6L529.5 1226.1L534.2 1225.6L535.9 1222.7L539.2 1224.7L541.0 1230.9L543.8 1232.8L542.3 1234.7L550.5 1236.9Z"],[0,"M510.5 780.1L512.6 782.0L509.2 794.8L516.9 796.8L517.6 799.0L523.1 801.9L527.9 797.8L530.1 800.6L529.4 811.7L521.9 810.0L520.7 813.6L522.5 821.5L520.6 821.5L518.4 817.5L509.3 819.0L507.3 813.3L504.6 812.8L503.2 819.4L497.4 827.8L498.2 832.3L496.0 833.7L492.3 828.2L493.3 825.7L489.5 824.4L485.6 819.9L485.1 813.5L477.6 818.7L478.1 822.3L470.3 829.5L464.8 827.4L454.0 829.1L448.2 820.3L448.5 812.3L441.3 811.3L436.8 814.1L437.4 816.8L435.6 818.5L430.5 819.4L433.6 815.6L433.2 810.8L435.8 805.1L441.6 801.0L443.0 794.9L447.8 792.7L454.5 785.5L455.7 783.3L453.7 781.4L457.1 778.5L461.6 780.9L469.5 776.0L487.5 776.9L490.0 775.2L486.6 773.9L490.3 771.3L496.8 775.4L503.3 775.2L510.5 780.1Z"],[0,"M684.2 445.8L680.2 450.3L680.5 457.4L682.8 459.9L676.1 468.1L674.3 474.2L671.1 476.3L673.0 470.9L669.4 465.2L669.1 456.1L675.1 446.8L679.6 446.3L681.0 443.5L684.2 445.8ZM644.2 498.5L642.6 500.1L641.9 498.0L641.6 489.7L650.6 464.3L652.2 465.0L644.2 498.5ZM553.8 413.4L555.1 417.4L558.0 416.9L560.6 405.3L558.7 395.7L562.8 387.1L566.6 385.5L571.7 379.3L573.2 368.3L568.5 350.8L574.9 348.9L577.4 339.6L566.3 327.9L568.4 310.0L565.6 300.2L565.5 289.8L567.1 287.2L563.9 278.0L566.9 271.6L566.4 268.3L575.1 255.4L580.8 253.0L591.5 254.7L593.9 249.5L592.7 240.4L586.7 236.8L597.3 213.6L598.7 198.0L597.1 187.4L603.5 185.9L609.0 181.3L607.9 175.5L619.2 156.9L619.4 153.8L615.0 145.5L620.1 139.0L622.0 130.1L628.0 123.1L635.5 126.9L637.9 119.2L636.7 108.9L638.3 107.9L658.6 112.1L661.3 107.9L657.9 106.3L661.0 96.2L657.6 91.1L663.4 89.9L681.7 103.9L692.6 107.1L704.2 118.5L703.0 121.2L704.9 134.2L708.5 134.8L709.1 144.2L715.3 153.4L713.6 165.5L714.9 171.4L723.4 184.4L717.3 184.7L710.1 188.9L704.8 185.3L702.5 188.2L700.3 186.3L699.8 194.9L697.5 194.8L698.6 196.5L695.7 197.6L695.7 201.0L691.6 202.1L692.9 206.6L690.0 205.2L693.1 211.0L688.6 221.7L695.4 231.9L689.8 241.8L687.6 252.0L676.7 261.5L674.5 266.5L671.2 265.4L671.4 268.1L669.2 266.6L665.5 274.7L662.3 274.3L663.1 275.9L659.5 277.1L658.8 280.9L655.8 283.3L658.6 283.3L658.3 286.3L654.4 290.0L650.2 287.3L650.8 294.5L653.0 296.2L650.3 299.5L646.5 301.5L644.0 299.8L644.7 305.3L648.0 308.3L645.1 320.2L647.0 325.9L642.8 324.9L642.2 329.7L646.2 357.4L651.7 359.3L653.1 362.1L657.5 360.0L675.0 379.2L676.2 385.0L661.1 399.1L664.0 400.2L669.8 396.7L671.9 399.2L668.7 400.6L667.1 406.6L646.7 422.7L634.1 424.1L643.7 425.1L646.2 427.9L641.8 430.1L644.3 436.9L643.6 446.5L642.0 446.7L641.5 450.0L643.8 459.8L641.3 467.5L642.6 473.7L634.9 501.2L632.1 504.5L628.4 502.7L613.4 504.1L613.1 508.3L609.6 507.9L603.7 515.0L606.3 524.6L603.4 528.9L596.7 528.1L587.9 530.9L580.0 528.9L581.4 518.2L572.3 501.0L578.1 501.8L575.5 496.1L579.1 495.7L579.5 490.4L576.5 489.0L571.3 481.3L564.8 464.1L563.2 464.8L561.8 456.7L559.4 455.4L558.9 447.3L556.2 446.4L554.6 442.6L554.3 435.6L551.3 434.6L549.8 414.8L550.7 412.0L553.8 413.4Z"],[0,"M346.0 1014.9L352.1 1016.0L353.5 1018.7L347.1 1028.0L342.6 1030.2L336.2 1026.7L334.3 1021.5L329.1 1022.9L326.3 1019.5L340.6 1010.5L347.9 1009.7L346.0 1014.9ZM374.3 1016.3L364.2 1011.6L364.2 1008.2L373.2 1010.1L374.3 1016.3ZM301.0 1037.1L299.9 1039.0L296.2 1037.7L296.6 1034.8L299.3 1031.7L304.8 1031.2L305.9 1034.0L301.0 1037.1ZM245.1 883.2L246.4 886.7L252.9 890.0L250.4 895.1L251.4 896.4L254.7 894.9L257.2 897.9L266.3 902.1L269.6 907.2L276.4 907.5L281.7 912.8L297.4 915.2L299.6 910.5L314.1 917.6L315.3 926.0L321.6 924.7L327.6 930.2L332.9 928.9L343.1 932.7L349.2 929.8L356.6 931.4L358.4 936.2L354.9 936.9L354.2 939.8L355.8 947.0L349.4 951.9L331.8 959.4L325.7 964.4L299.8 968.0L291.1 974.5L294.9 978.3L287.4 980.6L260.1 1011.6L260.9 1026.5L269.6 1037.7L249.7 1048.7L239.8 1064.7L241.5 1069.5L240.0 1070.4L225.9 1069.1L217.2 1073.2L207.5 1085.7L200.2 1090.8L193.9 1086.8L184.8 1088.9L175.9 1085.7L168.5 1085.9L158.8 1082.3L145.0 1080.6L136.0 1085.5L129.4 1084.2L123.0 1085.3L116.4 1093.2L114.4 1092.3L113.4 1094.6L109.0 1095.1L99.6 1087.6L96.5 1079.0L96.5 1073.5L93.9 1071.5L93.8 1068.5L99.9 1063.9L94.9 1065.4L85.2 1051.1L86.3 1048.6L83.0 1050.4L72.2 1048.3L72.4 1037.0L75.2 1031.0L83.5 1024.0L87.7 1023.8L90.3 1019.8L86.7 1019.1L82.9 1009.0L86.2 1001.4L93.3 996.9L95.5 992.5L91.9 989.0L90.3 977.7L87.0 970.4L97.1 972.3L101.3 969.6L104.8 963.1L102.6 957.7L109.1 953.6L111.7 939.9L111.2 932.2L131.6 919.1L130.1 916.1L124.9 913.8L125.1 904.9L113.3 900.6L111.2 902.9L106.3 903.7L94.8 898.9L88.9 899.7L87.9 896.7L91.0 893.5L88.9 888.9L73.8 891.7L74.5 885.9L80.3 882.0L77.5 880.8L80.5 877.5L79.1 875.1L80.5 869.8L75.1 869.9L79.2 864.2L76.8 863.0L73.8 856.7L76.7 851.0L84.8 848.0L89.3 849.8L96.9 849.3L99.6 848.6L100.5 844.2L114.4 841.9L127.0 852.2L154.9 856.2L183.1 870.3L204.6 871.5L216.3 878.8L220.7 877.0L232.2 883.3L245.1 883.2Z"],[0,"M783.6 715.9L777.6 733.0L777.7 738.7L769.7 741.2L763.2 735.4L743.1 738.7L740.7 746.4L733.1 752.1L725.9 750.3L722.9 754.3L708.9 759.2L708.1 766.1L687.5 768.3L684.7 767.3L677.5 762.0L672.5 760.8L667.1 750.0L671.8 735.2L682.1 734.4L690.5 727.5L692.2 720.3L700.6 712.1L707.6 711.2L708.6 714.4L712.3 713.9L717.7 707.0L722.2 712.7L725.3 713.5L726.5 719.1L731.8 718.9L733.5 714.4L737.4 711.7L749.7 712.5L752.1 708.9L757.6 707.9L769.1 709.2L772.3 713.0L783.6 715.9Z"],[0,"M663.2 810.7L658.9 809.8L657.1 815.1L653.6 815.4L644.3 821.3L645.2 832.1L637.0 836.6L638.8 838.8L637.4 841.4L638.8 845.0L626.5 845.1L621.3 839.6L617.0 845.3L608.6 844.7L606.1 847.4L599.3 844.7L605.8 841.4L599.2 835.3L599.5 829.9L597.0 829.7L600.0 823.6L594.4 821.0L601.3 812.6L620.1 815.9L627.4 809.1L639.4 807.8L646.4 804.9L650.7 805.7L650.9 801.7L653.3 799.6L657.5 799.6L663.2 810.7Z"],[0,"M775.7 853.9L788.7 857.4L793.3 860.8L801.7 854.3L807.2 856.8L802.8 861.2L803.9 864.6L808.4 868.5L806.7 874.0L802.9 876.7L802.7 884.0L808.3 893.8L819.2 900.8L814.2 911.3L808.8 913.4L809.0 920.3L811.8 924.6L809.9 929.8L805.5 929.5L790.0 935.1L788.7 932.6L792.9 921.1L784.1 919.6L784.1 917.0L769.9 907.8L768.6 905.1L764.7 907.6L765.3 912.8L762.1 915.7L762.3 918.8L759.5 920.0L757.3 916.8L741.4 910.9L730.8 901.9L731.8 898.6L736.4 898.9L737.2 896.2L730.5 886.6L737.4 885.2L738.0 883.3L726.8 875.2L726.5 870.3L730.4 857.9L727.6 856.4L722.5 858.3L724.3 854.8L723.0 849.7L724.5 847.7L728.3 848.2L730.4 846.6L721.0 841.5L722.0 837.7L718.5 835.3L716.0 827.9L717.2 824.8L721.0 821.7L725.3 821.7L732.2 815.7L745.4 815.7L757.8 826.8L759.2 826.2L760.6 835.1L777.4 843.3L774.8 848.1L779.3 851.1L775.7 853.9Z"],[0,"M1300.0 -84.9L1300.0 -77.3L1300.0 -74.4L1300.0 -67.7L1300.0 -65.2L1300.0 -60.5L1300.0 -58.1L1300.0 -57.3L1300.0 -54.4L1300.0 -42.6L1300.0 -37.7L1300.0 -32.7L1300.0 -19.9L1300.0 -20.6L1300.0 -17.6L1300.0 -17.8L1300.0 -15.8L1300.0 -20.1L1300.0 -20.6L1300.0 -6.5L1300.0 8.5L1300.0 7.4L1300.0 4.5L1300.0 8.6L1300.0 12.9L1300.0 9.3L1300.0 15.3L1300.0 18.8L1300.0 22.9L1300.0 27.4L1300.0 35.2L1300.0 52.5L1300.0 49.5L1300.0 54.6L1300.0 49.2L1300.0 51.9L1300.0 51.6L1300.0 53.7L1300.0 60.7L1300.0 65.9L1300.0 69.9L1300.0 75.6L1300.0 76.6L1300.0 70.5L1300.0 59.6L1300.0 64.8L1300.0 63.0L1300.0 59.7L1300.0 50.8L1300.0 74.5L1300.0 78.8L1300.0 86.2L1300.0 93.4L1300.0 102.8L1300.0 107.8L1300.0 107.9L1300.0 112.1L1300.0 122.5L1300.0 118.2L1300.0 107.9L1300.0 105.0L1300.0 105.8L1300.0 113.8L1300.0 115.0L1300.0 118.5L1300.0 122.1L1300.0 125.3L1300.0 120.4L1300.0 125.6L1300.0 136.0L1300.0 138.2L1300.0 128.2L1300.0 118.3L1300.0 122.2L1300.0 129.0L1300.0 133.7L1300.0 139.8L1300.0 150.0L1300.0 155.2L1300.0 160.1L1300.0 184.0L1300.0 203.0L1300.0 208.7L1300.0 214.9L1300.0 215.5L1300.0 220.1L1300.0 221.7L1300.0 233.0L1300.0 263.8L1300.0 268.4L1300.0 272.8L1300.0 278.6L1300.0 283.5L1300.0 282.1L1300.0 278.6L1300.0 279.4L1300.0 285.1L1300.0 289.5L1300.0 285.4L1300.0 284.1L1300.0 285.8L1300.0 288.8L1300.0 299.4L1300.0 310.4L1300.0 316.4L1300.0 325.2L1300.0 328.9L1300.0 338.7L1300.0 338.5L1300.0 340.8L1300.0 334.9L1300.0 335.5L1300.0 337.6L1300.0 349.6L1300.0 359.6L1300.0 366.6L1300.0 366.7L1300.0 376.8L1300.0 382.8L1300.0 380.3L1300.0 385.4L1300.0 381.9L1300.0 387.4L1300.0 394.1L1300.0 397.6L1300.0 397.9L1300.0 404.7L1300.0 405.2L1300.0 414.0L1300.0 418.6L1300.0 426.4L1300.0 427.8L1300.0 426.5L1300.0 429.3L1300.0 436.0L1300.0 440.5L1300.0 431.3L1300.0 427.8L1300.0 436.0L1300.0 433.4L1300.0 446.0L1300.0 449.0L1297.5 446.0L1290.0 447.4L1288.0 465.4L1283.4 474.1L1278.6 478.7L1279.3 487.0L1274.3 499.2L1270.9 500.7L1284.0 515.7L1283.8 519.0L1279.6 525.1L1277.4 525.2L1258.4 516.4L1254.5 517.6L1253.3 523.0L1255.9 531.6L1253.5 538.4L1253.9 543.8L1257.1 554.3L1264.4 558.4L1263.4 571.5L1265.0 579.2L1268.3 583.4L1278.3 584.7L1283.0 592.7L1289.6 596.7L1292.3 593.0L1300.0 588.9L1300.0 607.6L1300.0 610.4L1300.0 612.4L1300.0 616.9L1300.0 618.5L1300.0 630.4L1300.0 635.4L1300.0 636.9L1300.0 646.1L1300.0 652.3L1300.0 656.0L1300.0 655.0L1300.0 659.9L1300.0 684.1L1300.0 683.2L1300.0 695.4L1300.0 699.1L1300.0 698.5L1300.0 702.6L1300.0 717.0L1300.0 705.4L1300.0 717.8L1300.0 732.2L1300.0 753.7L1300.0 754.8L1300.0 763.9L1300.0 771.8L1300.0 781.2L1300.0 785.1L1300.0 780.2L1300.0 775.7L1300.0 778.0L1300.0 776.2L1300.0 777.5L1300.0 775.8L1300.0 766.4L1300.0 769.2L1300.0 766.8L1300.0 767.2L1300.0 772.4L1300.0 770.2L1300.0 771.1L1289.5 783.0L1287.1 782.5L1286.4 778.2L1268.8 777.6L1265.5 775.5L1259.7 775.3L1255.7 777.6L1251.8 776.9L1234.1 784.6L1210.6 783.4L1199.6 786.6L1197.6 792.6L1161.3 776.6L1148.5 776.9L1138.6 771.0L1131.1 773.8L1122.1 767.5L1108.8 766.9L1107.6 765.3L1113.3 759.8L1107.9 758.9L1109.0 757.2L1119.2 758.3L1127.3 751.8L1124.6 746.4L1126.7 730.7L1127.9 728.6L1130.5 731.6L1130.9 725.9L1137.3 723.7L1125.6 717.6L1122.1 718.5L1116.6 712.6L1120.9 711.6L1125.4 707.1L1131.3 706.2L1128.4 702.2L1142.7 688.7L1138.7 682.5L1135.2 683.7L1134.4 687.4L1129.5 690.4L1127.1 691.1L1130.1 686.1L1126.6 688.2L1120.9 695.4L1120.3 689.3L1118.2 688.5L1117.3 680.7L1123.2 674.8L1124.9 668.2L1142.9 660.9L1143.3 659.3L1142.4 646.4L1139.9 646.2L1136.9 639.1L1132.6 639.1L1133.0 631.4L1136.9 629.3L1131.0 628.5L1128.6 626.2L1131.9 622.9L1133.9 615.6L1129.5 606.0L1123.8 608.5L1116.0 606.2L1112.8 607.0L1109.0 604.5L1104.5 607.4L1089.4 605.3L1086.9 610.8L1078.2 607.5L1069.6 600.3L1058.3 608.5L1056.5 611.9L1053.4 610.5L1049.7 611.8L1044.8 609.2L1040.2 609.8L1037.0 614.0L1035.1 613.8L1030.0 609.7L1028.7 603.8L1023.1 594.9L1020.0 595.4L1016.8 591.6L1010.5 594.7L1000.2 595.2L1000.6 592.2L994.4 582.7L998.9 580.0L998.6 577.9L991.4 573.5L985.2 566.3L980.9 564.5L970.1 567.9L964.5 572.5L957.1 572.9L955.9 579.6L953.5 582.5L946.3 582.8L941.0 577.2L937.0 563.4L929.1 557.0L930.5 550.7L935.1 549.2L939.2 551.2L944.7 550.2L952.8 539.6L951.4 536.3L946.6 534.4L944.9 530.0L939.6 528.6L931.3 530.0L930.7 522.8L921.7 519.8L913.3 512.2L913.5 507.7L905.9 504.5L906.8 495.4L902.0 489.1L900.5 478.9L887.2 474.2L882.1 475.5L875.4 482.5L872.4 479.9L872.2 475.8L869.8 474.5L865.0 473.9L861.5 477.4L856.4 473.6L851.8 475.9L848.8 473.7L847.4 466.0L839.3 453.5L835.0 453.7L835.0 439.0L825.2 432.8L826.5 424.3L829.9 421.2L822.9 411.3L817.7 393.9L821.5 376.9L824.8 373.0L821.8 370.1L820.3 360.7L825.3 362.4L826.9 356.9L833.8 355.9L835.5 349.9L851.7 349.9L851.7 347.2L842.8 341.6L832.8 344.2L824.8 340.1L821.2 335.6L823.6 336.6L823.0 332.8L820.4 331.2L816.2 335.7L810.6 338.1L831.0 300.0L844.4 265.4L845.5 251.6L837.6 243.1L816.5 231.4L821.0 220.8L819.5 215.3L811.0 209.5L808.6 199.5L804.4 199.3L800.6 194.9L802.0 188.7L798.3 186.3L798.2 175.7L796.4 174.4L800.4 169.9L794.7 159.4L777.4 137.6L781.6 110.9L770.6 100.9L761.9 98.9L756.9 90.3L757.4 78.7L752.8 77.7L759.5 71.3L760.3 63.0L766.1 58.3L765.9 50.4L771.5 52.2L774.1 51.3L771.9 43.9L780.0 44.4L781.4 40.1L783.6 39.6L782.0 35.3L795.3 38.9L795.6 42.8L786.9 43.1L786.4 44.6L791.1 48.3L797.9 46.5L798.7 49.6L803.2 46.2L804.8 54.9L803.6 58.1L806.2 55.2L806.9 48.9L822.2 46.8L824.5 44.1L831.6 44.4L857.9 51.5L869.8 58.3L874.6 57.4L886.0 61.4L889.0 60.6L887.6 58.0L898.2 64.5L906.3 65.0L914.5 77.1L917.9 77.6L921.5 89.5L919.1 103.9L916.3 110.3L909.0 119.3L902.2 124.3L892.9 127.1L879.7 126.1L860.6 128.9L849.8 125.4L846.4 128.6L844.9 125.7L827.2 125.0L821.8 120.8L822.1 118.5L809.0 120.0L817.8 122.6L818.3 125.4L825.1 129.8L829.3 129.8L831.3 134.2L837.6 135.2L835.2 139.7L845.5 139.9L855.6 145.7L858.7 150.9L858.2 163.6L867.7 174.2L872.2 180.5L873.3 186.8L876.8 189.6L880.9 190.8L887.9 189.3L899.1 196.6L915.5 196.9L920.7 190.2L920.1 185.6L915.9 179.3L912.2 178.1L904.9 180.5L893.6 173.0L890.3 167.8L892.9 165.2L891.8 159.3L894.8 157.4L900.7 158.1L909.6 162.5L914.9 161.1L933.1 163.6L935.4 162.4L936.5 155.1L941.2 152.8L925.5 139.6L922.4 132.2L926.5 125.1L927.9 117.1L934.8 108.3L937.5 92.9L943.4 93.6L950.7 90.3L958.0 92.6L958.7 96.9L961.9 94.6L966.9 96.9L963.3 90.5L960.9 75.9L952.0 64.9L944.0 63.4L937.2 40.1L932.9 32.9L917.3 25.7L926.6 25.4L936.7 19.1L946.6 17.4L963.2 27.0L965.3 30.3L954.7 39.5L953.6 52.7L964.4 55.3L972.7 61.6L980.8 60.5L990.4 48.5L982.2 30.5L990.3 21.9L985.7 16.6L990.2 14.8L997.3 -6.8L1005.6 -21.0L1009.9 -20.8L1010.5 -17.9L1013.0 -18.7L1013.5 -24.3L1009.8 -26.0L1007.5 -25.0L1013.3 -44.6L1019.7 -49.1L1015.1 -42.3L1017.9 -41.9L1020.2 -35.0L1025.8 -31.1L1022.1 -24.7L1022.9 -22.2L1030.3 -26.0L1033.7 -31.2L1038.2 -30.0L1039.2 -31.5L1036.2 -36.3L1036.8 -44.6L1040.7 -51.1L1052.4 -56.4L1054.2 -72.1L1056.0 -71.2L1055.2 -74.1L1059.2 -81.4L1067.8 -77.2L1068.3 -72.4L1072.0 -68.1L1079.5 -70.6L1078.5 -75.0L1072.9 -80.4L1077.4 -85.4L1075.2 -94.8L1070.9 -98.0L1070.2 -95.7L1055.2 -103.5L1055.2 -114.9L1078.2 -129.2L1087.8 -132.4L1098.5 -133.5L1100.1 -131.5L1100.6 -133.1L1118.9 -137.2L1125.1 -140.5L1139.5 -138.9L1149.3 -140.2L1146.2 -149.4L1138.4 -160.1L1136.7 -156.2L1133.8 -155.4L1123.9 -157.5L1116.9 -161.7L1111.5 -160.7L1104.8 -158.5L1107.2 -154.2L1095.7 -164.3L1096.9 -165.2L1095.5 -168.8L1079.7 -182.5L1076.3 -183.5L1073.8 -179.7L1068.5 -186.0L1066.7 -184.8L1063.4 -191.2L1064.1 -198.5L1061.7 -209.6L1034.8 -243.4L1035.9 -246.0L1038.6 -244.5L1047.5 -257.7L1055.9 -262.3L1060.5 -263.2L1069.8 -256.3L1085.0 -240.4L1089.2 -232.6L1101.6 -232.4L1107.5 -229.9L1121.3 -220.2L1124.9 -214.8L1157.7 -192.2L1164.2 -189.5L1178.0 -191.6L1180.8 -190.2L1186.1 -180.3L1196.8 -171.5L1198.4 -163.5L1208.7 -144.9L1209.2 -141.8L1206.4 -139.4L1215.0 -135.4L1213.5 -133.6L1213.3 -124.2L1208.5 -122.6L1207.1 -128.5L1205.6 -123.4L1198.4 -122.9L1193.2 -113.6L1200.0 -110.9L1210.7 -114.6L1214.9 -116.8L1222.2 -127.0L1230.3 -131.8L1230.1 -135.9L1224.7 -141.5L1224.6 -155.4L1222.7 -163.5L1213.2 -174.3L1208.0 -187.7L1199.4 -193.2L1187.6 -196.5L1179.6 -204.4L1179.9 -211.5L1184.5 -226.0L1203.4 -224.2L1222.7 -211.3L1232.1 -213.5L1238.3 -225.4L1225.9 -214.9L1213.8 -223.4L1213.8 -227.9L1193.4 -235.8L1174.6 -226.3L1171.1 -221.1L1171.6 -212.9L1164.2 -205.0L1157.0 -210.7L1144.5 -215.2L1127.5 -236.3L1105.5 -241.7L1096.4 -242.0L1088.5 -254.1L1087.0 -270.0L1075.9 -277.7L1067.1 -280.2L1067.8 -283.7L1077.7 -282.4L1086.5 -278.5L1093.7 -268.9L1097.7 -266.1L1103.5 -265.3L1111.5 -258.4L1119.0 -262.6L1122.8 -267.6L1125.8 -267.9L1124.7 -269.4L1128.0 -274.2L1138.5 -276.5L1141.4 -281.9L1140.1 -284.3L1138.0 -279.8L1128.2 -281.1L1125.1 -279.5L1123.3 -275.7L1111.2 -271.1L1098.9 -274.1L1099.5 -283.0L1109.6 -287.0L1108.3 -292.7L1103.3 -293.2L1101.4 -288.7L1097.8 -290.5L1095.9 -299.6L1101.1 -300.0L1115.5 -300.0L1119.5 -300.0L1130.5 -300.0L1133.5 -300.0L1138.3 -300.0L1144.6 -300.0L1146.9 -300.0L1160.6 -300.0L1166.2 -300.0L1172.5 -300.0L1159.2 -300.0L1158.4 -300.0L1160.8 -300.0L1170.4 -300.0L1179.9 -300.0L1184.0 -300.0L1185.4 -300.0L1179.8 -300.0L1179.5 -300.0L1174.4 -300.0L1155.1 -300.0L1139.0 -300.0L1131.9 -300.0L1128.2 -300.0L1115.7 -300.0L1107.9 -300.0L1103.9 -300.0L1096.5 -300.0L1090.1 -300.0L1080.0 -300.0L1070.5 -300.0L1072.5 -300.0L1078.4 -300.0L1079.3 -300.0L1082.1 -300.0L1080.3 -300.0L1082.0 -300.0L1084.4 -300.0L1092.8 -300.0L1096.3 -300.0L1105.9 -300.0L1096.2 -300.0L1092.7 -300.0L1090.5 -300.0L1091.2 -300.0L1086.3 -300.0L1083.2 -300.0L1069.9 -300.0L1066.0 -300.0L1062.9 -300.0L1068.2 -300.0L1067.9 -300.0L1058.7 -300.0L1055.1 -300.0L1052.4 -300.0L1053.2 -300.0L1050.9 -300.0L1056.3 -300.0L1055.8 -300.0L1048.0 -300.0L1044.9 -300.0L1041.9 -300.0L1044.9 -300.0L1037.9 -300.0L1038.9 -300.0ZM878.3 163.9L880.2 170.2L875.1 166.1L878.3 163.9ZM977.0 -27.2L979.1 -23.3L976.5 -24.6L976.9 -14.7L972.1 -7.2L969.9 -5.5L966.4 -6.1L957.0 -18.0L957.9 -27.1L961.2 -29.8L977.0 -27.2ZM726.5 523.2L721.1 533.4L726.7 535.1L732.1 533.6L731.6 523.1L734.3 522.3L747.6 527.4L756.6 526.2L762.1 531.5L761.1 541.6L763.6 547.9L704.9 552.1L709.0 546.0L710.1 536.7L719.7 533.2L726.5 523.2ZM1035.1 757.9L1035.4 753.7L1038.6 753.1L1044.1 754.9L1051.4 754.1L1054.3 756.4L1059.2 754.5L1063.3 759.5L1068.1 759.9L1081.7 769.6L1088.8 764.4L1092.9 764.0L1095.5 760.4L1104.6 759.3L1104.0 770.7L1093.4 776.2L1088.4 774.6L1084.1 776.2L1078.6 787.9L1070.6 790.3L1066.0 794.6L1060.1 806.5L1056.9 808.7L1050.9 808.9L1045.4 806.5L1045.9 794.5L1043.0 789.0L1038.7 787.3L1034.2 788.4L1027.2 785.3L1020.7 787.8L1017.9 786.1L1037.9 762.1L1035.1 757.9Z"],[0,"M924.4 808.1L930.7 811.9L937.9 812.1L937.8 809.7L940.4 809.7L950.6 803.1L958.3 806.5L958.0 820.3L947.4 825.6L947.0 818.6L944.3 818.6L942.9 821.4L944.4 824.6L943.4 832.8L945.1 832.1L941.6 842.1L944.0 859.7L935.6 860.6L931.4 859.9L926.6 855.5L923.5 857.2L916.1 856.6L907.6 853.6L889.0 862.5L881.3 871.8L874.5 876.1L821.8 878.3L815.0 880.5L813.4 877.1L816.4 872.5L808.0 868.2L802.8 862.9L803.7 859.4L807.2 856.8L801.7 854.3L793.3 860.8L788.7 857.4L775.7 853.9L779.3 851.1L774.8 848.1L777.4 843.3L760.6 835.1L759.2 826.2L757.8 826.8L746.2 816.1L751.9 813.6L754.3 814.4L757.1 810.5L764.9 808.4L767.5 803.9L768.0 797.5L771.5 794.0L773.7 782.7L779.4 770.6L779.1 767.1L784.3 759.2L790.9 757.1L800.7 745.2L806.8 747.4L823.5 747.5L831.8 745.3L839.5 750.9L850.5 742.6L864.7 737.3L866.4 730.1L874.6 726.5L880.8 728.8L899.3 751.6L911.3 760.8L917.1 770.6L918.6 792.2L922.0 802.1L920.5 804.1L924.4 808.1Z"],[0,"M75.6 891.7L88.9 888.9L91.0 893.5L87.9 896.7L88.9 899.7L94.8 898.9L106.3 903.7L111.2 902.9L113.3 900.6L125.1 904.9L124.9 913.8L130.1 916.1L131.6 920.0L111.2 932.2L111.7 939.9L109.1 953.6L102.6 957.7L104.8 963.1L101.3 969.6L97.1 972.3L87.0 970.4L90.3 977.7L91.9 989.0L95.5 992.5L93.3 996.9L86.2 1001.4L82.9 1009.0L86.7 1019.1L90.3 1019.8L87.7 1023.8L83.5 1024.0L75.2 1031.0L72.7 1035.1L72.2 1048.3L60.4 1050.9L42.4 1042.3L31.8 1042.3L39.4 1031.2L42.2 1022.0L41.9 1014.4L45.4 1008.0L45.6 999.3L50.5 1001.4L48.1 997.6L37.6 997.0L38.3 990.3L44.5 989.0L48.5 981.8L52.6 980.3L48.2 981.2L41.8 988.4L33.5 986.4L40.8 968.3L47.8 963.6L59.7 947.9L60.0 943.2L68.3 929.2L71.5 919.0L71.9 903.4L74.2 899.4L71.7 896.5L75.6 891.7Z"],[0,"M793.5 635.2L795.7 641.6L806.5 654.0L804.6 657.2L808.2 664.9L806.4 669.1L801.4 671.0L796.3 678.4L783.8 700.8L789.5 716.7L772.3 713.0L769.1 709.2L763.6 707.7L752.1 708.9L748.1 712.8L742.6 710.9L737.4 711.7L733.5 714.4L731.8 718.9L725.5 718.9L725.3 713.5L722.2 712.7L717.7 707.0L712.3 713.9L708.6 714.4L707.6 711.2L705.4 711.0L704.6 707.8L699.8 703.6L698.8 699.8L687.4 695.7L684.5 698.0L679.0 693.8L678.2 692.5L681.0 690.0L680.1 687.6L674.4 689.7L663.1 685.0L665.8 690.9L658.9 695.7L649.5 685.9L653.5 680.9L650.6 678.4L645.1 680.2L639.3 676.4L631.6 674.4L629.4 669.8L624.1 668.3L624.0 672.4L620.5 673.4L624.2 660.6L621.7 654.0L618.0 652.2L615.3 642.4L617.9 634.4L613.7 625.6L614.8 620.2L604.9 609.3L610.0 598.9L606.6 582.1L612.8 584.8L612.1 578.9L605.6 577.6L605.5 575.1L608.8 575.8L641.9 562.6L648.4 553.8L660.9 547.3L675.8 542.7L680.1 542.3L688.6 546.5L689.5 548.0L682.5 545.1L685.9 552.2L687.7 554.7L693.6 556.8L704.9 552.1L752.6 549.4L765.8 546.5L777.3 552.7L782.8 569.5L791.2 586.7L793.1 596.8L784.7 604.3L781.3 612.2L791.8 618.6L791.4 629.3L793.5 635.2Z"],[0,"M663.4 89.9L657.6 91.1L661.0 96.2L657.9 106.3L661.3 107.9L658.6 112.1L638.3 107.9L636.7 108.9L637.9 119.2L635.5 126.9L628.0 123.1L622.0 130.1L620.1 139.0L615.0 145.5L619.4 153.8L619.2 156.9L607.9 175.5L609.0 181.3L603.5 185.9L597.1 187.4L598.7 198.0L597.3 213.6L586.7 236.8L592.7 240.4L593.9 249.5L591.5 254.7L580.8 253.0L575.1 255.4L566.4 268.3L566.9 271.6L563.9 278.0L567.1 287.2L565.5 289.8L565.6 300.2L568.4 310.0L566.3 327.9L577.4 339.6L574.9 348.9L568.5 350.8L573.2 368.3L571.7 379.3L566.6 385.5L562.8 387.1L558.7 395.7L560.6 405.3L558.0 416.9L555.1 417.4L553.5 411.2L544.8 408.6L541.8 402.0L541.2 390.0L540.7 395.6L537.9 397.7L538.2 405.4L533.9 413.9L528.3 415.4L523.7 410.3L525.2 414.9L519.4 418.3L520.7 420.0L519.4 421.8L499.2 440.1L487.1 443.4L479.3 442.7L477.5 438.6L474.8 441.0L472.5 439.9L474.1 434.7L469.5 434.2L464.2 430.4L458.9 425.1L456.3 418.4L458.7 409.5L466.3 414.7L471.0 410.9L466.6 412.1L463.5 407.2L465.1 400.9L473.2 393.1L458.8 400.6L455.1 404.2L452.0 404.1L451.5 402.0L455.7 389.0L458.6 387.0L463.3 389.1L470.9 384.7L464.6 385.0L463.2 382.6L469.2 376.1L470.8 371.4L477.2 366.4L476.7 374.5L480.4 366.3L485.0 363.6L471.3 367.9L466.1 376.3L453.1 388.9L455.5 374.7L460.0 375.7L463.3 374.3L457.2 371.1L455.6 363.3L464.4 356.4L457.7 359.5L455.9 357.2L455.5 344.3L470.8 343.2L477.4 344.8L483.1 343.4L486.7 349.7L487.1 345.3L496.1 342.1L493.0 341.5L492.3 339.0L494.0 334.8L490.9 342.7L485.7 343.0L481.4 341.2L480.8 338.5L477.0 343.2L472.5 341.7L460.6 342.6L456.4 337.6L456.8 331.8L462.1 330.6L456.6 322.9L457.2 317.6L465.3 317.8L473.2 322.0L484.3 320.2L475.2 320.1L462.4 316.3L460.2 313.2L461.3 309.0L464.5 309.6L467.6 304.8L473.5 301.9L475.9 304.3L483.4 303.0L485.2 301.2L476.8 302.5L480.6 296.3L486.4 295.9L499.6 299.2L498.2 295.6L506.5 294.2L505.8 292.9L486.5 293.3L490.0 286.8L499.6 282.1L507.2 282.8L514.4 291.0L508.2 280.6L510.1 276.7L515.4 275.2L511.7 270.1L515.0 267.0L518.9 265.7L523.0 267.6L523.1 271.9L525.6 268.4L531.0 266.9L535.4 274.5L540.1 272.1L546.1 272.5L545.7 267.3L555.0 261.7L552.2 258.7L556.3 255.4L552.8 254.5L548.6 257.9L550.4 260.3L548.8 262.7L536.0 270.6L534.2 270.3L532.1 264.5L529.6 265.1L530.0 261.5L544.0 242.0L557.4 231.9L557.9 229.5L554.2 231.5L556.9 224.5L566.1 218.1L568.1 221.0L570.8 220.6L576.2 212.9L569.5 217.9L565.7 214.9L567.5 205.8L573.0 195.1L577.5 193.4L574.1 188.9L585.7 186.1L590.3 182.3L578.4 184.7L577.7 178.3L579.4 171.7L584.5 166.7L588.8 166.6L584.8 163.1L590.3 156.3L606.6 153.0L605.1 151.3L594.3 151.3L600.4 141.5L606.0 144.4L608.6 148.3L609.4 142.7L606.9 143.1L603.8 140.5L604.3 135.3L598.9 138.7L598.0 134.2L601.9 128.8L605.2 130.3L607.8 129.3L603.9 125.7L611.9 120.2L616.3 130.9L616.8 124.3L614.1 117.3L616.1 114.9L622.9 115.5L629.8 112.7L628.2 111.1L618.2 112.3L617.3 110.3L618.7 107.2L624.1 104.7L626.9 101.1L629.6 91.4L634.0 89.2L633.2 83.9L634.8 79.2L639.7 83.4L642.1 83.4L638.8 78.2L642.8 75.5L644.4 69.5L649.6 67.1L650.6 79.1L652.6 66.1L656.1 61.9L657.6 72.1L656.2 81.1L659.6 74.3L662.6 74.6L659.5 69.5L659.5 62.4L665.6 62.4L666.0 58.7L667.9 58.2L674.8 62.9L671.7 56.0L666.0 51.4L670.7 50.9L675.0 47.7L676.3 48.9L679.6 44.9L682.8 46.6L685.1 52.8L689.1 55.9L687.5 49.0L696.1 31.6L693.7 28.1L696.7 21.9L704.0 25.6L705.3 23.1L709.2 24.2L705.8 36.6L706.6 48.7L709.8 44.0L716.4 20.8L717.8 19.6L719.2 22.1L718.7 28.2L721.0 36.1L724.5 32.0L724.7 24.4L728.0 21.8L723.6 18.1L726.2 12.8L735.3 14.4L735.8 19.2L732.6 24.8L736.6 24.1L739.3 37.2L740.7 16.7L743.5 16.1L751.9 20.9L754.8 18.3L757.8 22.8L761.9 22.3L766.5 25.0L767.9 28.8L762.2 35.3L746.4 38.8L747.1 40.3L756.6 41.7L759.6 48.5L764.1 48.2L764.4 43.4L767.7 47.0L767.7 44.7L771.9 43.9L774.1 51.3L771.5 52.2L765.9 50.4L766.7 56.8L760.3 63.0L760.1 69.6L758.0 72.6L755.3 68.2L758.1 57.8L754.3 52.3L745.1 49.6L737.6 43.6L730.6 50.3L724.6 51.0L720.3 60.7L722.1 81.8L717.6 88.1L715.5 95.9L701.7 91.5L700.5 94.7L696.5 97.5L685.5 96.9L673.3 81.0L667.6 83.7L668.4 89.1L663.4 89.9ZM454.3 367.6L454.0 371.4L452.6 370.9L452.8 363.0L454.3 367.6ZM513.6 264.8L511.0 264.1L518.0 260.7L518.2 263.9L513.6 264.8ZM507.7 275.0L503.6 272.3L507.6 270.7L507.7 275.0ZM685.1 29.9L680.3 39.5L675.4 41.1L670.8 37.2L680.7 34.0L682.7 30.3L685.1 29.9ZM705.3 15.7L709.2 16.1L711.9 19.1L706.5 21.3L703.2 19.6L705.3 15.7ZM688.6 37.9L688.7 42.4L685.3 47.0L682.0 42.3L687.4 35.9L688.6 37.9ZM692.7 36.6L689.6 37.3L689.1 31.4L692.8 33.9L692.7 36.6ZM586.3 120.1L589.3 120.6L588.3 122.5L578.8 128.8L579.5 123.6L582.3 120.7L586.3 120.1ZM601.2 98.2L603.6 103.1L601.9 108.5L592.2 107.4L593.7 102.4L596.7 103.2L597.3 99.3L599.3 99.8L599.1 96.5L601.2 98.2ZM648.9 54.1L652.7 56.4L652.0 58.2L649.6 58.4L646.8 52.7L648.9 54.1ZM660.4 56.7L657.1 57.6L656.8 53.6L659.9 52.7L660.4 56.7ZM643.8 59.4L645.0 61.0L647.9 60.5L645.7 67.0L642.2 69.3L640.4 75.2L633.1 76.6L632.4 74.5L634.9 69.8L638.4 69.0L638.2 65.5L641.7 60.5L641.9 54.0L643.8 59.4ZM553.4 228.0L546.7 227.7L550.6 224.4L553.4 228.0ZM625.9 76.0L631.8 78.4L632.2 88.1L626.9 88.5L622.7 94.7L619.4 93.1L621.1 90.8L620.9 83.8L624.9 82.8L623.2 79.9L625.9 76.0ZM608.3 109.9L613.7 99.9L616.2 101.8L617.1 107.1L611.2 114.7L608.6 114.7L604.9 117.9L602.9 116.1L595.4 121.9L591.0 122.4L590.9 120.3L594.7 115.6L600.6 114.1L604.1 108.4L605.4 100.2L604.2 94.9L610.2 86.4L611.1 89.0L608.0 95.3L609.9 104.4L608.3 109.9ZM345.0 5.6L343.7 4.7L354.3 -1.5L358.1 -1.6L356.7 2.5L345.0 5.6Z"],[0,"M442.6 673.0L437.7 672.3L435.8 669.4L439.8 659.8L433.8 655.1L428.5 654.8L425.4 648.4L421.6 650.1L420.1 647.2L417.4 649.1L415.0 647.2L412.1 650.7L405.1 647.2L401.3 647.8L396.8 645.9L394.4 642.8L400.4 641.7L407.8 647.0L410.5 646.8L405.6 642.3L409.1 642.2L405.2 635.3L417.4 620.6L424.9 601.1L427.1 602.3L430.6 601.0L436.7 597.2L440.5 592.0L447.3 589.2L465.3 588.5L468.0 592.3L472.2 594.0L471.5 603.0L467.7 613.9L462.2 614.1L460.8 617.3L461.8 619.5L466.6 621.3L466.6 626.2L460.4 631.7L461.7 635.0L460.4 637.1L452.6 639.3L449.0 637.2L444.5 639.4L448.5 651.0L445.5 658.0L446.4 660.6L440.6 663.8L444.1 668.1L442.6 673.0ZM409.2 649.4L402.2 654.4L396.1 651.2L393.0 652.1L391.9 647.8L409.2 649.4ZM405.0 637.6L407.2 640.8L404.6 641.2L400.0 638.0L405.0 637.6Z"],[0,"M191.0 1142.1L192.6 1146.7L200.2 1155.1L198.1 1159.4L200.5 1163.4L198.5 1167.1L199.8 1173.5L197.7 1185.8L198.9 1193.0L196.4 1200.5L200.0 1218.3L208.9 1229.9L203.6 1233.2L203.0 1240.5L170.1 1233.9L158.0 1233.6L153.3 1240.2L141.2 1242.0L130.6 1241.3L127.9 1255.7L132.9 1260.9L131.2 1263.9L122.3 1263.7L111.9 1268.4L93.1 1271.9L85.6 1279.9L77.0 1284.8L61.1 1285.2L48.0 1282.5L45.9 1287.2L42.2 1289.2L28.7 1284.3L17.8 1289.0L12.1 1288.9L-18.8 1301.4L-26.4 1333.9L-30.2 1332.9L-31.4 1347.7L-33.0 1349.5L-50.5 1345.8L-63.4 1350.0L-69.0 1346.5L-75.5 1346.2L-88.5 1337.3L-107.1 1336.2L-106.0 1341.1L-107.4 1344.3L-118.2 1352.1L-121.8 1357.2L-132.3 1357.7L-151.2 1389.8L-169.7 1395.8L-182.5 1407.7L-201.1 1411.1L-211.6 1427.0L-221.0 1449.7L-236.2 1459.3L-236.5 1462.9L-242.4 1469.0L-249.3 1468.6L-279.7 1455.9L-300.0 1448.2L-300.0 1434.5L-295.9 1428.2L-291.8 1425.9L-286.5 1425.9L-279.9 1419.6L-276.4 1413.0L-271.0 1408.4L-271.6 1406.0L-254.0 1389.3L-254.0 1387.7L-260.4 1391.1L-256.7 1386.6L-246.0 1382.9L-231.6 1374.6L-226.8 1374.0L-221.7 1370.1L-213.1 1350.4L-195.6 1328.3L-168.6 1321.5L-150.3 1297.1L-142.1 1291.2L-114.1 1293.1L-97.0 1290.0L-85.1 1282.8L-66.3 1276.8L-43.8 1258.9L-36.6 1251.1L-33.7 1243.9L-37.8 1230.8L-30.9 1209.5L-25.3 1201.7L-13.9 1192.6L-7.7 1178.3L16.3 1162.6L63.0 1151.2L82.4 1129.6L99.9 1100.8L107.8 1101.3L114.2 1099.4L117.0 1101.0L114.6 1105.5L115.9 1110.1L124.5 1122.9L129.4 1126.4L136.8 1129.4L153.9 1129.1L161.2 1132.8L166.2 1133.0L173.1 1128.9L175.0 1138.3L191.0 1142.1Z"],[0,"M730.6 900.4L731.4 903.0L741.4 910.9L749.3 913.0L759.5 919.2L756.2 922.8L752.9 922.9L753.9 929.3L751.0 931.3L747.6 932.6L745.7 927.7L744.0 928.1L736.5 943.4L738.7 946.5L738.8 952.9L727.2 941.8L720.7 938.3L720.8 936.2L717.8 936.8L715.7 934.1L717.9 930.1L715.0 919.0L718.7 917.7L719.4 911.1L723.2 907.1L727.4 908.4L725.0 901.1L730.6 900.4Z"],[0,"M872.6 727.0L876.6 722.0L884.6 720.9L890.5 716.2L896.5 716.9L903.1 720.7L907.4 720.3L912.0 724.2L913.0 722.0L918.3 721.8L922.5 726.3L926.6 724.9L929.8 730.4L930.2 739.7L940.3 744.5L943.2 754.0L951.8 757.8L953.8 765.4L958.7 768.7L953.3 771.7L949.8 769.4L948.2 771.4L941.1 770.9L939.6 774.1L937.3 769.8L933.7 772.8L936.7 781.4L936.3 785.7L932.6 790.2L933.0 793.0L929.1 800.0L929.7 805.0L924.4 808.1L920.5 804.1L922.0 802.1L918.6 792.2L918.5 776.5L917.1 770.6L911.3 760.8L899.3 751.6L880.8 728.8L876.1 726.4L872.6 727.0Z"],[0,"M630.9 1151.4L627.6 1152.5L625.3 1150.9L625.2 1147.6L630.9 1151.4Z"],[0,"M790.0 935.1L805.5 929.5L814.6 936.4L819.9 938.2L826.0 946.5L825.9 958.9L822.5 960.1L821.8 965.2L819.0 966.8L804.5 969.1L795.5 978.7L791.2 978.0L780.8 981.1L779.9 979.5L775.3 979.9L768.0 969.0L766.2 961.2L767.6 950.1L771.6 949.3L772.2 942.9L778.5 938.9L784.1 940.5L786.1 936.4L790.0 935.1Z"],[0,"M443.5 693.2L444.8 699.9L450.3 704.1L446.6 714.9L443.3 713.2L439.6 714.6L435.3 711.3L437.5 708.0L434.7 702.5L435.4 699.0L440.8 691.5L443.5 693.2Z"],[0,"M763.6 547.9L761.1 541.6L762.1 531.5L756.6 526.2L747.6 527.4L734.3 522.3L731.6 523.1L724.9 497.9L734.5 488.8L741.7 484.9L755.6 483.2L758.8 485.0L761.3 483.2L778.0 483.8L784.0 482.1L789.7 477.0L794.9 482.9L805.9 484.0L818.9 493.0L825.0 494.5L824.7 505.1L830.8 506.2L828.7 511.3L822.4 512.7L821.9 516.8L816.7 520.5L815.8 523.5L816.5 532.2L814.7 540.1L818.8 541.7L819.4 544.9L815.0 545.6L813.3 541.6L806.7 548.1L803.4 548.3L802.5 554.0L794.6 558.0L791.9 556.6L780.4 559.5L775.5 551.2L765.8 546.5L763.6 547.9Z"],[0,"M825.0 494.5L818.9 493.0L805.9 484.0L794.9 482.9L789.7 477.0L784.0 482.1L778.0 483.8L772.3 482.7L761.3 483.2L758.8 485.0L755.6 483.2L741.7 484.9L734.5 488.8L724.9 497.9L722.2 474.0L726.2 467.2L726.8 457.4L730.2 448.9L743.5 442.0L745.7 445.9L755.4 453.2L759.2 460.2L766.0 462.9L770.6 460.9L777.0 452.0L772.4 432.7L784.4 424.2L800.5 428.5L810.3 436.1L818.3 432.3L828.1 433.5L835.5 440.4L835.0 453.7L839.3 453.5L845.1 461.3L848.9 472.1L841.7 482.9L841.3 486.7L831.9 487.7L825.0 494.5Z"],[0,"M759.5 920.0L762.3 918.8L762.1 915.7L765.3 912.8L764.7 907.6L768.6 905.1L769.9 907.8L784.1 917.0L784.1 919.6L792.9 921.1L788.7 932.6L790.0 935.1L786.1 936.4L784.1 940.5L778.5 938.9L772.2 942.9L771.6 949.3L768.2 949.9L764.8 938.8L758.6 935.8L753.8 929.7L752.9 922.9L759.5 920.0Z"],[0,"M453.2 828.3L455.5 829.9L464.8 827.4L470.3 829.5L478.1 822.3L477.6 818.7L485.1 813.5L485.6 819.9L489.5 824.4L493.3 825.7L492.3 828.2L496.0 833.7L497.6 833.2L497.4 827.8L503.2 819.4L504.6 812.8L507.3 813.3L509.3 819.0L518.4 817.5L521.4 821.8L522.9 821.0L520.7 813.6L521.9 810.0L529.4 811.7L530.1 801.7L541.9 804.7L547.4 798.4L559.0 798.2L567.6 795.1L567.3 799.8L572.4 807.2L601.3 812.6L594.4 821.0L600.0 823.6L597.0 829.7L599.5 829.9L599.2 835.3L605.8 841.4L602.4 842.4L603.8 841.1L600.2 836.6L596.6 838.6L590.8 836.7L586.9 841.0L575.1 846.8L573.6 846.6L574.9 844.1L570.1 847.3L569.0 853.8L575.7 862.5L572.6 868.0L570.2 866.9L569.5 870.4L573.0 886.3L579.8 893.5L600.2 906.7L611.2 934.6L624.2 948.4L639.4 957.7L663.2 957.8L663.1 962.2L657.6 966.9L657.5 970.3L687.2 982.9L696.6 989.3L708.7 994.4L718.4 1002.7L722.9 1010.8L720.1 1020.1L713.3 1016.9L707.3 1006.4L695.7 1005.4L690.2 1000.6L684.1 1002.4L678.4 1013.0L675.4 1025.6L677.5 1028.9L683.2 1030.5L690.7 1036.3L693.0 1048.3L691.2 1051.0L687.5 1050.6L679.4 1055.5L678.3 1068.0L671.9 1073.5L666.7 1083.5L658.3 1084.0L656.2 1081.1L655.9 1076.6L660.3 1072.4L662.1 1066.5L661.3 1062.4L663.4 1059.2L669.0 1057.4L669.0 1051.6L666.3 1049.1L663.8 1038.8L654.7 1019.0L651.9 1017.1L644.8 1016.9L636.2 1011.8L635.8 1004.5L631.2 998.4L620.9 1000.9L623.7 996.7L619.9 994.1L613.5 994.3L605.7 981.0L593.9 979.6L590.1 981.1L584.3 975.9L579.1 974.0L565.7 959.1L559.3 954.6L555.3 948.0L547.3 943.6L543.6 944.7L544.3 940.0L533.6 927.1L529.1 926.0L529.4 918.5L524.9 908.5L522.1 894.6L501.8 882.2L490.0 878.4L485.0 880.6L471.8 894.9L459.8 897.8L459.7 894.6L464.6 888.0L463.8 885.3L456.4 885.7L447.3 878.8L446.3 873.1L451.0 866.9L450.4 863.3L444.8 859.9L442.8 855.1L444.3 852.7L447.6 853.2L453.1 850.3L454.9 845.9L447.7 833.9L448.2 831.6L453.2 828.3ZM526.2 929.4L526.7 934.1L524.8 932.5L519.9 933.0L519.9 930.8L526.2 929.4ZM654.2 1075.3L646.1 1089.5L643.0 1100.0L648.5 1112.6L644.2 1119.6L644.2 1124.4L635.5 1124.0L628.4 1121.5L624.8 1116.0L618.9 1112.1L612.8 1112.3L593.8 1100.7L580.2 1097.2L575.0 1090.1L577.8 1082.7L582.5 1078.5L586.8 1083.1L593.2 1078.1L596.5 1078.0L609.2 1084.5L627.3 1081.9L634.4 1077.8L642.7 1077.9L652.1 1073.1L655.6 1073.7L654.2 1075.3ZM506.5 991.9L510.4 1004.2L506.2 1011.4L507.5 1019.5L503.2 1046.4L490.7 1043.6L488.1 1052.3L486.0 1053.8L480.2 1053.1L474.8 1044.0L474.7 1035.2L478.8 1024.0L475.5 1021.4L477.6 1009.5L471.2 997.8L472.4 989.5L475.7 991.8L480.8 991.9L486.9 989.0L497.1 979.6L506.2 987.6L504.6 990.2L506.5 991.9Z"],[0,"M217.1 493.0L213.8 494.2L208.5 501.4L201.5 501.7L203.3 505.7L195.2 508.1L198.2 516.9L202.0 520.4L207.0 522.1L215.0 515.2L219.4 524.5L218.5 527.7L225.1 528.2L227.0 530.1L223.0 532.8L223.8 545.0L220.8 565.8L214.2 576.8L208.0 581.8L209.8 585.5L198.4 585.5L197.7 582.3L196.3 584.7L185.9 584.1L183.2 586.9L173.6 589.8L167.5 585.9L167.3 590.9L157.1 593.1L147.2 593.0L136.9 590.4L144.6 586.1L132.6 585.1L145.0 579.7L134.9 580.1L130.4 577.7L130.4 575.3L141.6 570.3L132.7 567.1L134.1 565.1L139.0 564.1L145.3 567.2L144.3 561.7L150.7 558.8L167.6 559.5L164.5 556.0L160.0 558.7L153.0 556.0L145.7 556.5L156.4 551.3L158.4 549.4L157.6 547.5L162.0 543.8L169.7 542.4L159.4 538.2L158.3 534.7L153.8 533.0L155.8 531.9L150.6 529.6L151.5 525.3L159.1 525.8L156.3 523.2L157.1 521.1L163.6 520.5L164.3 518.2L158.2 516.8L161.4 510.0L159.9 510.2L160.2 506.5L157.8 506.8L158.5 505.0L160.7 503.7L168.7 505.1L173.0 506.7L175.1 510.4L178.4 508.7L186.1 512.6L185.7 508.9L194.1 506.0L197.0 502.4L191.1 501.7L186.3 497.9L195.0 493.5L195.9 489.4L199.1 486.1L208.6 487.5L209.0 485.5L210.7 485.7L211.5 490.4L208.3 494.6L212.2 493.1L213.2 486.7L217.4 486.2L217.9 484.1L222.9 489.7L217.1 493.0Z"],[0,"M217.1 115.2L227.2 114.1L230.3 115.4L220.8 120.3L224.4 125.5L219.5 132.4L225.1 133.8L224.6 137.2L221.4 139.7L225.9 139.2L231.1 145.5L226.8 149.4L227.8 152.6L225.3 154.5L226.9 157.4L225.3 159.9L221.6 159.9L220.0 163.8L216.1 166.4L211.8 164.6L207.5 171.5L199.5 174.3L186.1 173.7L171.6 178.4L154.5 176.1L150.3 180.4L146.3 178.8L145.9 180.6L139.4 179.9L122.1 166.1L120.4 160.4L123.2 157.6L119.2 158.0L116.2 148.9L111.3 149.5L96.1 142.4L99.7 134.9L100.5 138.7L105.1 139.5L116.4 134.2L119.3 134.7L117.4 133.0L111.2 132.7L114.3 131.5L113.4 130.2L115.7 127.7L121.8 126.9L114.1 126.2L113.0 122.2L115.6 119.8L114.1 116.5L104.3 109.9L97.4 109.1L97.1 104.3L114.5 107.4L125.0 113.1L128.5 109.9L124.5 110.0L120.2 105.0L132.0 102.2L122.1 91.8L107.9 90.1L103.4 83.1L107.5 82.1L110.6 86.8L112.0 78.7L115.7 84.5L120.6 84.7L116.4 81.1L116.2 78.4L120.1 79.5L119.7 74.1L121.0 72.9L123.6 76.1L123.2 72.7L126.0 71.7L128.8 76.8L127.5 79.9L132.2 81.0L130.1 85.7L132.7 85.6L135.4 81.1L132.2 74.0L138.2 75.4L137.1 72.1L132.4 69.4L135.8 68.0L141.5 71.2L146.3 88.7L144.2 89.6L145.4 92.9L142.1 96.8L140.5 97.6L138.6 95.6L139.6 101.5L137.2 104.0L138.7 106.8L137.4 111.7L147.0 103.3L148.9 103.3L150.0 107.2L158.4 94.7L161.1 93.7L164.3 107.3L170.2 99.1L178.0 99.0L179.6 115.9L183.9 102.8L188.3 105.4L189.8 112.5L197.9 107.7L200.5 111.6L205.6 111.4L208.4 103.8L212.9 103.1L215.8 104.7L217.1 115.2Z"],[0,"M778.1 738.2L780.6 737.8L783.3 742.3L788.7 745.5L792.8 745.7L795.8 750.5L790.9 757.1L784.3 759.2L779.1 767.1L779.4 770.6L773.7 782.7L771.5 794.0L768.0 797.5L765.5 807.6L763.3 809.9L757.1 810.5L754.3 814.4L751.9 813.6L746.2 816.1L732.2 815.7L725.3 821.7L721.0 821.7L717.7 824.7L712.0 826.0L707.3 830.9L693.2 831.3L681.8 825.6L671.3 815.3L663.2 810.7L657.5 799.6L653.3 799.6L656.6 796.0L660.9 794.6L660.0 782.1L663.8 780.3L664.7 777.4L663.8 775.2L659.0 773.4L662.5 770.7L666.8 772.7L672.8 771.4L671.7 767.3L673.9 761.8L677.5 762.0L687.5 768.3L708.1 766.1L708.9 759.2L722.9 754.3L725.9 750.3L733.1 752.1L740.7 746.4L743.1 738.7L763.2 735.4L770.7 741.4L778.1 738.2Z"],[0,"M780.4 1060.1L781.1 1063.7L785.6 1067.2L785.1 1069.6L779.0 1069.1L776.8 1065.3L774.5 1067.3L775.4 1062.1L778.2 1062.0L778.9 1057.4L780.4 1060.1ZM789.2 1077.6L792.2 1080.4L790.0 1079.8L787.9 1082.2L782.3 1076.8L783.8 1074.2L789.2 1077.6ZM781.5 1052.8L778.3 1054.0L778.7 1048.2L780.9 1045.3L781.5 1052.8ZM763.8 1028.4L764.5 1030.1L759.0 1027.9L752.2 1018.9L756.8 1016.7L759.1 1017.9L757.4 1021.5L760.7 1027.5L763.8 1028.4ZM847.9 1032.8L851.2 1037.0L866.8 1039.9L872.5 1052.8L880.7 1054.5L880.1 1059.3L871.3 1056.3L865.8 1048.4L855.9 1048.2L854.6 1044.9L844.5 1038.4L838.7 1036.9L835.1 1038.3L843.7 1031.1L847.9 1032.8ZM873.3 975.3L870.4 977.0L867.0 975.4L868.8 970.3L872.7 971.7L873.3 975.3ZM850.2 1121.4L850.1 1122.8L846.4 1120.9L846.8 1115.7L851.1 1119.4L850.2 1121.4ZM959.6 1126.0L958.9 1128.0L957.7 1126.7L956.2 1122.4L958.9 1114.7L958.2 1121.0L961.0 1125.3L959.6 1126.0ZM947.0 1087.7L952.7 1081.0L956.4 1081.2L947.0 1087.7ZM910.3 1086.8L908.2 1088.4L905.1 1084.4L908.6 1079.7L910.4 1080.8L910.3 1086.8ZM903.0 1084.8L901.4 1087.6L898.8 1086.6L901.5 1082.5L903.0 1084.8ZM937.9 1054.3L943.5 1054.6L944.2 1056.4L939.4 1059.5L932.4 1058.2L937.9 1054.3ZM919.6 1066.9L918.6 1065.9L920.5 1063.4L926.9 1060.9L919.6 1066.9ZM892.5 1064.3L892.1 1066.5L884.2 1059.2L886.4 1057.9L890.9 1059.9L892.5 1064.3ZM917.6 1045.0L915.6 1047.2L912.5 1045.2L914.4 1041.2L909.7 1035.0L913.6 1033.3L917.6 1034.6L917.6 1045.0ZM919.5 1008.7L919.4 1010.6L925.5 1016.6L922.8 1016.3L924.6 1018.6L922.8 1019.6L913.4 1017.9L916.9 1013.4L914.5 1014.0L912.5 1017.6L906.4 1015.3L907.5 1012.3L911.8 1010.9L913.3 1008.4L917.7 1007.3L919.5 1008.7ZM892.4 992.5L891.4 998.3L889.0 998.3L888.3 996.1L887.1 998.4L884.0 998.2L883.2 993.6L887.4 992.6L888.9 994.0L892.5 990.8L892.4 992.5ZM974.1 1108.1L971.7 1109.1L970.7 1107.9L969.5 1101.2L973.5 1094.7L981.1 1090.2L979.5 1102.5L976.5 1103.7L974.1 1108.1ZM873.5 1138.9L881.4 1135.8L882.4 1137.5L880.3 1139.1L884.2 1139.4L887.3 1142.4L896.5 1138.8L916.6 1139.2L922.9 1136.7L925.6 1143.5L934.9 1138.8L938.4 1135.0L937.8 1143.8L935.9 1145.0L900.8 1153.8L897.7 1149.4L891.0 1148.2L867.9 1148.7L866.2 1140.0L867.1 1138.9L868.9 1140.3L870.0 1135.6L873.5 1138.9ZM904.2 934.1L911.0 936.5L913.1 942.6L907.1 949.1L909.0 956.5L904.5 965.4L903.0 966.5L898.0 963.6L879.3 962.0L872.6 967.6L864.6 966.1L856.2 974.6L848.5 975.1L848.3 977.4L852.2 981.1L852.4 985.1L861.2 986.6L865.2 991.8L853.8 986.8L849.5 988.4L856.3 994.3L856.4 999.1L848.4 992.0L842.5 991.6L843.3 996.3L849.8 1000.3L848.9 1001.6L843.0 1000.4L839.9 993.5L829.1 989.2L827.7 986.5L828.9 983.1L822.3 987.1L823.2 1001.7L834.6 1015.3L841.7 1020.9L844.8 1026.3L840.8 1029.3L840.4 1024.3L835.9 1022.6L834.3 1023.6L832.4 1025.4L833.9 1028.1L836.5 1032.2L838.9 1031.6L833.0 1036.8L827.3 1038.7L845.1 1042.8L848.6 1046.7L853.7 1047.0L857.1 1050.9L864.5 1052.3L869.2 1069.7L867.3 1071.1L854.0 1061.6L843.0 1068.3L846.1 1070.5L848.1 1075.8L853.2 1076.4L856.2 1080.4L848.3 1085.0L844.0 1080.8L837.6 1078.4L836.5 1080.0L847.7 1100.5L848.1 1107.1L851.9 1112.9L847.0 1111.0L839.2 1103.6L836.5 1104.4L834.7 1115.3L833.0 1114.6L830.9 1107.7L822.1 1098.4L819.1 1100.0L818.4 1108.2L809.2 1098.4L810.6 1088.4L807.3 1083.9L795.3 1075.3L795.3 1073.2L799.0 1069.3L800.8 1063.7L807.3 1063.6L810.9 1058.2L830.0 1062.6L837.8 1066.1L839.7 1066.2L838.7 1063.3L844.3 1061.8L845.6 1059.7L825.4 1052.8L823.1 1055.7L814.1 1055.1L802.1 1059.5L798.0 1054.7L797.7 1058.4L794.8 1059.7L782.7 1044.1L782.7 1042.4L785.6 1041.7L791.1 1042.5L790.8 1038.2L780.8 1039.2L769.7 1031.1L766.3 1024.5L761.1 1019.8L767.3 1020.1L768.3 1016.2L770.2 1015.8L767.9 1010.4L775.9 1005.1L778.4 994.3L781.7 992.4L783.2 988.1L780.8 981.1L791.2 978.0L795.5 978.7L804.5 969.1L819.0 966.8L821.8 965.2L822.5 960.1L842.5 955.4L851.1 951.7L851.9 949.4L862.7 946.8L869.7 952.0L874.8 950.8L881.5 953.6L897.1 948.6L901.7 945.3L898.8 935.5L904.2 934.1Z"],[0,"M510.5 780.1L503.3 775.2L496.8 775.4L490.3 771.3L486.6 773.9L489.8 776.1L486.6 777.0L468.4 775.5L470.5 758.0L476.1 743.0L482.8 735.4L482.9 732.6L472.1 729.2L468.9 726.1L460.2 726.8L457.3 723.5L454.0 724.8L450.4 717.0L446.6 714.9L450.3 704.1L445.8 701.4L443.3 694.1L445.0 689.8L449.1 687.4L448.9 683.1L445.8 680.5L447.1 678.3L442.6 673.0L444.1 668.1L440.6 663.8L446.4 660.6L445.5 658.0L448.5 651.0L444.5 639.4L449.0 637.2L452.6 639.3L460.4 637.1L461.7 635.0L460.4 631.7L466.6 626.2L466.6 621.3L461.8 619.5L460.8 617.3L462.2 614.1L467.3 614.5L471.2 604.1L472.2 594.0L469.7 590.9L473.2 582.2L488.4 581.9L491.2 586.8L489.9 589.1L492.5 590.0L494.4 584.9L497.3 588.0L497.1 591.9L498.4 579.5L500.2 576.6L511.2 577.7L518.1 586.1L521.8 587.7L513.2 577.7L506.0 574.0L506.2 564.6L501.3 563.3L501.1 561.4L507.3 558.0L502.7 543.9L513.3 547.4L520.0 546.1L525.0 548.6L527.4 555.1L524.3 558.4L529.4 558.1L530.6 560.6L533.4 559.8L540.3 563.8L545.5 561.9L545.4 568.2L541.6 571.5L543.6 574.1L552.6 575.8L560.1 569.5L566.0 568.7L574.6 559.1L583.0 560.9L591.0 569.3L596.2 568.8L599.1 578.3L606.6 582.1L610.0 598.9L604.9 609.3L614.8 620.2L613.7 625.6L617.9 634.4L615.3 642.4L618.0 652.2L621.7 654.0L624.2 660.6L619.7 674.7L616.6 673.6L615.1 669.3L610.5 668.0L609.2 669.2L611.6 672.4L595.4 679.1L593.0 682.4L584.6 686.1L583.1 688.8L575.1 689.3L569.6 696.1L565.7 692.3L568.2 698.8L574.4 705.2L572.0 710.2L578.1 720.5L602.1 740.8L600.4 748.0L595.3 746.9L593.1 754.0L580.1 762.3L584.3 769.1L583.2 774.5L586.6 776.6L585.8 782.3L581.4 780.3L578.7 776.3L574.3 777.3L568.4 774.8L567.9 777.9L557.8 779.1L548.7 784.1L543.2 785.0L539.6 780.9L530.2 779.7L528.6 785.6L524.5 788.3L524.9 785.6L522.1 784.6L520.1 781.0L515.4 778.6L510.5 780.1ZM595.7 561.5L595.8 564.8L591.5 563.1L589.4 566.0L586.1 563.5L585.7 556.6L588.6 551.6L594.6 555.9L593.3 559.0L595.7 561.5ZM605.5 575.1L605.6 577.6L600.2 577.5L598.1 569.6L605.5 575.1Z"],[0,"M504.7 930.5L505.7 952.1L496.2 975.5L487.4 968.7L489.4 965.2L485.5 963.1L486.2 957.9L483.4 957.6L485.5 952.4L482.9 950.2L482.4 948.4L485.1 946.4L482.6 944.0L488.8 936.2L496.6 932.6L500.7 933.3L502.2 923.7L504.5 924.9L504.7 930.5ZM469.5 776.0L463.3 780.7L458.9 778.7L455.2 779.6L453.7 781.4L455.7 783.8L447.8 792.7L443.0 794.9L441.6 801.0L435.8 805.1L433.4 809.8L433.6 815.6L430.6 817.4L431.3 819.8L435.6 818.5L437.4 816.8L436.8 814.1L441.3 811.3L448.8 812.6L448.2 820.3L453.2 828.3L448.2 831.6L447.7 833.9L455.1 845.2L453.1 850.3L447.6 853.2L444.3 852.7L442.8 855.1L444.8 859.9L450.4 863.3L451.0 866.9L446.3 873.1L447.3 878.8L456.4 885.7L463.8 885.3L464.6 888.0L459.7 894.6L459.8 897.8L452.4 900.8L441.0 909.1L437.3 914.4L426.4 917.7L419.3 916.3L410.3 911.4L408.6 907.5L402.9 906.3L402.8 903.8L394.6 905.3L383.6 900.8L380.0 896.8L376.6 897.4L360.3 907.4L354.6 915.7L354.3 926.1L356.6 931.4L349.2 929.8L343.1 932.7L332.9 928.9L328.7 930.5L321.6 924.7L322.1 921.5L317.4 919.6L315.5 920.9L314.1 917.6L301.1 911.0L298.9 910.7L297.4 915.2L294.7 914.9L281.7 912.8L276.4 907.5L269.6 907.2L266.3 902.1L257.2 897.9L254.7 894.9L251.4 896.4L250.4 895.1L252.9 890.0L245.5 885.9L245.1 883.2L248.9 882.9L253.0 879.5L263.7 849.1L268.1 845.7L266.8 843.1L264.3 845.8L272.5 819.1L277.3 824.9L278.8 834.4L281.5 837.9L278.6 822.2L271.0 812.9L271.0 811.1L274.7 812.7L275.3 794.3L262.5 785.3L258.4 774.9L260.5 767.9L257.5 763.3L261.7 760.5L267.5 763.4L263.1 759.5L251.9 757.3L251.7 755.0L254.4 752.6L252.1 750.3L247.4 749.8L247.8 746.2L243.9 746.3L240.4 742.5L234.5 740.7L225.8 734.7L217.1 733.2L215.7 728.1L210.9 724.7L219.1 722.3L214.8 717.4L221.8 718.5L219.1 715.8L212.4 714.4L212.1 711.5L213.6 708.9L218.0 707.3L235.4 708.1L246.2 706.2L250.5 708.7L255.4 718.0L261.1 715.5L268.7 717.1L269.9 719.4L272.6 716.1L273.9 718.5L283.3 719.6L280.2 714.0L282.2 701.5L279.1 691.5L279.4 685.3L291.5 687.6L292.3 697.3L311.8 703.6L324.4 700.7L318.8 697.9L321.0 691.9L343.9 685.9L352.1 678.9L354.0 663.4L356.5 659.1L361.8 656.4L374.4 654.6L374.9 661.8L377.7 666.2L379.1 667.7L384.8 666.2L387.2 674.4L393.4 676.9L394.7 682.6L400.1 682.2L404.4 685.6L403.4 694.7L411.0 695.4L417.2 689.9L417.0 701.6L425.2 705.9L429.4 711.6L435.3 711.3L439.6 714.6L444.5 713.4L450.4 717.0L454.0 724.8L457.3 723.5L460.2 726.8L468.9 726.1L472.1 729.2L482.9 732.6L482.8 735.4L476.1 743.0L470.5 758.0L467.8 773.3L469.5 776.0Z"],[0,"M690.3 364.4L694.9 366.8L691.8 369.7L692.0 372.5L688.3 373.3L685.8 367.6L687.2 366.9L688.5 368.8L687.5 363.5L690.3 364.4Z"],[0,"M723.4 184.4L714.9 171.4L713.6 165.5L715.3 153.4L709.1 144.2L708.5 134.8L704.9 134.2L703.0 121.2L704.2 118.5L692.6 107.1L681.7 103.9L663.4 89.9L668.4 89.1L667.6 83.7L673.3 81.0L685.5 96.9L696.5 97.5L700.5 94.7L701.7 91.5L715.5 95.9L717.6 88.1L722.1 81.8L720.3 60.7L724.0 51.5L730.6 50.3L737.6 43.6L745.1 49.6L754.3 52.3L758.1 57.8L755.3 68.2L758.0 72.6L752.8 77.7L757.7 79.5L756.9 90.3L761.9 98.9L770.6 100.9L781.6 110.9L777.4 137.6L794.7 159.4L800.4 169.9L796.4 174.4L798.2 175.7L798.3 186.3L802.0 188.7L800.6 194.9L804.4 199.3L808.6 199.5L811.0 209.5L819.5 215.3L821.0 220.8L816.5 231.4L837.6 243.1L845.5 251.6L844.4 265.4L831.0 300.0L810.6 338.1L806.0 341.5L801.5 339.9L792.1 346.2L791.1 339.5L789.6 346.3L782.7 346.1L784.8 350.0L781.0 353.2L779.0 351.4L763.9 361.4L762.0 364.7L746.7 368.4L740.6 374.9L742.3 368.0L736.9 362.8L735.1 368.0L730.7 369.5L730.9 358.2L718.8 355.9L717.7 353.2L715.0 355.6L711.9 353.9L709.1 342.3L709.9 325.6L708.6 323.6L710.0 322.1L702.9 310.3L703.0 301.1L697.9 290.6L701.4 277.0L703.9 276.4L701.7 271.5L706.6 270.6L712.2 266.5L711.2 260.4L726.3 240.8L734.9 214.8L739.5 211.2L744.3 211.1L741.0 191.7L731.0 187.3L729.2 181.6L726.8 184.6L723.4 184.4ZM724.5 359.4L728.6 361.0L727.2 362.3L728.4 365.5L723.4 362.3L724.5 359.4ZM737.6 208.1L734.0 209.2L733.6 207.2L738.8 205.8L737.6 208.1Z"],[0,"M825.3 433.5L818.3 432.3L810.3 436.1L800.5 428.5L787.4 424.2L787.3 425.9L784.4 424.2L772.4 432.7L773.1 416.8L769.8 416.5L766.7 420.8L760.5 418.8L754.6 410.1L756.7 405.6L753.8 406.0L751.9 402.1L751.5 393.2L760.4 388.6L759.5 386.2L764.2 382.1L780.8 377.5L781.1 373.6L799.4 372.7L805.6 374.8L820.4 372.7L821.8 370.1L824.8 373.0L821.5 376.9L817.7 393.9L822.9 411.3L829.9 421.2L826.5 424.3L825.3 433.5ZM740.1 413.6L745.9 413.2L752.7 417.1L749.5 418.1L744.0 425.6L738.1 426.9L735.6 435.4L733.1 436.9L735.3 429.4L729.7 426.7L730.8 422.5L728.3 419.3L734.9 418.0L735.6 415.5L740.1 413.6ZM744.1 406.3L743.0 408.1L741.6 406.9L738.6 411.6L735.6 406.4L729.4 404.7L735.9 402.8L738.4 398.8L743.1 401.2L745.5 405.9L744.1 406.3Z"],[0,"M420.3 -300.0L426.3 -300.0L403.7 -300.0L401.3 -300.0L410.3 -300.0L418.5 -300.0L426.4 -300.0L423.0 -300.0L428.0 -300.0L428.5 -300.0L423.9 -300.0L417.2 -300.0L390.9 -300.0L387.5 -300.0L386.2 -300.0L394.6 -300.0L403.5 -300.0L400.9 -300.0L405.4 -300.0L411.4 -300.0L419.3 -300.0L411.4 -300.0L391.4 -300.0L388.4 -300.0L407.1 -300.0L418.6 -300.0L420.3 -300.0L418.5 -300.0L423.9 -300.0L435.5 -300.0L439.3 -300.0L444.1 -300.0L450.1 -300.0L451.6 -300.0L438.9 -300.0L431.4 -300.0L430.7 -300.0L427.8 -297.9L414.2 -297.4L416.0 -291.6L410.6 -287.9L401.5 -289.5L396.3 -295.2L388.6 -290.4L385.0 -283.8L387.9 -280.8L381.2 -270.6L380.6 -264.8L374.8 -263.7L369.3 -258.6L365.5 -259.3L360.2 -256.9L359.4 -253.6L340.2 -233.4L340.1 -231.4L342.1 -232.0L348.8 -236.0L353.8 -226.4L353.3 -223.2L351.4 -222.2L349.2 -227.8L344.9 -227.5L343.4 -219.3L346.8 -212.3L350.2 -212.6L352.8 -210.5L349.8 -203.3L344.7 -197.5L334.2 -208.0L330.8 -208.6L323.0 -205.7L321.3 -210.6L317.0 -209.7L316.8 -206.4L319.3 -203.5L316.6 -194.0L321.2 -192.7L325.0 -187.5L321.5 -172.8L316.5 -162.0L312.0 -156.9L309.6 -157.3L309.2 -163.0L307.3 -164.2L301.6 -161.6L294.0 -160.9L291.5 -165.8L292.6 -159.4L299.6 -159.6L296.5 -151.5L292.1 -148.4L293.1 -147.2L302.1 -154.7L304.3 -155.1L305.3 -153.0L303.5 -138.5L298.6 -131.6L291.8 -135.1L290.7 -132.8L286.4 -132.7L282.3 -133.9L278.3 -141.0L283.8 -146.7L283.9 -149.7L280.7 -145.0L276.6 -144.1L272.3 -137.7L272.5 -134.9L283.8 -123.5L276.8 -114.4L267.5 -117.2L258.4 -116.3L253.6 -123.8L252.2 -130.1L253.1 -137.9L246.2 -136.0L244.5 -146.5L243.7 -134.1L229.1 -133.5L223.5 -144.3L225.4 -135.7L222.5 -134.7L215.5 -138.1L215.7 -135.1L218.2 -136.0L221.3 -133.5L234.6 -130.8L239.5 -132.3L246.9 -128.3L254.8 -105.4L245.6 -91.4L242.9 -90.9L238.9 -84.8L230.9 -103.7L236.2 -120.8L214.2 -122.4L215.5 -120.0L232.2 -118.0L227.7 -108.8L225.9 -107.0L219.7 -106.5L219.6 -104.8L224.9 -105.0L233.7 -80.2L232.3 -75.6L235.4 -72.9L226.5 -68.9L224.7 -65.6L222.9 -61.6L227.1 -66.1L231.4 -66.5L232.7 -64.6L218.8 -37.3L213.5 -37.2L209.8 -39.9L216.1 -51.1L206.5 -40.9L200.9 -44.6L198.6 -53.4L203.7 -72.0L198.8 -88.3L189.8 -96.3L187.8 -94.0L197.4 -85.7L192.7 -77.3L180.0 -76.6L166.5 -87.3L168.0 -82.4L163.5 -77.8L149.9 -77.2L155.1 -74.8L158.2 -69.8L171.6 -63.2L170.0 -60.1L156.8 -59.8L154.3 -57.7L155.8 -55.3L163.0 -58.7L171.6 -54.7L179.2 -54.0L192.3 -38.0L205.0 -30.2L203.4 -27.7L194.1 -28.0L192.1 -25.2L183.4 -28.1L182.0 -23.4L176.6 -26.4L174.1 -22.5L162.4 -22.8L161.6 -19.7L155.1 -19.2L150.7 -15.9L139.3 -15.0L105.7 -23.0L100.1 -27.5L93.5 -27.5L90.9 -31.8L89.2 -27.6L84.7 -28.7L81.9 -33.5L80.1 -47.7L77.6 -42.2L75.0 -42.4L72.2 -35.4L55.4 -33.5L24.8 -17.4L22.1 -18.5L15.9 -15.4L6.6 -15.4L4.7 -17.5L4.4 -25.6L0.0 -16.3L-13.9 -15.0L-11.4 -20.5L-17.6 -16.5L-20.3 -18.6L-19.5 -21.8L-23.7 -22.0L-27.6 -19.6L-32.3 -21.1L-33.2 -23.8L-23.8 -30.6L-11.7 -34.0L-17.8 -43.4L-17.0 -37.0L-28.7 -31.8L-29.8 -37.7L-30.9 -31.0L-33.7 -27.9L-39.7 -29.6L-55.3 -41.8L-55.0 -31.4L-63.0 -30.1L-68.0 -30.8L-74.4 -39.8L-78.8 -33.3L-74.9 -31.5L-80.8 -17.0L-86.8 -16.6L-89.2 -18.4L-92.5 -16.7L-98.1 -26.2L-97.2 -16.8L-93.1 -13.0L-102.1 -3.0L-106.5 -2.8L-108.7 -0.7L-111.8 -3.0L-118.1 2.0L-125.8 4.1L-130.0 -0.7L-129.8 -7.2L-131.3 -4.3L-130.3 3.7L-138.6 6.3L-141.1 5.7L-148.9 -4.0L-145.0 7.6L-156.6 15.4L-161.6 24.4L-165.0 24.9L-169.6 22.6L-167.9 26.2L-169.6 27.4L-193.7 42.9L-202.8 44.9L-210.1 33.4L-210.9 36.1L-207.8 46.1L-214.7 54.6L-220.0 55.4L-224.2 46.0L-225.1 53.2L-228.7 51.3L-230.5 48.5L-227.7 47.0L-231.4 43.0L-229.5 40.5L-220.9 37.3L-231.1 38.6L-234.2 25.5L-229.9 21.9L-223.9 24.6L-216.7 22.4L-228.2 20.2L-230.5 8.7L-227.4 4.1L-213.7 -2.5L-218.1 -1.5L-226.9 -5.1L-233.3 -5.3L-237.5 -8.7L-239.1 -14.2L-241.6 -16.4L-243.5 -13.5L-246.3 -16.7L-246.2 -21.2L-237.0 -19.7L-242.4 -27.1L-238.1 -31.4L-240.2 -39.1L-234.8 -45.7L-235.2 -49.9L-231.9 -50.8L-228.1 -57.2L-218.4 -54.7L-220.1 -58.7L-224.7 -59.2L-227.3 -62.2L-223.7 -65.8L-220.6 -66.2L-220.5 -79.9L-213.7 -84.6L-201.0 -85.4L-211.8 -87.7L-198.1 -116.1L-188.8 -124.0L-173.4 -113.9L-175.3 -116.3L-172.1 -117.8L-181.1 -121.7L-186.4 -126.3L-184.5 -129.7L-175.2 -131.3L-171.3 -131.3L-168.4 -126.9L-166.2 -128.7L-162.3 -125.8L-165.3 -115.8L-159.2 -122.1L-158.5 -125.4L-160.5 -127.5L-151.9 -140.7L-163.0 -130.0L-169.4 -132.5L-164.5 -134.6L-166.1 -135.3L-184.7 -131.6L-183.2 -136.3L-162.3 -153.7L-159.4 -160.0L-142.5 -157.5L-137.1 -153.1L-142.9 -158.8L-154.5 -160.4L-155.8 -162.6L-153.7 -167.3L-156.5 -172.0L-145.2 -178.0L-145.9 -180.0L-144.1 -182.4L-123.5 -176.9L-107.6 -175.5L-138.4 -181.4L-143.5 -186.6L-136.3 -191.5L-128.3 -193.5L-120.9 -192.8L-115.2 -187.2L-120.6 -198.7L-120.4 -202.3L-117.4 -207.0L-108.8 -211.1L-96.2 -207.7L-91.3 -204.5L-85.8 -181.7L-84.8 -190.2L-80.5 -189.2L-80.4 -190.4L-87.4 -196.8L-88.2 -204.3L-94.3 -209.0L-102.1 -210.1L-104.7 -212.8L-82.6 -218.8L-77.5 -201.0L-65.6 -203.1L-67.2 -205.9L-71.6 -205.4L-76.5 -209.8L-77.5 -217.0L-81.4 -222.6L-70.5 -224.9L-65.2 -222.5L-63.6 -219.5L-64.2 -210.1L-59.5 -206.7L-56.0 -206.5L-51.4 -207.7L-56.2 -210.4L-44.4 -216.0L-38.5 -209.7L-37.8 -213.3L-42.1 -217.5L-27.9 -223.4L-21.5 -221.8L-18.5 -225.7L-15.1 -225.4L-18.4 -229.6L-18.6 -233.3L-22.8 -235.4L-25.0 -243.4L-22.2 -254.4L-23.9 -265.2L-19.6 -273.5L-13.1 -273.3L-9.2 -263.1L-7.9 -255.8L-10.2 -243.8L-9.1 -237.5L-6.0 -236.0L-4.9 -244.8L2.9 -249.0L4.6 -256.1L7.9 -249.5L9.8 -254.7L6.2 -260.5L6.0 -265.9L3.0 -269.5L6.3 -272.7L11.6 -273.3L23.4 -267.8L20.0 -270.5L18.9 -275.0L12.5 -276.9L12.4 -279.9L20.4 -281.3L19.0 -282.6L28.0 -291.7L31.3 -294.9L34.1 -294.8L31.5 -296.3L20.0 -284.8L13.6 -284.4L11.9 -286.1L6.4 -282.3L0.2 -286.9L-1.0 -293.3L1.5 -297.6L5.2 -300.0L19.2 -300.0L28.5 -300.0L29.4 -300.0L21.8 -300.0L20.0 -300.0L23.4 -300.0L26.4 -300.0L28.0 -300.0L34.5 -300.0L44.1 -300.0L46.9 -300.0L43.6 -300.0L44.2 -300.0L47.2 -300.0L51.3 -300.0L55.2 -300.0L58.5 -300.0L55.1 -300.0L58.8 -300.0L65.9 -300.0L75.4 -300.0L76.0 -300.0L71.6 -300.0L76.3 -300.0L82.6 -300.0L87.2 -300.0L104.4 -300.0L110.1 -300.0L114.9 -300.0L117.7 -300.0L306.3 -300.0L294.3 -300.0L309.6 -300.0L317.3 -300.0L323.5 -300.0L328.2 -300.0L324.5 -300.0L309.4 -300.0L317.0 -300.0L330.6 -300.0L322.4 -300.0L326.2 -300.0L332.9 -300.0L339.6 -300.0L341.8 -300.0L334.4 -300.0L351.8 -300.0L359.1 -300.0L361.3 -300.0L366.3 -300.0L369.5 -300.0L364.7 -300.0L360.9 -300.0L362.7 -300.0L366.6 -300.0L366.9 -300.0L379.2 -300.0L378.9 -300.0L387.3 -300.0L384.3 -300.0L389.0 -300.0L392.3 -300.0L398.0 -300.0L399.6 -300.0L401.8 -300.0L407.6 -300.0L408.9 -300.0L412.8 -300.0L420.3 -300.0Z"],[0,"M289.0 275.4L287.5 279.4L285.0 277.9L285.2 283.5L282.3 278.0L281.8 271.5L285.1 271.4L289.0 275.4Z"],[0,"M574.1 517.1L573.7 521.2L569.7 523.4L567.8 527.3L570.9 529.8L571.4 533.0L565.5 536.2L564.8 548.1L561.4 549.4L557.6 536.2L550.9 535.6L545.5 519.0L551.7 518.1L554.5 512.0L557.2 511.6L558.3 518.9L560.6 519.9L562.7 513.6L561.5 511.3L567.8 506.5L574.2 508.2L574.1 517.1ZM522.3 547.1L513.3 547.4L502.7 543.9L501.3 536.4L503.1 535.8L502.5 527.4L494.1 521.2L496.4 489.1L505.2 493.1L509.3 485.6L512.5 483.9L514.7 486.9L516.1 477.1L511.5 476.7L507.3 485.8L501.8 487.5L498.5 484.5L501.6 477.3L505.2 473.4L519.4 472.0L528.9 459.3L540.2 454.6L537.2 460.1L538.3 470.3L534.2 478.0L533.7 490.1L537.3 493.4L543.5 493.4L544.9 496.0L541.7 502.3L537.9 503.6L536.0 501.1L534.0 503.1L531.3 514.2L526.3 514.7L528.3 517.4L520.3 525.7L521.5 533.0L517.3 540.1L522.3 542.6L522.3 547.1ZM539.4 522.5L542.4 531.7L541.7 537.7L538.7 540.3L535.4 540.3L527.2 536.5L525.2 525.2L532.9 522.3L536.9 524.1L539.4 522.5ZM552.2 545.6L559.1 548.3L559.6 552.4L553.9 554.0L546.1 549.3L546.6 544.0L550.3 543.6L552.2 545.6ZM540.5 549.9L538.5 546.7L544.7 537.1L540.5 549.9ZM574.0 543.2L566.1 544.9L568.9 540.1L574.0 543.2ZM528.3 545.3L523.6 544.6L523.3 539.4L527.2 542.1L528.3 545.3ZM620.5 540.3L613.0 538.0L614.2 531.7L621.1 536.3L620.5 540.3Z"],[0,"M705.4 711.0L700.6 712.1L692.2 720.3L691.1 726.5L684.7 732.7L679.1 735.1L671.8 735.2L668.5 743.2L666.8 739.9L659.5 737.4L655.9 739.5L649.3 739.3L644.3 736.1L626.6 732.5L625.4 739.9L622.6 740.8L620.8 745.6L610.2 746.6L607.2 745.9L596.4 734.8L594.1 735.0L583.0 723.2L578.1 720.5L572.0 710.2L574.4 705.2L568.2 698.8L565.7 692.3L569.6 696.1L575.1 689.3L583.1 688.8L584.6 686.1L593.0 682.4L595.4 679.1L611.6 672.4L609.8 668.3L615.1 669.3L618.9 674.9L624.0 672.4L624.1 668.3L629.4 669.8L631.6 674.4L639.3 676.4L645.1 680.2L652.2 679.4L652.8 682.7L649.5 685.9L658.9 695.7L665.8 690.9L663.1 685.0L674.4 689.7L680.1 687.6L681.0 690.0L678.2 692.5L679.0 693.8L684.5 698.0L687.4 695.7L698.8 699.8L705.4 711.0Z"],[0,"M599.3 844.7L606.1 847.4L608.6 844.7L617.0 845.3L621.3 839.6L626.5 845.1L638.8 845.0L637.4 841.4L638.8 838.8L637.0 836.6L645.2 832.1L643.8 822.2L653.6 815.4L657.1 815.1L658.9 809.8L668.5 813.0L681.8 825.6L693.2 831.3L705.6 831.5L712.0 826.0L717.2 824.8L716.0 827.9L718.5 835.3L722.0 837.7L721.0 841.5L730.4 847.3L724.5 847.7L723.0 849.7L724.1 856.3L721.0 858.6L717.5 857.3L714.2 852.4L699.0 851.6L695.1 854.0L691.3 851.5L688.0 853.2L679.4 852.1L674.5 849.1L671.8 851.8L665.9 851.6L660.9 858.5L654.7 853.1L649.3 853.7L648.7 866.9L657.5 874.3L662.6 886.7L681.8 904.9L686.4 906.8L687.1 911.3L696.1 920.2L694.7 922.5L677.9 909.1L665.8 905.0L656.4 906.3L655.1 902.0L637.0 886.4L635.5 883.8L643.4 882.9L631.8 872.9L629.7 869.6L628.4 857.7L621.3 851.1L615.9 850.0L608.5 866.2L606.1 866.2L600.7 857.7L597.9 845.8L599.3 844.7ZM672.8 922.1L685.5 923.8L677.6 925.0L672.8 922.1ZM685.2 917.2L673.2 918.0L666.0 915.6L685.2 917.2ZM675.4 913.2L668.5 913.1L666.9 912.2L667.4 909.9L676.4 910.6L677.8 911.6L675.4 913.2ZM627.5 861.1L624.7 861.9L619.2 858.1L621.8 853.4L627.5 861.1ZM636.9 881.2L630.4 876.7L626.2 870.1L636.9 881.2ZM620.5 871.5L620.4 872.7L618.9 871.2L616.3 863.9L616.5 855.5L619.7 861.6L620.5 871.5ZM715.6 932.9L717.8 936.8L700.6 926.5L681.9 920.9L686.0 920.3L698.2 925.0L696.7 923.6L699.9 923.2L715.6 932.9Z"],[0,"M942.3 918.1L931.4 922.0L923.6 918.0L909.7 924.9L904.2 934.1L899.2 934.7L901.7 945.3L897.1 948.6L881.5 953.6L874.8 950.8L869.7 952.0L861.9 946.9L851.9 949.4L851.1 951.7L842.5 955.4L825.7 959.5L826.0 946.5L821.0 939.0L814.6 936.4L808.1 930.5L811.8 925.9L809.0 920.3L808.8 913.4L814.2 911.3L819.2 900.8L806.8 891.9L802.7 884.0L802.9 876.7L806.7 874.0L808.4 868.5L816.4 872.5L813.4 877.1L815.0 880.5L821.8 878.3L874.5 876.1L881.3 871.8L889.0 862.5L907.6 853.6L916.1 856.6L923.5 857.2L926.6 855.5L931.4 859.9L935.6 860.6L944.0 859.7L945.0 867.4L943.6 871.4L936.0 872.8L932.7 880.4L934.5 894.3L926.9 905.1L932.8 907.7L942.3 918.1Z"],[0,"M730.2 857.2L726.5 874.3L738.0 883.3L737.4 885.2L730.5 886.6L736.9 894.3L737.0 897.8L725.0 901.1L727.4 908.4L723.2 907.1L719.4 911.1L718.7 917.7L714.7 919.9L717.9 930.1L715.6 932.9L699.9 923.2L694.7 922.5L696.1 920.2L687.1 911.3L686.4 906.8L681.8 904.9L662.6 886.7L657.5 874.3L648.7 866.9L650.0 852.9L654.7 853.1L660.9 858.5L665.9 851.6L671.8 851.8L674.5 849.1L679.4 852.1L688.0 853.2L691.3 851.5L695.1 854.0L699.0 851.6L714.2 852.4L717.5 857.3L721.0 858.6L730.2 857.2Z"],[0,"M409.2 649.4L412.1 650.7L415.0 647.2L417.4 649.1L420.1 647.2L421.6 650.1L425.4 648.4L428.5 654.8L433.8 655.1L440.3 660.8L435.8 669.4L437.7 672.3L442.6 673.0L447.1 678.3L445.8 680.5L448.9 683.1L449.1 687.4L445.0 689.8L443.5 693.2L440.8 691.5L435.4 699.0L434.7 702.5L437.5 708.0L435.3 711.3L429.4 711.6L425.2 705.9L417.0 701.6L417.2 689.9L411.0 695.4L403.4 694.7L404.4 685.6L400.1 682.2L394.7 682.6L393.4 676.9L387.2 674.4L384.8 666.2L379.1 667.7L374.9 661.8L374.4 654.6L389.3 648.3L391.9 647.8L393.0 652.1L396.1 651.2L402.2 654.4L409.2 649.4Z"],[0,"M946.3 582.8L933.6 587.1L929.0 594.3L927.2 604.7L931.0 611.7L930.1 615.0L925.5 614.1L921.0 610.3L906.1 617.1L899.5 610.6L893.8 618.3L890.5 615.5L882.0 615.3L879.0 617.6L875.8 617.2L873.5 621.4L872.7 618.5L864.9 619.4L860.9 615.2L823.6 616.4L806.4 621.8L800.4 631.7L794.9 631.0L793.1 632.3L793.5 635.2L791.4 629.3L791.8 618.6L781.3 612.2L784.7 604.3L792.3 598.3L793.1 594.7L790.2 584.1L778.9 559.1L791.9 556.6L794.6 558.0L802.5 554.0L803.4 548.3L806.7 548.1L813.3 541.6L815.0 545.6L819.4 544.9L818.8 541.7L814.7 540.1L816.5 532.2L815.8 523.5L816.7 520.5L821.9 516.8L822.4 512.7L828.7 511.3L830.8 506.2L824.7 505.1L825.0 494.5L831.9 487.7L841.3 486.7L841.7 482.9L846.9 474.5L848.8 473.7L852.4 475.9L856.4 473.6L861.5 477.4L865.0 473.9L869.8 474.5L872.2 475.8L872.4 479.9L875.4 482.5L882.1 475.5L887.2 474.2L901.1 479.6L902.0 489.1L906.8 495.4L905.9 504.5L913.5 507.7L913.3 512.2L921.7 519.8L930.7 522.8L931.3 530.0L939.6 528.6L944.9 530.0L946.6 534.4L952.1 537.1L952.8 539.6L944.7 550.2L939.2 551.2L935.1 549.2L930.5 550.7L929.1 557.0L937.0 563.4L941.0 577.2L946.3 582.8Z"],[0,"M510.3 788.2L512.6 782.0L510.5 780.1L515.4 778.6L524.9 785.6L524.5 788.3L528.6 785.6L530.2 779.7L539.6 780.9L543.2 785.0L548.7 784.1L557.8 779.1L567.9 777.9L568.4 774.8L574.3 777.3L578.7 776.3L581.4 780.3L585.8 782.3L586.6 776.6L583.2 774.5L584.3 769.1L580.1 763.3L581.3 760.5L593.1 754.0L595.3 746.9L600.4 748.0L602.1 740.8L607.2 745.9L620.8 745.6L622.6 740.8L625.4 739.9L626.6 732.5L644.3 736.1L649.3 739.3L655.9 739.5L659.5 737.4L666.8 739.9L668.5 743.2L667.1 750.0L673.9 761.8L671.7 767.3L672.8 771.4L666.8 772.7L662.5 770.7L659.0 773.4L663.8 775.2L664.7 777.4L663.8 780.3L660.0 782.1L661.1 794.1L652.1 800.3L650.7 805.7L646.4 804.9L639.4 807.8L627.4 809.1L620.1 815.9L574.4 808.1L567.3 799.8L567.6 795.1L559.0 798.2L547.4 798.4L541.9 804.7L530.7 802.0L527.9 797.8L523.1 801.9L517.6 799.0L516.9 796.8L511.2 795.0L510.3 788.2Z"],[0,"M321.6 924.7L315.3 926.0L315.5 920.9L317.4 919.6L322.1 921.5L321.6 924.7Z"],[0,"M475.8 1116.2L476.4 1119.5L465.8 1129.0L469.2 1133.9L465.8 1151.7L468.9 1170.8L464.4 1185.5L460.9 1190.7L453.1 1195.2L450.5 1200.0L444.0 1205.1L443.2 1212.9L448.6 1231.0L458.6 1238.3L463.9 1254.7L482.8 1270.4L494.3 1328.8L488.3 1332.2L497.2 1347.5L502.0 1364.1L501.4 1381.4L503.8 1405.8L498.6 1419.9L502.5 1435.1L502.1 1441.8L501.3 1444.3L490.4 1450.8L488.2 1456.5L504.7 1481.0L505.3 1481.0L511.9 1481.0L516.0 1481.0L524.7 1481.0L549.2 1481.0L562.9 1481.0L499.7 1481.0L424.3 1481.0L371.2 1481.0L291.7 1481.0L285.3 1481.0L290.5 1481.0L289.9 1481.0L283.7 1481.0L265.9 1481.0L260.6 1481.0L251.7 1481.0L244.5 1481.0L242.7 1481.0L229.9 1481.0L230.1 1481.0L126.2 1481.0L-28.8 1345.3L-19.5 1302.2L12.1 1288.9L17.8 1289.0L28.1 1284.4L42.2 1289.2L45.9 1287.2L48.0 1282.5L61.1 1285.2L77.0 1284.8L85.6 1279.9L93.1 1271.9L111.9 1268.4L122.3 1263.7L130.2 1264.3L132.9 1260.9L127.9 1255.7L130.6 1241.3L141.2 1242.0L153.3 1240.2L158.0 1233.6L170.1 1233.9L203.0 1240.5L203.6 1233.2L208.9 1229.9L200.0 1218.3L196.4 1200.5L198.9 1193.0L197.7 1185.8L199.8 1173.5L198.5 1167.1L200.5 1163.4L198.1 1159.4L200.2 1155.1L192.6 1146.7L191.0 1142.1L198.9 1143.8L205.5 1142.2L222.5 1132.4L240.9 1126.3L250.5 1128.8L261.2 1119.9L286.9 1112.1L321.4 1114.1L331.7 1109.4L345.8 1110.7L352.7 1108.2L377.8 1110.7L390.9 1119.8L411.2 1114.6L422.5 1108.4L424.6 1111.1L433.5 1114.4L441.5 1113.4L440.9 1109.4L446.7 1110.8L458.6 1117.9L475.8 1116.2Z"],[0,"M738.8 952.9L738.7 946.5L736.5 943.4L745.0 927.3L747.6 932.6L753.8 929.7L758.6 935.8L765.8 940.4L768.1 948.3L766.2 961.2L768.0 969.0L774.4 979.3L779.9 979.5L783.2 988.1L781.7 992.4L778.4 994.3L775.9 1005.1L767.9 1010.4L770.2 1015.8L768.3 1016.2L766.3 1021.0L761.1 1019.8L756.4 1009.6L747.0 1005.2L742.5 999.3L745.8 999.1L742.1 991.2L744.4 982.3L742.4 966.8L745.0 959.6L744.6 955.0L738.8 952.9Z"]]}};var Gt=(s,e=document)=>e.querySelector(s);function G(s,e,...t){let n=document.createElement(s);if(e)for(let i in e){let r=e[i];r==null||r===!1||(i==="class"?n.className=r:i==="style"?n.style.cssText=r:i.startsWith("on")?n.addEventListener(i.slice(2),r):i==="svg"?n.innerHTML=r:n.setAttribute(i,r===!0?"":r))}for(let i of t.flat(9))i!=null&&i!==!1&&n.append(i.nodeType?i:String(i));return n}var jr=s=>`img/f/${s}.webp`,M1=['<svg viewBox="0 0 64 64"><path d="M32 5l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2z"/></svg>','<svg viewBox="0 0 64 64"><path d="M32 4 12 28h9L8 46h20v14h8V46h20L43 28h9z"/></svg>','<svg viewBox="0 0 64 64"><path d="M3 56 25 14l11 20 7-11 18 33z"/></svg>','<svg viewBox="0 0 64 64"><path d="M42 6a27 27 0 1 0 16 38A23 23 0 0 1 42 6z"/></svg>','<svg viewBox="0 0 64 64"><path d="M32 57C4 38 6 12 21 12c6 0 9 4 11 8 2-4 5-8 11-8 15 0 17 26-11 45z"/></svg>','<svg viewBox="0 0 64 64"><path d="M32 6c9 11 18 20 18 32a18 18 0 0 1-36 0C14 26 23 17 32 6z"/></svg>','<svg viewBox="0 0 64 64"><path d="M32 5 59 32 32 59 5 32z"/></svg>'],b1=["#c93a55","#0f8292","#b8740c","#6b4fc4","#2e7d4b","#b0467f","#3a62b8"],yn=s=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${s}"/></svg>`,Sh={blitz:yn("M36 6 14 36h16l-4 22 24-32H33z"),regler:yn("M6 20h52M6 44h52M22 12v16M42 36v16"),auge:yn("M4 32q28-36 56 0-28 36-56 0zM32 23a9 9 0 1 1 0 18 9 9 0 0 1 0-18"),stift:yn("M10 54l4-14L44 10l10 10-30 30zM38 16l10 10"),leute:yn("M22 28a9 9 0 1 0 0-18 9 9 0 0 0 0 18M6 52q0-16 16-16t16 16M44 28a7 7 0 1 0-3-13M44 36q14 0 14 14"),note:yn("M22 48V14l30-6v34M22 48a7 6 0 1 1-14 0 7 6 0 0 1 14 0M52 42a7 6 0 1 1-14 0 7 6 0 0 1 14 0"),maske:yn("M8 16q24 8 48 0 2 36-24 42Q6 52 8 16zM18 30q6-5 10 0M36 30q4-5 10 0M22 42q10 8 20 0"),pin:yn("M32 58Q12 36 12 25a20 20 0 0 1 40 0q0 11-20 33zM32 18a7 7 0 1 1 0 14 7 7 0 0 1 0-14"),seil:yn("M4 32h56M20 24v16M44 24v16M32 14v14M32 14l10 5-10 5"),liste:yn("M26 14h32M26 32h32M26 50h32M8 12l4-3v11M7 28q8-4 7 2l-7 7h8M8 45h7l-4 4q6 2 1 6H7"),lupe:yn("M28 10a18 18 0 1 1 0 36 18 18 0 0 1 0-36M42 42l16 16"),gipfel:yn("M4 56 26 16l12 22 7-11 15 29zM26 16V4M20 9h12")},wh=["\u{1F44F}","\u{1F602}","\u2764\uFE0F","\u{1F62E}","\u{1F389}","\u{1F648}"],bh=Math.PI/180;function S1(s,e,t){let n=t.P,i=(s-n.lon)*bh,r=e*bh,a=n.lat*bh,o=Math.sqrt(2/(1+Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(i))),l=n.W/(n.x1-n.x0);return[(o*Math.cos(r)*Math.sin(i)-n.x0)*l,(-o*(Math.cos(a)*Math.sin(r)-Math.sin(a)*Math.cos(r)*Math.cos(i))-n.y0)*l]}function w1(s){return`<svg viewBox="0 0 1000 ${s.P.H}" preserveAspectRatio="xMidYMid meet">${s.s.map(([e,t],n,i)=>`<path class="${e||!i.some(r=>r[0])?"hl":"nb"}" d="${t}"/>`).join("")}</svg>`}var y1=["#20264d","#d23b4e","#2476d2","#1f9358","#f0a01e","#8a5a34","#ffffff"];function Qr(s,e){let t=s.getContext("2d"),n=s.width;t.fillStyle="#fffaf0",t.fillRect(0,0,n,n),t.lineCap=t.lineJoin="round";for(let i of e||[]){t.strokeStyle=y1[i[0]]||y1[0],t.fillStyle=t.strokeStyle,t.lineWidth=(i[1]||6)/255*n;let r=n/255;if(i.length<6){t.beginPath(),t.arc(i[2]*r,i[3]*r,t.lineWidth/2,0,7),t.fill();continue}t.beginPath(),t.moveTo(i[2]*r,i[3]*r);for(let a=4;a<i.length-2;a+=2)t.quadraticCurveTo(i[a]*r,i[a+1]*r,(i[a]+i[a+2])/2*r,(i[a+1]+i[a+3])/2*r);t.lineTo(i[i.length-2]*r,i[i.length-1]*r),t.stroke()}}async function Th(){let s=null,e=async()=>{try{document.visibilityState==="visible"&&navigator.wakeLock&&(!s||s.released)&&(s=await navigator.wakeLock.request("screen"))}catch{}};return e(),document.addEventListener("visibilitychange",e),e}var xi={g(s){try{return JSON.parse(localStorage.getItem("gr."+s))}catch{return null}},s(s,e){try{e===null?localStorage.removeItem("gr."+s):localStorage.setItem("gr."+s,JSON.stringify(e))}catch{}}};var js=function(s,e){let i=s,r=ea[e],a=null,o=0,l=null,c=[],h={},u=function(p,_){o=i*4+17,a=(function(w){let b=new Array(w);for(let C=0;C<w;C+=1){b[C]=new Array(w);for(let D=0;D<w;D+=1)b[C][D]=null}return b})(o),d(0,0),d(o-7,0),d(0,o-7),x(),L(),g(p,_),i>=7&&m(p),l==null&&(l=A(i,r,c)),S(l,_)},d=function(p,_){for(let w=-1;w<=7;w+=1)if(!(p+w<=-1||o<=p+w))for(let b=-1;b<=7;b+=1)_+b<=-1||o<=_+b||(0<=w&&w<=6&&(b==0||b==6)||0<=b&&b<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=b&&b<=4?a[p+w][_+b]=!0:a[p+w][_+b]=!1)},f=function(){let p=0,_=0;for(let w=0;w<8;w+=1){u(!0,w);let b=ki.getLostPoint(h);(w==0||p>b)&&(p=b,_=w)}return _},L=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},x=function(){let p=ki.getPatternPosition(i);for(let _=0;_<p.length;_+=1)for(let w=0;w<p.length;w+=1){let b=p[_],C=p[w];if(a[b][C]==null)for(let D=-2;D<=2;D+=1)for(let I=-2;I<=2;I+=1)D==-2||D==2||I==-2||I==2||D==0&&I==0?a[b+D][C+I]=!0:a[b+D][C+I]=!1}},m=function(p){let _=ki.getBCHTypeNumber(i);for(let w=0;w<18;w+=1){let b=!p&&(_>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=b}for(let w=0;w<18;w+=1){let b=!p&&(_>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=b}},g=function(p,_){let w=r<<3|_,b=ki.getBCHTypeInfo(w);for(let C=0;C<15;C+=1){let D=!p&&(b>>C&1)==1;C<6?a[C][8]=D:C<8?a[C+1][8]=D:a[o-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!p&&(b>>C&1)==1;C<8?a[8][o-C-1]=D:C<9?a[8][15-C-1+1]=D:a[8][15-C-1]=D}a[o-8][8]=!p},S=function(p,_){let w=-1,b=o-1,C=7,D=0,I=ki.getMaskFunction(_);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let z=0;z<2;z+=1)if(a[b][O-z]==null){let W=!1;D<p.length&&(W=(p[D]>>>C&1)==1),I(b,O-z)&&(W=!W),a[b][O-z]=W,C-=1,C==-1&&(D+=1,C=7)}if(b+=w,b<0||o<=b){b-=w,w=-w;break}}},T=function(p,_){let w=0,b=0,C=0,D=new Array(_.length),I=new Array(_.length);for(let B=0;B<_.length;B+=1){let Y=_[B].dataCount,X=_[B].totalCount-Y;b=Math.max(b,Y),C=Math.max(C,X),D[B]=new Array(Y);for(let ze=0;ze<D[B].length;ze+=1)D[B][ze]=255&p.getBuffer()[ze+w];w+=Y;let ne=ki.getErrorCorrectPolynomial(X),we=ta(D[B],ne.getLength()-1).mod(ne);I[B]=new Array(ne.getLength()-1);for(let ze=0;ze<I[B].length;ze+=1){let J=ze+we.getLength()-I[B].length;I[B][ze]=J>=0?we.getAt(J):0}}let O=0;for(let B=0;B<_.length;B+=1)O+=_[B].totalCount;let z=new Array(O),W=0;for(let B=0;B<b;B+=1)for(let Y=0;Y<_.length;Y+=1)B<D[Y].length&&(z[W]=D[Y][B],W+=1);for(let B=0;B<C;B+=1)for(let Y=0;Y<_.length;Y+=1)B<I[Y].length&&(z[W]=I[Y][B],W+=1);return z},A=function(p,_,w){let b=T1.getRSBlocks(p,_),C=A1();for(let I=0;I<w.length;I+=1){let O=w[I];C.put(O.getMode(),4),C.put(O.getLength(),ki.getLengthInBits(O.getMode(),p)),O.write(C)}let D=0;for(let I=0;I<b.length;I+=1)D+=b[I].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return T(C,b)};h.addData=function(p,_){_=_||"Byte";let w=null;switch(_){case"Numeric":w=F3(p);break;case"Alphanumeric":w=B3(p);break;case"Byte":w=O3(p);break;case"Kanji":w=k3(p);break;default:throw"mode:"+_}c.push(w),l=null},h.isDark=function(p,_){if(p<0||o<=p||_<0||o<=_)throw p+","+_;return a[p][_]},h.getModuleCount=function(){return o},h.make=function(){if(i<1){let p=1;for(;p<40;p++){let _=T1.getRSBlocks(p,r),w=A1();for(let C=0;C<c.length;C++){let D=c[C];w.put(D.getMode(),4),w.put(D.getLength(),ki.getLengthInBits(D.getMode(),p)),D.write(w)}let b=0;for(let C=0;C<_.length;C++)b+=_[C].dataCount;if(w.getLengthInBits()<=b*8)break}i=p}u(!1,f())},h.createTableTag=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+_+"px;",w+='">',w+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){w+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+p+"px;",w+=" height: "+p+"px;",w+=" background-color: ",w+=h.isDark(b,C)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},h.createSvgTag=function(p,_,w,b){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,_=C.margin,w=C.alt,b=C.title),p=p||2,_=typeof _>"u"?p*4:_,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let D=h.getModuleCount()*p+_*2,I,O,z,W,B="",Y;for(Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",B+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',B+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',B+=' viewBox="0 0 '+D+" "+D+'" ',B+=' preserveAspectRatio="xMinYMin meet"',B+=b.text||w.text?' role="img" aria-labelledby="'+R([b.id,w.id].join(" ").trim())+'"':"",B+=">",B+=b.text?'<title id="'+R(b.id)+'">'+R(b.text)+"</title>":"",B+=w.text?'<description id="'+R(w.id)+'">'+R(w.text)+"</description>":"",B+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',B+='<path d="',z=0;z<h.getModuleCount();z+=1)for(W=z*p+_,I=0;I<h.getModuleCount();I+=1)h.isDark(z,I)&&(O=I*p+_,B+="M"+O+","+W+Y);return B+='" stroke="transparent" fill="black"/>',B+="</svg>",B},h.createDataURL=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let w=h.getModuleCount()*p+_*2,b=_,C=w-_;return H3(w,w,function(D,I){if(b<=D&&D<C&&b<=I&&I<C){let O=Math.floor((D-b)/p),z=Math.floor((I-b)/p);return h.isDark(z,O)?0:1}else return 1})},h.createImgTag=function(p,_,w){p=p||2,_=typeof _>"u"?p*4:_;let b=h.getModuleCount()*p+_*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,_),C+='"',C+=' width="',C+=b,C+='"',C+=' height="',C+=b,C+='"',w&&(C+=' alt="',C+=R(w),C+='"'),C+="/>",C};let R=function(p){let _="";for(let w=0;w<p.length;w+=1){let b=p.charAt(w);switch(b){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=b;break}}return _},M=function(p){p=typeof p>"u"?2:p;let w=h.getModuleCount()*1+p*2,b=p,C=w-p,D,I,O,z,W,B={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(D=0;D<w;D+=2){for(O=Math.floor((D-b)/1),z=Math.floor((D+1-b)/1),I=0;I<w;I+=1)W="\u2588",b<=I&&I<C&&b<=D&&D<C&&h.isDark(O,Math.floor((I-b)/1))&&(W=" "),b<=I&&I<C&&b<=D+1&&D+1<C&&h.isDark(z,Math.floor((I-b)/1))?W+=" ":W+="\u2588",X+=p<1&&D+1>=C?Y[W]:B[W];X+=`
`}return w%2&&p>0?X.substring(0,X.length-w-1)+Array(w+1).join("\u2580"):X.substring(0,X.length-1)};return h.createASCII=function(p,_){if(p=p||1,p<2)return M(_);p-=1,_=typeof _>"u"?p*2:_;let w=h.getModuleCount()*p+_*2,b=_,C=w-_,D,I,O,z,W=Array(p+1).join("\u2588\u2588"),B=Array(p+1).join("  "),Y="",X="";for(D=0;D<w;D+=1){for(O=Math.floor((D-b)/p),X="",I=0;I<w;I+=1)z=1,b<=I&&I<C&&b<=D&&D<C&&h.isDark(O,Math.floor((I-b)/p))&&(z=0),X+=z?W:B;for(O=0;O<p;O+=1)Y+=X+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(p,_){_=_||2;let w=h.getModuleCount();for(let b=0;b<w;b++)for(let C=0;C<w;C++)p.fillStyle=h.isDark(b,C)?"black":"white",p.fillRect(C*_,b*_,_,_)},h};js.stringToBytes=function(s){let e=[];for(let t=0;t<s.length;t+=1){let n=s.charCodeAt(t);e.push(n&255)}return e};js.createStringToBytes=function(s,e){let t=(function(){let i=G3(s),r=function(){let l=i.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=i.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;o[d]=f,a+=1}if(a!=e)throw a+" != "+e;return o})(),n=63;return function(i){let r=[];for(let a=0;a<i.length;a+=1){let o=i.charCodeAt(a);if(o<128)r.push(o);else{let l=t[i.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Yt={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ea={L:1,M:0,Q:3,H:2},Oi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ki=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,i={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return i.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return(a<<10|o)^n},i.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return a<<12|o},i.getPatternPosition=function(a){return s[a-1]},i.getMaskFunction=function(a){switch(a){case Oi.PATTERN000:return function(o,l){return(o+l)%2==0};case Oi.PATTERN001:return function(o,l){return o%2==0};case Oi.PATTERN010:return function(o,l){return l%3==0};case Oi.PATTERN011:return function(o,l){return(o+l)%3==0};case Oi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Oi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Oi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Oi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let o=ta([1],0);for(let l=0;l<a;l+=1)o=o.multiply(ta([1,zi.gexp(l)],0));return o},i.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Yt.MODE_NUMBER:return 10;case Yt.MODE_ALPHA_NUM:return 9;case Yt.MODE_8BIT_BYTE:return 8;case Yt.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Yt.MODE_NUMBER:return 12;case Yt.MODE_ALPHA_NUM:return 11;case Yt.MODE_8BIT_BYTE:return 16;case Yt.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Yt.MODE_NUMBER:return 14;case Yt.MODE_ALPHA_NUM:return 13;case Yt.MODE_8BIT_BYTE:return 16;case Yt.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},i.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1){let f=0,L=a.isDark(u,d);for(let x=-1;x<=1;x+=1)if(!(u+x<0||o<=u+x))for(let m=-1;m<=1;m+=1)d+m<0||o<=d+m||x==0&&m==0||L==a.isDark(u+x,d+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<o-1;u+=1)for(let d=0;d<o-1;d+=1){let f=0;a.isDark(u,d)&&(f+=1),a.isDark(u+1,d)&&(f+=1),a.isDark(u,d+1)&&(f+=1),a.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(u,d)&&!a.isDark(u,d+1)&&a.isDark(u,d+2)&&a.isDark(u,d+3)&&a.isDark(u,d+4)&&!a.isDark(u,d+5)&&a.isDark(u,d+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,u)&&!a.isDark(d+1,u)&&a.isDark(d+2,u)&&a.isDark(d+3,u)&&a.isDark(d+4,u)&&!a.isDark(d+5,u)&&a.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1)a.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},i})(),zi=(function(){let s=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)e[s[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},t})(),ta=function(s,e){if(typeof s.length>"u")throw s.length+"/"+e;let t=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+e);for(let a=0;a<s.length-i;a+=1)r[a]=s[a+i];return r})(),n={};return n.getAt=function(i){return t[i]},n.getLength=function(){return t.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<i.getLength();o+=1)r[a+o]^=zi.gexp(zi.glog(n.getAt(a))+zi.glog(i.getAt(o)));return ta(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=zi.glog(n.getAt(0))-zi.glog(i.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<i.getLength();o+=1)a[o]^=zi.gexp(zi.glog(i.getAt(o))+r);return ta(a,0).mod(i)},n},T1=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(i,r){let a={};return a.totalCount=i,a.dataCount=r,a},t={},n=function(i,r){switch(r){case ea.L:return s[(i-1)*4+0];case ea.M:return s[(i-1)*4+1];case ea.Q:return s[(i-1)*4+2];case ea.H:return s[(i-1)*4+3];default:return}};return t.getRSBlocks=function(i,r){let a=n(i,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],u=a[c*3+1],d=a[c*3+2];for(let f=0;f<h;f+=1)l.push(e(u,d))}return l},t})(),A1=function(){let s=[],e=0,t={};return t.getBuffer=function(){return s},t.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},t.put=function(n,i){for(let r=0;r<i;r+=1)t.putBit((n>>>i-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let i=Math.floor(e/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>e%8),e+=1},t},F3=function(s){let e=Yt.MODE_NUMBER,t=s,n={};n.getMode=function(){return e},n.getLength=function(a){return t.length},n.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(i(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(i(o.substring(l,l+1)),4):o.length-l==2&&a.put(i(o.substring(l,l+2)),7))};let i=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},B3=function(s){let e=Yt.MODE_ALPHA_NUM,t=s,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let a=t,o=0;for(;o+1<a.length;)r.put(i(a.charAt(o))*45+i(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(i(a.charAt(o)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},O3=function(s){let e=Yt.MODE_8BIT_BYTE,t=s,n=js.stringToBytes(s),i={};return i.getMode=function(){return e},i.getLength=function(r){return n.length},i.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},i},k3=function(s){let e=Yt.MODE_KANJI,t=s,n=js.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(i.length/2)},r.write=function(a){let o=i,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},E1=function(){let s=[],e={};return e.writeByte=function(t){s.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,i){n=n||0,i=i||t.length;for(let r=0;r<i;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return s},e.toString=function(){let t="";t+="[";for(let n=0;n<s.length;n+=1)n>0&&(t+=","),t+=s[n];return t+="]",t},e},z3=function(){let s=0,e=0,t=0,n="",i={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return i.writeByte=function(o){for(s=s<<8|o&255,e+=8,t+=1;e>=6;)r(s>>>e-6),e-=6},i.flush=function(){if(e>0&&(r(s<<6-e),s=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)n+="="}},i.toString=function(){return n},i},G3=function(s){let e=s,t=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(t>=e.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=e.charAt(t);if(t+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),i+=6}let o=n>>>i-8&255;return i-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},V3=function(s,e){let t=s,n=e,i=new Array(s*e),r={};r.setPixel=function(c,h,u){i[h*t+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,u=o(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,u=0,d=0,f={};return f.write=function(L,x){if(L>>>x)throw"length over";for(;u+x>=8;)h.writeByte(255&(L<<u|d)),x-=8-u,L>>>=8-u,d=0,u=0;d=L<<u|d,u=u+x},f.flush=function(){u>0&&h.writeByte(d)},f},o=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let S=0;S<h;S+=1)f.add(String.fromCharCode(S));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let L=E1(),x=a(L);x.write(h,d);let m=0,g=String.fromCharCode(i[m]);for(m+=1;m<i.length;){let S=String.fromCharCode(i[m]);m+=1,f.contains(g+S)?g=g+S:(x.write(f.indexOf(g),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(g+S)),g=S)}return x.write(f.indexOf(g),d),x.write(u,d),x.flush(),L.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},H3=function(s,e,t){let n=V3(s,e);for(let o=0;o<e;o+=1)for(let l=0;l<s;l+=1)n.setPixel(l,o,t(l,o));let i=E1();n.write(i);let r=z3(),a=i.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},R1=js,B6=js.stringToBytes;var D1=Gt("#b"),ot=new yl,Qn=Date.now(),me=null,ti,Mn,re,vi=!1,C1=new URLSearchParams(location.search),N1=()=>{let s=Math.min(innerWidth/1920,innerHeight/1080);D1.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`,me&&me.groesse()};addEventListener("resize",N1);var Rh=()=>location.href.replace(/[#?].*$/,"").replace(/[^/]*$/,"")+"#"+ti.G,W3=()=>location.href.replace(/[#?].*$/,"").replace(/[^/]*$/,"").replace(/^https?:\/\//,"").replace(/\/$/,"");function U1(s){let e=R1(0,"M");e.addData(Rh()),e.make();let t=e.getModuleCount(),n="";for(let i=0;i<t;i++)for(let r=0;r<t;r++)e.isDark(i,r)&&(n+=`M${r} ${i}h1v1h-1z`);return G("div",{class:"qr",style:`width:${s}px;height:${s}px`,svg:`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#10183c" d="${n}"/></svg>`})}var F1=()=>ti.code.slice(0,3)+" "+ti.code.slice(3),Dl=Gt("#s"),Gi=Gt("#kopf"),ni=Gt("#fuss"),bn=Gt("#meld"),dt=s=>re.P.find(e=>e.id===s),Bn=(s,e="")=>G("span",{class:"po "+e},G("img",{src:jr(s.fig),alt:""})),Ch=()=>dt(re.G.host);function ei(s){document.body.classList.toggle("dunkel",!!s),me&&(me.dunkel=!!s)}function an(...s){Dl.replaceChildren(...s.flat().filter(Boolean))}var Ih=[],Sn=(s,e)=>Ih.push(setTimeout(s,e)),Qs=()=>{Ih.forEach(clearTimeout),Ih=[]};function X3(s,e,t,n,i){let r=performance.now(),a=()=>{let o=Math.min(1,(performance.now()-r)/n),l=1-(1-o)**3;s.textContent=i(o<1?e+(t-e)*l:t),o<1&&s.isConnected&&requestAnimationFrame(a)};a(),setTimeout(()=>s.textContent=i(t),n+40)}var Ye={};function Rl(){let s=re.G.cur;if(!s||!re.q){Gi.replaceChildren(),Ye.zeit=null;return}let e=ls[s.art];Gi.replaceChildren(G("div",{class:"art"},G("i",{svg:Sh[e.i]}),e.t,s.fr.length>1?G("small",null,`${s.nr} von ${s.fr.length}`):null,re.q.mal===2?G("b",null,"z\xE4hlt doppelt"):null),Ye.uhr=G("div",{class:"uhr"},Ye.zeit=G("b"),G("div",{class:"balken"},Ye.balk=G("i"))))}function cs(){if(ni.replaceChildren(),Ye.po={},!re.q)return;let s=re.P.length;ni.style.setProperty("--g",(s>24?50:s>20?56:s>14?66:76)+"px");for(let e of re.P){let t=Bn(e,"kl");t.classList.toggle("weg",!re.on(e)),Ye.po[e.id]=t,ni.append(t),re.A[e.id]&&t.classList.add("ok")}ni.append(Ye.fz=G("span",{class:"fz"})),Ph()}var Ph=()=>{if(!Ye.fz||!re.q)return;let s=re.erwartet().length,e=Object.keys(re.A).filter(t=>re.q.k!=="malen"||re.A[t].fertig).length;Ye.fz.textContent=re.G.ph==="antwort"?`${e} von ${Math.max(s,e)} fertig`:""},rn=(s,e="")=>G("div",{class:"frage "+e+(s.length>75?" lang":"")},s);function Cl(s,e){document.body.classList.toggle("blo",!!(e&&s.bl));let t=s.opts.length;return G("div",{class:"opts n"+t+(s.bl||t>4?" viel":"")},s.opts.map((n,i)=>{let r=e&&s._z?s._z[i]:null,a=G("div",{class:"opt"+(n.length>26?" lg":"")+(e?i===s.lo?" wahr":" aus":""),style:"--f:"+b1[i]},G("i",{svg:M1[i]}),G("span",null,n));if(e)if(s.bl){let o=s._w[i];a.append(G("em",null,o===null?"Die Wahrheit!":o.length?"von "+o.map(l=>dt(l)?.name).filter(Boolean).join(" & "):"vom Spiel erfunden")),r.length&&a.append(G("span",{class:"wer"},r.slice(0,8).map(l=>dt(l)&&Bn(dt(l),"mi")),r.length>8?"+"+(r.length-8):null))}else a.append(G("b",{class:"z"},r));return a}))}var er=null;function Z3(s){let e=G("canvas",{width:1120,height:700,class:"nebel"}),t=e.getContext("2d"),n=new Image;n.src="img/"+s.bild;let i=document.createElement("canvas"),r=i.getContext("2d"),a={cv:e,klar:!1},o=-1;return a.iv=setInterval(()=>{if(!e.isConnected&&a.war)return clearInterval(a.iv);if(a.war=e.isConnected,!n.complete||!n.naturalWidth)return;let l=re.G,c=a.klar||l.ph==="loesung"?1:l.ph==="antwort"?1-l.left/l.dur:0;c=Math.min(1,c*1.12);let h=c>=1?1120:Math.round(5*Math.pow(46,c));if(h===o)return;if(o=h,t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",h>=1120){t.drawImage(n,0,0,1120,700);return}let u=Math.max(3,Math.round(h*.625));i.width=h,i.height=u,r.imageSmoothingQuality="high",r.drawImage(n,0,0,h,u),t.drawImage(i,0,0,1120,700)},90),a}var Ah={wahl(s,e){return s.bild?((!er||er.q!==s)&&(er=Z3(s),er.q=s),[G("div",{class:"zwei"},G("div",{class:"rahmen"},er.cv),G("div",{class:"re"},rn(s.q,"kl"),Cl(s,e)))]):s.lied?[rn(s.q),G("div",{class:"wellen"},Array.from({length:23},(t,n)=>G("i",{style:`animation-delay:${-n*.13}s;--h:${30+n*37%70}%`}))),Cl(s,e)]:s.kim?[G("div",{class:"zwei"},G("div",{class:"kim"},B1(s,e)),G("div",{class:"re"},rn(s.q,"kl"),Cl(s,e)))]:[s.b&&G("div",{class:"bereich"},s.b),s.bl&&G("div",{class:"bereich"},"Was ist die Wahrheit?"),rn(s.q),Cl(s,e)]},ja(s,e){let t=[0,1].map(a=>re.P.filter(o=>o.team===a)),n=Math.max(-1,Math.min(1,re.G.seil/2.6)),i=G("div",{class:"seil"},G("div",{class:"st"}),Ye.kn=G("div",{class:"kn"})),r=Ye.knx||0;return Ye.kn.style.left=50+r*42+"%",setTimeout(()=>{Ye.kn.style.left=50+n*42+"%"},60),Ye.knx=n,[G("div",{class:"teams"},t.map((a,o)=>G("div",{class:"team t"+o},G("h3",null,o?"Team Blau":"Team Gold"),G("div",null,a.map(l=>Bn(l,"mi")))))),i,rn(s.q),G("div",{class:"opts n2"},s.opts.map((a,o)=>G("div",{class:"opt"+(e?o===s.lo?" wahr":" aus":""),style:"--f:"+(o?"#c93a55":"#2e7d4b")},G("i",{svg:o?'<svg viewBox="0 0 64 64"><path d="M14 6 32 24 50 6l8 8-18 18 18 18-8 8-18-18-18 18-8-8 18-18L6 14z"/></svg>':'<svg viewBox="0 0 64 64"><path d="M24 54 4 33l9-9 11 12L51 9l9 9z"/></svg>'}),G("span",null,a),e&&s._z?G("b",{class:"z"},s._z[o]):null)))]},regler(s,e){let t=i=>(i-s.min)/(s.max-s.min)*100,n=G("div",{class:"linie"},G("div",{class:"li"}),G("span",{class:"mn"},$s(s.min,s)),G("span",{class:"mx"},$s(s.max,s)));if(e){let i=s._e||[],r=[];i.slice().sort((l,c)=>l[1]-c[1]).forEach(([l,c])=>{let h=dt(l);if(!h)return;let u=t(c),d=0;for(;r[d]!==void 0&&u-r[d]<3.6;)d++;r[d]=u,d>5&&(d=5),n.append(G("div",{class:"tip",style:`left:${u}%;bottom:${22+d*66}px`},Bn(h,"mi")))});let a=G("div",{class:"fahne",style:`left:${t(s.lo)}%`},Ye.fw=G("b",null,""));Sn(()=>{n.append(a),X3(Ye.fw,s.min,s.lo,1100,l=>$s(s.st<1?l:Math.round(l),s)),Sn(()=>ot.k("richtig"),1e3)},900);let o=i[0]&&dt(i[0][0]);Sn(()=>o&&n.after(G("div",{class:"bester"},Bn(o,"mi"),`${o.name} war am n\xE4chsten dran: ${$s(i[0][1],s)}`)),2300)}return[rn(s.q),n]},ordnen(s,e){if(!e)return[rn(s.q),G("div",{class:"karten"},s.opts.map((n,i)=>G("div",{class:"ka"},G("span",null,n))))];let t=G("div",{class:"karten"},s.lo.map((n,i)=>G("div",{class:"ka auf",style:`animation-delay:${i*.35}s`},G("b",null,i+1),G("span",null,s.opts[n]),G("small",null,s._a[i][1]))));return[rn(s.q),t,G("div",{class:"bester"},s._n?`${s._z} von ${s._n} hatten alles richtig.`:"")]},karte(s,e){let t=v1[s.m],n=G("div",{class:"land",svg:w1(t)});if(e){let r=n.firstChild,a="http://www.w3.org/2000/svg",o=(l,c)=>{let h=document.createElementNS(a,l);for(let u in c)h.setAttribute(u,c[u]);return r.append(h),h};(s._e||[]).forEach(([l,c,h])=>{let u=dt(l);u&&(o("circle",{cx:c,cy:h,r:33,class:"pk"}),o("image",{href:jr(u.fig),x:c-41,y:h-42,width:82,height:107,style:"clip-path:circle(31px at 41px 42px)"}))}),Sn(()=>{let[l,c]=S1(s.lo[1],s.lo[0],t);o("circle",{cx:l,cy:c,r:46,class:"ring"}),o("path",{d:`M${l} ${c}l-24-58a26 26 0 1 1 48 0z`,class:"ziel"}),ot.k("richtig")},900)}let i=e&&s._e&&s._e.length?s._e.slice(0,3).map(([r,,,a],o)=>dt(r)&&G("div",{class:"naeh",style:`animation-delay:${1.6+o*.3}s`},Bn(dt(r),"mi"),G("span",null,dt(r).name),G("b",null,a.toLocaleString("de-DE")+" km"))):null;return[G("div",{class:"zwei ka2"},G("div",{class:"li2"},rn(s.q),i||G("p",{class:"hin"},"Tippe am Handy auf die Karte. Beim ersten Tippen wird sie gr\xF6\xDFer.")),n)]},text(s){return[G("div",{class:"bereich"},"Erfinde eine falsche Antwort"),rn(s.q),G("p",{class:"hin gr"},"Schreib etwas, das die anderen glauben. Die Wahrheit kommt gleich dazu.")]},malen(s){Ye.wand={};let e=re.P.length,t=G("div",{class:"wand",style:`--s:${Math.max(4,Math.ceil(e/3),Math.ceil(Math.sqrt(e*2.1)))}`},re.P.map(n=>{let i=G("canvas",{width:240,height:240});return Qr(i,re.A[n.id]?re.A[n.id].v:[]),Ye.wand[n.id]=i,i}).sort((n,i)=>0));return[rn(s.q),t]},herzen(s,e){let t=s.n.length;return e?[rn("Die beliebtesten Bilder","kl"),G("div",{class:"sieger"},s.lo.length?s.lo.map(([n,i,r],a)=>{let o=G("canvas",{width:520,height:520});Qr(o,re.pics[n].d);let l=dt(r);return G("div",{class:"bi",style:`animation-delay:${(s.lo.length-1-a)*1.3}s;order:${a}`},o,G("div",null,l&&Bn(l,"mi"),G("span",null,l?l.name:""),G("b",null,"\u2665 "+i)))}):G("p",{class:"hin gr"},"Diesmal gab es keine Herzen. Sch\xF6n war es trotzdem."))]:[G("div",{class:"frage kl"},"Welche Bilder gefallen dir? Verteil am Handy bis zu 3 Herzen!"),G("div",{class:"wand gal",style:`--s:${t<=3?t:t<=8?4:t<=10?5:t<=18?6:t<=21?7:t<=24?8:t<=27?9:10}`},s.n.map(n=>{let i=G("canvas",{width:300,height:300});return Qr(i,re.pics[n].d),G("div",null,i,G("b",null,n))}))]},person(s,e){if(!e)return[rn(s.q),G("p",{class:"hin gr"},"Tippe am Handy auf eine Person.")];let t=s.lo[0]?s.lo[0][1]:1;return[rn(s.q,"kl"),G("div",{class:"wahl3"},s.lo.map(([n,i],r)=>dt(n)&&G("div",{class:"w3",style:`animation-delay:${(s.lo.length-1-r)*.7}s`},G("img",{src:jr(dt(n).fig)}),G("span",null,dt(n).name),G("i",{style:`--w:${i/t*100}%`}),G("b",null,i+(i===1?" Stimme":" Stimmen")))))]}};function B1(s,e){let t=re.G.ph==="zeigen"?s._kim:s._misch=s._misch||s._kim.filter(i=>i!==s._weg).sort(()=>Math.random()-.5),n=e?[...t.slice(0,-1),t[t.length-1],s._weg]:t;return G("div",{class:"dinge",style:`--s:${n.length>12?5:4}`},n.map(i=>G("div",{class:e&&i===s._weg?"neu":""},G("i",null,i[0]),G("span",null,i[1]))))}function q3(s){let e=re.rang(),t=e.length,n=11,i=new Map((re.G.zug||[]).map(r=>[r.id,r]));return G("div",{class:"rang"},G("h3",null,"Auf dem Weg zum Gipfel"),e.slice(0,t>n+1?n:t).map((r,a)=>{let o=i.get(r.id),l=o?r.pos-o.from:0;return G("div",{class:"rz",style:`animation-delay:${a*.05}s`},G("b",null,a+1),Bn(r,"mi"),G("span",null,r.name),l&&!re.G.lift?G("em",{class:l<0?"min":""},(l>0?"+":"\u2212")+Math.abs(l)):null,G("small",null,Math.min(r.pos,re.G.N)))}),t>n+1?G("div",{class:"rest"},`und ${t-n} weitere dicht dahinter`):null)}var Y3={gondel:s=>`${s} nimmt die Seilbahn: 3 Felder weiter`,sturm:s=>`${s} ger\xE4t in den Schneesturm: 2 Felder zur\xFCck`,stern:s=>`${s} findet den Doppelstern: Die n\xE4chste Runde z\xE4hlt doppelt`,geschenk:(s,e)=>`${s} packt aus: ${e.to2-e.to} ${e.to2-e.to===1?"Feld":"Felder"} weiter`,schlitten:s=>`${s} saust mit dem Schlitten nach vorn`},K3={gondel:"nehmen die Seilbahn: 3 Felder weiter",sturm:"geraten in den Schneesturm: 2 Felder zur\xFCck",stern:"finden den Doppelstern: N\xE4chste Runde doppelt",geschenk:"packen \xDCberraschungen aus und ziehen weiter",schlitten:"sausen mit dem Schlitten nach vorn"},Il={};function J3(s,e,t){if(Il[s]){Il[s].push(e);return}let n=Il[s]=[e];setTimeout(()=>{delete Il[s];let i=n.map(r=>r.name);$3(s,n.length===1?Y3[s](i[0],t):(i.length>3?i.slice(0,2).join(", ")+` und ${i.length-2} mehr`:i.slice(0,-1).join(", ")+" und "+i[i.length-1])+" "+K3[s])},160)}function $3(s,e){let t=G("div",{class:"evt"},G("i",{style:"--f:"+Bi[s][0],svg:`<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${Bi[s][1]}"/></svg>`}),e);for(bn.append(t);bn.children.length>4;)bn.firstChild.remove();setTimeout(()=>t.remove(),5200)}function Pl(){Qs(),ei(!1),Gi.replaceChildren(),ni.replaceChildren(),me&&(me.zeit("abend"),me.setze("lobby")),ot.stimmung("lobby");let s=Ch();an(G("div",{class:"lob"},G("div",{class:"titel"},G("h1",null,"Gipfelreise"),G("p",null,"Das Winterspiel f\xFCr die ganze Runde")),G("div",{class:"ein"},U1(430),G("p",null,"Handykamera auf den Code halten und antippen"),G("div",{class:"co"},G("small",null,"oder im Browser \xF6ffnen"),G("span",null,W3()),G("small",null,"und diese Zahl eingeben"),G("b",null,F1()))),G("div",{class:"dab"},G("b",null,re.P.length),G("span",null,re.P.length===0?"Wer zuerst beitritt, leitet das Spiel am Handy.":(re.P.length===1?"Person dabei. ":"Leute dabei. ")+(s?s.name+" startet das Spiel am Handy.":"")))))}function na(){me&&(re.P.forEach(s=>me.figur(s)),[...me.fig.keys()].forEach(s=>dt(s)||me.weg(s)))}function I1(){if(!me)return;let s=re.G;me.zeit(["ehrung","ende"].includes(s.ph)?"morgen":s.cur&&s.cur.art==="finale"?"polar":s.uhr>s.opt.min*6e4*.33?"nacht":"abend")}var Nl=99,Eh={lobby(){me&&(me.alleWeg(),me.brett(re.G.N,re.G.felder),na(),me.aufstellen(!0),me.setze("lobby"),me.schnitt()),Pl()},brett(){me&&(me.brett(re.G.N,re.G.felder),na(),me.aufstellen(!0))},dazu(s){if(me){me.figur(s);let e=new Map([...me.fig.values()].map(n=>[n.id,[n.x,n.y,n.z]]));me.aufstellen(!1);let t=me.fig.get(s.id);t.x=t.ziel.x,t.z=t.ziel.z,t.y=t.ziel.y+26,me.hupf(s.id)}if(ot.k("dazu",s.id),re.G.ph==="lobby")Pl();else if(cs(),!re.q&&bn.children.length<3){let e=G("div",{class:"evt"},Bn(s,"mi"),s.name+" ist jetzt dabei");bn.append(e),setTimeout(()=>e.remove(),4e3)}},neu(s){if(me){me.figur(s),me.aufstellen(!1);let e=me.fig.get(s.id);!e.y&&!e.x&&Object.assign(e,{x:e.ziel.x,y:e.ziel.y,z:e.ziel.z}),me.hupf(s.id)}re.G.ph==="lobby"?Pl():cs()},weg(s){me&&(me.weg(s.id),me.aufstellen(!1)),re.G.ph==="lobby"?Pl():cs()},reise(){Qs(),ei(!1),ot.k("fanfare"),ot.stimmung("zug"),me&&me.setze("flug"),Gi.replaceChildren(),ni.replaceChildren(),an(G("div",{class:"intro"},G("h1",null,"Auf zum Gipfel!"),G("p",null,"Beantworte Fragen, sammle Schritte, zieh mit deiner Figur nach oben."))),Sn(()=>an(G("div",{class:"legende"},Object.entries({gondel:"3 vor",schlitten:"zum N\xE4chsten",geschenk:"1 bis 4 vor",stern:"N\xE4chste Runde doppelt",sturm:"2 zur\xFCck"}).map(([s,e])=>G("div",null,G("i",{style:"--f:"+Bi[s][0],svg:`<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${Bi[s][1]}"/></svg>`}),G("b",null,f1[s]),e)))),4600)},gleich(){ei(!1),me&&me.setze("ruhe"),an(G("div",{class:"intro"},G("h1",null,"Weiter geht\u2019s!")))},etappe(){Qs(),I1();let s=re.G.cur,e=ls[s.art];er=null,Ye.knx=0,ei(!1),me&&me.setze("ruhe"),Gi.replaceChildren(),ni.replaceChildren(),bn.replaceChildren(),ot.k("etappe"),ot.stimmung(s.art==="finale"?"finale":"denken"),an(G("div",{class:"eta "+(s.art==="finale"?"fin":"")},G("i",{svg:Sh[e.i]}),G("div",null,G("h1",null,e.t),G("p",null,e.s),s.art==="team"?G("p",{class:"te"},"Dein Handy zeigt dir, zu welchem Team du geh\xF6rst."):null)))},lesen(){document.body.classList.remove("blo"),bn.replaceChildren(),ei(!0);let s=re.q;Rl(),cs(),ot.k("frage"),an(Ah[s.k](s)),Ye.gel=re.key},zeigen(){bn.replaceChildren(),ei(!0),Rl(),cs(),ot.k("frage"),an(G("div",{class:"bereich"},"Gut merken!"),G("div",{class:"kim solo"},B1(re.q)))},antwort(){bn.replaceChildren(),ei(!0);let s=re.q;Nl=99,Rl(),cs(),s.lied&&(ot.stimmung("still"),ot.lied(s._n,s._t)),(Ye.gel!==re.key||!Dl.children.length)&&an(Ah[s.k](s))},loesung(){let s=re.q;ot.stoppLied(),s.lied&&ot.stimmung("denken"),Rl(),cs(),Ye.uhr&&Ye.uhr.remove(),Ye.zeit=null;for(let t in re.R)Ye.po[t]?.classList.add(re.R[t][1]?"gut":"nein");!(s.k==="regler"||s.k==="karte")&&!0&&ot.k(s.k==="herzen"?"fanfare":"richtig"),an(Ah[s.k](s,!0)),s._erste&&dt(s._erste)&&!s.team?Dl.append(G("div",{class:"bester drei"},s._top.filter(t=>dt(t[0])).map(([t,n],i)=>G("div",null,G("b",null,i+1+"."),Bn(dt(t),"mi"),dt(t).name,G("em",null,"+"+n))))):s.k==="wahl"&&!s.bl&&s._z&&!s._z[s.lo]&&Dl.append(G("div",{class:"bester"},"Das war schwer. Diesmal hatte es niemand."))},zug(){document.body.classList.remove("blo"),Qs(),I1(),ei(!1),Gi.replaceChildren(),ni.replaceChildren(),bn.replaceChildren();let s=re.G,e=s.zug;ot.stimmung("zug"),na();let t=s.lift?"Die Seilbahn bringt alle ein St\xFCck h\xF6her!":null;if(!t&&s.fertigArt==="team"&&!s.cur){let n=s.seil;t=Math.abs(n)<.05?"Unentschieden am Seil!":n<0?"Team Gold gewinnt das Tauziehen!":"Team Blau gewinnt das Tauziehen!"}if(!t&&s.mit&&(t=`Alle r\xFCcken ${s.mit} ${s.mit===1?"Feld":"Felder"} mit vor`),an(t&&G("div",{class:"band"},t),q3(),G("div",{class:"mini"},U1(150),G("div",null,G("small",null,"Noch mitspielen?"),G("b",null,F1())))),t&&Sn(()=>Gt(".band")?.remove(),4200),me){me.fig.forEach(i=>{let r=e.find(a=>a.id===i.id);i.feld=i.pos}),me.fig.forEach(i=>{let r=dt(i.id);i.pos=Math.min(r.pos,s.N)}),me.zielNeu();let n=0;me.ziehe(e,i=>{n++%2===0&&ot.k("schritt",n>>1)},(i,r)=>{let a=dt(i);a&&(ot.k(r),r==="sturm"&&(me.sturm=me.uhr+3),J3(r,a,e.find(o=>o.id===i)))}),e.filter(i=>i.w==="rueckenwind").length&&Sn(()=>{let i=e.filter(a=>a.w==="rueckenwind").map(a=>dt(a.id)?.name).filter(Boolean),r=G("div",{class:"evt"},"R\xFCckenwind, 1 Schritt extra: "+i.slice(0,3).join(", ")+(i.length>3?" und mehr":""));bn.append(r),setTimeout(()=>r.remove(),4500)},700)}},ehrung(){Qs(),ei(!1),Gi.replaceChildren(),ni.replaceChildren(),bn.replaceChildren();let s=re.G.ehren.filter(n=>dt(n[0]));if(ot.stimmung("still"),me){me.zeit("morgen"),na();let n=new Set(s.slice(0,3).map(i=>i[0]));me.aufstellen(!0,i=>n.has(i.id)?me.N:Math.min(me.N-3,dt(i.id).pos)),me.setze("gipfel"),me.schnitt()}an(G("div",{class:"intro"},G("h1",null,"Siegerehrung")));let e=(n,i)=>{let r=s[n];if(!r)return;let a=dt(r[0]);ot.k("fanfare"),me&&me.hupf(a.id),me&&me.rakete(-10+n*10,95,-92),an(G("div",{class:"platz p"+(n+1)},G("small",null,i),G("img",{src:jr(a.fig)}),G("h1",null,a.name),G("p",null,r[1])))};ot.k("wirbel");let t=2600;s.length>2&&(Sn(()=>e(2,"Platz 3"),t),t+=4600),s.length>1&&(Sn(()=>e(1,"Platz 2"),t),t+=4300,Sn(()=>{ot.k("wirbel"),an(G("div",{class:"intro"},G("h1",null,"Und ganz oben \u2026")))},t),t+=2200),Sn(()=>{e(0,"Am Gipfel"),ot.stimmung("sieg"),P1()},t)},ende(){Qs(),ei(!1);let s=(re.G.ehren||[]).filter(e=>dt(e[0]));if(me&&(me.zeit("morgen"),me.modus!=="gipfel")){na();let e=new Set(s.slice(0,3).map(t=>t[0]));me.aufstellen(!0,t=>e.has(t.id)?me.N:Math.min(me.N-3,t.pos)),me.setze("gipfel"),me.schnitt()}ot.stimmung("sieg"),P1(),Gi.replaceChildren(),ni.replaceChildren(),an(G("div",{class:"liste"},G("h1",null,"Danke f\xFCrs Mitwandern!"),G("div",{class:"li-g "+(s.length>14?"eng":"")},s.map((e,t)=>G("div",{style:`animation-delay:${t*.09}s`},G("b",null,t+1),Bn(dt(e[0]),"mi"),G("span",null,dt(e[0]).name),G("small",null,e[1])))),G("p",null,(Ch()?Ch().name:"Die Leitung")+" kann am Handy eine neue Partie starten.")))},antwort1(s){let e=Ye.po&&Ye.po[s.id];e&&e.classList.add("ok"),Ph(),ot.k("antwort",Object.keys(re.A).length)},strich(s){let e=Ye.wand&&Ye.wand[s.id];e&&Qr(e,re.A[s.id].v),re.A[s.id].fertig&&(Ye.po[s.id]?.classList.add("ok"),e&&e.classList.add("ok")),Ph()},reakt({p:s,e}){if(ot.k("reakt"),me&&!me.dunkel)me.emoji(s.id,wh[e]);else{let t=G("div",{class:"flug",style:`left:${10+Math.random()*80}%`},wh[e]);D1.append(t),setTimeout(()=>t.remove(),2600)}},pause(){Gt("#pause").hidden=!re.G.pa},ton(){ot.lauter(re.G.opt.ton)}};function P1(){let s=0,e=()=>{!["ehrung","ende"].includes(re.G.ph)||s++>26||(me&&(me.rakete(-34+Math.random()*68,88+Math.random()*16,-95-Math.random()*20),s<9&&ot.k("rakete")),Sn(e,s<10?600:1900))};e()}setInterval(()=>{let s=re&&Ye.zeit&&re.G.ph==="lesen";if(Ye.uhr&&Ye.uhr.classList.toggle("lese",!!s),s){Ye.uhr.classList.remove("ruh","eng"),Nl=99,Ye.zeit.textContent="Erst lesen",Ye.balk.style.transform=`scaleX(${re.G.left/re.G.dur})`;return}if(!re||!Ye.zeit||re.G.ph!=="antwort"){Ye.uhr&&Ye.uhr.classList.toggle("ruh",!re||re.G.ph!=="antwort");return}Ye.uhr.classList.remove("ruh");let e=re.G,t=Math.ceil(e.left/1e3);Ye.balk.style.transform=`scaleX(${e.left/e.dur})`,t!==Nl&&(Nl=t,Ye.zeit.textContent=t,Ye.uhr.classList.toggle("eng",t<=5),t<=5&&t>0&&!e.pa&&ot.k("tick",t<=2))},150);async function j3(){N1();let s=location.hash.slice(1);/^[a-z0-9]{10,40}$/.test(s)||(s=xi.g("raum")||Mh(16),history.replaceState(null,"",location.pathname+location.search+"#"+s)),xi.s("raum",s),ti=await g1(s),window.gipfel={gast:Rh(),leitung:Rh()+"."+ti.H,code:ti.code};try{me=new vl(Gt("#c")),C1.get("fest")&&(me.fest=1),await Promise.race([document.fonts.load("700 44px Figtree"),new Promise(L=>setTimeout(L,2500))])}catch(L){console.warn("ohne 3D",L.message),me=null,document.body.classList.add("ohne3d")}Mn=new El(L=>Gt("#netz").hidden=L>0);let e=ti.key,t=ti.thema,n=!1,i=0,r=()=>{vi=!0,clearInterval(re.iv),Gt("#passiv").hidden=!1,ot.stimmung("still"),ot.stoppLied()},a=L=>{(re.G.ph!=="lobby"||re.P.length)&&Mn.sende(t+"/u",e,{fuer:L,G:re.G,used:re.used})};Mn.hoer(t+"/t",e,L=>{!L.i||L.i===Qn||L.i>Qn&&!vi&&re&&(r(),i=L.i,a(L.i))});let o=xi.g("spiel."+s),l=o&&Date.now()-o.z<12*36e5?o.G:null;if(re=window.S=new wl({H:ti.H,inst:Qn,tempo:+C1.get("tempo")||1,used:xi.g("schon")||{},laut:!0,lade:()=>l,sichere:(L,x)=>{vi||(xi.s("spiel."+s,{z:Date.now(),G:L}),xi.s("schon",x))},sende:L=>{!vi&&!n&&Mn.sende(t+"/t",e,L)},direkt:(L,x)=>{vi||Mn.sende(t+"/d/"+L,e,{...x,i:Qn})},blick:(L,x)=>{let m=L==="antwort"&&x?Eh.antwort1:Eh[L];try{m&&m(x)}catch(g){console.error(L,g)}}}),re.G.i=Qn,Mn.hoer(t+"/p",e,L=>{!vi&&!n&&re.msg(L)}),x1(Mn,ti,()=>!vi&&re.G.opt.offen),Mn.hoer(t+"/u",e,L=>{L.neu>Qn?(vi||(r(),i=L.neu),i===L.neu&&a(L.neu)):L.fuer===Qn&&re.G.ph==="lobby"&&L.G&&Date.now()-Qn<25e3&&(vi=!0,clearInterval(re.iv),xi.s("spiel."+s,{z:Date.now(),G:L.G}),xi.s("schon",L.used),location.reload())}),!l){n=!0;let L=0,x=setInterval(()=>{Mn.wege()&&(Mn.sende(t+"/u",e,{neu:Qn}),L++),(L>=5||Date.now()-Qn>12e3)&&(clearInterval(x),n=!1,re.dirty=!0)},600)}ot.laut=re.G.opt.ton,window.W=me,window.ton=ot;let c=re.G.ph!=="lobby";c&&(Gt("#tor").hidden=!0),Eh.pause(),re.fortsetzen(),Gt("#ruf").hidden=!c;let h=null,u=async()=>{Gt("#tor").hidden=!0,Gt("#ruf").hidden=!0;try{document.documentElement.requestFullscreen&&!document.fullscreenElement&&await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{}await ot.start(),h?h():h=await Th()};addEventListener("click",u),addEventListener("keydown",L=>{["Enter"," "].includes(L.key)?(L.preventDefault(),Gt("#tor").hidden?re.G.ph==="lobby"&&re.P.length?re.chef({x:"start",min:re.G.opt.min}):re.chef({x:"weiter"}):u()):L.key==="p"&&re.chef({x:"pause"})}),Th().then(L=>h=L);let d=re.blick;re.blick=(L,x)=>{L==="reise"&&(Gt("#tor").hidden=!0),d(L,x)};let f=()=>{document.visibilityState==="visible"&&Mn.wecke()};document.addEventListener("visibilitychange",f),addEventListener("online",f),Mn.puls(1),window.bereit=1}j3();
