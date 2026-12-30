var bl=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var l=i[e.charCodeAt(r++)],o=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],u=i[e.charCodeAt(r++)];s[a++]=l<<2|o>>4,s[a++]=o<<4|c>>2,s[a++]=c<<6|u}return s}})();var tc=0,_o=1,ec=2;var hs=1,nc=2,Ii=3,Wn=0,Re=1,gn=2,ni=0,Pi=1,xo=2,vo=3,yo=4,ic=5;var ii=100,sc=101,rc=102,ac=103,oc=104,lc=200,cc=201,hc=202,uc=203,Mo=204,So=205,dc=206,fc=207,pc=208,mc=209,gc=210,_c=211,xc=212,vc=213,yc=214,js=0,tr=1,er=2,Mi=3,nr=4,ir=5,sr=6,rr=7,bo=0,Mc=1,Sc=2,_n=0,Ao=1,Eo=2,To=3,wo=4,Co=5,Ro=6,Io=7;var Po=300,xn=301,$n=302,us=303,ds=304,ar=1e3,ln=1001,or=1002,ae=1003,Pr=1004;var Do=1005;var ve=1006,bc=1007;var Pn=1008;var Pe=1009,Lo=1010,No=1011,Di=1012,Dr=1013,sn=1014,Be=1015,ze=1016,Lr=1017,Nr=1018,si=1020,Fo=35902,Uo=35899,Oo=1021,Bo=1022,Ve=1023,hn=1026,vn=1027,Fr=1028,Ur=1029,Xn=1030,Or=1031;var Br=1033,fs=33776,ps=33777,ms=33778,gs=33779,zr=35840,Vr=35841,Gr=35842,Hr=35843,kr=36196,Wr=37492,$r=37496,Xr=37488,qr=37489,_s=37490,Jr=37491,Yr=37808,Kr=37809,Zr=37810,Qr=37811,jr=37812,ta=37813,ea=37814,na=37815,ia=37816,sa=37817,ra=37818,aa=37819,oa=37820,la=37821,ca=36492,ha=36494,ua=36495,da=36283,fa=36284,xs=36285,pa=36286;var ki=2300,lr=2301,Zs=2302,Za=2303,Qa=2400,ja=2401,to=2402;var Ac=3200;var ma=0,Ec=1,Dn="",Ce="srgb",Wi="srgb-linear",$i="linear",Jt="srgb";var Qs=7680;var Tc=519,wc=512,Cc=513,Rc=514,zo=515,Ic=516,Pc=517,Vo=518,Go=519,Dc=35044;var Ho="300 es",Xe=2e3,Si=2001;function Eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Th={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Th.Float16Array=Float16Array);function wh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lc(){let i=Xi("canvas");return i.style.display="block",i}var Al={},bi=null;function ko(...i){let t="THREE."+i.shift();bi?bi("log",t,...i):console.log(t,...i)}function Nc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=Nc(i);let t="THREE."+i.shift();if(bi)bi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Tt(...i){i=Nc(i);let t="THREE."+i.shift();if(bi)bi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function cn(...i){let t=i.join(" ");t in Al||(Al[t]=!0,It(...i))}function Fc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uc={[js]:js,[er]:sr,[nr]:nr,[Mi]:ir,[tr]:tr,[sr]:er,[rr]:rr,[ir]:Mi},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,cr=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function Ch(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ih(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yo=class Yo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yo.prototype.isVector2=!0;var Ut=Yo,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||o!==h||c!==g||u!==_){let m=o*h+c*g+u*_+d*y;m<0&&(h=-h,g=-g,_=-_,y=-y,m=-m);let p=1-l;if(m<.9995){let b=Math.acos(m),I=Math.sin(b);p=Math.sin(p*b)/I,l=Math.sin(l*b)/I,o=o*p+h*l,c=c*p+g*l,u=u*p+_*l,d=d*p+y*l}else{o=o*p+h*l,c=c*p+g*l,u=u*p+_*l,d=d*p+y*l;let b=1/Math.sqrt(o*o+c*c+u*u+d*d);o*=b,c*=b,u*=b,d*=b}}t[e]=o,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],g=r[a+2],_=r[a+3];return t[e]=l*_+u*d+o*g-c*h,t[e+1]=o*_+u*h+c*d-l*g,t[e+2]=c*_+u*g+l*h-o*d,t[e+3]=u*_-l*d-o*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),d=l(r/2),h=o(n/2),g=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=h*u*d+c*g*_,this._y=c*g*d-h*u*_,this._z=c*u*_+h*g*d,this._w=c*u*d-h*g*_;break;case"YXZ":this._x=h*u*d+c*g*_,this._y=c*g*d-h*u*_,this._z=c*u*_-h*g*d,this._w=c*u*d+h*g*_;break;case"ZXY":this._x=h*u*d-c*g*_,this._y=c*g*d+h*u*_,this._z=c*u*_+h*g*d,this._w=c*u*d-h*g*_;break;case"ZYX":this._x=h*u*d-c*g*_,this._y=c*g*d+h*u*_,this._z=c*u*_-h*g*d,this._w=c*u*d+h*g*_;break;case"YZX":this._x=h*u*d+c*g*_,this._y=c*g*d+h*u*_,this._z=c*u*_-h*g*d,this._w=c*u*d-h*g*_;break;case"XZY":this._x=h*u*d-c*g*_,this._y=c*g*d-h*u*_,this._z=c*u*_+h*g*d,this._w=c*u*d+h*g*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],u=e[6],d=e[10],h=n+l+d;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>l&&n>d){let g=2*Math.sqrt(1+n-l-d);this._w=(u-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>d){let g=2*Math.sqrt(1+l-n-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+u)/g}else{let g=2*Math.sqrt(1+d-n-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,u=e._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,e=Math.sin(e*c)/u,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ko=class Ko{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),u=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*u,this.y=n+o*u+l*c-r*d,this.z=s+o*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ko.prototype.isVector3=!0;var V=Ko,Ra=new V,El=new dn,Zo=class Zo{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],d=n[7],h=n[2],g=n[5],_=n[8],y=s[0],m=s[3],p=s[6],b=s[1],I=s[4],E=s[7],w=s[2],A=s[5],f=s[8];return r[0]=a*y+l*b+o*w,r[3]=a*m+l*I+o*A,r[6]=a*p+l*E+o*f,r[1]=c*y+u*b+d*w,r[4]=c*m+u*I+d*A,r[7]=c*p+u*E+d*f,r[2]=h*y+g*b+_*w,r[5]=h*m+g*I+_*A,r[8]=h*p+g*E+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8];return e*a*u-e*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],d=u*a-l*c,h=l*o-u*r,g=c*r-a*o,_=e*d+n*h+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-u*n)*y,t[2]=(l*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*o)*y,t[5]=(s*r-l*e)*y,t[6]=g*y,t[7]=(n*o-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;var Dt=Zo,Ia=new Dt,Tl=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ph(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?$i:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:$i,toXYZ:Tl,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:Tl,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var $t=Ph();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ai,hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ai===void 0&&(ai=Xi("canvas")),ai.width=t.width,ai.height=t.height;let s=ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dh=0,Ai=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Lh=0,Da=new V,ye=class i extends un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ln,s=ln,r=ve,a=Pn,l=Ve,o=Pe,c=i.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=vs(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Po)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ye.DEFAULT_IMAGE=null;ye.DEFAULT_MAPPING=Po;ye.DEFAULT_ANISOTROPY=1;var Qo=class Qo{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],u=o[4],d=o[8],h=o[1],g=o[5],_=o[9],y=o[2],m=o[6],p=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(g+1)/2,w=(p+1)/2,A=(u+h)/4,f=(d+y)/4,S=(_+m)/4;return I>E&&I>w?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=A/n,r=f/n):E>w?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;var jt=Qo,ur=class extends un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ai(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends ur{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qi=class extends ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dr=class extends ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ir=class Ir{constructor(t,e,n,s,r,a,l,o,c,u,d,h,g,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,u,d,h,g,_,y,m)}set(t,e,n,s,r,a,l,o,c,u,d,h,g,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=g,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ir().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/oi.setFromMatrixColumn(t,0).length(),r=1/oi.setFromMatrixColumn(t,1).length(),a=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,g=a*d,_=l*u,y=l*d;e[0]=o*u,e[4]=-o*d,e[8]=c,e[1]=g+_*c,e[5]=h-y*c,e[9]=-l*o,e[2]=y-h*c,e[6]=_+g*c,e[10]=a*o}else if(t.order==="YXZ"){let h=o*u,g=o*d,_=c*u,y=c*d;e[0]=h+y*l,e[4]=_*l-g,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-l,e[2]=g*l-_,e[6]=y+h*l,e[10]=a*o}else if(t.order==="ZXY"){let h=o*u,g=o*d,_=c*u,y=c*d;e[0]=h-y*l,e[4]=-a*d,e[8]=_+g*l,e[1]=g+_*l,e[5]=a*u,e[9]=y-h*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let h=a*u,g=a*d,_=l*u,y=l*d;e[0]=o*u,e[4]=_*c-g,e[8]=h*c+y,e[1]=o*d,e[5]=y*c+h,e[9]=g*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let h=a*o,g=a*c,_=l*o,y=l*c;e[0]=o*u,e[4]=y-h*d,e[8]=_*d+g,e[1]=d,e[5]=a*u,e[9]=-l*u,e[2]=-c*u,e[6]=g*d+_,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*o,g=a*c,_=l*o,y=l*c;e[0]=o*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=a*u,e[9]=g*d-_,e[2]=_*d-g,e[6]=l*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nh,t,Fh)}lookAt(t,e,n){let s=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),Nn.crossVectors(n,Le),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),Nn.crossVectors(n,Le)),Nn.normalize(),Es.crossVectors(Le,Nn),s[0]=Nn.x,s[4]=Es.x,s[8]=Le.x,s[1]=Nn.y,s[5]=Es.y,s[9]=Le.y,s[2]=Nn.z,s[6]=Es.z,s[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],d=n[5],h=n[9],g=n[13],_=n[2],y=n[6],m=n[10],p=n[14],b=n[3],I=n[7],E=n[11],w=n[15],A=s[0],f=s[4],S=s[8],L=s[12],C=s[1],U=s[5],H=s[9],D=s[13],B=s[2],k=s[6],K=s[10],G=s[14],Z=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*A+l*C+o*B+c*Z,r[4]=a*f+l*U+o*k+c*W,r[8]=a*S+l*H+o*K+c*Q,r[12]=a*L+l*D+o*G+c*gt,r[1]=u*A+d*C+h*B+g*Z,r[5]=u*f+d*U+h*k+g*W,r[9]=u*S+d*H+h*K+g*Q,r[13]=u*L+d*D+h*G+g*gt,r[2]=_*A+y*C+m*B+p*Z,r[6]=_*f+y*U+m*k+p*W,r[10]=_*S+y*H+m*K+p*Q,r[14]=_*L+y*D+m*G+p*gt,r[3]=b*A+I*C+E*B+w*Z,r[7]=b*f+I*U+E*k+w*W,r[11]=b*S+I*H+E*K+w*Q,r[15]=b*L+I*D+E*G+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],u=t[2],d=t[6],h=t[10],g=t[14],_=t[3],y=t[7],m=t[11],p=t[15],b=o*g-c*h,I=l*g-c*d,E=l*h-o*d,w=a*g-c*u,A=a*h-o*u,f=a*d-l*u;return e*(y*b-m*I+p*E)-n*(_*b-m*w+p*A)+s*(_*I-y*w+p*f)-r*(_*E-y*A+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],u=t[10];return e*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],d=t[9],h=t[10],g=t[11],_=t[12],y=t[13],m=t[14],p=t[15],b=e*l-n*a,I=e*o-s*a,E=e*c-r*a,w=n*o-s*l,A=n*c-r*l,f=s*c-r*o,S=u*y-d*_,L=u*m-h*_,C=u*p-g*_,U=d*m-h*y,H=d*p-g*y,D=h*p-g*m,B=b*D-I*H+E*U+w*C-A*L+f*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(l*D-o*H+c*U)*k,t[1]=(s*H-n*D-r*U)*k,t[2]=(y*f-m*A+p*w)*k,t[3]=(h*A-d*f-g*w)*k,t[4]=(o*C-a*D-c*L)*k,t[5]=(e*D-s*C+r*L)*k,t[6]=(m*E-_*f-p*I)*k,t[7]=(u*f-h*E+g*I)*k,t[8]=(a*H-l*C+c*S)*k,t[9]=(n*C-e*H-r*S)*k,t[10]=(_*A-y*E+p*b)*k,t[11]=(d*E-u*A-g*b)*k,t[12]=(l*L-a*U-o*S)*k,t[13]=(e*U-n*L+s*S)*k,t[14]=(y*I-_*w-m*b)*k,t[15]=(u*w-d*I+h*b)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,u=a+a,d=l+l,h=r*c,g=r*u,_=r*d,y=a*u,m=a*d,p=l*d,b=o*c,I=o*u,E=o*d,w=n.x,A=n.y,f=n.z;return s[0]=(1-(y+p))*w,s[1]=(g+E)*w,s[2]=(_-I)*w,s[3]=0,s[4]=(g-E)*A,s[5]=(1-(h+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(_+I)*f,s[9]=(m-b)*f,s[10]=(1-(h+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=oi.set(s[0],s[1],s[2]).length(),l=oi.set(s[4],s[5],s[6]).length(),o=oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ze.copy(this);let c=1/a,u=1/l,d=1/o;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=u,Ze.elements[5]*=u,Ze.elements[6]*=u,Ze.elements[8]*=d,Ze.elements[9]*=d,Ze.elements[10]*=d,e.setFromRotationMatrix(Ze),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Xe,o=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),g=(n+s)/(n-s),_,y;if(o)_=r/(a-r),y=a*r/(a-r);else if(l===Xe)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Si)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Xe,o=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),g=-(n+s)/(n-s),_,y;if(o)_=1/(a-r),y=a/(a-r);else if(l===Xe)_=-2/(a-r),y=-(a+r)/(a-r);else if(l===Si)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ir.prototype.isMatrix4=!0;var Kt=Ir,oi=new V,Ze=new Kt,Nh=new V(0,0,0),Fh=new V(1,1,1),Nn=new V,Es=new V,Le=new V,Cl=new Kt,Rl=new dn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],d=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ei=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uh=0,Il=new V,li=new dn,Sn=new Kt,Ts=new V,Oi=new V,Oh=new V,Bh=new dn,Pl=new V(1,0,0),Dl=new V(0,1,0),Ll=new V(0,0,1),Nl={type:"added"},zh={type:"removed"},ci={type:"childadded",child:null},La={type:"childremoved",child:null},Na=!0,Fa=!0,Ue=class i extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Rn,n=new dn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Dt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Na,this.matrixWorldAutoUpdate=Fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Il.copy(t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Oi,Ts,this.up):Sn.lookAt(Ts,Oi,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),li.setFromRotationMatrix(Sn),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Tt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),ci.child=t,this.dispatchEvent(ci),ci.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zh),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),ci.child=t,this.dispatchEvent(ci),ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,Oh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),g=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Na}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Na=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa=t}};Ue.DEFAULT_UP=new V(0,1,0);var ei=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vh={type:"move"},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vh)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qe={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Ch(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ua(a,r,t+1/3),this.g=Ua(a,r,t),this.b=Ua(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Oc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return $t.workingToColorSpace(Ae.copy(this),t),Math.round(Gt(Ae.r*255,0,255))*65536+Math.round(Gt(Ae.g*255,0,255))*256+Math.round(Gt(Ae.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Ce){$t.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qe),this.setHSL(Qe.h+t,Qe.s+e,Qe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qe),t.getHSL(Kn),Qe.s===0&&(Qe.h=Kn.h),Kn.s===0&&(Kn.h=Qe.h);let n=Ca(Qe.h,Kn.h,e),s=Ca(Qe.s,Kn.s,e),r=Ca(Qe.l,Kn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Ht;Ht.NAMES=Oc;var eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},no=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},je=new V,bn=new V,Oa=new V,An=new V,hi=new V,ui=new V,Fl=new V,Ba=new V,za=new V,Va=new V,Ga=new jt,Ha=new jt,ka=new jt,Ji=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){je.subVectors(s,e),bn.subVectors(n,e),Oa.subVectors(t,e);let a=je.dot(je),l=je.dot(bn),o=je.dot(Oa),c=bn.dot(bn),u=bn.dot(Oa),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let h=1/d,g=(c*o-l*u)*h,_=(a*u-l*o)*h;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,An)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,An.x),o.addScaledVector(a,An.y),o.addScaledVector(l,An.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Ha.setScalar(0),ka.setScalar(0),Ga.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),bn.subVectors(t,e),je.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),je.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;hi.subVectors(s,n),ui.subVectors(r,n),Ba.subVectors(t,n);let o=hi.dot(Ba),c=ui.dot(Ba);if(o<=0&&c<=0)return e.copy(n);za.subVectors(t,s);let u=hi.dot(za),d=ui.dot(za);if(u>=0&&d<=u)return e.copy(s);let h=o*d-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),e.copy(n).addScaledVector(hi,a);Va.subVectors(t,r);let g=hi.dot(Va),_=ui.dot(Va);if(_>=0&&g<=_)return e.copy(r);let y=g*c-o*_;if(y<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(ui,l);let m=u*_-g*d;if(m<=0&&d-u>=0&&g-_>=0)return Fl.subVectors(r,s),l=(d-u)/(d-u+(g-_)),e.copy(s).addScaledVector(Fl,l);let p=1/(m+y+h);return a=y*p,l=h*p,e.copy(n).addScaledVector(hi,a).addScaledVector(ui,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(t.matrixWorld),this.union(ws)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bi),Cs.subVectors(this.max,Bi),di.subVectors(t.a,Bi),fi.subVectors(t.b,Bi),pi.subVectors(t.c,Bi),!Wa(Gh,di,fi,pi,Cs)))return!1;Fn.subVectors(fi,di),Un.subVectors(pi,fi),Zn.subVectors(di,pi);let e=[0,-Fn.z,Fn.y,0,-Un.z,Un.y,0,-Zn.z,Zn.y,Fn.z,0,-Fn.x,Un.z,0,-Un.x,Zn.z,0,-Zn.x,-Fn.y,Fn.x,0,-Un.y,Un.x,0,-Zn.y,Zn.x,0];return Wa(e,di,fi,pi,Cs)?(Rs.crossVectors(Fn,Un),e=[Rs.x,Rs.y,Rs.z],Wa(e,di,fi,pi,Cs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new V,new V,new V,new V,new V,new V,new V,new V],tn=new V,ws=new fn,di=new V,fi=new V,pi=new V,Fn=new V,Un=new V,Zn=new V,Bi=new V,Cs=new V,Rs=new V,Qn=new V,Gh=[1,0,0,0,1,0,0,0,1];function Wa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);let l=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),o=t.dot(Qn),c=e.dot(Qn),u=n.dot(Qn);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var ue=new V,Is=new Ut,Hh=0,nn=class extends un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=Be,this.version=0,this._normalizationScale=t!==void 0?Wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Is.fromBufferAttribute(this,e),Is.applyMatrix3(t),this.setXY(e,Is.x,Is.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ih(t,this.array)}};var Yi=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ki=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kh=new fn,zi=new V,$a=new V,Bn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);let e=zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add($a)),this.expandByPoint(zi.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wh=0,$e=new Kt,Xa=new Ue,mi=new V,Ne=new fn,Vi=new fn,an=new V,Ps=new V,Ds=new V,pn=class i extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?Ki:Yi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(Ps.addVectors(this.boundingBox.min,Ne.min),Ds.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Ps),this.boundingBox.expandByPoint(Ds)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Vi.setFromBufferAttribute(l),this.morphTargetsRelative?(Ps.addVectors(Ne.min,Vi.min),Ds.addVectors(Ne.max,Vi.max),Ne.expandByPoint(Ps),Ne.expandByPoint(Ds)):(Ne.expandByPoint(Vi.min),Ne.expandByPoint(Vi.max))}Ne.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)an.fromBufferAttribute(l,c),o&&(mi.fromBufferAttribute(t,c),an.add(mi)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new V,o[L]=new V;let u=new V,d=new V,h=new V,g=new Ut,_=new Ut,y=new Ut,m=new V,p=new V;function b(L,C,U){c[L]=c[C]=c[U]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),d.sub(u),h.sub(u),_.sub(g),y.sub(g);let H=1/(_.x*y.y-y.x*_.y);isFinite(H)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(H),p.copy(h).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(H),l[L].add(m),l[C].add(m),l[U].add(m),o[L].add(p),o[C].add(p),o[U].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let L=0,C=I.length;L<C;++L){let U=I[L],H=U.start,D=U.count;for(let B=H,k=Math.min(t.count,H+D);B<k;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new V,w=new V,A=new V,f=new V;function S(L){A.fromBufferAttribute(s,L),f.copy(A);let C=l[L];E.copy(C),E.sub(A.multiplyScalar(A.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),w.crossVectors(f,C);let H=w.dot(o[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,H)}for(let L=0,C=n.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,l=new V,o=new V,c=new V,u=new V,d=new V;if(t)for(let h=0,g=t.count;h<g;h+=3){let _=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(l,o){let c=l.array,u=l.itemSize,d=l.normalized,h=new c.constructor(o.length*u),g=0,_=0;for(let y=0,m=o.length;y<m;y++){l.isInterleavedBufferAttribute?g=o[y]*l.data.stride+l.offset:g=o[y]*u;for(let p=0;p<u;p++)h[_++]=c[g++]}return new nn(h,u,d)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,d=c.length;u<d;u++){let h=c[u],g=t(h,n);o.push(g)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let d=0,h=c.length;d<h;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(s[o]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,g=d.length;h<g;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qa=new V,$h=new V,Xh=new Dt,en=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qa.subVectors(n,e).cross($h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xh.getNormalMatrix(t),s=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qh=0,zn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Pi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tn=new V,Ja=new V,Ls=new V,Ns=new V,Zi=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),l=Ns.dot(this.direction),o=-Ns.dot(Ls),c=Ns.lengthSq(),u=Math.abs(1-a*a),d,h,g,_;if(u>0)if(d=a*o-l,h=a*l-o,_=r*u,d>=0)if(h>=-_)if(h<=_){let y=1/u;d*=y,h*=y,g=d*(d+a*h+2*l)+h*(a*d+h+2*o)+c}else h=r,d=Math.max(0,-(a*h+l)),g=-d*d+h*(h+2*o)+c;else h=-r,d=Math.max(0,-(a*h+l)),g=-d*d+h*(h+2*o)+c;else h<=-_?(d=Math.max(0,-(-a*r+l)),h=d>0?-r:Math.min(Math.max(-r,-o),r),g=-d*d+h*(h+2*o)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-o),r),g=h*(h+2*o)+c):(d=Math.max(0,-(a*r+l)),h=d>0?r:Math.min(Math.max(-r,-o),r),g=-d*d+h*(h+2*o)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+l)),g=-d*d+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ja).addScaledVector(Ls,h),g}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-h.z)*d,o=(t.max.z-h.z)*d):(l=(t.max.z-h.z)*d,o=(t.min.z-h.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,d=t.x-a.x,h=t.y-a.y,g=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,b=n.y-a.y,I=n.z-a.z,E=Math.abs(o),w=Math.abs(c),A=Math.abs(u),f,S,L,C,U,H,D,B,k,K,G,Z;if(E>=w&&E>=A?(L=o,H=d,k=_,Z=p,o>=0?(f=c,S=u,C=h,U=g,D=y,B=m,K=b,G=I):(f=u,S=c,C=g,U=h,D=m,B=y,K=I,G=b)):w>=A?(L=c,H=h,k=y,Z=b,c>=0?(f=u,S=o,C=g,U=d,D=m,B=_,K=I,G=p):(f=o,S=u,C=d,U=g,D=_,B=m,K=p,G=I)):(L=u,H=g,k=m,Z=I,u>=0?(f=o,S=c,C=d,U=h,D=_,B=y,K=p,G=b):(f=c,S=o,C=h,U=d,D=y,B=_,K=b,G=p)),L===0)return null;let W=f/L,Q=S/L,gt=1/L,_t=C-W*H,Vt=U-Q*H,J=D-W*k,ft=B-Q*k,vt=K-W*Z,Et=G-Q*Z,pt=vt*ft-Et*J,Nt=_t*Et-Vt*vt,ce=J*Vt-ft*_t;if(s){if(pt<0||Nt<0||ce<0)return null}else if((pt<0||Nt<0||ce<0)&&(pt>0||Nt>0||ce>0))return null;let wt=pt+Nt+ce;if(wt===0)return null;let Yt=gt*(pt*H+Nt*k+ce*Z);return(wt>0?Yt<0:Yt>0)?null:this.at(Yt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fr=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ul=new Kt,jn=new Zi,Fs=new Bn,Ol=new V,Us=new V,Os=new V,Bs=new V,Bl=new V,zl=new V,Vl=new V,zs=new Ut,Vs=new Ut,Gs=new Ut,Ya=new jt,Hs=new jt,Gl=new V,ks=new V,qe=class extends Ue{constructor(t=new pn,e=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Hs.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=o[c];d!==0&&(Ya.fromBufferAttribute(a[c],e),l?Hs.addScaledVector(Ya,d):Hs.addScaledVector(Ya.sub(n),d))}n.add(Hs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Fs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Fs,Ol)===null||jn.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],p=a[m.materialIndex],b=Math.max(m.start,g.start),I=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let E=b,w=I;E<w;E+=3){let A=l.getX(E),f=l.getX(E+1),S=l.getX(E+2);s=Ws(this,p,t,n,c,u,d,A,f,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=_,p=y;m<p;m+=3){let b=l.getX(m),I=l.getX(m+1),E=l.getX(m+2);s=Ws(this,a,t,n,c,u,d,b,I,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let m=h[_],p=a[m.materialIndex],b=Math.max(m.start,g.start),I=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let E=b,w=I;E<w;E+=3){let A=E,f=E+1,S=E+2;s=Ws(this,p,t,n,c,u,d,A,f,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let m=_,p=y;m<p;m+=3){let b=m,I=m+1,E=m+2;s=Ws(this,a,t,n,c,u,d,b,I,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jh(i,t,e,n,s,r,a,l){let o;if(t.side===Re?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Wn,l),o===null)return null;ks.copy(l),ks.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ks);return c<e.near||c>e.far?null:{distance:c,point:ks.clone(),object:i}}function Ws(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Us),i.getVertexAttribute("position",o,Os),i.getVertexAttribute("position",c,Bs);let u=Jh(i,t,e,n,Us,Os,Bs,Gl);if(u){let d=new V;Ji.getBarycoord(Gl,Us,Os,Bs,d),s&&(i.getVertexAttribute("uv",l,zs),i.getVertexAttribute("uv",o,Vs),i.getVertexAttribute("uv",c,Gs),u.uv=new Ut().addScaledVector(zs,d.x).addScaledVector(Vs,d.y).addScaledVector(Gs,d.z)),r&&(i.getVertexAttribute("uv1",l,zs),i.getVertexAttribute("uv1",o,Vs),i.getVertexAttribute("uv1",c,Gs),u.uv1=new Ut().addScaledVector(zs,d.x).addScaledVector(Vs,d.y).addScaledVector(Gs,d.z)),a&&(i.getVertexAttribute("normal",l,Bl),i.getVertexAttribute("normal",o,zl),i.getVertexAttribute("normal",c,Vl),u.normal=new V().addScaledVector(Bl,d.x).addScaledVector(zl,d.y).addScaledVector(Vl,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new V,materialIndex:0};Ji.getNormal(Us,Os,Bs,h.normal),u.face=h,u.barycoord=d}return u}var Qi=class extends ye{constructor(t=null,e=1,n=1,s,r,a,l,o,c=ae,u=ae,d,h){super(null,a,l,o,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gi=new Kt,Hl=new Kt,$s=[],kl=new fn,Yh=new Kt,Gi=new qe,Hi=new Bn,io=class extends qe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),kl.copy(t.boundingBox).applyMatrix4(gi),this.boundingBox.union(kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),Hi.copy(t.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Hi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gi.geometry=this.geometry,Gi.material=this.material,Gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(n),t.ray.intersectsSphere(Hi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gi),Hl.multiplyMatrices(n,gi),Gi.matrixWorld=Hl,Gi.raycast(t,$s);for(let a=0,l=$s.length;a<l;a++){let o=$s[a];o.instanceId=r,o.object=this,e.push(o)}$s.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Fr,Be));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ti=new Bn,Kh=new Ut(.5,.5),Xs=new V,Vn=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,a=new en){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],d=r[5],h=r[6],g=r[7],_=r[8],y=r[9],m=r[10],p=r[11],b=r[12],I=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-a,g-u,p-_,w-b).normalize(),s[1].setComponents(c+a,g+u,p+_,w+b).normalize(),s[2].setComponents(c+l,g+d,p+y,w+I).normalize(),s[3].setComponents(c-l,g-d,p-y,w-I).normalize(),n)s[4].setComponents(o,h,m,E).normalize(),s[5].setComponents(c-o,g-h,p-m,w-E).normalize();else if(s[4].setComponents(c-o,g-h,p-m,w-E).normalize(),e===Xe)s[5].setComponents(c+o,g+h,p+m,w+E).normalize();else if(e===Si)s[5].setComponents(o,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){ti.center.set(0,0,0);let e=Kh.distanceTo(t.center);return ti.radius=.7071067811865476+e,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xs.x=s.normal.x>0?t.max.x:t.min.x,Xs.y=s.normal.y>0?t.max.y:t.min.y,Xs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wl=new Kt,pr=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vn),n[s].setFromProjectionMatrix(Wl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends ye{constructor(t,e,n,s,r=ve,a=ve,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var mr=class extends ye{constructor(t=[],e,n,s,r,a,l,o,c,u,d,h){super(null,a,l,o,c,u,s,r,d,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var ts=class extends mr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,xn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},es=class extends ye{constructor(t=[],e=xn,n,s,r,a,l,o,c,u){super(t,e,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ro=class extends ye{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends ye{constructor(t,e,n=sn,s,r,a,l=ae,o=ae,c,u=hn,d=1){if(u!==hn&&u!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ai(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ns=class extends In{constructor(t,e=sn,n=xn,s,r,a=ae,l=ae,o,c=hn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},is=class extends ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wi=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],d=[],h=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function _(y,m,p,b,I,E,w,A,f,S,L){let C=E/f,U=w/S,H=E/2,D=w/2,B=A/2,k=f+1,K=S+1,G=0,Z=0,W=new V;for(let Q=0;Q<K;Q++){let gt=Q*U-D;for(let _t=0;_t<k;_t++){let Vt=_t*C-H;W[y]=Vt*b,W[m]=gt*I,W[p]=B,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=A>0?1:-1,u.push(W.x,W.y,W.z),d.push(_t/f),d.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let gt=0;gt<f;gt++){let _t=h+gt+k*Q,Vt=h+gt+k*(Q+1),J=h+(gt+1)+k*(Q+1),ft=h+(gt+1)+k*Q;o.push(_t,Vt,ft),o.push(Vt,J,ft),Z+=6}l.addGroup(g,Z,L),g+=Z,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ss=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,d=t/l,h=e/o,g=[],_=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*h-a;for(let I=0;I<c;I++){let E=I*d-r;_.push(E,-b,0),y.push(0,0,1),m.push(I/l),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let b=0;b<l;b++){let I=b+c*p,E=b+c*(p+1),w=b+1+c*(p+1),A=b+1+c*p;g.push(I,E,A),g.push(E,w,A)}this.setIndex(g),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($l(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($l(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Te(i){let t={};for(let e=0;e<i.length;e++){let n=ri(i[e]);for(let s in n)t[s]=n[s]}return t}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $o(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Bc={clone:ri,merge:Te},Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ri(t.uniforms),this.uniformsGroups=Zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gr=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ao=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _r=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xr=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _i(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qa,endingEnd:Qa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ja:r=t,l=2*e-n;break;case to:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ja:a=t,o=2*n-e;break;case to:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-h*m+2*h*y-h*_,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*_+1,I=(-1-g)*m+(1.5+g)*y+.5*_,E=g*m-g*y;for(let w=0;w!==l;++w)r[w]=p*a[u+w]+b*a[c+w]+I*a[o+w]+E*a[d+w];return r}},yr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*d+a[o+h]*u;return r}},Mr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==l;++m)r[m]=a[c+m]*y+a[o+m]*_;return r}let h=l*2,g=t-1;for(let _=0;_!==l;++_){let y=a[c+_],m=a[o+_],p=g*h+_*2,b=d[p],I=d[p+1],E=t*h+_*2,w=u[E],A=u[E+1],f=eu(n,e,b,w,s);r[_]=zc(f,y,I,A,m)}return r}};function zc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function eu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=zc(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=tu(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Oe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qs(t.settings)&&(n.settings={inTangents:_i(t.settings.inTangents,Array),outTangents:_i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ki:e=this.InterpolantFactoryMethodDiscrete;break;case lr:e=this.InterpolantFactoryMethodLinear;break;case Zs:e=this.InterpolantFactoryMethodSmooth;break;case Za:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ki;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Zs;case this.InterpolantFactoryMethodBezier:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qs(this.settings)&&(Xl(this.settings.inTangents,t),Xl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qs(this.settings)&&(ql(this.settings.inTangents,t),ql(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Tt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Tt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Tt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&wh(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Tt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zs,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*n,h=d-n,g=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[h+_]||y!==e[g+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,h=a*n;for(let g=0;g!==n;++g)e[h+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ql(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Oe.prototype.ValueTypeName="";Oe.prototype.TimeBufferType=Float32Array;Oe.prototype.ValueBufferType=Float32Array;Oe.prototype.DefaultInterpolation=lr;var Hn=class extends Oe{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=ki;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Oe{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="color";var Ar=class extends Oe{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="number";var Er=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)dn.slerpFlat(r,0,a,c-l,a,c,o);return r}},rs=class extends Oe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Er(this.times,this.values,this.getValueSize(),t)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Oe{constructor(t,e,n){super(t,e,n)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=ki;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Oe{constructor(t,e,n,s){super(t,e,n,s)}};Tr.prototype.ValueTypeName="vector";var wr=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let g=c[d],_=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vc=new wr,Cr=class{constructor(t){this.manager=t!==void 0?t:Vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ka=new Kt,Jl=new V,Yl=new V,as=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Pe,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ka,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Si||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Js=new V,Ys=new dn,on=new V,os=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Js,Ys,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ys,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Js,Ys,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ys,on.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new V,Kl=new Ut,Zl=new Ut,Ie=class extends os{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Zl),e.subVectors(Zl,Kl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends as{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends Ci{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ls=class extends os{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},co=class extends as{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends Ci{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new co}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},uo=class extends Ci{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xi=-90,vi=1,Ri=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(xi,vi,t,e);s.layers=this.layers,this.add(s);let r=new Ie(xi,vi,t,e);r.layers=this.layers,this.add(r);let a=new Ie(xi,vi,t,e);a.layers=this.layers,this.add(a);let l=new Ie(xi,vi,t,e);l.layers=this.layers,this.add(l);let o=new Ie(xi,vi,t,e);o.layers=this.layers,this.add(o);let c=new Ie(xi,vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Si)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Rr=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xo="\\[\\]\\.:\\/",nu=new RegExp("["+Xo+"]","g"),qo="[^"+Xo+"]",iu="[^"+Xo.replace("\\.","")+"]",su=/((?:WC+[\/:])*)/.source.replace("WC",qo),ru=/(WCOD+)?/.source.replace("WCOD",iu),au=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qo),ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qo),lu=new RegExp("^"+su+ru+au+ou+"$"),cu=["material","materials","bones","map"],Ks=["__proto__","constructor","prototype"],fo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(t){let e=lu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ks.includes(n)||Ks.includes(e.objectIndex)||Ks.includes(s)||Ks.includes(r)){Tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=fo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lg=new Float32Array(1);var Ql=new Kt,po=class{constructor(t,e,n=0,s=1/0){this.ray=new Zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Tt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(t,e=!0,n=[]){return mo(t,this,n,e),n.sort(jl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mo(t[s],this,n,e);return n.sort(jl),n}};function jl(i,t){return i.distance-t.distance}function mo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)mo(r[a],t,e,!0)}}var jo=class jo{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};jo.prototype.isMatrix2=!0;var go=jo;var wn=hu();function hu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function uu(i){Math.abs(i)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),wn.floatView[0]=i;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function du(i){let t=i>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(i&1023)]+wn.exponentTable[t],wn.floatView[0]}var cs=class{static toHalfFloat(t){return uu(t)}static fromHalfFloat(t){return du(t)}};function Jo(i,t,e,n){let s=fu(n);switch(e){case Oo:return i*t;case Fr:return i*t/s.components*s.byteLength;case Ur:return i*t/s.components*s.byteLength;case Xn:return i*t*2/s.components*s.byteLength;case Or:return i*t*2/s.components*s.byteLength;case Bo:return i*t*3/s.components*s.byteLength;case Ve:return i*t*4/s.components*s.byteLength;case Br:return i*t*4/s.components*s.byteLength;case fs:case ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vr:case Hr:return Math.max(i,16)*Math.max(t,8)/4;case zr:case Gr:return Math.max(i,8)*Math.max(t,8)/2;case kr:case Wr:case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case _s:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case da:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xs:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fu(i){switch(i){case Pe:case Lo:return{byteLength:1,components:1};case Di:case No:case ze:return{byteLength:2,components:1};case Lr:case Nr:return{byteLength:2,components:4};case sn:case Dr:case Be:return{byteLength:4,components:1};case Fo:case Uo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ch(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mu(i){let t=new WeakMap;function e(o,c){let u=o.array,d=o.usage,h=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,d),o.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){let y=h[g],m=h[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++g,h[g]=m)}h.length=g+1;for(let _=0,y=h.length;_<y;_++){let m=h[_];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,e(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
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
#endif`,Iu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,Vu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$u="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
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
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,od=`#ifdef USE_ANISOTROPY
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,fd=`uniform sampler2D dfgLUT;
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
}`,pd=`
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform float backgroundBlurriness;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,bf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,Uf=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,Vf=`#define STANDARD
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
}`,Gf=`#define STANDARD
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
}`,Hf=`#define TOON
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
}`,kf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Xf=`#include <common>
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
}`,qf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:xu,alphamap_pars_fragment:vu,alphatest_fragment:yu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:bu,batching_pars_vertex:Au,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:wu,bsdfs:Cu,iridescence_fragment:Ru,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Nu,color_fragment:Fu,color_pars_fragment:Uu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Hu,emissivemap_fragment:ku,emissivemap_pars_fragment:Wu,colorspace_fragment:$u,colorspace_pars_fragment:Xu,envmap_fragment:qu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:Yu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:od,envmap_vertex:Zu,fog_vertex:Qu,fog_pars_vertex:ju,fog_fragment:td,fog_pars_fragment:ed,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:ud,lights_physical_fragment:dd,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,lightprobes_pars_fragment:_d,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:Sd,map_pars_fragment:bd,map_particle_fragment:Ad,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:wd,morphinstance_vertex:Cd,morphcolor_vertex:Rd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:Dd,normal_fragment_begin:Ld,normal_fragment_maps:Nd,normal_pars_fragment:Fd,normal_pars_vertex:Ud,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Hd,opaque_fragment:kd,packing:Wd,premultiplied_alpha_fragment:$d,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Jd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:xf,backgroundCube_frag:vf,cube_vert:yf,cube_frag:Mf,depth_vert:Sf,depth_frag:bf,distance_vert:Af,distance_frag:Ef,equirect_vert:Tf,equirect_frag:wf,linedashed_vert:Cf,linedashed_frag:Rf,meshbasic_vert:If,meshbasic_frag:Pf,meshlambert_vert:Df,meshlambert_frag:Lf,meshmatcap_vert:Nf,meshmatcap_frag:Ff,meshnormal_vert:Uf,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:Vf,meshphysical_frag:Gf,meshtoon_vert:Hf,meshtoon_frag:kf,points_vert:Wf,points_frag:$f,shadow_vert:Xf,shadow_frag:qf,sprite_vert:Jf,sprite_frag:Yf},Ss=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new es(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:ni});r.uniforms.tEquirect.value=e;let a=new qe(s,r),l=e.minFilter;return e.minFilter===Pn&&(e.minFilter=ve),new Ri(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},va=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ri(1,10,null),this._boxMesh=new qe(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xn||t.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ya(i,t,e){return new Ss(i,{minFilter:Pn,generateMipmaps:t,type:ze,colorSpace:Wi,depthBuffer:e})}function Ni(i,t,e){return new mn({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:Re,blending:ni,depthTest:!1,depthWrite:!1})}function Gc(i){return Ni(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hc(i){return Ni(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kf=256,kc=256,Zf=512,nl=class{constructor(t){this._cubeMapGenerator=new va(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ga(6/r),16),Kf),l=Math.min(2*a,kc),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ya(a,!1,!1),n.texture.minFilter=ve);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qf());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xn||t.mapping===$n?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ga(s),kc),Zf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qf(){return Ni("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Mn={basic:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Te([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Te([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Te([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Te([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Te([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Te([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Te([dt.common,dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Te([dt.lights,dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Mn.physical={uniforms:Te([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var _a={r:0,b:0,g:0},jf=new Kt,hh=new Dt;hh.set(-1,0,0,0,1,0,0,0,1);function tp(i,t,e,n,s,r){let a=new Ht(0),l=s===!0?0:1,o,c,u=null,d=0,h=null,g=new WeakMap,_=null;function y(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let f=A.mapping;(f===xn||f===$n||f===us||f===ds)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(w):A=t.get(A)}return A}function m(w){let A=w.background,f=g.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(w,f));let S=w.backgroundBlurriness;if(f.texture!==A||f.version!==A.pmremVersion||f.blurriness!==S){let L=A.image;if(!(L&&(A.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new nl(i)),f.renderTarget=_.fromTexture(A,S,f.renderTarget),f.texture!==A&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),A.addEventListener("dispose",f.onTextureDispose),f.texture=A),f.version=A.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function p(w){let A=!1,f=y(w);f===null?I(a,l):f&&f.isColor&&(I(f,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,A){let f=y(A);f&&f.isCubeTexture?(c===void 0&&(c=new qe(new wi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ri(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(A.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hh),c.material.toneMapped=$t.getTransfer(f.colorSpace)!==Jt,(u!==f||d!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new qe(new ss(2,2),new mn({name:"BackgroundMaterial",uniforms:ri(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=$t.getTransfer(f.colorSpace)!==Jt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function I(w,A){w.getRGB(_a,$o(i)),e.buffers.color.setClear(_a.r,_a.g,_a.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),l=A,I(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,I(a,l)},render:p,addToRenderList:b,dispose:E}}function ep(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(U,H,D,B,k){let K=!1,G=d(U,B,D,H);r!==G&&(r=G,c(r.object)),K=g(U,B,D,k),K&&_(U,B,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(U,H,D,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function o(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,H,D,B){let k=B.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let G=U.isInstancedMesh===!0?U.id:0,Z=K[G];Z===void 0&&(Z={},K[G]=Z);let W=Z[D.id];W===void 0&&(W={},Z[D.id]=W);let Q=W[k];return Q===void 0&&(Q=h(o()),W[k]=Q),Q}function h(U){let H=[],D=[],B=[];for(let k=0;k<e;k++)H[k]=0,D[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:B,object:U,attributes:{},index:null}}function g(U,H,D,B){let k=r.attributes,K=H.attributes,G=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let gt=k[W],_t=K[W];if(_t===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(U,H,D,B){let k={},K=H.attributes,G=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let gt=K[W];gt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),k[W]=_t,G++}r.attributes=k,r.attributesNum=G,r.index=B}function y(){let U=r.newAttributes;for(let H=0,D=U.length;H<D;H++)U[H]=0}function m(U){p(U,0)}function p(U,H){let D=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;D[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),k[U]!==H&&(i.vertexAttribDivisor(U,H),k[U]=H)}function b(){let U=r.newAttributes,H=r.enabledAttributes;for(let D=0,B=H.length;D<B;D++)H[D]!==U[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function I(U,H,D,B,k,K,G){G===!0?i.vertexAttribIPointer(U,H,D,k,K):i.vertexAttribPointer(U,H,D,B,k,K)}function E(U,H,D,B){y();let k=B.attributes,K=D.getAttributes(),G=H.defaultAttributeValues;for(let Z in K){let W=K[Z];if(W.location>=0){let Q=k[Z];if(Q===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let J=Vt.buffer,ft=Vt.type,vt=Vt.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Dr;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let wt=0;wt<W.locationSize;wt++)I(W.location+wt,_t/W.locationSize,ft,gt,Nt*vt,(ce+_t/W.locationSize*wt)*vt,Et)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,Q.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<W.locationSize;pt++)I(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,Et)}}else if(G!==void 0){let gt=G[Z];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}b()}function w(){L();for(let U in n){let H=n[U];for(let D in H){let B=H[D];for(let k in B){let K=B[k];for(let G in K)u(K[G].object),delete K[G];delete B[k]}}delete n[U]}}function A(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let D in H){let B=H[D];for(let k in B){let K=B[k];for(let G in K)u(K[G].object),delete K[G];delete B[k]}}delete n[U.id]}function f(U){for(let H in n){let D=n[H];for(let B in D){let k=D[B];if(k[U.id]===void 0)continue;let K=k[U.id];for(let G in K)u(K[G].object),delete K[G];delete k[U.id]}}}function S(U){for(let H in n){let D=n[H],B=U.isInstancedMesh===!0?U.id:0,k=D[B];if(k!==void 0){for(let K in k){let G=k[K];for(let Z in G)u(G[Z].object),delete G[Z];delete k[K]}delete D[B],Object.keys(D).length===0&&delete n[H]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function np(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),e.update(c,n,u))}function l(o,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ip(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Ve&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let S=f===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Pe&&f!==Be&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=o(c);u!==c&&(It("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:E,maxSamples:w,samples:A}}function sp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new en,l=new Dt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||n!==0||s;return s=h,n=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,g){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,I=b*4,E=p.clippingState||null;o.value=E,E=u(_,h,I,g);for(let w=0;w!==I;++w)E[w]=e[w];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,g,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=o.value,_!==!0||m===null){let p=g+y*4,b=h.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let I=0,E=g;I!==y;++I,E+=4)a.copy(d[I]).applyMatrix4(b,l),a.normal.toArray(m,E),m[E+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Wc=256,rp=3,ap=20,uh=256,dh=16,op=3,lp=new V,cp=new Ht,Ma=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new va(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=lp}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,h=o.autoClearColor,g=o.autoClearDepth,_=o.autoClearStencil,y=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(t.background=o.getClearColor(cp));let m=new Ri(n,s,u);return m.position.copy(l),m.update(o,t),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=g,o.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wc,ga(t))}_fromTexture(t,e){t.mapping===xn||t.mapping===$n?this._setSize(t.image.length===0?Wc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ya(t,!1,!1),n=Math.log2(t)-rp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ya(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hp(),this._integrationMaterial=up());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-op)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(uh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hp(){return Ni("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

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
	`)}function up(){return Ni("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function dp(){return Ni("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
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
	`)}function fp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===us||g===ds)if(t.has(h)){let _=t.get(h).texture;return l(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new Ss(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),l(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===us||g===ds,y=g===xn||g===$n;if(_||y){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ma(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return _&&b&&b.height>0||y&&b&&o(b)?(n===null&&(n=new Ma(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h,g){return g===us?h.mapping=xn:g===ds&&(h.mapping=$n),h}function o(h){let g=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&g++;return g===_}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cn("WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,I=m.count>=65535?Ki:Yi,E=new I(Math.ceil(b/3)*6,1),w=E.array;if(y!==null){let f=y.array;p=y.version;for(let S=0,L=0;S<b;S+=3){let C=f[S+0],U=f[S+1],H=f[S+2];w[L++]=C,w[L++]=U,w[L++]=U,w[L++]=H,w[L++]=H,w[L++]=C}}else{p=m.version;for(let f=0,S=0;f<b;f+=3){let L=f+0,C=f+1,U=f+2;w[S++]=L,w[S++]=C,w[S++]=C,w[S++]=U,w[S++]=U,w[S++]=L}}E.version=p;let A=r.get(_);A&&t.remove(A),r.set(_,E)}function h(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&o(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function gp(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,d*a,g),e.update(h,n,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let y=0;for(let m=0;m<g;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function _p(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,t,e){let n=new WeakMap,s=new jt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==d){let L=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],I=0;g===!0&&(I=1),_===!0&&(I=2),y===!0&&(I=3);let E=l.attributes.position.count*I,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let A=new Float32Array(E*w*4*d),f=new qi(A,E,w,d);f.type=Be,f.needsUpdate=!0;let S=I*4;for(let C=0;C<d;C++){let U=m[C],H=p[C],D=b[C],B=E*w*4*C;for(let k=0;k<U.count;k++){let K=k*S;g===!0&&(s.fromBufferAttribute(U,k),A[B+K+0]=s.x,A[B+K+1]=s.y,A[B+K+2]=s.z,A[B+K+3]=0),_===!0&&(s.fromBufferAttribute(H,k),A[B+K+4]=s.x,A[B+K+5]=s.y,A[B+K+6]=s.z,A[B+K+7]=0),y===!0&&(s.fromBufferAttribute(D,k),A[B+K+8]=s.x,A[B+K+9]=s.y,A[B+K+10]=s.z,A[B+K+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new Ut(E,w)},n.set(l,h),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var yp={[Ao]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};function Mp(i,t,e,n,s,r){let a=new Fe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new pn;u.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new qe(u,d),g=new ls(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,b=null,I=[],E=!1,w=performance.now();this.setSize=function(A,f){a.setSize(A,f),l!==null&&l.setSize(A,f),o!==null&&o.setSize(A,f);for(let S=0;S<I.length;S++){let L=I[S];L.setSize&&L.setSize(A,f)}},this.setEffects=function(A){I=A,E=I.length>0&&I[0].isRenderPass===!0;let f=a.width,S=a.height;I.length>0&&l===null&&(l=new Fe(f,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}),o=new Fe(f,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&I.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new In(f,S),r===!0&&(c.format=vn,c.type=si)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<I.length;C++){let U=I[C];U.setSize&&U.setSize(f,S),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(A,f){if(m||A.toneMapping===_n&&I.length===0)return!1;if(b=f,f!==null){let S=f.width,L=f.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return E===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=_n,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=p,m=!0;let f=performance.now(),S=(f-w)/1e3;w=f;let L=a,C=l;for(let U=0;U<I.length;U++){let H=I[U];H.enabled!==!1&&(H.render(A,C,L,S),H.needsSwap!==!1&&(L=C,C=C===l?o:l))}if(_!==A.outputColorSpace||y!==A.toneMapping){_=A.outputColorSpace,y=A.toneMapping,d.defines={},$t.getTransfer(_)===Jt&&(d.defines.SRGB_TRANSFER="");let U=yp[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,A.setRenderTarget(b),A.render(h,g),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fh=new ye,ph=new In(1,1),mh=new ns(1),gh=new qi,_h=new dr,xh=new es,$c=[],Xc=[],qc=new Float32Array(16),Jc=new Float32Array(9),Yc=new Float32Array(4);function Fi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$c[s];if(r===void 0&&(r=new Float32Array(s),$c[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),me(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),me(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),me(e,n)}}function Rp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function ba(i){return i.version===0&&(i.compareFunction=Go,i.needsUpdate=!0),i}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ba(ph):r=fh,e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ba(mh):r=xh,e.setTextureCube(t||r,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function Gp(i){switch(i){case 5126:return Sp;case 35664:return bp;case 35665:return Ap;case 35666:return Ep;case 35674:return Tp;case 35675:return wp;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Dp;case 5125:return Lp;case 36294:return Np;case 36295:return Fp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Hp(i,t){i.uniform1fv(this.addr,t)}function kp(i,t){let e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function $p(i,t){let e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function Xp(i,t){let e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qp(i,t){let e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){let e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yp(i,t){i.uniform1iv(this.addr,t)}function Kp(i,t){i.uniform2iv(this.addr,t)}function Zp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function jp(i,t){i.uniform1uiv(this.addr,t)}function tm(i,t){i.uniform2uiv(this.addr,t)}function em(i,t){i.uniform3uiv(this.addr,t)}function nm(i,t){i.uniform4uiv(this.addr,t)}function im(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ba(ph):a=fh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function sm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_h,r[a])}function rm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ba(mh):a=xh;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function am(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gh,r[a])}function om(i){switch(i){case 5126:return Hp;case 35664:return kp;case 35665:return Wp;case 35666:return $p;case 35674:return Xp;case 35675:return qp;case 35676:return Jp;case 5124:case 35670:return Yp;case 35667:case 35671:return Kp;case 35668:case 35672:return Zp;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}},sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}},rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Kc(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Kc(e,c===void 0?new il(l,i,t):new sl(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new rl(l),Kc(e,d)),e=d}}}var Li=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);lm(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cm=37297,hm=0;function um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Qc=new Dt;function dm(i){$t._getMatrix(Qc,$t.workingColorSpace,i);let t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case $i:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(t),l)}else return r}function fm(i,t){let e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pm={[Ao]:"Linear",[Eo]:"Reinhard",[To]:"Cineon",[wo]:"ACESFilmic",[Ro]:"AgX",[Io]:"Neutral",[Co]:"Custom"};function mm(i,t){let e=pm[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new V;function gm(){$t.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function xm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ms(i){return i!==""}function th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(ym,Mm)}function Mm(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return al(e)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(i){return i.replace(Sm,bm)}function bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Am={[hs]:"SHADOWMAP_TYPE_PCF",[Ii]:"SHADOWMAP_TYPE_VSM"};function Em(i){return Am[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tm={[$n]:"ENVMAP_MODE_REFRACTION"};function wm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cm={[bo]:"ENVMAP_BLENDING_MULTIPLY",[Mc]:"ENVMAP_BLENDING_MIX",[Sc]:"ENVMAP_BLENDING_ADD"};function Rm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cm[i.combine]||"ENVMAP_BLENDING_NONE"}function Im(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Em(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wm(e),d=Rm(e),h=_m(e),g=xm(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`)):(y=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),m=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Bt.tonemapping_pars_fragment:"",e.toneMapping!==_n?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),a=al(a),a=th(a,e),a=eh(a,e),l=al(l),l=th(l,e),l=eh(l,e),a=nh(a),l=nh(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+y+a,I=p+m+l,E=Zc(s,s.VERTEX_SHADER,b),w=Zc(s,s.FRAGMENT_SHADER,I);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(w)||"",B=U.trim(),k=H.trim(),K=D.trim(),G=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let W=jc(s,E,"vertex"),Q=jc(s,w,"fragment");Tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?It("WebGLProgram: Program Info Log:",B):(k===""||K==="")&&(Z=!1);Z&&(C.diagnostics={runnable:G,programLog:B,vertexShader:{log:k,prefix:y},fragmentShader:{log:K,prefix:m}})}s.deleteShader(E),s.deleteShader(w),f=new Li(s,_),S=vm(s,_)}let f;this.getUniforms=function(){return f===void 0&&A(this),f};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,cm)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var Pm=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}};function Dm(i){return i===Xn||i===_s||i===xs}function Lm(i,t,e,n,s,r){let a=new Ei,l=new ol,o=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return o.add(f),f===0?"uv":`uv${f}`}function _(f,S,L,C,U,H){let D=C.fog,B=U.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=t.get(f.envMap||k,K),Z=h[f.type],W=n.precision;f.precision!==null&&(W=n.getMaxPrecision(f.precision),W!==f.precision&&It("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let Vt,J,ft,vt;if(Z){let ut=Mn[Z];Vt=ut.vertexShader,J=ut.fragmentShader}else{Vt=f.vertexShader,J=f.fragmentShader;let ut=l.getVertexShaderStage(f),Ot=l.getFragmentShaderStage(f);l.update(f,ut,Ot),ft=ut.id,vt=Ot.id}let Et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,wt=!!f.map,Yt=!!f.matcap,ne=!!G,kt=ne&&G.isPMREMTexture===!0,_e=!!f.aoMap,oe=!!f.lightMap,Ge=!!f.bumpMap&&f.wireframe===!1,ie=!!f.normalMap,Je=!!f.displacementMap,xe=!!f.emissiveMap,De=!!f.metalnessMap,He=!!f.roughnessMap,ke=f.anisotropy>0,P=f.clearcoat>0,We=f.diffuseRoughness>0,se=f.dispersion>0,re=f.retroreflectivity>0,rt=f.iridescence>0,de=f.sheen>0,Ct=f.transmission>0,Lt=ke&&!!f.anisotropyMap,M=P&&!!f.clearcoatMap,x=P&&!!f.clearcoatNormalMap,N=P&&!!f.clearcoatRoughnessMap,j=We&&!!f.diffuseRoughnessMap,Y=rt&&!!f.iridescenceMap,it=rt&&!!f.iridescenceThicknessMap,at=de&&!!f.sheenColorMap,X=de&&!!f.sheenRoughnessMap,q=!!f.specularMap,st=!!f.specularColorMap,xt=!!f.specularIntensityMap,T=Ct&&!!f.transmissionMap,$=Ct&&!!f.thicknessMap,tt=!!f.gradientMap,nt=!!f.alphaMap,ct=f.alphaTest>0,ht=!!f.alphaHash,Rt=!!f.extensions,et=_n;f.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ft=kt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,bt={shaderID:Z,shaderType:f.type,shaderName:f.name,vertexShader:Vt,fragmentShader:J,defines:f.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&U.instanceColor!==null,instancingMorph:Nt&&U.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:wt,matcap:Yt,envMap:ne,envMapMode:ne&&G.mapping,envMapPMREM:kt,envMapMaxLod:kt?Ft.length-1:null,envMapSize:kt?Ft[0].width:null,aoMap:_e,lightMap:oe,bumpMap:Ge,normalMap:ie,displacementMap:Je,emissiveMap:xe,normalMapObjectSpace:ie&&f.normalMapType===Ec,normalMapTangentSpace:ie&&f.normalMapType===ma,packedNormalMap:ie&&f.normalMapType===ma&&Dm(f.normalMap.format),metalnessMap:De,roughnessMap:He,anisotropy:ke,anisotropyMap:Lt,clearcoat:P,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:We,diffuseRoughnessMap:j,dispersion:se,retroreflection:re,iridescence:rt,iridescenceMap:Y,iridescenceThicknessMap:it,sheen:de,sheenColorMap:at,sheenRoughnessMap:X,specularMap:q,specularColorMap:st,specularIntensityMap:xt,transmission:Ct,transmissionMap:T,thicknessMap:$,gradientMap:tt,opaque:f.transparent===!1&&f.blending===Pi&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:f.combine,mapUv:wt&&g(f.map.channel),aoMapUv:_e&&g(f.aoMap.channel),lightMapUv:oe&&g(f.lightMap.channel),bumpMapUv:Ge&&g(f.bumpMap.channel),normalMapUv:ie&&g(f.normalMap.channel),displacementMapUv:Je&&g(f.displacementMap.channel),emissiveMapUv:xe&&g(f.emissiveMap.channel),metalnessMapUv:De&&g(f.metalnessMap.channel),roughnessMapUv:He&&g(f.roughnessMap.channel),anisotropyMapUv:Lt&&g(f.anisotropyMap.channel),clearcoatMapUv:M&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(f.sheenRoughnessMap.channel),specularMapUv:q&&g(f.specularMap.channel),specularColorMapUv:st&&g(f.specularColorMap.channel),specularIntensityMapUv:xt&&g(f.specularIntensityMap.channel),transmissionMapUv:T&&g(f.transmissionMap.channel),thicknessMapUv:$&&g(f.thicknessMap.channel),alphaMapUv:nt&&g(f.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||ke),vertexNormals:!!B.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(wt||nt),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:wt&&f.map.isVideoTexture===!0&&$t.getTransfer(f.map.colorSpace)===Jt,decodeVideoTextureEmissive:xe&&f.emissiveMap.isVideoTexture===!0&&$t.getTransfer(f.emissiveMap.colorSpace)===Jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===gn,flipSided:f.side===Re,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Rt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&f.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return bt.vertexUv1s=o.has(1),bt.vertexUv2s=o.has(2),bt.vertexUv3s=o.has(3),o.clear(),bt}function y(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let L in f.defines)S.push(L),S.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(m(S,f),p(S,f)),S.push(f.customProgramCacheKey),S.join()}function m(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function p(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let S=h[f.type],L;if(S){let C=Mn[S];L=Bc.clone(C.uniforms)}else L=f.uniforms;return L}function I(f,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new Im(i,S,f,s),c.push(L),u.set(S,L)),L}function E(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function w(f){l.remove(f)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:I,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:A}}function Nm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function l(h,g,_,y,m,p){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[t]=b):(b.id=h.id,b.object=h,b.geometry=g,b.material=_,b.materialVariant=a(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=m,b.group=p),t++,b}function o(h,g,_,y,m,p,b){b.reversedDepth===!0&&(m=-m);let I=l(h,g,_,y,m,p);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(h,g,_,y,m,p){let b=l(h,g,_,y,m,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function u(h,g){e.length>1&&e.sort(h||Fm),n.length>1&&n.sort(g||sh),s.length>1&&s.sort(g||sh)}function d(){for(let h=t,g=i.length;h<g;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:u}}function Um(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rh,i.set(n,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ht};break;case"SpotLight":e={position:new V,direction:new V,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Bm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zm=0;function Vm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gm(i){let t=new Om,e=Bm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Kt,a=new Kt;function l(c){let u=0,d=0,h=0,g=0,_=0,y=0,m=0,p=0,b=0,I=0,E=0,w=0,A=0,f=0,S=0,L=0;c.sort(Vm);for(let U=0,H=c.length;U<H;U++){let D=c[U],B=D.color,k=D.intensity,K=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*k,d+=B.g*k,h+=B.b*k;else if(D.isSunLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=G;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=gt,_++}n.sun[g]=Z,g++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(k),Z.distance=K,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[b]=Z;let W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[b]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=G,f++}b++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(B).multiplyScalar(k),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[I]=Z,I++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=D.shadow.matrix,A++}n.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(k),Z.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[E]=Z,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==b||C.rectAreaLength!==I||C.hemiLength!==E||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==A||C.numSpotShadows!==f||C.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=m,n.spot.length=b,n.rectArea.length=I,n.point.length=p,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,C.sunLength=g,C.directionalLength=m,C.pointLength=p,C.spotLength=b,C.rectAreaLength=I,C.hemiLength=E,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=A,C.numSpotShadows=f,C.numSpotMaps=S,n.version=zm++)}function o(c,u){let d=0,h=0,g=0,_=0,y=0,m=0,p=u.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let E=c[b];if(E.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),d++}else if(E.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(E.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),g++}else if(E.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:n}}function ah(i){let t=new Gm(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Hm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new ah(i),t.set(s,[l])):r>=a.length?(l=new ah(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`,$m=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Xm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],oh=new Kt,ys=new V,el=new V;function qm(i,t,e){let n=new Vn,s=new Ut,r=new Ut,a=new jt,l=new _r,o=new xr,c={},u=e.maxTextureSize,d={[Wn]:Re,[Re]:Wn,[gn]:gn},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:km,fragmentShader:Wm}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new pn;_.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qe(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let p=this.type;this.render=function(A,f,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===nc&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ni),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=p!==this.type;D&&f.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=A.length;B<k;B++){let K=A[B],G=K.shadow;if(G===void 0){It("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ii){if(K.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Fe(s.x,s.y,{format:Xn,type:ze,minFilter:ve,magFilter:ve,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new In(s.x,s.y,Be),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=hn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ae,G.map.depthTexture.magFilter=ae}else K.isPointLight?(G.map=new Ss(s.x),G.map.depthTexture=new ns(s.x,sn)):(G.map=new Fe(s.x,s.y),G.map.depthTexture=new In(s.x,s.y,sn)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=hn,this.type===hs?(G.map.depthTexture.compareFunction=W?Vo:zo,G.map.depthTexture.minFilter=ve,G.map.depthTexture.magFilter=ve):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ae,G.map.depthTexture.magFilter=ae);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,S);let gt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let Vt=G.getCamera(_t);if(K.isPointLight){let J=G.camera,ft=G.matrix,vt=K.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),ys.setFromMatrixPosition(K.matrixWorld),J.position.copy(ys),el.copy(J.position),el.add($m[_t]),J.up.copy(Xm[_t]),J.lookAt(el),J.updateMatrixWorld(),ft.makeTranslation(-ys.x,-ys.y,-ys.z),oh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(oh,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(a)}n=G.getFrustum(_t),E(f,S,Vt,K,gt,this.type)}G.isPointLightShadow!==!0&&this.type===Ii&&b(G,S),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,U)};function b(A,f){let S=t.update(y);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Fe(s.x,s.y,{format:Xn,type:ze}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(f,null,S,h,y,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(f,null,S,g,y,null)}function I(A,f,S,L){let C=null,U=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)C=U;else if(C=S.isPointLight===!0?o:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let H=C.uuid,D=f.uuid,B=c[H];B===void 0&&(B={},c[H]=B);let k=B[D];k===void 0&&(k=C.clone(),B[D]=k,f.addEventListener("dispose",w)),C=k}if(C.visible=f.visible,C.wireframe=f.wireframe,L===Ii?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:d[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=S}return C}function E(A,f,S,L,C,U){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Ii)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let B=t.update(A),k=A.material;if(Array.isArray(k)){let K=B.groups;for(let G=0,Z=K.length;G<Z;G++){let W=K[G],Q=k[W.materialIndex];if(Q&&Q.visible){let gt=I(A,Q,L,U);A.onBeforeShadow(i,A,f,S,B,gt,W),i.renderBufferDirect(S,null,B,gt,A,W),A.onAfterShadow(i,A,f,S,B,gt,W)}}}else if(k.visible){let K=I(A,k,L,U);A.onBeforeShadow(i,A,f,S,B,K,null),i.renderBufferDirect(S,null,B,K,A,null),A.onAfterShadow(i,A,f,S,B,K,null)}}let D=A.children;for(let B=0,k=D.length;B<k;B++)E(D[B],f,S,L,C,U)}function w(A){A.target.removeEventListener("dispose",w);for(let S in c){let L=c[S],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Jm(i,t){function e(){let T=!1,$=new jt,tt=null,nt=new jt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!T&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){T=ct},setClear:function(ct,ht,Rt,et,Ft){Ft===!0&&(ct*=et,ht*=et,Rt*=et),$.set(ct,ht,Rt,et),nt.equals($)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy($))},reset:function(){T=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if($!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),$=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return $},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!T&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if($&&(ht=Uc[ht]),nt!==ht){switch(ht){case js:i.depthFunc(i.NEVER);break;case tr:i.depthFunc(i.ALWAYS);break;case er:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case nr:i.depthFunc(i.EQUAL);break;case ir:i.depthFunc(i.GEQUAL);break;case sr:i.depthFunc(i.GREATER);break;case rr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){T=ht},setClear:function(ht){ct!==ht&&(ct=ht,$&&(ht=1-ht),i.clearDepth(ht))},reset:function(){T=!1,tt=null,nt=null,ct=null,$=!1}}}function s(){let T=!1,$=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ft=null;return{setTest:function(bt){T||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){$!==bt&&!T&&(i.stencilMask(bt),$=bt)},setFunc:function(bt,ut,Ot){(tt!==bt||nt!==ut||ct!==Ot)&&(i.stencilFunc(bt,ut,Ot),tt=bt,nt=ut,ct=Ot)},setOp:function(bt,ut,Ot){(ht!==bt||Rt!==ut||et!==Ot)&&(i.stencilOp(bt,ut,Ot),ht=bt,Rt=ut,et=Ot)},setLocked:function(bt){T=bt},setClear:function(bt){Ft!==bt&&(i.clearStencil(bt),Ft=bt)},reset:function(){T=!1,$=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ft=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,u={},d={},h={},g=new WeakMap,_=[],y=null,m=!1,p=null,b=null,I=null,E=null,w=null,A=null,f=null,S=new Ht(0,0,0),L=0,C=!1,U=null,H=null,D=null,B=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Z>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),J=new jt().fromArray(_t),ft=new jt().fromArray(Vt);function vt(T,$,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(T,ht),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D($+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Mi),ie(!1),Je(_o),pt(i.CULL_FACE),oe(ni);function pt(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function Nt(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function ce(T,$){return T===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===$&&h[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),h[i.DRAW_FRAMEBUFFER]=$,h[i.READ_FRAMEBUFFER]=$,!0):h[T]===$?!1:(i.bindFramebuffer(T,$),h[T]=$,!0)}function wt(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),h[T]||null}function Yt(T,$){let tt=_,nt=!1;if(T){tt=g.get($),tt===void 0&&(tt=[],g.set($,tt));let ct=T.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ne(T){return y!==T?(i.useProgram(T),y=T,!0):!1}let kt={[ii]:i.FUNC_ADD,[sc]:i.FUNC_SUBTRACT,[rc]:i.FUNC_REVERSE_SUBTRACT};kt[ac]=i.MIN,kt[oc]=i.MAX;let _e={[lc]:i.ZERO,[cc]:i.ONE,[hc]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[gc]:i.SRC_ALPHA_SATURATE,[pc]:i.DST_COLOR,[dc]:i.DST_ALPHA,[uc]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[mc]:i.ONE_MINUS_DST_COLOR,[fc]:i.ONE_MINUS_DST_ALPHA,[_c]:i.CONSTANT_COLOR,[xc]:i.ONE_MINUS_CONSTANT_COLOR,[vc]:i.CONSTANT_ALPHA,[yc]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(T,$,tt,nt,ct,ht,Rt,et,Ft,bt){if(T===ni){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),T!==ic){if(T!==p||bt!==C){if((b!==ii||w!==ii)&&(i.blendEquation(i.FUNC_ADD),b=ii,w=ii),bt)switch(T){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFunc(i.ONE,i.ONE);break;case vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Tt("WebGLState: Invalid blending: ",T);break}else switch(T){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vo:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yo:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",T);break}I=null,E=null,A=null,f=null,S.set(0,0,0),L=0,p=T,C=bt}return}ct=ct||$,ht=ht||tt,Rt=Rt||nt,($!==b||ct!==w)&&(i.blendEquationSeparate(kt[$],kt[ct]),b=$,w=ct),(tt!==I||nt!==E||ht!==A||Rt!==f)&&(i.blendFuncSeparate(_e[tt],_e[nt],_e[ht],_e[Rt]),I=tt,E=nt,A=ht,f=Rt),(et.equals(S)===!1||Ft!==L)&&(i.blendColor(et.r,et.g,et.b,Ft),S.copy(et),L=Ft),p=T,C=!1}function Ge(T,$){T.side===gn?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=T.side===Re;$&&(tt=!tt),ie(tt),T.blending===Pi&&T.transparent===!1?oe(ni):oe(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let nt=T.stencilWrite;l.setTest(nt),nt&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),De(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(T){U!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),U=T)}function Je(T){T!==tc?(pt(i.CULL_FACE),T!==H&&(T===_o?i.cullFace(i.BACK):T===ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),H=T}function xe(T){T!==D&&(G&&i.lineWidth(T),D=T)}function De(T,$,tt){T?(pt(i.POLYGON_OFFSET_FILL),(B!==$||k!==tt)&&(B=$,k=tt,a.getReversed()&&($=-$,tt=-tt),i.polygonOffset($,tt))):Nt(i.POLYGON_OFFSET_FILL)}function He(T){T?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function ke(T){T===void 0&&(T=i.TEXTURE0+K-1),Q!==T&&(i.activeTexture(T),Q=T)}function P(T,$,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+K-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==T||nt.texture!==$)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(T,$||Et[T]),nt.type=T,nt.texture=$)}function We(){let T=gt[Q];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(T){Tt("WebGLState:",T)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(T){Tt("WebGLState:",T)}}function rt(){try{i.texSubImage2D(...arguments)}catch(T){Tt("WebGLState:",T)}}function de(){try{i.texSubImage3D(...arguments)}catch(T){Tt("WebGLState:",T)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Tt("WebGLState:",T)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Tt("WebGLState:",T)}}function M(){try{i.texStorage2D(...arguments)}catch(T){Tt("WebGLState:",T)}}function x(){try{i.texStorage3D(...arguments)}catch(T){Tt("WebGLState:",T)}}function N(){try{i.texImage2D(...arguments)}catch(T){Tt("WebGLState:",T)}}function j(){try{i.texImage3D(...arguments)}catch(T){Tt("WebGLState:",T)}}function Y(T){return d[T]!==void 0?d[T]:i.getParameter(T)}function it(T,$){d[T]!==$&&(i.pixelStorei(T,$),d[T]=$)}function at(T){J.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),J.copy(T))}function X(T){ft.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),ft.copy(T))}function q(T,$){let tt=c.get($);tt===void 0&&(tt=new WeakMap,c.set($,tt));let nt=tt.get(T);nt===void 0&&(nt=i.getUniformBlockIndex($,T.name),i.uniformBlockBinding($,nt,nt),tt.set(T,nt))}function st(T,$,tt){let ct=c.get($).get(T);o[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),o[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,gt={},h={},o={},g=new WeakMap,_=[],y=null,m=!1,p=null,b=null,I=null,E=null,w=null,A=null,f=null,S=new Ht(0,0,0),L=0,C=!1,U=null,H=null,D=null,B=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Nt,bindFramebuffer:ce,getBoundFramebuffer:wt,drawBuffers:Yt,useProgram:ne,setBlending:oe,setMaterial:Ge,setFlipSided:ie,setCullFace:Je,setLineWidth:xe,setPolygonOffset:De,setScissorTest:He,activeTexture:ke,bindTexture:P,unbindTexture:We,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:N,texImage3D:j,pixelStorei:it,getParameter:Y,updateUBOMapping:q,uniformBlockBinding:st,texStorage2D:M,texStorage3D:x,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Lt,scissor:at,viewport:X,reset:xt}}function Ym(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,u=new WeakMap,d=new Set,h,g=new WeakMap,_=new Set,y=new FinalizationRegistry(M=>_.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,x){return m?new OffscreenCanvas(M,x):Xi("canvas")}function b(M,x,N){let j=1,Y=Lt(M);if((Y.width>N||Y.height>N)&&(j=N/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let it=Math.floor(j*Y.width),at=Math.floor(j*Y.height);h===void 0&&(h=p(it,at));let X=x?p(it,at):h;return X.width=it,X.height=at,X.getContext("2d").drawImage(M,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+it+"x"+at+")."),X}else return"data"in M&&It("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),M;return M}function I(M){return M.type===Be&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function E(M){i.generateMipmap(M)}function w(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(M,x,N,j,Y,it=!1){if(M!==null){if(i[M]!==void 0)return i[M];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8),N===i.UNSIGNED_SHORT&&at&&(X=at.R16_EXT),N===i.SHORT&&at&&(X=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),x===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8),N===i.UNSIGNED_SHORT&&at&&(X=at.RG16_EXT),N===i.SHORT&&at&&(X=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&at&&(X=at.RGB16_EXT),N===i.SHORT&&at&&(X=at.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let q=it?$i:$t.getTransfer(Y);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=q===Jt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&at&&(X=at.RGBA16_EXT),N===i.SHORT&&at&&(X=at.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function f(M,x){let N;return M?x===null||x===sn||x===si?N=i.DEPTH24_STENCIL8:x===Be?N=i.DEPTH32F_STENCIL8:x===Di&&(N=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===sn||x===si?N=i.DEPTH_COMPONENT24:x===Be?N=i.DEPTH_COMPONENT32F:x===Di&&(N=i.DEPTH_COMPONENT16),N}function S(M,x){return I(M)===!0||M.isFramebufferTexture&&M.minFilter!==ae&&M.minFilter!==ve?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function L(M){let x=new WeakRef(M);n.get(M).__ref=x,_.add(x),y.register(M,x,x)}function C(M){let x=n.get(M).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function U(M){D(M.target)}function H(M){B(M.target)}function D(M){M.removeEventListener("dispose",U),C(M),K(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&d.delete(M)}function B(M){M.removeEventListener("dispose",H),C(M),Z(M)}function k(){for(let M of _){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):D(x))}_.clear(),d.clear()}function K(M){let x=n.get(M);if(x.__webglInit===void 0)return;let N=M.source,j=g.get(N);if(j){let Y=j[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&G(M),Object.keys(j).length===0&&g.delete(N)}n.remove(M)}function G(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let N=M.source,j=g.get(N);delete j[x.__cacheKey],a.memory.textures--}function Z(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let N=M.depthTexture;if(N&&N.renderTarget===M&&D(N),M.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let it=0;it<x.__webglFramebuffer[Y].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[Y][it]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=M.textures;for(let Y=0,it=j.length;Y<it;Y++){let at=n.get(j[Y]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[Y])}n.remove(M)}let W=0;function Q(){W=0}function gt(){return W}function _t(M){W=M}function Vt(){let M=W;return M>=s.maxTextures&&It("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,M}function J(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function ft(M,x){let N=n.get(M);if(M.isVideoTexture&&de(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let j=M.image;if(j===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,M,x);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function vt(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Et(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function pt(M,x){let N=n.get(M);if(M.version>0&&N.__version!==M.version){Ge(N,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let Nt={[ar]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[Pr]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[ve]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},wt={[wc]:i.NEVER,[Go]:i.ALWAYS,[Cc]:i.LESS,[zo]:i.LEQUAL,[Rc]:i.EQUAL,[Vo]:i.GEQUAL,[Ic]:i.GREATER,[Pc]:i.NOTEQUAL};function Yt(M,x){let N=x.magFilter,j=x.minFilter;if(x.type===Be&&x.format!==hn&&x.format!==vn&&t.has("OES_texture_float_linear")===!1&&((N!==ae||j!==ae&&j!==Pr)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=ae,j=j!==ae&&j!==ve&&x.mipmaps.length>0?Pr:ae),i.texParameteri(M,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ce[N]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ce[j]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ae||x.minFilter!==Do&&x.minFilter!==Pn||x.type===Be&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(M,x){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",U),L(x));let j=x.source,Y=g.get(j);Y===void 0&&(Y={},g.set(j,Y));let it=J(x);if(it!==M.__cacheKey){Y[it]===void 0&&(Y[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Y[it].usedTimes++;let at=Y[M.__cacheKey];at!==void 0&&(Y[M.__cacheKey].usedTimes--,at.usedTimes===0&&G(x)),M.__cacheKey=it,M.__webglTexture=Y[it].texture}return N}function kt(M,x,N){return Math.floor(Math.floor(M/N)/x)}function _e(M,x,N,j){let it=M.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,j,x.data);else{it.sort((xt,T)=>xt.start-T.start);let at=0;for(let xt=1;xt<it.length;xt++){let T=it[at],$=it[xt],tt=T.start+T.count,nt=kt($.start,x.width,4),ct=kt(T.start,x.width,4);$.start<=tt+1&&nt===ct&&kt($.start+$.count-1,x.width,4)===nt?T.count=Math.max(T.count,$.start+$.count-T.start):(++at,it[at]=$)}it.length=at+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,T=it.length;xt<T;xt++){let $=it[xt],tt=Math.floor($.start/4),nt=Math.ceil($.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,N,j,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(M,x,N){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let Y=ne(M,x),it=x.source;e.bindTexture(j,M.__webglTexture,i.TEXTURE0+N);let at=n.get(it);if(it.version!==at.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=$t.getPrimaries($t.workingColorSpace),Ft=x.colorSpace===Dn?null:$t.getPrimaries(x.colorSpace),bt=x.colorSpace===Dn||et===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let q=b(x.image,!1,s.maxTextureSize);q=Ct(x,q);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),T=A(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Yt(j,x);let $,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||Y===!0,ht=it.dataReady,Rt=S(x,q);if(x.isDepthTexture)T=f(x.format===vn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,T,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,T,q.width,q.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,T,tt[0].width,tt[0].height);for(let et=0,Ft=tt.length;et<Ft;et++)$=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,st,xt,$.data):e.texImage2D(i.TEXTURE_2D,et,T,$.width,$.height,0,st,xt,$.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,T,q.width,q.height),ht&&_e(x,q,st,xt)):e.texImage2D(i.TEXTURE_2D,0,T,q.width,q.height,0,st,xt,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,T,tt[0].width,tt[0].height,q.depth);for(let et=0,Ft=tt.length;et<Ft;et++)if($=tt[et],x.format!==Ve)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Jo($.width,$.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=$.data.subarray(ut*bt/$.data.BYTES_PER_ELEMENT,(ut+1)*bt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,$.width,$.height,1,st,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,q.depth,st,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,T,$.width,$.height,q.depth,0,$.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,q.depth,st,xt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,T,$.width,$.height,q.depth,0,st,xt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,T,tt[0].width,tt[0].height);for(let et=0,Ft=tt.length;et<Ft;et++)$=tt[et],x.format!==Ve?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,st,$.data):e.compressedTexImage2D(i.TEXTURE_2D,et,T,$.width,$.height,0,$.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,st,xt,$.data):e.texImage2D(i.TEXTURE_2D,et,T,$.width,$.height,0,st,xt,$.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,T,q.width,q.height,q.depth),ht)if(x.layerUpdates.size>0){let et=Jo(q.width,q.height,x.format,x.type);for(let Ft of x.layerUpdates){let bt=q.data.subarray(Ft*et/q.data.BYTES_PER_ELEMENT,(Ft+1)*et/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,q.width,q.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,st,xt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,T,q.width,q.height,q.depth,0,st,xt,q.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,T,q.width,q.height,q.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,st,xt,q.data)):e.texImage3D(i.TEXTURE_3D,0,T,q.width,q.height,q.depth,0,st,xt,q.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,T,q.width,q.height);else{let et=q.width,Ft=q.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,T,et,Ft,0,st,xt,null),et>>=1,Ft>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==et){et.appendChild(q),d.add(x),et.onpaint=Ot=>{let he=Ot.changedElements;for(let Ye of d)he.includes(Ye.image)&&(Ye.needsUpdate=!0)},et.requestPaint();return}let Ft;try{Ft=et.getElementImageDefaultSize(q)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;et.requestPaint();return}let bt=Math.ceil(Ft.width),ut=Math.ceil(Ft.height);if(bt===0||ut===0)return;(ct||M.__width!==bt||M.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=bt,M.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Lt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,T,et.width,et.height)}for(let et=0,Ft=tt.length;et<Ft;et++)$=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,$):e.texImage2D(i.TEXTURE_2D,et,T,st,xt,$);x.generateMipmaps=!1}else if(nt){if(ct){let et=Lt(q);e.texStorage2D(i.TEXTURE_2D,Rt,T,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,q)}else e.texImage2D(i.TEXTURE_2D,0,T,st,xt,q);I(x)&&x.mipmapsAutoUpdate===!0&&E(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Ge(M,x,N){if(x.image.length!==6)return;let j=ne(M,x),Y=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+N);let it=n.get(Y);if(Y.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+N);let at=$t.getPrimaries($t.workingColorSpace),X=x.colorSpace===Dn?null:$t.getPrimaries(x.colorSpace),q=x.colorSpace===Dn||at===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,T=[];for(let ut=0;ut<6;ut++)!st&&!xt?T[ut]=b(x.image[ut],!0,s.maxCubemapSize):T[ut]=xt?x.image[ut].image:x.image[ut],T[ut]=Ct(x,T[ut]);let $=T[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=A(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=Y.dataReady,Ft=S(x,$);Yt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=f(x.format===vn,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,$.width,$.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,$.width,$.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,$.width,$.height);for(let ut=0;ut<6;ut++){bt=T[ut].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];x.format!==Ve?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,he.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ft++;let ut=Lt(T[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,T[ut].width,T[ut].height,tt,nt,T[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,T[ut].width,T[ut].height,0,tt,nt,T[ut].data);for(let Ot=0;Ot<bt.length;Ot++){let Ye=bt[Ot].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,Ye.width,Ye.height,tt,nt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,Ye.width,Ye.height,0,tt,nt,Ye.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,T[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,T[ut]);for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tt,nt,he.image[ut])}}}I(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),it.__version=Y.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ie(M,x,N,j,Y,it){let at=r.convert(N.format,N.colorSpace),X=r.convert(N.type),q=A(N.internalFormat,at,X,N.normalized,N.colorSpace),st=n.get(x),xt=n.get(N);if(xt.__renderTarget=x,!st.__hasExternalTextures){let T=Math.max(1,x.width>>it),$=Math.max(1,x.height>>it);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,it,q,T,$,x.depth,0,at,X,null):e.texImage2D(Y,it,q,T,$,0,at,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,xt.__webglTexture,0,re(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(M,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let j=x.depthTexture,Y=j&&j.isDepthTexture?j.type:null,it=f(x.stencilBuffer,Y),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),it,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,M)}else{let j=x.textures;for(let Y=0;Y<j.length;Y++){let it=j[Y],at=r.convert(it.format,it.colorSpace),X=r.convert(it.type),q=A(it.internalFormat,at,X,it.normalized,it.colorSpace);rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),q,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(M,x,N){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(x.depthTexture);Y.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!Y.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=Y.__webglTexture,X=re(x),q=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,st=x.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===hn)rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,q,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,q,at,0);else if(x.depthTexture.format===vn)rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,q,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,q,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(M){let x=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=j}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)xe(x.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?xe(x.__webglFramebuffer[0],M,0):xe(x.__webglFramebuffer,M,0);else if(N){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),Je(x.__webglDepthbuffer[j],M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,it)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Je(x.__webglDepthbuffer,M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(M,x,N){let j=n.get(M);x!==void 0&&ie(j.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&De(M)}function ke(M){let x=M.texture,N=n.get(M),j=n.get(x);M.addEventListener("dispose",H),L(M);let Y=M.textures,it=M.isWebGLCubeRenderTarget===!0,at=Y.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){N.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){N.__webglFramebuffer[X]=[];for(let q=0;q<x.mipmaps.length;q++)N.__webglFramebuffer[X][q]=i.createFramebuffer()}else N.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)N.__webglFramebuffer[X]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(at)for(let X=0,q=Y.length;X<q;X++){let st=n.get(Y[X]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&rt(M)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let q=Y[X];N.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[X]);let st=r.convert(q.format,q.colorSpace),xt=r.convert(q.type),T=A(q.internalFormat,st,xt,q.normalized,q.colorSpace,M.isXRRenderTarget===!0),$=re(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,T,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,N.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(N.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)ie(N.__webglFramebuffer[X][q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else ie(N.__webglFramebuffer[X],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);I(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let X=0,q=Y.length;X<q;X++){let st=Y[X],xt=n.get(st),T=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(T=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(T,xt.__webglTexture),Yt(T,st),ie(N.__webglFramebuffer,M,st,i.COLOR_ATTACHMENT0+X,T,0),I(st)&&E(T)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(X=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,j.__webglTexture),Yt(X,x),x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)ie(N.__webglFramebuffer[q],M,x,i.COLOR_ATTACHMENT0,X,q);else ie(N.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,X,0);I(x)?E(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&De(M)}function P(M){let x=M.textures;for(let N=0,j=x.length;N<j;N++){let Y=x[N];if(I(Y)&&Y.mipmapsAutoUpdate===!0){let it=w(M),at=n.get(Y).__webglTexture;e.bindTexture(it,at),E(it),e.unbindTexture()}}}let We=[];function se(M){if(M.samples>0){if(rt(M)===!1){let x=M.textures,N=M.width,j=M.height,Y=i.COLOR_BUFFER_BIT,it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(M),X=x.length>1;if(X)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,Y,i.NEAREST),o===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+st),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&We.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&o){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(M){return Math.min(s.maxSamples,M.samples)}function rt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(M){let x=a.render.frame;u.get(M)!==x&&(u.set(M,x),M.update())}function Ct(M,x){let N=M.colorSpace,j=M.format,Y=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==Wi&&N!==Dn&&($t.getTransfer(N)===Jt?(j!==Ve||Y!==Pe)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",N)),x}function Lt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=He,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=rt,this.dispose=k}function Km(i,t){function e(n,s=Dn){let r,a=$t.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===Lr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lo)return i.BYTE;if(n===No)return i.SHORT;if(n===Di)return i.UNSIGNED_SHORT;if(n===Dr)return i.INT;if(n===sn)return i.UNSIGNED_INT;if(n===Be)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===Oo)return i.ALPHA;if(n===Bo)return i.RGB;if(n===Ve)return i.RGBA;if(n===hn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Or)return i.RG_INTEGER;if(n===Br)return i.RGBA_INTEGER;if(n===fs||n===ps||n===ms||n===gs)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===Vr||n===Gr||n===Hr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kr||n===Wr||n===$r||n===Xr||n===qr||n===_s||n===Jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kr||n===Wr)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$r)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_s)return r.COMPRESSED_RG11_EAC;if(n===Jr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yr||n===Kr||n===Zr||n===Qr||n===jr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===ha||n===ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===fa||n===xs||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new is(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:Zm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends un{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,d=null,h=null,g=null,_=null,y=typeof XRWebGLBinding<"u",m=new cl,p={},b=e.getContextAttributes(),I=null,E=null,w=[],A=[],f=new Ut,S=null,L=null,C=new Ie;C.viewport=new jt;let U=new Ie;U.viewport=new jt;let H=[C,U],D=new Rr,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=w[J];return ft===void 0&&(ft=new Ti,w[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=w[J];return ft===void 0&&(ft=new Ti,w[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=w[J];return ft===void 0&&(ft=new Ti,w[J]=ft),ft.getHandSpace()};function K(J){let ft=A.indexOf(J.inputSource);if(ft===-1)return;let vt=w[ft];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<w.length;J++){let ft=A[J];ft!==null&&(A[J]=null,w[J].disconnect(ft))}B=null,k=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(I),g=null,h=null,d=null,s=null,E=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,pt=null;b.depth&&(pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?vn:hn,Et=b.stencil?si:sn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Fe(h.textureWidth,h.textureHeight,{format:Ve,type:Pe,depthTexture:new In(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Fe(g.framebufferWidth,g.framebufferHeight,{format:Ve,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let ft=0;ft<J.removed.length;ft++){let vt=J.removed[ft],Et=A.indexOf(vt);Et>=0&&(A[Et]=null,w[Et].disconnect(vt))}for(let ft=0;ft<J.added.length;ft++){let vt=J.added[ft],Et=A.indexOf(vt);if(Et===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=A.length){A.push(vt),Et=Nt;break}else if(A[Nt]===null){A[Nt]=vt,Et=Nt;break}if(Et===-1)break}let pt=w[Et];pt&&pt.connect(vt)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,vt=J.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),D.near=U.near=C.near=ft,D.far=U.far=C.far=vt,(B!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,k=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Et=J.parent,pt=D.cameras;W(D,Et);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],Et);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,D,Et)};function Q(J,ft,vt){vt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return o},this.setFoveation=function(J){o=J,h!==null&&(h.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let gt=null;function _t(J,ft){if(u=ft.getViewerPose(c||a),_=ft,u!==null){let vt=u.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Et=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,Et=!0);for(let wt=0;wt<vt.length;wt++){let Yt=vt[wt],ne=null;if(g!==null)ne=g.getViewport(Yt);else{let _e=d.getViewSubImage(h,Yt);ne=_e.viewport,wt===0&&(t.setRenderTargetTextures(E,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(E))}let kt=H[wt];kt===void 0&&(kt=new Ie,kt.layers.enable(wt),kt.viewport=new jt,H[wt]=kt),kt.matrix.fromArray(Yt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Yt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ne.x,ne.y,ne.width,ne.height),wt===0&&(D.matrix.copy(kt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Et===!0&&D.cameras.push(kt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let wt=d.getDepthInformation(vt[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let wt=0;wt<vt.length;wt++){let Yt=vt[wt].camera;if(Yt){let ne=p[Yt];ne||(ne=new is,p[Yt]=ne);let kt=d.getCameraImage(Yt);ne.sourceTexture=kt}}}}for(let vt=0;vt<w.length;vt++){let Et=A[vt],pt=w[vt];Et!==null&&pt!==void 0&&pt.update(Et,ft,c||a)}gt&&gt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Vt=new ch;Vt.setAnimationLoop(_t),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}},jm=new Kt,vh=new Dt;vh.set(-1,0,0,0,1,0,0,0,1);function tg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$o(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,I,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?o(m,p,b,I):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Re&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Re&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),I=b.envMap,E=b.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,b,I){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=I*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,t,e,n){let s={},r={};function a(b,I){let E=I.program;n.uniformBlockBinding(b,E,s[b.id])}function l(b,I){let E=s[b.id];E===void 0&&(_(b),E=o(b),s[b.id]=E,b.addEventListener("dispose",m));let w=I.program;n.updateUBOMapping(b,w);let A=t.render.frame;r[b.id]!==A&&(c(b),r[b.id]=A)}function o(b){let I=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],E=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let A=0,f=E.length;A<f;A++){let S=E[A];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)u(S[L],A,L,w);else u(S,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,I,E,w){if(h(b,I,E,w)===!0){let A=b.__offset,f=b.value;if(Array.isArray(f)){let S=0;for(let L=0;L<f.length;L++){let C=f[L],U=y(C,!0);d(C,b.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,b.__data)}}function d(b,I,E){typeof b=="number"||typeof b=="boolean"?I[E]=b:b.isMatrix3?(I[E]=b.elements[0],I[E+1]=b.elements[1],I[E+2]=b.elements[2],I[E+3]=0,I[E+4]=b.elements[3],I[E+5]=b.elements[4],I[E+6]=b.elements[5],I[E+7]=0,I[E+8]=b.elements[6],I[E+9]=b.elements[7],I[E+10]=b.elements[8],I[E+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-E),E):b.toArray(I,E)}function h(b,I,E,w){let A=b.value,f=I+"_"+E;if(Array.isArray(A)){w[f]===void 0&&(w[f]=[]);let S=w[f],L=!1;for(let C=0;C<A.length;C++)g(A[C],S,C)===!0&&(L=!0);return L}return g(A,w,f)}function g(b,I,E){if(I[E]===void 0)return typeof b=="number"||typeof b=="boolean"?I[E]=b:ArrayBuffer.isView(b)?I[E]=b.slice():I[E]=b.clone(),!0;{let w=I[E];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return I[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function _(b){let I=b.uniforms,E=0,w=16;for(let f=0,S=I.length;f<S;f++){let L=Array.isArray(I[f])?I[f]:[I[f]];for(let C=0,U=L.length;C<U;C++){let H=L[C],D=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(I[f])||Array.isArray(H.value),k=E;for(let G=0,Z=D.length;G<Z;G++){let W=D[G],Q=y(W,B),gt=E%w,_t=gt%Q.boundary,Vt=gt+_t;E+=_t,Vt!==0&&w-Vt<Q.storage&&(E+=w-Vt),G===0&&(k=E),E+=Q.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((E-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let A=E%w;return A>0&&(E+=w-A),b.__size=E,b.__cache={},this}function y(b,I){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):It("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(b){let I=b.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:p}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function ig(){return yn===null&&(yn=new Qi(ng,16,16,Xn,ze),yn.name="DFG_LUT",yn.minFilter=ve,yn.magFilter=ve,yn.wrapS=ln,yn.wrapT=ln,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var lh=class{constructor(t={}){let{canvas:e=Lc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Pe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=g,m=new Set([Br,Or,Ur]),p=new Set([Pe,sn,Di,si,Lr,Nr]),b=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,A=null,f=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,H=null,D=null,B=null,k=null;this._outputColorSpace=Ce;let K=0,G=0,Z=null,W=-1,Q=null,gt=new jt,_t=new jt,Vt=null,J=new Ht(0),ft=0,vt=e.width,Et=e.height,pt=1,Nt=null,ce=null,wt=new jt(0,0,vt,Et),Yt=new jt(0,0,vt,Et),ne=!1,kt=new Vn,_e=new pr,oe=!1,Ge=!1,ie=new Kt,Je=new V,xe=new jt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ke(){return Z===null?pt:1}let P=n;function We(v,R){return e.getContext(v,R)}let se,re,rt,de,Ct,Lt,M,x,N,j,Y,it,at,X,q,st,xt,T,$,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let R="webgl2";if(P=We(R,v),P===null)throw We(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Tt("WebGLRenderer: "+v.message),v}function Rt(){se=new pp(P),se.init(),nt=new Km(P,se),re=new ip(P,se,t,nt),rt=new Jm(P,se),re.reversedDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),D=P.createFramebuffer(),B=P.createFramebuffer(),k=P.createFramebuffer(),de=new _p(P),Ct=new Nm,Lt=new Ym(P,se,rt,Ct,re,nt,de),M=new fp(C),x=new mu(P),ct=new ep(P,x),N=new mp(P,x,de,ct),j=new vp(P,N,x,ct,de),T=new xp(P,re,Lt),q=new sp(Ct),Y=new Lm(C,M,se,re,ct,q),it=new tg(C,Ct),at=new Um,X=new Hm(se),xt=new tp(C,M,rt,j,_,o),st=new qm(C,j,re),ht=new eg(P,de,re,rt),$=new np(P,se,de),tt=new gp(P,se,de),de.programs=Y.programs,C.capabilities=re,C.extensions=se,C.properties=Ct,C.renderLists=at,C.shadowMap=st,C.state=rt,C.info=de}y!==Pe&&(L=new Mp(y,e.width,e.height,l,s,r));let et=new hl(C,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,Et,!1))},this.getSize=function(v){return v.set(vt,Et)},this.setSize=function(v,R,z=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,Et=R,e.width=Math.floor(v*pt),e.height=Math.floor(R*pt),z===!0&&(e.style.width=v+"px",e.style.height=R+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,Et*pt).floor()},this.setDrawingBufferSize=function(v,R,z){vt=v,Et=R,pt=z,e.width=Math.floor(v*z),e.height=Math.floor(R*z),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(y===Pe){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(wt)},this.setViewport=function(v,R,z,F){v.isVector4?wt.set(v.x,v.y,v.z,v.w):wt.set(v,R,z,F),rt.viewport(gt.copy(wt).multiplyScalar(ke()).round())},this.getScissor=function(v){return v.copy(Yt)},this.setScissor=function(v,R,z,F){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,R,z,F),rt.scissor(_t.copy(Yt).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){rt.setScissorTest(ne=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,z=!0){let F=0;if(v){let O=!1;if(Z!==null){let ot=Z.texture.format;O=m.has(ot)}if(O){let ot=Z.texture.type,yt=p.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),At=lt.r,Pt=lt.g,Wt=lt.b;yt?(b[0]=At,b[1]=Pt,b[2]=Wt,b[3]=mt,P.clearBufferuiv(P.COLOR,0,b)):(I[0]=At,I[1]=Pt,I[2]=Wt,I[3]=mt,P.clearBufferiv(P.COLOR,0,I))}else F|=P.COLOR_BUFFER_BIT}R&&(F|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),L!==null&&L.dispose(),xt.dispose(),at.dispose(),X.dispose(),Lt.dispose(),Ct.dispose(),M.dispose(),j.dispose(),N.dispose(),ct.dispose(),ht.dispose(),Y.dispose(),et.dispose(),et.removeEventListener("sessionstart",fl),et.removeEventListener("sessionend",pl),qn.stop()};function Ft(v){v.preventDefault(),ko("WebGLRenderer: Context Lost."),U=!0}function bt(){ko("WebGLRenderer: Context Restored."),U=!1;let v=de.autoReset,R=st.enabled,z=st.autoUpdate,F=st.needsUpdate,O=st.type;Rt(),de.autoReset=v,st.enabled=R,st.autoUpdate=z,st.needsUpdate=F,st.type=O}function ut(v){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ot(v){let R=v.target;R.removeEventListener("dispose",Ot),he(R)}function he(v){Ye(v),Ct.remove(v)}function Ye(v){let R=Ct.get(v).programs;R!==void 0&&(R.forEach(function(z){Y.releaseProgram(z)}),(v.isShaderMaterial||v.isNodeMaterial)&&Y.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,z,F,O,ot){R===null&&(R=De);let yt=O.isMesh&&O.matrixWorld.determinantAffine()<0,lt=Sh(v,R,z,F,O);rt.setMaterial(F,yt);let mt=z.index,At=1;if(F.wireframe===!0){if(mt=N.getWireframeAttribute(z),mt===void 0)return;At=2}let Pt=z.drawRange,Wt=z.attributes.position,St=Pt.start*At,zt=(Pt.start+Pt.count)*At;ot!==null&&(St=Math.max(St,ot.start*At),zt=Math.min(zt,(ot.start+ot.count)*At)),mt!==null?(St=Math.max(St,0),zt=Math.min(zt,mt.count)):Wt!=null&&(St=Math.max(St,0),zt=Math.min(zt,Wt.count));let le=zt-St;if(le<0||le===1/0)return;ct.setup(O,F,lt,z,mt);let Qt,Zt=$;if(mt!==null&&(Qt=x.get(mt),Zt=tt,Zt.setIndex(Qt)),O.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*ke()),Zt.setMode(P.LINES)):Zt.setMode(P.TRIANGLES);else if(O.isLine){let Me=F.linewidth;Me===void 0&&(Me=1),rt.setLineWidth(Me*ke()),O.isLineSegments?Zt.setMode(P.LINES):O.isLineLoop?Zt.setMode(P.LINE_LOOP):Zt.setMode(P.LINE_STRIP)}else O.isPoints?Zt.setMode(P.POINTS):O.isSprite&&Zt.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Zt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Me=O._multiDrawStarts,Mt=O._multiDrawCounts,we=O._multiDrawCount,qt=mt?x.get(mt).bytesPerElement:1,Jn=Ct.get(F).currentProgram.getUniforms();for(let Se=0;Se<we;Se++)Jn.setValue(P,"_gl_DrawID",Se),Zt.render(Me[Se]/qt,Mt[Se])}else if(O.isInstancedMesh)Zt.renderInstances(St,le,O.count);else if(z.isInstancedBufferGeometry){let Me=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Mt=Math.min(z.instanceCount,Me);Zt.renderInstances(St,le,Mt)}else Zt.render(St,le)};function dl(v,R,z,F){H!==null&&v.isNodeMaterial&&H.setObject(F,v),oe===!0&&q.setState(v,z,!1),v.transparent===!0&&v.side===gn&&v.forceSinglePass===!1?(v.side=Re,v.needsUpdate=!0,Ui(v,R,F),v.side=Wn,v.needsUpdate=!0,Ui(v,R,F),v.side=gn):Ui(v,R,F)}this.compile=function(v,R,z=null){z===null&&(z=v),H!==null&&H.renderStart(v,R,z),A=X.get(z),A.init(R),S.push(A),z.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(A.pushLight(O),O.castShadow&&A.pushShadow(O))}),v!==z&&v.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(A.pushLight(O),O.castShadow&&A.pushShadow(O))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),Ge=this.localClippingEnabled,oe=q.init(this.clippingPlanes,Ge),oe===!0&&q.setGlobalState(this.clippingPlanes,R),H!==null&&st.render(A.state.shadowsArray,z,R);let F=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];dl(lt,z,R,O),F.add(lt)}else dl(ot,z,R,O),F.add(ot)}),A=S.pop(),H!==null&&H.renderEnd(),F},this.compileAsync=function(v,R,z=null){let F=this.compile(v,R,z);return new Promise(O=>{function ot(){if(F.forEach(function(yt){let mt=Ct.get(yt).currentProgram;(mt===void 0||mt.isReady())&&F.delete(yt)}),F.size===0){O(v);return}setTimeout(ot,10)}se.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ea=null;function yh(v){Ea&&Ea(v)}function fl(){qn.stop()}function pl(){qn.start()}let qn=new ch;qn.setAnimationLoop(yh),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(v){Ea=v,et.setAnimationLoop(v),v===null?qn.stop():qn.start()},et.addEventListener("sessionstart",fl),et.addEventListener("sessionend",pl),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(v,R);let z=et.enabled===!0&&et.isPresenting===!0,F=L!==null&&(Z===null||z)&&L.begin(C,Z);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(R),R=et.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,R,Z),A=X.get(v,S.length),A.init(R),A.state.textureUnits=Lt.getTextureUnits(),S.push(A),ie.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?_e.setFromArrayCamera(R):kt.setFromProjectionMatrix(ie,Xe,R.reversedDepth),Ge=this.localClippingEnabled,oe=q.init(this.clippingPlanes,Ge),w=at.get(v,f.length),w.init(),f.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=C.xr.getDepthSensingMesh();yt!==null&&Ta(yt,R,-1/0,C.sortObjects)}Ta(v,R,0,C.sortObjects),w.finish(),H!==null&&H.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(Nt,ce),He=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,He&&xt.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&q.beginShadows();let O=A.state.shadowsArray;if(st.render(O,v,R),oe===!0&&q.endShadows(),(F&&L.hasRenderPass())===!1){let yt=w.opaque,lt=w.transmissive;if(A.setupLights(),R.isArrayCamera){let mt=R.cameras;if(lt.length>0)for(let At=0,Pt=mt.length;At<Pt;At++){let Wt=mt[At];gl(yt,lt,v,Wt)}He&&xt.render(v);for(let At=0,Pt=mt.length;At<Pt;At++){let Wt=mt[At];ml(w,v,Wt,Wt.viewport)}}else lt.length>0&&gl(yt,lt,v,R),He&&xt.render(v),ml(w,v,R)}Z!==null&&G===0&&(Lt.updateMultisampleRenderTarget(Z),Lt.updateRenderTargetMipmap(Z)),F&&L.end(C),v.isScene===!0&&v.onAfterRender(C,v,R),ct.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(A=S[S.length-1],Lt.setTextureUnits(A.state.textureUnits),oe===!0&&q.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,H!==null&&H.renderEnd()};function Ta(v,R,z,F){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let yt=R.isArrayCamera?_e:kt;if(!v.frustumCulled||v.intersectsFrustum(yt)){F&&xe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);let lt=j.update(v),mt=v.material;mt.visible&&w.push(v,lt,mt,z,xe.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=R.isArrayCamera?_e:kt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),xe.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),xe.copy(lt.boundingSphere.center)),xe.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(mt)){let At=lt.groups;for(let Pt=0,Wt=At.length;Pt<Wt;Pt++){let St=At[Pt],zt=mt[St.materialIndex];zt&&zt.visible&&w.push(v,lt,zt,z,xe.z,St,R)}}else mt.visible&&w.push(v,lt,mt,z,xe.z,null,R)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)Ta(ot[yt],R,z,F)}function ml(v,R,z,F){let{opaque:O,transmissive:ot,transparent:yt}=v;A.setupLightsView(z),oe===!0&&q.setGlobalState(C.clippingPlanes,z),F&&rt.viewport(gt.copy(F)),O.length>0&&bs(O,R,z),ot.length>0&&bs(ot,R,z),yt.length>0&&bs(yt,R,z),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function gl(v,R,z,F){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let St=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new Fe(1,1,{generateMipmaps:!0,type:St?ze:Pe,minFilter:Pn,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let ot=A.state.transmissionRenderTarget[F.id],yt=F.viewport||gt;ot.setSize(yt.z*C.transmissionResolutionScale,yt.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),mt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(ot),C.getClearColor(J),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),He&&xt.render(z);let Pt=C.toneMapping;C.toneMapping=_n;let Wt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),oe===!0&&q.setGlobalState(C.clippingPlanes,F),bs(v,z,F),Lt.updateMultisampleRenderTarget(ot),Lt.updateRenderTargetMipmap(ot),se.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let zt=0,le=R.length;zt<le;zt++){let Qt=R[zt],{object:Zt,geometry:Me,material:Mt,group:we}=Qt;if(Mt.side===gn&&Zt.layers.test(F.layers)){let qt=Mt.side;Mt.side=Re,Mt.needsUpdate=!0,_l(Zt,z,F,Me,Mt,we),Mt.side=qt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Lt.updateMultisampleRenderTarget(ot),Lt.updateRenderTargetMipmap(ot))}C.setRenderTarget(lt,mt,At),C.setClearColor(J,ft),Wt!==void 0&&(F.viewport=Wt),C.toneMapping=Pt}function bs(v,R,z){let F=R.isScene===!0?R.overrideMaterial:null;for(let O=0,ot=v.length;O<ot;O++){let yt=v[O],{object:lt,geometry:mt,group:At}=yt,Pt=yt.material;Pt.allowOverride===!0&&F!==null&&(Pt=F),lt.layers.test(z.layers)&&_l(lt,R,z,mt,Pt,At)}}function _l(v,R,z,F,O,ot){H!==null&&O.isNodeMaterial&&H.setObject(v,O),v.onBeforeRender(C,R,z,F,O,ot),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(C,R,z,F,v,ot),O.transparent===!0&&O.side===gn&&O.forceSinglePass===!1?(O.side=Re,O.needsUpdate=!0,C.renderBufferDirect(z,R,F,O,v,ot),O.side=Wn,O.needsUpdate=!0,C.renderBufferDirect(z,R,F,O,v,ot),O.side=gn):C.renderBufferDirect(z,R,F,O,v,ot),v.onAfterRender(C,R,z,F,O,ot)}function xl(v){let R=0;for(let z of v)z.texture!==null&&R++;return R}function Ui(v,R,z){R.isScene!==!0&&(R=De);let F=Ct.get(v),O=A.state.lights,ot=A.state.shadowsArray,yt=O.state.version,lt=Y.getParameters(v,O.state,ot,R,z,A.state.lightProbeGridArray),mt=Y.getProgramCacheKey(lt),At=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,F.fog=R.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=M.get(v.envMap||F.environment,Pt),F.envMapRotation=F.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",Ot),At=new Map,F.programs=At,F.programVariants=new Map);let Wt=At.get(mt);if(Wt!==void 0){if(F.currentProgram===Wt&&F.lightsStateVersion===yt)return yl(v,lt),Wt}else lt.uniforms=Y.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,z,lt),v.onBeforeCompile(lt,C),Wt=Y.acquireProgram(lt,mt),At.set(mt,Wt),F.uniforms=lt.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=q.uniform),yl(v,lt),F.needsLights=Ah(v),F.lightsStateVersion=yt,F.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.sunLights.value=O.state.sun,St.sunLightShadows.value=O.state.sunShadow,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.sunShadowMatrix.value=O.state.sunShadowMatrix,St.sunShadowCascade.value=O.state.sunShadowCascade,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),F.numLightProbeGrids=xl(A.state.lightProbeGridArray),F.currentProgram=Wt,F.uniformsList=null,Wt}function Mh(v,R,z,F,O){let ot=Ct.get(v),yt=ot.currentProgram.id+","+F+","+O,lt=ot.programVariants.get(yt);return lt===void 0?(lt=Ui(v,R,z),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=O),lt}function vl(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=Li.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function yl(v,R){let z=Ct.get(v);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.batchingColor=R.batchingColor,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.instancingMorph=R.instancingMorph,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function Sh(v,R,z,F,O){R.isScene!==!0&&(R=De),Lt.resetTextureUnits();let ot=R.fog,yt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?R.environment:null,lt=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:$t.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,At=M.get(F.envMap||yt,mt),Pt=F.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Wt=!!z.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!z.morphAttributes.position,zt=!!z.morphAttributes.normal,le=!!z.morphAttributes.color,Qt=_n;F.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qt=C.toneMapping);let Zt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=Zt!==void 0?Zt.length:0,Mt=Ct.get(F),we=A.state.lights;if(oe===!0&&(Ge===!0||v!==Q)){let te=v===Q&&F.id===W;q.setState(F,v,te)}let qt=!1,Jn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||O.isBatchedMesh&&Mt.batching===!1||!O.isBatchedMesh&&Mt.batching===!0||O.isBatchedMesh&&Mt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Mt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Mt.instancing===!1||!O.isInstancedMesh&&Mt.instancing===!0||O.isSkinnedMesh&&Mt.skinning===!1||!O.isSkinnedMesh&&Mt.skinning===!0||O.isInstancedMesh&&Mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Mt.instancingMorph===!1&&O.morphTexture!==null||Mt.envMap!==At||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==q.numPlanes||Mt.numIntersection!==q.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Wt||Mt.morphTargets!==St||Mt.morphNormals!==zt||Mt.morphColors!==le||Mt.morphTargetsCount!==Me||Mt.numLightProbeGrids!==xl(A.state.lightProbeGridArray)?qt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Qt)&&(Jn=!0):(qt=!0,Mt.__version=F.version);let Se=Mt.currentProgram;(qt===!0||Jn===!0)&&(Se=Jn===!0?Mh(F,R,O,lt,Qt):Ui(F,R,O),H&&F.isNodeMaterial&&H.onUpdateProgram(F,Se,Mt));let As=!1,Ln=!1,Yn=!1,Xt=Se.getUniforms(),ge=Mt.uniforms;if(rt.useProgram(Se.program)&&(As=!0,Ln=!0,Yn=!0),F.id!==W&&(W=F.id,Ln=!0),As||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xt.setValue(P,"projectionMatrix",v.projectionMatrix),Xt.setValue(P,"viewMatrix",v.matrixWorldInverse);let fe=Xt.map.cameraPosition;fe!==void 0&&fe.setValue(P,Je.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&Xt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Ln=!0,Yn=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&Xt.setValue(P,"sunShadowMap",we.state.sunShadowMap,Lt),we.state.directionalShadowMap.length>0&&Xt.setValue(P,"directionalShadowMap",we.state.directionalShadowMap,Lt),we.state.spotShadowMap.length>0&&Xt.setValue(P,"spotShadowMap",we.state.spotShadowMap,Lt),we.state.pointShadowMap.length>0&&Xt.setValue(P,"pointShadowMap",we.state.pointShadowMap,Lt)),O.isSkinnedMesh){Xt.setOptional(P,O,"bindMatrix"),Xt.setOptional(P,O,"bindMatrixInverse");let te=O.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),Xt.setValue(P,"boneTexture",te.boneTexture,Lt))}O.isBatchedMesh&&(Xt.setOptional(P,O,"batchingTexture"),Xt.setValue(P,"batchingTexture",O._matricesTexture,Lt),Xt.setOptional(P,O,"batchingIdTexture"),Xt.setValue(P,"batchingIdTexture",O._indirectTexture,Lt),Xt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Xt.setValue(P,"batchingColorTexture",O._colorsTexture,Lt));let Ke=z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&T.update(O,z,Se),(Ln||Mt.receiveShadow!==O.receiveShadow)&&(Mt.receiveShadow=O.receiveShadow,Xt.setValue(P,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&R.environment!==null&&(ge.envMapIntensity.value=R.environmentIntensity),ge.dfgLUT!==void 0&&(ge.dfgLUT.value=ig()),Ln){if(Xt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&bh(ge,Yn),ot&&F.fog===!0&&it.refreshFogUniforms(ge,ot),it.refreshMaterialUniforms(ge,F,pt,Et,A.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=E,fe=0;for(let rn of A.state.lightProbeGridArray)rn.texture!==null&&(te.textures[fe]=rn.texture,te.min[fe]=rn.boundingBox.min,te.max[fe]=rn.boundingBox.max,te.resolution[fe]=rn.resolution,te.intensity[fe]=rn.intensity,fe++);for(let rn in te)te[rn].length=fe;ge.probesSH.value=te.textures,ge.probesMin.value=te.min,ge.probesMax.value=te.max,ge.probesResolution.value=te.resolution,ge.probesIntensity.value=te.intensity}Li.upload(P,vl(Mt),ge,Lt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Li.upload(P,vl(Mt),ge,Lt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xt.setValue(P,"center",O.center),Xt.setValue(P,"modelViewMatrix",O.modelViewMatrix),Xt.setValue(P,"normalMatrix",O.normalMatrix),Xt.setValue(P,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){let te=F.uniformsGroups;for(let fe=0,rn=te.length;fe<rn;fe++){let Sl=te[fe];ht.update(Sl,Se),ht.bind(Sl,Se)}}return Se}function bh(v,R){v.ambientLightColor.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function Ah(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(v,R,z){let F=Ct.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ct.get(v.texture).__webglTexture=R,Ct.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:z,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let z=Ct.get(v);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,z=0){Z=v,K=R,G=z;let F=null,O=!1,ot=!1;if(v){let lt=Ct.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Lt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Lt.rebindTextures(v,Ct.get(v.texture).__webglTexture,Ct.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Ct.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let At=Ct.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[R])?F=At[R][z]:F=At[R],O=!0):v.samples>0&&Lt.useMultisampledRTT(v)===!1?F=Ct.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?F=At[z]:F=At,gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest}else gt.copy(wt).multiplyScalar(pt).round(),_t.copy(Yt).multiplyScalar(pt).round(),Vt=ne;if(z!==0&&(F=D),rt.bindFramebuffer(P.FRAMEBUFFER,F)&&rt.drawBuffers(v,F),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),O){let lt=Ct.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,lt.__webglTexture,z)}else if(ot){let lt=R;for(let mt=0;mt<v.textures.length;mt++){let At=Ct.get(v.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,At.__webglTexture,z,lt)}}else if(v!==null&&z!==0){let lt=Ct.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,z)}W=-1};function Ml(v){let R=Ct.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=re.textureFormatReadable(v.format),R.__typeReadable=re.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,z,F,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let At=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let zt=Ml(Pt);if(zt.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-F&&z>=0&&z<=v.height-O&&P.readPixels(R,z,F,O,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,R,z,F,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Ct.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(R>=0&&R<=v.width-F&&z>=0&&z<=v.height-O){let At=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let zt=Ml(Pt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(R,z,F,O,nt.convert(Wt),nt.convert(St),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,At);let Qt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fc(P,Qt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,z=0){let F=Math.pow(2,-z),O=Math.floor(v.image.width*F),ot=Math.floor(v.image.height*F),yt=R!==null?R.x:0,lt=R!==null?R.y:0;Lt.setTexture2D(v,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,yt,lt,O,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,R,z=null,F=null,O=0,ot=0){let yt,lt,mt,At,Pt,Wt,St,zt,le,Qt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(z!==null)yt=z.max.x-z.min.x,lt=z.max.y-z.min.y,mt=z.isBox3?z.max.z-z.min.z:1,At=z.min.x,Pt=z.min.y,Wt=z.isBox3?z.min.z:0;else{let Xt=Math.pow(2,-O);yt=Math.floor(v.width*Xt),lt=Math.floor(v.height*Xt),v.isDataArrayTexture?mt=Qt.depth:v.isData3DTexture?mt=Math.floor(Qt.depth*Xt):mt=1,At=0,Pt=0,Wt=0}F!==null?(St=F.x,zt=F.y,le=F.z):(St=0,zt=0,le=0);let Zt=nt.convert(R.format),Me=nt.convert(R.type),Mt;R.isData3DTexture?(Lt.setTexture3D(R,0),Mt=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Lt.setTexture2DArray(R,0),Mt=P.TEXTURE_2D_ARRAY):(Lt.setTexture2D(R,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);let we=rt.getParameter(P.UNPACK_ROW_LENGTH),qt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Jn=rt.getParameter(P.UNPACK_SKIP_PIXELS),Se=rt.getParameter(P.UNPACK_SKIP_ROWS),As=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Qt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,At),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);let Ln=v.isDataArrayTexture||v.isData3DTexture,Yn=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let Xt=Ct.get(v),ge=Ct.get(R),Ke=Ct.get(Xt.__renderTarget),te=Ct.get(ge.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,Ke.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let fe=0;fe<mt;fe++)Ln&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(v).__webglTexture,O,Wt+fe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(R).__webglTexture,ot,le+fe)),P.blitFramebuffer(At,Pt,At+yt,Pt+lt,St,zt,St+yt,zt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Ct.has(v)){let Xt=Ct.get(v),ge=Ct.get(R);rt.bindFramebuffer(P.READ_FRAMEBUFFER,B),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let Ke=0;Ke<mt;Ke++)Ln?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xt.__webglTexture,O,Wt+Ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xt.__webglTexture,O),Yn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,ot,le+Ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,ot),O!==0?P.blitFramebuffer(At,Pt,At+yt,Pt+lt,St,zt,St+yt,zt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):Yn?P.copyTexSubImage3D(Mt,ot,St,zt,le+Ke,At,Pt,yt,lt):P.copyTexSubImage2D(Mt,ot,St,zt,At,Pt,yt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Yn?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Mt,ot,St,zt,le,yt,lt,mt,Zt,Me,Qt.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,St,zt,le,Qt.width,Qt.height,mt,Zt,Qt.data):P.texSubImage3D(Mt,ot,St,zt,le,yt,lt,mt,Zt,Me,Qt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,St,zt,yt,lt,Zt,Me,Qt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,St,zt,Qt.width,Qt.height,Zt,Qt.data):P.texSubImage2D(P.TEXTURE_2D,ot,St,zt,yt,lt,Zt,Me,Qt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,we),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Jn),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Se),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,As),ot===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){Ct.get(v).__webglFramebuffer===void 0&&Lt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Lt.setTextureCube(v,0):v.isData3DTexture?Lt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Lt.setTexture2DArray(v,0):Lt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){K=0,G=0,Z=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Aa=bl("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FBUWFBQWFBQWFBQVFBQVFBQVFBQVFBQVLi4uLy8vMDAxMjIyNDQ0NjY2ODg4Ojo6PDw8PT09Pj4/Pz8/QEBAPz8/Pj4+PT09Ozs7OTk5NjY2NDQ0MTExLi4vLCwsKSkqJycoJSUlIyMkIiIiICAhHx8gHh4fHR0eHBwdGxscGhsbGhobGRkaGRkaGBkZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhYXFhYXFhYXFRYXFRUXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVExQVLCwsLS0tLi4uLy8vMTExMjIzNDQ0NTU2Nzc3ODg4ODk5OTk5OTk5OTk5ODg4Nzc3NTU2NDQ0MTEyLy8wLS0tKysrKSkpJycnJSUlIyMkIiIiICAhHx8gHh4fHR0eHBwdGxwcGhsbGhobGRoaGRkaGBkZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhcYFhYXFhYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVKiorKysrKyssLC0tLi4vLzAwMTExMjIyMzMzMzM0NDQ0NDQ0NDQ0MzMzMjIzMTIyMTExLy8vLS0uLCwsKioqKCgoJicnJSUlIyMkISIiICAhHx8gHh4fHR0eHBwdGxwcGxscGhobGRoaGRkaGBkZGBgZGBgZFxgZFxcYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVKCgpKCkpKSkqKiorLCwsLS0tLi4uLy8vLzAwMDAwMDAwMDAwMDAwLy8vLi4uLS0uLS0tKyssKioqKCkpJycnJSUmJCQlIyMjISEiICAhHx8gHh4eHR0dHBwdGxscGxsbGhobGRoaGRkaGBkaGBgZGBgZFxgZFxgYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRUXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVJicnJycoJygoKCkpKSoqKisrKyssLCwsLC0tLS0tLS0tLS0tLS0tLCwsKysrKiorKioqKCkpJycoJiYmJCUlIyMkIiIjISEhHyAgHh8fHR4eHR0dHBwdGxscGhsbGhobGRoaGRkaGBkaGBgZGBgZGBgZFxgYFxcYFxcYFxcYFhcYFhcYFhYXFhYXFhYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVJSUmJSYmJiYnJycoKCgoKSkpKSkqKioqKiorKiorKisrKiorKioqKSkpKCgpJygoJycnJiYmJCQlIyMkIiIiISEiICAhHx8gHh4fHR4eHR0dHBwdGxscGhsbGhobGhobGRkaGRkaGBkZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVJCQkJCQlJSUlJSYmJiYnJycnJycnJycoJygoKCgoKCgoJycoJycnJiYmJSUmJSUlJCQlIyMkIiIjISEiICAhHyAgHx8gHh4fHR0eHB0dHBwdGxscGxscGhobGhobGRkaGRkaGBkZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVIiIjIyMjIyMkJCQkJCQlJCQlJSUlJSUmJSUmJSUmJSUmJSUlJCQlJCQkIyMkIiMjIiIjISEiICEhHyAgHx8fHh4fHh4eHR0eHB0dHBwdGxscGxscGhobGhobGRkaGRkaGBkaGBgZGBgZFxgZFxcYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVISEiISEiIiIiIiIjIiMjIyMjIyMkIyMkIyMkIyQkIyMkIyMjIiIjISIiISEiICAhICAgHx8gHh8fHh4fHR4eHR0eHR0dHBwdHBwdGxscGxscGhobGhobGRkaGRkaGRkaGBgZGBgZGBgZFxgYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVICAhICAhICEhISEhISEiISEiISEiISIiIiIiIiIiISIiISEiICEhICAhHx8gHx8gHh8fHh4fHh4eHR0eHR0dHB0dHBwdHBwcGxscGxscGhobGhobGRoaGRkaGBkaGBkZGBgZGBgZFxgYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVHx8gHx8gHyAgICAgICAhICAhICAhICEhICEhISEhICAhICAhHx8gHx8gHh4fHh4fHh4eHR0eHR0eHBwdHBwdHBwcGxwcGxscGhsbGhobGhobGRoaGRkaGBkaGBgZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhcXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExMVHh4fHh8fHx8gHx8gHx8gHx8gHx8gHyAgHyAgHyAgHx8gHh8fHh4fHh4eHR0eHR0eHR0dHBwdHBwdGxwcGxscGxscGxscGhsbGhobGRobGRkaGRkaGBkaGBgZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhcXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExMVHR4eHh4fHh4fHh4fHh4fHh4fHh4fHh4fHh8fHh4fHh4fHR4eHR0eHR0eHB0dHBwdHBwdGxwcGxscGxscGhsbGhsbGhobGhobGRoaGRkaGRkaGBkZGBgZGBgZGBgZFxgZFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExMVExMVHR0eHR0eHR0eHR0eHR4eHR4eHR4eHR4eHR4eHR0eHR0eHR0dHBwdHBwdHBwdGxwcGxscGxscGhsbGhobGhobGhobGRoaGRkaGRkaGBkaGBgZGBgZGBgZFxgZFxgYFxcYFxcYFxcYFhcYFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExQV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KioqKSoqKSkqKCgpEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFhcYFxcYFxcYFxgYGBgZGBkZGRkaGhobGxscHBwdHR0eHh4eHx8fICAgISEhIiIjIyQkJSUlJiYnKCgoKSkpKiorKyssLCwsLS0tLS0tLC0tLCwtLCwsKyssKysrKiorKSoqKCkpKCgoJygoJycoJycnEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRUXFRYXFRYXFhYXFhYXFhYXFhcYFxcYFxcYFxgZGBgZGRkaGhobGhsbGxscHBwdHR0eHh4eHx8fHyAgICEhIiIiIyMkJCQlJSUmJicnKCgoKCgpKSkpKioqKioqKioqKSoqKSkqKSkpKCgpKCgoJycoJiYnJiYmJSYmJSYmJSUmEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFhcYFxcYFxcYGBgZGBkZGRkaGhobGhsbGxscHBwdHR0dHR4eHh4fHx8gICAhISEiIiIjIyMkJCQkJSUlJiYmJiYnJycnJycoJycnJycnJycnJicnJiYmJSYmJSUmJCUlJCQlJCQkJCQkJCQkEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFhcYFxcYFxgYGBgZGBkaGRkaGhobGhsbGxscHBwdHB0dHR0eHh4eHh8fHyAgICAhISEiIiIiIyMjIyMkJCQkJCQlJCUlJCQlJCQlJCQlJCQlIyQkIyMkIyMkIyMjIiIjIiIjIiIjIiIjEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFxcYFxcYFxgZGBgZGRkaGRkaGhobGhobGxscGxwcHBwdHB0dHR0eHh4fHx8fHx8gICAhISEhISEiIiIiIiIjIiMjIiMjIiIjIiIjIiIjISIiISEiISEiISEiICEhICEhICEhISEiEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFxcYFxcYGBgZGBgZGRkaGRkaGhobGhobGxscGxscHBwdHBwdHR0eHR4eHh4fHh8fHx8gICAgICAhICEhISEhISEhISEhISEhICEhICAhICAhICAhHyAgHx8gHx8gHx8gHyAgEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFxcYFxgYGBgZGBgZGRkaGRkaGhobGhobGhsbGxscGxwcHBwdHR0dHR0eHR4eHh4fHh4fHx8fHx8gHx8gHyAgHx8gHx8gHx8gHx8gHx8gHx8fHh8fHh4fHh4fHh4fHh8fEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRYXFhYXFhYXFhYXFxcYFxcYFxgZGBgZGBgZGRkaGRkaGhobGhobGhsbGxscGxwcHBwdHBwdHB0dHR0eHR0eHR4eHh4fHh4fHh4fHh4fHh4fHh4fHh4fHh4fHh4eHR4eHR4eHR0eHR0eHR4eEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUXFRYXFhYXFhYXFhcYFxcYFxcYFxgZGBgZGBgZGRkaGRkaGRoaGhobGhobGxsbGxscGxscHBwcHBwdHBwdHB0dHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHB0dHB0dHB0dHB0dEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxgYGBgZGBgZGBkZGRkaGRkaGRoaGhobGhobGhsbGxscGxscGxwcHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdGxwdHBwdEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxgYFxgZGBgZGBgZGBkZGRkaGRkaGRoaGhobGhobGhsbGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscGxscEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUXFRYXFhYXFhYXFhcYFxcYFxcYFxcYFxgZGBgZGBgZGBkZGRkaGRkaGRkaGRoaGhobGhobGhobGhobGhsbGhsbGhsbGhsbGhsbGhsbGhsbGhsbGhsbGhobGhobGhobGhobEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFRUWFRUWFRUXFRYXFhYXFhYXFhcYFhcYFxcYFxcYFxgZGBgZGBgZGBgZGBkaGRkaGRkaGRkaGRoaGRoaGRobGhobGhobGhobGhobGhobGhobGhobGhobGhobGhobGRobGRobGRoaJCQkJSYmJycoKSkpKysrLS0uMDAwMzMzNjY2OTk5PT09QUFBRUVGSkpLUFBQVlZWXFxcY2NjaWlqcHBwdnZ2e3t7gICAg4ODhISFhYWFg4OEgYGBfn5+enp7dnZ3cnNzIyMjJCQlJiYmKCgoKioqLCwsLi4vMTExNDQ0Nzc3Ozs7Pz8/Q0NDSEhITU5OU1NTWlpaYGBgZ2dnbW5udHR0enp6fn9/goKChISEhISEg4ODgIGBfX1+eXl6dXV2cXFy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GBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBkZGBkZGBkZGBkaGRkaGRkaGRkaGRkaGRkaGRkaGRoaGRoaGRoaGhobGhobGhobGhobGhobGhobGhsbGhsbGxscGxscGxscGxwcGxscGxscGxscGxscGxscGhsbGhobGhobGhobGhobGRoaGRkaGRkaGRkaGBkZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBkZGBkZGBkZGBkaGBkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRoaGRoaGRoaGhobGhobGhobGhobGhobGhobGhsbGxsbGxscGxscGxscGxscGxwcGxwcHBwdHBwdHBwdHBwdHBwcGxwcGxscGxscGxscGxscGhsbGhobGhobGhobGhobGRoaGRkaGRkaGRkaGBkZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBgZGBkZGBkZGBkZGBkZGBkaGBkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRoaGRoaGRoaGhobGhobGhobGhobGhobGhobGhsbGxsbGxscGxscGxscGxwcGxwcHBwcHBwdHBwdHBwdHR0dHR0dHB0dHB0dHBwdHBwdHBwdHBwdHBwcGxwcGxwcGxscGxscGxscGxsbGhsbGhobGhobGhobGRoaGRkaGRkaGRkaGRkaGRkaGBkaGBkaGBkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRoaGRoaGRoaGRoaGhobGhobGhobGhobGhobGhsbGxsbGxscGxscGxscGxwcGxwcHBwdHBwdHBwdHBwdHBwdHBwdHBwdHB0dHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0dHB0dHB0dHBwdHBwdHBwdHBwcGxwcGxwcGxscGxscGxscGxsbGhsbGhobGhobGhobGhobGhobGhobGRoaGRoaGRoaGRoaGRoaGRoaGRoaGRoaGRoaGRoaGhobGhobGhobGhobGhobGhobGhobGhsbGxsbGxscGxscGxscGxscGxwcHBwcHBwdHBwdHBwdHBwdHB0dHB0dHB0dHR0dHR0dHR0dHR0eHR0eHh4fHh4fHh4fHh4fHh4eHh4eHh4eHR4eHR4eHR0eHR0eHR0eHR0eHR0dHB0dHB0dHBwdHBwdHBwdHBwcGxwcGxscGxscGxscGxscGxscGxscGxscGxsbGhsbGhsbGhsbGhsbGhsbGhsbGhsbGhsbGxsbGxscGxscGxscGxscGxscGxscGxwcHBwcHBwdHBwdHBwdHBwdHBwdHB0dHB0dHR0dHR0dHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR4eHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh4fHh4fHh4fHh4fHh4fHh4eHh4eHR4eHR4eHR0eHR0eHR0eHR0eHR0dHR0dHB0dHB0dHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHB0dHB0dHR0dHR0dHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR4eHR4eHh4eHh4eHh4eHh4eHh4eHh4eHh4fHh4fHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8fHx8fHx8fHh8fHh8fHh4fHh4fHh4fHh4fHh4fHh4eHh4eHh4eHR4eHR4eHR4eHR4eHR4eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR0eHR4eHR4eHh4eHh4eHh4eHh4eHh4eHh4fHh4fHh4fHh4fHh4fHh4fHh4fHh4fHh8fHh8fHx8fHx8fHx8fHx8gICAgICAgICAgICAhICAhICAhICAhICAhICAgICAgICAgICAgICAgICAgHyAgHyAgHyAgHx8gHx8gHx8gHx8gHx8gHx8gHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHh8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8gHx8gHx8gHx8gHyAgHyAgHyAgICAgICAgICEhICEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICEhICEhICEhICEhICEhICEhICAhICAhICAhICAhICAhICAhICAhICAhICAhICAhICAhICAgICAgICAgICAgICAgICAgICAgICAgICAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgHyAgICAgICAgICAgICAhICAhICAhICAhICAhICAhICAhICAhICAhICAhISEiISEiISEiISEiISIiISIiISIiISIiISIiISIiISIiISIiISIiISIiISEiISIiISIiISIiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICEhICEhISEhISEhISEhISEhISEhISEhISEhISEiISEiISEiISEiISEiISEiISEiISEiISEiISEiIiIiIiIiIiIiIiIjIiIjIiIjIiIjIiMjIiMjIiMjIiMjIiIjIiIjIiIjIiIjIiIjIiMjIiMjIiMjIiMjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjIiIjIiIjIiIiIiIiIiIiIiIiIiIiIiIjIiMjIyMjIyMjIyMjIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyQkIyQkJCQkJCQkIyQkIyQkIyQkIyQkIyMkIyMkIyQkIyQkIyQkIyQkIyQkIyQkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiMjIiMjIyMjIyMkIyMkJCQkJCQkJCQkJCQlJCQlJCQlJCUlJCUlJCUlJCUlJCUlJCUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCUlJCUlJCUlJCUlJCUlJCUlJCUlJCQlJCQlJCQlJCQlJCQlJCQlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyQkIyMkIyMkIyMkJCQkJCQkJCQlJCQlJSUlJSUlJSUlJSUmJSUmJSUmJSYmJSYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYnJiYnJiYnJiYnJiYnJiYnJiYnJiYnJiYnJiYnJiYnJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSYmJSYmJSUmJSUmJSUmJSUmJSUlJSUlJSUlJSUlJSUlJCUlJCQlJCQlJCQlJCQkJCQlJSUlJSUlJSUmJSUmJiYmJiYmJiYnJiYnJicnJicnJycnJycnJycnJycnJycnJycoJycoJycoJycoJycoJycoJycoJycoJycoJycoJygoJygoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoJygoJygoJycoJycoJycoJycoJycoJycoJycnJycnJycnJycnJicnJiYnJiYnJiYnJiYmJiYmJiYmJiYmJSYmJSUmJSUlJSUlJSUlJSUmJiYmJiYmJiYnJiYnJycnJycnJycnJycoJygoKCgoKCgoKCgoKCgoKCgpKCgpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkqKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKCgpKCgpKCgoKCgoKCgoKCgoJycoJycoJycnJycnJycnJycnJiYnJiYnJiYmJiYmJiYmJiYnJycnJycnJycoJygoKCgoKCgoKCgpKCkpKSkpKSkpKSkpKSkpKSkqKSkqKioqKioqKiorKiorKiorKisrKisrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKisrKisrKiorKiorKioqKioqKioqKSoqKSkqKSkpKSkpKSkpKCgpKCgpKCgoKCgoKCgoKCgoJygoJycoJycnJycnJycoKCgoKCgoKCgpKSkpKSkpKSkqKSoqKioqKioqKioqKioqKiorKysrKysrKysrKyssLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwtLCwtLC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLCwtLCwtLCwtLCwsLCwsLCwsLCwsLCwsKyssKysrKysrKysrKiorKioqKioqKioqKSoqKSkqKSkqKSkpKSkpKSkpKCgpKCgpKCgoKCkpKSkpKSkqKioqKioqKiorKisrKysrKysrKyssKyssKywsLCwsLCwsLCwtLS0tLS0tLS0uLS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4vLi4vLi4vLi4vLi4vLi8vLi8vLi8vLi4vLi4vLi4vLi4vLi4uLi4uLi4uLi4uLi4uLi4uLS4uLS0uLS0tLS0tLCwtLCwsLCwsLCwsKyssKyssKysrKysrKisrKiorKiorKioqKSoqKSkqKSkpKSkqKioqKisrKysrKywsLCwsLCwsLC0tLS0tLS0tLS0tLS0tLS0uLi4uLi4uLi4vLy8vLy8vLy8wLzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAwMDAwMDAwMDAwMDAwMDAwLzAwLy8wLy8vLy8vLi4vLi4uLi4uLS0uLS0tLS0tLS0tLCwtLCwsLCwsLCwsKyssKysrKysrKiorKioqKiorKysrLCwsLCwsLS0tLS0tLS4uLi4uLi4vLy8vLy8vLy8vLy8wMDAwMDAwMDAxMTExMTExMTEyMTEyMTEyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIzMjIzMjIzMjIzMjIzMjIzMjIzMjIzMjIzMjIzMjIyMjIyMjIyMjIyMjIyMjIyMTIyMTEyMTExMTExMDAxMDAwMDAwLy8vLy8vLy8vLi4uLi4uLS0uLS0tLS0tLC0tLCwsLCwsKyssKysrKyssLCwsLS0tLS4uLi4uLy8vLy8vMDAwMDAwMDAxMTExMTExMTExMjIyMjIyMzMzMzMzNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ1NDU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NDU1NDQ1NDQ1NDQ0NDQ0NDQ0NDQ0MzQ0MzMzMzMzMzMzMjIyMjIyMTExMTExMDAxMDAwLy8vLy8vLy8vLi4vLi4uLi4uLS0uLS0tLCwtLC0tLS0uLi4uLy8vLy8wMDAwMTExMTIyMjIyMjIzMzMzMzMzNDQ0NDQ0NTU1NTU1NjY2NjY2Njc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NjY3NjY2NjY2NjY2NjY2NTU2NTU1NTU1NDQ0NDQ0MzM0MzMzMjIyMTIyMTExMTExMDAxMDAwMDAwLy8vLi4vLi4uLi4uLy8vMDAwMTExMTEyMjIyMzMzNDQ0NTU1NTU1NjY2NjY2Njc3Nzc3ODg4ODk5OTk5Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OTo6OTk6OTk6OTk6OTk5OTk5OTk5OTk5ODg4ODg4Nzc3Nzc3NjY2NTU1NDQ1NDQ0MzM0MzMzMjIzMjIyMTExMDAwLzAwLy8vMDAxMTEyMjIzMzM0NDQ1NTU2Njc3Nzc4ODg4OTk5OTo6Ojo6Ozs7PDw8PT09PT0+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+PT09PT09PT09PDw8Ozs7Ojo7Ojo6OTk5ODg4Nzc3NjY2NTU2NTU1NDQ0MzMzMjIyMTExMTExMjIyMzM0NTU1NjY2Nzc3ODg4Ojo6Ozs7PDw8PT09Pj4+Pj4/Pz9AQEBAQUFBQkJCQkJDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQkNDQkJCQkJCQUFBQEBBP0BAPz8/Pj4+PDw9Ozs7Ojo6OTk5ODg4Nzc3NjY2NTU1NDQ0MzMzMzMzNDQ1NjY2Nzc3OTk5Ojo6PDw8PT09Pz8/QEBAQUFBQkJCQ0NDRERERUVFRkZGR0dHR0dHSEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhJSEhJSEhJSEhISEhISEhIR0dHRkZGRUVFREREQ0NDQkJCQUFBPz8/Pj4+PD09Ozs7Ojo6OTk5Nzc3NjY2NTU1NjY2Nzc3ODk5Ojo6PDw8Pj4+Pz9AQUFCQ0NDRUVFR0dHSEhISkpKS0tLTExMTU1NTU1OTk5OTk5PT09PT09PT09PTk9PTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5PT09PT09PT09PT09PT09PT09PT09PT09PTk5OTU1OTExNS0tMSkpKSUlJR0dIRkZGREREQkJCQUFBPz8/PT4+PDw8Ojo6OTk5ODg4ODg5Ojo6PDw8Pj4+QEBAQkJCRERER0dHSUlJS0xMTk5OUFBQUVFRU1NTVFRUVVVVVlZWVlZWV1dXV1dXV1dXV1dXV1dXVldXVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXVlZWVVZWVVVVU1NTUlJSUFBQTk5OTExMSkpKSEhIRkZGQ0REQkJCPz9APj4+PDw8Ojo7PDw8PT4+Pz9AQkJCRUVFR0dHSkpKTU1NUFBQU1NTVlZWWVlZW1tbXV1dXl5eX19fYGBgYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYGFhYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGFhYWFhYWFhYWFhYWFhYWFhYWFiYWJiYWFiYWFhYWFhYGBgX19fXl5eXFxcWlpaV1dXVFRUUVFRTk5OS0tLSUlJRkZGQ0NEQUFBPz8/PT09Pz8/QUFBQ0NER0dHSkpKTU1NUVFRVVVVWVlZXV1dYWFhZGRkZ2dnaWlpa2trbGxsbW1tbm5ubm5ubm5ubm5ubm5ubm5ubm5ubW1ubW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubW1ubW1ta2trampqZ2dnZGRkYWFhXV1dWVlZVVVWUVFSTk5OSkpLR0dHRERFQkJCQEBAQ0NDRUVFSEhIS0tMT09PU1NUWFhYXl5eY2NjaGhobW1tcXFxdXV1d3d3enp6e3t7fHx8fX19fX19fX19fX19fX19fX19fX19fHx9fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fX19fX19fX19fX19fX19fX19fX19fX19fX19fHx8e3t7enp6eHh4dXV1cXFxbW1taGhoY2NjXl5eWVlZVFRUUFBQTExMSEhIRkZGQ0NDRkZHSUlJTExMUVFRVVVVWlpbYGBgZ2dnbm5udXV1e3t7gIGBhYWFiIiIi4uLjIyMjo6Ojo6Oj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Oj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pjo6Ojo6OjIyMi4uLiIiIhYWFgICAe3t7dXV1bm5uZ2dnYWFhW1tbVVVVUVFRTU1NSUlJRkZGSkpKTU1NUVFRVlZWXFxcYmJiaWlqcnJyenp6g4ODi4uLkZGSl5eXm5ubnp6en5+goaGhoqKioqKio6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjoqKioqKioqKioqKioqKioqKioqKio6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjoqKioqKioqKioaGhn5+fnZ2dm5ubl5eXkZGRi4uLg4ODenp6cnJyampqYmJiXFxcVlZWUVFSTk5OSkpKTk5OUlJSVlZWXFxcY2Njampqc3NzfX19h4eHkZGRm5uboqKiqampra2tsLCwsrKytLS0tbW1tbW1tra2tra2t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3tra2tra2tra2tbW1tLS0srKysLCwra2tqampoqKimpqbkZGRh4eHfX19c3NzampqYmJiXFxcVlZWUlJSTk5OUlJSVlZWW1tbYWFiaWlpcnJyfHx8h4eHk5OTn5+fqampsrKyuLi4vb29wMDAw8PDxMTExcXFxsbGx8fHx8fHyMjIyMjIyMjIyMjIycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJyMjIyMjIyMjIyMjIx8fHx8fHxsbGxcXFxMTEw8PDwMDAvb29uLi4sbGyqampnp6ek5OTh4eHfHx8cXFyaWlpYWFhW1tbVlZWUlJSVlZWWlpbYGBgZ2dnb29veXl5hISEkJCQnZ2dqqqqtbW1vr6+xMTEycnJzc3Nz8/P0dHR0tLS09PT09PT1NTU1NTU1dXV1dXV1dXV1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1dXV1dXV1dXV1NTU1NTU09PT09PT0tLS0dHRz8/Pzc3NycnJxMTEvb29tLS0qampnZ2dkJCQg4ODeHh4bm5uZmZmX19gWlpaVlZWWltbX19fZGVlbGxsdXV1f39/i4uLmJiYpqamsrKyvb29xsbGzc3N0tLS1dXV19fX2dnZ2tra29vb3Nzc3Nzc3d3d3d3d3d3d3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3d3d3d3d3d3d3Nzc3Nzc29vb2tra2dnZ19fX1dXV0dHRzc3NxsbGvb29srKypaWlmJiYioqKfn5+dHR0a2trZGRkXl5eWlpaXl5eY2NjaGhocHBweXl5hISEkZGRnp6erKysuLi4w8PDzMzM0tLS1tbW2dna3Nzc3d3d3t7e39/f4ODg4ODg4eHh4eHh4uLi4uLi4uLi4uLi4uLi4uLi4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4uLi4uLi4uLi4uLi4uLi4uLi4eHh4eHh4eHh4ODg39/f3t7e3d3d3Nzc2dnZ1tbW0tLSy8vLw8PDuLi4q6urnp6ekJCQhISEeXl5cHBwaGhoYmJiXl5eYmJiZmZmbGxsdHR0fX19iYmJlZWVo6OjsLCwvLy8xsbGzs7O1NTU2NjY29vb3d3d39/f4ODg4eHh4eHh4uLi4uLi4+Pj4+Pj4+Pj4+Pj5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk4+Pj4+Pj4+Pj4+Pj4uLi4uLi4eHh4eHh4ODg39/f3d3d29vb2NjY1NTUzs7OxsbGvLy8r6+voqKilZWViIiIfX19c3Nza2tsZmZmYmJiZWVlaWlpb29vd3d3gICAjIyMmJiYpaWlsrKyvr6+x8fHz8/P1NTU2NjY29vb3Nzc3t7e39/f4ODg4ODg4eHh4eHh4uLi4uLi4uLi4uLi4uLi4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4uLi4uLi4uLi4uLi4uLi4eHh4eHh4ODg4ODg39/f3t7e3Nzc2trb2NjY1NTUzs7Ox8fHvb29srKypaWlmJiYi4uLgICAd3d3b29vaWlpZWVlaWlpbGxtcnJyeXl5goKCjo6OmpqapqamsrKyvb29xsbGzc3N0dHR1dXV19fX2dnZ2tra29vb3Nzc3d3d3d3d3t7e3t7e3t7e3t7e39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3t7e3t7e3t7e3t7e3d3d3d3d3Nzc29vb2tra2dnZ19fX1dXV0dHRzMzMxcXFvb29srKypqammZmZjY2NgoKCeXl5cXFybGxsaWlpbGxsb29vdHR0e3t7g4ODjo6OmZmZpaWlsLCwurq6wsLCyMjIzMzMz8/P0dHR09PT1NTU1dXV1tbW1tbW19fX19fX19fX2NjY2NjY2NjY2NjY2NjY2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2NjY2NjY2NjY2NjY2NjY19fX19fX19fX1tbW1tbW1dXV1NTU09PT0dHRz8/PzMzMyMjIwcHBurq6sLCwpaWlmZmZjY2Ng4ODenp6c3Nzb29vbGxsb29vcXFxdXV1e3t7g4ODjY2Nl5eXoqKirKystLS0u7u7wMDAxMTExsbGyMjIysrKy8vLzMzMzMzMzc3Nzc3Nzc3Nzs7Ozs7Ozs7Ozs7Ozs7Oz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozc3Nzc3Nzc3NzMzMy8vMy8vLysrKyMjIxsbGxMTEwMDAu7u7tLS0q6uroaGhlpaWjIyMg4ODe3t7dXV1cXFxb29vcXFxcnJydXV1enp7gYGBioqKk5OTnJycpaWlrKyssrKytra2ubm5u7u7vb29vr6+vr6/v7+/wMDAwMDAwMDAwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwMDAwMDAwMDAv7+/vr6+vb29vLy8u7u7uLi4tbW1sbGxq6urpKSkm5ubkpKSiYmJgYGBenp6dXV1cnJycXFxcnJyc3NzdXV1eXl5fn5+hYWFjY2NlZWVm5uboaGhpqamqamprKysra2tr6+vsLCwsLCwsbGxsbGxsbGxsrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysbGxsbGxsbGxsbGxsLCwr6+vrq6ura2tq6urqamppaWloKGhm5ublJSUjIyMhYWFfn5+eHh4dHR0c3NzcnJzc3NzcnJyc3NzdnZ2enp6gICAhoaGjIyMkZGRlpaWmZmZnJycnp6en5+foKCgoaGhoaGhoaGhoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGioqKioqKioqKioqKioqKioaGhoaGhoaGhoKCgoKCgn5+fnZ2dm5ubmJiYlZWVkJCQi4uLhYWFf39/enp6dnZ2c3NzcnJyc3NzcnJzcXFxcXFxc3NzdnZ2enp6fn5+g4ODhoaGioqKjIyNjo6OkJCQkZGRkpKSkpKSkpKSkpOTk5OTk5OTkpKTkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkZKSkZGSkZGSkZGSkZGSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkZGRkJCQj4+Pjo6OjIyMiYmJhoaGgoKCfX19eXl5dXV1cnJycXFxcXFxc3NzcXFxb29vbm5ub29vcHFxc3NzdnZ3enp6fHx8f39/gYGBgoKCg4ODhISEhISEhYWFhYWFhYWFhYWFhYWFhYWFhYWFhISEhISEhISEhISEhISEhISEg4OEg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4OEhISEhISEhISEhISEhISFhYWFhYWFhYWFhYWFhISFhISEhISEg4ODgoKCgYGBgICAfn5+e3t7eHh4dXV1cnJycHBwbm5ubm5ub29vcnJyb29vbGxsa2trampqa2trbW1tb29vcXFxc3NzdXV1dnZ2d3d3eHh4eHh4eXl5eXl5eXl5eXl5eXl5eXl5eXl5eHh4eHh4eHh4eHh4eHh4eHh4d3d4d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4d3h4eHh4eHh4eHh4eHh4eHh5eXl5eXl5eXl5eXl5eXl5eXl5eHh4eHh4d3d3dnZ2dXV1dHR0cnJycHBwbm5ubGxsa2trampqampqbGxscHBwbW1taWlpZ2dnZmZmZmZmZ2dnaGhoaWlpamprbGxsbW1tbW1ubm5ubm5ub29vb29vb29vb29vb29vbm5vbm5ubm5ubm5ubm5ubm5ubW5ubW1ubW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW5ubm5ubm5ubm5ubm5ubm5vb29vb29vb29vb29vb29vbm5vbm5ubm5ubW1tbGxsa2trampqaGhpZ2dnZmZmZWVlZWVlZmZmaWlpbG1taWlpZWVlY2NjYmJiYWFhYWFhYmJiYmJiY2NjZGRkZGRlZWVlZWVlZWZmZmZmZmZmZmZmZmZmZmZmZmZmZWVmZWVlZWVlZWVlZWVlZGRlZGRlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRlZGVlZWVlZWVlZWVlZWVlZWVmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZWVmZWVlZWVlZGRkY2NkY2NjYmJiYWFhYWFhYWFhYWFhY2NjZWVlaWlpZWVlYWFiX19fXV1dXFxcXFxcXFxcXFxcXFxdXV1dXV1eXl5eXl5eXl5eXl5fXl9fXl5fXl5fXl5fXl5eXl5eXl5eXV5eXV1eXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1eXl5eXl5eXl5eXl5eXl5fXl5fXl5fXl5fXl5fXl5eXl5eXV5eXV1dXF1dXFxcXFxcXFxcW1xcXFxcXV1dX19fYWFhZWVlYWFhXV1dWlpaWVlZV1hYV1dXV1dXV1dXV1dXV1dXV1hYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYV1hYV1dYV1dXV1dXV1dXVldXVlZXVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZXVlZXVldXV1dXV1dXV1dXV1dXV1dYV1dYWFhYWFhYWFhYWFhYV1hYV1hYV1dYV1hYV1dYV1dXV1dXV1dXVlZXVlZXV1dXV1hYWVlZWltbXV1dYWFhXF1dWVlZVlZXVVVVU1RUU1NTUlJTUlJSUlJSUlJSUlJTUlNTUlNTU1NTU1NTU1NTU1NTUlNTUlJTUlJSUlJSUVJSUVFSUVFSUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFSUVFSUlJSUlJSUlJSUlJTUlJTUlJTUlJTUlJTUlJTUlJTUlJSUlJSUlJSUlJSUlJSUlJSUlJTU1NUVVVVV1dXWVlZXV1dWFhZVVVWU1NTUVFRUFBQT09PTk5PTk5OTk5OTk5OTk5OTk5PTk5PTk5PTk5PTk5PTk5PTk5OTk5OTU5OTU1OTU1NTU1NTE1NTExNTExNTExNTExMTExMTExMTExMTExMTExMTExMTExMTExNTExNTExNTExNTE1NTU1NTU1NTU1OTU1OTU5OTU5OTU5OTU5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5PT09PUVFRU1NTVVVWWVlZVVVVUlJST09PTU5OTExNS0tMS0tLS0tLSkpLSktLS0tLS0tLSktLSktLSkpLSkpLSkpLSkpKSUpKSUlKSUlKSUlJSElJSEhJSEhJSEhJSEhISEhISEhIR0hIR0hIR0hISEhISEhISEhISEhJSEhJSEhJSElJSUlJSUlKSUlKSUpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpLSkpLSkpLSkpLS0tLS0tMTExMTU1NT09PUVFSVVVVUVFRTk5PTExNSktLSUlKSElJSEhJR0hIR0dIR0dIR0dIR0dIR0dIR0dHRkdHRkdHRkZHRkZHRkZGRUZGRUVGRUVGRUVGRUVGREVFREVFREVFREVFRERFRERFRERFRERFREVFREVFREVFREVFRUVGRUVGRUVGRUZGRUZGRkZHRkZHRkZHRkdHRkdHRkdHRkdHRkdHR0dHR0dHR0dIR0dIR0dIR0dIR0dIR0hISEhISEhJSUlKSkpLS0xMTk5OUVFRTk5OS0tMSUlKSEhIRkdHRkZGRUVGREVFRERFRERFRERFRERFQ0REQ0REQ0NEQ0NEQ0NEQ0NEQkNEQkNDQkJDQkJDQkJDQkJDQUJDQUJDQUJCQUJCQUJCQUJCQUJCQUJCQUJCQUJCQUJDQUJDQUJDQkJDQkJDQkJDQkNDQkNEQ0NEQ0NEQ0NEQ0REQ0REQ0REQ0REQ0REQ0RFRERFRERFREVFRUVFRUVGRUVGRUVGRkZGRkdHR0hISUlJSkpLTU1NSkpLSEhJRkZHRUVGRERFQ0NEQ0NEQkJDQkJDQUJDQUJCQUFCQUFCQUFCQEFCQEFCQEFBQEBBQEBBQEBBP0BBP0BBPz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9APz9AP0BBP0BBQEBBQEBBQEBBQEBBQEFCQEFCQEFCQUFCQUFCQUJDQkJDQkJDQkNEQ0NEQ0NEQ0RERERFRUVGRkZHSEhISkpKJCUlJCQlJCQkJCQkJCQkIyMkIyMkIyMjIyMjIyMjIiMjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiIjIiMjIyMjIyMjIyMjIyMkIyMkJCQkJCQkJCQkJCQlJCUlJiYmJiYmJiYmJSYmJSUmJSUlJSUlJSUlJCUlJCQlJCQlJCQlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQlJCQlJCQlJCUlJSUlJSUlJSUlJSUmJSUmJiYmJiYmJiYmKCgoKCgoJygoJycoJycnJycnJycnJycnJiYnJiYnJiYnJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYnJiYnJiYnJycnJycnJycnJycnJycoJycoKCgoKCgoKioqKioqKSkqKSkqKSkpKSkpKSkpKSkpKCkpKCgpKCgpKCgpKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgpKCgpKCgpKCkpKSkpKSkpKSkpKSkpKSkqKSkqKSoqKioqLCwsLCwsLCwsKywsKyssKyssKysrKysrKysrKysrKysrKysrKisrKiorKiorKiorKiorKiorKiorKisrKysrKysrKysrKysrKysrKysrKyssKyssKywsLCwsLCwsLCwsLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLS4uLS0uLS0uLS0uLS0tLS0tLS0tLS0tLS0tLS0tLS0uLS0uLS0uLS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMDExMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDAxMDExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMzQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0MzM0Nzc3Nzc3Nzc3Nzc4ODg4ODg4ODg4ODg4ODg4ODg4ODg5ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4Nzc4Nzc3Nzc3Nzc3Ojo6Ojs7Ozs7Ozs8PDw8PDw8PD09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PDw9PDw8PDw8Ozs8Ozs7Ojs7Ojo6Pj4+Pz8/Pz8/QEBAQUFBQUFBQkJCQkJCQkJDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQkJDQkJCQkJCQUFBQEFBQEBAPz8/Pz8/Pj4+QkJCQ0NDRERERUVFRkZGR0dHSEhISEhISUlJSUlJSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSUlJSUlJSEhISEhIR0dHRkZGRUVFREREQ0NDQkJCR0dHSEhISkpKS0tLTExMTk5OT09PUFBQUFFRUVFRUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUVJSUVFRUFBRUFBQT09PTk5OTExMS0tLSkpKSEhIR0dHTExMTk5OUFBQUlJSU1NUVVVVV1dXWFhYWVlaWlpaW1tbW1tbXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcW1tbW1tbWlpaWVlaWFhYV1dXVVVVU1NUUlJSUFBQTk5OTExMUlJSVFRUV1dXWVlZXFxcXl5eYGBhYmJiZGRkZWVlZmZmZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZmZmZWVlZGRkYmJiYGBgXl5eXFxcWVlZV1dXVFRUUlJSWFhZW1tbXl5eYmJiZWVlaGhoa2trbm5ucHBwcnJyc3NzdHR0dHR0dHR0dHR1dXV1dXV1dHR1dHR0dHR0dHR0c3NzcnJycHBwbm5ua2traGhoZWVlYWFiXl5eW1tbWFhYX19fYmNjZmZma2trb29vc3Nzd3d3e3t7fn5+gICAgYGBgoKCg4ODg4ODg4OEhISEhISEg4OEg4ODg4ODgoKCgYGBgICAfn5+e3t7d3d3c3Nzb29va2trZmZmYmJjX19fZmZmampqb29vdHR0enp6f39/hISEiIiIjIyMjo6PkJCQkpKSk5OTk5OTk5OTlJSUlJSUk5OTk5OTk5OTkpKSkJCQjo6OjIyMiIiIhISEf39/eXl6dHR0b29vampqZmZmbW1tcnJyd3d3fX19hISEioqKkJCQlZWWmpqanZ2dn5+foaGhoqKioqKio6Ojo6Ojo6Ojo6OjoqKioqKioaGhn5+fnZ2dmpqalZWVkJCQioqKhISEfX19d3d3cnJybW1tdHR0eXl5f39/hoaGjY2NlJSVm5uboaGhpaWmqampq6ysra2tr6+vr6+wsLCwsLCwsLCwsLCwr6+vr6+vra2tq6usqamppaWloaGhm5ublJSUjY2NhoaGf39/eXl5c3N0enp6f39/hoaGjY2NlZWVnJyco6Ojqamprq6usrKytLS0tra2uLi4ubm5ubm5urq6urq6ubm5ubm5uLi4tra2tLS0srKyrq6uqampo6OjnJyclJSUjY2NhYWFf39/eXp6f39/hISEiouLkpKSmZmaoaGhqKiorq6usrKytra2ubm5u7u7vLy8vb29vr6+vr6+vr6+vr6+vb29vLy8uru7ubm5tra2srKyra6uqKiooaGhmZmZkZKSioqKhISEf39/g4ODiIiIjY2OlJSUm5uboqKiqamprq6usrKytbW2uLi4urq6u7u7vLy8vb29vb29vb29vb29vLy8u7u7urq6uLi4tbW1srKyrq6uqKiooqKim5ublJSUjY2Nh4eHg4ODhYWFiYmJjo6OlJSUmpqaoKCgpqamqqqrrq6usbGxs7OztbW1tra2t7e3t7e3t7e3t7e3t7e3t7e3tra2tbW1s7OzsbGxrq6uqqqqpqamoKCgmpqalJSUjo6OiYmJhYWFhoaHiYmKjY2OkpKSl5eXnJycoKCgpKSkp6enqampq6urrKysra2trq6urq6urq6vrq6vrq6urq6ura2trKysq6urqampp6enpKSkoKCgnJycl5eXkpKSjY2NiYmJhoaGhoaGiIiIi4uLjo6OkpKSlpaWmZmZnJycnp6eoKCgoaGhoqKio6Ojo6OkpKSkpKSkpKSkpKSko6Oko6OjoqKioaGhoKCgnp6enJycmZmZlZWWkpKSjo6OiouLiIiIhoaGhISFhYWGh4eHiYmKjIyMjo+PkZGRk5OTlZWVlpaWl5eXl5iYmJiYmJiZmJiZmJmZmJmZmJiZmJiZmJiYl5iYl5eXlpaWlJWVk5OTkZGRjo6PjIyMiYmJh4eHhYWFhISEgYKCgoKCgoODhISEhYWGh4eHiYmJioqLi4uMjIyNjY2NjY2OjY6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6OjY6OjY2OjY2NjIyMi4uMioqKiImJh4eHhYWGg4SEgoKDgoKCgYKCfn5/fX5+fn5+fn5/f3+AgICBgYGCgoKCgoODg4OEg4SEhISEhISFhISFhISFhISFhISFhISFhISFhISFhISEg4SEg4OEgoODgoKCgYGBgICAf39/fn5/fX5+fX5+fn5+enp7eXl6eXl5eXl5eXl6eXp6enp7ent7e3t8e3t8e3x8e3x8e3x8e3x9e3x9e3x9e3x9e3x9e3x9e3x8e3x8e3t8e3t8e3t8enp7enp7eXl6eXl6eHl5eXl5eXl6enp7dnZ3dXV2dHR1dHR1c3R1c3R1dHR1dHR1dHR1dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHV2dHR2dHR1dHR1dHR1c3R1c3R1c3R1dHR1dXV2dnZ3cnNzcXFycHBxb29wb29wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wbm9wb29wb29wcHBxcXFycnNzOzs7Ozs7Ojo6Ojo6OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5Ojo6Ojo6Ozs7Ozs7QEBAQEBAPz8/Pz8/Pz8/Pj4/Pj4+Pj4+Pj4+Pj4+Pj4/Pz8/Pz8/Pz8/QEBAQEBARUVGRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVGS0xMTExMTExMTExMTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTExMTExMTExMS0tMUlJSU1NTVFRUVVVVVVVVVlZWVlZWVlZWVlZWVlZWVlZWVVVVVVVVVFRUU1NTUlJSWlpaW1tbXV1dXl5eYGBgYWFhYWFiYmJiYmJiYWFiYWFhYGBgXl5eXV1dW1tbWlpaYmJiZGRkZmZmaWlpa2trbW1tbm5ub29vb29vbm5ubW1ta2traWlpZmZmZGRkYWJiaWpqbW1tcHBwdHR0d3d3enp6fHx8fX19fX19fHx8enp6d3d3dHR0cHBwbW1taWpqcXFxdXV1eXl6fn5+goKDhoaGiImJioqKioqKiImJhoaGgoKCfn5+eXl6dXV1cXFxeHh4fHx8gYGBhoaHi4uLj4+QkpKSlJSUlJSUkpKSj4+Qi4uLhoaGgYGBfHx8eHh4fX19gYGChoaHi4uMkJCRlJWVl5eYmZmZmZmZl5eYlJSVkJCRi4uMhoaGgYGCfX19gICAhISEiImJjY2OkZGSlZWVl5iYmZmZmZmZl5iYlZWVkZGSjY2NiIiJhISEgICAgYGChIWFiIiJjIyMj4+QkpKTlJSVlZWWlZWWlJSVkpKTj4+QjIyMiIiJhIWFgYGCgYGCg4SEhoaHiImJi4uMjY2Ojo+Pj4+Qj4+Qjo+PjY2Oi4uMiImJhoaHg4OEgYGCf4CAgYGCgoOEhIWGhoaHh4iJiImKiYmKiYmKiImKh4iJhoaHhIWGgoOEgYGCf4CAfX1+fn5/f3+BgICCgYGDgoKEgoOEgoOFgoOFgoOEgoKEgYGDgICCf3+Bfn5/fX1+WVlZWVlZWFhYWFhYWFhYWFhYWVlZWVlZYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgZmZmZ2dnaGhoaGhoaGhoaGhoZ2dnZmZma2tsbW1ub29wcHBwcHBwb29wbW1ua2tsb3BwcnJzdHR1dXZ2dXZ2dHR1cnJzb3BwcnJzdXV2d3d4eHl6eHl6d3d4dXV2cnJzc3R1dnZ3eHh6eXp7eXp7eHh6dnZ3c3R1dHR1dnZ4eHh6eXp7eXp7eHh6dnZ4dHR1GRkaGBkaGBgZGBgZGBgZFxgZFxcYFxcYFhcYFhYYFhYXFRYXFRUXFRUWFBUWFBQWFBQWExQVExMVExMVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMVEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRobGhobGhscGRkaGBkaGBgZGBgZFxgZFxcZFxcYFhcYFhcYFhYXFRYXFRYXFRUXFRUWFBUWFBQWFBQVExQVExMVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMVEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxcYFxgZGBgZGBgZGBkaGRkaGRobGhobGhscGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYYFhYXFRYXFRUXFRUWFBUWFBUWFBQWExQVExQVExMVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxcYFxgZGBgZGBkZGRkaGRkaGRobGhobGxscGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFhYXFRYXFRUXFRUWFBUWFBQWFBQWExQVExQVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxcYFxgZGBgZGBkaGRkaGRkaGhobGhobGxscGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBUWFBQWFBQVExQVExQVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxcZFxgZGBgZGBkaGRkaGRoaGhobGhobGxscGRkaGRkaGBkZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBUWFBQWExQVExQVExMVExMVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRoaGhobGhobGxscGRkaGRkaGBkZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWFBQVExQVExQVExMVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRoaGhobGhsbGxscGRkaGRkaGBkZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQVExQVExMVExMVExMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMVExMVExMVExQVExQVFBQVFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBgZGRkaGRkaGRobGhobGhsbGxscGRkaGRkaGBkZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQVExQVExMVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMVExMVExMVExQVExQVFBQVFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBkZGRkaGRkaGRobGhobGhsbGxscGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQVExQVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMVExMVExMVExQVExQVFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBkZGRkaGRkaGRobGhobGhobGhsbGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQVExQVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExMVExQVExQVFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBkaGRkaGRkaGRoaGhobGhobGhobGRkaGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQVExQVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVExQVFBQWFBUWFBUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRkaGRoaGhobGhobGRkaGRkaGBkZGBgZFxgZFxcYFhcYFhYYFhYXFRYXFRUWFBUWFBUWFBQVExQVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUERIUERIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVExQVFBQWFBUWFRUWFRUXFRYXFhYXFhcYFxcYFxgZGBgZGBgZGBkZGRkaGRkaGRkaGhobGhobGRkaGRkaGBgZGBgZFxgZFxcYFhcYFhYXFhYXFRYXFRUWFBUWFBQWFBQVExQVExMVExMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERIUERIUERIUERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMVExQVFBQWFBUWFRUWFRUXFRYXFhYXFhcYFxcYFxcYFxgZGBgZGBgZGBkaGRkaGRkaGRoaGhobGRkaGRkaGBgZGBgZFxgYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWFBQVExQVExMVExMVEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERIUERITERIUERIUERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVFBQVFBUWFRUWFRUXFRYXFhYXFhcYFhcYFxcYFxgZGBgZGBgZGBgZGBkaGRkaGRkaGRobGRkaGBkaGBgZGBgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQVExQVExQVExMVExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERITERITERITERIUERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVFBQVFBUWFBUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxgZGBgZGBgZGBkZGRkaGRkaGRoaGRkaGBkZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUWFBUWFBUWFBQVExQVExMVExMVExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVFBQVFBQWFBUWFRUWFRUXFRYXFhYXFhYYFhcYFxcYFxgYGBgZGBgZGBgZGBkaGRkaGRkaGBkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUWFBUWFBQWFBQVExQVExMVExMVEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQWFBUWFRUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxgZGBgZGBgZGBgZGBkaGRkaGBkZGBgZGBgZFxcYFxcYFhcYFhYXFhYXFRYXFRUWFBUWFBQWFBQVExQVExMVExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMVExQVFBQVFBQWFBUWFRUWFRUXFRYXFhYXFhcYFxcYFxcYFxcYFxgZGBgZGBgZGBkZGRkaGBgZGBgZFxgZFxcYFxcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQVExQVExMVEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERIUERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMVExQVFBQVFBQWFBUWFRUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxgYFxgZGBgZGBgZGBkZGBgZFxgZFxcYFxcYFhcYFhYXFhYXFRYXFRUWFRUWFBUWFBQVExQVExMVExMVEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExQVExQVFBQVFBUWFBUWFRUWFRYXFhYXFhYXFhcYFxcYFxcYFxcYFxgYFxgZGBgZGBgZFxgZFxcYFxcYFhcYFhYXFhYXFhYXFRYXFRUWFBUWFBQWFBQVExQVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQWFBUWFRUWFRUXFRYXFhYXFhYXFhcYFxcYFxcYFxcYFxgZGBgZGBgZFxcYFxcYFhcYFhYXFhYXFhYXFRYXFRUWFRUWFBUWFBQWFBQVExQVExMVExMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQWFBUWFRUWFRUWFRYXFhYXFhYXFhcYFhcYFxcYFxcYFxcYFxgZGBgZFxcYFxcYFhcYFhYXFRYXFRYXFRUWFRUWFBUWFBUWFBQVExQVExQVExMVEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQWFBUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFxcYFxcYFxcYFxgYGBgZFxcYFhcYFhYXFhYXFRYXFRUWFRUWFBUWFBUWFBQWFBQVExQVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQVFBUWFBUWFRUWFRUXFRYXFhYXFhYXFhcYFhcYFxcYFxcYFxcYFxgZFhcYFhYXFhYXFRYXFRUWFRUWFRUWFBUWFBQWFBQVExQVExQVExMVExMUEhMUEhIUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVFBQVFBQWFBUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFhcYFxcYFxcYFxcYFhcXFhYXFRYXFRUXFRUWFRUWFBUWFBQWFBQVFBQVExQVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQWFBUWFRUWFRUWFRUXFRYXFhYXFhYXFhYXFhcYFhcYFxcYFxcYFhYXFhYXFRYXFRUWFRUWFBUWFBUWFBQWFBQVExQVExQVExMVEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVFBQVFBQVFBUWFBUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFhcYFhcYFxcYFhYXFRYXFRUWFRUWFBUWFBUWFBQWFBQVExQVExQVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVFBQVFBQWFBUWFRUWFRUWFRUWFRYXFhYXFhYXFhYXFhYXFhcYFxcYFRYXFRUWFRUWFBUWFBUWFBQWFBQVFBQVExQVExQVExMVEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVFBQVFBQWFBUWFBUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFhYXFhcYFRUXFRUWFBUWFBUWFBQWFBQVFBQVExQVExQVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVFBQVFBQVFBQWFBUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFhcYFRUWFRUWFBUWFBQWFBQVFBQVExQVExQVExMVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExQVExQVFBQVFBQWFBUWFBUWFRUWFRUWFRUXFRYXFhYXFhYXFhYXFhYXFRUWFBUWFBQWFBQVFBQVExQVExQVExQVExMVExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExQVExQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhYXFBUWFBQWFBQVFBQVExQVExQVExQVExMVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUERIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExQVExQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFBUWFBQWFBQVExQVExQVExQVExMVExMVExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExQVExQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRUXFRYXFRYXFhYXFBQWFBQVFBQVExQVExQVExMVExMVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRUXFRYXFRYXFBQVFBQVExQVExQVExQVExMVExMVExMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVFBQVFBQVFBQWFBQWFBUWFBUWFRUWFRUWFRUWFRUXFRYXFBQVExQVExQVExQVExMVExMVExMUExMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVExQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWFRUWFRUXFBQVExQVExQVExMVExMVExMUExMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWFRUWExQVExQVExMVExMVExMVExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFRUWFRUWFRUWExQVExQVExMVExMVExMUExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWFRUWExQVExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFRUWExQVExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExQVExQVExQVExQVFBQVFBQVFBQWFBQWFBUWFBUWExMVExMVExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWFBUWExMVExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWFBUWExMVExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQWExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQWExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVExQVFBQVFBQVExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVFBQVEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExQVExQVExQVEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVEhMUEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVEhMUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVEhMUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMULS0tKisrKCkpJicnJSUlIyMkISEiICAhHh8fHR0eHBwdGxscGhocGRobGRkbGRkbGRkbGRkbGRobGhocGxscHBwdHR0eHh4fHyAhISEiIyMkJCUlJicnKCkpKisrLC0tLC0tKiorKCgpJiYnJCUlIyMkISEiHyAgHh4fHB0eGxwdGhscGRobGRkaGBkaGBkaGBkaGBkaGRkaGRobGhscGxwdHB0eHh4fHyAgISEiIiMjJCUlJiYnKCgpKiorLCwtLCwtKiorKCgpJiYnJCQlIiMjISEiHx8gHR4fHBwdGxscGhobGRkaGBkaGBgZFxgZFxgZGBgZGBkaGRkaGhobGxscHBwdHR4fHx8gICEhIiIjJCQlJiYnKCgpKiorLCwtLCwsKioqKCgoJiYmJCQlIiIjICAhHh8gHR0eHBwdGhscGRobGBkaGBgZFxgZFxcZFxcZFxgZFxgZGBkaGRobGhscGxwdHR0eHh8gICAhIiIjJCQkJiYmKCgoKioqLCwsKyssKSkqJycoJSUmIyQkISIiICAhHh4fHB0eGxscGhobGRkaGBgZFxcZFhcYFhcYFhcYFhcYFxcZGBgZGRkaGhobGxscHB0eHh4fICAhISIiIyMkJSUmJycoKSkqKyssKysrKSkpJycnJSUlIyMkISEiHx8gHh4fHBwdGxscGRobGBgaFxgZFhcYFhYYFhYXFhYXFhYYFhcYFxgZGBgZGRobGhscHBwdHh4fHx8gISEiIyMkJSUlJycnKSkpKysrKioqKCgoJiYnJCQlIiIjICEhHx8gHR0eGxwdGhobGRkaFxgZFhcYFhYXFRYXFRUXFRUXFRYXFhYXFhcYFxgZGRkaGhobGxwcHR0eHx8gICEhIiIjJCQlJiYnKCgoKioqKSkpJycoJSUmIyQkIiIiICAhHh4fHB0dGxscGRobGBgZFxcYFhYXFRYXFRUWFBUWFBUWFRUWFRYXFhYXFxcYGBgZGRobGxscHB0dHh4fICAhISIiIyMkJSUmJycoKSkpKCgoJiYnJCQlIyMjISEiHx8gHR4eHBwdGhsbGRkaFxgZFhcYFRYXFBUWFBQWFBQVFBQVFBQWFBUWFRYXFhcYFxgZGRkaGhobHBwdHR4eHx8gISEhIiMjJCQlJiYnKCgoJycnJSUmIyQkIiIiICAhHh4fHR0eGxscGhobGBgZFxcYFhYXFRUWFBQWExQVExQVExQVExQVFBQWFRUWFhYXFxcYGBgZGhobGxscHR0dHh4fICAhIiIiIyMkJSUmJycnJiYmJCQkIiIjISEhHx8gHR4eHBwdGhsbGRkaFxgZFhcYFRUXFBUWExQVExMVExMUExMUExMVExQVFBUWFRUXFhcYFxgZGRkaGhsbHBwdHR4eHx8gISEhIiIjJCQkJSYmJCQlIyMjISEiICAgHh4fHR0dGxscGhobGBgZFxcYFhYXFRUWFBQVExMVEhMUEhMUEhMUEhMUExMVFBQVFBUWFhYXFxcYGBgZGRobGxscHB0dHh4fICAgISEiIyMjJCQlIyMjISIiICAhHh8fHR0eHBwcGhobGRkaFxgZFhcXFRUWFBQWExMVEhMUEhIUEhIUEhIUEhIUEhMUExMVFBQVFRUWFhYXFxgZGRkaGhobHBwcHR0eHh8fICAhISIiIyMjIiIiICAhHx8fHR4eHBwdGxscGRoaGBgZFxcYFRYXFBUWExQVExMUEhIUERITERITERITERITEhIUExMUExQVFBUWFRYXFxcYGBgZGRkaGxsbHBwdHR4eHx8fICAhISIiICAhHx8gHh4eHBwdGxscGhobGBkZFxcYFhYXFRUWFBQVExMVEhMUERITERITERETERETERITERITEhMUExMVFBQVFRUWFhYXFxcYGBkZGhobGxscHBwdHh4eHx8gICAhHx8gHh4eHB0dGxscGhobGRkaFxgZFhcYFRYXFBUWExQVEhMUEhIUERITERETEBETEBETERETERITEhIUEhMUExQVFBUWFRYXFhcYFxgZGRkaGhobGxscHB0dHh4eHx8gHh4eHB0dGxscGhobGRkaGBgZFxcYFhYXFRUWFBQVExMUEhIUERITERETEBETEBESEBESEBETERETERITEhIUExMUFBQVFRUWFhYXFxcYGBgZGRkaGhobGxscHB0dHh4eHB0dGxscGhobGRkaGBgZFxcYFhYXFRUWFBQVExMVEhMUEhITERETEBETEBESEBESEBESEBESEBETERETEhITEhMUExMVFBQVFRUWFhYXFxcYGBgZGRkaGhobGxscHB0dGxscGhobGRkaGBgZFxcYFhYXFRUXFBUWExQVEhMUEhIUERITERETEBESEBESEBASEBASEBESEBESERETERITEhIUEhMUExQVFBUWFRUWFhYXFxcYGBgZGRkaGhobGxscGhobGRkaGBgZFxcYFhcXFRYXFBUWFBQVExMUEhMUERITERETEBETEBESEBASEBASEBASEBASEBESEBETERETERITEhIUExMUExQVFBUWFRYXFhcXFxcYGBgZGRkaGhobGRkaGBgZFxgYFhcYFRYXFRUWFBQVExMVEhMUEhIUERITEBETEBESEBASEBASDxASDxASEBASEBASEBESEBETERITEhIUEhMUExMVFBQVFRUWFRYXFhcYFxcYGBgZGRkaGBgZFxgYFhcYFRYXFRUWFBQVExQVEhMUEhIUERITERETEBESEBESEBASDxASDxASDxASDxASEBASEBESEBESERETERITEhIUEhMUExQVFBQVFRUWFRYXFhcYFxcYGBgZFxcYFhcYFhYXFRUWFBQWExQVExMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUExMUExQVFBQWFRUWFhYXFhcYFxcYFhcYFhYXFRUWFBUWExQVExMUEhMUEhITERITERETEBESEBASEBASDxASDxASDxASDxASDxASDxASEBASEBASEBESERETERITERITEhMUExMUExQVFBQWFRUWFhYXFhcYFhYXFRUWFBUWExQVExMVEhMUEhIUERITERETEBETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBESERETERITEhIUEhMUExMVExQVFBUWFRUWFhYXFRUWFBUWFBQVExMVEhMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUEhMUExMVFBQVFBUWFRUWFBUWFBQVExMVEhMUEhIUERITERETERETEBESEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBESERETERETERITEhIUEhMUExMVFBQVFBUWFBQVExQVExMUEhMUEhITERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITERITEhMUExMUExQVFBQVExQVExMUEhMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUEhMUExMUExQVExMUEhMUEhIUERITERETEBETEBESEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBESEBETERETERITEhIUEhMUExMUEhMUEhIUERITERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBESERETERITERITEhIUEhMUEhIUERITERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITERITEhIUPDw9ODg5NDU1MDEyLS0vKiosJygqJicoJicoJygqKiosLS0vMDEyNDU1ODg5PDw9Ozs8Nzg4MzQ0LzAxLCwtKCkqJSYnJCUmJCUmJSYnKCkqKywtLzAwMzQ0Nzc4Ozs8Ojo6NjY3MjIzLi4vKiorJicoIyQlIiIjIiIjIyQlJicoKiorLi4vMjIzNjY3Ojo6ODg5NTU1MTExLC0tKCgpJCUlISEiHyAgHx8gISEiJCQlKCgpLC0tMDExNDU1ODg5NjY3MzMzLy8vKisrJiYnIiIjHh8gHB0eHB0eHh8fIiIjJiYnKisrLy8vMzMzNjY3NDQ0MDAxLCwtKCgpJCQlICAgHBwdGhobGhobHBwdICAgJCQkKCgpLCwtMDAxNDQ0MTExLS4uKioqJiYmIiIiHR4eGhobFxgZFxgZGhobHR4eISIiJiYmKioqLS4uMTExLi4uKysrJycnIyMkHx8gGxscFxgZFRYXFRYXFxgZGxscHx8gIyMkJycnKisrLi4uKysrJygoJCQlICAhHR0dGRkaFRYXExQVExQVFRYXGRkaHR0dICAhJCQkJygoKysrKCgoJCUlISEiHh4eGhobFxcYFBQVERITERITFBQVFxcYGhobHh4eISEiJCUlKCgoJSUlIiIiHh8fGxscGBgZFRUWEhMUEBETEBETEhMUFRUWGBgZGxscHh4fISIiJSUlIiIiHx8fHBwdGRkaFhYXExMVERETEBASEBASERETExMVFhYXGRkaHBwdHx8fIiIiHx8gHBwdGRoaFxcYFBQVEhIUEBESDxASDxASEBESEhIUFBQVFxcYGRoaHBwdHx8gHR0dGhobFxgYFRUWEhMUERETEBASDxASDxASEBASERETEhMUFRUWFxgYGhobHR0dGhsbGBgZFRYXExQVERITEBESDxASDxASDxASDxASEBESERITExQVFRYXGBgZGhsbGBkaFhYXFBQVEhIUEBETEBASDxASDxASDxASDxASEBASEBETEhIUFBQVFhYXGBkaREVGQUJDPj9BPD0/PD0/Pj9BQUJDREVGQkJDPj5AOTo7Njc4Njc4OTo7Pj5AQkJDPz9AOjo7MzQ0Li4vLi4vMzQ0Ojo7Pz9AOzw8NjY2Li4uJSYmJSYmLi4uNjY2Ozw8Nzc4MTExKCgpHR0eHR0eKCgpMTExNzc4MzMzKyssIiIiFhYXFhYXIiIiKyssMjMzLS0tJSUmGxscERETERETGxscJSUlLS0tKCgoHx8fFRUWDxASDxASFRUWHx8fJygoSEhJRkZHREVFQ0NEQkJDQUJCQUFCQEFBQEBBP0BBP0BBPz9APz9APj9APj9APj9APj5APj4/PT4/PT4/PT4/PT4/PT0/PT0/PT0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PD0+PT0+PT0/PT0/PT4/PT4/PT4/PT4/PT4/PT4/PT4/Pj4/Pj4/Pj5APj9APz9AP0BBQEBBQEFCQUFCQUFCQkJDQ0NEQ0REREVFRkZHSEhJSEhIRUVGQ0REQkJDQUFCQEBBP0BBPz9APj9APT4/PT4/PT4/PT0/PD0+PD0+PD0+PD0+PDw+PDw+Ozw+Ozw9Ozw9Ozw9Ozw9Ozw9Ozs9Ozs9Ozs9Ozs9Ozs9Ozs9Ojs9Ojs9Ojs9Ojs9Ojs9Ojs9Ojs9Ozs9Ozs9Ozw9Ozw9Ozw9Ozw9Ozw9Ozw9Ozw9Ozw9Ozw9Ozw9PD0+PD0+PT4/Pj4/Pj9APj9APz9AQEBBQEFCQUJCQkJDRERERkZGSEhJR0hIRUVGQ0NEQUFCQEBBPz9APj9APj4/PT4/PD0+PDw+Ozw+Ozw9Ozw9Ozw9Ozs9Ojs9Ojs9Ojs9Ojs9Ojs8Ojs8Ojo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8Ojo8Ojs8Ojs8Ojo8Ojo8OTo8OTo8Ojo8Ojs9Ozs9Ozw+PD0+PD0+PT0/Pj4/Pj9AP0BBQEBBQUJCQ0NERUVGSEhJR0dIREVFQkNDQEFCP0BBPj9APj4/PT4/PD0+Ozw+Ozs9Ojs9Ojs9Ojs9OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8ODo8ODk8ODk8ODk7ODk7ODk7ODk7ODk7ODk7ODk7ODk7ODk7ODk7ODk7ODk8ODk8ODo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8OTo8ODk8OTo8OTo8Ojs8Ojs9Ozw9Ozw+PDw+PD0+PT4/Pj9APz9AQUFCQkNERUVGR0hIRkdHRERFQkJDQEBBPz9APj5APT4/PD0/PDw+Ozw+Ojs9Ojs9OTo9OTo8OTo8ODo8ODo8ODo8ODk8ODk8ODk8ODk8ODk8ODk8ODk8Nzk7Nzk7Nzk7Nzk7Nzk7Nzk7Nzk7Nzk7ODk8ODk8ODk8ODk8ODk8ODk8ODk8ODo8ODo8OTo8OTo8OTo8ODo8ODk8ODk8ODk8ODk8OTo8OTo8Ojs9Ojs9Ojs9Ozw9Ozw+PD0+PT4/Pj9AQEBBQkJDREVFR0dIRkZHRERFQkJDQEBBPj9APT5APT4/PD0/Ozw+Ozw+Ojs+Ojs9OTo9OTo9ODo9ODo9ODo9ODo9ODo9ODo9ODk9ODk9ODk8Nzk8Nzk8Nzk8Nzk8Nzk8Nzk8ODk8ODk8ODk8ODk8ODk8ODk9ODk9ODo9ODo9ODo9ODo9OTo9OTo9OTo9OTo9OTo9ODo9ODo9ODo9ODo9ODo9OTo9OTs9Ojs9Ojs9Ojs+Ozw+Ozw+Ozw+PT0/Pj5AQEBBQkJDRERFR0dIRkZHQ0RFQUJDQEBCPj9APT5APT5APD0/Oz0/Ozw/Ozw/Ojw/Ojs+OTs+OTs+OTs+OTo+OTo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+ODo+OTo+OTs+OTs+OTs+OTs/OTs/OTs/OTs/OTs/OTs/OTs/OTs/OTs/OTs/OTs+OTs+Ojs/Ojs/Ojw/Ojw/Ozw/Ozw+Ozw+Ozw+PT0/Pj9AQEBCQUJDRERFR0dIRkZHQ0RFQUJDP0BCPj9BPj5APT5APD1APD1APD1APD1AOz1BOz1AOz1AOjxAOjxAOjxBOjxBOjxBOj1BOjxBOjxBOjxBOjxBOjxBOjxAOjxAOjxAOjxAOjxAOjxBOjxBOjxBOjxBOjxBOjxBOj1BOj1BOj1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1BOz1APD1AOz1AOz0/PD0/PT5APj9BQEBCQUJDRERFR0dIRkdIQ0RFQUJDP0BCPj9BPj9BPT5BPT5BPD5BPT5CPT9DPT9DPT9DPT9EPT9EPT9EPT9EPUBEPUBFPUBFPUBFPT9FPT9EPT9EPD9EPD9EPD9EPD9EPD9EPD9EPT9EPT9EPT9EPT9EPT9EPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBFPUBEPT9EPT9EPT9EPT9EPT9DPT9DPT5CPD5BPD5BPT5APT5BPj9BQEBCQkJDRERFRkdIRkdIRERFQUJEQEBCPj9BPj9CPj9CPj9DPkBDPkFFP0FGP0JHQEJHQENIQENIQENJQENJQENJQERJQERJQERJQENJQENJQENJQENJQENJQENJQENJQENJQENJQENJQENJQENJQENJQERJQURJQURJQURKQURKQURKQURKQURKQURKQURKQURKQURJQURJQURJQENJQENIQENIQEJHP0JHP0FGPkFFPkBEPj9DPT9CPj9CP0BCQEFCQkJERERFRkdIRkdIRERGQkJEQEFDP0BCPkBCPkBDP0FEQEJGQUNIQkRJQ0VLQ0ZMREdNREdOREhORUhPRUhPRUlPRUlPRUlPRUlPRUlPRUlPRUhPRUhPRUhPRUhPRUhPRUhPRUhPRUlPRUlPRUlPRUlPRUlPRUlPRUlPRUlQRUlQRklQRklQRklQRklQRklQRklPRUlPRUlPRUhPRUhOREdNQ0ZMQ0VLQkRJQUNIQEJGP0FFPkBDPkBDP0BCQEFDQkNERERFRkdIRkdIRERGQkNEQEFDP0FDP0BDP0FFQEJGQURJQ0ZLRUhORkpQR0tSSExTSU1USk5VSk5VSk5WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09WS09XS09XS09XS09XS09XS09XS09XS09XS09XS09WS09WS09WSk5VSk1USUxTSEtSRkpQRUhOQ0ZLQkRJQENHP0FFP0FEP0BDQEFDQkNERERGRkZHRkdIRERGQkNEQUJEQEFEQEFEQEJGQURIQ0ZLRklPSExSSk5VTFBYTlJZT1NbUFRcUFVdUVVdUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUVZeUlZfUlZfUlZfUlZfUlZfUlZfUlZfUlZfUlZfUlZfUlZfUlZeUlZeUVZeUVVdUFVcT1RbTlJaTVFYS05VSExSRklPREZMQkRJQEJGQEFFP0FDQEFDQkNERERFRkZHRkZIRERGQkNEQUJEQEFEQEJFQUNHQ0VKRUhOSUxSTFBXT1NaUVZeU1hgVVpiVltkV1xlV1xlWF1mWF1mWF1mWF1nWF1nWF5nWF5nWF5nWF5nWF5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWV5nWF5nWF1mWF1mV1xlVltkVVpjVFhhUlZeT1NbTFBXSUxSRklOQ0ZKQUNHQEJFQEFEQEFDQkNEQ0RFRUZHRkZHQ0RFQkNEQUJEQEFEQEJFQkRIREZMR0pQS05VT1NaU1dfVltjWF1nW2BpXGFrXWJsXmNtXmRuX2RuX2RuX2RuX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2VvYGVvYGVvYGVvX2VvX2VvX2VvX2VvX2VvX2VvX2VvX2RuX2RuXmRtXWNsXGJrW2BpWV5nVltkU1dfT1NaS05VR0pQREdMQkRIQEJGQEFEQEFDQUJEQ0RFRUZHRUZHQ0RFQkJEQEFEQEFEQEJGQkRIREdMSEtRTFBXUVVdVlpjWl9oXWJsX2VvYWdxYmhyY2lzZGl0ZGp1ZGp1ZWt1ZWt1ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt2ZWt1ZWt1ZGp1ZGp0Y2l0Y2hzYWdxYGVvXWJsWl9oVlpjUVVdTFBXSEtRRUdNQkRJQEJGQEFEQEFDQUJEQ0RFRUVHRUZHQ0RFQUJEQEFEQEFEQEJGQkRIRUdNSExSTVFYUldfWFxlXGFrYGVvY2hzZWt1Zmx3Z214aG55aG56aW96aW96aW97aXB7aXB7aXB7anB7anB7anB7anB7anB7anB7anB7anB7anB7anB7anB7anB7anB7aXB7aXB7aW97aW96aW96aG96aG55Z214Zmx3ZWt2Y2lzYGZwXGJrWFxlUldfTVFYSExSRUhNQkRJQEJGP0FEP0FDQUJDQ0NFRUVGRUVGQ0NFQUJEQEFDP0FEQEJFQURIREdMSExSTVFYU1dfWF1mXmNtYmdyZWt2Z214aW96anB7a3F8a3J9bHJ+bHJ+bHN+bHN+bHN+bHN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bXN/bHN+bHN+bHN+bHJ+bHJ+a3J9a3F9anB8aW96Z254ZWt2YmhyXmNtWF1mU1dfTVFYSExSREdMQkRIQEJFP0BDP0BCQEFDQkNEREVGRUVGQkNEQUFDP0BDP0BDP0FEQUNHREZMSEtRTVBYUldfWF1mXmNtY2hzZmx3aW96anF8bHJ9bHN+bXN/bXSAbnSAbnSAbnWAbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWBbnWAbnSAbnSAbXSAbXN/bHN+bHJ9anF8aW96Zmx3Y2hzXmNtWF1mUldfTVFYSEtRREdMQUNIQEFFP0BDP0BCQEFCQkJERERFREVGQkNEQEFDP0BCPkBCPkBEQEJGQ0VLR0pQS09WUVZdV1xlXWNsYmhyZmx3aW96a3F9bHN+bXR/bnSAbnWBbnWBb3WBb3WBb3aBb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aBb3WBb3WBb3WBbnWBbnWAbnSAbXN/bHN+a3F9aW96Zmx3YmhyXWNsWFxlUVZeTE9WR0pQQ0VLQENHP0FEPj9CPj9BP0BCQUJDRERFRERFQkJDQEFCPj9BPj9BPj9DP0FFQkRJRUhOSk5UUFRcVltkXGFrYmdxZmx2aW96a3F8bHJ+bXN/bnSAbnWAbnWBb3WBb3WBb3WBb3WBb3aBb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aCb3aBb3WBb3WBb3WBb3WBbnWBbnWBbnSAbXSAbXN/bHJ+a3F8aG96ZWt2YWdxXGFrVltjUFRcSk5URUhOQURJP0FFPkBDPT9BPT9BPz9BQUFDQ0RFRERFQUJDP0BCPj9BPT5APT5BPkBEQENHQ0ZMSEtSTVJZVFlhWl9pYGVvZGp0Z214aXB7a3F8bHJ+bHN+bXN/bXR/bXSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbnSAbXSAbXSAbXR/bXN/bHN+a3J9a3F8aW96Z214ZGp0X2VvWl9oVFlhTlJZSEtSQ0ZMQEJHPkBEPT9CPD5APT5APj9AQEFCQ0NEQ0NEQEFCPz9BPT5APD0/PD1APT5CP0FFQURJRUlPS05WUVVdV1xlXWJsYWdxZGp1Z214aG55aW97anB8anF8a3F9a3F9a3F9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3J9a3F9a3F9a3F9anF8anB8anB7aW96aG55Zmx3ZGp1YWZxXGJrV1xlUVVdS09WRUlPQURJPkFFPT5CPD1APD0/PD0/PT4/QEBBQkNEQkNEQEBBPj9APD0/Ozw+Ojw+Oz1APT9DP0FGQkVLR0tRTVFZU1hgWF1mXWJsYGZwYmhzZGp0ZWt2Zmx2Zmx3Zm13Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Z214Zmx3Zmx3Zmx3ZWt2ZWt1ZGl0YmhyYGVvXGJrWF1mU1dgTVFZR0tSQkZLP0FGPD5COz1AOzw/Ozw+Ozw+PT0/P0BBQkJDQkJDP0BBPj4/PDw+Ojs9OTo9OTs+Oz1APD9DP0JHQ0ZMSExTTlJZUldgV1xlWl9oXGJrXmNtX2RuX2VvYGVwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGZwYGVwYGVvX2VvX2RvXmRuXWNtXGFrWl9oVltkUldfTVJZSExTQ0dNP0JHPD9DOjxAOjs+OTs9Ojs8Ozs9PD0+Pj9AQUJDQUJCPz9APT4/Ozw9OTo7ODk7ODk8OTo+OjxAPD5DP0JHQ0ZMR0tSTFBXT1RcUldfVFliVltkV1xlV1xlV11mWF1mWF1mWF1mWF1mWF1mWF1mWF1mWF1mWF1mWF1mWF1mWF1mV11mV11mV11mV11mV11mV1xmV1xmV1xmV1xmV1xlV1xlVlxlVltkVVpjVFhhUlZfT1NbS09XR0tSQ0ZMP0JHPD5DOTw/ODo9ODk8ODk7OTk7Ojs8Ozw9Pj4/QUFCQUFCPj4/PD0+Ojs8ODk6Nzg6Njg6Nzg7Nzk8ODs/Oj1CPUBGQURKREhOR0tSSk5VS1BXTVFZTVJaTlJaTlNbTlNbTlNbTlNbTlNbTlNbTlJbTlJbTlJbTlJbTlJaTlJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVJaTVFZTFBYS09XSU1VR0tSREdOQURKPUBGOz1COTs/Nzk8Nzg7Nzg6Nzg6ODk6OTo7Ozs8PT4/QEFBQEBBPT4+PDw9OTo7Nzg5NjY4NTY4NTY5NTY6Njc7Njk9ODtAOz5DPUBGP0NJQUVLQ0ZNREdOREhPRUlQRUlQRUlQRUlQRUlQRUlQRUlQREhQREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREhPREdOQ0dOQkZMQURLP0JIPUBGOz1DOTtANzk9Njc7NTY5NTY5NTY4Njc4Nzg5OTk6Ojs8PT0+QEBBP0BAPT0+Ozs8OTk6Njc4NTU3NDU3MzQ3MzQ3MzU4MzU5NDY6Njg9Nzo/OTxBOj1DOz5EPD9FPEBGPUBGPUBGPUBGPUBGPUBGPEBGPEBGPEBGPD9GPD9GPD9GPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9FPD9GPD9FPD9FOz5EOz5DOj1COTtANzo+Njg8NDY6NDU5MzU4MzQ3MzQ3NDU3NTU3Njc4ODk6Ojo7PD09P0BAPz9APDw9Ojs7ODk6NjY3NDQ2MzQ1MjM1MTM1MTI1MTI1MTM2MjQ4MzU5MzY6NDc8NTg8Njg9Njk+Njk+Njk+Njk+Njk+Njk+Njk+NTg+NTg+NTg+NTg+NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTg9NTc8NDc7MzY6MjU5MTM3MTM2MTI1MTI1MTI1MjM1MzQ1NDQ2NjY3ODg5Ojo7PDw9Pz9APj4/Ozw8OTo7Nzg5NTY3MzQ1MjM0MTI0MDEzLzAzLzAzLjAzLzA0LzE0LzE1MDI2MDI2MDM3MDM3MDM3MDM4MDM3MDM3MDI3MDI3MDI3LzI3LzI3LzI3LzI3LzI3LzI3LzI3LzI3LzI2LzE2LzI2LzI2LzI2LzI2LzI3LzI3MDI3MDI3MDI3MDI3MDI3MDI2MDI2LzE1LzA0LjAzLi8yLjAyLzAyMDEyMDEzMjI0MzM0NTU2Nzc4OTk6Ozw8Pj8/PT4+Ozs8OTk6Nzc4NDU2MjM0MTIzMDEyLzAxLi8xLS4wLC0wLC0wLC4xLC4xLC4xLC4yLC4yLC4yLC4yLC4yLC4yKy4yKy0yKy0yKy0xKy0xKy0xKy0xKy0xKy0xKi0xKi0xKi0xKiwxKiwxKi0xKi0xKi0xKi0xKy0xKy0xKy0yLC4yLC4yLC4yLC4yLC4yLC4xLC4xLC0wLC0wLC0vLC0wLS4wLi8xLzAxMDEyMjIzNDQ1NjY3ODk5Ozs8Pj4+PT09Ojo7ODg5NjY3NDQ1MjIzMDEyLzAxLi8wLS0vLC0vKiwuKisuKisuKSsuKSsuKSsuKSsuKSouKSouKCouKCouKCouKCotJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktJyktKCotKCouKSouKSsuKSsuKSsuKSsuKSsuKSstKSstKSstKistKistKywuLS0vLi8wLzAxMTEyMzM0NTY2ODg5Ojo7PT0+PDw9OTk6Nzc4NTY2MzM0MTIyMDAxLi8wLS0vLCwuKistKSosKCksKCkrJykrJykrJygrJigrJigrJigrJicrJScqJScqJScqJSYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJCYqJScqJScqJScqJicrJigrJigrJygrJygrJygrJygrJygrJykrKCkrKCkrKSosKissLCwuLS0vLi8wMDAxMjIzNTU2Nzc4OTo6PD09PDw8OTk5Njc3NDU1MjMzMDEyLy8wLS4vLCwuKistKSosKCkqJygqJicpJicpJScpJSYpJSYpJCYoJCUoIyUoIyUoIyQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIiQnIyQnIyQnIyUoJCUoJCUoJCYpJSYpJSYpJSYpJScpJSYpJicpJicpJygqKCgqKSorKissLCwtLS4vLy8wMTEyNDQ1Nzc3OTk5PDw8Ozs7ODg4NTY2NDQ0MjIzMDAxLi4vLC0uKyssKSorKCkqJygpJiYoJSYoJSUoJCUnIyUnIyQmIiQmIiMmISMlISIlISIlICIlICIlICIlICElICEkICEkICEkICEkICEkICIlICElICEkICEkICIlICIlICIlISIlISIlISMlIiMmIiMmIyQmIyQmIyQnJCUnJCUnJCUnJSUnJSYoJicoJicpKCgqKSorKyssLC0uLi4vMDExMzM0NjY3ODg5Ozs8Ojo7Nzc4NTU1MzM0MTEyLy8wLS4uLCwtKiorKSkqJygpJicoJSUnJCUmIyQmIyQmIiMlISMlISIkISIkICEkICEjHyEjHyAjHiAjHiAiHh8iHh8iHh8iHh8iHh8iHh8iHiAjHiAjHh8iHh8iHiAjHiAjHyAjHyAjHyEjICEjICEkICIkISIkISIkIiMlIiMlIiMlIyMlJCQmJCUnJSYnJiYoJygpKCkqKissLCwtLS4vMDAwMjMzNTU2Nzc4Ojs7OTo6Njc3NDQ1MjIzMDAxLi4vLC0tKyssKSkqKCgpJicoJSYnJCUmIyQlIyMlIiMkISIkICEjICEjHyEjHyAiHyAiHh8iHh8hHR8hHR4hHR4hHB4hHB4gHB4gHR4hHR4hHR4hHR4hHR4hHR4hHR4hHR4hHR4hHR8hHh8hHh8iHyAiHyAiHyAiICEjICEjISIkISIkIiIkIiMlIyQlJCQmJSUnJicoKCgpKiorKywsLS0uLy8wMjIyNDQ1Njc3Ojo6OTk5NjY2MzM0MTEyLy8wLS4uKywtKiorKCgpJycoJiYoJSUmIyQlIiMkIiIkISIjICEjHyAiHyAiHh8iHh8hHh8hHR4hHR4gHB4gHB0gHB0gGx0fGx0fGx0fHB0gHB0gHB0gGx0gGx0fGx0fHB0gHB0gHB0gHB0gHR4gHR4gHR4hHh8hHh8hHyAiHyAiICEiICEiISEjISIjIiMkIyMlJCQlJSYnJycoKSkqKissLC0tLi4vMTEyMzQ0NjY2OTk5ODg4NTU1MjIzMDAxLi4vLC0tKyssKSkqKCgpJicoJSYnJCUmIyMlISIjISEjICEiHyAiHyAhHh8hHh8hHR4gHR4gHR4gHB0fHB0fGx0fGxwfGxweGxweGxweGxwfGxwfGxwfGxwfGxweGxweGxwfGxwfGxwfHB0fHB0fHB0fHR4gHR4gHh8gHh8hHx8hHyAhHyAiICAiICEiISIjIiIjIyMkJCQmJiYnKCgpKiorKywsLS4uMDAxMjIzNDU1ODg4Nzc3NDQ0MTExLy8wLS4uLCwtKiorKCkqJycoJSYnJCUmIyQlIiIkISEjICEiHyAiHyAhHh8hHh4gHR4gHR4gHB0fHB0fGxwfGxweGxweGhweGhseGhseGhseGhseGhseGhseGhseGhseGhseGhseGhseGhweGxweGxweGxwfHB0fHB0fHR4gHR4gHh8gHh8gHh8hHx8hHyAhICAiICEiIiIjIyMlJSYnJygoKSkqKysrLS0tLy8wMTEyMzQ0Nzc3NTY2MzMzMDAwLi4vLC0tKyssKSkqJygoJiYnJCUlIyMkIiMkISEjICAiHyAhHx8hHh8gHh4gHR4gHR0fHB0fHB0fGxweGxweGhweGhsdGhsdGhsdGRodGRodGRodGRodGRodGRodGRodGRodGRodGRodGhsdGhsdGhsdGxweGxweHB0fHB0fHR0fHR4fHR4gHh4gHh8gHh8gHx8hHyAhICEiIiMkJCUmJicnKCgpKiorLCwtLi4vMDAxMjMzNTY2NDQ1MTEyLi8vLS0tKyssKiorKCgpJiYnJCUmIyMkIiIjISEjICEiHyAhHh8gHh8gHh4gHR4fHR0fHB0fGxweGxweGxweGhsdGhsdGhsdGRodGRocGRocGBocGBocGBkcGBkcGBkcGBocGBocGRocGRocGRocGRocGRodGhsdGhsdGxweGxweHB0eHB0fHR0fHR4fHR4fHh4gHh4gHh8gHyAhISIjIyQlJSYmJycoKSkqKyssLS0uLy8vMTEyNDQ1MjMzMDAwLS0uKywsKiorKCkpJycoJSUmIyQlIiIjISEiICAhHx8hHh8gHh4gHR4gHR4fHR0fHB0eGxweGxweGhsdGhsdGhsdGRocGRocGRocGBkcGBkbGBkbGBkbGBkbGBkbGBkbGBkbGBkbGBkbGBkbGBkbGBkcGRocGRocGhscGhsdGxwdGxweHBweHB0eHB0eHR0fHR0fHR4fHh4fHx8gISEiIyMkJCUlJiYnKCgpKiorLCwtLi4uMDAxMzMzMTEyLy8vLCwtKiorKSkqJygoJiYnJCQlIiMjISEiHyAhHx8gHh8gHh4fHR4fHR0fHB0fHB0eGxweGxwdGhsdGhscGRocGRocGRocGBkbGBkbGBkbFxgbFxgaFxgaFxgaFxgaFxgaFxgbFxgbFxgbFxgbGBkbGBkbGBkbGBkbGRocGRocGhscGhsdGxwdGxwdHBweHBweHB0eHB0eHR4fHx8gICEiIiIjJCQlJSUmJycoKSkqKyssLS0tLy8vMTEyLzAwLS0uKyssKSkqJygoJiYnJSUmIyMkISEiICAhHh8gHR4fHR4fHR0fHR0eHB0eHBweGxwdGxsdGhsdGhscGRocGRocGBkbGBkbGBkbGBgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaFxgaGBkbGBkbGRkbGRocGhocGhscGhsdGxsdGxwdGxwdHBweHR0eHh8gICAhISIjIyMkJCUlJiYnKCgpKioqKywsLi4uMDAwLi4uLCwsKioqKCgoJiYnJSUmIyQkIiIjICAhHh8gHh4fHR0fHR0eHB0eHBweHBwdGxwdGxsdGhscGhocGRocGRobGBkbGBkbGBgaFxgaFxgaFxgaFxcaFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFxcZFxgaFxgaGBgaGBkaGBkbGRobGRocGhocGhscGhscGxsdGxwdHB0eHh4fHx8gICEiIiIjIyQkJSUmJycoKCkpKiorLCwtLi4vLCwtKiorKCgpJicnJSUmIyQkIiIjICEiHx8gHh4fHR0eHB0eHBweHBwdGxwdGxsdGhscGhscGhocGRobGRkbGBkbGBkaFxgaFxgaFxgaFxcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFhcZFxgZFxgaFxgaGBgaGBkaGRkbGRobGRobGhocGhscGxwdHB0eHR4fHx8gICAhISEiIiMkJCQlJiYmJycoKSkqKysrLC0tKiorKSkpJycoJSUmJCQlIiIjISEiICAhHx8gHR4fHB0eHBwdGxwdGxsdGxscGhscGhocGRocGRobGRkbGBkbGBkaFxgaFxgaFxcZFhcZFhcZFhcZFhYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFhcZFhcZFxcZFxgZFxgZFxgaGBgaGBkaGRkbGRobGhocGxscHBwdHR0eHh4fHyAhISEiIiIjIyMkJCUlJiYnKCgoKSkqKysrKSkpJycoJiYmJCQlIyMjISIiICEhHx8gHh4fHR0eHBwdGxwdGxscGhscGhocGhobGRobGRobGRkbGBkaGBkaFxgaFxgZFxcZFhcZFhcYFhYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFRYYFhYYFhcYFhcZFxcZFxgZFxgZGBgaGBkaGRkbGRobGhscGxsdHBweHR4fHh8gICAhISEiIiIjJCQkJSUmJicnKCgoKSkqJycoJiYmJCUlIyMkIiIjICEhHyAgHh8fHR0eHB0eGxwdGhscGhocGhobGRobGRobGRkbGRkbGBkaGBgaFxgaFxgZFxcZFhcZFhYYFRYYFRYYFRYYFRYYFRYXFRUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFRUXFRYXFRYXFRYYFhYYFhcYFhcYFhcZFxcZFxgZGBgaGBkaGRkbGhobGhscGxwdHB0eHh4fHx8gICAhISEiIyMjJCQlJSUmJiYnJycoJiYmJCUlIyMkIiIjISEiHyAhHh8gHR4fHR0eHBwdGxscGhocGRobGRobGRkbGRkaGBkaGBkaGBgaFxgZFxgZFxcZFhcYFhYYFRYYFRYXFRUXFRUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFBUXFRUXFRUXFRYXFRYYFhYYFhcYFhcZFxcZFxgZGBgZGBkaGRobGhocGxscHBwdHR0eHh4fHx8gICAhISIiIyMkJCQlJSUmJiYmJCQlIyMkIiIjISEiHyAhHh8gHh4fHR0eHBwdGxscGhscGRobGRkbGRkaGBkaGBkaGBgaGBgaFxgZFxgZFxcZFhcYFhYYFRYYFRYXFBUXFBUXFBUXFBUXFBUXFBUXFBUWFBQWFBQWFBQWFBQWFBQWFBUWFBUWFBUWFBUXFBUXFRUXFRYXFRYYFhYYFhcYFhcYFxcZFxgZGBgaGRkaGRobGhscGxwdHBwdHR0eHh4fHx8gICEhISIiIiMjIyQkJCUlIyMkIiIjISEiHyAhHx8gHh4fHR0eHBwdGxwdGhscGhobGRkbGBkaGBkaGBgaGBgZFxgZFxgZFxcZFxcZFhcYFhYYFRYYFRYXFBUXFBUXFBUWFBUWFBUWFBQWExQWExQWExQWExQWExQWExQWExQWExQWFBQWFBQWFBUWFBUWFBUXFRUXFRYXFRYXFhYYFhcYFhcYFxcZFxgZGBkaGRkbGhobGxscGxwdHB0dHR0eHh4fHx8gICAhISEiIiIjIyMkIiIiICEhHyAgHx8gHh4fHR0eHB0dGxwdGxscGhobGRobGRkaGBkaGBgaFxgZFxgZFxcZFxcZFhcYFhcYFhYYFRYXFRYXFBUXFBUWFBUWFBQWFBQWExQWExQWExQWExQWExQVExQVExQVExQWExQWExQWExQWExQWFBQWFBQWFBUWFBUWFRUXFRYXFRYXFhYYFhcYFxcZFxgZGBgZGBkaGRkbGhobGxscGxwdHB0eHR4eHh4fHx8gICAhICEhISIiICEhHyAgHx8gHh4fHR0eHB0dGxwdGxscGhobGRobGRkaGBkaGBgZFxgZFxgZFxcZFxcYFhcYFhcYFhYYFRYXFRUXFBUXFBUWFBQWFBQWExQWExQWExQWExQVExQVExMVExMVExMVExMVExMVExQVExQVExQVExQWExQWExQWFBQWFBQWFBUWFRUXFRYXFRYXFhcYFhcYFxcZFxgZGBgaGRkaGRobGhobGxscHBwdHB0eHR0eHh4fHh8fHx8gICAhHx8gHh8fHh4fHR0eHB0dGxwdGxscGhobGRobGRkaGBkaGBgZFxgZFxgZFxcYFhcYFhcYFhYYFhYXFRYXFRUXFBUXFBUWFBQWFBQWExQWExQWExQVExQVExMVExMVEhMVEhMVEhMVEhMVExMVExMVExQVExQVExQVExQVExQWExQWExQWFBQWFBUWFRUXFRYXFhYYFhcYFxcYFxgZGBgZGBkaGRkaGRobGhobGxscHBwdHB0eHR0eHR4fHh4fHx8gHh4fHh4fHR0eHBwdGxwdGxscGhobGRkaGRkaGBkaGBgZFxgZFxgZFxcYFhcYFhcYFhYYFRYXFRYXFRUXFBUWFBUWFBQWExQWExQWExQVExQVExMVExMVEhMVEhMVEhMVEhMVEhMVEhMVEhMVExMVExMVExMVExQVExQVExQVExQVExQWExQWFBQWFBUWFRUXFRYXFhYYFhcYFxcZFxgZGBgZGBkaGRkaGRobGhsbGxscHBwdHBwdHR0eHR4eHh4fHR0eHR0eHBwdGxwcGxscGhobGRkaGRkaGBkaGBgZFxgZFxgZFxcYFhcYFhcYFhYXFRYXFRYXFRUXFBUWFBUWExQWExQVExQVExQVExMVExMVExMVEhMVEhMVEhMVEhMUEhMUEhMVEhMVEhMVExMVExMVExMVExMVExQVExQVExQVExQVExQWFBQWFBUWFRUXFRYXFhYYFhcYFxcYFxgZFxgZGBgZGBkaGRkaGhobGhobGxscGxwdHBwdHR0eHh4fHB0dHBwdGxscGhscGhobGRkaGRkaGBkaGBgZGBgZFxgZFxcYFhcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWExQWExQVExQVExQVExMVExMVExMVEhMVEhMVEhMVEhMUEhMUEhMUEhMUEhMVEhMVEhMVExMVExMVExMVExMVExQVExQVExQVExQVFBQWFBUWFBUWFRYXFRYXFhYYFhcYFxcYFxgZGBgZGBgaGRkaGRkaGhobGhobGxscGxwcHBwdHR0eGxwdGxscGhsbGRobGRkaGRkaGBgZGBgZFxgZFxgZFxcYFhcYFhcYFhYXFRYXFRUXFRUWFBUWFBQWFBQWExQVExQVExQVExMVExMVExMVEhMVEhMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhMVEhMVEhMVExMVExMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFRUXFRYXFhYXFhcYFxcYFxcZFxgZGBgZGBkaGRkaGRobGhobGhobGxscHBwdHB0dGxscGhobGRobGRkaGBkaGBgZGBgZFxgZFxgZFxcYFhcYFhcYFhYXFRYXFRYXFRUWFBUWFBQWFBQWExQVExQVExMVExMVExMVExMVEhMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMVEhMVEhMVExMVExMVExMVExMVExQVExQVFBQWFBQWFBUWFRUWFRYXFRYXFhYYFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRobGhobGhsbGxscHBwdGhobGRkaGRkaGBkaGBgZGBgZFxgZFxcZFxcYFhcYFhcYFhYXFRYXFRYXFRUXFBUWFBUWFBQWExQVExQVExMVExMVExMVExMVEhMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMVEhMVEhMVExMVExMVExMVExQVExQVExQWFBQWFBUWFBUWFRUXFRYXFhYXFhcYFhcYFxcYFxgZGBgZGBgZGBkaGRkaGRobGhobGhscGxscGRkaGRkaGBkaGBgZGBgZFxgZFxcZFxcYFhcYFhcYFhYXFRYXFRYXFRUXFBUWFBUWFBQWExQVExQVExMVExMVExMVExMVEhMVEhMVEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMVEhMVEhMVExMVExMVExQVExQVExQVFBQWFBQWFBUWFRUWFRUXFRYXFhYXFhcYFxcYFxcZFxgZGBgZGBgZGBkaGRkaGRobGhobGxscb3Bxbm5vbG1ua2xta2ttamtsamtsamtsamtsampsampsaWpsaWpsaWpsaWpsaWpsaWpsaWpsaWpsaWpsaWpsaWpsampsampsamtsamtsamtsa2tta2xtbG1ubm5vb3Bxbm5va2xtampsaGlqZ2hqZ2dpZmdpZmdpZmdpZmdpZWdpZWZpZWZpZWZpZWZpZWZpZWZpZWZpZWZpZWZpZWZpZWZpZWdpZmdpZmdpZmdpZ2dpZ2hqaGlqampsa2xtbm5vbW1uampsaGhqZmdoZWZoZGVnY2RnY2RnYmRnYmRnYmRmYmNmYmNmYmNmYmNmYmNmYmNmYmNmYmNmYmNmYmNmYmRmYmRmYmRnY2RnY2RnZGVnZWZoZmdoaGhqampsbW1ubGxtaGlrZmdpZGVnYmRmYWNmYWJlYGJlYGJlYGJlYGJlYGJlX2FlX2FlX2FlX2FlX2FlX2FlX2FlX2FlYGFlYGJlYGJlYGJlYGJlYWJlYWNlYmRmZGVnZmdpaWlrbGxta2ttZ2hqZWZoYmRmYWJlYGFlX2FlX2FlX2FlXmFlXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFmXmFlX2FlX2FlX2FlYGFlYWJlY2RmZWZoaGhqa2xtamtsZ2hpZGVnYWNmYGFlX2FlXmFlXmFlXmFmXmFmXmFnXmFnXmFnXmFnXmFoXmFoXmFoXmFoXmFnXmFnXmFnXmFnXmFnXmFmXmFlXmFlX2FlYGFlYWNmZGVnZ2hpamtsampsZmdpY2RmYWJlX2FlXmBlXmFmXmFnXmJoX2JoX2JpX2NqX2NqX2NqX2NqX2NqX2NqX2NqX2NqX2NqX2NqX2JpX2JoXmJoXmFnXmFmXmBlX2FlYWJlY2RmZmdpampsaWprZWZoYmNmYGFlXmBkXmBlXmFmXmJoX2NpYGNrYGRsYGVsYWVtYWVtYWVtYWVtYWVtYWVtYWVtYWVtYGVsYGRsYGNrX2NpXmJoXmFmXmBlXmBkYGFlYmNmZWZoaWpraGlqZGVnYWJlX2BkXWBkXWBlXmFnXmJpX2NrYGRsYWVtYWZuYmZvYmdvYmdwYmdwYmdwYmdwYmdvYmZvYWZuYWVtYGRsX2NrXmJpXmFnXWBlXWBkX2BkYWJlZGVnaGlqZ2hpY2RmYGFkXV9jXF5jXF9kXWBmXmFoX2NrYGVtYWZuYmZvYmdwYmdxY2hxY2hxY2hxY2hxYmdwYmdwYmZvYWZuYGRtX2NrXmFoXWBmXF9kXF5jXV9jYGFkY2RmZ2hpZmdoYmNlXmBiXF1hWl1hWl1iW15kXGBnXWJpX2NrYGRtYGVuYWZvYWZvYWZwYWdwYWdwYWZwYWZvYWZvYGVuYGRtX2NrXWFpXGBnW15kWl1iWlxhXF1hXmBiYmNlZmdoZWZnYWFjXV5gWltfWFpeWFpfWFthWV1jWl5mXGBoXGFqXWJrXmNrXmNsXmNsXmNsXmNsXmNsXmNsXmJrXWJrXGFpW2BoWl5mWV1jWFthV1pfWFpeWltfXV5gYWFjZWZnZGRlX2BhW1xeWFlcVVdbVFdbVFddVVhfVlphV1tiWFxkWF1lWV1mWV1mWV5mWV5mWV5mWV5mWV1mWF1lWF1lWFxkV1tiVlphVVhfVFddVFdbVVdbWFlcW1xeX2BhZGRlYmNkXV5fWVpcVVZZUlRXUVNXUFNYUFNZUFRaUVVcUVVdUlZdUlZeUlZeUlZeUlZeUlZeUlZeUlZeUlZeUlZdUVVcUVVbUFRaUFNZUFNXUVNXUlRXVVZZWVpcXV5fYmNkYWFiW1xdV1hZU1RWT1FUTU9STE5SS05TS05TS05US05VS05VS05VS05VS05WS05WS05WS05VS05VS05VS05VS05US05US01TS01STE5STU9ST1FUU1RWV1hZW1xdYWFiX19gWlpbVVVXUFFTTU5QSktOR0lNRkhMRUhMREdMREdNREdNQ0dNQ0dNQ0ZNQ0ZNQ0ZNQ0ZNQ0ZNQ0dNREdNREdMREdMRUdMRkhMR0lNSktOTE5QUFFTVVVXWVpbX19gXV1eV1hZUlNUTk5QSktNRkdKREVIQUNHQEJGP0FGPkBFPUBFPUBFPD9FPD9EPD9EPD9EPD9EPD9FPT9FPUBFPkBFP0FFQEJGQUNHQ0VIRkdKSktNTk5QUlNUV1hZXV1eW1tcVVZWUFBSS0xNR0hJQ0RGQEFEPT9COz1BOjxAOTs/ODo+Nzk+Njk9Njk9Njg9Njg9Njk9Njk9Nzk+ODo+OTs/Ojw/Oz1APT9CQEFEQ0RGR0hJS0xNUFBRVVVWW1tbWFhZU1NUTU5PSUlKREVGQEFDPT5AOjs+ODk8Njc6NDY5MzU5MjQ4MTM3MTM3MTM3MTM3MTM3MTM3MjQ4MzU4NDY5Njc6Nzk8Ojs+PT5AQEFDREVGSElKTU5PU1NUWFhZVVVWUFBRS0tMRkZHQUJDPT5AOjs9Nzg6NDU4MjM2MDI1LzE0LjAzLS8yLS8yLC4yLC4yLS4yLS8yLjAzLzE0MDI1MjM2NDU4Nzg6Ojs8PT5AQUJDRkZHS0tMUFBRVVVWUlJTTU1OSEhJQ0NEPz9AOzs9Nzg5NDU3MTI0LzAzLS8xLC0wKywvKisuKSsuKSouKSouKSsuKisuKiwvLC0wLS4xLzAzMTI0NDU3Nzg5Ozs9Pz9AQ0NESEhJTU1NUlJSTk9PSUpKRUVGQEFBPDw9ODk6NTU3MjI0LzAxLS0wKywuKSotKCksJygrJigqJicqJicqJigqJygrKCksKSotKiwuLC0vLzAxMTI0NTU3ODk6PDw9QEBBRUVFSUpKTk5PS0tLRkZHQUJCPT4+OTo6NjY3MjM0LzAxLS0vKistKCkrJygqJSYpJCYoJCUnIyUnIyUnJCUnJCYoJSYpJygqKCkrKistLC0vLzAxMjM0NTY3OTk6PT0+QUJCRkZHS0tLR0dIQ0NDPj8/Ojs7Njc4MzM0MDAxLS4vKistKCkrJicpJSYoIyQmIiMmIiMlISMlISMlIiMlIiMmIyQmJSYnJicpKCkqKissLS0vMDAxMzM0Njc4Ojo7Pj4/QkNDR0dHQ0NEPz9AOzs8Nzg4NDQ1MTEyLi4vKystKCkqJicoJCUnIyQmIiMkISIkICEjICEjICEjICEjISIkIiMkIyQlJCUnJicoKCkqKystLi4vMDEyNDQ1Nzc4Ozs8Pz8/Q0NDP0BAPDw8ODg5NTU1MTIyLi8wLCwtKSkrJycoJSUnIyQlISIkICEjHyAiHyAiHh8hHh8hHyAiHyAiICEjISIkIyQlJSUnJycoKSkqKywtLi8vMTIyNDU1ODg5Ozw8Pz9APDw8ODk5NTU2MjIzLy8wLC0tKiorJygpJSYnIyQlIiIkICEiHyAhHh8hHR4gHR4gHR4gHR4gHh8hHyAhICEiISIkIyQlJSYnJygpKSorLCwtLy8wMjIzNTU2ODg5PDw8ODk5NTY2MjMzLzAwLS0uKiorKCgpJiYnJCQlIiIkICEiHyAhHh8gHR4fHB0fHB0fHB0fHB0fHR4fHh8gHyAhICEiIiIkJCQlJSYnKCgpKiorLS0uLzAwMjIzNTU2ODg5NTY2MzMzMDAxLS0uKyssKCkpJiYnJCQlIiMkISEiHyAhHh4gHR4fHB0eHBweGxweGxweHBweHB0eHR0fHh4gHyAhISEiIiMkJCQlJiYnKCkpKysrLS0uMDAwMjMzNTU2MzMzMDAxLS4uKyssKSkqJycoJSUmIyMkISEiHyAhHh8gHR0fHB0eGxwdGxsdGhsdGhsdGxsdGxwdHB0eHR0fHh8gHyAhISEiIyMkJCUmJicoKSkqKyssLS4uMDAxMjMzMDAxLi4uKywsKSkqJycoJSUmIyMkISIjICAhHh8gHR4fHB0eGxwdGhscGhscGhocGhocGhscGhscGxwdHB0eHR4fHh8gICAhISIjIyMkJSUmJycoKSkqKyssLS4uMDAwLi4uKywsKSoqJygoJSYmJCQlIiIjICEiHx8gHR4fHB0eGxwdGhscGhocGRobGRobGRobGRobGhocGhscGxwdHB0eHR4fHx8gICEhIiIjIyQlJSYmJycoKSkqKywsLi4uent8ent8e3x9e3x+fH1+fH1/fX6AfX6AfX6AfX6AfH1/fH1+e3x+e3t9ent8ent8d3h5d3h5d3d5d3h6d3h6d3h6d3h7d3h7d3h7d3h7d3h6d3h6d3h5d3d5d3h5d3h5dHV2c3R2cnN1cnN1cnN1cXN2cXN2cXN2cXN2cXN2cXN2cXN1cnN1cnN1c3R2dHV2cnJ0cHFzbnBybW9xbG5xbG5xbG5xbG5ybG5ybG5xbG5xbG5xbW9xbnBycHFzcXJ0b3BxbW5wamxuaWptZ2ltZ2ltZmhtZmhtZmhtZmhtZmltZ2ltaWptamxubW5wb29xbG1uaWpsZmhqZGZpYmRoYWNoYGNoYGNoYGNoYGNoYWNoYmRoZGZpZmhqaWpsbG1uaWlrZWZoYmNmX2BkXF5iW11iWlxhWVxhWVxhWlxhW11iXF5iX2BkYmNmZWZoaWlrZWZnYWJkXV5hWVteVlhcVFZaUlVaUVRZUVRZUlVaVFZaVlhcWVteXV5hYWJkZWZnYWFjXV1fWFlbVFVYUFFVTU9SSk1RSUxQSUxQSk1RTE5SUFFVVFVYWFlbXV1fYWFjXF1eWFhaU1RVTk9RSUtORUdLQ0VJQkRIQURIQ0VJRUdLSUtNTk9RU1RVWFhaXFxeV1dYUlNUTU5QSElLQ0VHP0FEPD5BOjxAOjxAPD5BP0FDQ0RHSElLTU5QUlNUV1dYUlJTTU1PSElKQ0RFPj9BOjs9Nzg7NTY6NTY5Nzg7Ojs9Pj9BQ0RFSElKTU1PUVJTTE1NSEhJQ0NFPj9AOTo8NTY5MjQ2MTI1MTI1MjQ2NTY4OTo8Pj9AQ0NFSEhJTE1NR0dIQ0NEPj9AOjo8NTY4MjM0LzAyLS4xLS4xLzAyMjM0NTY4Ojo8Pj9AQ0NER0dIQkNDPj8/Ojs8NjY4MjM0Ly8xLC0vKywtKywtLC0vLy8xMjM0NjY4Ojo7Pj8/QkNDPj4/Ojs7Njc4MzM0LzAxLC0uKSosKCkrKCkrKSosLCwuLy8xMjM0Njc4Ojo7Pj4/cnN0dXV2d3d5eHl6eHl6d3d5dXV2cnN0b3BxcnJ0dHV2dnZ4dnZ4dHV2cnJ0b3BxamtsbW1vb3BxcXJzcXJzb3BxbG1vamtsZGRmZWZnZ2hqaWpsaWpsZ2hqZWZnZGRmXFxeW1xeW1xeXV5gXV5gW1xeW1xeW1xeU1RWUVJUT1BSTk9RTk9RT1BSUVJUU1RWTE1PSUpMR0hKRkdKRkdKR0hKSUpMTE1PR0hJREVHQkNFQUJEQUJEQkNFREVHR0hJGRoaGRoaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGBkaGBkZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxgYFxgYFxgYFxgZFxgZFxgZGBgZGBgZGBgZGBgZGBgZGRkaGRkaGRkaGRkaGRkaGRkaGRkaGRkaGBkaGBkZGBgZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxgYFxgYFxgYFxgZFxgZGBgZGBgZGBgZGRkaGRkaGRkaGRkaGRkaGBkaGBkZGBkZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFhcYFhcXFhcXFhYXFhYXFhYXFhYXFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxgYFxgYFxgZFxgZGBgZGRkaGRkaGRkaGBkaGBkZGBkZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhcXFhcXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcYFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxgYFxgYGRkaGBkaGBkZGBkZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFhcYFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYGBkZGBgZGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRYXFRYXFRYXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFhcYFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYGBgZGBgZGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFRUWFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFhcYFhcYFhcYFhcYFxcYFxcYFxcYFxcYFxcYGBgZGBgZGBgZGBgZFxgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFhcYFhcYFhcYFhcYFxcYFxcYGBgZGBgZFxgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFhcYFhcYFhcYFxgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhcXFhcYFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFhYXFxcYFxcYFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUWFRYXFRYXFRYXFRYXFRYXFhYXFhYXFhYXFhYXFhYXFhYXFxcYFxcYFxcYFxcYFxcYFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBUWFBUWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBQWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFRYXFRYXFhYXFhYXFhYXFxcYFxcYFxcYFhcYFhcYFhcYFhcXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBUWFBQWFBQWFBQWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFRYXFRYXFRYXFRYXFhYXFxcYFhcYFhcYFhcYFhcXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUWFRYXFRYXFRYXFRYXFhcYFhcYFhcYFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBQWFBQWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFRUXFRYXFhcYFhYXFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRUXFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFRUWFRUWFhYXFhYXFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMVExMVExQVExQVExQVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFRUWFRUWFhYXFhYXFhYXFhYXFRYXFRYXFRYXFRUXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMVExMUExMVExMVExMVExMVExMVExMVExMVExMVExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFBUWFRUWFRUWFRUWFhYXFhYXFhYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUEhMUEhMUEhMUExMUExMUExMUExMUExMUExMUExMUExMUExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFBUWFBUWFRUWFhYXFRYXFRYXFRYXFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFBUWFBUWFBUWFRYXFRYXFRYXFRUWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFBQWFBUWFBUWFBUWFRYXFRYXFRUXFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFBUWFBUWFRYXFRUXFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBUWFBQWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQVFBQWFBUWFRYXFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBUWFBQWFBQWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQWFBQWFRUXFRUWFRUWFRUWFRUWFBUWFBUWFBQWFBQWFBQWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFBQVFBQWFRUWFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExMUExMUExMUExMUExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFBQVFRUWFRUWFRUWFRUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMUExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFBQVFRUWFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMVExMUExMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMUExMVExMVExMVExQVExQVExQVExQVExQVFBQVFBQVFRUWFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExMVExQVExQVExQVExQVExQVFBQVFRUWFRUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMVExMVExMVExMVExMVExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMUExMVExMVExMVExQVExQVExQVExQVFBQVFRUWFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMUExMUExMVExMVExMVExMVExMVExMVExMVExMVExMVEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExQVExQVExQVExQVFBUWFBUWFBUWFBUWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUExMVExMVExMVExMVExMVEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExQVExQVExQVFBUWFBUWFBUWFBQWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUExMUExMUExMVExMVExMVExMUExMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExMVExQVExQVFBUWFBUWFBUWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVExQVFBUWFBUWFBQWFBQWFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVExMVExQVFBUWFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUExMUExMUExMUExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVExMVFBUWFBQWFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExMVExMVExMVExMVExMVExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUEhMUExMUExMUExMVExMVFBQWFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMUExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUExMVFBQWFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExMVExMVExMUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUExMUFBQVFBQVFBQVFBQVFBQVExQVExQVExQVExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUExMUFBQVFBQVFBQVFBQVExQVExQVExQVExQVExQVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUFBQVFBQVFBQVExQVExQVExQVExQVExQVExMVExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhITERITEhITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUExMUFBQVFBQVExQVExQVExQVExQVExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUFBQVExQVExQVExQVExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITEhITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUEhMUFBQVExQVExQVExQVExQVExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExQVExQVExQVExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUEhMUExQVExQVExQVExQVExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUEhMUExQVExQVExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUExQVExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUExQVExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhMUExQVExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUExQVExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUExQVExMVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUExQVExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUEhIUExMVExMVExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUEhIUExMVExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUEhIUExMVExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUEhIUEhIUExMVExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUEhIUExMVExMVExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUExMVExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUEhIUExMVExMUExMUEhMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUEhIUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUEhITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITEhITEhIUEhIUExMUExMUExMUEhMUEhMUEhMUEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhIUERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERITERETERETERETERETERETERETERETERETERETERITERITERITERITERITERITERITERITERITERITERITERITEhIUEhIUIyMkIyMjIyMjIiIjIiIjIiIiIiIiISIiISEiISEiISEiISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEiISEiISEiISIiIiIiIiIiIiIjIiIjIyMjIyMjIyMkIiIiIiIiISEiISEiISEhICEhICAhICAhICAgICAgHyAgHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHx8gHyAgICAgICAgICAhICAhICEhISEhISEiISEiIiIiIiIiISEhICAhICAhICAgHx8gHx8gHx8fHh8fHh4fHh4fHh4fHh4eHh4eHR4eHR4eHR4eHR4eHR4eHR4eHh4eHh4eHh4fHh4fHh4fHx8fHx8fHx8gHyAgICAgICAhICAhISEhHyAgHx8gHx8fHh8fHh4fHh4eHR0eHR0eHR0eHR0dHB0dHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHBwdHB0dHR0dHR0eHR0eHR4eHh4eHh4fHh8fHx8fHx8gHyAgHh4fHh4fHR4eHR0eHR0dHBwdHBwdHBwcGxscGxscGxscGxsbGhsbGhobGhobGhobGhobGhobGhobGhsbGxsbGxscGxscGxscHBwcHBwdHBwdHR0dHR0eHR4eHh4fHh4fHR0eHR0dHBwdHBwdGxwcGxscGhsbGhobGhobGRoaGRkaGRkaGRkaGRkaGBkaGBkaGBkaGBkaGRkaGRkaGRkaGRkaGRoaGhobGhobGhsbGxscGxwcHBwdHBwdHR0eHR0eHBwdHBwcGxscGxsbGhobGRoaGRkaGRkaGBgZGBgZFxgZFxgYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxcYFxgYFxgZGBgZGBgZGRkaGRkaGRoaGhobGxsbGxscHBwcHBwdGxscGhsbGhobGRoaGRkaGBgZGBgZFxcYFxcYFhcYFhYXFhYXFRYXFRYXFRUWFRUWFRUWFRUWFRYXFRYXFhYXFhYXFhcYFxcYFxcYGBgZGBgZGRkaGRoaGhobGhsbGxscGhobGRoaGRkaGBgZGBgZFxcYFhcYFhYXFRYXFRUWFBUWFBQWFBQVExQVExQVExQVExQVExQVExQVFBQVFBQWFBUWFRUWFRYXFhYXFhcYFxcYGBgZGBgZGRkaGRoaGhobGRkaGBkaGBgZFxcYFhcYFhYXFRUWFBUWFBQVExQVExMVEhMUEhMUEhIUEhIUEhIUEhIUEhIUEhIUEhMUEhMUExMVExQVFBQVFBUWFRUWFhYXFhcYFxcYGBgZGBkaGRkaGBgZGBgZFxcYFhYXFRYXFRUWFBQVExQVExMUEhMUEhIUERITERITERETERETERETERETERETERETERITERITEhIUEhMUExMUExQVFBQVFRUWFRYXFhYXFxcYGBgZGBkZFxgZFxcYFhYXFRYXFBUWFBQVExMVEhMUEhIUERITERETEBETEBESEBESEBASEBASEBASEBASEBESEBESEBETERETERITEhIUEhMUExMVFBQVFBUWFRYXFhYXFxcYFxgZFxcYFhYXFRYXFBUWFBQVExMVEhMUERITERETEBESEBESEBASEBASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBESERETERITEhMUExMVFBQVFBUWFRYXFhYXFxcYFhYXFRYXFBUWFBQVExMVEhMUERITERETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESERETERITEhMUExMVFBQVFBUWFRYXFhYXFRYXFRUWFBQVExMVEhMUERITERETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESERETERITEhMUExMVFBQVFRUWFRYXFRUWFBQWExQVExMUEhIUERITEBETEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBETERITEhIUExMUExQVFBUWFRUWFBUWFBQVExMVEhMUERITERETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESERETERITEhMUExMVFBQVFBUWFBQWExQVExMUEhIUERITEBETEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBETERITEhIUExMUExQVFBQWFBQVExMVEhMUEhIUERETEBETEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBETERETEhIUEhMUExMVFBQVExQVExMUEhMUERITERETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESERETERITEhMUExMUExQVExQVExMUEhIUERITERETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESERETERITEhIUExMUExQVExMVEhMUEhIUERITERETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESERETERITEhIUEhMUExMVExMVEhMUEhIUERITEBETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBETERITEhIUEhMUExMVExMUEhMUERITERETEBETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBETERETERITEhMUExMUExMUEhIUERITERETEBETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBETERETERITEhIUExMUEhMUEhIUERITERETEBETEBESEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBESEBETERETERITEhIUEhMUEhMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUEhMUEhMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUEhMUEhMUEhIUERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITEhIUEhMUEhIUERITERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITERITEhIUEhIUERITERITERETEBETEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITERITEhIUEhIUERITERITERETEBESEBESEBASEBASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASDxASEBASEBASEBESEBETERETERITERITEhIUNzc3Njc3NjY2NTU1NTU1NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NTU1NTU1NjY2Njc3Nzc3MzQ0MjIzMTEyMDExMDAwLy8vLy8vLy8vLy8vLy8vLy8vMDAwMDExMTEyMjMzNDQ0MDAwLi4vLS0tLCwsKiorKioqKSkpKSkpKSkpKSkpKioqKisrLCwsLS0tLi4vMDAwLCwsKioqKCgpJiYnJSUlIyMkIyMjIiIjIiIjIyMjIyQkJSUlJiYnKCgpKioqLCwsKCkpJiYnJCQkISEiHx8fHR0dGxscGhsbGhsbGxscHR0dHx8fISEiJCQkJiYnKCkpJSUmIiIjHx8gHBwdGRkaFhYXFBUWExMVExMVFBUWFhYXGRkaHBwdHx8gIiIjJSUmIiIjHx8gGxscFxcYExQVERITEBESDxASDxASEBESERITExQVFxcYGxscHx8gIiIjICAgHBwdGBgZExQVEBESDxASDxASDxASDxASDxASDxASEBESExQVGBgZHBwdICAgHh4eGhobFhYXERITDxASDxASDxASDxASDxASDxASDxASDxASERITFhYXGhobHh4eHBwdGRkaFRUWERITDxASDxASDxASDxASDxASDxASDxASDxASERITFRUWGRkaHBwdGxscGBgZFBQWERETDxASDxASDxASDxASDxASDxASDxASDxASERETFBQWGBgZGxscGhobFxcYFBQVERITEBASDxASDxASDxASDxASDxASDxASEBASERITFBQVFxcYGhobGRoaFhcYExQVERITEBASDxASDxASDxASDxASDxASDxASEBASERITExQVFhcYGRoaGRkaFhYXExQVERITEBASDxASDxASDxASDxASDxASDxASEBASERITExQVFhYXGRkaGBgZFhYXExQVERITEBESDxASDxASDxASDxASDxASDxASEBESERITExQVFhYXGBgZGBgZFRYXExQVERITEBESDxASDxASDxASDxASDxASDxASEBESERITExQVFRYXGBgZUlJSUVFRUFBQUFBQUFBQUFBQUVFRUlJSSkpKRkZGQ0NDQkJCQkJCQ0NDRkZGSkpKQEBAODg4Ly8vKCgpKCgpLy8vODg4QEBANjY3KSkqFhcYEBASEBASFhcYKSkqNjY3Ly8vHx8fDxASDxASDxASDxASHx8fLy8vKiorHBwdEBASDxASDxASDxASHBwdKiorJycoHBwcEBETDxASDxASEBETHBwdJycoJSUmHBwcERITDxASDxASERITHBwcJSUm");var Hx=Math.tan(9.5*Math.PI/180),kx=(i,t,e)=>Math.max(t,Math.min(e,i)),Wx=i=>i*i*(3-2*i),$x=(i,t)=>(i%t+t)%t,Xx=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),qx=(i,t)=>(i.colorSpace=Ce,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),i),Jx=(i,t)=>{i.dispose(),i.image=t,i.needsUpdate=!0};function rg(i,t,e,n){let s=Math.abs(i)-(e/2-n);return s<=0?t/2:t/2-n+Math.sqrt(Math.max(0,n*n-s*s))}function ag({W:i,H:t,CORNER:e},n,s=14,r=18){let a=i-n*2,l=t-n*2,o=Math.max(.01,e-n),c=[],u=(_,y,m)=>{for(let p=0;p<=s;p++){let b=m+Math.PI/2*p/s;c.push([_+o*Math.cos(b),y+o*Math.sin(b),Math.cos(b),Math.sin(b)])}},d=(_,y,m,p)=>{for(let b=1;b<r;b++)c.push([_+(y-_)*b/r,m,0,p])},h=a/2-o,g=l/2-o;return u(h,g,0),d(h,-h,l/2,1),u(-h,g,Math.PI/2),u(-h,-g,Math.PI),d(-h,h,-l/2,-1),u(h,-g,Math.PI*1.5),c.push([a/2,g,1,0]),c}function Yx({W:i,H:t,CORNER:e,BEVEL:n}){let r=[],a=t/2-n,l=e-n;for(let h=0;h<=12;h++)r.push(-a+l*(1-Math.cos(Math.PI/2*h/12)));for(let h=1;h<5;h++)r.push(-a+l+(a*2-l*2)*h/5);for(let h=12;h>=0;h--)r.push(a-l*(1-Math.cos(Math.PI/2*h/12)));let o=[],c=[],u=[],d=[];r.forEach(h=>{let g=rg(h,i-n*2,t-n*2,l);for(let _=0;_<=22;_++){let y=-g+2*g*_/22;o.push(y,h,0),c.push(0,0,1),u.push(y/i+.5,h/t+.5)}});for(let h=0;h<r.length-1;h++)for(let g=0;g<22;g++){let _=h*23+g,y=_+22+1;d.push(_,_+1,y,_+1,y+1,y)}return ul(o,c,u,d)}function Kx(i){let{T:t,BEVEL:e}=i,n=[],s=6;for(let u=0;u<=s;u++){let d=Math.PI/2*u/s;n.push([e*(1-Math.sin(d)),-e*(1-Math.cos(d)),Math.sin(d),Math.cos(d)])}n.push([0,-t,1,0]);let r=[],a=[],l=[],o=[],c=0;n.forEach(([u,d,h,g])=>{let _=ag(i,u);c=_.length,_.forEach(([y,m,p,b],I)=>{r.push(y,m,d),a.push(p*h,b*h,g),l.push(I/(c-1),-d/t)})});for(let u=0;u<n.length-1;u++)for(let d=0;d<c-1;d++){let h=u*c+d,g=h+c;o.push(h,g,h+1,h+1,g,g+1)}return ul(r,a,l,o)}function ul(i,t,e,n){let s=new pn;return s.setAttribute("position",new Ee(i,3)),s.setAttribute("normal",new Ee(t,3)),s.setAttribute("uv",new Ee(e,2)),s.setIndex(n),s}function Zx(i,t=.09){let e=[],n=i.map(([d,h])=>new Ut(d,h));n.forEach((d,h)=>{if(h===0||h===n.length-1){e.push(d);return}let g=n[h-1].clone().sub(d),_=n[h+1].clone().sub(d),y=Math.min(t,g.length()/2,_.length()/2);g.setLength(y),_.setLength(y);for(let m=0;m<=8;m++){let p=m/8,b=1-p;e.push(new Ut(d.x+g.x*b*b+_.x*p*p,d.y+g.y*b*b+_.y*p*p))}});let s=[e[0]];for(let d=1;d<e.length;d++){let h=Math.max(1,Math.ceil(e[d].distanceTo(e[d-1])/.08)),g=e[d-1];for(let _=1;_<=h;_++)s.push(g.clone().lerp(e[d],_/h))}let r=s.reduce((d,h,g)=>g?d+h.distanceTo(s[g-1]):0,0),a=[],l=[],o=[],c=[],u=0;return s.forEach((d,h)=>{h&&(u+=d.distanceTo(s[h-1]));let g=s[Math.min(h+1,s.length-1)].clone().sub(s[Math.max(h-1,0)]).normalize(),_=.0085;if(a.push(d.x-g.y*_,d.y+g.x*_,.012,d.x+g.y*_,d.y-g.x*_,.012),l.push(0,0,1,0,0,1),o.push(u/r,0,u/r,1),h){let y=h*2;c.push(y-2,y-1,y,y,y-1,y+1)}}),ul(a,l,o,c)}function Qx(i,t,{H:e,line:n=!1}){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=`uniform float uBend;uniform float uLean;varying float vLgY;varying float vLgU;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float lgA=position.x*uBend;float lgS=sin(lgA),lgC=cos(lgA);
        objectNormal=vec3(objectNormal.x*lgC-objectNormal.z*lgS,objectNormal.y,objectNormal.x*lgS+objectNormal.z*lgC);`).replace("#include <begin_vertex>",`
        float lgB=position.x*uBend;float lgR=1./uBend;
        vec3 transformed=vec3((lgR-position.z)*sin(lgB)+(position.y+${(e/2).toFixed(3)})*uLean,position.y,lgR-(lgR-position.z)*cos(lgB));
        vLgY=position.y;vLgU=uv.x;`),s.fragmentShader=`uniform float uShade;uniform float uMirror;uniform float uPulse;varying float vLgY;varying float vLgU;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
        float lgF=mix(1.,.42*pow(clamp((${(-e/2+1.15).toFixed(3)}-vLgY)/1.15,0.,1.),1.7),uMirror);
        gl_FragColor.rgb*=uShade*lgF;${n?`
        float lgP=uPulse-vLgU;float lgG=lgP>0.?exp(-lgP*3.4):0.;
        gl_FragColor.a*=(.34+.66*lgG)*mix(1.,.3,uMirror);`:""}`)},i.customProgramCacheKey=()=>"lg-"+e+i.type+(n?"-l":""),i}function jx(){let i=Uint16Array.from({length:256},(r,a)=>cs.toHalfFloat(10*(a/255)**3)),t=new Uint16Array(256*256*4),e=0,n=Array.from({length:6},()=>({width:256,height:256,mipmaps:[256,128,64,32,16,8].map(a=>{let l=a*a*4,o=a>64?t.subarray(0,l):new Uint16Array(l);if(a<=64)for(let c=0;c<l;c+=4)o[c]=i[Aa[e++]],o[c+1]=i[Aa[e++]],o[c+2]=i[Aa[e++]],o[c+3]=15360;return{data:o,width:a,height:a}})})),s=new ts(n,Ve,ze);return s.minFilter=Pn,s.isPMREMTexture=!0,s.needsUpdate=!0,s}function tv(i,t,e,n){i.setDrawingBufferSize(t,e,n)}export{_n as a,ve as b,Pn as c,Ce as d,Ut as e,dn as f,V as g,ye as h,Kt as i,Rn as j,ei as k,Ht as l,eo as m,no as n,Ee as o,pn as p,fr as q,qe as r,ji as s,io as t,so as u,ro as v,wi as w,ss as x,ao as y,Ie as z,lo as A,ho as B,uo as C,po as D,lh as E,Hx as F,kx as G,Wx as H,$x as I,Xx as J,qx as K,Jx as L,Yx as M,Kx as N,Zx as O,Qx as P,jx as Q,tv as R};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
